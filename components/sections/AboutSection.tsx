"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ABOUT_STATUS } from "@/lib/constants";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const els = sectionRef.current?.querySelectorAll(".reveal");
      els?.forEach((el) => {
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
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ padding: "120px 0" }}
      className="relative z-[2]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        <div
          className="grid gap-20 items-start grid-cols-1 lg:grid-cols-[1.4fr_1fr]"
        >
          {/* Bio */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -left-[10%] top-[30%] w-[480px] h-[480px] pointer-events-none -z-[1]"
              style={{
                background:
                  "radial-gradient(circle, rgba(225,29,116,0.18), transparent 70%)",
              }}
            />

            <div className="reveal font-mono text-[11px] text-muted tracking-[0.12em] uppercase mb-6 inline-flex items-center gap-2.5">
              <span
                className="w-6 h-px"
                style={{
                  background: "linear-gradient(90deg, #FF7A3D, #E11D74)",
                }}
              />
              02 / About
            </div>

            <h2
              className="reveal font-display font-bold leading-[1.0] tracking-[-0.03em] mb-7"
              style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
            >
              From the lab to{" "}
              <em className="gradient-text italic font-semibold not-italic">
                production engineering.
              </em>
            </h2>

            <p
              className="reveal font-display font-normal leading-[1.45] text-fg mb-6 text-wrap-pretty"
              data-delay="0.1"
              style={{ fontSize: "clamp(20px, 2.2vw, 28px)" }}
            >
              I&apos;m a full-stack engineer at{" "}
              <strong
                className="font-semibold"
                style={{
                  background: "var(--grad-text)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Outbox Labs
              </strong>
              , where I went from a 7-month internship to full-time after
              shipping{" "}
              <strong className="font-semibold text-fg">ColdStats</strong> from
              an empty repo to paying customers.
            </p>

            <p
              className="reveal font-display font-normal leading-[1.45] mb-6 text-wrap-pretty"
              data-delay="0.2"
              style={{ fontSize: "clamp(20px, 2.2vw, 28px)" }}
            >
              <span className="text-subtle">My path was unusual — </span>
              an M.Sc. graduate who pivoted into a year of self-taught
              development and a Coding Ninjas full-stack programme. The
              transition stuck because shipping software is a much faster
              feedback loop than the lab work I came from.
            </p>

            <p
              className="reveal font-display font-normal leading-[1.45] text-wrap-pretty"
              data-delay="0.3"
              style={{ fontSize: "clamp(20px, 2.2vw, 28px)" }}
            >
              <span className="text-subtle">I work across the stack — </span>
              Next.js + Node.js + MongoDB by default, real-time and AI features
              when the product needs them, and a strong bias towards production
              quality over premature abstraction.
            </p>
          </div>

          {/* Status card */}
          <aside
            className="reveal gradient-border rounded-lg relative"
            data-delay="0.2"
            aria-label="Currently"
            style={{
              padding: "28px",
              background:
                "linear-gradient(180deg, rgba(22,22,30,0.8), rgba(15,15,20,0.6))",
              backdropFilter: "blur(8px)",
            }}
          >
            <div
              className="flex justify-between items-center font-mono text-[10px] text-subtle tracking-[0.15em] uppercase mb-6 pb-4"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <span>// status.json</span>
              <span className="flex items-center gap-1.5 text-[#4ade80]">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#4ade80]"
                  style={{
                    boxShadow: "0 0 6px #4ade80",
                    animation: "pulse 2s ease-in-out infinite",
                  }}
                />
                live
              </span>
            </div>

            {ABOUT_STATUS.map(({ key, val, accent }) => (
              <div key={key} className="flex flex-col gap-1 mb-[18px] font-mono">
                <span className="text-[10px] text-subtle tracking-[0.12em] uppercase">
                  {key}
                </span>
                <span
                  className="text-sm text-fg"
                  style={
                    accent
                      ? {
                          background: "var(--grad-text)",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          color: "transparent",
                        }
                      : undefined
                  }
                >
                  {val}
                </span>
              </div>
            ))}

            <div
              className="h-px my-[22px]"
              style={{ background: "var(--border)" }}
            />

            <div className="flex justify-between font-mono text-[10px] text-subtle tracking-[0.1em] uppercase">
              <span>last_sync</span>
              <span>April 2026</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
