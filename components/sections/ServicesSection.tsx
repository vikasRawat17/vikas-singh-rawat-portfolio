"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SERVICES } from "@/lib/constants";

function scrollTo(id: string, reduced: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 24;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

export function ServicesSection() {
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

      const cards = sectionRef.current?.querySelectorAll(".service-card");
      cards?.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            delay: i * 0.08,
            scrollTrigger: { trigger: card, start: "top 88%", once: true },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{ padding: "120px 0" }}
      className="relative z-[2]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16 mb-16 items-end">
          <div>
            <div className="reveal font-mono text-[11px] text-muted tracking-[0.12em] uppercase mb-6 inline-flex items-center gap-2.5">
              <span
                className="w-6 h-px"
                style={{
                  background: "linear-gradient(90deg, #FF7A3D, #E11D74)",
                }}
              />
              08 / Services
            </div>
            <h2
              className="reveal font-display font-bold leading-[1.0] tracking-[-0.03em]"
              style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
            >
              How I can{" "}
              <em className="gradient-text italic font-semibold">help.</em>
            </h2>
          </div>
          <p
            className="reveal text-muted text-[17px] leading-[1.55] max-w-[520px]"
            data-delay="0.15"
          >
            I&apos;m open to senior / mid full-stack roles, and selectively to
            freelance and contract work. If any of the below sounds like the
            engineer you need —{" "}
            <button
              onClick={() => scrollTo("contact", reduced)}
              className="text-fg underline underline-offset-4 decoration-[#E11D74] hover:opacity-80 transition-opacity"
            >
              let&apos;s talk
            </button>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className="service-card relative flex flex-col p-7 rounded-lg overflow-hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(22,22,30,0.7), rgba(15,15,20,0.5))",
                border: "1px solid var(--border)",
                minHeight: "340px",
              }}
            >
              {/* Number watermark */}
              <span
                aria-hidden="true"
                className="absolute -top-4 -right-2 font-display font-extrabold leading-none tracking-[-0.06em] pointer-events-none select-none"
                style={{
                  fontSize: "180px",
                  color: "rgba(255,255,255,0.025)",
                  letterSpacing: "-0.08em",
                }}
              >
                0{i + 1}
              </span>

              <div className="font-mono text-[10px] text-subtle tracking-[0.15em] uppercase mb-5">
                Service / 0{i + 1}
              </div>

              <h3
                className="font-display font-semibold leading-[1.15] tracking-[-0.02em] mb-3"
                style={{ fontSize: "22px" }}
              >
                {s.title}
              </h3>

              <p className="text-[14px] text-muted leading-[1.55] mb-5">
                {s.pitch}
              </p>

              <ul className="flex flex-col gap-2 mt-auto">
                {s.bullets.map((b, j) => (
                  <li
                    key={j}
                    className="text-[13px] text-muted leading-[1.5] flex gap-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-[11px] flex-shrink-0"
                      style={{ color: "#E11D74" }}
                    >
                      ●
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
