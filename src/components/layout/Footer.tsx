import { Github, Linkedin, Mail, Terminal } from "lucide-react";
import { bio } from "../../data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2 font-mono">
            <Terminal className="w-5 h-5 text-primary" />
            <span className="gradient-text font-bold">zulqarnain</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={bio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors hover:glow-primary"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={bio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors hover:glow-accent"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${bio.email}`}
              className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors hover:glow-primary"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground font-mono">
            <span className="text-code-comment">// </span>
            {currentYear} {bio.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
