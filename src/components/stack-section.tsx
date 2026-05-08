"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./section-heading";

interface TechItem {
  name: string;
  desc: string;
}

const ROW_1: TechItem[] = [
  { name: "Java", desc: "主力后端语言，高并发服务" },
  { name: "Python", desc: "AI/ML pipeline, Agent 编排" },
  { name: "Spring Boot", desc: "企业级微服务框架" },
  { name: "LLM Agent Orchestration", desc: "多 Agent 协同编排" },
  { name: "RAG", desc: "检索增强生成架构" },
  { name: "AST Analysis", desc: "抽象语法树代码分析" },
  { name: "Kafka", desc: "高吞吐消息队列" },
  { name: "Redis", desc: "缓存与分布式锁" },
];

const ROW_2: TechItem[] = [
  { name: "PostgreSQL", desc: "关系型数据库核心" },
  { name: "Vector DB", desc: "向量检索，Embedding 存储" },
  { name: "Observability", desc: "全链路可观测性体系" },
  { name: "Secure SDLC", desc: "安全开发生命周期" },
  { name: "Prompt Routing", desc: "智能 Prompt 路由策略" },
  { name: "Docker", desc: "容器化部署" },
  { name: "Kubernetes", desc: "容器编排与调度" },
  { name: "gRPC", desc: "高性能 RPC 通信" },
];

function TechBadge({ item }: { item: TechItem }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative shrink-0 cursor-default rounded-lg border border-white/[0.06] bg-white/[0.02] px-5 py-2.5 text-[13px] text-zinc-500 transition-[border-color,background-color,color] duration-300 hover:border-white/[0.12] hover:bg-white/[0.04] hover:text-zinc-200"
    >
      {item.name}
      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/[0.06] bg-[#0a0a0a] px-3 py-1.5 text-[11px] text-zinc-500 shadow-lg"
        >
          {item.desc}
        </motion.div>
      )}
    </div>
  );
}

export default function StackSection() {
  const doubledRow1 = [...ROW_1, ...ROW_1];
  const doubledRow2 = [...ROW_2, ...ROW_2];

  return (
    <section className="relative py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Stack"
          title="技术能力矩阵"
          description="覆盖 AI 后端全栈的技术纵深，从基础设施到应用层。"
        />
      </div>

      <div className="space-y-3 px-6">
        {/* Row 1: scroll left */}
        <div className="overflow-hidden">
          <div
            className="flex w-max gap-3 hover:[animation-play-state:paused]"
            style={{ animation: "marquee 40s linear infinite" }}
          >
            {doubledRow1.map((item, i) => (
              <TechBadge key={`${item.name}-1-${i}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: scroll right */}
        <div className="overflow-hidden">
          <div
            className="flex w-max gap-3 hover:[animation-play-state:paused]"
            style={{ animation: "marquee-reverse 45s linear infinite" }}
          >
            {doubledRow2.map((item, i) => (
              <TechBadge key={`${item.name}-2-${i}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
