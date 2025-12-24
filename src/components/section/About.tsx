import { MapPin, Building2 } from "lucide-react";
import { bio } from "../../data/portfolio";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <p className="text-primary font-mono text-sm mb-2">
              // about me
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Who I <span className="gradient-text">Am</span>
            </h2>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Info card */}
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot bg-destructive" />
                <div className="terminal-dot bg-code-string" />
                <div className="terminal-dot bg-primary" />
              </div>
              <div className="terminal-body space-y-4">
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Currently at</p>
                    <p className="font-medium">{bio.company}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Based in</p>
                    <p className="font-medium">{bio.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* About text */}
            <div className="md:col-span-2 space-y-4">
              {bio.about.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-muted-foreground leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {/* Teaching highlight */}
              <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm font-mono">
                  <span className="text-code-comment">// Technologies I teach</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[
                    "Git",
                    "JavaScript",
                    "React",
                    "Node.js",
                    "NestJS",
                    "Redux Toolkit",
                    "Python",
                    "C/C++",
                    "Java",
                    "Next.js",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-mono bg-secondary rounded text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
