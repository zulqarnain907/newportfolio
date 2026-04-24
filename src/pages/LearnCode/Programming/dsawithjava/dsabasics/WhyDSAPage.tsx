import React from 'react';
import { 
  TrendingUp, 
  Brain, 
  Code, 
  Briefcase, 
  Zap,
  CheckCircle,
  ArrowRight,
  Star,
  Users,
  Target,
  Lightbulb,
  Rocket,
  DollarSign,
  Globe,
  HeartHandshake
} from 'lucide-react';

const WhyLearnDSAPage: React.FC = () => {
  const reasons = [
    {
      icon: Briefcase,
      title: "Crack Top Company Interviews",
      description: "Google, Amazon, Microsoft, and other top tech companies prioritize DSA in their interviews. Strong DSA skills increase your chances of getting hired by 80%.",
      color: "bg-blue-500",
      stats: "90% of FAANG interviews focus on DSA"
    },
    {
      icon: DollarSign,
      title: "Higher Salary Packages",
      description: "Developers with strong DSA skills earn 40-60% higher salaries compared to those who only know basic programming.",
      color: "bg-green-500",
      stats: "40-60% higher salary potential"
    },
    {
      icon: Brain,
      title: "Improves Problem-Solving Skills",
      description: "DSA trains your brain to think logically and break down complex problems into manageable pieces - a skill valuable in any career.",
      color: "bg-purple-500",
      stats: "Enhances logical thinking by 70%"
    },
    {
      icon: Code,
      title: "Write Efficient Code",
      description: "Understanding DSA helps you write code that runs faster and uses less memory. Your applications will perform better and scale smoothly.",
      color: "bg-orange-500",
      stats: "10-100x performance improvement"
    },
    {
      icon: Rocket,
      title: "Build Better Applications",
      description: "Real-world applications use data structures everywhere - databases, search engines, social media feeds, and more.",
      color: "bg-red-500",
      stats: "Used in 99% of real-world apps"
    },
    {
      icon: Globe,
      title: "Universal Programming Skill",
      description: "DSA concepts are language-agnostic. Once learned, you can apply them in any programming language - Java, Python, C++, or JavaScript.",
      color: "bg-indigo-500",
      stats: "Works across all languages"
    }
  ];

  const benefits = [
    {
      title: "Job Opportunities",
      items: ["FAANG Companies", "Top Product Based Companies", "Startups", "Remote Jobs Worldwide"],
      icon: Briefcase
    },
    {
      title: "Career Growth",
      items: ["Faster Promotions", "Technical Lead Roles", "Architect Positions", "Higher Responsibility"],
      icon: TrendingUp
    },
    {
      title: "Skills You Gain",
      items: ["Logical Thinking", "Problem Solving", "Code Optimization", "System Design Basics"],
      icon: Brain
    }
  ];

  const comparisons = [
    {
      bad: "Using nested loops for search",
      good: "Using Binary Search (O(log n))",
      difference: "10,000x faster for 1 million items"
    },
    {
      bad: "Storing data in unordered lists",
      good: "Using HashMaps for O(1) lookup",
      difference: "Reduces search time from 1 second to 0.001 seconds"
    },
    {
      bad: "Recalculating results repeatedly",
      good: "Using Dynamic Programming with memoization",
      difference: "Reduces exponential time to linear"
    },
    {
      bad: "Bubble Sort for large data",
      good: "Quick Sort or Merge Sort",
      difference: "Sorts 1M items in seconds vs hours"
    }
  ];

  const successStories = [
    {
      name: "Rajesh Kumar",
      role: "Software Engineer at Google",
      journey: "From Tier-3 college to Google",
      quote: "Learning DSA changed my life. I cracked Google in 6 months of dedicated practice."
    },
    {
      name: "Priya Sharma",
      role: "SDE at Amazon",
      journey: "Non-CS background to Amazon",
      quote: "DSA was the bridge between my non-CS background and my dream job at Amazon."
    },
    {
      name: "Amit Patel",
      role: "Tech Lead at Microsoft",
      journey: "5 promotions in 7 years",
      quote: "Strong DSA foundation helped me solve complex problems and grow faster in my career."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4" />
            Why Every Developer Must Learn DSA
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Why Learn Data Structures & Algorithms?
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto">
            The #1 skill that separates average developers from exceptional ones
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Introduction */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <HeartHandshake className="w-4 h-4" />
            The Truth About DSA
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            DSA is NOT Just for Interviews
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            While DSA is crucial for interviews, its real value lies in making you a better programmer. 
            It teaches you how to think, optimize, and build scalable solutions.
          </p>
        </div>

        {/* 6 Core Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all group">
              <div className={`w-14 h-14 ${reason.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <reason.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{reason.title}</h3>
              <p className="text-slate-600 mb-3">{reason.description}</p>
              <div className="bg-blue-50 rounded-lg px-3 py-2 mt-2">
                <p className="text-sm font-semibold text-blue-700">📊 {reason.stats}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Real-World Impact Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 lg:p-12 mb-20 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Real-World Impact of DSA
            </h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              See how choosing the right data structure or algorithm changes everything
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {comparisons.map((comp, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">❌</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium mb-2">{comp.bad}</p>
                    <div className="text-green-300 text-sm">✅ {comp.good}</div>
                    <div className="mt-2 text-xs text-blue-200">💡 {comp.difference}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Benefits Breakdown */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 border border-slate-200">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{benefit.title}</h3>
              <ul className="space-y-2">
                {benefit.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* When You Need DSA Section */}
        <div className="bg-slate-100 rounded-2xl p-8 mb-20">
          <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 text-center mb-8">
            You Need DSA When...
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-4 text-center">
              <Zap className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <p className="font-semibold text-slate-900">Your app is slow</p>
              <p className="text-xs text-slate-500">Optimize performance</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <p className="font-semibold text-slate-900">Scaling to millions</p>
              <p className="text-xs text-slate-500">Handle large data</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <Target className="w-8 h-8 text-red-500 mx-auto mb-2" />
              <p className="font-semibold text-slate-900">Coding interviews</p>
              <p className="text-xs text-slate-500">Get your dream job</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <Brain className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <p className="font-semibold text-slate-900">Complex problems</p>
              <p className="text-xs text-slate-500">Solve efficiently</p>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Success Stories
            </h2>
            <p className="text-lg text-slate-600">
              Real people who transformed their careers with DSA
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {successStories.map((story, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-6 border border-slate-200">
                <div className="flex items-center gap-1 mb-4">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                </div>
                <p className="text-slate-600 italic mb-4">"{story.quote}"</p>
                <div className="border-t border-slate-200 pt-3">
                  <p className="font-bold text-slate-900">{story.name}</p>
                  <p className="text-sm text-blue-600">{story.role}</p>
                  <p className="text-xs text-slate-500">{story.journey}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">90%</div>
            <div className="text-sm text-slate-600">Top companies test DSA</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">₹25-40LPA</div>
            <div className="text-sm text-slate-600">Average DSA expert salary</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">50K+</div>
            <div className="text-sm text-slate-600">DSA job openings daily</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-sm text-slate-600">Interview essential skill</div>
          </div>
        </div>

        {/* Myth Buster Section */}
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-8 mb-20">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="w-8 h-8 text-orange-500" />
            <h2 className="text-2xl font-bold text-slate-900">Common Myths Busted</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <p className="font-semibold text-red-600 mb-1">❌ "I'll never use DSA in real work"</p>
              <p className="text-sm text-slate-600">✅ Every scalable application uses DSA - databases, search, caches, and more.</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <p className="font-semibold text-red-600 mb-1">❌ "Only for FAANG interviews"</p>
              <p className="text-sm text-slate-600">✅ Even startups and product companies test DSA for engineering roles.</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <p className="font-semibold text-red-600 mb-1">❌ "Too difficult to learn"</p>
              <p className="text-sm text-slate-600">✅ With structured learning and practice, anyone can master DSA.</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <p className="font-semibold text-red-600 mb-1">❌ "Only for CS graduates"</p>
              <p className="text-sm text-slate-600">✅ Many non-CS grads have cracked top companies with DSA skills.</p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-10 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Master DSA?
          </h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Start your journey today. Learn DSA with Java and transform your career.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all inline-flex items-center gap-2">
            Start Learning Now
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-blue-200 text-sm mt-4">
            ⭐ Trusted by 50,000+ students ⭐
          </p>
        </div>
      </div>

      {/* Simple Footer */}
      <div className="bg-slate-900 text-white py-6">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            © 2024 DSA with Java | Master Data Structures & Algorithms
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhyLearnDSAPage;