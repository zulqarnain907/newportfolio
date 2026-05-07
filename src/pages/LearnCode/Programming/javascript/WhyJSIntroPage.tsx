import React, { useState } from 'react';

const WhyJSPage: React.FC = () => {
  const [activeFact, setActiveFact] = useState<number | null>(null);

  const funFacts = [
    { emoji: "🚀", fact: "JavaScript runs on 98% of all websites worldwide!" },
    { emoji: "💼", fact: "JS developers earn 20-30% more than average developers" },
    { emoji: "🌍", fact: "Over 12 million developers use JavaScript globally" },
    { emoji: "🎮", fact: "You can build games, apps, and even AI with JavaScript!" }
  ];

  const careerPaths = [
    { title: "Frontend Developer", salary: "$85K - $150K", icon: "🎨" },
    { title: "Full Stack Developer", salary: "$90K - $160K", icon: "⚡" },
    { title: "React/Next.js Expert", salary: "$95K - $175K", icon: "⚛️" },
    { title: "Node.js Backend Dev", salary: "$90K - $165K", icon: "🖥️" }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10 bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen">
      
      {/* Hero Section with Energy */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full mb-4">
          <span className="text-2xl">🔥</span>
          <span className="font-semibold text-yellow-800">Most Popular Programming Language 2024</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          Why You'll LOVE JavaScript! ❤️
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          The only language that runs everywhere — websites, servers, mobile apps, robots, and even in space! 🛸
        </p>
      </div>

      {/* Exciting Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-xl transition-all border-b-4 border-blue-500">
          <div className="text-3xl mb-2">🌐</div>
          <div className="text-2xl font-bold text-blue-600">98%</div>
          <div className="text-sm text-gray-600">of websites use JS</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-xl transition-all border-b-4 border-green-500">
          <div className="text-3xl mb-2">📦</div>
          <div className="text-2xl font-bold text-green-600">2M+</div>
          <div className="text-sm text-gray-600">npm packages</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-xl transition-all border-b-4 border-purple-500">
          <div className="text-3xl mb-2">⏱️</div>
          <div className="text-2xl font-bold text-purple-600">10 mins</div>
          <div className="text-sm text-gray-600">to build first app</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-xl transition-all border-b-4 border-orange-500">
          <div className="text-3xl mb-2">💼</div>
          <div className="text-2xl font-bold text-orange-600">500K+</div>
          <div className="text-sm text-gray-600">job openings</div>
        </div>
      </div>

      {/* What You Can Build - Interactive Grid */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8   text-gray-800">
          ✨ What Can You Build with JavaScript? ✨
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { emoji: "🎮", title: "Epic Games", desc: "3D games, interactive stories, multiplayer worlds", color: "from-red-500 to-orange-500" },
            { emoji: "📱", title: "Mobile Apps", desc: "Instagram, Uber, WhatsApp - all use JavaScript!", color: "from-blue-500 to-cyan-500" },
            { emoji: "🤖", title: "AI & Bots", desc: "Chatbots, machine learning, computer vision", color: "from-purple-500 to-pink-500" },
            { emoji: "🚀", title: "Space Tech", desc: "NASA uses JS for spaceship interfaces", color: "from-indigo-500 to-purple-500" },
            { emoji: "🏦", title: "Banking Apps", desc: "PayPal, Netflix, Amazon web apps", color: "from-green-500 to-emerald-500" },
            { emoji: "🎨", title: "Creative Coding", desc: "Animations, art, music, video editing", color: "from-yellow-500 to-orange-500" },
          ].map((item, i) => (
            <div 
              key={i}
              className="group bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{item.emoji}</div>
              <h3 className="text-xl font-bold mb-2  text-gray-800">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
              <div className={`mt-4 h-1 w-12 bg-gradient-to-r ${item.color} rounded-full group-hover:w-full transition-all`}></div>
            </div>
          ))}
        </div>
      </div>

      {/* Career Opportunities */}
      <div className="mb-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold text-center mb-2">💰 High-Paying Career Paths</h2>
        <p className="text-center text-blue-100 mb-8">Average US salaries (2024)</p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {careerPaths.map((path, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center hover:bg-white/20 transition-all">
              <div className="text-3xl mb-2">{path.icon}</div>
              <div className="font-bold text-lg">{path.title}</div>
              <div className="text-green-300 font-semibold mt-1">{path.salary}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Fun Facts - Interactive */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">🎯 Did You Know?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {funFacts.map((fact, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 cursor-pointer transition-all hover:shadow-lg"
              onMouseEnter={() => setActiveFact(index)}
              onMouseLeave={() => setActiveFact(null)}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{fact.emoji}</span>
                <span className="text-gray-800 font-medium">{fact.fact}</span>
              </div>
              {activeFact === index && (
                <div className="mt-3 text-green-600 text-sm animate-pulse">
                  ⭐ That's amazing, right?!
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Start Demo */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-8 mb-12 border-2 border-yellow-200">
        <div className="text-center mb-6">
          <span className="text-4xl">⚡</span>
          <h2 className=" text-gray-800">Try JavaScript Right Now!</h2>
          <p className="text-gray-600">Open your browser's console (F12) and paste this:</p>
        </div>
        <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm mb-4">
          <code>
            console.log("🎉 I'm learning JavaScript and it's AWESOME!");
          </code>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <p className="text-sm text-gray-700">
            💡 <strong>Pro tip:</strong> You can already run JavaScript in this browser! 
            No installation needed. How cool is that?
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-white rounded-2xl p-8 shadow-xl">
        <div className="text-6xl mb-4">🚀</div>
        <h2 className="text-3xl font-bold mb-4 text-gray-900">Ready to Start Your JavaScript Journey?</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Join millions of developers who started with zero experience and now build amazing things!
          Your first "Hello World" is just 5 minutes away.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 px-8 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg">
            ✅ Start Learning Now (It's Free!)
          </button>
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-8 rounded-xl font-semibold transition-all">
            🎥 Watch Intro Video
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-6">
          No prior coding experience needed • 100% hands-on • Build real projects
        </p>
      </div>
    </div>
  );
};

export default WhyJSPage;