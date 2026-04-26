import { Nav } from "@/components/layout/Nav";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ScrollRail } from "@/components/layout/ScrollRail";
import { ActiveSectionTracker } from "@/components/layout/ActiveSectionTracker";
import { EasterEgg } from "@/components/layout/EasterEgg";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { SpotlightSection } from "@/components/sections/SpotlightSection";
import { ExperimentalSection } from "@/components/sections/ExperimentalSection";
import { StackSection } from "@/components/sections/StackSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <>
      {/* Ambient background layers */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 0%, rgba(91,61,245,0.18), transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 30%, rgba(225,29,116,0.10), transparent 60%),
            radial-gradient(ellipse 70% 50% at 50% 100%, rgba(255,122,61,0.08), transparent 60%)
          `,
        }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, #000 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, #000 30%, transparent 80%)",
        }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none mix-blend-overlay opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>")`,
        }}
      />

      {/* Layout chrome */}
      <ScrollProgress />
      <Nav />
      <ScrollRail />
      <ActiveSectionTracker />
      <EasterEgg />

      {/* Main content */}
      <main id="main-content" className="relative z-[2]">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <WorkSection />
        <SpotlightSection />
        <ExperimentalSection />
        <StackSection />
        <ServicesSection />
        <ContactSection />
      </main>

      <FooterSection />
    </>
  );
}
