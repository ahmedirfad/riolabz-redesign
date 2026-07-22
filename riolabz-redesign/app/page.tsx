import Hero from "@/components/sections/Hero";
import StatsStrip from "@/components/sections/StatsStrip";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import LogosStrip from "@/components/sections/LogosStrip";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTABand from "@/components/sections/CTABand";

export default function Home() {
  return (
    <main>
      <Hero />
      <StatsStrip />
      <ServicesGrid />
      <ProcessSteps />
      <LogosStrip />
      <PortfolioPreview />
      <FAQAccordion />
      <CTABand />
    </main>
  );
}
