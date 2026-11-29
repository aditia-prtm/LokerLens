import { NextResponse } from "next/server";
import { CV_TEXT_MAX_LENGTH, CV_TEXT_MIN_LENGTH } from "@/lib/core/constants";
import {
  buildExtractCvUserPrompt,
  EXTRACT_CV_SYSTEM_PROMPT,
} from "@/lib/core/prompts";
import { validateCvExtraction } from "@/lib/core/validate";
import { apiError, handleRouteError } from "@/lib/server/api-response";
import { callGroqJson } from "@/lib/server/groq";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  if (!supabase) {
    return apiError(
      "UNAUTHORIZED",
      "Autentikasi belum dikonfigurasi. Silakan login terlebih dahulu.",
      401,
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return apiError(
      "UNAUTHORIZED",
      "Silakan login untuk menggunakan fitur isi skill dari CV.",
      401,
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiError("INVALID_INPUT", "Body request harus berupa JSON valid.", 400);
  }

  const rawText =
    body && typeof body === "object" && "cvText" in body
      ? (body as { cvText: unknown }).cvText
      : undefined;

  if (typeof rawText !== "string") {
    return apiError("INVALID_INPUT", "Teks CV wajib diisi.", 400);
  }

  const cvText = rawText.trim();
  if (cvText.length < CV_TEXT_MIN_LENGTH) {
    return apiError(
      "INVALID_INPUT",
      `Teks CV terlalu pendek (minimal ${CV_TEXT_MIN_LENGTH} karakter).`,
      400,
    );
  }
  if (cvText.length > CV_TEXT_MAX_LENGTH) {
    return apiError(
      "INVALID_INPUT",
      `Teks CV terlalu panjang (maksimal ${CV_TEXT_MAX_LENGTH} karakter).`,
      400,
    );
  }

  try {
    const userPrompt = buildExtractCvUserPrompt(cvText);

    let skills = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      const raw = await callGroqJson({
        systemPrompt: EXTRACT_CV_SYSTEM_PROMPT,
        userPrompt,
        temperature: 0,
        maxTokens: 4096,
      });
      skills = validateCvExtraction(raw);
      if (skills) break;
    }

    if (!skills) {
      return apiError(
        "LLM_ERROR",
        "Format hasil pembacaan CV tidak sesuai. Silakan coba lagi.",
        502,
      );
    }

    if (skills.length === 0) {
      return apiError(
        "NO_SKILLS_FOUND",
        "Tidak ada skill yang terdeteksi dari CV tersebut.",
        422,
      );
    }

    return NextResponse.json({ skills }, { status: 200 });
  } catch (err) {
    return handleRouteError(err);
  }
}
