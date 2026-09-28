import { Hero } from "@/components/home/Hero";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { TechnologySection } from "@/components/home/TechnologySection";
import { EngineeringSection } from "@/components/home/EngineeringSection";
import { VisionSection } from "@/components/home/VisionSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <CompanyIntro />
      <ProductShowcase />
      <TechnologySection />
      <EngineeringSection />
      <VisionSection />
      <FinalCTA />
    </main>
  );
}