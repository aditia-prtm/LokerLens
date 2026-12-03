"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";

const SESSION_KEY = "lokerlens_splash_seen";

export function LoadingScreen() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in private mode
    }

    const showTimer = window.setTimeout(() => {
      setVisible(true);
    }, 0);

    const hideTimer = window.setTimeout(
      () => {
        setVisible(false);
      },
      prefersReduced ? 250 : 950,
    );

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Memuat LokerLens"
          initial={{ y: 0, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0 }
              : {
                  y: "100%",
                  transition: {
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090b] px-6 text-white"
        >
          {/* Close button to dismiss early */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Tutup layar pemuatan"
            className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Lewati
          </button>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex items-center gap-3">
              <Logo size={40} mono className="text-white" />
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                StackMatch
              </span>
            </div>
            <p className="mt-2 text-xs text-zinc-400">
              Menyiapkan analisis skill &amp; roadmap belajar...
            </p>

            {/* Sleek progress bar */}
            <div className="mt-5 h-1 w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: prefersReduced ? 0.2 : 0.85, ease: "easeInOut" }}
                className="h-full rounded-full bg-emerald-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
