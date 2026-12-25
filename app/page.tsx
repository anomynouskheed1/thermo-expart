
import type { Metadata } from "next";

import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import WhyThermoSection from "@/components/WhyThermoSection";
import ProjectsSection from "@/components/ProjectsSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Construction Company in Nairobi, Kenya",
  description:
    "Explore Thermo Expert Construction Company Ltd for building construction, residential and commercial projects, renovations and general construction services in Nairobi, Kenya.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <StatsSection />
      <ServicesSection />
      <WhyThermoSection />
      <ProjectsSection />
      <ProcessSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </main>
  );
}
