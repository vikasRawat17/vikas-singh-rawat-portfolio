"use client";

import { usePortfolioStore } from "@/lib/store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { label: "About", num: "02", id: "about" },
  { label: "Work", num: "04", id: "work" },
  { label: "Spotlight", num: "05", id: "spotlight" },
  { label: "Lab", num: "06", id: "experimental" },
  { label: "Stack", num: "07", id: "stack" },
  { label: "Contact", num: "09", id: "contact" },
];

function scrollTo(id: string, reduced: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 24;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

export function Nav() {
  const active = usePortfolioStore((s) => s.activeSection);
  const reduced = useReducedMotion();

  return (
    <nav
      aria-label="Primary"
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-1 p-1.5 rounded-pill"
      style={{
        background: "rgba(15, 15, 20, 0.7)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid var(--border)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
      }}
    >
      {/* Brand mark */}
      <button
        onClick={() => scrollTo("hero", reduced)}
        className="flex items-center gap-2 px-3.5 py-2 font-mono text-xs font-medium text-fg mr-1"
        style={{ borderRight: "1px solid var(--border)" }}
        aria-label="Back to top"
      >
        <span
          className="w-[18px] h-[18px] rounded-[5px] flex-shrink-0"
          style={{
            background: "var(--grad)",
            boxShadow: "0 0 12px rgba(225,29,116,0.5)",
          }}
        />
        <span>vsr.dev</span>
      </button>

      {NAV_LINKS.map(({ label, num, id }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => scrollTo(id, reduced)}
            className={cn(
              "relative px-3.5 py-2 font-mono text-xs rounded-pill transition-colors duration-200",
              isActive ? "text-white" : "text-muted hover:text-fg"
            )}
            style={
              isActive
                ? {
                    background: "var(--grad)",
                    boxShadow: "0 4px 16px rgba(225,29,116,0.35)",
                  }
                : undefined
            }
            aria-current={isActive ? "page" : undefined}
          >
            <span className={cn("mr-1.5", isActive ? "opacity-80" : "opacity-50")}>
              {num}
            </span>
            {label}
          </button>
        );
      })}

      <button
        onClick={() => scrollTo("contact", reduced)}
        className="ml-1 px-3.5 py-2 font-mono text-xs text-fg rounded-pill whitespace-nowrap transition-colors duration-200 hover:bg-white/5"
        style={{ border: "1px solid var(--border-strong)" }}
      >
        Hire me ↗
      </button>
    </nav>
  );
}
