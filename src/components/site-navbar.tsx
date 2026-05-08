"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import MagneticButton from "./magnetic-button";

const NAV_ITEMS = [
  { label: "关于", href: "#philosophy" },
  { label: "项目", href: "#projects" },
  { label: "联系", href: "#contact" },
];

export default function SiteNavbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.15 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-6xl px-6 py-4">
        <motion.div
          animate={{
            borderColor: scrolled
              ? "rgba(255,255,255,0.08)"
              : "rgba(255,255,255,0.04)",
            backgroundColor: scrolled
              ? "rgba(0,0,0,0.7)"
              : "rgba(0,0,0,0.4)",
          }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-between rounded-2xl border px-6 py-3 backdrop-blur-xl"
        >
          <a href="#" className="text-[15px] font-bold tracking-[-0.02em]">
            CHEN<span className="text-violet-400">.</span>
          </a>

          <nav className="hidden items-center gap-0.5 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-4 py-2 text-[14px] text-zinc-500 transition-colors hover:bg-white/[0.04] hover:text-zinc-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <MagneticButton
            as="a"
            href="#contact"
            className="rounded-lg bg-white/[0.06] px-5 py-2 text-[14px] font-medium text-zinc-400 transition-colors hover:bg-white/[0.1] hover:text-zinc-200"
            strength={0.15}
          >
            联系我
          </MagneticButton>
        </motion.div>
      </div>
    </motion.header>
  );
}
