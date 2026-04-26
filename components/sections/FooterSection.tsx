import { SOCIAL_LINKS } from "@/lib/constants";

export function FooterSection() {
  return (
    <footer
      style={{ padding: "80px 0 48px", borderTop: "1px solid var(--border)" }}
      className="relative z-[2]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        {/* Big mark */}
        <div
          className="gradient-text font-display font-extrabold tracking-[-0.06em] leading-[0.85] text-center pb-6 mb-6"
          style={{
            fontSize: "clamp(80px, 18vw, 240px)",
            borderBottom: "1px solid var(--border)",
          }}
          aria-hidden="true"
        >
          vikas
        </div>

        {/* Footer grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 font-mono text-[11px] text-subtle tracking-[0.05em] mb-16">
          {[
            { label: "Set in", value: "Space Grotesk · JetBrains Mono" },
            { label: "Built with", value: "Next.js · R3F · GSAP" },
            { label: "Hosted on", value: "Vercel" },
            { label: "Available for", value: "Full-time · Freelance" },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="text-subtle tracking-[0.15em] uppercase text-[10px] mb-3">
                {label}
              </div>
              <div className="text-fg text-xs leading-[1.7]">{value}</div>
            </div>
          ))}
        </div>

        {/* Quick links row */}
        <div
          className="flex flex-wrap gap-x-6 gap-y-3 mb-10 font-mono text-[11px] text-muted"
          style={{ paddingTop: "24px", borderTop: "1px solid var(--border)" }}
        >
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="hover:text-fg transition-colors duration-200"
          >
            {SOCIAL_LINKS.email}
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-fg transition-colors duration-200"
          >
            GitHub ↗
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-fg transition-colors duration-200"
          >
            LinkedIn ↗
          </a>
          <a
            href={SOCIAL_LINKS.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-fg transition-colors duration-200"
          >
            LeetCode ↗
          </a>
          <a
            href={SOCIAL_LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-fg transition-colors duration-200"
          >
            Résumé ↗
          </a>
        </div>

        {/* Footer bottom */}
        <div className="flex justify-between items-center font-mono text-[10px] text-subtle tracking-[0.12em] uppercase">
          <span>© 2026 Vikas Singh Rawat</span>
          <span>Bangalore, India · IST</span>
        </div>
      </div>
    </footer>
  );
}
