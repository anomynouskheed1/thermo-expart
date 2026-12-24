
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import WhyThermoSection from "@/components/WhyThermoSection";
import ProjectsSection from "@/components/ProjectsSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FinalCtaSection from "@/components/FinalCtaSection";

export default function Home() {
  return (
    <main>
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
