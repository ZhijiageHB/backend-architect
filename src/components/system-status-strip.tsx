"use client";

import { motion } from "framer-motion";

const STATUS_ITEMS = [
  { label: "SSD Gate", value: "Active", color: "bg-emerald-400" },
  { label: "LLM Router", value: "Online", color: "bg-violet-400" },
  { label: "Latency", value: "18ms", color: "bg-cyan-400" },
  { label: "Risk Scan", value: "Running", color: "bg-amber-400" },
];

export default function SystemStatusStrip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.8, duration: 0.8, ease: "easeOut" }}
      className="hidden w-full border-t border-b border-white/[0.04] bg-white/[0.015] backdrop-blur-sm md:block"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-8 px-6 py-2.5">
        {STATUS_ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full ${item.color} opacity-30`}
              />
              <span
                className={`relative inline-flex h-1.5 w-1.5 rounded-full ${item.color} opacity-70`}
              />
            </span>
            <span className="font-mono text-[11px] text-zinc-600">
              {item.label}
            </span>
            <span className="font-mono text-[11px] text-zinc-400">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
