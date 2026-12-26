import type { Metadata } from "next";
import { HOME_METADATA } from "@/data/home";
import { CtaSection } from "@/sections/CtaSection";
import { HeroSection } from "@/sections/HeroSection";
import { ProcessSection } from "@/sections/ProcessSection";
import { SelectedWorkSection } from "@/sections/SelectedWorkSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { TrustStrip } from "@/sections/TrustStrip";
import { WhyMavenSection } from "@/sections/WhyMavenSection";

export const metadata: Metadata = {
  title: { absolute: HOME_METADATA.title },
  description: HOME_METADATA.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ServicesSection />
      <WhyMavenSection />
      <ProcessSection />
      <SelectedWorkSection />
      <CtaSection />
    </>
  );
}
