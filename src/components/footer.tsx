"use client";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-[13px] text-zinc-600">
          &copy; {new Date().getFullYear()} 陈工. Crafted with precision.
        </p>
        <div className="flex items-center gap-1 text-[13px] text-zinc-600">
          <span>Built with</span>
          <span className="text-zinc-400">Next.js</span>
          <span>&</span>
          <span className="text-zinc-400">Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
