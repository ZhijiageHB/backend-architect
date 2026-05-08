"use client";

import { motion } from "framer-motion";
import { Shield, Cpu, Activity, Zap } from "lucide-react";
import SectionHeading from "./section-heading";

const PRINCIPLES = [
  {
    icon: Shield,
    title: "Secure by Design",
    desc: "严格 SSD 规范，将威胁建模、代码审查和供应链风险控制前置到研发流程。Security is not a feature, it's a prerequisite.",
  },
  {
    icon: Cpu,
    title: "AI Native Workflow",
    desc: "使用 Claude Code 与 Cursor 构建面向 Agent 协作的新型研发链路。AI 不是工具，是协作者。",
  },
  {
    icon: Activity,
    title: "Production Governance",
    desc: "面向大型复杂系统，重视 observability、稳定性、成本控制和演进治理。Ship with confidence.",
  },
  {
    icon: Zap,
    title: "High-throughput Systems",
    desc: "设计高并发、低延迟、可扩展的数据与决策系统。Every millisecond matters in production.",
  },
];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="relative py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Philosophy"
          title="工程方法论"
          description="在 AI 重塑一切的时代，好的工程实践是创新的基石。"
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                type: "spring",
                stiffness: 70,
                damping: 18,
                delay: i * 0.06,
              }}
              className="group rounded-2xl border border-white/[0.04] bg-white/[0.012] p-6 transition-[border-color,background-color] duration-500 hover:border-white/[0.08] hover:bg-white/[0.025]"
            >
              <item.icon
                size={20}
                className="mb-5 text-zinc-600 transition-colors duration-500 group-hover:text-violet-400/70"
              />
              <h3 className="mb-2.5 text-[13px] font-semibold tracking-[-0.01em] text-zinc-200">
                {item.title}
              </h3>
              <p className="text-[12px] leading-[1.7] text-zinc-600">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 70, damping: 18, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4"
        >
          {[
            { number: "8+", label: "年工程经验" },
            { number: "50M+", label: "服务用户" },
            { number: "99.99%", label: "系统可用性" },
            { number: "∞", label: "对工程的热情" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-accent sm:text-3xl">
                {stat.number}
              </p>
              <p className="mt-2 text-[12px] text-zinc-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
