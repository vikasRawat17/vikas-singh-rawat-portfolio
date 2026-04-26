"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SPOTLIGHT } from "@/lib/constants";

export function SpotlightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroShotRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Standard reveals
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

      // Hero shot — scale-in + slight tilt straighten
      gsap.fromTo(
        heroShotRef.current,
        { opacity: 0, y: 80, scale: 0.92, rotate: -1.5 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: {
            trigger: heroShotRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      // Hero shot — subtle parallax through scroll
      gsap.to(heroShotRef.current, {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: heroShotRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Gallery items stagger
      const galleryItems = sectionRef.current?.querySelectorAll(".spotlight-shot");
      galleryItems?.forEach((shot, i) => {
        gsap.fromTo(
          shot,
          { opacity: 0, y: 60, rotate: i % 2 === 0 ? -1 : 1 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 1.0,
            ease: "expo.out",
            delay: i * 0.08,
            scrollTrigger: { trigger: shot, start: "top 88%", once: true },
          }
        );
      });

      // Features stagger
      const features = sectionRef.current?.querySelectorAll(".spotlight-feature");
      features?.forEach((f, i) => {
        gsap.fromTo(
          f,
          { opacity: 0, x: i % 2 === 0 ? -20 : 20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "expo.out",
            delay: i * 0.06,
            scrollTrigger: { trigger: f, start: "top 90%", once: true },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="spotlight"
      ref={sectionRef}
      style={{ padding: "140px 0 160px" }}
      className="relative z-[2] overflow-hidden"
    >
      {/* Ambient glow behind spotlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none -z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(91,61,245,0.12), transparent 70%)",
        }}
      />

      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        {/* Header row */}
        <div className="flex justify-between items-end flex-wrap gap-6 mb-12">
          <div>
            <div className="reveal font-mono text-[11px] text-muted tracking-[0.12em] uppercase mb-6 inline-flex items-center gap-2.5">
              <span
                className="w-6 h-px"
                style={{
                  background: "linear-gradient(90deg, #FF7A3D, #E11D74)",
                }}
              />
              05 / Spotlight
            </div>

            <div
              className="reveal inline-flex items-center gap-2 px-3 py-1.5 mb-6 font-mono text-[10px] tracking-[0.15em] uppercase rounded-pill"
              style={{
                background:
                  "linear-gradient(120deg, rgba(255,122,61,0.15), rgba(225,29,116,0.15) 50%, rgba(91,61,245,0.15))",
                border: "1px solid rgba(225,29,116,0.35)",
                color: "#FFB088",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: "#E11D74",
                  boxShadow: "0 0 8px #E11D74",
                }}
              />
              Solo · End-to-end · My own product
            </div>

            <h2
              className="reveal font-display font-bold leading-[0.95] tracking-[-0.04em] mb-5"
              style={{ fontSize: "clamp(56px, 9vw, 128px)" }}
              data-delay="0.1"
            >
              <em className="gradient-text italic font-bold">{SPOTLIGHT.title}</em>
            </h2>

            <p
              className="reveal font-display font-normal leading-[1.35] text-fg max-w-[720px] mb-8"
              data-delay="0.2"
              style={{ fontSize: "clamp(20px, 2.4vw, 28px)" }}
            >
              {SPOTLIGHT.tagline}
            </p>

            <p
              className="reveal text-muted text-[16px] leading-[1.6] max-w-[720px] mb-10"
              data-delay="0.3"
            >
              {SPOTLIGHT.pitch}
            </p>

            {/* CTAs */}
            <div className="reveal flex flex-wrap gap-3 mb-2" data-delay="0.4">
              <a
                href={SPOTLIGHT.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-5 py-3.5 font-mono text-[13px] text-white rounded-pill transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  background: "var(--grad)",
                  boxShadow:
                    "0 8px 32px rgba(225,29,116,0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
                }}
              >
                Open the app
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
              <a
                href={SPOTLIGHT.landing}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 font-mono text-[13px] text-fg rounded-pill transition-colors duration-300 hover:bg-white/5"
                style={{ border: "1px solid var(--border-strong)" }}
              >
                postmagnet.co ↗
              </a>
            </div>
          </div>
        </div>

        {/* Hero shot — big browser frame */}
        <div
          ref={heroShotRef}
          className="relative rounded-lg overflow-hidden mb-8"
          style={{
            border: "1px solid var(--border-strong)",
            boxShadow:
              "0 40px 120px rgba(91,61,245,0.25), 0 20px 60px rgba(225,29,116,0.18), 0 0 1px rgba(255,255,255,0.1)",
            background: "rgba(8,8,12,0.6)",
          }}
        >
          {/* Browser chrome */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{
              background: "rgba(15,15,20,0.95)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <span
              aria-hidden="true"
              className="w-3 h-3 rounded-full"
              style={{ background: "#ff5f57" }}
            />
            <span
              aria-hidden="true"
              className="w-3 h-3 rounded-full"
              style={{ background: "#febc2e" }}
            />
            <span
              aria-hidden="true"
              className="w-3 h-3 rounded-full"
              style={{ background: "#28c840" }}
            />
            <div
              className="ml-4 flex items-center gap-2 px-3 py-1 rounded-md font-mono text-[11px] text-muted flex-1 max-w-[420px]"
              style={{
                background: "rgba(8,8,12,0.6)",
                border: "1px solid var(--border)",
              }}
            >
              <span style={{ color: "#4ade80" }}>●</span>
              app.postmagnet.ai/dashboard
            </div>
            <span className="font-mono text-[10px] text-subtle tracking-[0.1em] uppercase ml-auto hidden md:inline">
              {SPOTLIGHT.hero.caption}
            </span>
          </div>

          <div className="relative" style={{ aspectRatio: "16 / 9.6" }}>
            <Image
              src={SPOTLIGHT.hero.src}
              alt={`${SPOTLIGHT.title} — ${SPOTLIGHT.hero.caption}`}
              fill
              sizes="(min-width: 1024px) 1100px, 100vw"
              priority
              className="object-cover object-top"
            />
          </div>
        </div>

        <p className="reveal font-mono text-[11px] text-subtle tracking-[0.12em] uppercase text-center mb-20">
          <span style={{ color: "#FFB088" }}>● {SPOTLIGHT.hero.caption}</span>
          {"  ·  "}
          {SPOTLIGHT.hero.hint}
        </p>

        {/* Gallery — supporting shots */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
          {SPOTLIGHT.gallery.map((shot, i) => (
            <figure
              key={shot.src}
              className="spotlight-shot relative rounded-md overflow-hidden flex flex-col"
              style={{
                border: "1px solid var(--border)",
                background: "rgba(15,15,20,0.6)",
              }}
            >
              <div
                className="flex items-center gap-1.5 px-3 py-2 flex-shrink-0"
                style={{
                  background: "rgba(8,8,12,0.7)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "#ff5f57" }}
                />
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "#febc2e" }}
                />
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "#28c840" }}
                />
                <span className="ml-2 font-mono text-[10px] text-subtle tracking-[0.1em] uppercase">
                  0{i + 1} · {shot.caption}
                </span>
              </div>
              <div className="relative" style={{ aspectRatio: "16 / 11" }}>
                <Image
                  src={shot.src}
                  alt={`${SPOTLIGHT.title} — ${shot.caption}`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption
                className="px-4 py-3 font-mono text-[11px] text-muted leading-[1.5]"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                {shot.hint}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Features deep dive */}
        <div className="reveal mb-12">
          <div className="font-mono text-[11px] text-subtle tracking-[0.15em] uppercase mb-3">
            What I built
          </div>
          <h3
            className="font-display font-semibold leading-[1.0] tracking-[-0.03em] mb-2"
            style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}
          >
            From schema to{" "}
            <em className="gradient-text italic font-semibold">shipping screen.</em>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {SPOTLIGHT.features.map((f, i) => (
            <article
              key={f.title}
              className="spotlight-feature relative p-6 rounded-md"
              style={{
                background:
                  "linear-gradient(180deg, rgba(22,22,30,0.7), rgba(15,15,20,0.5))",
                border: "1px solid var(--border)",
              }}
            >
              <div className="flex items-baseline gap-3 mb-3">
                <span
                  className="font-mono text-[11px]"
                  style={{ color: "#E11D74" }}
                >
                  /0{i + 1}
                </span>
                <h4
                  className="font-display font-semibold leading-[1.2] tracking-[-0.02em]"
                  style={{ fontSize: "20px" }}
                >
                  {f.title}
                </h4>
              </div>
              <p className="text-[14px] text-muted leading-[1.6]">{f.body}</p>
            </article>
          ))}
        </div>

        {/* Detail bullets */}
        <div className="reveal mb-12 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10">
          <div className="font-mono text-[10px] text-subtle tracking-[0.15em] uppercase">
            Ownership
          </div>
          <ul className="flex flex-col gap-3">
            {SPOTLIGHT.details.map((d, i) => (
              <li
                key={i}
                className="text-[15px] text-muted leading-[1.6] flex gap-3"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-[12px] flex-shrink-0 pt-0.5"
                  style={{ color: "#E11D74" }}
                >
                  →
                </span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack */}
        <div className="reveal grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10">
          <div className="font-mono text-[10px] text-subtle tracking-[0.15em] uppercase">
            Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {SPOTLIGHT.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] px-3 py-1.5 text-muted rounded-pill"
                style={{
                  border: "1px solid var(--border-strong)",
                  background: "rgba(15,15,20,0.6)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
