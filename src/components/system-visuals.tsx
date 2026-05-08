"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ══════════════════════════════════════════
   1. Code CR Agent — AST Scan Panel
   Hover: sequential line highlight scan
   ══════════════════════════════════════════ */
export function CodeReviewVisual() {
  const [isHovered, setIsHovered] = useState(false);

  const lines = [
    { type: "ok", text: "fn parse_config(path: &str) -> Result<Config>" },
    { type: "ok", text: "    let raw = fs::read_to_string(path)?;" },
    { type: "warn", text: "    let val: Value = serde_json::from_str(&raw)" },
    { type: "ok", text: "    validate_schema(&val)?;" },
    { type: "ok", text: "    Ok(Config::from_value(val))" },
    { type: "ok", text: "}" },
  ];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative h-full overflow-hidden rounded-lg border border-white/[0.04] bg-black/40 font-mono text-[11px]"
    >
      {/* Scan line overlay */}
      <div className="absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="scan-line absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-violet-500/[0.06] to-transparent" />
      </div>

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          <span className="text-[10px] text-zinc-500">AST SCAN</span>
        </div>
        <motion.span
          animate={{
            color: isHovered
              ? "rgba(245,158,11,0.7)"
              : "rgba(52,211,153,0.6)",
          }}
          className="text-[10px]"
        >
          {isHovered ? "SCANNING" : "PASSING"}
        </motion.span>
      </div>

      {/* Code lines with sequential highlight */}
      <div className="space-y-0.5 px-3 py-2">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            animate={{
              backgroundColor: isHovered
                ? line.type === "warn"
                  ? "rgba(245,158,11,0.06)"
                  : "rgba(139,92,246,0.04)"
                : "transparent",
            }}
            transition={{ delay: isHovered ? i * 0.08 : 0, duration: 0.3 }}
            className="flex items-center gap-2 rounded-sm px-1"
          >
            <span className="w-4 text-right text-zinc-600">{i + 1}</span>
            <motion.span
              animate={{
                color: isHovered
                  ? line.type === "warn"
                    ? "rgba(245,158,11,0.9)"
                    : "rgba(209,213,219,0.8)"
                  : line.type === "warn"
                    ? "rgba(245,158,11,0.7)"
                    : "rgba(113,113,122,0.6)",
              }}
              transition={{ delay: isHovered ? i * 0.08 : 0, duration: 0.3 }}
            >
              {line.text}
            </motion.span>
          </motion.div>
        ))}
      </div>

      {/* Bottom status */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/[0.04] bg-black/60 px-3 py-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-zinc-600">Risk Score</span>
          <motion.span
            animate={{
              color: isHovered
                ? "rgba(245,158,11,0.8)"
                : "rgba(52,211,153,0.8)",
            }}
            className="text-[10px] font-medium"
          >
            {isHovered ? "6/10" : "2/10"}
          </motion.span>
        </div>
        <span className="text-[10px] text-violet-400/60">
          {isHovered ? "LLM Reviewing..." : "LLM Review ✓"}
        </span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   2. Customer Service — RAG Chat Panel
   Hover: new message bubble + RAG hits bounce
   ══════════════════════════════════════════ */
export function CustomerServiceVisual() {
  const [isHovered, setIsHovered] = useState(false);

  const messages = [
    { role: "user", text: "我的订单什么时候发货？" },
    { role: "bot", text: "已为您查询到物流信息...", badge: "RAG ✓" },
    { role: "user", text: "可以退款吗" },
    { role: "bot", text: "正在为您处理退款流程...", badge: "intent: refund" },
  ];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative h-full overflow-hidden rounded-lg border border-white/[0.04] bg-black/40"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-cyan-400/80 node-pulse" />
          <span className="font-mono text-[10px] text-zinc-500">
            DIALOGUE ENGINE
          </span>
        </div>
        <span className="text-[10px] text-cyan-400/60">LIVE</span>
      </div>

      {/* Messages */}
      <div className="space-y-2 p-3">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: isHovered ? 1 : 0.8,
              y: isHovered ? 0 : 2,
            }}
            transition={{
              delay: isHovered ? i * 0.1 : 0,
              type: "spring",
              stiffness: 200,
              damping: 20,
            }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-2.5 py-1.5 text-[11px] ${
                msg.role === "user"
                  ? "bg-white/[0.06] text-zinc-300"
                  : "border border-white/[0.04] bg-white/[0.02] text-zinc-400"
              }`}
            >
              <span>{msg.text}</span>
              {msg.badge && (
                <span className="ml-1.5 text-[9px] text-cyan-400/50">
                  {msg.badge}
                </span>
              )}
            </div>
          </motion.div>
        ))}

        {/* Hover: new incoming message */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              key="extra-message"
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200, damping: 20 }}
              className="flex justify-start"
            >
              <div className="max-w-[80%] rounded-lg border border-cyan-400/[0.12] bg-cyan-400/[0.04] px-2.5 py-1.5 text-[11px] text-cyan-300/80">
                <span>正在为您推荐相关商品...</span>
                <span className="ml-1.5 text-[9px] text-cyan-400/50">
                  RAG ✓
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sentiment bar */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/[0.04] bg-black/60 px-3 py-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-zinc-600">Sentiment</span>
          <motion.span
            animate={{
              color: isHovered
                ? "rgba(52,211,153,0.8)"
                : "rgba(52,211,153,0.7)",
            }}
            className="text-[10px]"
          >
            {isHovered ? "positive" : "neutral"}
          </motion.span>
        </div>
        <motion.span
          animate={{ scale: isHovered ? [1, 1.15, 1] : 1 }}
          transition={{ duration: 0.4 }}
          className="text-[10px] text-cyan-400/50"
        >
          RAG hits: {isHovered ? "5" : "3"}
        </motion.span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   3. RTB Ad Bidding — Stream Visual
   Hover: bar chart intensifies + metrics shift
   ══════════════════════════════════════════ */
export function RTBVisual() {
  const [isHovered, setIsHovered] = useState(false);
  const bars = [0.4, 0.7, 0.5, 0.9, 0.6, 0.8, 0.3, 0.7, 0.5, 0.6, 0.8, 0.4];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative h-full overflow-hidden rounded-lg border border-white/[0.04] bg-black/40"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-amber-400/80 node-pulse" />
          <span className="font-mono text-[10px] text-zinc-500">
            BID STREAM
          </span>
        </div>
        <motion.span
          animate={{ color: isHovered ? "rgba(245,158,11,0.8)" : "rgba(245,158,11,0.6)" }}
          className="font-mono text-[10px]"
        >
          {isHovered ? "8ms p99" : "12ms p99"}
        </motion.span>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-4 border-b border-white/[0.04] px-3 py-2">
        <div>
          <p className="text-[9px] uppercase text-zinc-600">QPS</p>
          <motion.p
            animate={{ color: isHovered ? "rgba(245,158,11,0.9)" : "rgba(209,213,219,0.8)" }}
            className="font-mono text-[13px] font-medium"
          >
            {isHovered ? "1.8M" : "1.2M"}
          </motion.p>
        </div>
        <div>
          <p className="text-[9px] uppercase text-zinc-600">Win Rate</p>
          <motion.p
            animate={{ scale: isHovered ? 1.05 : 1 }}
            className="font-mono text-[13px] font-medium text-emerald-400"
          >
            {isHovered ? "72%" : "68%"}
          </motion.p>
        </div>
        <div>
          <p className="text-[9px] uppercase text-zinc-600">ROI</p>
          <motion.p
            animate={{ scale: isHovered ? 1.05 : 1 }}
            className="font-mono text-[13px] font-medium text-amber-400"
          >
            {isHovered ? "3.5x" : "3.2x"}
          </motion.p>
        </div>
      </div>

      {/* Bar chart with request flow */}
      <div className="relative flex items-end gap-1 px-3 pt-3 pb-2" style={{ height: "60px" }}>
        {/* Request flow dot */}
        {isHovered && (
          <motion.div
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: 200, opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute top-2 left-3 h-1 w-1 rounded-full bg-amber-400/80"
          />
        )}
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-sm bg-gradient-to-t from-amber-500/20 to-amber-500/40"
            animate={{
              scaleY: isHovered ? [0.5, h + 0.1, 0.5] : [0.3, h, 0.3],
              opacity: isHovered ? 1 : 0.8,
            }}
            transition={{
              repeat: Infinity,
              duration: isHovered ? 1.2 : 2,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
            style={{ height: "100%", transformOrigin: "bottom" }}
          />
        ))}
      </div>

      {/* Bottom */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/[0.04] bg-black/60 px-3 py-1.5">
        <span className="text-[10px] text-zinc-600">
          bid_request → auction → win_notice → render
        </span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   4. LLM Gateway — Router Node Graph
   Hover: connection lines brighten + flow speeds up
   ══════════════════════════════════════════ */
export function LLMGatewayVisual() {
  const [isHovered, setIsHovered] = useState(false);

  const nodes = [
    { id: "in", label: "REQ", x: 8, y: 50, color: "bg-violet-400" },
    { id: "claude", label: "Claude", x: 38, y: 20, color: "bg-violet-500" },
    { id: "gpt", label: "GPT-4", x: 38, y: 50, color: "bg-blue-500" },
    { id: "local", label: "Local", x: 38, y: 80, color: "bg-emerald-500" },
    { id: "out", label: "RES", x: 72, y: 50, color: "bg-zinc-400" },
  ];

  const lineOpacity = isHovered ? 0.35 : 0.15;
  const fastDur = isHovered ? "1s" : "2s";
  const normalDur = isHovered ? "1.3s" : "2.5s";

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative h-full overflow-hidden rounded-lg border border-white/[0.04] bg-black/40"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-violet-400/80 node-pulse" />
          <span className="font-mono text-[10px] text-zinc-500">
            LLM ROUTER
          </span>
        </div>
        <span className="text-[10px] text-violet-400/60">3 backends</span>
      </div>

      {/* Node graph */}
      <div
        className="relative flex-1 p-3"
        style={{ height: "calc(100% - 56px)" }}
      >
        {/* Connection lines (SVG) */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {/* REQ → Claude */}
          <motion.line
            x1="14" y1="50" x2="34" y2="20"
            stroke="rgba(139,92,246,1)"
            animate={{ strokeOpacity: lineOpacity }}
            strokeWidth="0.3"
          />
          {/* REQ → GPT */}
          <motion.line
            x1="14" y1="50" x2="34" y2="50"
            stroke="rgba(96,165,250,1)"
            animate={{ strokeOpacity: lineOpacity }}
            strokeWidth="0.3"
          />
          {/* REQ → Local */}
          <motion.line
            x1="14" y1="50" x2="34" y2="80"
            stroke="rgba(52,211,153,1)"
            animate={{ strokeOpacity: lineOpacity }}
            strokeWidth="0.3"
          />
          {/* Claude → RES */}
          <motion.line
            x1="44" y1="20" x2="68" y2="50"
            stroke="rgba(139,92,246,1)"
            animate={{ strokeOpacity: lineOpacity * 0.7 }}
            strokeWidth="0.3"
          />
          {/* GPT → RES */}
          <motion.line
            x1="44" y1="50" x2="68" y2="50"
            stroke="rgba(96,165,250,1)"
            animate={{ strokeOpacity: lineOpacity * 0.7 }}
            strokeWidth="0.3"
          />
          {/* Local → RES */}
          <motion.line
            x1="44" y1="80" x2="68" y2="50"
            stroke="rgba(52,211,153,1)"
            animate={{ strokeOpacity: lineOpacity * 0.7 }}
            strokeWidth="0.3"
          />

          {/* Animated flow dots — normal speed */}
          <circle r="1" fill="rgba(139,92,246,0.6)">
            <animateMotion
              dur={fastDur}
              repeatCount="indefinite"
              path="M14,50 L34,20 L44,20 L68,50"
            />
          </circle>
          <circle r="0.8" fill="rgba(96,165,250,0.4)">
            <animateMotion
              dur={normalDur}
              repeatCount="indefinite"
              path="M14,50 L34,50 L44,50 L68,50"
            />
          </circle>

          {/* Hover: extra flow dots */}
          {isHovered && (
            <>
              <circle r="0.7" fill="rgba(52,211,153,0.5)">
                <animateMotion
                  dur="1.5s"
                  repeatCount="indefinite"
                  path="M14,50 L34,80 L44,80 L68,50"
                />
              </circle>
              <circle r="0.6" fill="rgba(139,92,246,0.3)">
                <animateMotion
                  dur="1.8s"
                  repeatCount="indefinite"
                  path="M14,50 L34,50 L44,50 L68,50"
                />
              </circle>
            </>
          )}
        </svg>

        {/* Nodes */}
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            animate={{ scale: isHovered ? 1.2 : 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute flex flex-col items-center"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className={`h-3 w-3 rounded-full ${node.color}/30 border border-white/10 node-pulse`}
            />
            <span className="mt-1 text-[9px] text-zinc-500">
              {node.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/[0.04] bg-black/60 px-3 py-1.5">
        <span className="text-[10px] text-zinc-600">
          circuit_breaker: closed
        </span>
        <span className="text-[10px] text-violet-400/50">
          prompt routing ✓
        </span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   5. Data Labeling — Active Learning Queue
   Hover: rows slide in + confidence bars animate
   ══════════════════════════════════════════ */
export function DataLabelingVisual() {
  const [isHovered, setIsHovered] = useState(false);

  const batches = [
    { id: "B-001", confidence: 0.92, status: "auto" },
    { id: "B-002", confidence: 0.67, status: "review" },
    { id: "B-003", confidence: 0.45, status: "review" },
    { id: "B-004", confidence: 0.88, status: "auto" },
  ];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative h-full overflow-hidden rounded-lg border border-white/[0.04] bg-black/40"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          <span className="font-mono text-[10px] text-zinc-500">
            AL PIPELINE
          </span>
        </div>
        <span className="text-[10px] text-emerald-400/60">4 batches</span>
      </div>

      {/* Batch list */}
      <div className="space-y-1.5 p-3">
        {batches.map((batch, i) => (
          <motion.div
            key={batch.id}
            animate={{
              x: isHovered ? 0 : -4,
              opacity: isHovered ? 1 : 0.8,
            }}
            transition={{
              delay: isHovered ? i * 0.08 : 0,
              type: "spring",
              stiffness: 200,
              damping: 20,
            }}
            className="flex items-center justify-between rounded-md border border-white/[0.03] bg-white/[0.015] px-2.5 py-1.5"
          >
            <span className="font-mono text-[11px] text-zinc-400">
              {batch.id}
            </span>
            <div className="flex items-center gap-2">
              {/* Confidence bar */}
              <div className="h-1 w-12 overflow-hidden rounded-full bg-white/[0.04]">
                <motion.div
                  animate={{
                    scaleX: isHovered ? 1 : 0.7,
                  }}
                  transition={{
                    delay: isHovered ? i * 0.1 : 0,
                    type: "spring",
                    stiffness: 150,
                    damping: 18,
                  }}
                  style={{
                    width: `${batch.confidence * 100}%`,
                    transformOrigin: "left",
                  }}
                  className={`h-full rounded-full ${
                    batch.confidence > 0.8
                      ? "bg-emerald-400/60"
                      : batch.confidence > 0.6
                        ? "bg-amber-400/60"
                        : "bg-red-400/60"
                  }`}
                />
              </div>
              <motion.span
                animate={{
                  color: isHovered
                    ? "rgba(209,213,219,0.8)"
                    : "rgba(113,113,122,0.8)",
                }}
                className="text-[10px]"
              >
                {(batch.confidence * 100).toFixed(0)}%
              </motion.span>
              <motion.span
                animate={{
                  color:
                    batch.status === "auto"
                      ? isHovered
                        ? "rgba(52,211,153,0.7)"
                        : "rgba(52,211,153,0.5)"
                      : isHovered
                        ? "rgba(245,158,11,0.7)"
                        : "rgba(245,158,11,0.5)",
                }}
                className="text-[9px]"
              >
                {batch.status === "auto" ? "auto" : "HITL"}
              </motion.span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/[0.04] bg-black/60 px-3 py-1.5">
        <span className="text-[10px] text-zinc-600">
          active_learning: sampling
        </span>
        <motion.span
          animate={{ scale: isHovered ? [1, 1.08, 1] : 1 }}
          transition={{ duration: 0.5 }}
          className="text-[10px] text-emerald-400/50"
        >
          cleaned: {isHovered ? "14.2k" : "12.4k"}
        </motion.span>
      </div>
    </div>
  );
}

