import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TeamSection from "@/components/TeamSection";
import FaqSection from "@/components/FaqSection";
import VideoSection from "@/components/VideoSection";
import ContactSection from "@/components/ContactSection";
import ConsultaSection from "@/components/ConsultaSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollProgress from "@/components/ScrollProgress";
import { motion } from "framer-motion";

const SectionDivider = () => (
  <div className="relative py-4">
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="h-[1px] mx-[10%] origin-center"
      style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold-mid) / 0.25), transparent)" }}
    />
  </div>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background noise-overlay">
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <SectionDivider />
      <TeamSection />
      <SectionDivider />
      <FaqSection />
      <SectionDivider />
      <VideoSection />
      <SectionDivider />
      <ContactSection />
      <SectionDivider />
      <ConsultaSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
