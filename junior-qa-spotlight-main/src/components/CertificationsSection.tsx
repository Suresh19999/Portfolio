import { Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedSection from "./AnimatedSection";

const certs = [
  { title: "AWS Academy Graduate – Cloud Foundations", org: "Amazon Web Services", link: "https://www.credly.com/badges/e59f0463-c3c8-4e7f-8300-4379859cc36c/print" },
  { title: "QA Training Certification", org: "Broadway Infosys" },
  { title: "Internship Certificate – SEO", org: "Live Chapter Pvt. Ltd" },
];

const CertificationsSection = () => (
  <section id="certifications" className="section-padding">
    <div className="max-w-4xl mx-auto">
      <AnimatedSection>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          <span className="gradient-text">Certifications</span>
        </h2>
        <div className="w-16 h-1 bg-primary rounded-full mb-10" />
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 gap-4">
        {certs.map((c, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            {c.link ? (
              <a href={c.link} target="_blank" rel="noopener noreferrer" className="block">
                <Card className="glass hover:border-primary/40 transition-colors group">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Award size={20} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{c.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{c.org}</p>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ) : (
              <Card className="glass hover:border-primary/40 transition-colors group">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Award size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{c.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{c.org}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;
