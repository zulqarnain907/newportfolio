import { Navbar } from "../components/layout/Navbar";

import { Hero } from "../components/section/Hero";
import { About } from "../components/section/About";
import { Code, Heart, Lightbulb, Users } from "lucide-react";
import { bio, skills} from "../data/portfolio";

// import { Skills } from "../components/section/Skills";
// import { FeaturedProjects } from "../components/section/FeaturedProjects";
// import { Contact } from "../components/section/Contact";
import { CustomCursor } from "./CollegeProjectMade";
const Index = () => {
  const categories = [
    { key: "frontend", label: "Frontend", color: "primary" },
    { key: "backend", label: "Backend", color: "accent" },
    { key: "database", label: "Database", color: "primary" },
    { key: "devops", label: "DevOps", color: "accent" },
    { key: "language", label: "Languages", color: "primary" },
  ];
  
  
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and well-documented code that teams can build upon.",
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborating effectively with cross-functional teams to deliver exceptional products.",
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      description: "Tackling complex challenges with creative solutions and systematic thinking.",
    },
    {
      icon: Heart,
      title: "Passionate Educator",
      description: "Dedicated to sharing knowledge and mentoring the next generation of developers.",
    },
  ];
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <div className=" max-w-7xl mx-auto mb-16">
  <div className="  grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-xl hover:border-primary/50 transition-all group"
              >
                <item.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
     




{/* get in touch  */}

    <div className="text-center  glass-card p-2 rounded-xl max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-">Get in Touch</h2>
            <div className="space-y-2 text-muted-foreground">
              <p>📧 {bio.email}</p>
              <p>📱 {bio.phone}</p>
              <p>📍 {bio.location}</p>
            </div>
          </div>



 <main className=" py-8">
              <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                  {/* <p className="text-primary font-mono text-sm mb-2">// my expertise</p> */}
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                 My   Technical <span className="gradient-text">Skills</span>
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
        </div>
        
        {/* <FeaturedProjects /> */}
       
      </main>
      {/* <Footer /> */}
    </div>
  );
};

export default Index;
