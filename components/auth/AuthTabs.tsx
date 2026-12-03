"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Logo } from "@/components/ui/Logo";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";

export function AuthTabs() {
  const searchParams = useSearchParams();
  const nextRaw = searchParams.get("next") ?? "/profile";
  const nextPath =
    nextRaw.startsWith("/") && !nextRaw.startsWith("//")
      ? nextRaw
      : "/profile";
  const [tab, setTab] = useState<"login" | "register">("login");
  const prefersReduced = useReducedMotion();
  const configured = isSupabaseConfigured();

  return (
    <Card className="w-full max-w-lg lg:ml-auto">
      <CardContent className="p-6 sm:p-8">
        <div className="mb-5 flex justify-center items-center gap-2.5">
          <Logo size={28} mono className="text-white" />
          <span className="text-lg font-bold tracking-tight text-white">
            StackMatch
          </span>
        </div>

        <div className="mb-6 flex flex-col justify-center items-center">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            {tab === "login" ? "Masuk ke akunmu" : "Buat akun baru"}
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            {tab === "login"
              ? "Gunakan email dan password yang sudah terdaftar."
              : "Daftar gratis untuk menyimpan riwayat dan progres roadmap."}
          </p>
        </div>

        {!configured && (
          <div className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
            <strong>Catatan Setup:</strong> Variabel{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
            <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> belum diisi di{" "}
            <code>.env.local</code>. Mode guest di{" "}
            <code>/</code> dan <code>/roadmap</code> tetap bisa dipakai.
          </div>
        )}

        <div
          role="tablist"
          className="mb-6 grid grid-cols-2 rounded-xl border border-white/10 bg-[#09090b] p-1"
        >
          {(["login", "register"] as const).map((item) => {
            const active = tab === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item)}
                className={`relative h-10 rounded-lg text-sm font-semibold transition-colors ${
                  active ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="auth-tab-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0.12 }
                        : { type: "spring", stiffness: 400, damping: 32 }
                    }
                    className="absolute inset-0 rounded-lg bg-white/15"
                  />
                )}
                <span className="relative z-10">
                  {item === "login" ? "Masuk" : "Daftar"}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 8, filter: "blur(6px)" }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, y: 0, filter: "blur(0px)" }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: -6, filter: "blur(4px)" }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {tab === "login" ? (
              <LoginForm nextPath={nextPath} />
            ) : (
              <RegisterForm nextPath={nextPath} />
            )}
          </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
