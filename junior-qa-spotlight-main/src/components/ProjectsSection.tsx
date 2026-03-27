import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AnimatedSection from "./AnimatedSection";
import { link } from "fs";

const projects = [
  {
    name: "Arthascan",
    description: "Financial document scanning and processing platform. Performed comprehensive manual and API testing to ensure accuracy of document parsing and data extraction features.",
    tags: ["Manual Testing", "API Testing", "Postman", "JIRA"],
    link: "https://arthascan.app/",
  },
  {
    name: "Project Tracking System",
    description: "Internal project management tool for tracking tasks, milestones, and team performance. Executed functional and regression testing across all CRUD operations.",
    tags: ["Functional Testing", "Regression Testing", "Test Cases", "Bug Reports"],
    link: "https://pts.waveplus.dev/",
  },
  {
    name: "Curly Belle Co",
    description: "E-commerce platform for beauty products. Conducted cross-browser testing, payment flow validation, and UI/UX testing across devices.",
    tags: ["Cross-browser Testing", "E-commerce", "UI/UX Testing", "Load Testing"],
    link: "https://curlybelleco.com/",
  },
  {
    name: "Soheto Nepal",
    description: "Community platform for social services. Performed end-to-end testing of user registration, content management, and notification systems.",
    tags: ["E2E Testing", "Manual Testing", "Exploratory Testing"],
    link: "https://soheto.com.np/",
  },
  {
    name: "Himali Krishi",
    description: "Agricultural platform connecting farmers with markets. Validated API integrations, performed stress testing, and ensured data integrity across modules.",
    tags: ["API Testing", "Stress Testing", "JMeter", "Data Validation"],
    link: "https://himalikrishi.waveplus.dev/",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding bg-secondary/30">
    <div className="max-w-6xl mx-auto">
      <AnimatedSection>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          Project <span className="gradient-text">Showcase</span>
        </h2>
        <div className="w-16 h-1 bg-primary rounded-full mb-10" />
      </AnimatedSection>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj, i) => (
          <AnimatedSection key={proj.name} delay={i * 0.1}>
            <Card className="glass h-full hover:border-primary/40 transition-all hover:-translate-y-1 group">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-lg">
                  {proj.name}
                  <a href={proj.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{proj.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {proj.tags.map((t) => (
                    <Badge key={t} variant="outline" className="text-[10px] font-normal">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
