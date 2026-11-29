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
    <header className="sticky top-0 z-40 border-b border-neutral-800/80 bg-[#0c0c0c]/90 text-stone-100 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-stone-100 font-bold text-lg tracking-tight"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-neutral-950">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>LokerLens</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-neutral-800 text-stone-100"
                  : "text-neutral-400 hover:bg-neutral-900 hover:text-stone-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <Link
              href="/dashboard"
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive("/dashboard")
                  ? "bg-neutral-800 text-stone-100"
                  : "text-neutral-400 hover:bg-neutral-900 hover:text-stone-100"
              }`}
            >
              Dashboard
            </Link>
          )}
        </nav>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          {!authReady ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-neutral-800" />
          ) : user ? (
            <div className="relative" ref={profileMenuRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-neutral-700 bg-[#141414] px-3.5 py-1.5 text-sm font-medium text-stone-200 hover:border-neutral-500 hover:bg-neutral-900"
              >
                <UserCircle2 className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span className="max-w-[150px] truncate">
                  {displayName || user.email?.split("@")[0] || "Akun"}
                </span>
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-neutral-800 bg-[#141414] p-1.5 shadow-2xl">
                  <div className="px-3 py-2 border-b border-neutral-800">
                    <p className="text-xs text-neutral-500">Masuk sebagai</p>
                    <p className="text-xs font-medium text-stone-200 truncate">
                      {user.email}
                    </p>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone-200 hover:bg-neutral-800"
                  >
                    <UserCircle2 className="h-4 w-4 text-neutral-400" aria-hidden="true" />
                    Profil Saya
                  </Link>
                  <Link
                    href="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone-200 hover:bg-neutral-800"
                  >
                    <LayoutDashboard className="h-4 w-4 text-neutral-400" aria-hidden="true" />
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-400 hover:bg-rose-500/10"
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
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/70 px-4 py-2 text-sm font-medium text-orange-400 hover:bg-orange-500 hover:text-neutral-950 transition-colors"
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
          className="md:hidden rounded-lg p-2 text-neutral-400 hover:bg-neutral-800 hover:text-stone-100"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-800 bg-[#0c0c0c] px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                isActive(link.href)
                  ? "bg-neutral-800 text-stone-100"
                  : "text-neutral-400 hover:bg-neutral-900 hover:text-stone-100"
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
                className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive("/dashboard")
                    ? "bg-neutral-800 text-stone-100"
                    : "text-neutral-400 hover:bg-neutral-900 hover:text-stone-100"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive("/profile")
                    ? "bg-neutral-800 text-stone-100"
                    : "text-neutral-400 hover:bg-neutral-900 hover:text-stone-100"
                }`}
              >
                Profil Saya
              </Link>
            </>
          )}
          <div className="pt-2 border-t border-neutral-800">
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-400 hover:bg-rose-500/10"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Keluar ({displayName || user.email?.split("@")[0]})
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-orange-500 px-4 py-2.5 text-sm font-semibold text-neutral-950"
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
