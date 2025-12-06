import { useEffect, useRef, useState } from "react";
import { GraduationCap, Award, Code } from "lucide-react";

const ExperienceSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const sectionRef = useRef(null);

  // All achievements as separate items
  const achievements = [
    {
      title: "High School (12th)",
      subtitle: "St.paul Junior College",
      description: "marks- 77.3%",
      icon: <Award className="h-6 w-6" />,
      period: "2020-2022"
    },
    {
      title: "School (10th)",
      subtitle: "Ulhas Vidyalaya",
      description: "marks-91%",
      icon: <Award className="h-6 w-6" />,
      period: "2020"
    }
  ];

  // Show only first 4 when collapsed
  const visibleAchievements = showMore ? achievements : achievements.slice(0, 4);

  // Your education + achievements
  const timeline = [
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Computer Engineering",
      subtitle: "Bharati Vidyapeeth College Of Enginering",
      description: "Final Year | CGPA: 7.5",
      period: "2022 - 2026",
    },
    ...visibleAchievements
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => sectionRef.current && observer.unobserve(sectionRef.current);
  }, []);

  return (
    <section 
      id="experience" 
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30"
    >
      <div className="container mx-auto max-w-5xl">
        <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          
          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-center">
              <span className="gradient-text">Education</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            My academic journey 
          </p>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-[hsl(var(--gradient-via))] to-[hsl(var(--gradient-to))]" />

            {/* Timeline List */}
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div 
                  key={index}
                  className="relative pl-20 group"
                >
                  {/* Icon */}
                  <div className="absolute left-4 top-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-lg shadow-primary/50">
                    {item.icon}
                  </div>

                  {/* Card */}
                  <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <span className="text-sm text-muted-foreground">{item.period}</span>
                    </div>

                    <p className="text-primary font-medium mb-2">{item.subtitle}</p>
                    <p className="text-foreground/80 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* View More Button */}
            <div className="text-center mt-6">
              <button
                onClick={() => setShowMore(!showMore)}
                className="px-5 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/80 transition"
              >
                {showMore ? "View Less" : "View More"}
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
