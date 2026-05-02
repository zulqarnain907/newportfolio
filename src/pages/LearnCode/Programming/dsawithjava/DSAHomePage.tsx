import React from 'react';
import { 
  Code, 
  Trophy, 
  Clock, 
  CheckCircle,
  PlayCircle,
  BookOpen,
  Users,
  Award,
  Target,

  Sparkles,
  ArrowRight,
  Database,
  Hash,
  Link,
 
  GitBranch,
  Brain,
  Cpu,
  BarChart3,
  ChevronRight,
  Layers
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DSAWithJavaHomePage: React.FC = () => {
  const navigate = useNavigate()
  const features = [
    { icon: BookOpen, title: "200+ Topics", description: "Comprehensive coverage from basics to advanced" },
    { icon: Code, title: "300+ Examples", description: "Real Java code examples with explanations" },
    { icon: Trophy, title: "500+ Practice Problems", description: "Curated problems with solutions" },
    { icon: Clock, title: "Self-Paced Learning", description: "Learn at your own pace, anytime anywhere" },
    { icon: Users, title: "Interview Focused", description: "Top FAANG interview questions included" },
    { icon: Award, title: "Certification", description: "Get certified after completing the course" },
  ];

  const stats = [
    { value: "200+", label: "Topics Covered", icon: BookOpen },
    { value: "500+", label: "Practice Problems", icon: Trophy },
    { value: "50+", label: "Hours of Content", icon: Clock },
    { value: "100%", label: "Job Ready", icon: Target },
  ];

  const categories = [
    { name: "Arrays & Strings", icon: Database, color: "bg-blue-500", topics: 25 },
    { name: "Linked Lists", icon: Link, color: "bg-green-500", topics: 15 },
    { name: "Stacks & Queues", icon: Layers, color: "bg-purple-500", topics: 18 },
    { name: "Recursion & DP", icon: Brain, color: "bg-red-500", topics: 30 },
    { name: "Trees & Graphs", icon: GitBranch, color: "bg-yellow-500", topics: 28 },
    { name: "Sorting & Searching", icon: BarChart3, color: "bg-indigo-500", topics: 22 },
    { name: "Bit Manipulation", icon: Hash, color: "bg-pink-500", topics: 12 },
    { name: "Advanced Topics", icon: Cpu, color: "bg-orange-500", topics: 20 },
  ];

  const benefits = [
    "Complete DSA curriculum with Java implementations",
    "Step-by-step explanations with visualizations",
    "Real-world coding problems from top tech companies",
    "Optimized solutions with complexity analysis",
    "Interview tips and tricks from industry experts",
    "Regular updates with latest interview patterns",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-50/50 to-blue-50/50" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Best Selling Course • 50,000+ Students Enrolled
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6">
              Master Data Structures & Algorithms
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                with Java
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
              The most comprehensive DSA course with Java. From absolute beginner to interview-ready.
              Learn from scratch, practice with 500+ problems, and crack your dream job.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <button
              onClick={()=>navigate("/DSA-with-java/Introduction-to-DSA")}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all transform hover:scale-105">
                <PlayCircle className="w-5 h-5" />
                Start Learning Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="inline-flex items-center gap-2 bg-white text-slate-700 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-slate-200 hover:border-purple-300 transition-all">
                <BookOpen className="w-5 h-5" />
                View Curriculum
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-purple-600">{stat.value}</div>
                  <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Why This Course is Best Section */}
      <div className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Trophy className="w-4 h-4" />
              Why This is the Best DSA Course
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Complete DSA Curriculum Like No Other
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We've designed the most comprehensive DSA course that covers everything you need
              to crack coding interviews at top tech companies.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Benefits List */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                  What Makes This Course Special?
                </h3>
                <p className="text-purple-100 mb-6">
                  Unlike other courses, we focus on building strong fundamentals with practical 
                  implementation in Java. Every concept is explained with real-world examples.
                </p>
                <div className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 text-white">
                      <CheckCircle className="w-5 h-5 text-green-300" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">Complete Package</div>
                  <div className="text-purple-200 mb-4">Everything you need in one place</div>
                  <div className="space-y-2 text-left text-white">
                    <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> 200+ Video Lectures</div>
                    <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> 500+ Coding Problems</div>
                    <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> 50+ Coding Interviews</div>
                    <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> Lifetime Access</div>
                    <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-300"/> Certificate of Completion</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Topics Covered Section */}
      <div className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <BookOpen className="w-4 h-4" />
              Comprehensive Curriculum
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need to Master DSA
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              From fundamental data structures to advanced algorithms - we've got you covered
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl p-4 border border-slate-200 hover:shadow-md transition-all">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${category.color} rounded-lg flex items-center justify-center`}>
                    <category.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{category.name}</h3>
                    <p className="text-xs text-slate-500">{category.topics} topics</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="text-purple-600 font-semibold hover:text-purple-700 inline-flex items-center gap-1">
              View Full Curriculum
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Sample Topics Preview */}
      <div className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              What You'll Learn
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A sneak peek into our comprehensive curriculum
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Core Topics */}
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border border-purple-100">
              <h3 className="text-lg font-bold text-purple-700 mb-4">📊 Core Fundamentals</h3>
              <ul className="space-y-2">
                {["Complexity Analysis", "Big O Notation", "Time & Space Complexity", "Best/Worst/Average Case"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border border-blue-100">
              <h3 className="text-lg font-bold text-blue-700 mb-4">🔢 Data Structures</h3>
              <ul className="space-y-2">
                {["Arrays & Strings", "Linked Lists", "Stacks & Queues", "Hash Tables", "Trees & Graphs", "Heaps"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 border border-green-100">
              <h3 className="text-lg font-bold text-green-700 mb-4">⚡ Algorithms</h3>
              <ul className="space-y-2">
                {["Sorting & Searching", "Recursion & Backtracking", "Dynamic Programming", "Greedy Algorithms", "Graph Algorithms", "Bit Manipulation"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 py-16 lg:py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Master DSA with Java?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of students who have successfully cracked interviews at top tech companies
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button 
            onClick={()=>navigate("/DSA-with-java/Introduction-to-DSA")}
            className="bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center gap-2">
              <PlayCircle className="w-5 h-5" />
              Start Learning Now - Free
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all inline-flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Download Curriculum PDF
            </button>
          </div>
          <p className="text-purple-200 text-sm mt-6">
            ✓ Lifetime access ✓ 30-day money-back guarantee ✓ Certificate on completion
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            © 2024 DSA with Java | Complete Data Structures & Algorithms Course
          </p>
        </div>
      </div>
    </div>
  );
};

export default DSAWithJavaHomePage;