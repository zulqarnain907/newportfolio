import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/portfolio";

const Projects = () => {
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-12">
              <p className="text-primary font-mono text-sm mb-2">
                // all projects
              </p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                My <span className="gradient-text">Projects</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                A collection of projects I've built, from full-stack applications
                to APIs and frontend experiences. Each project represents a
                unique challenge and learning opportunity.
              </p>
            </div>

            {/* Projects grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Projects;
