"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HERO_META, SOCIAL_LINKS } from "@/lib/constants";

const HeroBlob = dynamic(
  () => import("@/components/three/HeroBlob").then((m) => m.HeroBlob),
  { ssr: false, loading: () => <div className="absolute inset-0 opacity-0" /> }
);

function scrollTo(id: string, reduced: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 24;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

const FLOATING_BADGES = [
  { label: "TypeScript", angle: 20,  radius: 52, duration: 18, delay: 0,   color: "#5B3DF5" },
  { label: "Next.js",    angle: 95,  radius: 48, duration: 22, delay: 0.5, color: "#FFB088" },
  { label: "MongoDB",    angle: 175, radius: 50, duration: 20, delay: 1.0, color: "#4ade80" },
  { label: "Node.js",    angle: 250, radius: 48, duration: 24, delay: 1.5, color: "#FF6BAA" },
  { label: "AI",         angle: 320, radius: 54, duration: 19, delay: 2.0, color: "#E11D74" },
];

const SHIPPING_ROTATION = ["ColdStats", "PostMagnet", "ReachInbox"];

function SplitText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  // Split into words then chars; preserve spaces; mark for GSAP via data-char
  const tokens = useMemo(() => text.split(" "), [text]);
  return (
    <span className={className} style={style} aria-label={text}>
      {tokens.map((word, wi) => (
        <span
          key={wi}
          aria-hidden="true"
          className="inline-block whitespace-nowrap"
          style={{ marginRight: "0.25em" }}
        >
          {Array.from(word).map((ch, ci) => (
            <span
              key={ci}
              data-char
              className="inline-block"
              style={{ willChange: "transform, opacity" }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const blobContainerRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [shippingIdx, setShippingIdx] = useState(0);

  // Rotating "shipping" word
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => {
      setShippingIdx((i) => (i + 1) % SHIPPING_ROTATION.length);
    }, 2400);
    return () => clearInterval(t);
  }, [reduced]);

  // Mount reveals — char split for headline + standard for everything else
  useEffect(() => {
    if (reduced) return;

    const ctx = gsap.context(() => {
      const chars = heroRef.current?.querySelectorAll("[data-char]");
      if (chars?.length) {
        gsap.fromTo(
          Array.from(chars),
          { opacity: 0, y: 80, rotateX: -45 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.0,
            ease: "expo.out",
            stagger: 0.025,
            delay: 0.2,
          }
        );
      }

      const others = heroRef.current?.querySelectorAll("[data-reveal-hero]");
      if (others?.length) {
        gsap.fromTo(
          Array.from(others),
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: "expo.out",
            stagger: 0.08,
            delay: 0.6,
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, [reduced]);

  // Scroll-out parallax
  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(textColRef.current, {
        y: -80,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom 30%",
          scrub: true,
        },
      });

      gsap.to(blobContainerRef.current, {
        y: -60,
        scale: 0.9,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom 30%",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reduced]);

  // Magnetic CTA effect
  useEffect(() => {
    if (reduced) return;
    const buttons = heroRef.current?.querySelectorAll<HTMLElement>("[data-magnetic]");
    if (!buttons?.length) return;

    const cleanups: Array<() => void> = [];

    buttons.forEach((btn) => {
      const onMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * 0.18, y: y * 0.18, duration: 0.4, ease: "power3.out" });
      };
      const onLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
      };
      btn.addEventListener("mousemove", onMove);
      btn.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        btn.removeEventListener("mousemove", onMove);
        btn.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [reduced]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: "140px", paddingBottom: "80px" }}
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 w-full">
        <div className="grid items-center gap-8 lg:gap-16 grid-cols-1 lg:grid-cols-[1fr_0.75fr]">

          {/* Left — text */}
          <div ref={textColRef} className="relative z-10">
            {/* Eyebrow */}
            <div
              data-reveal-hero
              className="inline-flex items-center gap-3 px-3.5 py-2 font-mono text-[11px] text-muted rounded-pill mb-8"
              style={{
                border: "1px solid var(--border)",
                background: "rgba(15,15,20,0.5)",
                backdropFilter: "blur(8px)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#4ade80] flex-shrink-0"
                style={{
                  boxShadow: "0 0 8px #4ade80",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
              <style>{`@keyframes pulse{50%{opacity:0.5}}`}</style>
              <span> Mid full-stack roles · 2026</span>
            </div>

            {/* Name — char split */}
            <h1
              className="font-display font-bold leading-[0.88] tracking-[-0.045em] mb-6"
              style={{
                fontSize: "clamp(64px, 10vw, 148px)",
                perspective: "1000px",
              }}
            >
              <span className="block">
                <SplitText text="Vikas Singh" />
              </span>
              <span
                className="block gradient-text"
                style={{ fontStyle: "italic" }}
              >
                <SplitText text="Rawat." />
              </span>
            </h1>

            {/* Tagline w/ rotating word */}
            <p
              data-reveal-hero
              className="font-display font-normal text-muted mb-10 leading-[1.45]"
              style={{
                fontSize: "clamp(17px, 1.8vw, 21px)",
                maxWidth: "520px",
              }}
            >
              Full-stack engineer at <span className="text-fg">Outbox Labs</span>.
              I build SaaS products end-to-end — schema to shader.
              Currently shipping{" "}
              <span
                className="relative inline-block align-baseline"
                style={{ minWidth: "110px" }}
              >
                <span
                  key={shippingIdx}
                  className="gradient-text font-semibold inline-block"
                  style={{
                    animation: reduced
                      ? "none"
                      : "wordIn 0.5s cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  {SHIPPING_ROTATION[shippingIdx]}
                </span>
                <style>{`
                  @keyframes wordIn {
                    0% { opacity: 0; transform: translateY(8px); filter: blur(4px); }
                    100% { opacity: 1; transform: translateY(0); filter: blur(0); }
                  }
                `}</style>
              </span>
              .
            </p>

            {/* Meta */}
            <div
              data-reveal-hero
              className="flex gap-8 flex-wrap font-mono text-xs text-subtle mb-12"
            >
              {HERO_META.map(({ label, value }) => (
                <div key={label}>
                  <span className="block text-subtle mb-1.5 tracking-[0.1em] uppercase text-[10px]">
                    {label}
                  </span>
                  <span className="text-fg text-sm">{value}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div data-reveal-hero className="flex items-center gap-3 flex-wrap">
              <button
                data-magnetic
                onClick={() => scrollTo("work", reduced)}
                className="inline-flex items-center gap-3 px-5 py-3.5 font-mono text-[13px] text-white rounded-pill transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  background: "var(--grad)",
                  boxShadow:
                    "0 8px 32px rgba(225,29,116,0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
                }}
              >
                See selected work
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
              <button
                data-magnetic
                onClick={() => scrollTo("contact", reduced)}
                className="inline-flex items-center gap-3 px-5 py-3.5 font-mono text-[13px] text-fg rounded-pill transition-colors duration-300 hover:bg-white/5"
                style={{ border: "1px solid var(--border-strong)" }}
              >
                Get in touch
              </button>
              <a
                href={SOCIAL_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 font-mono text-[12px] text-muted rounded-pill transition-colors duration-300 hover:text-fg"
              >
                Résumé ↗
              </a>
            </div>
          </div>

          {/* Right — 3D blob + orbital badges */}
          <div
            className="relative hidden lg:block"
            style={{ aspectRatio: "1 / 1" }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-[-15%] pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(225,29,116,0.22) 0%, rgba(91,61,245,0.12) 45%, transparent 70%)",
              }}
            />

            <div
              ref={blobContainerRef}
              className="absolute inset-0"
              style={{
                filter: "drop-shadow(0 0 80px rgba(225,29,116,0.45))",
              }}
            >
              <HeroBlob containerRef={blobContainerRef} />
            </div>

            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              {(["tl", "tr", "bl", "br"] as const).map((pos) => (
                <span
                  key={pos}
                  className="absolute w-6 h-6"
                  style={{
                    border: "1px solid rgba(255,255,255,0.12)",
                    ...(pos === "tl" && { top: 0, left: 0, borderRight: "none", borderBottom: "none" }),
                    ...(pos === "tr" && { top: 0, right: 0, borderLeft: "none", borderBottom: "none" }),
                    ...(pos === "bl" && { bottom: 0, left: 0, borderRight: "none", borderTop: "none" }),
                    ...(pos === "br" && { bottom: 0, right: 0, borderLeft: "none", borderTop: "none" }),
                  }}
                />
              ))}
            </div>

            {/* Orbital floating badges */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                animation: reduced ? "none" : "orbitWrap 36s linear infinite",
                transformOrigin: "50% 50%",
              }}
            >
              {FLOATING_BADGES.map((b, i) => {
                const rad = (b.angle * Math.PI) / 180;
                const cx = 50 + b.radius * Math.cos(rad);
                const cy = 50 + b.radius * Math.sin(rad);
                return (
                  <span
                    key={i}
                    className="absolute"
                    style={{
                      top: `${cy}%`,
                      left: `${cx}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    {/* Counter-spin cancels the orbit rotation so the label stays upright */}
                    <span
                      className="block"
                      style={{
                        animation: reduced
                          ? "none"
                          : "orbitCounter 36s linear infinite",
                      }}
                    >
                      <span
                        className="block font-mono text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-pill whitespace-nowrap"
                        style={{
                          background: "rgba(8,8,12,0.7)",
                          border: `1px solid ${b.color}40`,
                          color: b.color,
                          backdropFilter: "blur(6px)",
                          boxShadow: `0 4px 16px ${b.color}25`,
                          animation: reduced
                            ? "none"
                            : `floatBadge ${b.duration}s ease-in-out ${b.delay}s infinite`,
                        }}
                      >
                        {b.label}
                      </span>
                    </span>
                  </span>
                );
              })}
              <style>{`
                @keyframes orbitWrap {
                  from { transform: rotate(0deg); }
                  to   { transform: rotate(360deg); }
                }
                @keyframes orbitCounter {
                  from { transform: rotate(0deg); }
                  to   { transform: rotate(-360deg); }
                }
                @keyframes floatBadge {
                  0%, 100% { transform: translateY(0); }
                  50%      { transform: translateY(-8px); }
                }
              `}</style>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 font-mono text-[11px] text-subtle tracking-[0.12em] uppercase"
      >
        <span>Scroll</span>
        <span
          className="w-px h-9"
          style={{
            background: "linear-gradient(to bottom, transparent, #E11D74)",
            animation: "scrollPulse 2s ease-in-out infinite",
          }}
        />
        <style>{`
          @keyframes scrollPulse {
            0%, 100% { opacity: 0.3; transform: translateY(0); }
            50% { opacity: 1; transform: translateY(6px); }
          }
        `}</style>
      </div>
    </section>
  );
}
