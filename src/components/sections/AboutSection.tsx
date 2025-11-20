import { useInView } from "react-intersection-observer";

export const AboutSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen flex items-center py-20 px-6"
    >
      <div
        className={`max-w-4xl mx-auto transition-all duration-700 ${
          inView ? "animate-fade-in" : "opacity-0"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-gradient">
          About Me
        </h2>
        
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02]">
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-6">
            I'm an AI Engineer specializing in machine learning, deep learning, and
            data-driven automation. I build scalable AI systems, intelligent
            applications, and high-performance models for real-world use cases.
          </p>
          
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
            Passionate about LLMs, MLOps, and practical AI deployment. I transform
            complex problems into elegant, automated solutions that drive business
            value and innovation.
          </p>
        </div>
      </div>
    </section>
  );
};
