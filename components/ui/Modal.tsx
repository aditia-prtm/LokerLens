"use client";

import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  dark?: boolean;
}

export function Modal({ open, onClose, title, children, dark = true }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className={`fixed inset-0 backdrop-blur-xs ${
          dark ? "bg-black/70" : "bg-[#111c16]/45"
        }`}
        onClick={onClose}
      />
      <div
        className={`relative z-10 w-full max-w-md rounded-2xl border p-6 shadow-xl ${
          dark
            ? "border-white/12 bg-[#141417] text-white"
            : "border-[#e2e8e3] bg-white text-[#111c16]"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="modal-title"
            className={`text-lg font-semibold ${dark ? "text-white" : "text-[#111c16]"}`}
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className={`rounded-lg p-1.5 focus-visible:outline-none focus-visible:ring-2 ${
              dark
                ? "text-zinc-400 hover:bg-white/10 hover:text-white focus-visible:ring-white/60"
                : "text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16] focus-visible:ring-[#0f5132]"
            }`}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}
