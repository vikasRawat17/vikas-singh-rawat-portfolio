"use client";

import { useEffect, useState } from "react";

const KONAMI = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
  "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a",
];

export function EasterEgg() {
  const [show, setShow] = useState(false);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const next = key === KONAMI[idx] ? idx + 1 : key === KONAMI[0] ? 1 : 0;
      setIdx(next);
      if (next === KONAMI.length) {
        setIdx(0);
        // Flip gradient hue
        const root = document.documentElement;
        root.style.setProperty("--grad-1", "#3DFFB0");
        root.style.setProperty("--grad-2", "#1DE1B0");
        root.style.setProperty("--grad-3", "#3DA2F5");
        root.style.setProperty("--grad", "linear-gradient(120deg, #3DFFB0 0%, #1DE1B0 50%, #3DA2F5 100%)");
        root.style.setProperty("--grad-text", "linear-gradient(120deg, #88FFCC 0%, #6BFFAA 45%, #7BBBFF 100%)");
        setShow(true);
        setTimeout(() => setShow(false), 6000);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [idx]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-8 left-1/2 z-[100] flex items-center gap-4 px-6 py-[18px] font-mono text-xs text-fg rounded-lg min-w-[320px] transition-[transform,opacity] duration-[600ms]"
      style={{
        transform: `translateX(-50%) translateY(${show ? "0%" : "200%"})`,
        opacity: show ? 1 : 0,
        background: "linear-gradient(135deg, #16161E, #0F0F14)",
        border: "1px solid var(--border-strong)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 60px rgba(225,29,116,0.4)",
      }}
      aria-hidden={!show}
    >
      <span
        className="px-2 py-1 rounded text-white text-[10px] tracking-[0.1em]"
        style={{ background: "var(--grad)" }}
      >
        SECRET
      </span>
      <span>You found the easter egg. Gradient unlocked.</span>
    </div>
  );
}
