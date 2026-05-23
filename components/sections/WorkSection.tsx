"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PROJECTS } from "@/lib/constants";

const THUMB_GRADIENTS: Record<string, string> = {
  "thumb-1": "linear-gradient(135deg, #1a0d2e 0%, #4a1c5e 50%, #ff7a3d 100%)",
  "thumb-2": "linear-gradient(135deg, #0a1929 0%, #1a3a5c 50%, #5b3df5 100%)",
  "thumb-3": "linear-gradient(135deg, #2a0d1f 0%, #6e1a3e 50%, #e11d74 100%)",
  "thumb-4": "linear-gradient(135deg, #0d2a1f 0%, #1a5e3e 50%, #3df5b3 100%)",
  "thumb-5": "linear-gradient(135deg, #2a1a0d 0%, #5e3e1a 50%, #ffb088 100%)",
  "thumb-6": "linear-gradient(135deg, #14102e 0%, #2a1a5e 50%, #8b7bff 100%)",
};

export function WorkSection() {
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

      // Project cards alternate slide-in
      const cards = sectionRef.current?.querySelectorAll(".project-card");
      cards?.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50, scale: 0.96 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1.0,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          }
        );

        // Parallax on thumb
        const thumb = card.querySelector(".project-thumb");
        if (thumb) {
          gsap.fromTo(
            thumb,
            { y: 30 },
            {
              y: -30,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="work"
      ref={sectionRef}
      style={{ padding: "120px 0 140px" }}
      className="relative z-[2]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="flex justify-between items-end mb-16 flex-wrap gap-6">
          <div>
            <div className="reveal font-mono text-[11px] text-muted tracking-[0.12em] uppercase mb-6 inline-flex items-center gap-2.5">
              <span
                className="w-6 h-px"
                style={{
                  background: "linear-gradient(90deg, #FF7A3D, #E11D74)",
                }}
              />
              04 / Selected work
            </div>
            <h2
              className="reveal font-display font-bold leading-[1.0] tracking-[-0.03em]"
              style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
            >
              Production projects,{" "}
              <em className="gradient-text italic font-semibold">
                live and paid for.
              </em>
            </h2>
          </div>
          <div
            className="reveal font-mono text-xs text-subtle tracking-[0.1em]"
            data-delay="0.2"
          >
            <strong className="text-fg font-medium">{PROJECTS.length.toString().padStart(2, "0")}</strong>{" "}
            projects · Outbox Labs · 2024 — present
          </div>
        </div>

        {/* Project cards */}
        <div className="flex flex-col gap-10">
          {PROJECTS.map((project) => (
            <article
              key={project.num}
              className="project-card flex flex-col rounded-lg relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(22,22,30,0.6), rgba(15,15,20,0.4))",
                border: "1px solid var(--border)",
              }}
            >
              {/* Thumb — browser-chrome frame around screenshot, full width */}
              <div
                className="project-thumb relative w-full overflow-hidden flex flex-col"
                style={{
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {/* Browser top bar */}
                <div
                  className="flex items-center gap-1.5 px-4 py-2.5 flex-shrink-0 z-[2]"
                  style={{
                    background: "rgba(8,8,12,0.95)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: "#ff5f57" }}
                  />
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: "#febc2e" }}
                  />
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: "#28c840" }}
                  />
                  <div
                    className="ml-3 flex items-center gap-2 px-3 py-0.5 rounded-md font-mono text-[11px] text-muted flex-1 max-w-[360px]"
                    style={{
                      background: "rgba(15,15,20,0.7)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <span aria-hidden="true" style={{ color: "#4ade80" }}>●</span>
                    <span className="truncate">
                      {project.url?.replace(/^https?:\/\//, "") ??
                        project.landing?.replace(/^https?:\/\//, "") ??
                        `${project.title.toLowerCase()}.app`}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-subtle tracking-[0.1em] uppercase ml-auto hidden md:inline">
                    {project.thumbTag}
                  </span>
                </div>

                {/* Image */}
                <div
                  className="relative w-full"
                  style={{
                    aspectRatio: "16 / 9",
                    background: THUMB_GRADIENTS[project.thumbClass],
                  }}
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(min-width: 1024px) 1100px, 100vw"
                      className="object-cover object-top"
                    />
                  ) : null}
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col p-7 md:p-9">
                <div className="flex items-center justify-between gap-3 mb-3 font-mono text-xs text-subtle tracking-[0.1em]">
                  <span>{project.num}</span>
                  <span className="md:hidden">{project.thumbTag}</span>
                  <span>{project.year}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-8 items-start">
                  <div>
                    <h3
                      className="font-display font-semibold leading-[1.05] tracking-[-0.02em] mb-3 work-title"
                      style={{ fontSize: "clamp(28px, 3.4vw, 44px)" }}
                    >
                      {project.title}
                    </h3>

                    <div
                      className="inline-flex items-center gap-2 px-3 py-1.5 mb-5 font-mono text-[10px] tracking-[0.1em] uppercase rounded-pill"
                      style={{
                        border: "1px solid var(--border-strong)",
                        background: "rgba(8,8,12,0.5)",
                        color: "#FF6BAA",
                      }}
                    >
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {project.role}
                    </div>

                    <p className="text-[15px] text-muted leading-[1.6] mb-6">
                      {project.pitch}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] px-2.5 py-1 text-muted rounded-pill"
                          style={{
                            border: "1px solid var(--border)",
                            background: "rgba(255,255,255,0.02)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 font-mono text-[12px] text-white rounded-pill transition-transform duration-300 hover:-translate-y-0.5"
                          style={{
                            background: "var(--grad)",
                            boxShadow: "0 6px 24px rgba(225,29,116,0.3)",
                          }}
                        >
                          Live app ↗
                        </a>
                      )}
                      {project.landing && (
                        <a
                          href={project.landing}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 font-mono text-[12px] text-fg rounded-pill transition-colors duration-300 hover:bg-white/5"
                          style={{ border: "1px solid var(--border-strong)" }}
                        >
                          Landing ↗
                        </a>
                      )}
                    </div>
                  </div>

                  <ul className="flex flex-col gap-3 md:pl-6 md:border-l md:border-[var(--border)]">
                    <li className="font-mono text-[10px] text-subtle tracking-[0.15em] uppercase mb-1">
                      What I shipped
                    </li>
                    {project.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="text-[14px] text-muted leading-[1.55] flex gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="font-mono text-[11px] pt-0.5 flex-shrink-0"
                          style={{ color: "#E11D74" }}
                        >
                          →
                        </span>
                        <span>{h}</span>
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
