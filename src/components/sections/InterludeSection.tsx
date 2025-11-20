import { useInView } from "react-intersection-observer";

export const InterludeSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      className="min-h-[50vh] flex items-center justify-center py-20 px-6 bg-secondary/20"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={`text-4xl md:text-6xl font-heading font-bold mb-4 text-gradient glow-primary transition-all duration-700 ${
            inView ? "animate-fade-in" : "opacity-0"
          }`}
        >
          Still there?
        </h2>
        <p
          className={`text-2xl md:text-3xl text-muted-foreground glow-accent transition-all duration-700 ${
            inView ? "animate-fade-in" : "opacity-0"
          }`}
          style={{ animationDelay: "200ms" }}
        >
          I know you are excited to see my work.
        </p>
      </div>
    </section>
  );
};
