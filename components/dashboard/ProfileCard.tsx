"use client";

import { Save, User as UserIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import { createClient } from "@/lib/supabase/client";

interface ProfileCardProps {
  userId: string;
  email: string;
  initialDisplayName: string;
}

export function ProfileCard({
  userId,
  email,
  initialDisplayName,
}: ProfileCardProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const [displayName, setDisplayName] = useState(initialDisplayName);
  const [saving, setSaving] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;

    const trimmed = displayName.trim();
    setSaving(true);
    const { error } = await supabase.from("profiles").upsert(
      {
        id: userId,
        display_name: trimmed.length > 0 ? trimmed : null,
      },
      { onConflict: "id" },
    );
    setSaving(false);

    if (error) {
      showToast({
        tone: "error",
        message: `Gagal menyimpan profil (${error.message}).`,
      });
      return;
    }

    showToast({ tone: "success", message: "Nama tampilan diperbarui." });
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserIcon className="h-4 w-4 text-[#0f5132]" aria-hidden="true" />
          Profil Akun
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <p className="text-xs text-[#4b5b52]">Email</p>
            <p className="mt-0.5 truncate text-sm font-medium text-[#111c16]">{email}</p>
          </div>
          <div>
            <label
              htmlFor="display-name-input"
              className="block text-xs font-medium text-[#111c16] mb-1.5"
            >
              Nama Tampilan
            </label>
            <input
              id="display-name-input"
              type="text"
              maxLength={80}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={email.split("@")[0]}
              className="w-full rounded-xl border border-[#d1dbd4] bg-[#fafbf9] px-3.5 py-2 text-sm text-[#111c16] placeholder:text-[#728278] focus:border-[#0f5132] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0f5132]/15"
            />
          </div>
          <Button type="submit" size="sm" variant="primary" loading={saving}>
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            Simpan Nama
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
