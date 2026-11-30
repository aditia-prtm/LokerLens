"use client";

import { Eye, EyeOff, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { createClient } from "@/lib/supabase/client";

export function LoginForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) {
      setError("Supabase belum dikonfigurasi di .env.local.");
      return;
    }

    setLoading(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (signInError) {
      setError("Email atau password salah. Silakan periksa kembali.");
      return;
    }

    showToast({ tone: "success", message: "Berhasil masuk!" });
    router.push(nextPath);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="login-email"
          className="block text-xs font-medium text-[#111c16] mb-1.5"
        >
          Email
        </label>
        <input
          id="login-email"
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
          htmlFor="login-password"
          className="block text-xs font-medium text-[#111c16] mb-1.5"
        >
          Password
        </label>
        <div className="relative">
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password"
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
        <LogIn className="h-4 w-4" aria-hidden="true" />
        Masuk
      </Button>
    </form>
  );
}
