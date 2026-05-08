"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function BackgroundLayers() {
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base gradient: #000 → #0A0A0A */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#050505] to-[#0A0A0A]" />

      {/* Grid overlay with parallax */}
      <motion.div
        style={{ y: gridY }}
        className="grid-overlay absolute inset-0 opacity-100"
      />

      {/* Hero glow — large, restrained blue-violet */}
      <motion.div
        style={{ y: glowY }}
        className="absolute left-1/2 top-[15%] -translate-x-1/2"
      >
        <div className="h-[900px] w-[900px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.06)_0%,transparent_70%)]" />
      </motion.div>

      {/* Secondary glow — offset right, subtle cyan */}
      <motion.div
        style={{ y: glowY }}
        className="absolute right-[-10%] top-[40%]"
      >
        <div className="h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.03)_0%,transparent_70%)]" />
      </motion.div>

      {/* Bottom fade to pure black */}
      <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
