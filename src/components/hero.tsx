"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import MagneticButton from "./magnetic-button";

const spring = {
  type: "spring" as const,
  stiffness: 100,
  damping: 20,
  mass: 0.8,
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.4 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: spring,
  },
};

const SOCIALS = [
  { icon: GithubIcon, href: "https://github.com", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Mail, href: "mailto:chen@example.com", label: "Email" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Parallax background layers */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2">
          <div className="h-[800px] w-[800px] rounded-full bg-indigo-600/[0.04] blur-[160px]" />
        </div>
        <div className="absolute right-1/4 top-2/3">
          <div className="h-[400px] w-[400px] rounded-full bg-purple-500/[0.03] blur-[120px]" />
        </div>
      </motion.div>

      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 px-6 text-center"
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Role badge */}
          <motion.div variants={fadeUp} className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.02] px-5 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[13px] text-zinc-400">
                Senior Backend & AI Application Engineer
              </span>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={fadeUp}
            className="mx-auto max-w-5xl text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em]"
          >
            <span className="text-metallic">构建下一代</span>
            <br />
            <span className="text-accent-gradient">AI Native</span>
            <span className="text-metallic"> 应用</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-zinc-500 sm:text-lg"
          >
            践行 SSD 安全开发规范，基于 Claude Code 与 Cursor
            <br className="hidden sm:block" />
            构建企业级 AI 应用与高并发分布式系统。
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-12 flex items-center gap-4"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
              strength={0.25}
            >
              探索项目
            </MagneticButton>
            <MagneticButton
              as="a"
              href="https://github.com"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-zinc-300 transition-all hover:border-white/[0.15] hover:bg-white/[0.04]"
              strength={0.25}
            >
              <GithubIcon size={16} />
              GitHub
            </MagneticButton>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={fadeUp}
            className="mt-16 flex items-center gap-5"
          >
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <MagneticButton
                key={label}
                as="a"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-600 transition-colors hover:text-zinc-300"
                strength={0.4}
              >
                <Icon size={18} />
              </MagneticButton>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-zinc-700" />
        </motion.div>
      </motion.div>
    </section>
  );
}
