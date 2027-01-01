import imgRectangle2 from "../imports/Group10/8dd3ea5566bfb5f2bc03f93451da00266afbd94b.png";

import { Nav } from "./components/Nav";
import { HeroSection } from "./components/HeroSection";
import { ContentsSection } from "./components/ContentsSection";
import { AboutSection } from "./components/AboutSection";
import { CategoryCover } from "./components/CategoryCover";
import { LogoGallery } from "./components/LogoGallery";
import { ProjectSection } from "./components/ProjectSection";
import { NexstayShowcase } from "./components/NexstayShowcase";
import { PottedPalsSection } from "./components/PottedPalsSection";
import { ForesterCoffeeSection } from "./components/ForesterCoffeeSection";
import {
  UXCategoryCover,
  NexstayBookingSection,
  NexDriveSection,
} from "./components/UXSection";
import { ContactSection } from "./components/ContactSection";

// ─── Global animation ─────────────────────────────────────────────────────
const globalStyle = `
  @keyframes ticker {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  html { scroll-behavior: smooth; }
`;

// ─── Projects data — add new projects here ────────────────────────────────
// To add a new project: duplicate one of the <ProjectSection> blocks below,
// import your new images at the top, and update the props.

export default function App() {
  return (
    <>
      <style>{globalStyle}</style>

      <div className="w-full" style={{ backgroundColor: "#fcf5eb" }}>
        {/* Navigation */}
        <Nav />

        {/* ── 1. Hero / Cover ── */}
        <HeroSection />

        {/* ── 2. Table of Contents ── */}
        <ContentsSection />

        {/* ── 3. About Me ── */}
        <AboutSection />

        {/* ── 4. Logofolio category cover ── */}
        <CategoryCover
          id="logofolio"
          title="LOGOFOLIO"
          backgroundColor="#f282b0"
          starColor="#f5cd99"
        />

        {/* ── 5. Logo gallery ── */}
        <LogoGallery />

        {/* ── 6. Visual Identity category cover ── */}
        <CategoryCover
          id="visual-identity"
          title="Visual Identity"
          backgroundColor="#f5cd99"
          starColor="#f282b0"
        />

        {/* ── 7. NEXSTAY — Brand Identity case study ── */}
        <ProjectSection
          title="NEXSTAY — Brand Identity"
          description="NEXSTAY is a digital rental platform and Property Management SaaS designed for Lemaamer Property Management. The identity bridges professional real estate expertise with modern tech agility through a minimalist, premium aesthetic. Focused on scalability and trust, the project involved creating a cohesive visual system that functions seamlessly across both luxury consumer interfaces and professional management dashboards."
          imageSrc={imgRectangle2}
          imageAlt="NEXSTAY brand identity mockup"
          swatches={[
            { color: "#967458", label: "Warm Brown" },
            { color: "#818D98", label: "Steel Blue" },
            { color: "#002a5c", label: "Deep Navy" },
          ]}
          brandName={
            <p
              className="tracking-[6.4px]"
              style={{ fontFamily: "'Kodchasan', sans-serif", fontSize: "clamp(28px, 3.5vw, 52px)" }}
            >
              <span style={{ color: "#002a5c", fontWeight: 700 }}>NEX</span>
              <span style={{ color: "#818d98", fontWeight: 700 }}>STAY</span>
            </p>
          }
        />

        {/* ── 8. NEXSTAY logo showcase (split screens) ── */}
        <NexstayShowcase />

        {/* ── 9. Potted Pals case study ── */}
        <PottedPalsSection />

        {/* ── 10. Forester Coffee case study ── */}
        <ForesterCoffeeSection />

        {/* ── 11. UI / UX category cover ── */}
        <UXCategoryCover />

        {/* ── 12. NEXSTAY booking and confirmation UI/UX case study ── */}
        <NexstayBookingSection />

        {/* ── 13. NexDrive Plaza UI/UX case study ── */}
        <NexDriveSection />

        {/* ── 14. Contact / Footer ── */}
        <ContactSection />
      </div>
    </>
  );
}
