import { ArrowDown, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => (
  <section className="min-h-screen flex items-center justify-center relative overflow-hidden section-padding pt-28">
    {/* Background decorations */}
    <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

    <div className="max-w-4xl mx-auto text-center relative z-10">
      <p className="font-mono text-primary text-sm md:text-base mb-4 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
        Hello, I'm
      </p>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 animate-fade-in opacity-0" style={{ animationDelay: "0.4s" }}>
        <span className="gradient-text">Suresh Suwal</span>
      </h1>
      <h2 className="text-2xl md:text-3xl font-medium text-muted-foreground mb-6 animate-fade-in opacity-0" style={{ animationDelay: "0.6s" }}>
        QA Engineer
      </h2>
      <p className="text-muted-foreground max-w-xl mx-auto mb-8 animate-fade-in opacity-0" style={{ animationDelay: "0.8s" }}>
        Ensuring software quality through meticulous testing, automation, and a passion for delivering bug-free experiences.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 mb-10 animate-fade-in opacity-0" style={{ animationDelay: "1s" }}>
        <a href="#projects">
          <Button className="rounded-full px-6">View Projects</Button>
        </a>
        <a href="/Cv.pdf" download>
          <Button variant="outline" className="rounded-full px-6">Download CV</Button>
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in opacity-0" style={{ animationDelay: "1.2s" }}>
        <a href="mailto:srshsuwal@gmail.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
          <Mail size={14} /> srshsuwal@gmail.com
        </a>
        <a href="tel:+9779849179133" className="flex items-center gap-1.5 hover:text-primary transition-colors">
          <Phone size={14} /> +977-9849179133
        </a>
        <span className="flex items-center gap-1.5">
          <MapPin size={14} /> Bhaktapur, Nepal
        </span>
      </div>

      <a href="#about" className="inline-block mt-16 animate-bounce text-muted-foreground hover:text-primary transition-colors">
        <ArrowDown size={24} />
      </a>
    </div>
  </section>
);

export default HeroSection;
