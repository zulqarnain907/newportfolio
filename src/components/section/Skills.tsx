import type {  Skill } from "../../data/portfolio";
import { skills } from "../../data/portfolio";
import { cn } from "../../lib/utils";

const categoryLabels: Record<Skill["category"], string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Databases",
  devops: "DevOps",
  language: "Languages",
};

const categoryColors: Record<Skill["category"], string> = {
  frontend: "bg-primary",
  backend: "bg-accent",
  database: "bg-code-string",
  devops: "bg-code-keyword",
  language: "bg-primary",
};

export function Skills() {
  const groupedSkills = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<Skill["category"], Skill[]>
  );

  return (
    <section id="skills" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-2">
              // my toolkit
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
          </div>

          {/* Skills grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(Object.keys(categoryLabels) as Skill["category"][]).map(
              (category) => (
                <div key={category} className="glass-card rounded-lg p-6">
                  <h3 className="font-mono text-sm text-muted-foreground mb-4">
                    {`// ${categoryLabels[category]}`}
                  </h3>
                  <div className="space-y-4">
                    {groupedSkills[category]?.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">
                            {skill.name}
                          </span>
                          <span className="text-xs text-muted-foreground font-mono">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all duration-500",
                              categoryColors[category]
                            )}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
