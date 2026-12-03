"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";

export function LoadingScreen() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const finish = () => {
      setVisible(false);
      (window as unknown as { __stackmatchSplashDone?: boolean }).__stackmatchSplashDone = true;
      window.dispatchEvent(new Event("stackmatch:splash-done"));
    };

    const hideTimer = window.setTimeout(
      finish,
      prefersReduced ? 200 : 650,
    );

    return () => {
      window.clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Memuat StackMatch"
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
