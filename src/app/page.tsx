import Navbar from "@/components/utils/Navbar";
import Hero from "@/components/sections/Hero";
import ContactSection from "@/components/sections/ContactSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import EducationSection from "@/components/sections/EducationSection";
import LinksSection from "@/components/sections/LinksSection";
import Footer from "@/components/sections/Footer";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import AboutSection from "@/components/sections/AboutSection";
import GithubSection from "@/components/sections/GithubSection";
import MobileIntroCard from "@/components/sections/MobileIntroCard";
import Skills from "@/components/utils/Skills";
import ProjectSection from "@/components/sections/ProjectSection";

export default function Home() {
  return (
    <div className="bg-background">
      <div className="overflow-x-hidden transition-colors duration-500">
        <div className="pt-4 md:pt-28 px-4 pb-28 max-w-7xl mx-auto">
          <Navbar />
          <BentoGrid className="max-w-5xl md:auto-rows-[150px] md:grid-cols-4">
            <BentoGridItem className="p-0 md:hidden">
              <MobileIntroCard />
            </BentoGridItem>
            <BentoGridItem className="hidden md:flex md:col-span-2 md:row-span-2">
              <Hero />
            </BentoGridItem>
            <BentoGridItem className="hidden md:flex md:col-span-2 md:row-span-2">
              <AboutSection />
            </BentoGridItem>
            <BentoGridItem className="md:col-span-4 md:row-span-1">
              <Skills />
            </BentoGridItem>
            <BentoGridItem className="md:col-span-4 md:row-span-6">
              <ProjectSection />
            </BentoGridItem>
            <BentoGridItem className="md:col-span-4 md:row-span-5">
              <ExperienceSection />
            </BentoGridItem>
            <BentoGridItem className="md:hidden">
              <EducationSection />
            </BentoGridItem>
            <BentoGridItem className="md:col-span-4 md:row-span-2">
              <GithubSection />
            </BentoGridItem>
            <BentoGridItem className="md:hidden">
              <LinksSection />
            </BentoGridItem>
            <BentoGridItem className="md:col-span-4 md:row-span-2">
              <ContactSection />
            </BentoGridItem>
          </BentoGrid>
          <Footer />
        </div>
      </div>
    </div>
  );
}
