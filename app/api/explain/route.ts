import { NextResponse } from "next/server";
import {
  buildExplainUserPrompt,
  EXPLAIN_SYSTEM_PROMPT,
} from "@/lib/core/prompts";
import { apiError, handleRouteError } from "@/lib/server/api-response";
import { callGroqJson } from "@/lib/server/groq";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiError("INVALID_INPUT", "Body request harus berupa JSON valid.", 400);
  }

  if (!body || typeof body !== "object") {
    return apiError("INVALID_INPUT", "Data analisis tidak valid.", 400);
  }

  const { jobTitle, score, matched, gaps } = body as Record<string, unknown>;

  if (
    typeof jobTitle !== "string" ||
    jobTitle.trim().length === 0 ||
    typeof score !== "number" ||
    !Number.isFinite(score) ||
    score < 0 ||
    score > 100 ||
    !Array.isArray(matched) ||
    !Array.isArray(gaps)
  ) {
    return apiError(
      "INVALID_INPUT",
      "Parameter jobTitle, score, matched, dan gaps wajib valid.",
      400,
    );
  }

  try {
    const raw = await callGroqJson<{ explanation?: unknown }>({
      systemPrompt: EXPLAIN_SYSTEM_PROMPT,
      userPrompt: buildExplainUserPrompt({
        jobTitle: jobTitle.trim(),
        score: Math.round(score),
        matched: matched.slice(0, 20),
        gaps: gaps.slice(0, 20),
      }),
      temperature: 0.3,
      maxTokens: 1500,
    });

    const explanation =
      typeof raw?.explanation === "string" ? raw.explanation.trim() : "";

    if (!explanation) {
      return apiError(
        "LLM_ERROR",
        "AI gagal menyusun penjelasan hasil.",
        502,
      );
    }

    return NextResponse.json({ explanation }, { status: 200 });
  } catch (err) {
    return handleRouteError(err);
  }
}
