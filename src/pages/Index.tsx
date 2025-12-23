import { DotNavigation } from "@/components/DotNavigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorksSection } from "@/components/sections/WorksSection";
import { PricingSection } from "@/components/sections/PricingSection";

const sections = [
  { id: "hero", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "trabalhos", label: "Trabalhos" },
  { id: "valores", label: "Valores" },
];

const Index = () => {
  return (
    <div className="relative bg-background text-foreground">
      <DotNavigation sections={sections} />
      <HeroSection />
      <AboutSection />
      <WorksSection />
      <PricingSection />
    </div>
  );
};

export default Index;
