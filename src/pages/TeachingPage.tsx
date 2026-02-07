import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Button } from "../components/ui/button";
import { GraduationCap, Users, Star, Video, FileText, MessageCircle } from "lucide-react";

const TeachingPage = () => {
  const stats = [
    { number: "500+", label: "Students Taught" },
    { number: "50+", label: "Workshops Conducted" },
    { number: "4.9", label: "Average Rating" },
    { number: "10+", label: "Years Experience" },
  ];

  const courses = [
    {
      title: "JavaScript Masterclass",
      students: 150,
      rating: 4.9,
      description: "From fundamentals to advanced concepts including ES6+, async programming, and more.",
    },
    {
      title: "React Complete Guide",
      students: 120,
      rating: 4.8,
      description: "Build modern web applications with React, Hooks, Redux, and TypeScript.",
    },
    {
      title: "Node.js Backend Development",
      students: 100,
      rating: 4.9,
      description: "Create scalable server-side applications with Node.js, Express, and MongoDB.",
    },
    {
      title: "Git & GitHub Essentials",
      students: 200,
      rating: 5.0,
      description: "Master version control and collaborative development workflows.",
    },
  ];

  const offerings = [
    { icon: Video, title: "Live Sessions", description: "Interactive live coding sessions with Q&A" },
    { icon: FileText, title: "Course Materials", description: "Comprehensive notes and resources" },
    { icon: MessageCircle, title: "1-on-1 Mentoring", description: "Personal guidance for your career" },
    { icon: GraduationCap, title: "Project Reviews", description: "Detailed feedback on your work" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* <Navbar /> */}
      <main className=" pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-2">// empowering developers</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Teaching & <span className="gradient-text">Mentorship</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Helping aspiring developers transform their passion into expertise through practical, hands-on learning.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="glass-card p-6 rounded-xl text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text mb-1">{stat.number}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Offerings */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {offerings.map((item, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-xl hover:border-accent/50 transition-all group"
              >
                <item.icon className="w-10 h-10 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Courses */}
          <h2 className="text-3xl font-bold text-center mb-8">
            Popular <span className="gradient-text">Courses</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {courses.map((course, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-xl hover:border-primary/50 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold">{course.title}</h3>
                  <div className="flex items-center text-code-string">
                    <Star className="w-4 h-4 fill-current mr-1" />
                    <span className="text-sm font-mono">{course.rating}</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">{course.description}</p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-sm text-muted-foreground">
                    <Users className="w-4 h-4 mr-1" />
                    {course.students} students
                  </span>
                  <Button variant="outline" size="sm" className="font-mono">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center glass-card p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Learning?</h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Join hundreds of students who have transformed their careers through personalized mentorship and practical learning.
            </p>
            <Button className="glow-primary font-mono">
              <GraduationCap className="w-4 h-4 mr-2" />
              <span className="text-primary-foreground">Book a Session</span>
            </Button>
          </div>
        </div>
      </main>
      {/* <Footer /> */}
    </div>
  );
};

export default TeachingPage;
