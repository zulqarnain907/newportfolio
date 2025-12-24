import { Mail, Github, Linkedin, Send } from "lucide-react";
import { Button } from "../../components/ui/button";
import { bio } from "../../data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section header */}
          <p className="text-primary font-mono text-sm mb-2">
            // get in touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions. Feel free to reach out!
          </p>

          {/* Contact options */}
          <div className="grid sm:grid-cols-3 gap-4 mb-12">
            <a
              href={`mailto:${bio.email}`}
              className="glass-card p-6 rounded-lg hover:border-primary/50 transition-all group"
            >
              <Mail className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <p className="font-mono text-sm text-muted-foreground">Email</p>
            </a>
            <a
              href={bio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 rounded-lg hover:border-primary/50 transition-all group"
            >
              <Github className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <p className="font-mono text-sm text-muted-foreground">GitHub</p>
            </a>
            <a
              href={bio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 rounded-lg hover:border-accent/50 transition-all group"
            >
              <Linkedin className="w-8 h-8 text-accent mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <p className="font-mono text-sm text-muted-foreground">LinkedIn</p>
            </a>
          </div>

          {/* CTA */}
          <a href={`mailto:${bio.email}`}>
            <Button size="lg" className="glow-primary font-mono">
              <Send className="w-4 h-4 mr-2" />
              Send Me a Message
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
