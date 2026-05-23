"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import { SOCIAL_LINKS } from "@/lib/constants";

const schema = z.object({
  name: z.string().min(2, "Need at least a first name."),
  email: z.string().email("That email looks off."),
  message: z.string().min(10, "Give me at least a sentence."),
});
type FormData = z.infer<typeof schema>;

const CONTACT_LINKS = [
  { key: "Email", val: SOCIAL_LINKS.email, href: `mailto:${SOCIAL_LINKS.email}` },
  { key: "GitHub", val: SOCIAL_LINKS.githubLabel, href: SOCIAL_LINKS.github },
  { key: "LinkedIn", val: SOCIAL_LINKS.linkedinLabel, href: SOCIAL_LINKS.linkedin },
  { key: "LeetCode", val: SOCIAL_LINKS.leetcodeLabel, href: SOCIAL_LINKS.leetcode },
  { key: "Résumé", val: "resume.pdf", href: SOCIAL_LINKS.resume },
];

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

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
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  // Move focus to the confirmation so screen-reader / keyboard users are notified
  useEffect(() => {
    if (success) successRef.current?.focus();
  }, [success]);

  const onSubmit = async (data: FormData) => {
    setSubmitError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) setSuccess(true);
      else setSubmitError(true);
    } catch {
      setSubmitError(true);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{ padding: "120px 0" }}
      className="relative z-[2]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left — direct links */}
          <div className="contact-direct">
            <div className="reveal font-mono text-[11px] text-muted tracking-[0.12em] uppercase mb-6 inline-flex items-center gap-2.5">
              <span
                className="w-6 h-px"
                style={{ background: "linear-gradient(90deg, #FF7A3D, #E11D74)" }}
              />
              09 / Contact
            </div>

            <h2
              className="reveal font-display font-bold leading-[1.05] tracking-[-0.03em] mb-5"
              style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
            >
              Let&apos;s{" "}
              <em className="gradient-text italic font-semibold">work</em>{" "}
              together.
            </h2>

            <p
              className="reveal text-muted text-[17px] mb-8 max-w-[440px] leading-[1.55]"
              data-delay="0.1"
            >
              I&apos;m open to senior / mid full-stack roles, and selectively
              available for contract or freelance work. The fastest way to
              reach me is email — I read every message.
            </p>

            <div
              className="reveal flex flex-col"
              data-delay="0.2"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {CONTACT_LINKS.map(({ key, val, href }) => (
                <a
                  key={key}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex justify-between items-center py-[18px] font-mono text-[13px] text-muted transition-all duration-300 hover:pl-3 hover:text-fg"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <span className="text-[10px] text-subtle tracking-[0.1em] uppercase">
                    {key}
                  </span>
                  <span className="truncate ml-4">
                    {val}{" "}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div
            className="reveal gradient-border rounded-lg relative"
            data-delay="0.2"
            style={{
              padding: "36px",
              background:
                "linear-gradient(180deg, rgba(22,22,30,0.6), rgba(15,15,20,0.4))",
            }}
          >
            {success ? (
              <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="text-center py-8 outline-none"
              >
                <div
                  className="w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center"
                  style={{
                    background: "var(--grad)",
                    boxShadow: "0 0 40px rgba(225,29,116,0.5)",
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-[28px] font-bold mb-2">
                  Message received.
                </h3>
                <p className="text-muted text-[15px]">
                  I&apos;ll get back to you within 48 hours — usually less.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Field label="Name" error={errors.name?.message}>
                  <input
                    {...register("name")}
                    id="f-name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={errors.name ? "true" : undefined}
                    placeholder="Your name"
                    className={cn("field-input", errors.name && "!border-[#ff5e7a]")}
                  />
                </Field>

                <Field label="Email" error={errors.email?.message}>
                  <input
                    {...register("email")}
                    id="f-email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    aria-invalid={errors.email ? "true" : undefined}
                    placeholder="you@company.com"
                    className={cn("field-input", errors.email && "!border-[#ff5e7a]")}
                  />
                </Field>

                <Field label="What's on your mind" error={errors.message?.message}>
                  <textarea
                    {...register("message")}
                    id="f-message"
                    aria-invalid={errors.message ? "true" : undefined}
                    placeholder="A role you're hiring for, a product you're building, a problem you can't shake…"
                    className={cn("field-input resize-y min-h-[120px]", errors.message && "!border-[#ff5e7a]")}
                  />
                </Field>

                {submitError && (
                  <div
                    role="alert"
                    className="mb-4 px-4 py-3 rounded-xl font-mono text-[12px] leading-[1.5]"
                    style={{
                      color: "#ff5e7a",
                      background: "rgba(255,94,122,0.08)",
                      border: "1px solid rgba(255,94,122,0.3)",
                    }}
                  >
                    Something went wrong sending that. Email me directly at{" "}
                    <a
                      href={`mailto:${SOCIAL_LINKS.email}`}
                      className="underline underline-offset-2 hover:text-fg"
                    >
                      {SOCIAL_LINKS.email}
                    </a>{" "}
                    and I&apos;ll get back to you.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 font-mono text-[13px] text-white rounded-xl tracking-[0.05em] transition-all duration-300 hover:-translate-y-px disabled:opacity-60 disabled:cursor-wait"
                  style={{
                    background: "var(--grad)",
                    boxShadow:
                      "0 8px 32px rgba(225,29,116,0.35), inset 0 1px 0 rgba(255,255,255,0.2)",
                  }}
                >
                  {isSubmitting ? "Sending…" : "Send message"}
                  {!isSubmitting && (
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
                  )}
                </button>

                <style>{`
                  .field-input {
                    width: 100%;
                    padding: 14px 16px;
                    font-family: var(--font-inter), system-ui, sans-serif;
                    font-size: 15px;
                    color: #F5F5F7;
                    background: rgba(8,8,12,0.6);
                    border: 1px solid var(--border);
                    border-radius: 12px;
                    outline: none;
                    transition: border-color 0.25s ease, box-shadow 0.25s ease;
                  }
                  .field-input::placeholder { color: #60606A; }
                  .field-input:focus {
                    border-color: #E11D74;
                    box-shadow: 0 0 0 3px rgba(225,29,116,0.15);
                  }
                `}</style>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-[22px]">
      <label className="block font-mono text-[10px] text-subtle tracking-[0.15em] uppercase mb-2.5">
        {label} <span style={{ color: "#E11D74" }}>*</span>
      </label>
      {children}
      {error && (
        <span
          role="alert"
          className="block font-mono text-[11px] mt-1.5"
          style={{ color: "#ff5e7a" }}
        >
          {error}
        </span>
      )}
    </div>
  );
}
