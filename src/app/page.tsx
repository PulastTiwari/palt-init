import { Header } from "@/components/header";
import { HeroSection } from "@/components/landing/hero-section";
import { SocialProofBar } from "@/components/landing/social-proof-bar";
import { HowItWorksSection } from "@/components/landing/how-it-works";
import { FeaturesSection } from "@/components/landing/features-section";
import { DemoSection } from "@/components/landing/demo-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { ExportFormatsSection } from "@/components/landing/export-formats-section";
import { CTASection } from "@/components/landing/cta-section";
import { FooterSection } from "@/components/landing/footer-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header - Fixed Navigation */}
      <Header />

      {/* Hero Section - Primary Value Proposition */}
      <HeroSection />

      {/* Social Proof Bar - Build Trust */}
      <SocialProofBar />

      {/* Features Section - Bento Grid */}
      <FeaturesSection />

      {/* How It Works - 3 Step Process */}
      <HowItWorksSection />

      {/* Demo Section - Interactive Preview */}
      <DemoSection />

      {/* Testimonials - Social Proof */}
      <TestimonialsSection />

      {/* Export Formats - Integration Options */}
      <ExportFormatsSection />

      {/* Final CTA Section */}
      <CTASection />

      {/* Footer */}
      <FooterSection />
    </div>
  );
}
