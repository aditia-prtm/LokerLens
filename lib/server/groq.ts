import type { ApiErrorCode } from "@/lib/core/types";

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_GROQ_MODEL = "openai/gpt-oss-20b";

export class GroqApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number;

  constructor(code: ApiErrorCode, status: number, message: string) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

function extractJsonText(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced && fenced[1]) {
    return fenced[1].trim();
  }
  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

export async function callGroqJson<T = unknown>(params: {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  maxTokens?: number;
}): Promise<T> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new GroqApiError(
      "INTERNAL_ERROR",
      500,
      "Konfigurasi layanan AI belum tersedia di server.",
    );
  }

  const model = process.env.GROQ_MODEL || DEFAULT_GROQ_MODEL;

  const requestGroq = async (useJsonFormat: boolean) => {
    const body: Record<string, unknown> = {
      model,
      temperature: params.temperature ?? 0,
      max_completion_tokens: params.maxTokens ?? 4096,
      messages: [
        { role: "system", content: params.systemPrompt },
        { role: "user", content: params.userPrompt },
      ],
    };
    if (model.startsWith("openai/gpt-oss")) {
      body.reasoning_effort = "low";
    }
    if (useJsonFormat) {
      body.response_format = { type: "json_object" };
    }

    return fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  };

  let response: Response;
  try {
    response = await requestGroq(true);
    if (response.status === 400) {
      const errText = await response.text().catch(() => "");
      console.error("[Groq] HTTP 400, retrying without response_format:", errText.slice(0, 300));
      response = await requestGroq(false);
    }
  } catch {
    throw new GroqApiError(
      "LLM_ERROR",
      502,
      "Gagal menghubungi layanan AI. Silakan coba lagi.",
    );
  }

  if (response.status === 429) {
    throw new GroqApiError(
      "RATE_LIMITED",
      429,
      "Layanan AI sedang sibuk, coba lagi sebentar.",
    );
  }

  if (!response.ok) {
    const errBody = await response.text().catch(() => "");
    console.error(`[Groq] HTTP ${response.status}:`, errBody.slice(0, 400));
    throw new GroqApiError(
      "LLM_ERROR",
      502,
      `Layanan AI gagal memproses permintaan (HTTP ${response.status}).`,
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new GroqApiError(
      "LLM_ERROR",
      502,
      "Respons layanan AI tidak dapat dibaca.",
    );
  }

  const content = (
    payload as { choices?: Array<{ message?: { content?: string } }> }
  )?.choices?.[0]?.message?.content;

  if (typeof content !== "string" || content.trim().length === 0) {
    throw new GroqApiError(
      "LLM_ERROR",
      502,
      "Layanan AI mengembalikan respons kosong.",
    );
  }

  try {
    return JSON.parse(extractJsonText(content)) as T;
  } catch {
    throw new GroqApiError(
      "LLM_ERROR",
      502,
      "Format respons AI tidak valid.",
    );
  }
}
