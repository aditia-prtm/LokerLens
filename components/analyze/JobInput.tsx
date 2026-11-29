"use client";

import { FileText, Image as ImageIcon, Lock, ScanSearch, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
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
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle>Masukkan Lowongan Kerja</CardTitle>
            <CardDescription>
              Tempel teks lowongan atau unggah gambar poster loker (khusus akun terdaftar).
            </CardDescription>
          </div>
          {tab === "text" && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => onChange(SAMPLE_JOB_TEXT)}
              disabled={loading}
            >
              Pakai Contoh Loker
            </Button>
          )}
        </div>

        {/* Tabs Teks | Gambar */}
        <div
          role="tablist"
          aria-label="Metode input lowongan"
          className="mt-4 inline-grid grid-cols-2 rounded-xl bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "text"}
            onClick={() => setTab("text")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "text"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            Teks
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "image"}
            onClick={() => setTab("image")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "image"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            Gambar
            {!isLoggedIn && <Lock className="h-3 w-3 text-slate-400" />}
          </button>
        </div>
      </CardHeader>

      <CardContent>
        {tab === "image" && !isLoggedIn ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-base font-semibold text-slate-900">
              Fitur Khusus Pengguna Terdaftar
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-600">
              Masuk atau buat akun gratis untuk mengunggah poster/screenshot lowongan kerja dan mengekstrak teksnya otomatis.
            </p>
            <Link
              href="/login?next=/analyze"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Masuk / Daftar Sekarang
            </Link>
          </div>
        ) : tab === "image" ? (
          <div className="space-y-4">
            <div className="flex items-start gap-2.5 rounded-xl border border-teal-200 bg-teal-50 p-3 text-xs text-teal-900">
              <ShieldCheck className="h-4 w-4 shrink-0 text-teal-600 mt-0.5" />
              <p>
                Privasi terjaga: gambar diproses langsung di browser (OCR) dan tidak dikirim atau disimpan di server.
              </p>
            </div>

            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/60 p-8 text-center hover:border-indigo-400 hover:bg-indigo-50/30 transition-colors cursor-pointer">
              <ImageIcon className="h-8 w-8 text-indigo-500" />
              <span className="mt-2 text-sm font-semibold text-slate-800">
                Pilih gambar poster atau screenshot loker
              </span>
              <span className="mt-1 text-xs text-slate-500">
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
              <div className="space-y-2 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
                <div className="flex items-center justify-between text-xs font-medium text-indigo-900">
                  <span>Membaca teks dari gambar...</span>
                  <span>{ocrProgress}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-indigo-100">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-200"
                    style={{ width: `${ocrProgress}%` }}
                  />
                </div>
              </div>
            )}

            {previewUrl && !ocrLoading && (
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="Preview gambar lowongan"
                  className="mx-auto max-h-56 rounded-lg object-contain"
                />
              </div>
            )}

            {ocrError && (
              <p className="text-xs font-medium text-rose-600">{ocrError}</p>
            )}
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit();
            }}
            className="space-y-4"
          >
            <div>
              <label htmlFor="job-text-input" className="sr-only">
                Teks lowongan kerja
              </label>
              <textarea
                id="job-text-input"
                rows={10}
                value={jobText}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Tempel teks lowongan di sini (minimal 50 karakter)..."
                disabled={loading}
                className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span
                  className={
                    errorMessage
                      ? "font-medium text-rose-600"
                      : "text-slate-500"
                  }
                >
                  {errorMessage ??
                    `Minimal ${JOB_TEXT_MIN_LENGTH} karakter untuk hasil ekstraksi yang akurat.`}
                </span>
                <span
                  className={
                    charCount > JOB_TEXT_MAX_LENGTH
                      ? "font-semibold text-rose-600"
                      : "text-slate-500"
                  }
                >
                  {charCount} / {JOB_TEXT_MAX_LENGTH}
                </span>
              </div>
            </div>

            <div className="flex justify-end">
              <Button type="submit" size="lg" loading={loading}>
                <ScanSearch className="h-4 w-4" aria-hidden="true" />
                {loading ? "Mengekstrak Skill..." : "Analisis Lowongan"}
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
