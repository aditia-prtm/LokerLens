"use client";

import { Eye, EyeOff, MailCheck, UserPlus } from "lucide-react";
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
  const [showPassword, setShowPassword] = useState(false);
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
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
        <MailCheck className="mx-auto h-9 w-9 text-emerald-400" aria-hidden="true" />
        <h3 className="mt-3 text-base font-semibold text-white">
          Cek Email Kamu
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
          Kami telah mengirim tautan konfirmasi ke <strong className="text-white">{email}</strong>.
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
          className="block text-xs font-medium text-zinc-300 mb-1.5"
        >
          Email
        </label>
        <input
          id="register-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@email.com"
          className="w-full rounded-xl border border-white/12 bg-[#0c0c0e] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/15"
        />
      </div>

      <div>
        <label
          htmlFor="register-password"
          className="block text-xs font-medium text-zinc-300 mb-1.5"
        >
          Password (min. 6 karakter)
        </label>
        <div className="relative">
          <input
            id="register-password"
            type={showPassword ? "text" : "password"}
            required
            minLength={6}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 6 karakter"
            className="w-full rounded-xl border border-white/12 bg-[#0c0c0e] py-2.5 pl-3.5 pr-10 text-sm text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/15"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

      <Button type="submit" className="w-full" size="lg" loading={loading}>
        <UserPlus className="h-4 w-4" aria-hidden="true" />
        Buat Akun
      </Button>
    </form>
  );
}
