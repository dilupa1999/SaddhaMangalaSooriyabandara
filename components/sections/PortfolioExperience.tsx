"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { StatsBand } from "@/components/sections/StatsBand";
import { Timeline } from "@/components/sections/Timeline";
import { WorksGrid } from "@/components/sections/WorksGrid";
import { Spotlight } from "@/components/sections/Spotlight";
import { ProgramsAndFilms } from "@/components/sections/ProgramsAndFilms";
import { Songs } from "@/components/sections/Songs";
import { Awards } from "@/components/sections/Awards";
import { Ventures } from "@/components/sections/Ventures";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";
import { SectionIndicator } from "@/components/ui/SectionIndicator";

const ShowreelModal = dynamic(
  () => import("@/components/ui/ShowreelModal").then((m) => m.ShowreelModal),
  { ssr: false }
);

const Cursor = dynamic(
  () => import("@/components/animations/Cursor").then((m) => m.Cursor),
  { ssr: false }
);

/**
 * Top-level client portfolio orchestrating all 12 editorial sections,
 * showreel modal, custom cursor, and section indicator.
 */
export function PortfolioExperience() {
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <>
      <Cursor />
      <Navbar />
      <SectionIndicator />

      <main className="relative flex-1 bg-[#050B14]">
        <Hero onWatchShowreel={() => setShowreelOpen(true)} />
        <About />
        <StatsBand />
        <Timeline />
        <WorksGrid />
        <Spotlight />
        <ProgramsAndFilms />
        <Songs />
        <Awards />
        <Ventures />
        <QuoteSection />
        <ContactForm />
      </main>

      <Footer />

      <ShowreelModal
        open={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />
    </>
  );
}
