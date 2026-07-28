"use client";

import * as React from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";

type ColorItem = {
  id: string;
  name: string;
  hex: string;
};

const INITIAL_COLORS: ColorItem[] = [
  { id: "coral", name: "Coral Blaze", hex: "#FF6B57" },
  { id: "amber", name: "Amber Glow", hex: "#FFB020" },
  { id: "lime", name: "Lime Pulse", hex: "#B4FF39" },
  { id: "mint", name: "Mint Static", hex: "#3CF2C4" },
  { id: "sky", name: "Sky Drift", hex: "#3DB4FF" },
  { id: "indigo", name: "Indigo Flux", hex: "#6E64FF" },
  { id: "violet", name: "Violet Hum", hex: "#B564FF" },
  { id: "rose", name: "Rose Static", hex: "#FF5C9E" },
];

const checkVariants: Variants = {
  unchecked: { pathLength: 0, opacity: 0 },
  checked: {
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 0.35, ease: "easeInOut" }, opacity: { duration: 0.05 } },
  },
};

export default function TikTikColorList() {
  const [colors] = React.useState(INITIAL_COLORS);
  const [checked, setChecked] = React.useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sorted = React.useMemo(() => {
    return [...colors].sort((a, b) => {
      const aChecked = checked[a.id] ? 1 : 0;
      const bChecked = checked[b.id] ? 1 : 0;
      return aChecked - bChecked;
    });
  }, [colors, checked]);

  const total = colors.length;
  const done = Object.values(checked).filter(Boolean).length;

  return (
    <div className="w-full max-w-[380px] mx-auto">
      <div className="rounded-[28px] bg-[#0d0d0d] border border-white/[0.08] shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_20px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
        {/* header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <div>
            <p className="text-[15px] font-medium tracking-tight text-white">
              Color list
            </p>
            <p className="text-[12px] text-white/40 mt-0.5 font-mono tabular-nums">
              {done}/{total} selected
            </p>
          </div>
          <div className="relative h-9 w-9 shrink-0">
            <svg viewBox="0 0 36 36" className="h-9 w-9 -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="3"
              />
              <motion.circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="97.4"
                initial={false}
                animate={{
                  strokeDashoffset: 97.4 - (97.4 * done) / total,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono text-white/70 tabular-nums">
              {Math.round((done / total) * 100)}
            </span>
          </div>
        </div>

        <div className="h-px bg-white/[0.06] mx-6" />

        {/* list */}
        <ul className="px-3 py-3">
          <AnimatePresence initial={false}>
            {sorted.map((item) => {
              const isChecked = !!checked[item.id];
              return (
                <motion.li
                  key={item.id}
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.9 }}
                  className="list-none"
                >
                  <button
                    onClick={() => toggle(item.id)}
                    className="group w-full flex items-center gap-3.5 px-3 py-3 rounded-2xl transition-colors duration-200 hover:bg-white/[0.04] active:bg-white/[0.06]"
                  >
                    {/* color swatch */}
                    <motion.span
                      className="relative h-9 w-9 shrink-0 rounded-full"
                      style={{ backgroundColor: item.hex }}
                      animate={{
                        scale: isChecked ? 0.86 : 1,
                        opacity: isChecked ? 0.55 : 1,
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 22 }}
                    >
                      <motion.span
                        className="absolute inset-0 rounded-full"
                        style={{ boxShadow: `0 0 0 4px ${item.hex}22` }}
                        animate={{ opacity: isChecked ? 0 : 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.span>

                    {/* label */}
                    <span className="flex-1 text-left">
                      <motion.span
                        className="block text-[14px] font-medium tracking-tight"
                        animate={{
                          color: isChecked
                            ? "rgba(255,255,255,0.35)"
                            : "rgba(255,255,255,0.92)",
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.name}
                      </motion.span>
                      <motion.span
                        className="block text-[11px] font-mono uppercase tracking-wider mt-0.5"
                        animate={{
                          color: isChecked
                            ? "rgba(255,255,255,0.2)"
                            : "rgba(255,255,255,0.35)",
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.hex}
                      </motion.span>
                    </span>

                    {/* tick circle */}
                    <span className="relative h-6 w-6 shrink-0">
                      <motion.span
                        className="absolute inset-0 rounded-full border"
                        animate={{
                          borderColor: isChecked
                            ? item.hex
                            : "rgba(255,255,255,0.18)",
                          backgroundColor: isChecked ? item.hex : "rgba(0,0,0,0)",
                          scale: isChecked ? [1, 1.15, 1] : 1,
                        }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                      <svg
                        viewBox="0 0 24 24"
                        className="absolute inset-0 h-6 w-6"
                        fill="none"
                      >
                        <motion.path
                          d="M6.5 12.5L10 16L17.5 8"
                          stroke="black"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          variants={checkVariants}
                          animate={isChecked ? "checked" : "unchecked"}
                        />
                      </svg>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
