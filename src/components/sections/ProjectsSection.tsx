import { useInView } from "react-intersection-observer";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Speech Recognition System",
    description:
      "Fine-tuned Whisper model for custom domain speech-to-text with 95% accuracy. Deployed on AWS with real-time processing capabilities.",
    tags: ["Whisper", "PyTorch", "AWS", "FastAPI"],
  },
  {
    title: "AI Chatbot for Customer Support",
    description:
      "LLM-powered chatbot using RAG architecture with custom knowledge base. Reduced response time by 70% and improved customer satisfaction.",
    tags: ["LangChain", "OpenAI", "Vector DB", "React"],
  },
  {
    title: "ML Pipeline for Predictive Analytics",
    description:
      "End-to-end MLOps pipeline for forecasting business metrics. Automated model training, validation, and deployment with 90% prediction accuracy.",
    tags: ["Scikit-learn", "MLflow", "Docker", "Kubernetes"],
  },
  {
    title: "Computer Vision Object Detection",
    description:
      "Real-time object detection model for industrial quality control. Achieved 98% detection rate with YOLOv8 fine-tuning and edge deployment.",
    tags: ["YOLOv8", "OpenCV", "TensorFlow", "Edge AI"],
  },
  {
    title: "Custom LLM Application with RAG",
    description:
      "Document Q&A system using retrieval-augmented generation. Supports multiple file formats and provides accurate, context-aware responses.",
    tags: ["LangChain", "Chroma", "Hugging Face", "Streamlit"],
  },
  {
    title: "Sentiment Analysis Dashboard",
    description:
      "Real-time sentiment analysis platform for social media monitoring. Processes 10k+ posts/hour with multi-language support and trend visualization.",
    tags: ["BERT", "React", "PostgreSQL", "Apache Kafka"],
  },
];

export const ProjectsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      id="projects"
      ref={ref}
      className="min-h-screen flex items-center py-20 px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2
          className={`text-4xl md:text-5xl font-heading font-bold mb-16 text-center text-gradient transition-all duration-700 ${
            inView ? "animate-fade-in" : "opacity-0"
          }`}
        >
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`bg-card border border-border rounded-xl p-6 hover:shadow-2xl transition-all hover:scale-[1.05] group ${
                inView ? "animate-fade-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-heading font-semibold mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-accent/10 text-accent rounded-md text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 hover:bg-accent hover:text-accent-foreground transition-all"
                >
                  <Github className="w-4 h-4 mr-2" />
                  Code
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
