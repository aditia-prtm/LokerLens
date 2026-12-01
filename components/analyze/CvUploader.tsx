"use client";

import { FileText, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { CV_TEXT_MIN_LENGTH } from "@/lib/core/constants";
import type { CvExtractedSkill } from "@/lib/core/types";
import { parseDocxFile } from "@/lib/file/parse-docx";
import { parsePdfFile } from "@/lib/file/parse-pdf";

interface CvUploaderProps {
  open: boolean;
  onClose: () => void;
  onExtracted: (skills: CvExtractedSkill[]) => void;
}

export function CvUploader({ open, onClose, onExtracted }: CvUploaderProps) {
  const [cvText, setCvText] = useState("");
  const [parsingFile, setParsingFile] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const lower = file.name.toLowerCase();
    setParsingFile(true);
    setError(null);

    try {
      let extractedText = "";
      if (lower.endsWith(".pdf") || file.type === "application/pdf") {
        extractedText = await parsePdfFile(file);
      } else if (
        lower.endsWith(".docx") ||
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        extractedText = await parseDocxFile(file);
      } else if (
        lower.endsWith(".txt") ||
        lower.endsWith(".md") ||
        file.type === "text/plain"
      ) {
        extractedText = await file.text();
      } else {
        setError("Format tidak didukung. Gunakan file PDF, DOCX, TXT, atau tempel teks CV.");
        return;
      }

      if (extractedText.trim().length < CV_TEXT_MIN_LENGTH) {
        setError(
          "Teks dari file CV terlalu sedikit atau kosong (pastikan PDF bukan hasil scan gambar).",
        );
      }
      setCvText(extractedText);
    } catch {
      setError("Gagal membaca file CV. Coba salin teks CV dan tempel langsung di bawah.");
    } finally {
      setParsingFile(false);
    }
  }

  async function handleSubmit() {
    const trimmed = cvText.trim();
    if (trimmed.length < CV_TEXT_MIN_LENGTH) {
      setError(`Teks CV minimal ${CV_TEXT_MIN_LENGTH} karakter.`);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/extract-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cvText: trimmed }),
      });

      const data = await res.json();
      if (!res.ok) {
        const msg = data?.error?.message ?? "Gagal membaca CV.";
        setError(msg);
        return;
      }

      onExtracted(data.skills ?? []);
      onClose();
    } catch {
      setError("Koneksi gagal. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Isi Skill Otomatis dari CV" dark>
      <div className="space-y-4">
        <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs text-emerald-300">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" aria-hidden="true" />
          <p>
            Privasi terjaga: file CV dibaca langsung di browser dan tidak disimpan di server.
          </p>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-200 mb-1.5">
            Unggah file CV (.pdf, .docx, .txt) atau tempel isi CV:
          </label>
          <input
            type="file"
            accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
            onChange={handleFileSelect}
            disabled={parsingFile || loading}
            className="block w-full text-xs text-zinc-400 file:mr-3 file:rounded-full file:border file:border-white/15 file:bg-white/[0.06] file:px-3.5 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-white/10"
          />
          {parsingFile && (
            <p className="mt-1.5 text-xs text-emerald-400 font-medium">
              Sedang membaca isi file CV...
            </p>
          )}
        </div>

        <textarea
          rows={7}
          value={cvText}
          onChange={(e) => setCvText(e.target.value)}
          placeholder="Teks CV akan muncul di sini setelah upload, atau tempel langsung dari CV kamu..."
          disabled={parsingFile || loading}
          className="w-full rounded-xl border border-white/12 bg-[#0c0c0e] p-3 text-sm text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none"
        />

        {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={parsingFile || loading}
            className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10 disabled:opacity-50"
          >
            Batal
          </button>
          <Button
            onClick={handleSubmit}
            loading={loading}
            disabled={parsingFile}
            className="!rounded-full !bg-white !text-zinc-950 hover:!bg-zinc-200"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Proses CV
          </Button>
        </div>
      </div>
    </Modal>
  );
}
