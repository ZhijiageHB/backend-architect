"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorAura() {
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springConfig = { stiffness: 120, damping: 25, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isTouch =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(isTouch);
    if (isTouch) return;

    const handler = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY]);

  if (isTouchDevice) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-[9999] h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        x,
        y,
        opacity: 0.06,
        willChange: "transform",
        background:
          "radial-gradient(circle, rgba(124,58,237,0.5) 0%, rgba(96,165,250,0.3) 35%, transparent 70%)",
      }}
    />
  );
}
