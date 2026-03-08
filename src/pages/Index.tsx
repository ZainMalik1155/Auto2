import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EmergencyBar from "@/components/EmergencyBar";
import TrustIndicators from "@/components/TrustIndicators";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import ReviewsSection from "@/components/ReviewsSection";
import GallerySection from "@/components/GallerySection";
import BlogSection from "@/components/BlogSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <EmergencyBar />
      <TrustIndicators />
      <ServicesSection />
      <AboutSection />
      <ServiceAreaSection />
      <ReviewsSection />
      <GallerySection />
      <BlogSection />
      <FAQSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
