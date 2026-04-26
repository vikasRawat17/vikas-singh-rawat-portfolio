"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EXPERIENCE } from "@/lib/constants";

const KIND_LABEL: Record<string, string> = {
  work: "Work",
  training: "Training",
  education: "Education",
};

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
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

      // Animated spine fill — grows as user scrolls through section
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        }
      );

      // Stagger the timeline nodes
      const nodes = sectionRef.current?.querySelectorAll(".timeline-node");
      nodes?.forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: node, start: "top 85%", once: true },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{ padding: "120px 0" }}
      className="relative z-[2]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="reveal font-mono text-[11px] text-muted tracking-[0.12em] uppercase mb-6 inline-flex items-center gap-2.5">
            <span
              className="w-6 h-px"
              style={{
                background: "linear-gradient(90deg, #FF7A3D, #E11D74)",
              }}
            />
            03 / Experience
          </div>
          <h2
            className="reveal font-display font-bold leading-[1.0] tracking-[-0.03em]"
            style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
          >
            How I got{" "}
            <em className="gradient-text italic font-semibold">here.</em>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 md:pl-12">
          {/* Spine — static base */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: "5px",
              background: "var(--border)",
            }}
          />
          {/* Spine — animated fill */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 w-px pointer-events-none"
            style={{
              left: "5px",
              background:
                "linear-gradient(180deg, #FF7A3D, #E11D74 50%, #5B3DF5)",
              boxShadow: "0 0 12px rgba(225,29,116,0.4)",
            }}
          />

          {EXPERIENCE.map((node, i) => (
            <article
              key={`${node.org}-${i}`}
              className="timeline-node relative mb-14 last:mb-0"
            >
              {/* Node dot */}
              <span
                aria-hidden="true"
                className="absolute w-[11px] h-[11px] rounded-full"
                style={{
                  left: "-26px",
                  top: "8px",
                  background: "#0F0F14",
                  border: "2px solid #E11D74",
                  boxShadow: "0 0 12px rgba(225,29,116,0.5)",
                }}
              />

              <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3 md:gap-8">
                {/* Period */}
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[10px] text-subtle tracking-[0.15em] uppercase">
                    {KIND_LABEL[node.kind]}
                  </span>
                  <span className="font-mono text-xs text-fg">
                    {node.period}
                  </span>
                  {node.location && (
                    <span className="font-mono text-[11px] text-subtle">
                      {node.location}
                    </span>
                  )}
                </div>

                {/* Body */}
                <div>
                  <h3
                    className="font-display font-semibold leading-[1.15] tracking-[-0.02em] mb-1"
                    style={{ fontSize: "clamp(22px, 2.4vw, 30px)" }}
                  >
                    {node.role}
                  </h3>
                  <div className="font-mono text-xs text-muted tracking-[0.05em] mb-4">
                    @ {node.org}
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {node.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="text-[15px] text-muted leading-[1.55] flex gap-3"
                      >
                        <span
                          aria-hidden="true"
                          className="font-mono text-[11px] text-subtle pt-1 flex-shrink-0"
                        >
                          ─
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
