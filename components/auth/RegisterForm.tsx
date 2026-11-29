"use client";

import { MailCheck, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { createClient } from "@/lib/supabase/client";

export function RegisterForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsConfirm, setNeedsConfirm] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setError("Supabase belum dikonfigurasi di .env.local.");
      return;
    }

    setLoading(true);
    setError(null);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (data.session) {
      showToast({ tone: "success", message: "Akun berhasil dibuat!" });
      router.push(nextPath);
      router.refresh();
    } else {
      setNeedsConfirm(true);
    }
  }

  if (needsConfirm) {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
        <MailCheck className="mx-auto h-9 w-9 text-emerald-400" aria-hidden="true" />
        <h3 className="mt-3 text-base font-semibold text-stone-100">
          Cek Email Kamu
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
          Kami telah mengirim tautan konfirmasi ke <strong>{email}</strong>.
          Klik tautan tersebut untuk mengaktifkan akun.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="register-email"
          className="block text-xs font-medium text-neutral-300 mb-1.5"
        >
          Email
        </label>
        <input
          id="register-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@email.com"
          className="w-full rounded-xl border border-neutral-700 bg-[#0c0c0c] px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-neutral-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
      </div>

      <div>
        <label
          htmlFor="register-password"
          className="block text-xs font-medium text-neutral-300 mb-1.5"
        >
          Password (min. 6 karakter)
        </label>
        <input
          id="register-password"
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimal 6 karakter"
          className="w-full rounded-xl border border-neutral-700 bg-[#0c0c0c] px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-neutral-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
      </div>

      {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

      <Button type="submit" className="w-full" size="lg" loading={loading}>
        <UserPlus className="h-4 w-4" aria-hidden="true" />
        Buat Akun
      </Button>
    </form>
  );
}
