"use client";

import { motion } from "framer-motion";
import MagneticButton from "./magnetic-button";

const NAV_ITEMS = [
  { label: "关于", href: "#about" },
  { label: "项目", href: "#projects" },
  { label: "哲学", href: "#philosophy" },
  { label: "联系", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-6xl px-6 py-5">
        <div className="flex items-center justify-between rounded-2xl border border-white/[0.04] bg-black/60 px-6 py-3.5 backdrop-blur-xl">
          <a href="#" className="text-lg font-bold tracking-tight">
            CHEN<span className="text-indigo-400">.</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-4 py-2 text-[13px] text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <MagneticButton
            as="a"
            href="#contact"
            className="rounded-lg bg-white/[0.06] px-5 py-2 text-[13px] font-medium text-zinc-300 transition-colors hover:bg-white/[0.1] hover:text-white"
            strength={0.2}
          >
            联系我
          </MagneticButton>
        </div>
      </div>
    </motion.header>
  );
}
