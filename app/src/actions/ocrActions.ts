"use server";

import { extractCardFromImage } from "@/lib/cardVision";
import type { CardVisionData } from "@/lib/cardVision";

interface OcrResponse {
  success: boolean;
  data?: CardVisionData;
  error?: string;
}

export async function extractTextFromImage(
  imageBase64: string,
): Promise<OcrResponse> {
  const result = await extractCardFromImage(imageBase64);
  return result.success
    ? { success: true, data: result.data }
    : { success: false, error: result.error };
}
