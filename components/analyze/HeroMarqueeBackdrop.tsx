"use client";

import { motion, useReducedMotion } from "framer-motion";

interface MarqueeItem {
  src: string;
  alt: string;
}

const ROW_1: MarqueeItem[] = [
  { src: "/hero/backend.jpg", alt: "Backend Developer" },
  { src: "/hero/data-analyst.jpg", alt: "Data Analyst" },
  { src: "/hero/webdev.png", alt: "Web Developer" },
  { src: "/hero/it-technician.jpg", alt: "IT Technician" },
  { src: "/hero/cyber-security.png", alt: "Cyber Security" },
  { src: "/hero/frontend.jpg", alt: "Frontend Developer" },
  { src: "/hero/gamedev.png", alt: "Game Developer" },
  { src: "/hero/it-support.jpg", alt: "IT Support" },
];

const ROW_2: MarqueeItem[] = [
  { src: "/hero/it-support.jpg", alt: "IT Support" },
  { src: "/hero/backend.jpg", alt: "Backend Developer" },
  { src: "/hero/data-analyst.jpg", alt: "Data Analyst" },
  { src: "/hero/webdev.png", alt: "Web Developer" },
  { src: "/hero/it-technician.jpg", alt: "IT Technician" },
  { src: "/hero/cyber-security.png", alt: "Cyber Security" },
  { src: "/hero/frontend.jpg", alt: "Frontend Developer" },
  { src: "/hero/gamedev.png", alt: "Game Developer" },
];

const ROW_3: MarqueeItem[] = [
  { src: "/hero/backend.jpg", alt: "Backend Developer" },
  { src: "/hero/data-analyst.jpg", alt: "Data Analyst" },
  { src: "/hero/webdev.png", alt: "Web Developer" },
  { src: "/hero/it-technician.jpg", alt: "IT Technician" },
  { src: "/hero/cyber-security.png", alt: "Cyber Security" },
  { src: "/hero/frontend.jpg", alt: "Frontend Developer" },
  { src: "/hero/gamedev.png", alt: "Game Developer" },
  { src: "/hero/it-support.jpg", alt: "IT Support" },
];

function MarqueeRow({
  items,
  direction = "left",
  duration = 95,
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
                className="relative h-44 w-60 shrink-0 overflow-hidden rounded-2xl bg-zinc-900 sm:h-52 sm:w-72 lg:h-56 lg:w-80"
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
        <MarqueeRow items={ROW_1} direction="left" duration={92} />
        <MarqueeRow items={ROW_2} direction="right" duration={98} />
        <MarqueeRow items={ROW_3} direction="left" duration={95} />
      </div>
      <div className="absolute inset-0 bg-[#09090b]/30" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,11,0.25)_0%,rgba(9,9,11,0.68)_52%,#09090b_95%)]" />
    </div>
  );
}
