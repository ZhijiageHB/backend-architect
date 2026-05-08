"use client";

import { useRef, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Mail } from "lucide-react";
import MagneticButton from "./magnetic-button";
import SystemStatusStrip from "./system-status-strip";

const SPRING = {
  type: "spring" as const,
  stiffness: 90,
  damping: 18,
  mass: 0.8,
};

const STAGGER = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const FADE_UP = {
  hidden: { opacity: 0, y: 50, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: SPRING,
  },
};

const SOCIALS = [
  { icon: GithubIcon, href: "https://github.com", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Mail, href: "mailto:chen@example.com", label: "Email" },
];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.4], [0, -60]);
  const contentScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.97]);

  // Mouse-driven glow parallax
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { stiffness: 40, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const glowBackground = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) =>
      `radial-gradient(700px circle at ${x * 100}% ${y * 100}%, rgba(124,58,237,0.07), transparent 60%)`,
  );

  // Grid reverse parallax (subtle)
  const gridX = useTransform(smoothX, (x: number) => (x - 0.5) * -12);
  const gridY = useTransform(smoothY, (y: number) => (y - 0.5) * -12);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    },
    [mouseX, mouseY],
  );

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col"
    >
      {/* Mouse-driven glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: glowBackground }}
      />

      {/* Grid reverse parallax overlay */}
      <motion.div
        style={{ x: gridX, y: gridY }}
        className="pointer-events-none absolute inset-0 z-0 grid-overlay opacity-50"
      />

      <motion.div
        style={{ opacity: contentOpacity, y: contentY, scale: contentScale }}
        className="relative z-10 flex flex-1 items-center justify-center px-6 text-center"
      >
        <motion.div
          variants={STAGGER}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Role badge */}
          <motion.div variants={FADE_UP} className="mb-8">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.06] bg-white/[0.02] px-5 py-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[14px] text-zinc-500">
                Senior Backend & AI Application Engineer
              </span>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={FADE_UP}
            className="mx-auto max-w-5xl text-[clamp(2.5rem,7.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em]"
          >
            <span className="text-metallic">Engineering</span>
            <br />
            <span className="text-accent">reliable AI-native</span>
            <br />
            <span className="text-metallic">systems.</span>
          </motion.h1>

          {/* Chinese subtitle */}
          <motion.p
            variants={FADE_UP}
            className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-zinc-500 sm:text-lg"
          >
            构建安全、可治理、可扩展的 AI 后端基础设施。
          </motion.p>

          {/* Narrative */}
          <motion.p
            variants={FADE_UP}
            className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-zinc-600 sm:text-base"
          >
            从 SSD 安全开发规范、LLM Agent 编排，到高并发数据链路与实时决策引擎——
            我专注于构建可落地的 production-grade AI-native 系统。
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={FADE_UP}
            className="mt-12 flex items-center gap-4"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-[15px] font-medium text-black transition-colors hover:bg-zinc-200"
              strength={0.2}
            >
              探索项目
            </MagneticButton>
            <MagneticButton
              as="a"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-7 py-3.5 text-[15px] font-medium text-zinc-400 transition-colors hover:border-white/[0.12] hover:bg-white/[0.04] hover:text-zinc-200"
              strength={0.2}
            >
              <GithubIcon size={15} />
              GitHub
            </MagneticButton>
          </motion.div>

          {/* Social */}
          <motion.div
            variants={FADE_UP}
            className="mt-20 flex items-center gap-5"
          >
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <MagneticButton
                key={label}
                as="a"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-700 transition-colors hover:text-zinc-400"
                strength={0.35}
              >
                <Icon size={16} />
              </MagneticButton>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1.2 }}
        className="absolute bottom-20 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-zinc-800" />
        </motion.div>
      </motion.div>

      {/* System status strip */}
      <div className="relative z-10">
        <SystemStatusStrip />
      </div>
    </section>
  );
}
