"use client";

import { useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  isActive?: boolean;
  isDimmed?: boolean;
  onClick?: () => void;
}

export default function SpotlightCard({
  children,
  className = "",
  isActive = false,
  isDimmed = false,
  onClick,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Derived gradients (computed at hook level)
  const spotlightBg = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) =>
      `radial-gradient(650px circle at ${x}px ${y}px, rgba(124,58,237,0.07), transparent 40%)`,
  );

  const borderGlowBg = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) =>
      `radial-gradient(500px circle at ${x}px ${y}px, rgba(124,58,237,0.12), transparent 40%)`,
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY],
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      animate={{
        filter: isDimmed
          ? "saturate(0.3) brightness(0.5)"
          : "saturate(1) brightness(1)",
        borderColor: isActive
          ? "rgba(124,58,237,0.25)"
          : "rgba(255,255,255,0.06)",
      }}
      transition={{ duration: 0.35 }}
      className={`spotlight-root group relative cursor-pointer overflow-hidden rounded-2xl border bg-[#0a0a0a]/80 backdrop-blur-sm transition-[border-color] duration-500 hover:border-white/[0.1] ${className}`}
    >
      {/* Active ring glow */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pointer-events-none absolute inset-0 z-0 rounded-2xl"
          style={{
            background:
              "radial-gradient(600px circle at 50% 50%, rgba(124,58,237,0.06), transparent 60%)",
          }}
        />
      )}

      {/* Spotlight glow layer */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />

      {/* Edge glow border layer */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: borderGlowBg,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
          borderRadius: "inherit",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
