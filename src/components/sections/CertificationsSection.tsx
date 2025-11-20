import { useInView } from "react-intersection-observer";
import { Award } from "lucide-react";

const certifications = [
  {
    title: "Machine Learning Specialization",
    issuer: "DeepLearning.AI",
    year: "2023",
  },
  {
    title: "TensorFlow Developer Certificate",
    issuer: "Google",
    year: "2023",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2024",
  },
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    year: "2022",
  },
  {
    title: "MLOps Engineering",
    issuer: "Coursera",
    year: "2023",
  },
  {
    title: "Natural Language Processing",
    issuer: "DeepLearning.AI",
    year: "2023",
  },
];

export const CertificationsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      id="certifications"
      ref={ref}
      className="min-h-screen flex items-center py-20 px-6 bg-secondary/30"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2
          className={`text-4xl md:text-5xl font-heading font-bold mb-16 text-center text-gradient transition-all duration-700 ${
            inView ? "animate-fade-in" : "opacity-0"
          }`}
        >
          Certifications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={cert.title}
              className={`bg-card border border-border rounded-xl p-6 hover:shadow-xl transition-all hover:scale-[1.05] ${
                inView ? "animate-fade-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-primary" />
              </div>

              <h3 className="text-lg font-heading font-semibold mb-2">
                {cert.title}
              </h3>

              <p className="text-muted-foreground text-sm mb-1">{cert.issuer}</p>
              <p className="text-primary text-sm font-medium">{cert.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
