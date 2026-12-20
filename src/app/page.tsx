import HomeHero from "@/components/sections/home-hero";
import ClientsStrip from "@/components/sections/clients-strip";
import FeaturedProjects from "@/components/sections/featured-projects";
import SystemFlow from "@/components/sections/system-flow";
import HowIWork from "@/components/sections/how-i-work";
import HomeTechStack from "@/components/sections/home-tech-stack";
import FeaturedNotes from "@/components/sections/featured-notes";
import HomeFaq from "@/components/home/home-faq";
import HomeServices from "@/components/sections/home-services"
import TemplatesShowcase from "@/components/sections/TemplatesShowcase";
export default function Home() {
  return (
    <>
      <HomeHero />
      <ClientsStrip />  
      <TemplatesShowcase />
      <HomeServices />
      <FeaturedProjects />
      <SystemFlow />
      <HowIWork />
      <HomeTechStack />
      <FeaturedNotes />
      <HomeFaq />
    </>
  );
}
