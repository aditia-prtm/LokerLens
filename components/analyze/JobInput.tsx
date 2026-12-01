"use client";

import {
  ArrowRight,
  FileText,
  Image as ImageIcon,
  Info,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useToast } from "@/components/ui/Toast";
import {
  JOB_TEXT_MAX_LENGTH,
  JOB_TEXT_MIN_LENGTH,
} from "@/lib/core/constants";
import { extractTextFromImage } from "@/lib/file/ocr";

const SAMPLE_JOB_TEXT = `Lowongan: Junior Frontend Developer

Kami mencari Frontend Developer yang antusias untuk bergabung dengan tim produk kami.

Kualifikasi Wajib:
- Menguasai HTML, CSS, dan JavaScript modern (ES6+)
- Berpengalaman membangun antarmuka dengan React atau Next.js
- Terbiasa menggunakan Tailwind CSS dan Responsive Design
- Memahami konsumsi REST API dan manajemen kode menggunakan Git
- Mampu berkomunikasi dengan baik dan bekerja dalam tim

Nilai Tambah:
- Mengenal TypeScript dan Testing dasar
- Terbiasa dengan Figma untuk membaca desain UI/UX`;

interface JobInputProps {
  jobText: string;
  isLoggedIn: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
  errorMessage: string | null;
}

