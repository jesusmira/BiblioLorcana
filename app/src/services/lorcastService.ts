"use server";

import { fetchJson } from "@/lib/fetcher";
import { API } from "@/lib/constants";
import { LORCAST_NORMALIZATIONS, SEARCH_STRATEGIES } from "@/lib/prompts";
import type { LorcanaCard } from "@/types";

interface SearchCardParams {
  name: string;
  subtitle?: string;
  number?: string;
  setCode?: string;
  isPromo: boolean;
}

interface SearchResult {
  card: LorcanaCard | null;
  isSpecialCard: boolean;
  error?: string;
}

const SPECIAL_RARITIES = ["enchanted", "promo", "special", "epic", "iconic"];

// Lorcast devuelve `{ results: [...] }` en las búsquedas.
const toCardList = (data: unknown): LorcanaCard[] => {
  if (Array.isArray(data)) return data as LorcanaCard[];
  if (data && typeof data === "object" && "results" in data) {
    const results = (data as { results?: unknown }).results;
    if (Array.isArray(results)) return results as LorcanaCard[];
  }
  return [];
};

const isSpecialRarity = (card: LorcanaCard): boolean =>
  SPECIAL_RARITIES.includes(String(card.rarity ?? "").toLowerCase());

const toResult = (card: LorcanaCard): SearchResult => ({
  card,
  isSpecialCard: isSpecialRarity(card),
});

// "221/204 · EN · 3" o "221" -> "221"; "12/P2" -> "12".
const parseCollectorNumber = (value?: string): string => {
  const first = (value ?? "").split("/")[0]?.trim() ?? "";
  return /^\d+[a-z]?$/i.test(first) ? first : "";
};

// Si el número trae "/P2" se trata de un set promo.
const parsePromoSet = (value?: string): string => {
  const afterSlash = (value ?? "").split("/")[1]?.split(/[·.\s]/)[0]?.trim();
  return afterSlash && /^[A-Za-z]/.test(afterSlash) ? afterSlash : "";
};

async function fetchByNumberAndSet(
  setCode: string,
  collectorNumber: string,
): Promise<LorcanaCard | null> {
  try {
    return await fetchJson<LorcanaCard>(
      `${API.LORCAST_BASE}/cards/${encodeURIComponent(setCode)}/${encodeURIComponent(collectorNumber)}`,
    );
  } catch {
    return null;
  }
}

async function searchLorcast(query: string): Promise<LorcanaCard[]> {
  try {
    const data = await fetchJson<unknown>(
      `${API.LORCAST_BASE}/cards/search?q=${encodeURIComponent(query)}`,
    );
    return toCardList(data);
  } catch (error) {
    console.error(`Error en la búsqueda "${query}":`, error);
    return [];
  }
}

export async function searchCard(
  params: SearchCardParams,
): Promise<SearchResult> {
  const name = LORCAST_NORMALIZATIONS.vaianaToMoana(params.name);
  const subtitle = params.subtitle
    ? LORCAST_NORMALIZATIONS.vaianaToMoana(params.subtitle)
    : "";
  const collectorNumber = parseCollectorNumber(params.number);
  const setCode = params.setCode?.trim() || parsePromoSet(params.number);

  // 1. Búsqueda exacta por set + número: es la más fiable.
  if (setCode && collectorNumber) {
    const exact = await fetchByNumberAndSet(setCode, collectorNumber);
    if (exact?.name) return toResult(exact);
  }

  // 2. Búsquedas por nombre, priorizando versiones especiales si lo parece.
  const nameQuery = [name, subtitle].filter(Boolean).join(" ");
  const queries: string[] = [];
  if (params.isPromo) {
    queries.push(SEARCH_STRATEGIES.byNameAndRarity(nameQuery, "enchanted"));
    queries.push(SEARCH_STRATEGIES.byNameAndRarity(nameQuery, "promo"));
  }
  queries.push(SEARCH_STRATEGIES.byName(nameQuery));
  if (subtitle) {
    queries.push(SEARCH_STRATEGIES.byName(name));
  }

  for (const query of queries) {
    const cards = await searchLorcast(query);
    if (!cards.length) continue;

    const byNumber = collectorNumber
      ? cards.find((card) => card.collector_number === collectorNumber)
      : undefined;
    const byVersion = subtitle
      ? cards.find(
          (card) =>
            (card.version ?? "").toLowerCase() === subtitle.toLowerCase(),
        )
      : undefined;

    return toResult(byNumber ?? byVersion ?? cards[0]);
  }

  return {
    card: null,
    isSpecialCard: false,
    error: `No se pudo encontrar la carta "${name}${subtitle ? `, ${subtitle}` : ""}".`,
  };
}
