import { NextResponse } from "next/server";

import { extractCardFromImage } from "@/lib/cardVision";

export async function POST(request: Request): Promise<NextResponse> {
  let imageBase64: unknown;
  try {
    ({ imageBase64 } = (await request.json()) as { imageBase64?: unknown });
  } catch {
    return NextResponse.json(
      { success: false, error: "Petición no válida" },
      { status: 400 },
    );
  }

  if (typeof imageBase64 !== "string" || !imageBase64) {
    return NextResponse.json(
      { success: false, error: "No se recibió imagen" },
      { status: 400 },
    );
  }

  const result = await extractCardFromImage(imageBase64);
  if (!result.success) {
    return NextResponse.json(
      { success: false, error: result.error },
      { status: result.status },
    );
  }

  return NextResponse.json({ success: true, data: result.data });
}
