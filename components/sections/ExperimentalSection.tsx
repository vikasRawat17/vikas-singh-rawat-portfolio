"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EXPERIMENTAL_PROJECTS } from "@/lib/constants";

const STATUS_COLORS: Record<string, { bg: string; text: string; dot: string; ring: string }> = {
  Live: {
    bg: "rgba(74,222,128,0.08)",
    text: "#4ade80",
    dot: "#4ade80",
    ring: "rgba(74,222,128,0.35)",
  },
  "In progress": {
    bg: "rgba(255,122,61,0.08)",
    text: "#FFB088",
    dot: "#FF7A3D",
    ring: "rgba(255,122,61,0.35)",
  },
  Archived: {
    bg: "rgba(160,160,170,0.06)",
    text: "#A0A0AA",
    dot: "#60606A",
    ring: "rgba(160,160,170,0.2)",
  },
};

const MARQUEE_TOKENS = [
  "// EXPERIMENTAL",
  "weekend builds",
  "side quests",
  "// LAB",
  "in progress",
  "throwaway code",
  "// SKETCHES",
  "personal projects",
];

export function ExperimentalSection() {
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

      const cards = sectionRef.current?.querySelectorAll(".lab-card");
      cards?.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, rotate: i % 2 === 0 ? -2 : 2 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 0.9,
            ease: "expo.out",
            delay: i * 0.06,
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="experimental"
      ref={sectionRef}
      style={{ padding: "120px 0" }}
      className="relative z-[2] overflow-hidden"
    >
      {/* Marquee strip */}
      <div
        aria-hidden="true"
        className="relative mb-16 py-3 overflow-hidden whitespace-nowrap"
        style={{
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          background: "rgba(15,15,20,0.4)",
        }}
      >
        <div
          className="inline-flex gap-12 font-mono text-xs text-subtle tracking-[0.18em] uppercase"
          style={{
            animation: reduced ? "none" : "marquee 30s linear infinite",
          }}
        >
          {[...Array(4)].flatMap((_, k) =>
            MARQUEE_TOKENS.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-12">
                <span style={{ color: t.startsWith("//") ? "#E11D74" : undefined }}>
                  {t}
                </span>
                <span aria-hidden="true">●</span>
              </span>
            ))
          )}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
          <div>
            <div className="reveal font-mono text-[11px] text-muted tracking-[0.12em] uppercase mb-6 inline-flex items-center gap-2.5">
              <span
                className="w-6 h-px"
                style={{
                  background: "linear-gradient(90deg, #FF7A3D, #E11D74)",
                }}
              />
              06 / Lab
            </div>
            <h2
              className="reveal font-display font-bold leading-[1.0] tracking-[-0.03em]"
              style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
            >
              Things I build{" "}
              <em className="gradient-text italic font-semibold">
                on weekends.
              </em>
            </h2>
          </div>
          <p
            className="reveal text-muted text-[15px] max-w-[360px]"
            data-delay="0.15"
          >
            Personal projects, side quests, and unfinished experiments. Some
            ship, some teach me a thing or two and quietly die.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXPERIMENTAL_PROJECTS.map((p) => {
            const sc = STATUS_COLORS[p.status];
            return (
              <article
                key={p.title}
                className="lab-card relative flex flex-col p-6 rounded-md transition-transform duration-500 hover:-translate-y-1"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(22,22,30,0.7), rgba(15,15,20,0.5))",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="flex justify-between items-start mb-4">
                  <span
                    className="inline-flex items-center gap-2 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase rounded-pill"
                    style={{
                      background: sc.bg,
                      color: sc.text,
                      border: `1px solid ${sc.ring}`,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        background: sc.dot,
                        boxShadow: `0 0 8px ${sc.dot}`,
                      }}
                    />
                    {p.status}
                  </span>
                  <span className="font-mono text-[11px] text-subtle">{p.year}</span>
                </div>

                <h3
                  className="font-display font-semibold leading-[1.15] tracking-[-0.02em] mb-3"
                  style={{ fontSize: "clamp(22px, 2.4vw, 28px)" }}
                >
                  {p.title}
                </h3>

                <p className="text-[14px] text-muted leading-[1.55] mb-4">
                  {p.pitch}
                </p>

                <ul className="flex flex-col gap-2 mb-5">
                  {p.highlights.map((h, j) => (
                    <li
                      key={j}
                      className="text-[13px] text-muted leading-[1.5] flex gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-[11px] flex-shrink-0"
                        style={{ color: sc.dot }}
                      >
                        ─
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2 py-0.5 text-subtle rounded-pill"
                      style={{
                        border: "1px solid var(--border)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2 mt-auto">
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] text-fg rounded-pill transition-colors duration-300 hover:bg-white/5"
                      style={{ border: "1px solid var(--border-strong)" }}
                    >
                      Visit ↗
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] text-muted rounded-pill transition-colors duration-300 hover:text-fg hover:bg-white/5"
                      style={{ border: "1px solid var(--border)" }}
                    >
                      Source ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
