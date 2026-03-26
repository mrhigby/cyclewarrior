import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import ArticlesPreviewSection from "@/components/sections/ArticlesPreviewSection";
import PricingPreviewSection from "@/components/sections/PricingPreviewSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CtaSection from "@/components/sections/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ArticlesPreviewSection />
      <TestimonialsSection />
      <PricingPreviewSection />
      <CtaSection />
    </>
  );
}
