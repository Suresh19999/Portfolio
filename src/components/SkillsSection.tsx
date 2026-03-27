import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bug, Wrench, Code, Layers, GitBranch } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const skillCategories = [
  {
    title: "QA & Testing",
    icon: Bug,
    skills: ["Manual Testing", "Functional Testing", "Regression Testing", "API Testing", "Load Testing", "Stress Testing", "Exploratory Testing", "Test Case Design", "Bug Lifecycle", "Cross-browser Testing"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["JIRA", "Postman", "JMeter", "TestRail", "GitHub", "Trello", "Slack", "Google Sheets"],
  },
  {
    title: "Programming",
    icon: Code,
    skills: ["Python", "Java", "JavaScript", "SQL", "C#", ".NET", "PHP", "HTML/CSS"],
  },
  {
    title: "Frameworks",
    icon: Layers,
    skills: ["Selenium", "Playwright", "Cypress", "Django", "Laravel", "React"],
  },
  {
    title: "Methodologies",
    icon: GitBranch,
    skills: ["Agile (Scrum)", "Kanban", "SDLC", "BDD / Gherkin", "CI/CD Awareness"],
  },
];

const SkillsSection = () => (
  <section id="skills" className="section-padding bg-secondary/30">
    <div className="max-w-6xl mx-auto">
      <AnimatedSection>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <div className="w-16 h-1 bg-primary rounded-full mb-10" />
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat, i) => (
          <AnimatedSection key={cat.title} delay={i * 0.1}>
            <Card className="glass h-full hover:border-primary/40 transition-colors group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <cat.icon size={20} className="text-primary group-hover:scale-110 transition-transform" />
                  {cat.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <Badge key={s} variant="secondary" className="text-xs font-normal">
                      {s}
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

export default SkillsSection;
