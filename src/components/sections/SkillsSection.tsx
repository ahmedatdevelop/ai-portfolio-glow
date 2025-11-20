import { useInView } from "react-intersection-observer";
import { Code2, Brain, Database, Cloud } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "C++"],
  },
  {
    title: "AI/ML Tools & Frameworks",
    icon: Brain,
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "LangChain",
      "Hugging Face Transformers",
    ],
  },
  {
    title: "Data & MLOps",
    icon: Database,
    skills: [
      "Pandas, NumPy",
      "Docker",
      "Kubernetes",
      "MLflow",
      "Weights & Biases",
    ],
  },
  {
    title: "Cloud Platforms",
    icon: Cloud,
    skills: ["AWS", "GCP", "Azure"],
  },
];

export const SkillsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      id="skills"
      ref={ref}
      className="min-h-screen flex items-center py-20 px-6 bg-secondary/30"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2
          className={`text-4xl md:text-5xl font-heading font-bold mb-16 text-center text-gradient transition-all duration-700 ${
            inView ? "animate-fade-in" : "opacity-0"
          }`}
        >
          Skills & Expertise
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className={`bg-card border border-border rounded-xl p-8 hover:shadow-xl transition-all hover:scale-[1.03] ${
                  inView ? "animate-fade-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-primary/5 text-foreground rounded-lg text-sm font-medium border border-primary/20 hover:bg-primary/10 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
