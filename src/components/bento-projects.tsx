"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  MessageSquare,
  Database,
  TrendingUp,
  Network,
  ArrowUpRight,
} from "lucide-react";
import SpotlightCard from "./spotlight-card";
import SectionHeading from "./section-heading";
import {
  CodeReviewVisual,
  CustomerServiceVisual,
  RTBVisual,
  LLMGatewayVisual,
  DataLabelingVisual,
} from "./system-visuals";

interface Project {
  icon: typeof ShieldCheck;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  gridClass: string;
  visual?: React.ReactNode;
  accentColor: string;
  actionLabel: string;
}

const PROJECTS: Project[] = [
  {
    icon: ShieldCheck,
    title: "Code CR Agent",
    subtitle: "全自动代码审查流水线",
    description:
      "基于 AST 抽象语法树与大模型语义分析，在代码合入前精准拦截缺陷、安全漏洞与规范偏离。Production-grade 质量门禁，零人工干预。",
    tags: ["AST 解析", "LLM 语义分析", "CI/CD", "Security Gate"],
    gridClass: "md:col-span-7 md:row-span-2",
    visual: <CodeReviewVisual />,
    accentColor: "text-violet-400",
    actionLabel: "Inspect system",
  },
  {
    icon: MessageSquare,
    title: "多模态智能客服引擎",
    subtitle: "RAG 高并发对话系统",
    description:
      "基于 RAG 架构的高并发对话系统，融合意图识别与情感分析计算，支持多模态输入，实现精准上下文理解。",
    tags: ["RAG 架构", "意图识别", "情感计算", "Multi-modal"],
    gridClass: "md:col-span-5 md:row-span-2",
    visual: <CustomerServiceVisual />,
    accentColor: "text-cyan-400",
    actionLabel: "View architecture",
  },
  {
    icon: TrendingUp,
    title: "亚马逊 RTB 广告竞价系统",
    subtitle: "亿级流量实时竞价引擎",
    description:
      "支撑亿级流量的实时竞价引擎与 ROI 预测建模，毫秒级延迟出价决策，最大化广告主投资回报率。",
    tags: ["Real-time Bidding", "ROI 建模", "Low-latency"],
    gridClass: "md:col-span-5 md:row-span-2",
    visual: <RTBVisual />,
    accentColor: "text-amber-400",
    actionLabel: "View pipeline",
  },
  {
    icon: Network,
    title: "分布式 LLM 路由网关",
    subtitle: "多模型负载均衡底层基建",
    description:
      "解决多模型负载均衡、限流熔断及 Prompt 动态编排的底层基础设施。支持智能路由策略与全链路 observability。",
    tags: ["Load Balancing", "Circuit Breaker", "Prompt Orchestration"],
    gridClass: "md:col-span-7 md:row-span-2",
    visual: <LLMGatewayVisual />,
    accentColor: "text-violet-400",
    actionLabel: "Inspect router",
  },
  {
    icon: Database,
    title: "高通量 AI 数据打标平台",
    subtitle: "Active Learning + HITL 中枢",
    description:
      "结合主动学习与人机协同的数据清洗与微调数据处理中枢，大幅降低标注成本，提升数据集质量与训练效率。",
    tags: ["Active Learning", "HITL", "Data Pipeline", "Fine-tuning"],
    gridClass: "md:col-span-12",
    visual: <DataLabelingVisual />,
    accentColor: "text-emerald-400",
    actionLabel: "View pipeline",
  },
];

const FADE_CARD = {
  hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring" as const,
      stiffness: 70,
      damping: 18,
      delay: i * 0.08,
    },
  }),
};

export default function BentoProjects() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="relative py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="核心工程实践"
          description="从 AI 应用层到基础设施层，覆盖完整的技术纵深。每个系统都是 production-grade 的工程实践。"
        />

        {/* 12-column Bento Grid */}
        <div className="grid auto-rows-[180px] gap-3 md:grid-cols-12 md:auto-rows-[200px]">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              custom={i}
              variants={FADE_CARD}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className={project.gridClass}
            >
              <SpotlightCard
                className="h-full"
                isActive={activeIndex === i}
                isDimmed={activeIndex !== null && activeIndex !== i}
                onClick={() =>
                  setActiveIndex(activeIndex === i ? null : i)
                }
              >
                <div className="flex h-full flex-col p-5 sm:p-6">
                  {/* Top: info */}
                  <div className="shrink-0">
                    <div className="mb-3 flex items-center gap-2.5">
                      <project.icon
                        size={18}
                        className={`${project.accentColor} opacity-70`}
                      />
                      <div>
                        <h3 className="text-[16px] font-semibold text-zinc-100">
                          {project.title}
                        </h3>
                        <p className="text-[12px] text-zinc-600">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="text-[13px] leading-relaxed text-zinc-500 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Middle: system visual (fills remaining space) */}
                  {project.visual && (
                    <div className="mt-3 flex-1 min-h-0">
                      {project.visual}
                    </div>
                  )}

                  {/* Bottom: tags + action */}
                  <div className="mt-auto pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.04] bg-white/[0.02] px-2 py-0.5 text-[11px] text-zinc-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action button (active state) */}
                    <AnimatePresence>
                      {activeIndex === i && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="flex items-center justify-end pt-2.5">
                            <span className={`inline-flex items-center gap-1 text-[12px] ${project.accentColor}`}>
                              {project.actionLabel}
                              <ArrowUpRight size={11} />
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
