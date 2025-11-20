import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10 animate-fade-in">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-40 h-40 rounded-full bg-gradient-primary p-1 animate-glow-pulse glow-primary">
              <img
                src="/lovable-uploads/profile-photo.jpg"
                alt="AI Engineer Profile"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight">
          AI Engineer &<br />
          <span className="text-gradient">Machine Learning Developer</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Building intelligent systems, solving real-world problems, and pushing
          the boundaries of automation.
        </p>

        <Button
          size="lg"
          className="gradient-primary text-primary-foreground hover:opacity-90 transition-all hover:scale-105 shadow-xl glow-primary"
          onClick={() =>
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          View Projects
          <ArrowDown className="ml-2 h-5 w-5" />
        </Button>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-primary/50" />
      </div>
    </section>
  );
};
