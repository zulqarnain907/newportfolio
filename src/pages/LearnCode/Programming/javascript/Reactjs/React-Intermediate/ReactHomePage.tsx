import React from 'react';
import { 
  Code, 
  Trophy, 
  Star, 
  TrendingUp,
  CheckCircle,
  PlayCircle,
  BookOpen,
  Target,
  Zap,
  ArrowRight,
  Component,
  Shield,
  Rocket,
  Globe,
  Layers,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// ============================================================================
// TYPES
// ============================================================================

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
}

interface Stat {
  value: string;
  label: string;
  icon: React.ElementType;
}

interface Module {
  title: string;
  topics: string[];
  color: string;
}

interface Project {
  name: string;
  description: string;
  tech: string[];
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ReactHomePage: React.FC = () => {
  const navigate = useNavigate();

  const features: Feature[] = [
    { icon: Component, title: "Components Based", description: "Learn modern component architecture with hooks" },
    { icon: Zap, title: "React Hooks", description: "useState, useEffect, useContext and more" },
    { icon: Rocket, title: "Real Projects", description: "Build 10+ real-world applications" },
    { icon: Globe, title: "Modern React", description: "React 18+ with latest features" },
    { icon: Layers, title: "State Management", description: "Redux, Context API, Zustand" },
    { icon: Shield, title: "Best Practices", description: "Industry standard coding patterns" },
  ];

  const stats: Stat[] = [
    { value: "100+", label: "Coding Examples", icon: Code },
    { value: "4+", label: "Real Projects", icon: Trophy },
    { value: "100%", label: "Job Ready", icon: Target },
  ];

  const modules: Module[] = [
    {
      title: "React Fundamentals",
      topics: ["JSX Deep Dive", "Components & Props", "State & Lifecycle", "Handling Events", "Conditional Rendering", "Lists & Keys"],
      color: "bg-blue-500"
    },
    {
      title: "React Hooks",
      topics: ["useState", "useEffect", "useContext", "useReducer", "useCallback", "Custom Hooks"],
      color: "bg-purple-500"
    },
    {
      title: "Advanced Concepts",
      topics: ["Context API", "Refs & Portals", "Error Boundaries", "Higher Order Components", "Render Props", "React.memo"],
      color: "bg-green-500"
    },
    {
      title: "State Management",
      topics: ["Redux Toolkit", "Zustand", "Context API", "React Query", "Recoil", "Jotai"],
      color: "bg-orange-500"
    },
    {
      title: "Routing & Navigation",
      topics: ["React Router v6", "Dynamic Routes", "Nested Routes", "Route Protection", "Lazy Loading", "Navigation Guards"],
      color: "bg-red-500"
    },
    {
      title: "Performance",
      topics: ["Code Splitting", "Memoization", "useCallback/useMemo", "Virtualization", "DevTools", "Performance Audit"],
      color: "bg-indigo-500"
    }
  ];

  const projects: Project[] = [
    {
      name: "E-Commerce App",
      description: "Full shopping cart with payment integration",
      tech: ["React", "Redux", "Stripe"]
    },
    {
      name: "Task Management",
      description: "Drag & drop dashboard with real-time updates",
      tech: ["React", "DnD Kit", "WebSocket"]
    },
    {
      name: "Social Media Clone",
      description: "Posts, likes, comments, and user profiles",
      tech: ["React", "Context API", "Firebase"]
    },
    {
      name: "Portfolio Builder",
      description: "Customizable portfolio with templates",
      tech: ["React", "Tailwind", "Framer Motion"]
    }
  ];

  const benefits = [
    "Learn from absolute zero to React expert",
    "Build production-ready applications",
    "Master hooks and functional components",
    "Understand state management deeply",
    "Learn testing with Jest & React Testing Library",
    "Get interview preparation guide",
    "Lifetime access to all content",
    "Certificate of completion"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-50 via-blue-50 to-purple-50" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 mb-6">
              Master React.js
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600 mt-2">
                Build Modern Web Apps
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto mb-8">
              The most complete React course. Learn hooks, state management, routing, and build
              real-world applications. From beginner to advanced - become a React expert.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <button
                onClick={() => navigate("/React/react-introduction")}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:shadow-lg transition-all transform hover:scale-105"
              >
                <PlayCircle className="w-5 h-5" />
                Start Learning Now
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 md:grid-cols-3 gap-6 lg:gap-8 max-w-3xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <Icon className="w-8 h-8 lg:w-10 lg:h-10 text-cyan-600 mx-auto mb-2" />
                    <div className="text-2xl lg:text-4xl font-bold text-cyan-600">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-slate-500 mt-1">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Why React Section */}
      <div className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <TrendingUp className="w-4 h-4" />
              Why React?
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              React is the Future of Web Development
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Used by Facebook, Instagram, Netflix, and thousands of companies worldwide.
              React skills are in high demand and pay premium salaries.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-cyan-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* What You'll Learn Section */}
      <div className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <BookOpen className="w-4 h-4" />
              Complete Curriculum
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need to Master React
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              From fundamentals to advanced patterns - we cover it all
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <div key={index} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all">
                <div className={`${module.color} px-4 py-3`}>
                  <h3 className="text-white font-semibold">{module.title}</h3>
                </div>
                <ul className="p-4 space-y-2">
                  {module.topics.map((topic, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Rocket className="w-4 h-4" />
              Real-World Projects
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Build Professional Projects
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Apply your learning by building real applications used by millions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{project.name}</h3>
                <p className="text-slate-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs bg-cyan-100 text-cyan-700 px-2 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16 lg:py-24 bg-gradient-to-r from-cyan-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Why Students Love This Course
              </h2>
              <p className="text-cyan-100 mb-6 text-lg">
                Join thousands of successful developers who started their React journey with us
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-white">
                    <CheckCircle className="w-5 h-5 text-green-300 shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 lg:p-8">
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">Complete Package</div>
                <div className="text-cyan-200 mb-6">Everything you need in one course</div>
                <div className="space-y-3 text-left text-white">
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> 50+ Hours of Video Content</div>
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> 100+ Coding Challenges</div>
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> 10+ Real Projects</div>
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> Interview Questions</div>
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> Resume Building Guide</div>
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> Lifetime Access</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Trusted by 100+ Developers
            </h2>
            <p className="text-lg text-slate-600">
              Here's what our students have to say about their learning experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-slate-600 mb-4">"This course took me from zero to React expert. The projects are amazing and the explanations are crystal clear!"</p>
              <div className="font-semibold text-slate-900">Sarah Johnson</div>
              <div className="text-sm text-slate-500">Frontend Developer at Google</div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-slate-600 mb-4">"The best React course I've ever taken. The instructor explains complex concepts in a very simple way."</p>
              <div className="font-semibold text-slate-900">Michael Chen</div>
              <div className="text-sm text-slate-500">Software Engineer at Amazon</div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-slate-600 mb-4">"Land my dream job thanks to this course. The portfolio projects really impressed the interviewers."</p>
              <div className="font-semibold text-slate-900">Priya Patel</div>
              <div className="text-sm text-slate-500">React Developer at Microsoft</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 py-16 lg:py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Become a React Expert?
          </h2>
          <p className="text-xl text-cyan-100 mb-8">
            Join thousands of developers who have accelerated their careers with React
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button 
              onClick={() => navigate("/React/react-introduction")}
              className="bg-white text-cyan-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center gap-2"
            >
              <PlayCircle className="w-5 h-5" />
              Start Learning Now
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            © 2024 React Mastery Course | Complete React.js Learning Path
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReactHomePage;