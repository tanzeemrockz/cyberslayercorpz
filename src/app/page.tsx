import { Hero } from "@/components/home/hero";
import { StudioCapabilities } from "@/components/home/studio-capabilities";
import { ClientSpotlight } from "@/components/home/client-spotlight";
import { ExecutionRoadmap } from "@/components/home/execution-roadmap";
import { PricingSection } from "@/components/home/pricing-section";
import { ClientFAQ } from "@/components/home/client-faq";
import { CTASection } from "@/components/shared/cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientSpotlight />
      <StudioCapabilities />
      <ExecutionRoadmap />
      <PricingSection />
      <ClientFAQ />
      <CTASection
        title="Have a project in mind?"
        description="Share your requirements and we’ll discuss the scope."
      />
    </>
  );
}
