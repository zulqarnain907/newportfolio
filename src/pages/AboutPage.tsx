import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { bio } from "../data/portfolio";
import { Code, Heart, Lightbulb, Users } from "lucide-react";

const AboutPage = () => {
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
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-2">// about me</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Hello, I'm <span className="gradient-text">{bio.name}</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {bio.title}
            </p>
          </div>

          {/* Story Section */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="glass-card p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6 text-primary font-mono">
                &lt;MyStory /&gt;
              </h2>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                {bio.about.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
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

          {/* Contact Info */}
          <div className="text-center glass-card p-8 rounded-xl max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
            <div className="space-y-2 text-muted-foreground">
              <p>📧 {bio.email}</p>
              <p>📱 {bio.phone}</p>
              <p>📍 {bio.location}</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
