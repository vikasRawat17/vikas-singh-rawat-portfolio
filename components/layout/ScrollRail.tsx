"use client";

import { usePortfolioStore } from "@/lib/store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

const RAIL_ITEMS = [
  { label: "01 / Index", id: "hero" },
  { label: "02 / About", id: "about" },
  { label: "03 / Experience", id: "experience" },
  { label: "04 / Work", id: "work" },
  { label: "05 / Spotlight", id: "spotlight" },
  { label: "06 / Lab", id: "experimental" },
  { label: "07 / Stack", id: "stack" },
  { label: "08 / Services", id: "services" },
  { label: "09 / Contact", id: "contact" },
];

function scrollTo(id: string, reduced: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 24;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

export function ScrollRail() {
  const active = usePortfolioStore((s) => s.activeSection);
  const reduced = useReducedMotion();

  return (
    <aside
      aria-hidden="true"
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-[14px] font-mono text-[10px] text-subtle"
    >
      {RAIL_ITEMS.map(({ label, id }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => scrollTo(id, reduced)}
            className={cn(
              "flex items-center gap-2.5 transition-colors duration-200",
              isActive ? "text-fg" : "hover:text-fg"
            )}
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full transition-all duration-300",
                isActive ? "scale-[1.4]" : "bg-subtle"
              )}
              style={
                isActive
                  ? {
                      background: "#E11D74",
                      boxShadow: "0 0 10px #E11D74",
                      transform: "scale(1.4)",
                    }
                  : undefined
              }
            />
            <span className="tracking-[0.08em] uppercase">{label}</span>
          </button>
        );
      })}
    </aside>
  );
}
