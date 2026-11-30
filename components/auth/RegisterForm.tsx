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
      <div className="rounded-xl border border-[#bbf7d0] bg-[#ecfdf5] p-5 text-center">
        <MailCheck className="mx-auto h-9 w-9 text-[#0f5132]" aria-hidden="true" />
        <h3 className="mt-3 text-base font-semibold text-[#111c16]">
          Cek Email Kamu
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#4b5b52]">
          Kami telah mengirim tautan konfirmasi ke <strong className="text-[#111c16]">{email}</strong>.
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
          className="block text-xs font-medium text-[#111c16] mb-1.5"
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
          className="w-full rounded-xl border border-[#d1dbd4] bg-[#fafbf9] px-3.5 py-2.5 text-sm text-[#111c16] placeholder:text-[#728278] focus:border-[#0f5132] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0f5132]/15"
        />
      </div>

      <div>
        <label
          htmlFor="register-password"
          className="block text-xs font-medium text-[#111c16] mb-1.5"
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
            className="w-full rounded-xl border border-[#d1dbd4] bg-[#fafbf9] py-2.5 pl-3.5 pr-10 text-sm text-[#111c16] placeholder:text-[#728278] focus:border-[#0f5132] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0f5132]/15"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#4b5b52] hover:bg-[#eef3ef] hover:text-[#111c16]"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

      <Button type="submit" className="w-full" size="lg" loading={loading}>
        <UserPlus className="h-4 w-4" aria-hidden="true" />
        Buat Akun
      </Button>
    </form>
  );
}
