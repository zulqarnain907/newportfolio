import { Button } from "../../components/ui/button";
import {
  Code, Play, BookOpen, Trophy, Users, Clock,
  ArrowRight, Star, CheckCircle, TrendingUp, Award,
  Zap, Globe, Database, Cpu
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Footer } from "../../components/layout/Footer";
import LanguageSection from "../../components/UIs/TutorailsCards";

const LearnToCodePage = () => {
  const navigate = useNavigate();



  const tutorialCategories = [
    {
      title: "Frontend Development",
      subtitle: "Build stunning UIs",
      icon: Globe,
      iconColor: "text-cyan-400",
      bgColor: "from-cyan-500/10 to-transparent",
      description: "Build stunning user interfaces and interactive web experiences",
      courses: [
        { title: "HTML & CSS Fundamentals", level: "Beginner", duration: "6 weeks", students: "12.5K", rating: 4.8, modules: 8, image: "🌐", topics: ["HTML5 Semantics", "CSS Grid & Flexbox", "Responsive Design", "Web Accessibility"] },
        { title: "Modern JavaScript ES6+", level: "Intermediate", duration: "8 weeks", students: "9.2K", rating: 4.9, modules: 12, image: "⚡", topics: ["ES6+ Features", "Async/Await", "DOM Manipulation", "API Integration"] },
        { title: "React Complete Guide", level: "Intermediate", duration: "10 weeks", students: "15.8K", rating: 4.9, modules: 15, image: "⚛️", topics: ["Components & Props", "Hooks & Context", "Redux State", "Performance Optimization"] },
      ],
    },
    {
      title: "Backend Development",
      subtitle: "Power the server side",
      icon: Database,
      iconColor: "text-violet-400",
      bgColor: "from-violet-500/10 to-transparent",
      description: "Master server-side programming and database management",
      courses: [
        { title: "Python Programming", level: "Beginner", duration: "7 weeks", students: "11.3K", rating: 4.7, modules: 10, image: "🐍", topics: ["Python Basics", "OOP Concepts", "File Handling", "Libraries & Modules"] },
        { title: "Node.js & Express", level: "Intermediate", duration: "9 weeks", students: "8.7K", rating: 4.8, modules: 11, image: "🟢", topics: ["Node.js Fundamentals", "Express Framework", "REST APIs", "Middleware & Auth"] },
        { title: "Database Design & SQL", level: "Intermediate", duration: "6 weeks", students: "7.4K", rating: 4.6, modules: 8, image: "🗄️", topics: ["SQL Queries", "Database Design", "Normalization", "Joins & Transactions"] },
      ],
    },
    {
      title: "Full Stack & Advanced",
      subtitle: "Build complete apps",
      icon: Cpu,
      iconColor: "text-rose-400",
      bgColor: "from-rose-500/10 to-transparent",
      description: "Combine frontend and backend to build complete applications",
      courses: [
        { title: "Full Stack MERN", level: "Advanced", duration: "14 weeks", students: "6.9K", rating: 4.9, modules: 18, image: "🚀", topics: ["MongoDB", "Express.js", "React.js", "Node.js", "Deployment"] },
        { title: "System Design & Architecture", level: "Advanced", duration: "8 weeks", students: "5.2K", rating: 4.8, modules: 10, image: "🏗️", topics: ["Scalability", "Microservices", "Load Balancing", "Caching Strategies"] },
      ],
    },
  ];

  const features = [
    { icon: Play, title: "Interactive Coding", description: "Write and run code directly in your browser with instant feedback", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { icon: BookOpen, title: "Step-by-Step Lessons", description: "Comprehensive tutorials with real-world examples and projects", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
    { icon: Users, title: "Community Support", description: "Learn alongside thousands of developers worldwide", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
    { icon: Trophy, title: "Earn Certificates", description: "Showcase verified skills with industry-recognized certificates", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  ];

  const stats = [
    { label: "Active Learners", value: "150K+", icon: Users, color: "text-blue-400" },
    { label: "Video Tutorials", value: "800+", icon: Play, color: "text-emerald-400" },
    { label: "Coding Challenges", value: "500+", icon: Code, color: "text-purple-400" },
    { label: "Success Rate", value: "94%", icon: TrendingUp, color: "text-amber-400" },
  ];

  const levelStyle = (level: string) =>
    level === "Beginner" ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"
    : level === "Intermediate" ? "bg-amber-400/10 text-amber-400 border border-amber-400/20"
    : "bg-rose-400/10 text-rose-400 border border-rose-400/20";

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative pt-28 sm:pt-36 pb-20 px-4 overflow-hidden">
        {/* bg blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/8 blur-[120px]" />
          <div className="absolute top-1/2 -left-60 w-[500px] h-[500px] rounded-full bg-purple-500/8 blur-[100px]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-mono animate-badge">
            <Zap className="w-3.5 h-3.5" />
            Your Coding Journey Starts Here
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tight animate-hero-title">
            Learn to{" "}
            <span className="gradient-text">Code</span><br />
            <span>with deeplogicz</span>
            <br className="hidden sm:block" />
            <span className="text-muted-foreground text-3xl sm:text-5xl md:text-6xl font-light"> Build the Future</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-hero-sub">
            Master programming with interactive tutorials, real-world projects, and expert guidance —
            from your first line of code to production-ready applications.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 mb-16 animate-hero-cta">
            <Button size="lg" className="glow-primary font-mono text-base group h-12 px-6" onClick={() => navigate("/javascript")}>
              <Code className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
              Start Learning Free
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="font-mono h-12 px-6 group">
              <Play className="w-4 h-4 mr-2 fill-current group-hover:scale-110 transition-transform" />
              Watch Demo
            </Button>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto animate-hero-stats">
            {stats.map((s, i) => (
              <div key={i} className="glass-card p-4 sm:p-5 rounded-2xl flex flex-col items-center hover:scale-105 transition-all duration-300 hover:border-primary/40">
                <s.icon className={`w-6 h-6 ${s.color} mb-2`} />
                <div className="text-xl sm:text-2xl font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5 text-center">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LANGUAGES ──────────────────────────────────────────── */}
<LanguageSection/>

      {/* ── FEATURES ───────────────────────────────────────────── */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <p className="text-xs font-mono text-primary uppercase tracking-widest mb-2">Why Us</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
              Everything You Need to <span className="gradient-text">Succeed</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
              A complete learning ecosystem built for real-world outcomes
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {features.map((f, i) => (
              <div key={i} className={`glass-card p-6 rounded-2xl border ${f.border} hover:scale-105 hover:shadow-xl hover:border-primary/40 transition-all duration-300 group`}>
                <div className={`inline-flex p-3 rounded-xl ${f.bg} mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="font-bold text-base mb-2 group-hover:text-primary transition-colors">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COURSE CATEGORIES ──────────────────────────────────── */}
      {tutorialCategories.map((cat, ci) => (
        <section key={ci} className={`py-14 px-4 relative overflow-hidden ${ci % 2 === 1 ? "bg-muted/10" : ""}`}>
          <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${cat.bgColor}`} />
          <div className="relative container mx-auto max-w-6xl">
            {/* category header */}
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-background/50 border border-border/50">
                <cat.icon className={`w-5 h-5 ${cat.iconColor}`} />
              </div>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">{cat.subtitle}</p>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-1">
              {cat.title.split(" ")[0]}{" "}
              <span className="gradient-text">{cat.title.split(" ").slice(1).join(" ")}</span>
            </h2>
            <p className="text-muted-foreground mb-8 text-sm sm:text-base">{cat.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {cat.courses.map((course, coi) => (
                <div key={coi} className="glass-card rounded-2xl overflow-hidden hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/40 transition-all duration-300 group cursor-pointer flex flex-col">
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    {/* top row */}
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-4xl">{course.image}</span>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-mono ${levelStyle(course.level)}`}>{course.level}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold mb-3 group-hover:text-primary transition-colors leading-snug">{course.title}</h3>

                    {/* meta */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{course.students}</span>
                      <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />{course.rating}</span>
                      <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{course.modules} modules</span>
                    </div>

                    {/* topics */}
                    <div className="grid grid-cols-1 gap-1.5 mb-5 flex-1">
                      {course.topics.map((t, ti) => (
                        <div key={ti} className="flex items-center gap-2 text-xs sm:text-sm">
                          <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                          <span className="text-muted-foreground">{t}</span>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full font-mono text-sm group/btn h-10" size="sm">
                      Enroll Now
                      <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/8 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[80px]" />
        </div>

        <div className="relative z-10 container mx-auto max-w-3xl text-center">
          <div className="inline-flex p-4 rounded-2xl bg-primary/10 border border-primary/20 mb-6">
            <Award className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Ready to Start Your{" "}
            <span className="gradient-text">Coding Journey?</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
            Join thousands of learners who've transformed their careers. Start learning today — completely free.
          </p>
          <Button size="lg" className="glow-primary font-mono text-base h-12 px-8 group">
            <Code className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
            Begin Your Free Course
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <Footer />

      <style>{`
        /* ── Gradient text ── */
        .gradient-text {
          background: linear-gradient(135deg, hsl(var(--primary)) 0%, #a855f7 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── Glow ── */
        .glow-primary { box-shadow: 0 0 24px hsla(var(--primary), 0.35); }
        .glow-primary:hover { box-shadow: 0 0 40px hsla(var(--primary), 0.55); }

        /* ── Glass card ── */
        .glass-card {
          background: hsl(var(--card, 0 0% 8%) / 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid hsl(var(--border) / 0.5);
          transition: border-color 0.2s ease;
        }

        /* ── Hero animations ── */
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }

        .animate-badge     { animation: fadeUp 0.6s ease both 0.1s; }
        .animate-hero-title{ animation: fadeUp 0.7s ease both 0.2s; }
        .animate-hero-sub  { animation: fadeUp 0.7s ease both 0.35s; }
        .animate-hero-cta  { animation: fadeUp 0.7s ease both 0.5s; }
        .animate-hero-stats{ animation: fadeUp 0.7s ease both 0.65s; }

      `}</style>
    </div>
  );
};

export default LearnToCodePage;