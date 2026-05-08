"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ type: "spring", stiffness: 80, damping: 20 }}
      className={`mb-16 ${align === "center" ? "text-center" : ""}`}
    >
      <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.25em] text-violet-400/80">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-[-0.02em] text-zinc-100 sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-zinc-500">
          {description}
        </p>
      )}
    </motion.div>
  );
}
