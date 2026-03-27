import { GraduationCap, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedSection from "./AnimatedSection";

const education = [
  { degree: "B.Sc. CSIT", institution: "Samriddhi College, TU", year: "2017 – 2022" },
  { degree: "+2 Science", institution: "CCRC", year: "2015 – 2017" },
  { degree: "SLC", institution: "Genuine Secondary School", year: "2015" },
];

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="max-w-6xl mx-auto">
      <AnimatedSection>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          About <span className="gradient-text">Me</span>
        </h2>
        <div className="w-16 h-1 bg-primary rounded-full mb-8" />
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-10">
        <AnimatedSection delay={0.2}>
          <p className="text-muted-foreground leading-relaxed mb-4">
            A dedicated QA Engineer with hands-on experience in manual and automated testing. Skilled in designing detailed test plans, identifying critical defects, and ensuring seamless software quality across web and mobile applications.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Proficient in tools like Selenium, Playwright, Cypress, Postman, JMeter, and JIRA. Experienced in Agile/Scrum environments with a strong understanding of SDLC and bug lifecycle management.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Passionate about automation, performance testing, and continuous improvement in software quality processes.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <GraduationCap size={20} className="text-primary" /> Education
          </h3>
          <div className="space-y-4">
            {education.map((e, i) => (
              <Card key={i} className="glass">
                <CardContent className="p-4">
                  <h4 className="font-semibold">{e.degree}</h4>
                  <p className="text-sm text-muted-foreground">{e.institution}</p>
                  <p className="text-xs text-primary flex items-center gap-1 mt-1">
                    <Calendar size={12} /> {e.year}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default AboutSection;
