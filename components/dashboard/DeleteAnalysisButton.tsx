"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { createClient } from "@/lib/supabase/client";

export function DeleteAnalysisButton({ id }: { id: string }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!window.confirm("Yakin ingin menghapus riwayat analisis ini?")) return;
    const supabase = createClient();
    if (!supabase) return;

    setLoading(true);
    const { error } = await supabase.from("analyses").delete().eq("id", id);
    setLoading(false);

    if (error) {
      showToast({ tone: "error", message: "Gagal menghapus riwayat." });
      return;
    }

    showToast({ tone: "success", message: "Riwayat analisis dihapus." });
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      aria-label="Hapus riwayat analisis"
      className="rounded-lg p-1.5 text-zinc-400 hover:bg-rose-500/15 hover:text-rose-400 disabled:opacity-50"
    >
      <Trash2 className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
