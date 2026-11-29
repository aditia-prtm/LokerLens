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
    <Modal open={open} onClose={onClose} title="Isi Skill Otomatis dari CV">
      <div className="space-y-4">
        <div className="flex items-start gap-2.5 rounded-xl border border-teal-200 bg-teal-50 p-3 text-xs text-teal-900">
          <ShieldCheck className="h-4 w-4 shrink-0 text-teal-600 mt-0.5" />
          <p>
            Privasi terjaga: file CV dibaca langsung di browser dan tidak disimpan di server.
          </p>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Unggah file CV (.pdf, .docx, .txt) atau tempel isi CV:
          </label>
          <input
            type="file"
            accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
            onChange={handleFileSelect}
            disabled={parsingFile || loading}
            className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border file:border-slate-300 file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-50"
          />
          {parsingFile && (
            <p className="mt-1.5 text-xs text-indigo-600">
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
          className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />

        {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

        <div className="flex justify-end gap-2">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={parsingFile || loading}
          >
            Batal
          </Button>
          <Button
            onClick={handleSubmit}
            loading={loading}
            disabled={parsingFile}
          >
            <FileText className="h-4 w-4" />
            Proses CV
          </Button>
        </div>
      </div>
    </Modal>
  );
}
