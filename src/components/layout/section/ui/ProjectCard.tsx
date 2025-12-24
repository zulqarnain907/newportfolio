import { ExternalLink, Github, Folder } from "lucide-react";
import type { Project } from "../../../../data/portfolio";
import { cn } from "../../../../lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <div
      className={cn(
        "group glass-card rounded-lg overflow-hidden transition-all duration-300 hover:border-primary/50 hover:glow-primary",
        "animate-fade-in"
      )}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Header */}
      <div className="p-6 pb-0">
        <div className="flex items-start justify-between mb-4">
          <Folder className="w-10 h-10 text-primary" />
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
                aria-label="View on GitHub"
              >
                <Github className="w-5 h-5 text-muted-foreground hover:text-foreground" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
                aria-label="View live demo"
              >
                <ExternalLink className="w-5 h-5 text-muted-foreground hover:text-foreground" />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {project.description}
        </p>
      </div>

      {/* Tech stack */}
      <div className="p-6 pt-0 mt-auto">
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs font-mono bg-secondary rounded text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-4 right-4">
          <span className="px-2 py-1 text-xs font-mono bg-primary/20 text-primary rounded border border-primary/30">
            Featured
          </span>
        </div>
      )}
    </div>
  );
}
