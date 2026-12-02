"use client";

import type { User } from "@supabase/supabase-js";
import {
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  UserCircle2,
  X,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

const NAV_LINKS = [
  { href: "/#analyzer", label: "Analisis Loker" },
  { href: "/roadmap/react", label: "Roadmap" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isDark = true;
  const [user, setUser] = useState<User | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(() => !isSupabaseConfigured());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!profileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileOpen]);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    const loadProfileName = async (currentUser: User | null) => {
      if (!currentUser) {
        setDisplayName(null);
        return;
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("display_name")
        .eq("id", currentUser.id)
        .maybeSingle();
      setDisplayName((profile?.display_name as string | null) ?? null);
    };

    supabase.auth.getUser().then(({ data }) => {
      const currentUser = data.user ?? null;
      setUser(currentUser);
      setAuthReady(true);
      void loadProfileName(currentUser);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      setAuthReady(true);
      void loadProfileName(currentUser);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setProfileOpen(false);
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  }

  const isActive = (href: string) => {
    if (href === "/" || href === "/#analyzer") {
      return pathname === "/" || pathname.startsWith("/analyze");
    }
    if (href.startsWith("/roadmap")) return pathname.startsWith("/roadmap");
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#09090b]/60 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className={`flex items-center gap-2.5 font-bold text-lg tracking-tight focus-visible:outline-none focus-visible:ring-2 rounded-lg ${
              isDark
                ? "text-white focus-visible:ring-white/60"
                : "text-[#111c16] focus-visible:ring-[#0f5132]"
            }`}
          >
            <Logo size={28} mono={isDark} className={isDark ? "text-white" : undefined} />
            <span>LokerLens</span>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  isDark
                    ? isActive(link.href)
                      ? "bg-white/10 text-white font-semibold focus-visible:ring-white/60"
                      : "text-zinc-400 hover:bg-white/[0.06] hover:text-white focus-visible:ring-white/60"
                    : isActive(link.href)
                      ? "bg-[#ecfdf5] text-[#0f5132] font-semibold focus-visible:ring-[#0f5132]"
                      : "text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16] focus-visible:ring-[#0f5132]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <Link
                href="/dashboard"
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  isDark
                    ? isActive("/dashboard")
                      ? "bg-white/10 text-white font-semibold focus-visible:ring-white/60"
                      : "text-zinc-400 hover:bg-white/[0.06] hover:text-white focus-visible:ring-white/60"
                    : isActive("/dashboard")
                      ? "bg-[#ecfdf5] text-[#0f5132] font-semibold focus-visible:ring-[#0f5132]"
                      : "text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16] focus-visible:ring-[#0f5132]"
                }`}
              >
                Dashboard
              </Link>
            )}
          </nav>
        </div>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-2.5">
          {!authReady ? (
            <div
              className={`h-9 w-24 animate-pulse rounded-lg ${
                isDark ? "bg-white/10" : "bg-[#e6ece7]"
              }`}
            />
          ) : user ? (
            <div className="relative" ref={profileMenuRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className={`flex items-center gap-2 border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  isDark
                    ? "rounded-full border-white/15 bg-white/[0.06] text-white hover:bg-white/10 focus-visible:ring-white/60"
                    : "rounded-lg border-[#d1dbd4] bg-white text-[#111c16] hover:border-[#0f5132]/40 hover:bg-[#f3f5f2] focus-visible:ring-[#0f5132]"
                }`}
              >
                <UserCircle2
                  className={`h-4 w-4 ${isDark ? "text-emerald-400" : "text-[#0f5132]"}`}
                  aria-hidden="true"
                />
                <span className="max-w-[150px] truncate">
                  {displayName || user.email?.split("@")[0] || "Akun"}
                </span>
              </button>
              {profileOpen && (
                <div
                  className={`absolute right-0 mt-2 w-56 rounded-xl border p-1.5 shadow-lg ${
                    isDark
                      ? "border-white/12 bg-[#141417] text-white"
                      : "border-[#e2e8e3] bg-white text-[#111c16]"
                  }`}
                >
                  <div
                    className={`px-3 py-2 border-b ${
                      isDark ? "border-white/10" : "border-[#e2e8e3]"
                    }`}
                  >
                    <p className={`text-xs ${isDark ? "text-zinc-400" : "text-[#4b5b52]"}`}>
                      Masuk sebagai
                    </p>
                    <p
                      className={`text-xs font-medium truncate ${
                        isDark ? "text-white" : "text-[#111c16]"
                      }`}
                    >
                      {user.email}
                    </p>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setProfileOpen(false)}
                    className={`mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                      isDark
                        ? "text-zinc-200 hover:bg-white/[0.07]"
                        : "text-[#111c16] hover:bg-[#f3f5f2]"
                    }`}
                  >
                    <UserCircle2
                      className={`h-4 w-4 ${isDark ? "text-zinc-400" : "text-[#4b5b52]"}`}
                      aria-hidden="true"
                    />
                    Profil Saya
                  </Link>
                  <Link
                    href="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                      isDark
                        ? "text-zinc-200 hover:bg-white/[0.07]"
                        : "text-[#111c16] hover:bg-[#f3f5f2]"
                    }`}
                  >
                    <LayoutDashboard
                      className={`h-4 w-4 ${isDark ? "text-zinc-400" : "text-[#4b5b52]"}`}
                      aria-hidden="true"
                    />
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                      isDark
                        ? "text-rose-400 hover:bg-rose-500/10"
                        : "text-rose-600 hover:bg-rose-50"
                    }`}
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Keluar
                  </button>
                </div>
              )}
            </div>
          ) : isDark ? (
            <>
              <Link
                href="/roadmap/react"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Roadmap Gratis
              </Link>
              <Link
                href="/login?next=/analyze"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                Masuk
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-lg border border-[#d1dbd4] bg-white px-4 py-2 text-sm font-medium text-[#111c16] hover:border-[#0f5132] hover:text-[#0f5132] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5132]"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Masuk
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigasi"
          className={`md:hidden flex h-11 w-11 items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 ${
            isDark
              ? "text-zinc-300 hover:bg-white/10 hover:text-white focus-visible:ring-white/60"
              : "text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16] focus-visible:ring-[#0f5132]"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-4 py-3 space-y-1 ${
            isDark
              ? "border-white/10 bg-[#09090b] text-white"
              : "border-[#e2e8e3] bg-white text-[#111c16]"
          }`}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                isDark
                  ? isActive(link.href)
                    ? "bg-white/10 text-white font-semibold"
                    : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                  : isActive(link.href)
                    ? "bg-[#ecfdf5] text-[#0f5132] font-semibold"
                    : "text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <>
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isDark
                    ? isActive("/dashboard")
                      ? "bg-white/10 text-white font-semibold"
                      : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                    : isActive("/dashboard")
                      ? "bg-[#ecfdf5] text-[#0f5132] font-semibold"
                      : "text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16]"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isDark
                    ? isActive("/profile")
                      ? "bg-white/10 text-white font-semibold"
                      : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                    : isActive("/profile")
                      ? "bg-[#ecfdf5] text-[#0f5132] font-semibold"
                      : "text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16]"
                }`}
              >
                Profil Saya
              </Link>
            </>
          )}
          <div className={`pt-2 border-t ${isDark ? "border-white/10" : "border-[#e2e8e3]"}`}>
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className={`flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isDark
                    ? "text-rose-400 hover:bg-rose-500/10"
                    : "text-rose-600 hover:bg-rose-50"
                }`}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Keluar ({displayName || user.email?.split("@")[0]})
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${
                  isDark
                    ? "bg-white text-zinc-950 hover:bg-zinc-200"
                    : "bg-[#0f5132] text-white hover:bg-[#0b3e26]"
                }`}
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Masuk / Daftar
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
