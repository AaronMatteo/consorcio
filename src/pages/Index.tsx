import HeroSection from "@/components/HeroSection";
import PlansSection from "@/components/PlansSection";
import DifferentialsSection from "@/components/DifferentialsSection";
import AboutSection from "@/components/AboutSection";
import FaqSection from "@/components/FaqSection";
import ContactForm from "@/components/ContactForm";
import FooterCTA from "@/components/FooterCTA";

const Index = () => (
  <div className="min-h-screen">
    <HeroSection />
    <PlansSection />
    <DifferentialsSection />
    <AboutSection />
    <FaqSection />
    <ContactForm />
    <FooterCTA />
  </div>
);

export default Index;
