import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { skills } from "../data/portfolio";

const SkillsPage = () => {
  const categories = [
    { key: "frontend", label: "Frontend", color: "primary" },
    { key: "backend", label: "Backend", color: "accent" },
    { key: "database", label: "Database", color: "primary" },
    { key: "devops", label: "DevOps", color: "accent" },
    { key: "language", label: "Languages", color: "primary" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-2">// my expertise</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Technical <span className="gradient-text">Skills</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Technologies I work with to bring ideas to life
            </p>
          </div>

          {/* Skills by Category */}
          <div className="space-y-12">
            {categories.map((category) => {
              const categorySkills = skills.filter((s) => s.category === category.key);
              if (categorySkills.length === 0) return null;

              return (
                <div key={category.key} className="glass-card p-8 rounded-xl">
                  <h2 className="text-2xl font-bold mb-6 font-mono">
                    <span className="text-code-keyword">const</span>{" "}
                    <span className={category.color === "primary" ? "text-primary" : "text-accent"}>
                      {category.label}
                    </span>{" "}
                    <span className="text-code-keyword">=</span>{" "}
                    <span className="text-code-string">[</span>
                  </h2>
                  
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {categorySkills.map((skill) => (
                      <div
                        key={skill.name}
                        className="bg-secondary/50 p-4 rounded-lg hover:bg-secondary transition-colors"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-sm text-muted-foreground font-mono">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 bg-background rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              category.color === "primary"
                                ? "bg-gradient-to-r from-primary to-primary/60"
                                : "bg-gradient-to-r from-accent to-accent/60"
                            }`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <p className="text-code-string font-mono mt-4">];</p>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SkillsPage;
