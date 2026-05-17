import { ArrowDown, ArrowRight, Github,  Linkedin } from "lucide-react";
import { Button } from "../../components/ui/button";
import { bio } from "../../data/portfolio";
import { Link } from "react-router-dom";
import myResume from "../../assets/resume/fullstack-resume.pdf"


export function Hero() {
  
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-12 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Terminal-style intro */}
          <div className="terminal-window max-w-lg mx-auto mb-8 animate-fade-in">
            <div className="terminal-header">
              <div className="terminal-dot bg-destructive" />
              <div className="terminal-dot bg-code-string" />
              <div className="terminal-dot bg-primary" />
              <span className="ml-2 text-xs text-muted-foreground font-mono">
                ~/portfolio
              </span>
            </div>
            <div className="terminal-body">
              <p className="text-terminal-text">
                <span className="text-code-keyword">const</span>{" "}
                <span className="text-foreground">developer</span>{" "}
                <span className="text-code-keyword">=</span>{" "}
                <span className="text-code-string">"{bio.name}"</span>;
              </p>
            </div>
          </div>

          {/* Main heading */}
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            Hi, I'm{" "}
            <span className="gradient-text">{bio.name.split(" ")[0]}</span>
          </h1>

          {/* Title */}
          <p
            className="text-xl md:text-2xl text-muted-foreground mb-4 font-mono animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            {bio.title}
          </p>

          {/* Tagline */}
          <p
            className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            {bio.tagline}
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
    
              <Link to="/startToLearn">
               <Button className="glow-primary font-mono min-w-[180px]">
              Start with coding Tutorials
              <ArrowRight className="ml-2"/>
              </Button>
              </Link>
             
            
     
            <div className="flex items-center gap-3">
             <button onClick={()=>window.open("https://github.com/zulqarnainthedev", "_blank")}><Github /></button>
              
                <Button onClick={()=>window.open("https://www.linkedin.com/in/zulqarnain-ahmad-775b6539b/", "_blank")}
                 variant="outline" size="icon" className="rounded-full">
                  <Linkedin className="w-5 h-5" />
                </Button>
              
            </div>
          </div>

          {/* Scroll indicator */}
          {/* <a
            href="#about"
            className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <span className="text-sm font-mono">About Me</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </a> */}
              <a href={myResume} download className="inline-flex flex-col items-center gap-2 text-muted-foreground">
  <span className="text-sm font-mono">Download Resume</span>
  <ArrowDown className="w-5 h-5 animate-bounce" />
</a>
  
        </div>
      </div>
    </section>
  );
}
