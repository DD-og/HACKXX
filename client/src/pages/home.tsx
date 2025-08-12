import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import StagesSection from "@/components/stages-section";
import WhyParticipateSection from "@/components/why-participate-section";
import VenueSection from "@/components/venue-section";
import RegistrationSection from "@/components/registration-section";
import PrizesSection from "@/components/prizes-section";
import FAQSection from "@/components/faq-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import FloatingActionButton from "@/components/floating-action-button";

export default function Home() {
  return (
    <div className="font-inter bg-deep-blue text-white overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <StagesSection />
      <WhyParticipateSection />
      <VenueSection />
      <RegistrationSection />
      <PrizesSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <FloatingActionButton />
    </div>
  );
}
