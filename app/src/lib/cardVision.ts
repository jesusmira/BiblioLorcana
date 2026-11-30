import Anthropic from "@anthropic-ai/sdk";

import { OCR_PROMPTS } from "./prompts";

// Solo servidor: lo usan la ruta /api/ocr y la server action de OCR.
// Haiku 5.5 no admite respaldo del lado del servidor (`fallbacks`), así que el
// respaldo se hace aquí: si el primer modelo rechaza o falla, se prueba el
// siguiente.
const VISION_MODELS = ["claude-haiku-5-5", "claude-sonnet-5-5"] as const;
type VisionModel = (typeof VISION_MODELS)[number];
const MAX_IMAGE_BASE64_LENGTH = 4 * 1024 * 1024;

type ImageMediaType = "image/jpeg" | "image/png" | "image/gif" | "image/webp";

const SUPPORTED_MEDIA_TYPES: readonly ImageMediaType[] = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
];

const CARD_DATA_SCHEMA = {
  type: "object",
  properties: {
    name: { type: "string" },
    version: { type: "string" },
    collectorNumber: { type: "string" },
    setCode: { type: "string" },
    isSpecial: { type: "boolean" },
  },
  required: ["name", "version", "collectorNumber", "setCode", "isSpecial"],
  additionalProperties: false,
} as const;

export interface CardVisionData {
  name: string;
  subtitle: string;
  number: string;
  setCode: string;
  isPromo: boolean;
}

export type CardVisionResult =
  | { success: true; data: CardVisionData }
  | { success: false; error: string; status: number };

const parseDataUrl = (
  imageBase64: string,
): { mediaType: ImageMediaType; data: string } => {
  const match = imageBase64.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) {
    return { mediaType: "image/jpeg", data: imageBase64 };
  }
  const mediaType = SUPPORTED_MEDIA_TYPES.find((type) => type === match[1]);
  return { mediaType: mediaType ?? "image/jpeg", data: match[2] };
};

const toCardVisionData = (raw: unknown): CardVisionData | null => {
  if (!raw || typeof raw !== "object") return null;
  const value = raw as Record<string, unknown>;
  const asText = (field: unknown): string =>
    typeof field === "string" ? field.trim() : "";
  const name = asText(value.name);
  if (!name) return null;
  return {
    name,
    subtitle: asText(value.version),
    number: asText(value.collectorNumber),
    setCode: asText(value.setCode),
    isPromo: value.isSpecial === true,
  };
};

const getApiKey = (): string | undefined => process.env.ANTHROPIC_API_KEY;

export async function extractCardFromImage(
  imageBase64: string,
): Promise<CardVisionResult> {
  const apiKey = getApiKey();
  if (!apiKey) {
    return {
      success: false,
      error: "API key de Anthropic no configurada",
      status: 500,
    };
  }

  const { mediaType, data } = parseDataUrl(imageBase64);
  if (data.length > MAX_IMAGE_BASE64_LENGTH) {
    return {
      success: false,
      error: "La imagen es muy grande. Usa una imagen más pequeña.",
      status: 400,
    };
  }

  const client = new Anthropic({ apiKey });
  let lastFailure: CardVisionResult = {
    success: false,
    error: "Error al analizar la imagen. Inténtalo de nuevo.",
    status: 502,
  };

  for (const model of VISION_MODELS) {
    const attempt = await analyzeWithModel(client, model, mediaType, data);
    if (attempt.kind === "done") return attempt.result;

    lastFailure = attempt.result;
    if (!attempt.canFallback) break;
    console.warn(`Respaldo de visión: ${model} falló, se prueba el siguiente modelo`);
  }

  return lastFailure;
}

type ModelAttempt =
  | { kind: "done"; result: CardVisionResult }
  | { kind: "failed"; result: CardVisionResult; canFallback: boolean };

async function analyzeWithModel(
  client: Anthropic,
  model: VisionModel,
  mediaType: ImageMediaType,
  data: string,
): Promise<ModelAttempt> {
  try {
    const message = await client.messages.create({
      model,
      max_tokens: 4096,
      output_config: {
        effort: "low",
        format: { type: "json_schema", schema: CARD_DATA_SCHEMA },
      },
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: mediaType, data },
            },
            { type: "text", text: OCR_PROMPTS.lorcanaCard },
          ],
        },
      ],
    });

    if (message.stop_reason === "refusal") {
      console.warn(`${model} rechazó la imagen`);
      return {
        kind: "failed",
        canFallback: true,
        result: {
          success: false,
          error: "No se pudo analizar esta imagen. Prueba con otra foto.",
          status: 422,
        },
      };
    }

    const textBlock = message.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return {
        kind: "failed",
        canFallback: true,
        result: {
          success: false,
          error: "No se pudo procesar la respuesta de la IA",
          status: 502,
        },
      };
    }

    const cardData = toCardVisionData(JSON.parse(textBlock.text));
    if (!cardData) {
      // La foto no permite leer el nombre: otro modelo no lo arreglará.
      return {
        kind: "done",
        result: {
          success: false,
          error: "No se pudo identificar el nombre de la carta.",
          status: 422,
        },
      };
    }

    return { kind: "done", result: { success: true, data: cardData } };
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      console.error("API key de Anthropic inválida");
      return {
        kind: "failed",
        canFallback: false,
        result: {
          success: false,
          error: "El servicio de reconocimiento no está configurado.",
          status: 500,
        },
      };
    }
    if (error instanceof Anthropic.RateLimitError) {
      return {
        kind: "failed",
        canFallback: true,
        result: {
          success: false,
          error: "Demasiadas peticiones. Espera unos segundos y vuelve a probar.",
          status: 429,
        },
      };
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`Error de la API con ${model} (${error.status}):`, error.message);
    } else {
      console.error(`Error al analizar la imagen con ${model}:`, error);
    }
    return {
      kind: "failed",
      canFallback: true,
      result: {
        success: false,
        error: "Error al analizar la imagen. Inténtalo de nuevo.",
        status: 502,
      },
    };
  }
}
