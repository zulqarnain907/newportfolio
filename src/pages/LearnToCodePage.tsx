import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Button } from "../components/ui/button";
import { Code, Play, BookOpen, Trophy, Users, Clock } from "lucide-react";

const LearnToCodePage = () => {
  const learningPaths = [
    {
      title: "Frontend Fundamentals",
      description: "Master HTML, CSS, and JavaScript - the building blocks of the web",
      duration: "8 weeks",
      level: "Beginner",
      topics: ["HTML5 & Semantic Markup", "CSS3 & Flexbox/Grid", "JavaScript ES6+", "Responsive Design"],
    },
    {
      title: "React Mastery",
      description: "Build modern, interactive UIs with React and its ecosystem",
      duration: "10 weeks",
      level: "Intermediate",
      topics: ["React Fundamentals", "Hooks & State Management", "Redux Toolkit", "Testing & Best Practices"],
    },
    {
      title: "Full Stack Development",
      description: "Become a complete developer with Node.js, Express, and MongoDB",
      duration: "12 weeks",
      level: "Advanced",
      topics: ["Node.js & Express", "MongoDB & Mongoose", "REST API Design", "Authentication & Security"],
    },
  ];

  const features = [
    { icon: Play, title: "Hands-on Projects", description: "Learn by building real-world applications" },
    { icon: BookOpen, title: "Comprehensive Curriculum", description: "Structured learning path from basics to advanced" },
    { icon: Users, title: "Community Support", description: "Join a community of learners and mentors" },
    { icon: Trophy, title: "Certification", description: "Earn certificates upon course completion" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-2">// start your journey</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Learn to <span className="gradient-text">Code</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Transform your career with practical coding skills. From beginner to professional developer.
            </p>
            <div className="flex justify-center gap-4">
              <Button className="glow-primary font-mono">
                <Code className="w-4 h-4 mr-2" />
                <span className="text-primary-foreground">Start Learning</span>
              </Button>
              <Button variant="outline" className="font-mono">
                View Curriculum
              </Button>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-xl text-center hover:border-primary/50 transition-all"
              >
                <feature.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Learning Paths */}
          <h2 className="text-3xl font-bold text-center mb-8">
            Choose Your <span className="gradient-text">Path</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {learningPaths.map((path, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-xl hover:border-primary/50 transition-all group"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full font-mono">
                    {path.level}
                  </span>
                  <span className="flex items-center text-muted-foreground text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {path.duration}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {path.title}
                </h3>
                <p className="text-muted-foreground mb-4">{path.description}</p>
                <ul className="space-y-2 mb-6">
                  {path.topics.map((topic, i) => (
                    <li key={i} className="text-sm flex items-center">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {topic}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full font-mono">
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LearnToCodePage;
