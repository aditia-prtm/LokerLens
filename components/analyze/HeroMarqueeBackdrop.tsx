"use client";

import { motion, useReducedMotion } from "framer-motion";

interface MarqueeItem {
  src: string;
  alt: string;
}

const ROW_1: MarqueeItem[] = [
  { src: "/hero/lawyer.jpeg", alt: "Profesi hukum" },
  { src: "/hero/teacher.jpg", alt: "Profesi pengajar" },
  { src: "/hero/webdev.png", alt: "Web developer" },
  { src: "/hero/cyber-security.png", alt: "Cyber security" },
  { src: "/hero/manager.jpg", alt: "Project manager" },
  { src: "/hero/entrepeneur.jpg", alt: "Entrepreneur" },
];

const ROW_2: MarqueeItem[] = [
  { src: "/hero/manager.jpg", alt: "Project manager" },
  { src: "/hero/entrepeneur.jpg", alt: "Entrepreneur" },
  { src: "/hero/cyber-security.png", alt: "Cyber security" },
  { src: "/hero/lawyer.jpeg", alt: "Profesi hukum" },
  { src: "/hero/webdev.png", alt: "Web developer" },
  { src: "/hero/teacher.jpg", alt: "Profesi pengajar" },
];

const ROW_3: MarqueeItem[] = [
  { src: "/hero/webdev.png", alt: "Web developer" },
  { src: "/hero/lawyer.jpeg", alt: "Profesi hukum" },
  { src: "/hero/manager.jpg", alt: "Project manager" },
  { src: "/hero/teacher.jpg", alt: "Profesi pengajar" },
  { src: "/hero/entrepeneur.jpg", alt: "Entrepreneur" },
  { src: "/hero/cyber-security.png", alt: "Cyber security" },
];

function MarqueeRow({
  items,
  direction = "left",
  duration = 85,
}: {
  items: MarqueeItem[];
  direction?: "left" | "right";
  duration?: number;
}) {
  const prefersReduced = useReducedMotion();

  const animateX =
    prefersReduced
      ? undefined
      : direction === "left"
        ? ["0%", "-50%"]
        : ["-50%", "0%"];

  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex w-max"
        animate={animateX ? { x: animateX } : undefined}
        transition={
          animateX
            ? {
                repeat: Infinity,
                repeatType: "loop",
                duration,
                ease: "linear",
              }
            : undefined
        }
      >
        {[0, 1].map((copyIdx) => (
          <div key={copyIdx} className="flex shrink-0 gap-3 pr-3">
            {items.map((img, idx) => (
              <div
                key={`${copyIdx}-${idx}`}
                className="relative h-36 w-52 shrink-0 overflow-hidden rounded-2xl bg-zinc-900 sm:h-44 sm:w-64 lg:h-48 lg:w-72"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover opacity-55"
                />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function HeroMarqueeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[640px] overflow-hidden select-none"
    >
      <div className="flex flex-col gap-3 pt-16">
        <MarqueeRow items={ROW_1} direction="left" duration={82} />
        <MarqueeRow items={ROW_2} direction="right" duration={88} />
        <MarqueeRow items={ROW_3} direction="left" duration={85} />
      </div>
      <div className="absolute inset-0 bg-[#09090b]/30" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,11,0.25)_0%,rgba(9,9,11,0.68)_52%,#09090b_95%)]" />
    </div>
  );
}
