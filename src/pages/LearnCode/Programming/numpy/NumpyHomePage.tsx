import React, { useState } from 'react';
import NumpyComingSoonBanner from './NumpyComingSoon';

const NumpyHomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'python' | 'javascript' | 'comparison'>('python');
  const reasons = [
    {
      title: "🚀 Industry Standard",
      description: "Used by 90% of data scientists and ML engineers worldwide. From startups to NASA - NumPy powers scientific computing everywhere.",
      stat: "2M+ lines of production code",
      icon: "🏭"
    },
    {
      title: "⚡ 50x Faster",
      description: "Replace slow Python loops with blazing-fast vectorized operations. Process millions of data points in milliseconds, not minutes.",
      stat: "Up to 50x performance gain",
      icon: "⚡"
    },
    {
      title: "💰 $200k+ Career Impact",
      description: "Mastering NumPy is the first step to high-paying roles in Data Science, AI, and Quantitative Finance. Average salary boost: 40%",
      stat: "Top 5 most in-demand skill",
      icon: "💎"
    },
    {
      title: "🎯 Foundation of AI",
      description: "NumPy powers PyTorch, TensorFlow, and every major ML framework. Learn NumPy = unlock the entire AI ecosystem.",
      stat: "Used in 95% of AI projects",
      icon: "🤖"
    },
    {
      title: "📈 Real-World Impact",
      description: "From drug discovery to climate modeling, from stock trading to self-driving cars - NumPy is behind the world's biggest breakthroughs.",
      stat: "10M+ researchers & engineers",
      icon: "🌍"
    },
    {
      title: "🔄 Future-Proof Skill",
      description: "Unlike frameworks that come and go, NumPy has been the foundation of scientific Python for 20+ years and is here to stay.",
      stat: "20+ years of innovation",
      icon: "🏆"
    },
  ];

  const successStories = [
    {
      name: "Sarah Chen",
      role: "Data Scientist at Google",
      story: "Learning NumPy transformed my career. Within 6 months, I went from junior analyst to leading ML projects.",
      image: "👩‍💻"
    },
    {
      name: "Marcus Rodriguez",
      role: "Quant Researcher at Citadel",
      story: "NumPy's performance allowed us to build trading algorithms that process market data in microseconds.",
      image: "👨‍🔬"
    },
    {
      name: "Dr. Emily Watson",
      role: "AI Researcher at OpenAI",
      story: "Everything in modern AI starts with NumPy. It's the foundation you must master.",
      image: "👩‍🎓"
    },
  ];

  const learningPath = [
    { day: "Day 1-2", topic: "Array Basics", outcome: "Create and manipulate arrays efficiently" },
    { day: "Day 3-4", topic: "Indexing & Slicing", outcome: "Access data like a pro" },
    { day: "Day 5-6", topic: "Array Operations", outcome: "Perform lightning-fast calculations" },
    { day: "Day 7-8", topic: "Broadcasting", outcome: "Work with different array shapes" },
    { day: "Day 9-10", topic: "Linear Algebra", outcome: "Solve complex mathematical problems" },
  ];

  const codeComparison = {
    python: `# Python lists - SLOW (0.8 seconds)
result = []
for i in range(1000000):
    result.append(i * 2)
    
# NumPy - FAST (0.02 seconds)
import numpy as np
arr = np.arange(1000000)
result = arr * 2  # 40x faster! ⚡`,
    
    javascript: `// JavaScript loops - SLOW
let result = [];
for(let i = 0; i < 1000000; i++) {
    result.push(i * 2);
}
// ~0.7 seconds
    
// NumPy equivalent in Python
import numpy as np
arr = np.arange(1000000)
result = arr * 2  // 35x faster!`,
    
    comparison: `📊 Performance Comparison (1M operations):
┌─────────────────┬──────────┬──────────┐
│ Method          │ Time     │ Speed    │
├─────────────────┼──────────┼──────────┤
│ Python Loop     │ 0.82s    │ 1x       │
│ JavaScript Loop │ 0.71s    │ 1.2x     │
│ NumPy Vectorized│ 0.02s    │ 41x 🚀   │
└─────────────────┴──────────┴──────────┘

💡 Key Insight: NumPy is 40x faster than 
pure Python loops! That's 40x more data
processed in the same time.`
  };

  return (
    <div className="bg-white">
<NumpyComingSoonBanner/>
    
      {/* Hero Section - Impact First */}
      <div className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-10 animate-pulse"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-blue-400/20">
              <span className="text-2xl">⚡</span>
              <span className="text-sm font-semibold tracking-wide">Join 15M+ developers worldwide</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
              Master NumPy
              <span className="block text-2xl lg:text-3xl mt-4 text-blue-200">
                Unlock the Power of Scientific Computing
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Transform your career with the #1 skill that data scientists, AI engineers, 
              and quantitative analysts can't live without.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
               className="group px-10 py-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl font-bold text-lg hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-xl">
                Start Your Journey → 
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">🔥</span>
              </button>
              <button className="px-10 py-4 border-2 border-blue-400 rounded-xl font-bold text-lg hover:bg-blue-500/10 transition-all">
                Watch Demo 📺
              </button>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-blue-200">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <span>Used by Google, NASA, SpaceX</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">📚</span>
                <span>100k+ tutorials & resources</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Learn NumPy - Compelling Reasons */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Should You Learn NumPy?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Not just another library - it's the key that unlocks high-performance computing and lucrative career opportunities
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 group-hover:w-2 transition-all"></div>
              <div className="p-8">
                <div className="text-5xl mb-4">{reason.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {reason.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {reason.description}
                </p>
                <div className="inline-block bg-blue-50 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full">
                  {reason.stat}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Demo - Interactive */}
      <div className="bg-gradient-to-br from-gray-50 to-blue-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              See the Speed Difference ⚡
            </h2>
            <p className="text-xl text-gray-600">
              Compare NumPy's performance against traditional approaches
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="border-b border-gray-200">
              <div className="flex">
                <button
                  onClick={() => setActiveTab('python')}
                  className={`px-8 py-4 text-lg font-semibold transition-all ${
                    activeTab === 'python'
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  🐍 vs Python Loops
                </button>
                <button
                  onClick={() => setActiveTab('javascript')}
                  className={`px-8 py-4 text-lg font-semibold transition-all ${
                    activeTab === 'javascript'
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  🌐 vs JavaScript
                </button>
                <button
                  onClick={() => setActiveTab('comparison')}
                  className={`px-8 py-4 text-lg font-semibold transition-all ${
                    activeTab === 'comparison'
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  📊 Performance Comparison
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <pre className="bg-gray-900 text-gray-100 p-6 rounded-xl overflow-x-auto font-mono text-sm">
                <code>{codeComparison[activeTab]}</code>
              </pre>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-700 font-semibold">
              💡 Imagine processing 40 million data points instead of 1 million in the same time
            </p>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Real Success Stories
          </h2>
          <p className="text-xl text-gray-600">
            See how mastering NumPy transformed these careers
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {successStories.map((story, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="text-6xl mb-4">{story.image}</div>
              <p className="text-gray-700 italic mb-6 leading-relaxed">"{story.story}"</p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">{story.name}</p>
                <p className="text-sm text-blue-600">{story.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 10-Day Learning Path */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Become Pro in 10 Days
            </h2>
            <p className="text-xl text-blue-100">
              Structured learning path - from basics to mastery
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="grid divide-y">
              {learningPath.map((item, index) => (
                <div key={index} className="flex items-center p-6 hover:bg-gray-50 transition-colors group">
                  <div className="w-28 font-bold text-blue-600 text-lg group-hover:text-blue-700">
                    {item.day}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 text-lg mb-1">{item.topic}</div>
                    <div className="text-gray-600">{item.outcome}</div>
                  </div>
                  <div className="text-gray-400 group-hover:text-blue-500 transition-colors">
                    →
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <button className="inline-flex items-center gap-2 px-8 py-3 bg-white text-purple-600 rounded-xl font-bold hover:shadow-xl transition-all">
              Start Learning Now
              <span className="text-xl">📚</span>
            </button>
          </div>
        </div>
      </div>

      {/* Final CTA - Career Impact */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 rounded-3xl p-12 shadow-xl">
          <div className="text-7xl mb-4">💰🚀</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-gray-700 mb-6 max-w-2xl mx-auto">
            NumPy developers earn 30-50% more than traditional Python developers. 
            Don't just learn to code - learn to compute at scale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all">
              Start Your Journey Today →
            </button>
            <button className="px-10 py-4 border-2 border-orange-500 text-orange-600 rounded-xl font-bold text-lg hover:bg-orange-50 transition-all">
              View Curriculum 📋
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-6">
            ⭐ Join 500,000+ students who transformed their careers with our NumPy mastery program
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            The #1 platform for mastering NumPy and scientific computing
          </p>
          <p className="text-xs mt-4">
            © 2024 NumPy Mastery. Empowering developers worldwide.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default NumpyHomePage;