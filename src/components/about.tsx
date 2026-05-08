"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Shield, Cpu, Workflow, Lock } from "lucide-react";

const PHILOSOPHY = [
  {
    icon: Shield,
    title: "SSD 安全开发",
    desc: "践行严格的 Secure Software Development 规范，安全左移，从架构设计阶段嵌入威胁建模与安全审计。",
  },
  {
    icon: Cpu,
    title: "AI Native 思维",
    desc: "以 AI 为第一生产力，日常基于 Claude Code 与 Cursor 构建下一代 AI Native 开发工作流。",
  },
  {
    icon: Workflow,
    title: "系统治理经验",
    desc: "具备大型复杂系统落地与治理经验，从技术选型、架构设计到灰度发布、可观测性全链路把控。",
  },
  {
    icon: Lock,
    title: "工程纪律",
    desc: "代码即资产，测试即契约。严格的 Code Review、完善的 CI/CD 流水线与自动化质量门禁。",
  },
];

const STATS = [
  { number: "8+", label: "年工程经验" },
  { number: "50M+", label: "服务用户" },
  { number: "99.99%", label: "系统可用性" },
  { number: "∞", label: "对技术的热情" },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={ref} className="relative py-32">
      {/* Parallax accent glow */}
      <motion.div
        style={{ y: parallaxY }}
        className="pointer-events-none absolute right-0 top-1/4 -translate-y-1/2"
      >
        <div className="h-[500px] w-[500px] rounded-full bg-indigo-600/[0.03] blur-[140px]" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          className="mb-20"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            关于
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            工程哲学
          </h2>
          <p className="mt-4 max-w-xl text-zinc-500">
            在 AI 重塑一切的时代，我坚信好的工程实践是创新的基石。
          </p>
        </motion.div>

        {/* Philosophy cards */}
        <div className="mb-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PHILOSOPHY.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 18,
                delay: i * 0.08,
              }}
              className="group rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 transition-colors hover:border-white/[0.08] hover:bg-white/[0.03]"
            >
              <item.icon
                size={24}
                className="mb-4 text-zinc-500 transition-colors group-hover:text-indigo-400"
              />
              <h3 className="mb-2 text-sm font-semibold text-zinc-200">
                {item.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-zinc-500">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          className="grid grid-cols-2 gap-6 sm:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-accent-gradient sm:text-4xl">
                {stat.number}
              </p>
              <p className="mt-2 text-sm text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
