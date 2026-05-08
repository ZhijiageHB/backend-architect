"use client";

import { GithubIcon, LinkedinIcon } from "./icons";
import { Mail } from "lucide-react";

const LINKS = [
  { icon: GithubIcon, href: "https://github.com", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Mail, href: "mailto:chen@example.com", label: "Email" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.04] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-[12px] text-zinc-700">
          &copy; {new Date().getFullYear()} CHEN. Crafted with precision.
        </p>
        <div className="flex items-center gap-4">
          {LINKS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-700 transition-colors hover:text-zinc-400"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1 text-[12px] text-zinc-700">
          <span>Built with</span>
          <span className="text-zinc-500">Next.js</span>
          <span>&</span>
          <span className="text-zinc-500">Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
