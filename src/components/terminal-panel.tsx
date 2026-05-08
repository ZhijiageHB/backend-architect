"use client";

import { motion } from "framer-motion";

const TERMINAL_LINES = [
  { type: "command", content: "initializing collaboration protocol..." },
  { type: "blank" },
  { type: "output", label: "scope", content: "AI-native backend systems" },
  {
    type: "output",
    label: "preferred",
    content: "architecture / agentic workflow / production systems",
  },
  {
    type: "output",
    label: "status",
    content: "accepting new projects",
  },
  { type: "blank" },
  { type: "command", content: "cat contact.json" },
  { type: "json", content: "{" },
  { type: "json", content: '  "email": "chen@example.com",' },
  { type: "json", content: '  "github": "github.com/chen",' },
  { type: "json", content: '  "availability": "open"' },
  { type: "json", content: "}" },
  { type: "cursor" },
];

const STAGGER = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const LINE_FADE = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 20 },
  },
};

export default function TerminalPanel() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto w-full max-w-xl overflow-hidden rounded-xl border border-white/[0.06] bg-[#0a0a0a]"
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.04] bg-white/[0.02] px-4 py-2.5">
        <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
        <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
        <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        <span className="ml-2 font-mono text-[12px] text-zinc-600">
          chen@portfolio ~ %
        </span>
      </div>

      {/* Terminal body */}
      <motion.div
        variants={STAGGER}
        className="space-y-1.5 p-5 font-mono text-[13px] leading-relaxed"
      >
        {TERMINAL_LINES.map((line, i) => (
          <motion.div key={i} variants={LINE_FADE}>
            {line.type === "command" && (
              <div>
                <span className="text-emerald-400/70">$ </span>
                <span className="text-zinc-300">{line.content}</span>
              </div>
            )}
            {line.type === "output" && (
              <div className="flex gap-2">
                <span className="text-violet-400/50">{line.label}:</span>
                <span className="text-zinc-500">{line.content}</span>
              </div>
            )}
            {line.type === "json" && (
              <div className="pl-4">
                <span className="text-zinc-600">{line.content}</span>
              </div>
            )}
            {line.type === "blank" && <div className="h-3" />}
            {line.type === "cursor" && (
              <div className="flex items-center gap-1">
                <span className="text-emerald-400/70">$</span>
                <span className="cursor-blink inline-block h-[15px] w-[8px] bg-emerald-400/60" />
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