export function JobInput({
  jobText,
  isLoggedIn,
  onChange,
  onSubmit,
  loading,
  errorMessage,
}: JobInputProps) {
  const { showToast } = useToast();
  const [tab, setTab] = useState<"text" | "image">("text");
  const [showTip, setShowTip] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrError, setOcrError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const charCount = jobText.trim().length;

  async function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setOcrError("Pilih file gambar (PNG, JPG, atau WEBP).");
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
    setOcrError(null);
    setOcrProgress(0);
    setOcrLoading(true);

    try {
      const text = await extractTextFromImage(file, setOcrProgress);
      if (!text || text.length < 20) {
        setOcrError(
          "Teks pada gambar kurang jelas atau tidak terbaca. Coba gambar dengan resolusi lebih tajam.",
        );
        return;
      }

      onChange(text.slice(0, JOB_TEXT_MAX_LENGTH));
      setTab("text");
      showToast({
        tone: "success",
        message: "Teks dari gambar berhasil dibaca! Silakan periksa sebelum analisis.",
      });
    } catch {
      setOcrError("Gagal membaca teks dari gambar. Silakan coba gambar lain.");
    } finally {
      setOcrLoading(false);
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (tab === "image") {
          setTab("text");
          return;
        }
        onSubmit();
      }}
      className="mx-auto w-full max-w-3xl rounded-3xl border border-white/12 bg-[#141417]/95 p-4 sm:p-5 text-white shadow-2xl shadow-black/80 backdrop-blur-xl"
    >
      {/* Top Mode Badge */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-xs font-medium text-zinc-200">
          {tab === "text" ? "Teks ke Analisis Skill" : "Poster ke Analisis Skill"}
        </span>
        <span className="font-mono text-[11px] text-zinc-500">
          Min {JOB_TEXT_MIN_LENGTH} karakter
        </span>
      </div>

      {/* Main Body Area */}
      {tab === "image" && !isLoggedIn ? (
        <div className="mt-4 rounded-2xl border border-white/10 bg-[#0c0c0e] p-7 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-3 text-base font-semibold text-white">
            Fitur Khusus Pengguna Terdaftar
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400">
            Masuk atau buat akun gratis untuk mengunggah poster/screenshot lowongan kerja dan mengekstrak teksnya otomatis.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/login?next=/analyze"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
            >
              Masuk / Daftar Sekarang
            </Link>
          </div>
        </div>
      ) : tab === "image" ? (
        <div className="mt-4 space-y-4">
          <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs text-emerald-300">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" aria-hidden="true" />
            <p>
              Privasi terjaga: gambar diproses langsung di browser (OCR) dan tidak dikirim atau disimpan di server.
            </p>
          </div>

          <label className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-[#0c0c0e] p-8 text-center hover:border-white/40 hover:bg-white/[0.03] transition-colors cursor-pointer">
            <ImageIcon className="h-8 w-8 text-zinc-300" aria-hidden="true" />
            <span className="mt-2.5 text-sm font-semibold text-white">
              Pilih gambar poster atau screenshot loker
            </span>
            <span className="mt-1 text-xs text-zinc-400">
              Format PNG, JPG, atau WEBP
            </span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageSelect}
              disabled={ocrLoading}
              className="sr-only"
            />
          </label>

          {ocrLoading && (
            <div className="space-y-2 rounded-2xl border border-white/10 bg-[#0c0c0e] p-4">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-200">
                <span>Membaca teks dari gambar...</span>
                <span className="font-mono text-emerald-400 font-semibold">{ocrProgress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-200"
                  style={{ width: `${ocrProgress}%` }}
                />
              </div>
            </div>
          )}

          {previewUrl && !ocrLoading && (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0e] p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Preview gambar lowongan"
                className="mx-auto max-h-56 rounded-xl object-contain"
              />
            </div>
          )}

          {ocrError && (
            <p className="text-xs font-medium text-rose-400">{ocrError}</p>
          )}
        </div>
      ) : (
        <div className="mt-4">
          {/* Attachment Square + Tip Pill (matching reference layout) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTab("image")}
              className="flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/[0.04] text-zinc-300 hover:border-white/30 hover:bg-white/[0.08] hover:text-white transition-colors"
              title="Unggah poster atau screenshot loker"
            >
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
              <span className="text-[10px] font-medium">Poster</span>
            </button>

            <button
              type="button"
              onClick={() => setShowTip((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                showTip
                  ? "border-white/30 bg-white/15 text-white"
                  : "border-white/12 bg-white/[0.05] text-zinc-300 hover:bg-white/10"
              }`}
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              Tip
            </button>
          </div>

          {showTip && (
            <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-300">
              Salin bagian <strong className="text-white">Kualifikasi / Requirements</strong> dan{" "}
              <strong className="text-white">Tanggung Jawab</strong> dari lowongan kerja agar AI mengekstrak skill wajib dan nilai tambah secara akurat.
            </div>
          )}

          {/* Main Prompt Textarea */}
          <div className="mt-4">
            <label htmlFor="job-text-input" className="sr-only">
              Teks lowongan kerja
            </label>
            <textarea
              id="job-text-input"
              rows={5}
              value={jobText}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Tempel teks lowongan kerja di sini (kualifikasi, tech stack, tanggung jawab)..."
              disabled={loading}
              className="w-full resize-y bg-transparent text-sm sm:text-base leading-relaxed text-white placeholder:text-zinc-500 focus:outline-none disabled:opacity-60"
            />
            <div className="mt-1 flex items-center justify-between gap-2 text-xs">
              <span className={errorMessage ? "font-medium text-rose-400" : "text-transparent select-none"}>
                {errorMessage ?? "."}
              </span>
              <span
                className={
                  charCount > JOB_TEXT_MAX_LENGTH
                    ? "font-mono font-semibold text-rose-400"
                    : "font-mono text-zinc-500"
                }
              >
                {charCount}/{JOB_TEXT_MAX_LENGTH}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Control Bar (always visible in both Teks & Gambar tabs) */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Pill Switcher */}
          <div
            role="tablist"
            aria-label="Metode input lowongan"
            className="inline-flex items-center rounded-full border border-white/10 bg-[#09090b] p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "text"}
              onClick={() => setTab("text")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors ${
                tab === "text"
                  ? "bg-white/15 font-semibold text-white"
                  : "font-medium text-zinc-400 hover:text-white"
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Teks
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "image"}
              onClick={() => setTab("image")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors ${
                tab === "image"
                  ? "bg-white/15 font-semibold text-white"
                  : "font-medium text-zinc-400 hover:text-white"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Gambar
              {!isLoggedIn && <Lock className="h-3 w-3 opacity-70" aria-hidden="true" />}
            </button>
          </div>

          {tab === "text" && (
            <button
              type="button"
              onClick={() => onChange(SAMPLE_JOB_TEXT)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10 transition-colors disabled:opacity-50"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Contoh Loker
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 ml-auto">
          {tab === "text" && jobText.length > 0 && (
            <button
              type="button"
              onClick={() => onChange("")}
              disabled={loading}
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors disabled:opacity-50"
            >
              Reset
            </button>
          )}

          {tab === "text" && (
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Mengekstrak Skill...
                </>
              ) : (
                <>
                  Analisis Loker
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
