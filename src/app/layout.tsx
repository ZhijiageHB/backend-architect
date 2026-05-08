import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CursorAura from "@/components/cursor-aura";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "陈工 — Senior Backend & AI Application Engineer",
  description:
    "践行 SSD 规范的 AI 后端工程师，专注 LLM Agent 编排、分布式系统与高并发架构设计。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full`}
    >
      <body className="noise min-h-full bg-black text-zinc-100">
        {children}
        <CursorAura />
      </body>
    </html>
  );
}
