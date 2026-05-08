"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./icons";
import MagneticButton from "./magnetic-button";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            联系
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            一起构建
            <br />
            <span className="text-accent-gradient">下一个里程碑。</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-zinc-500">
            无论是探讨前沿 AI 应用、分布式架构设计，还是一起做点有意思的事——随时欢迎联系。
          </p>

          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <MagneticButton
              as="a"
              href="mailto:chen@example.com"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
              strength={0.2}
            >
              <Mail size={16} />
              发封邮件
              <ArrowUpRight size={14} className="opacity-50" />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-8 py-4 text-sm font-medium text-zinc-300 transition-all hover:border-white/[0.15] hover:bg-white/[0.04]"
              strength={0.2}
            >
              <GithubIcon size={16} />
              查看 GitHub
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
