import BackgroundLayers from "@/components/background-layers";
import SiteNavbar from "@/components/site-navbar";
import HeroSection from "@/components/hero-section";
import PhilosophySection from "@/components/philosophy-section";
import StackSection from "@/components/stack-section";
import BentoProjects from "@/components/bento-projects";
import ContactSection from "@/components/contact-section";
import SiteFooter from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <BackgroundLayers />
      <div className="relative z-10">
        <SiteNavbar />
        <HeroSection />
        <PhilosophySection />
        <StackSection />
        <BentoProjects />
        <ContactSection />
        <SiteFooter />
      </div>
    </>
  );
}
