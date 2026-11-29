import { NextResponse } from "next/server";
import type { ApiErrorCode } from "@/lib/core/types";
import { GroqApiError } from "./groq";

export function apiError(
  code: ApiErrorCode,
  message: string,
  status: number,
): NextResponse {
  return NextResponse.json({ error: { code, message } }, { status });
}

export function handleRouteError(err: unknown): NextResponse {
  if (err instanceof GroqApiError) {
    return apiError(err.code, err.message, err.status);
  }
  return apiError(
    "INTERNAL_ERROR",
    "Terjadi kesalahan pada server. Silakan coba lagi.",
    500,
  );
}
