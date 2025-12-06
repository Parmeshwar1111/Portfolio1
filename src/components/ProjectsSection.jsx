import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const ProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const projects = [
    
    {
      title: "Ai_Trip_Planner",
      description: " AI-powered travel planning website",
      highlight: "Developed an AI-powered travel planning website that allows users to generate personalized itineraries.",
      techStack: [" React.js", "TailwindCSS" , "Firebase" , "APIs: Google Gemini AI", "Unsplash API" ,"React OAuth"],
      image: new URL('../assets/ai_trip_planner.png', import.meta.url).href,
      github: "https://github.com/Parmeshwar1111/Ai_Trip_Planner",
      Live :"https://ai-trip-planner-one-tau.vercel.app/", 
    },
    {
      title: "Farmer's Assistant",
      description: "Built a multilingual virtual assistant for farmers",
      highlight: " assistant for farmers that understands and responds in Marathi, Hindi, or English. Integrated sarvam ai (ASR & TTS) for speech processing and Gemini AI for intelligent replies.",
      techStack: ["React", "CSS (Responsive Design)", "APIs: Google Gemini AI", " sarvam ai (ASR & TTS)"],
      image: new URL('../assets/farmer_assistant.png', import.meta.url).href,
      github: "https://github.com/Parmeshwar1111/Farmer-Assistant",
    },
    {
      title: "User Management System",
      description: "developed a user management platform with basic access control",
      highlight: "platform enabling secure registration, authentication, and complete CRUD operations with role-based access control. Implemented MVC architecture using JSP and Servlets, integrated MySQL.",
      techStack: [" Java", "Jsp", "servlet", "JDBC", "MySQL", "Bootstrap", "HTML", "CSS"],
      image: new URL('../assets/Crud_.png', import.meta.url).href,
      github: "",
    },
];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="container mx-auto max-w-7xl">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-center">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Innovative solutions built with modern technologies
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="card-hover group bg-card/50 backdrop-blur border-border/50 overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <CardHeader>
                  <div className={`h-2 w-full rounded-full bg-gradient-to-r ${project.gradient} mb-4`} />
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {project.highlight}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="secondary"
                        className="bg-primary/10 text-primary border-primary/30 hover:bg-primary/20"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium group/link mt-4"
                  >
                    View on GitHub
                    <ExternalLink className="h-4 w-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
