"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { STACK_CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/cn";

export function StackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll(".reveal").forEach((el) => {
        const delay = parseFloat((el as HTMLElement).dataset.delay ?? "0");
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: "expo.out",
            delay,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      sectionRef.current?.querySelectorAll(".stack-cat").forEach((cat) => {
        const chips = cat.querySelectorAll(".stack-chip");
        gsap.fromTo(
          Array.from(chips),
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "expo.out",
            stagger: 0.04,
            scrollTrigger: { trigger: cat, start: "top 95%", once: true },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="stack"
      ref={sectionRef}
      style={{ padding: "120px 0" }}
      className="relative z-[2]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        <div className="reveal font-mono text-[11px] text-muted tracking-[0.12em] uppercase mb-6 inline-flex items-center gap-2.5">
          <span
            className="w-6 h-px"
            style={{ background: "linear-gradient(90deg, #FF7A3D, #E11D74)" }}
          />
          07 / Stack
        </div>

        <h2
          className="reveal font-display font-bold leading-[1.0] tracking-[-0.03em] mb-8"
          style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
        >
          The tools I{" "}
          <em className="gradient-text italic font-semibold">reach for.</em>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-8">
          {STACK_CATEGORIES.map((cat, catIdx) => (
            <div key={cat.title} className={cn("stack-cat reveal")} data-delay={catIdx % 2 === 1 ? "0.1" : "0"}>
              {/* Category header */}
              <div
                className="flex justify-between items-center font-mono text-[11px] text-subtle tracking-[0.15em] uppercase mb-5 pb-3"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <span>
                  <span aria-hidden="true" style={{ color: "#E11D74" }}>●</span>
                  {"  "}
                  {cat.title}
                </span>
                <span>{cat.count}</span>
              </div>

              {/* Chips */}
              <div className="flex flex-wrap gap-2">
                {cat.chips.map((chip) => (
                  <Chip key={chip.name} name={chip.name} meta={chip.meta} tip={chip.tip} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Chip({ name, meta, tip }: { name: string; meta: string; tip?: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="stack-chip relative inline-flex items-baseline gap-2 px-4 py-2.5 font-mono text-[13px] text-fg rounded-pill cursor-default transition-all duration-300"
      style={{
        background: hovered ? "#16161E" : "#0F0F14",
        border: hovered ? "none" : "1px solid var(--border)",
        boxShadow: hovered ? "0 0 24px rgba(225,29,116,0.25)" : "none",
        outline: hovered ? "1px solid transparent" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Gradient border on hover */}
      {hovered && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-pill pointer-events-none"
          style={{
            padding: "1px",
            background: "var(--grad)",
            WebkitMask:
              "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
      )}

      <span>{name}</span>
      <span className="text-[10px] text-subtle tracking-[0.05em]">{meta}</span>

      {tip && (
        <span
          className={cn(
            "absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-2 font-mono text-[11px] text-fg rounded-lg pointer-events-none transition-all duration-200 z-10",
            hovered
              ? "opacity-100 -translate-y-0"
              : "opacity-0 translate-y-1"
          )}
          style={{
            background: "#16161E",
            border: "1px solid var(--border-strong)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
          }}
        >
          {tip}
        </span>
      )}
    </div>
  );
}
