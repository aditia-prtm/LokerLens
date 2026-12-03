"use client";

import type { User } from "@supabase/supabase-js";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  LogIn,
  LogOut,
  Menu,
  Pause,
  Play,
  UserCircle2,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

const NAV_LINKS = [{ href: "/roadmap/react", label: "Roadmap" }];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(() => !isSupabaseConfigured());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const pauseBg = () => {
      const el = audioRef.current;
      if (el && !el.paused) {
        el.pause();
        setAudioPlaying(false);
      }
    };
    const handleBlur = () => {
      if (document.activeElement?.tagName === "IFRAME") {
        pauseBg();
      }
    };
    const handleMessage = (event: MessageEvent) => {
      if (typeof event.origin !== "string" || !event.origin.includes("youtube.com")) return;
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.event === "onStateChange" && data?.info === 1) {
          pauseBg();
        }
      } catch {
        // Ignore non-JSON postMessage
      }
    };
    window.addEventListener("blur", handleBlur);
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  async function toggleBgAudio() {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
        setAudioPlaying(true);
      } catch {
        setAudioPlaying(false);
      }
    } else {
      el.pause();
      setAudioPlaying(false);
    }
  }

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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`pointer-events-auto mx-auto max-w-5xl rounded-2xl border text-white backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "border-white/15 bg-[#121216]/90 shadow-2xl shadow-black/60"
            : "border-white/10 bg-[#09090b]/70 shadow-lg shadow-black/30"
        }`}
      >
      <div className="flex h-14 sm:h-15 items-center justify-between px-4 sm:px-5">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg text-lg font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <Logo size={28} mono className="text-white" />
          <span>StackMatch</span>
        </Link>

        <audio ref={audioRef} src="/media/focus-loop.wav" loop preload="none" />

        {/* Right Actions: Audio Button + Desktop Nav/Auth + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleBgAudio}
            aria-label={audioPlaying ? "Jeda audio fokus" : "Putar audio fokus"}
            title="Putar / Jeda Audio Fokus"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
              audioPlaying
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                : "border-white/12 bg-white/[0.04] text-zinc-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            {audioPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Desktop Nav & Auth */}
          <div className="hidden md:flex items-center gap-2.5">
          <nav aria-label="Navigasi utama" className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex h-10 items-center rounded-lg px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                  isActive(link.href)
                    ? "bg-white/10 text-white font-semibold"
                    : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {!authReady ? (
            <div className="h-10 w-24 animate-pulse rounded-lg bg-white/10" />
          ) : user ? (
            <div className="relative" ref={profileMenuRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-4 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <UserCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span className="max-w-[150px] truncate">
                  {displayName || user.email?.split("@")[0] || "Akun"}
                </span>
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6, scale: 0.96, filter: "blur(4px)" }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: -4, scale: 0.97, filter: "blur(4px)" }
                    }
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-white/12 bg-[#141417] p-1.5 text-white shadow-lg"
                  >
                    <div className="border-b border-white/10 px-3 py-2">
                      <p className="text-xs text-zinc-400">Masuk sebagai</p>
                      <p className="truncate text-sm font-medium text-white">
                        {user.email}
                      </p>
                    </div>
                    <Link
                      href="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-200 hover:bg-white/[0.07]"
                    >
                      <UserCircle2 className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                      Profil Saya
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-400 hover:bg-rose-500/10"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      Keluar
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              href="/login?next=/"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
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
            aria-expanded={mobileOpen}
            className="md:hidden flex h-11 w-11 items-center justify-center rounded-lg text-zinc-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "open"}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.85 }}
                transition={{ duration: 0.14 }}
                className="inline-flex"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, height: 0, filter: "blur(6px)" }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, height: "auto", filter: "blur(0px)" }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, height: 0, filter: "blur(6px)" }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden rounded-b-2xl border-t border-white/10 bg-[#0c0c0f]/95 text-white"
          >
            <div className="space-y-1 px-4 py-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive(link.href)
                      ? "bg-white/10 text-white font-semibold"
                      : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {user && (
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive("/profile")
                      ? "bg-white/10 text-white font-semibold"
                      : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  Profil Saya
                </Link>
              )}
              <div className="border-t border-white/10 pt-2">
                {user ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-rose-400 hover:bg-rose-500/10"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Keluar ({displayName || user.email?.split("@")[0]})
                  </button>
                ) : (
                  <Link
                    href="/login?next=/"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200"
                  >
                    <LogIn className="h-4 w-4" aria-hidden="true" />
                    Masuk / Daftar
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </header>
  );
}
