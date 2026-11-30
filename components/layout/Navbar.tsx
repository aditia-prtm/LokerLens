"use client";

import type { User } from "@supabase/supabase-js";
import {
  Compass,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  UserCircle2,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

const NAV_LINKS = [
  { href: "/analyze", label: "Analisis Loker" },
  { href: "/roadmap/react", label: "Roadmap" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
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
    if (href === "/") return pathname === "/";
    if (href.startsWith("/roadmap")) return pathname.startsWith("/roadmap");
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2e8e3] bg-white/95 text-[#111c16] backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#111c16] font-bold text-lg tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5132] rounded-lg"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f5132] text-white">
              <Compass className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <span>LokerLens</span>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5132] ${
                  isActive(link.href)
                    ? "bg-[#ecfdf5] text-[#0f5132] font-semibold"
                    : "text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <Link
                href="/dashboard"
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5132] ${
                  isActive("/dashboard")
                    ? "bg-[#ecfdf5] text-[#0f5132] font-semibold"
                    : "text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16]"
                }`}
              >
                Dashboard
              </Link>
            )}
          </nav>
        </div>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          {!authReady ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-[#e6ece7]" />
          ) : user ? (
            <div className="relative" ref={profileMenuRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2 rounded-lg border border-[#d1dbd4] bg-white px-3.5 py-2 text-sm font-medium text-[#111c16] hover:border-[#0f5132]/40 hover:bg-[#f3f5f2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5132]"
              >
                <UserCircle2 className="h-4 w-4 text-[#0f5132]" aria-hidden="true" />
                <span className="max-w-[150px] truncate">
                  {displayName || user.email?.split("@")[0] || "Akun"}
                </span>
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[#e2e8e3] bg-white p-1.5 shadow-lg">
                  <div className="px-3 py-2 border-b border-[#e2e8e3]">
                    <p className="text-xs text-[#4b5b52]">Masuk sebagai</p>
                    <p className="text-xs font-medium text-[#111c16] truncate">
                      {user.email}
                    </p>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#111c16] hover:bg-[#f3f5f2]"
                  >
                    <UserCircle2 className="h-4 w-4 text-[#4b5b52]" aria-hidden="true" />
                    Profil Saya
                  </Link>
                  <Link
                    href="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#111c16] hover:bg-[#f3f5f2]"
                  >
                    <LayoutDashboard className="h-4 w-4 text-[#4b5b52]" aria-hidden="true" />
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Keluar
                  </button>
                </div>
              )}
            </div>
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
          className="md:hidden flex h-11 w-11 items-center justify-center rounded-lg text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5132]"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#e2e8e3] bg-white px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                isActive(link.href)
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
                  isActive("/dashboard")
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
                  isActive("/profile")
                    ? "bg-[#ecfdf5] text-[#0f5132] font-semibold"
                    : "text-[#4b5b52] hover:bg-[#f3f5f2] hover:text-[#111c16]"
                }`}
              >
                Profil Saya
              </Link>
            </>
          )}
          <div className="pt-2 border-t border-[#e2e8e3]">
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Keluar ({displayName || user.email?.split("@")[0]})
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#0f5132] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0b3e26]"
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
