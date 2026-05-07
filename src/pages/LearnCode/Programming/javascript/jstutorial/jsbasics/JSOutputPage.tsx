import React, { useState } from 'react';

const HowJSWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [showAnimation, setShowAnimation] = useState(false);

  const steps = [
    {
      icon: "✍️",
      title: "You Write Code",
      description: "You write JavaScript code in a file or browser console",
      detail: "Example: console.log('Hello World!')"
    },
    {
      icon: "📖",
      title: "Browser Reads It",
      description: "Browser's JavaScript engine reads your code line by line",
      detail: "Like a teacher reading a student's answer"
    },
    {
      icon: "⚙️",
      title: "Engine Processes",
      description: "Engine converts your code into machine language",
      detail: "Translates human code to computer language"
    },
    {
      icon: "🎬",
      title: "Action Happens!",
      description: "Your web page comes to life with animations, updates, and interactions",
      detail: "✨ Magic happens on screen!"
    }
  ];

  const popularEngines = [
    { name: "V8", usedBy: "Google Chrome, Node.js", speed: "⚡⚡⚡⚡⚡" },
    { name: "SpiderMonkey", usedBy: "Firefox", speed: "⚡⚡⚡⚡" },
    { name: "JavaScriptCore", usedBy: "Safari", speed: "⚡⚡⚡⚡" },
    { name: "Chakra", usedBy: "Microsoft Edge (Legacy)", speed: "⚡⚡⚡" }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 bg-gradient-to-br from-slate-50 via-white to-indigo-50 min-h-screen">
      
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="inline-block bg-indigo-100 px-4 py-2 rounded-full mb-4">
          <span className="text-indigo-800 font-semibold">🎯 Behind the Scenes</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          How Does JavaScript Work?
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          No complex terms! Let's understand what happens when you write JavaScript code
        </p>
      </div>

      {/* Simple Explanation Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-12 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">🤔</span>
          <h2 className="text-2xl font-bold text-gray-800">In Simple Words...</h2>
        </div>
        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Imagine you're ordering food at a restaurant 🍕:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-yellow-50 p-4 rounded-lg text-center">
            <span className="text-2xl block mb-2">📝</span>
            <span className="font-semibold">You order</span>
            <p className="text-sm text-gray-600">(Write JavaScript)</p>
          </div>
          <div className="text-2xl text-center hidden md:block">→</div>
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <span className="text-2xl block mb-2">👨‍🍳</span>
            <span className="font-semibold">Chef reads order</span>
            <p className="text-sm text-gray-600">(Browser engine)</p>
          </div>
          <div className="text-2xl text-center hidden md:block">→</div>
          <div className="bg-green-50 p-4 rounded-lg text-center">
            <span className="text-2xl block mb-2">🍽️</span>
            <span className="font-semibold">You get food!</span>
            <p className="text-sm text-gray-600">(Web page updates)</p>
          </div>
        </div>
        <div className="bg-indigo-50 p-4 rounded-lg">
          <p className="text-gray-700">
            💡 <span className="font-semibold">That's JavaScript!</span> Your code is the order, 
            the browser's JavaScript engine is the chef, and the result is what you see on screen.
          </p>
        </div>
      </div>

      {/* Step-by-Step Process - Interactive */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          🔄 The 4-Step Journey of Your Code
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border-t-4 border-indigo-500"
              onMouseEnter={() => setActiveStep(index)}
              onMouseLeave={() => setActiveStep(null)}
            >
              <div className="text-5xl mb-4 text-center">{step.icon}</div>
              <h3 className="text-xl font-bold text-center mb-2 text-gray-800">
                Step {index + 1}: {step.title}
              </h3>
              <p className="text-gray-600 text-center mb-3">{step.description}</p>
              {activeStep === index && (
                <div className="mt-3 p-3 bg-indigo-50 rounded-lg animate-pulse">
                  <p className="text-sm text-indigo-800 font-mono">{step.detail}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Browser + Engine Deep Dive */}
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl">🌐</span>
          <h2 className="text-2xl font-bold text-gray-800">Your Browser: The Home of JavaScript</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Side - Browser Parts */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">🏠 Inside Your Browser</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <p className="font-semibold text-gray-800">HTML Parser</p>
                <p className="text-gray-600">Reads the structure (like skeleton)</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <p className="font-semibold text-gray-800">CSS Parser</p>
                <p className="text-gray-600">Handles styling (like clothes)</p>
              </div>
              <div className="border-l-4 border-indigo-500  bg-indigo-50 -ml-4 pl-8 py-2 rounded-r-lg">
                <p className="font-semibold text-indigo-800">💚 JavaScript Engine</p>
                <p className="text-gray-700">The brain! Makes everything alive and interactive</p>
              </div>
            </div>
          </div>

          {/* Right Side - Famous Engines */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">⚙️ Popular JavaScript Engines</h3>
            <div className="space-y-3">
              {popularEngines.map((engine, idx) => (
                <div key={idx} className="bg-gray-50 p-3 rounded-lg hover:bg-indigo-50 transition-colors">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-800">{engine.name}</span>
                    <span className="text-sm text-gray-600">{engine.speed}</span>
                  </div>
                  <p className="text-sm text-gray-600">Used by: {engine.usedBy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-gray-700">
            🚀 <span className="font-semibold">Fun Fact:</span> Google's V8 engine (used in Chrome) 
            is so fast that it can run millions of operations per second!
          </p>
        </div>
      </div>

      {/* Live Demo - See It In Action */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 md:p-8 mb-12 text-white">
        <div className="text-center mb-6">
          <span className="text-4xl">🎬</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2">See JavaScript in Action!</h2>
          <p className="text-indigo-100 mt-2">Click the button and watch magic happen</p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
          <div className="text-center mb-6">
            <div id="demo-message" className="text-2xl font-bold mb-4 text-yellow-300">
              {showAnimation ? "✨ BOOM! JavaScript Worked! ✨" : "👇 Click the button below 👇"}
            </div>
            <button
              onClick={() => setShowAnimation(!showAnimation)}
              className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all transform hover:scale-105 shadow-lg"
            >
              {showAnimation ? "Reset Magic" : "✨ Make Magic Happen ✨"}
            </button>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm">
            <p className="text-green-400">// This is what happens when you click the button:</p>
            <p className="text-blue-400 mt-2">
              {showAnimation ? (
                <>✅ <span className="text-white">Message updated!</span> <span className="text-yellow-400">// The DOM changed!</span></>
              ) : (
                <>⏳ <span className="text-white">Waiting for your click...</span> <span className="text-gray-500">// Event listener active</span></>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Behind the Scenes - Technical But Simple */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="text-3xl mb-3">🔧</div>
          <h3 className="text-xl font-bold mb-3 text-gray-800">Just-in-Time (JIT) Compilation</h3>
          <p className="text-gray-600 mb-3">
            Modern JS engines don't wait - they compile your code while it's running! 
            Like a sports commentator explaining the game as it happens.
          </p>
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="text-sm text-green-800">✅ Result: SUPER FAST execution!</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="text-3xl mb-3">♻️</div>
          <h3 className="text-xl font-bold mb-3 text-gray-800">Event Loop Magic</h3>
          <p className="text-gray-600 mb-3">
            JavaScript can multitask! While waiting for one thing, it does another. 
            Like cooking dinner while laundry runs in the background.
          </p>
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-blue-800">✅ Result: Apps feel fast and responsive!</p>
          </div>
        </div>
      </div>

      {/* Quick Quiz - Engage User */}
      <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-6 md:p-8 mb-12 border-2 border-green-200">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">🧠</span>
          <h2 className="text-2xl font-bold text-gray-800">Quick Check: Did You Get It?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg text-center">
            <p className="font-semibold text-gray-800">❓ What reads your JS code?</p>
            <p className="text-green-600 font-bold mt-2">💡 JavaScript Engine!</p>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <p className="font-semibold text-gray-800">❓ Where does JS live?</p>
            <p className="text-green-600 font-bold mt-2">💡 Inside your Browser!</p>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <p className="font-semibold text-gray-800">❓ Is JS fast?</p>
            <p className="text-green-600 font-bold mt-2">💡 SUPER FAST! ⚡</p>
          </div>
        </div>
      </div>

      {/* Why This Matters */}
      <div className="text-center bg-white rounded-xl p-8 shadow-lg">
        <div className="text-4xl mb-4">🎯</div>
        <h2 className="text-2xl font-bold mb-3 text-gray-800">You Don't Need to Know EVERYTHING</h2>
        <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
          Here's the secret: Even senior developers don't know how the engine works 100%! 
          Just understand the basics, and you're ready to build amazing things.
        </p>
        <div className="inline-flex items-center gap-2 bg-indigo-100 px-6 py-3 rounded-full">
          <span>🚀</span>
          <span className="font-semibold text-indigo-800">You're ready to start coding!</span>
          <span>💪</span>
        </div>
      </div>
    </div>
  );
};

export default HowJSWorks;