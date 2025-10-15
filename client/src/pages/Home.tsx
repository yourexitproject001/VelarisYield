import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { MetricsSection } from "@/components/MetricsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { InteractiveDemoSection } from "@/components/InteractiveDemoSection";
import { TrustSection } from "@/components/TrustSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <MetricsSection />
      <HowItWorksSection />
      <InteractiveDemoSection />
      <TrustSection />
      <CTASection />
      <Footer />
    </div>
  );
}
