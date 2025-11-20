import { Navbar } from "@/components/Navbar";
import { MouseTrail } from "@/components/MouseTrail";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { InterludeSection } from "@/components/sections/InterludeSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <MouseTrail />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <InterludeSection />
      <CertificationsSection />
      <ContactSection />
      
      <footer className="border-t border-border py-8 px-6 text-center text-muted-foreground">
        <p>&copy; 2025 AI Engineer Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
