"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Boxes, Code2, LineChart, Lock, Sparkles } from "lucide-react";

/**
 * Abstract "digital ecosystem" composition for the homepage hero.
 * Built entirely from CSS/SVG primitives — no stock imagery — to visualize
 * design, development, and growth working together as layered UI panels.
 */
export function HeroVisual() {
  const reduceMotion = useReducedMotion();

  const float = (delay = 0, distance = 10) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay },
        };

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md sm:max-w-lg lg:max-w-none">
      <div
        className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_35%,rgb(20_184_166_/_0.35),transparent_70%)] blur-2xl"
        aria-hidden
      />

      <div className="absolute inset-0 rounded-[2rem] grid-fade opacity-40" aria-hidden />

      <svg
        className="absolute inset-0 h-full w-full opacity-60"
        viewBox="0 0 400 500"
        fill="none"
        aria-hidden
      >
        <path
          d="M60 120 C 140 160, 160 220, 230 240 S 320 300, 340 380"
          stroke="url(#lineGradient)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <path
          d="M340 100 C 280 140, 260 180, 200 200 S 100 260, 70 330"
          stroke="url(#lineGradient)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <defs>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="400" y2="500">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <motion.div
        {...float(0, 12)}
        className="absolute left-1/2 top-[8%] w-[78%] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#0e1626]/90 shadow-[0_30px_60px_rgb(2_6_23_/_0.55)] backdrop-blur-sm"
      >
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 h-2 w-24 rounded-full bg-white/10" />
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-20 rounded-full bg-white/20" />
            <span className="h-6 w-16 rounded-md bg-accent/80" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-16 rounded-lg bg-white/[0.06]" />
            <div className="h-16 rounded-lg bg-accent/20" />
            <div className="h-16 rounded-lg bg-white/[0.06]" />
          </div>
          <div className="space-y-2">
            <span className="block h-2 w-full rounded-full bg-white/10" />
            <span className="block h-2 w-4/5 rounded-full bg-white/10" />
            <span className="block h-2 w-3/5 rounded-full bg-white/10" />
          </div>
        </div>
      </motion.div>

      <motion.div
        {...float(1.2, 10)}
        className="absolute bottom-[6%] left-[2%] w-[42%] overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0e1626]/95 shadow-[0_24px_48px_rgb(2_6_23_/_0.5)]"
      >
        <div className="flex items-center justify-center border-b border-white/10 py-2">
          <span className="h-1.5 w-10 rounded-full bg-white/20" />
        </div>
        <div className="space-y-3 p-3.5">
          <div className="h-14 rounded-lg bg-gradient-to-br from-accent/40 to-accent/5" />
          <div className="space-y-1.5">
            <span className="block h-1.5 w-full rounded-full bg-white/10" />
            <span className="block h-1.5 w-2/3 rounded-full bg-white/10" />
          </div>
          <div className="flex gap-1.5">
            <span className="h-6 w-6 rounded-md bg-white/10" />
            <span className="h-6 w-6 rounded-md bg-accent/30" />
            <span className="h-6 w-6 rounded-md bg-white/10" />
          </div>
        </div>
      </motion.div>

      <motion.div
        {...float(0.6, 14)}
        className="absolute right-[0%] top-[38%] flex items-center gap-2 rounded-full border border-white/10 bg-[#0e1626]/95 px-3.5 py-2.5 shadow-[0_16px_32px_rgb(2_6_23_/_0.45)]"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-accent">
          <Code2 className="h-4 w-4" aria-hidden />
        </span>
        <span className="pr-1 text-xs font-semibold text-white/85">Development</span>
      </motion.div>

      <motion.div
        {...float(1.8, 12)}
        className="absolute left-[6%] top-[46%] flex items-center gap-2 rounded-full border border-white/10 bg-[#0e1626]/95 px-3.5 py-2.5 shadow-[0_16px_32px_rgb(2_6_23_/_0.45)]"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-accent">
          <LineChart className="h-4 w-4" aria-hidden />
        </span>
        <span className="pr-1 text-xs font-semibold text-white/85">Growth</span>
      </motion.div>

      <motion.div
        {...float(2.4, 10)}
        className="absolute bottom-[2%] right-[4%] flex items-center gap-2 rounded-full border border-white/10 bg-[#0e1626]/95 px-3.5 py-2.5 shadow-[0_16px_32px_rgb(2_6_23_/_0.45)]"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-accent">
          <Lock className="h-4 w-4" aria-hidden />
        </span>
        <span className="pr-1 text-xs font-semibold text-white/85">Secure</span>
      </motion.div>

      <motion.div
        {...float(0.3, 8)}
        className="absolute right-[10%] top-[4%] flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-accent/15 text-accent shadow-[0_16px_32px_rgb(2_6_23_/_0.4)]"
      >
        <Boxes className="h-5 w-5" aria-hidden />
      </motion.div>

      <motion.div
        {...float(1.5, 9)}
        className="absolute left-[12%] bottom-[32%] flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-white/80 shadow-[0_12px_24px_rgb(2_6_23_/_0.35)]"
      >
        <Sparkles className="h-4 w-4" aria-hidden />
      </motion.div>
    </div>
  );
}
