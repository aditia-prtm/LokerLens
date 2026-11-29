import { NextResponse } from "next/server";
import {
  JOB_TEXT_MAX_LENGTH,
  JOB_TEXT_MIN_LENGTH,
} from "@/lib/core/constants";
import {
  buildExtractSkillsUserPrompt,
  EXTRACT_SKILLS_SYSTEM_PROMPT,
} from "@/lib/core/prompts";
import { validateExtraction } from "@/lib/core/validate";
import { apiError, handleRouteError } from "@/lib/server/api-response";
import { callGroqJson } from "@/lib/server/groq";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiError("INVALID_INPUT", "Body request harus berupa JSON valid.", 400);
  }

  const rawText =
    body && typeof body === "object" && "jobText" in body
      ? (body as { jobText: unknown }).jobText
      : undefined;

  if (typeof rawText !== "string") {
    return apiError("INVALID_INPUT", "Teks lowongan wajib diisi.", 400);
  }

  const jobText = rawText.trim();
  if (jobText.length < JOB_TEXT_MIN_LENGTH) {
    return apiError(
      "INVALID_INPUT",
      `Teks lowongan terlalu pendek (minimal ${JOB_TEXT_MIN_LENGTH} karakter).`,
      400,
    );
  }
  if (jobText.length > JOB_TEXT_MAX_LENGTH) {
    return apiError(
      "INVALID_INPUT",
      `Teks lowongan terlalu panjang (maksimal ${JOB_TEXT_MAX_LENGTH} karakter).`,
      400,
    );
  }

  try {
    const userPrompt = buildExtractSkillsUserPrompt(jobText);

    let validated = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      const raw = await callGroqJson({
        systemPrompt: EXTRACT_SKILLS_SYSTEM_PROMPT,
        userPrompt,
        temperature: 0,
        maxTokens: 4096,
      });
      validated = validateExtraction(raw);
      if (validated) break;
    }

    if (!validated) {
      return apiError(
        "LLM_ERROR",
        "Format hasil ekstraksi AI tidak sesuai. Silakan coba lagi.",
        502,
      );
    }

    if (validated.skills.length === 0) {
      return apiError(
        "NO_SKILLS_FOUND",
        "Skill tidak terdeteksi, coba tempel teks lowongan yang lebih lengkap.",
        422,
      );
    }

    return NextResponse.json(validated, { status: 200 });
  } catch (err) {
    return handleRouteError(err);
  }
}
