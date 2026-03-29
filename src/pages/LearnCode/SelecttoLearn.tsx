import { Button } from "../../components/ui/button";
import { Code, Play, BookOpen, Trophy, Users, Clock, ArrowRight, Star, CheckCircle, TrendingUp, Award, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { Footer } from "../../components/layout/Footer";


const LearnToCodePage = () => {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const programmingLanguages = [
    {
      name: "HTML",
      icon: "🌐",
      color: "from-orange-500 to-red-500",
      borderColor: "border-orange-500/50",
      tutorials: 45,
      difficulty: "Beginner",
      description: "Structure & Markup"
    },
    {
      name: "CSS",
      icon: "🎨",
      color: "from-blue-500 to-cyan-500",
      borderColor: "border-blue-500/50",
      tutorials: 52,
      difficulty: "Beginner",
      description: "Styling & Design"
    },
    {
      name: "JavaScript",
      icon: "⚡",
      color: "from-yellow-500 to-amber-500",
      borderColor: "border-yellow-500/50",
      tutorials: 128,
      difficulty: "Intermediate",
      description: "Interactive Web Apps"
    },
    {
      name: "SQL",
      icon: "🗄️",
      color: "from-indigo-500 to-purple-500",
      borderColor: "border-indigo-500/50",
      tutorials: 38,
      difficulty: "Intermediate",
      description: "Database Management"
    },
    {
      name: "Python",
      icon: "🐍",
      color: "from-green-500 to-emerald-500",
      borderColor: "border-green-500/50",
      tutorials: 95,
      difficulty: "Beginner",
      description: "General Purpose"
    },
    {
      name: "Java",
      icon: "☕",
      color: "from-red-500 to-orange-600",
      borderColor: "border-red-500/50",
      tutorials: 87,
      difficulty: "Intermediate",
      description: "Enterprise Apps"
    },
    {
      name: "PHP",
      icon: "🐘",
      color: "from-purple-500 to-pink-500",
      borderColor: "border-purple-500/50",
      tutorials: 62,
      difficulty: "Intermediate",
      description: "Server-Side Web"
    },
    {
      name: "C",
      icon: "⚙️",
      color: "from-gray-600 to-gray-800",
      borderColor: "border-gray-500/50",
      tutorials: 48,
      difficulty: "Advanced",
      description: "System Programming"
    },
    {
      name: "C++",
      icon: "🔧",
      color: "from-blue-600 to-indigo-700",
      borderColor: "border-blue-600/50",
      tutorials: 73,
      difficulty: "Advanced",
      description: "High Performance"
    },
    {
      name: "C#",
      icon: "🎮",
      color: "from-purple-600 to-violet-700",
      borderColor: "border-purple-600/50",
      tutorials: 65,
      difficulty: "Intermediate",
      description: "Game & App Dev"
    },
    {
      name: "React",
      icon: "⚛️",
      color: "from-cyan-500 to-blue-600",
      borderColor: "border-cyan-500/50",
      tutorials: 92,
      difficulty: "Intermediate",
      description: "UI Library"
    },
    {
      name: "Bootstrap",
      icon: "🅱️",
      color: "from-purple-600 to-indigo-600",
      borderColor: "border-purple-600/50",
      tutorials: 34,
      difficulty: "Beginner",
      description: "CSS Framework"
    },
    {
      name: "MySQL",
      icon: "🐬",
      color: "from-blue-500 to-teal-500",
      borderColor: "border-blue-500/50",
      tutorials: 41,
      difficulty: "Intermediate",
      description: "Relational Database"
    },
    {
      name: "jQuery",
      icon: "📜",
      color: "from-blue-400 to-cyan-500",
      borderColor: "border-blue-400/50",
      tutorials: 29,
      difficulty: "Beginner",
      description: "JavaScript Library"
    }
  ];

  const tutorialCategories = [
    {
      title: "Frontend Development",
      description: "Build stunning user interfaces and interactive web experiences",
      courses: [
        {
          title: "HTML & CSS Fundamentals",
          level: "Beginner",
          duration: "6 weeks",
          students: "12.5K",
          rating: 4.8,
          modules: 8,
          image: "🌐",
          topics: ["HTML5 Semantics", "CSS Grid & Flexbox", "Responsive Design", "Web Accessibility"]
        },
        {
          title: "Modern JavaScript ES6+",
          level: "Intermediate",
          duration: "8 weeks",
          students: "9.2K",
          rating: 4.9,
          modules: 12,
          image: "⚡",
          topics: ["ES6+ Features", "Async/Await", "DOM Manipulation", "API Integration"]
        },
        {
          title: "React Complete Guide",
          level: "Intermediate",
          duration: "10 weeks",
          students: "15.8K",
          rating: 4.9,
          modules: 15,
          image: "⚛️",
          topics: ["Components & Props", "Hooks & Context", "Redux State", "Performance Optimization"]
        }
      ]
    },
    {
      title: "Backend Development",
      description: "Master server-side programming and database management",
      courses: [
        {
          title: "Python Programming",
          level: "Beginner",
          duration: "7 weeks",
          students: "11.3K",
          rating: 4.7,
          modules: 10,
          image: "🐍",
          topics: ["Python Basics", "OOP Concepts", "File Handling", "Libraries & Modules"]
        },
        {
          title: "Node.js & Express",
          level: "Intermediate",
          duration: "9 weeks",
          students: "8.7K",
          rating: 4.8,
          modules: 11,
          image: "🟢",
          topics: ["Node.js Fundamentals", "Express Framework", "REST APIs", "Middleware & Auth"]
        },
        {
          title: "Database Design & SQL",
          level: "Intermediate",
          duration: "6 weeks",
          students: "7.4K",
          rating: 4.6,
          modules: 8,
          image: "🗄️",
          topics: ["SQL Queries", "Database Design", "Normalization", "Joins & Transactions"]
        }
      ]
    },
    {
      title: "Full Stack & Advanced",
      description: "Combine frontend and backend to build complete applications",
      courses: [
        {
          title: "Full Stack MERN",
          level: "Advanced",
          duration: "14 weeks",
          students: "6.9K",
          rating: 4.9,
          modules: 18,
          image: "🚀",
          topics: ["MongoDB", "Express.js", "React.js", "Node.js", "Deployment"]
        },
        {
          title: "System Design & Architecture",
          level: "Advanced",
          duration: "8 weeks",
          students: "5.2K",
          rating: 4.8,
          modules: 10,
          image: "🏗️",
          topics: ["Scalability", "Microservices", "Load Balancing", "Caching Strategies"]
        }
      ]
    }
  ];

  const features = [
    { 
      icon: Play, 
      title: "Interactive Coding", 
      description: "Write and run code directly in your browser",
      color: "text-blue-500"
    },
    { 
      icon: BookOpen, 
      title: "Step-by-Step Tutorials", 
      description: "Comprehensive lessons with real examples",
      color: "text-green-500"
    },
    { 
      icon: Users, 
      title: "Community Support", 
      description: "Learn with thousands of developers",
      color: "text-purple-500"
    },
    { 
      icon: Trophy, 
      title: "Earn Certificates", 
      description: "Showcase your skills with certificates",
      color: "text-yellow-500"
    },
  ];

  const stats = [
    { label: "Active Learners", value: "150K+", icon: Users },
    { label: "Video Tutorials", value: "800+", icon: Play },
    { label: "Coding Challenges", value: "500+", icon: Code },
    { label: "Success Rate", value: "94%", icon: TrendingUp }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft = scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      
      <div className="">
        </div>
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="text-primary font-mono text-sm">// Your Journey Starts Here</p>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Learn to <span className="gradient-text">Code</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Master programming with interactive tutorials, real-world projects, and expert guidance. 
            From your first line of code to building full applications.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
            <Button 
              size="lg" 
              className="glow-primary font-mono group"
              onClick={() => navigate("/javascriptIntroduction")}
            >
              <Code className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
              Start Learning Free
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="font-mono">
              <Play className="w-5 h-5 mr-2" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-700 delay-500">
            {stats.map((stat, index) => (
              <div key={index} className="glass-card p-4 rounded-xl hover:scale-105 transition-transform">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programming Languages Horizontal Scroll */}
      <section className="py-12 px-4 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Choose Your <span className="gradient-text">Language</span>
              </h2>
              <p className="text-muted-foreground">Start with any programming language that interests you</p>
            </div>
            <div className="hidden md:flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                className="rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                className="rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="relative">
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="grid lg:grid-cols-3 grid-cols-2 gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {programmingLanguages.map((lang, index) => (
                <div
                onClick={()=>navigate(`/${lang.name}`)}
                  key={index}
                  className="flex-shrink-0 w-full"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className={`glass-card p-6 rounded-2xl border-2 ${lang.borderColor} hover:border-primary/70 transition-all duration-300 cursor-pointer group/card hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 h-full`}>
                    <div className="fle items-start justify-between mb-4">
                      <div className={`text-5xl mb-2 group-hover/card:scale-110 transition-transform duration-300`}>
                        {lang.icon}
                      </div>
                      <span className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full font-mono">
                        {lang.difficulty}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2 group-hover/card:text-primary transition-colors">
                      {lang.name}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4">
                      {lang.description}
                    </p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <BookOpen className="w-4 h-4 mr-1" />
                        {lang.tutorials} Tutorials
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                        <span className="text-sm font-medium">4.8</span>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full font-mono group/btn"
                      variant="outline"
                    >
                      Start Learning
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Gradient overlays for scroll indication */}
            <div className="absolute left-0 top-0 bottom-4 w-20 bg-gradient-to-r from-background to-transparent pointer-events-none md:block hidden" />
            <div className="absolute right-0 top-0 bottom-4 w-20 bg-gradient-to-l from-background to-transparent pointer-events-none md:block hidden" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Learn <span className="gradient-text">With Us?</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to become a professional developer in one place
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-2xl text-center hover:border-primary/50 transition-all duration-300 group hover:scale-105 hover:shadow-xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-block p-4 rounded-2xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className={`w-8 h-8 ${feature.color} group-hover:scale-110 transition-transform`} />
                </div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tutorial Categories */}
      {tutorialCategories.map((category, catIndex) => (
        <section key={catIndex} className="py-12 px-4">
          <div className="container mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">
                {category.title.split(' ')[0]} <span className="gradient-text">{category.title.split(' ').slice(1).join(' ')}</span>
              </h2>
              <p className="text-muted-foreground text-lg">{category.description}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.courses.map((course, courseIndex) => (
                <div
                  key={courseIndex}
                  className="glass-card rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 group hover:scale-105 hover:shadow-2xl cursor-pointer"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-5xl">{course.image}</div>
                      <span className={`px-3 py-1 text-xs rounded-full font-mono ${
                        course.level === 'Beginner' ? 'bg-green-500/20 text-green-500' :
                        course.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-500' :
                        'bg-red-500/20 text-red-500'
                      }`}>
                        {course.level}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>

                    <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {course.duration}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {course.students}
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                        {course.rating}
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center text-sm text-muted-foreground mb-2">
                        <BookOpen className="w-4 h-4 mr-1" />
                        {course.modules} Modules
                      </div>
                    </div>

                    <div className="space-y-2 mb-6">
                      {course.topics.map((topic, i) => (
                        <div key={i} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full font-mono group/btn">
                      Enroll Now
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/10 to-transparent" />
        <div className="container mx-auto text-center relative z-10">
          <Award className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Start Your <span className="gradient-text">Coding Journey?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of learners who have transformed their careers through code. 
            Start learning today, completely free!
          </p>
          <Button size="lg" className="glow-primary font-mono text-lg group">
            <Code className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
            Begin Your Free Course
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .gradient-text {
          background: linear-gradient(135deg, hsl(var(--primary)) 0%, #a855f7 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .glow-primary {
          box-shadow: 0 0 20px hsla(var(--primary), 0.4);
        }
        .glow-primary:hover {
          box-shadow: 0 0 30px hsla(var(--primary), 0.6);
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in-from-bottom-4 {
          from { transform: translateY(1rem); }
          to { transform: translateY(0); }
        }
        @keyframes slide-in-from-bottom-6 {
          from { transform: translateY(1.5rem); }
          to { transform: translateY(0); }
        }
        @keyframes slide-in-from-bottom-8 {
          from { transform: translateY(2rem); }
          to { transform: translateY(0); }
        }
        @keyframes slide-in-from-bottom-10 {
          from { transform: translateY(2.5rem); }
          to { transform: translateY(0); }
        }
        @keyframes slide-in-from-bottom-12 {
          from { transform: translateY(3rem); }
          to { transform: translateY(0); }
        }
        .animate-in {
          animation-fill-mode: both;
        }
        .fade-in {
          animation-name: fade-in;
        }
        .slide-in-from-bottom-4 {
          animation-name: slide-in-from-bottom-4;
        }
        .slide-in-from-bottom-6 {
          animation-name: slide-in-from-bottom-6;
        }
        .slide-in-from-bottom-8 {
          animation-name: slide-in-from-bottom-8;
        }
        .slide-in-from-bottom-10 {
          animation-name: slide-in-from-bottom-10;
        }
        .slide-in-from-bottom-12 {
          animation-name: slide-in-from-bottom-12;
        }
      `}</style>
      <Footer/>
    </div>
  );
};

export default LearnToCodePage;