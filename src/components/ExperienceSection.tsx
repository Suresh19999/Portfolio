import { Briefcase, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedSection from "./AnimatedSection";

const experiences = [
  {
    role: "Junior QA Engineer",
    company: "WavePlus IT",
    period: "Jan 2024 – Present",
    points: [
      "Conducted comprehensive manual testing across web and mobile platforms to identify UI/UX inconsistencies and functional defects.",
      "Designed and executed detailed test cases, test plans, and bug reports using JIRA and Google Sheets.",
      "Performed API testing using Postman and validated RESTful endpoints across multiple projects.",
      "Collaborated with developers and designers in Agile (Scrum) sprints to ensure product quality.",
      "Executed regression, smoke, and sanity testing before each release cycle.",
      "Contributed to performance testing using JMeter to evaluate system load and stress limits.",
    ],
    projects: ["Arthascan", "Project Tracking System", "Curly Belle Co", "Soheto Nepal", "Himali Krishi"],
  },
  {
    role: "SEO Intern",
    company: "Live Chapter Pvt. Ltd",
    period: "Jul – Dec 2023",
    points: [
      "Performed on-page and off-page SEO audits to boost organic search rankings.",
      "Conducted keyword research and competitor analysis using industry-standard tools.",
      "Collaborated with the marketing team to implement SEO strategies.",
    ],
    projects: [],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding">
    <div className="max-w-4xl mx-auto">
      <AnimatedSection>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          Work <span className="gradient-text">Experience</span>
        </h2>
        <div className="w-16 h-1 bg-primary rounded-full mb-10" />
      </AnimatedSection>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <AnimatedSection key={i} delay={i * 0.2}>
              <div className="relative pl-12 md:pl-16">
                {/* Timeline dot */}
                <div className="absolute left-2.5 md:left-4.5 top-1 w-3 h-3 rounded-full bg-primary border-2 border-background" />

                <Card className="glass">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold">{exp.role}</h3>
                        <p className="text-primary font-medium flex items-center gap-1.5">
                          <Briefcase size={14} /> {exp.company}
                        </p>
                      </div>
                      <span className="text-sm text-muted-foreground flex items-center gap-1 mt-1 md:mt-0">
                        <Calendar size={14} /> {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      {exp.points.map((p, j) => (
                        <li key={j} className="flex gap-2">
                          <span className="text-primary mt-1.5 shrink-0">▹</span>
                          {p}
                        </li>
                      ))}
                    </ul>

                    {exp.projects.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs font-medium text-foreground">Projects:</span>
                        {exp.projects.map((p) => (
                          <span key={p} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                            {p}
                          </span>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
