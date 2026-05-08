"use client";

import { motion } from "framer-motion";

/* ══════════════════════════════════════════
   1. Code CR Agent — AST Scan Panel
   ══════════════════════════════════════════ */
export function CodeReviewVisual() {
  const lines = [
    { type: "ok", text: "fn parse_config(path: &str) -> Result<Config>" },
    { type: "ok", text: "    let raw = fs::read_to_string(path)?;" },
    { type: "warn", text: "    let val: Value = serde_json::from_str(&raw)" },
    { type: "ok", text: "    validate_schema(&val)?;" },
    { type: "ok", text: "    Ok(Config::from_value(val))" },
    { type: "ok", text: "}" },
  ];

  return (
    <div className="relative h-full overflow-hidden rounded-lg border border-white/[0.04] bg-black/40 font-mono text-[10px]">
      {/* Scan line overlay */}
      <div className="absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="scan-line absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-violet-500/[0.06] to-transparent" />
      </div>

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          <span className="text-[9px] text-zinc-500">AST SCAN</span>
        </div>
        <span className="text-[9px] text-emerald-400/60">PASSING</span>
      </div>

      {/* Code lines */}
      <div className="space-y-0.5 px-3 py-2">
        {lines.map((line, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-4 text-right text-zinc-600">{i + 1}</span>
            <span
              className={
                line.type === "warn"
                  ? "text-amber-400/70"
                  : "text-zinc-500/60"
              }
            >
              {line.text}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom status */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/[0.04] bg-black/60 px-3 py-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-zinc-600">Risk Score</span>
          <span className="text-[9px] font-medium text-emerald-400">2/10</span>
        </div>
        <span className="text-[9px] text-violet-400/60">LLM Review ✓</span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   2. Customer Service — RAG Chat Panel
   ══════════════════════════════════════════ */
export function CustomerServiceVisual() {
  const messages = [
    { role: "user", text: "我的订单什么时候发货？" },
    { role: "bot", text: "已为您查询到物流信息...", badge: "RAG ✓" },
    { role: "user", text: "可以退款吗" },
    { role: "bot", text: "正在为您处理退款流程...", badge: "intent: refund" },
  ];

  return (
    <div className="relative h-full overflow-hidden rounded-lg border border-white/[0.04] bg-black/40">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-cyan-400/80 node-pulse" />
          <span className="font-mono text-[9px] text-zinc-500">DIALOGUE ENGINE</span>
        </div>
        <span className="text-[9px] text-cyan-400/60">LIVE</span>
      </div>

      {/* Messages */}
      <div className="space-y-2 p-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-2.5 py-1.5 text-[10px] ${
                msg.role === "user"
                  ? "bg-white/[0.06] text-zinc-300"
                  : "border border-white/[0.04] bg-white/[0.02] text-zinc-400"
              }`}
            >
              <span>{msg.text}</span>
              {msg.badge && (
                <span className="ml-1.5 text-[8px] text-cyan-400/50">
                  {msg.badge}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Sentiment bar */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/[0.04] bg-black/60 px-3 py-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-zinc-600">Sentiment</span>
          <span className="text-[9px] text-emerald-400/70">neutral</span>
        </div>
        <span className="text-[9px] text-cyan-400/50">RAG hits: 3</span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   3. RTB Ad Bidding — Stream Visual
   ══════════════════════════════════════════ */
export function RTBVisual() {
  const bars = [0.4, 0.7, 0.5, 0.9, 0.6, 0.8, 0.3, 0.7, 0.5, 0.6, 0.8, 0.4];

  return (
    <div className="relative h-full overflow-hidden rounded-lg border border-white/[0.04] bg-black/40">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-amber-400/80 node-pulse" />
          <span className="font-mono text-[9px] text-zinc-500">BID STREAM</span>
        </div>
        <span className="text-[9px] text-amber-400/60">12ms p99</span>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-4 border-b border-white/[0.04] px-3 py-2">
        <div>
          <p className="text-[8px] uppercase text-zinc-600">QPS</p>
          <p className="font-mono text-[13px] font-medium text-zinc-200">1.2M</p>
        </div>
        <div>
          <p className="text-[8px] uppercase text-zinc-600">Win Rate</p>
          <p className="font-mono text-[13px] font-medium text-emerald-400">68%</p>
        </div>
        <div>
          <p className="text-[8px] uppercase text-zinc-600">ROI</p>
          <p className="font-mono text-[13px] font-medium text-amber-400">3.2x</p>
        </div>
      </div>

      {/* Bar chart */}
      <div className="flex items-end gap-1 px-3 pt-3 pb-2" style={{ height: "60px" }}>
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-sm bg-gradient-to-t from-amber-500/20 to-amber-500/40"
            initial={{ scaleY: 0.3 }}
            animate={{ scaleY: [0.3, h, 0.3] }}
            transition={{
              repeat: Infinity,
              duration: 2,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
            style={{ height: "100%", transformOrigin: "bottom" }}
          />
        ))}
      </div>

      {/* Bottom */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/[0.04] bg-black/60 px-3 py-1.5">
        <span className="text-[9px] text-zinc-600">
          bid_request → auction → win_notice → render
        </span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   4. LLM Gateway — Router Node Graph
   ══════════════════════════════════════════ */
export function LLMGatewayVisual() {
  const nodes = [
    { id: "in", label: "REQ", x: 8, y: 50, color: "bg-violet-400" },
    { id: "claude", label: "Claude", x: 38, y: 20, color: "bg-violet-500" },
    { id: "gpt", label: "GPT-4", x: 38, y: 50, color: "bg-blue-500" },
    { id: "local", label: "Local", x: 38, y: 80, color: "bg-emerald-500" },
    { id: "out", label: "RES", x: 72, y: 50, color: "bg-zinc-400" },
  ];

  return (
    <div className="relative h-full overflow-hidden rounded-lg border border-white/[0.04] bg-black/40">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-violet-400/80 node-pulse" />
          <span className="font-mono text-[9px] text-zinc-500">LLM ROUTER</span>
        </div>
        <span className="text-[9px] text-violet-400/60">3 backends</span>
      </div>

      {/* Node graph */}
      <div className="relative flex-1 p-3" style={{ height: "calc(100% - 56px)" }}>
        {/* Connection lines (SVG) */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* REQ → Claude */}
          <line x1="14" y1="50" x2="34" y2="20" stroke="rgba(139,92,246,0.15)" strokeWidth="0.3" />
          {/* REQ → GPT */}
          <line x1="14" y1="50" x2="34" y2="50" stroke="rgba(96,165,250,0.15)" strokeWidth="0.3" />
          {/* REQ → Local */}
          <line x1="14" y1="50" x2="34" y2="80" stroke="rgba(52,211,153,0.15)" strokeWidth="0.3" />
          {/* Claude → RES */}
          <line x1="44" y1="20" x2="68" y2="50" stroke="rgba(139,92,246,0.1)" strokeWidth="0.3" />
          {/* GPT → RES */}
          <line x1="44" y1="50" x2="68" y2="50" stroke="rgba(96,165,250,0.1)" strokeWidth="0.3" />
          {/* Local → RES */}
          <line x1="44" y1="80" x2="68" y2="50" stroke="rgba(52,211,153,0.1)" strokeWidth="0.3" />

          {/* Animated flow dot */}
          <circle r="1" fill="rgba(139,92,246,0.6)">
            <animateMotion dur="2s" repeatCount="indefinite" path="M14,50 L34,20 L44,20 L68,50" />
          </circle>
          <circle r="0.8" fill="rgba(96,165,250,0.4)">
            <animateMotion dur="2.5s" repeatCount="indefinite" path="M14,50 L34,50 L44,50 L68,50" />
          </circle>
        </svg>

        {/* Nodes */}
        {nodes.map((node) => (
          <div
            key={node.id}
            className="absolute flex flex-col items-center"
            style={{ left: `${node.x}%`, top: `${node.y}%`, transform: "translate(-50%, -50%)" }}
          >
            <div className={`h-3 w-3 rounded-full ${node.color}/30 border border-white/10 node-pulse`} />
            <span className="mt-1 text-[8px] text-zinc-500">{node.label}</span>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/[0.04] bg-black/60 px-3 py-1.5">
        <span className="text-[9px] text-zinc-600">circuit_breaker: closed</span>
        <span className="text-[9px] text-violet-400/50">prompt routing ✓</span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   5. Data Labeling — Active Learning Queue
   ══════════════════════════════════════════ */
export function DataLabelingVisual() {
  const batches = [
    { id: "B-001", confidence: 0.92, status: "auto" },
    { id: "B-002", confidence: 0.67, status: "review" },
    { id: "B-003", confidence: 0.45, status: "review" },
    { id: "B-004", confidence: 0.88, status: "auto" },
  ];

  return (
    <div className="relative h-full overflow-hidden rounded-lg border border-white/[0.04] bg-black/40">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          <span className="font-mono text-[9px] text-zinc-500">AL PIPELINE</span>
        </div>
        <span className="text-[9px] text-emerald-400/60">4 batches</span>
      </div>

      {/* Batch list */}
      <div className="space-y-1.5 p-3">
        {batches.map((batch) => (
          <div
            key={batch.id}
            className="flex items-center justify-between rounded-md border border-white/[0.03] bg-white/[0.015] px-2.5 py-1.5"
          >
            <span className="font-mono text-[10px] text-zinc-400">{batch.id}</span>
            <div className="flex items-center gap-2">
              {/* Confidence bar */}
              <div className="h-1 w-12 overflow-hidden rounded-full bg-white/[0.04]">
                <div
                  className={`h-full rounded-full ${
                    batch.confidence > 0.8
                      ? "bg-emerald-400/60"
                      : batch.confidence > 0.6
                        ? "bg-amber-400/60"
                        : "bg-red-400/60"
                  }`}
                  style={{ width: `${batch.confidence * 100}%` }}
                />
              </div>
              <span className="text-[9px] text-zinc-500">
                {(batch.confidence * 100).toFixed(0)}%
              </span>
              <span
                className={`text-[8px] ${
                  batch.status === "auto"
                    ? "text-emerald-400/50"
                    : "text-amber-400/50"
                }`}
              >
                {batch.status === "auto" ? "auto" : "HITL"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/[0.04] bg-black/60 px-3 py-1.5">
        <span className="text-[9px] text-zinc-600">active_learning: sampling</span>
        <span className="text-[9px] text-emerald-400/50">cleaned: 12.4k</span>
      </div>
    </div>
  );
}
