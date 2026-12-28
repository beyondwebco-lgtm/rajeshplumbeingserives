import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProblemsSection } from "@/components/ProblemsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ServiceAreasSection } from "@/components/ServiceAreasSection";
import { GallerySection } from "@/components/GallerySection";
import { EnquiryFormSection } from "@/components/EnquiryFormSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProblemsSection />
      <WhyChooseSection />
      <ProcessSection />
      <ServiceAreasSection />
      <GallerySection />
      <EnquiryFormSection />
      <FaqSection />
      <ContactSection />
      <FinalCtaSection />
    </>
  );
}
