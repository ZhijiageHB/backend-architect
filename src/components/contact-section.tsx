"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./icons";
import MagneticButton from "./magnetic-button";
import SectionHeading from "./section-heading";
import TerminalPanel from "./terminal-panel";

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-32 scroll-mt-24">
      <div className="mx-auto max-w-2xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
          className="text-center"
        >
          <SectionHeading
            eyebrow="Contact"
            title="一起构建下一个里程碑"
            description="无论是探讨 AI-native 架构、distributed systems 设计，还是合作构建 production-grade 系统——随时欢迎联系。"
            align="center"
          />
        </motion.div>

        {/* Terminal panel */}
        <div className="mt-12">
          <TerminalPanel />
        </div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 70, damping: 18, delay: 0.3 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <MagneticButton
            as="a"
            href="mailto:chen@example.com"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-mono text-[14px] font-medium text-black transition-colors hover:bg-zinc-200"
            strength={0.18}
          >
            <Mail size={15} />
            发封邮件
            <ArrowUpRight size={13} className="opacity-40" />
          </MagneticButton>
          <MagneticButton
            as="a"
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-8 py-4 font-mono text-[14px] font-medium text-zinc-400 transition-colors hover:border-white/[0.12] hover:bg-white/[0.04] hover:text-zinc-200"
            strength={0.18}
          >
            <GithubIcon size={15} />
            查看 GitHub
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
