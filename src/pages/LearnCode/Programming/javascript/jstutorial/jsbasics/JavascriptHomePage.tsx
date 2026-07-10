// JavascriptTutorialsHomePage.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const JavascriptTutorialsHomePage: React.FC = () => {
    const navigate = useNavigate()
  const [email, setEmail] = useState("");

  const sidebarSections = [
    {
      title: "JavaScript Basics",
      items: [
        "JS HOME",
        "JS Introduction",
        "Why Learn JavaScript?",
        "JS Setup",
        "JS Output",
        "JS Statements",
        "JS Syntax",
        "JS Comments",
        "JS Variables",
        "JS Let",
        "JS Const",
        "JS Data Types",
        "JS Operators",
        "JS Typeof"
      ]
    },
    {
      title: "JavaScript Core Concepts",
      items: [
        "JS Strings",
        "JS String Methods",
        "JS Template Literals",
        "JS Numbers",
        "JS BigInt",
        "JS Booleans",
        "JS Math",
        "JS Random",
        "JS Dates",
        "JS If Else",
        "JS Switch",
        "JS Loops",
        "JS Break & Continue"
      ]
    },
    {
      title: "Functions in JavaScript",
      items: [
        "Function Basics",
        "Function Parameters",
        "Return Statement",
        "Arrow Functions",
        "Callback Functions",
        "Function Call",
        "Apply",
        "Bind",
        "Closures"
      ]
    },
    {
      title: "Arrays & Objects",
      items: [
        "JS Arrays",
        "Array Methods",
        "Array Iteration",
        "Array Sort",
        "Objects",
        "Object Methods",
        "Destructuring",
        "Spread Operator",
        "Rest Parameters"
      ]
    },
    {
      title: "DOM Manipulation",
      items: [
        "DOM Introduction",
        "Selecting Elements",
        "Changing HTML",
        "Changing CSS",
        "Events",
        "Event Listener",
        "Forms",
        "DOM Navigation",
        "Create Elements",
        "Remove Elements",
        "Animations"
      ]
    },
    {
      title: "Asynchronous JavaScript",
      items: [
        "Synchronous vs Async",
        "Callbacks",
        "Promises",
        "Async/Await",
        "setTimeout",
        "setInterval",
        "Event Loop"
      ]
    },
    {
      title: "Web APIs",
      items: [
        "Fetch API",
        "Local Storage",
        "Session Storage",
        "History API",
        "Geolocation API",
        "Web Workers",
        "Cookies"
      ]
    },
    {
      title: "OOP in JavaScript",
      items: [
        "Classes",
        "Constructor",
        "Methods",
        "Inheritance",
        "Static Methods",
        "Prototype"
      ]
    },
    {
      title: "JavaScript Projects",
      items: [
        "Counter App",
        "Calculator",
        "Todo App",
        "Weather App",
        "Quiz App",
        "Digital Clock",
        "Notes App"
      ]
    },
    {
      title: "JavaScript Interview Preparation",
      items: [
        "JS Interview Questions",
        "Hoisting",
        "Closures Questions",
        "this Keyword",
        "Event Loop Questions",
        "Promises Questions",
        "DOM Questions",
        "Coding Challenges"
      ]
    }
  ];

  const totalTopics = sidebarSections.reduce((acc, section) => acc + section.items.length, 0);
  const totalSections = sidebarSections.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <span className="text-sm font-semibold">🎯 Complete JavaScript Course 2024</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Master JavaScript From Zero to Hero
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              The most comprehensive JavaScript tutorial series with {totalTopics}+ topics, 
              real-world projects, and interview preparation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button  onClick={()=>navigate("/javascript/js-introduction")}
              className="px-8 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                🚀 Start Learning Now
              </button>
              <button className="px-8 py-3 bg-transparent border-2 border-white rounded-lg font-semibold hover:bg-white/10 transition-all duration-200">
                📺 Watch Preview
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-3xl font-bold text-yellow-600">{totalSections}+</div>
            <div className="text-gray-600 mt-2">Comprehensive Sections</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-3xl font-bold text-yellow-600">{totalTopics}+</div>
            <div className="text-gray-600 mt-2">In-Depth Topics</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-3xl font-bold text-yellow-600">10+</div>
            <div className="text-gray-600 mt-2">Real-World Projects</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-3xl font-bold text-yellow-600">100+</div>
            <div className="text-gray-600 mt-2">Interview Questions</div>
          </div>
        </div>
      </div>

      {/* Why Choose This Tutorial */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose This JavaScript Tutorial?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join over 50,000+ students who have mastered JavaScript through our structured learning path
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">📚</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Structured Learning Path</h3>
            <p className="text-gray-600">
              From basics to advanced, follow a carefully designed curriculum that builds 
              your skills step by step. Perfect for beginners and intermediate developers.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">💼</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Job-Ready Skills</h3>
            <p className="text-gray-600">
              Learn what employers actually need. Our curriculum is based on real job 
              requirements and industry best practices.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">🎯</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Practical Projects</h3>
            <p className="text-gray-600">
              Build real-world applications like Todo Apps, Weather Apps, and more. 
              Create a portfolio that stands out.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">🤝</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Community Support</h3>
            <p className="text-gray-600">
              Join our Discord community of learners. Get your questions answered and 
              collaborate on projects.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">🔄</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Always Updated</h3>
            <p className="text-gray-600">
              Content is regularly updated with the latest ES2024 features and modern 
              JavaScript practices.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">📖</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Interview Prep</h3>
            <p className="text-gray-600">
              Special section dedicated to JavaScript interview questions and coding 
              challenges to help you land your dream job.
            </p>
          </div>
        </div>
      </div>

      {/* What You Will Learn - Curriculum Preview */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What You Will Learn
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A complete curriculum covering everything you need to become a JavaScript expert
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sidebarSections.slice(0, 6).map((section, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-3">
                    {idx === 0 && "📘"}
                    {idx === 1 && "🎯"}
                    {idx === 2 && "⚡"}
                    {idx === 3 && "📊"}
                    {idx === 4 && "🎨"}
                    {idx === 5 && "⏳"}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">{section.title}</h3>
                </div>
                <ul className="space-y-2">
                  {section.items.slice(0, 5).map((item, itemIdx) => (
                    <li key={itemIdx} className="text-sm text-gray-600 flex items-center">
                      <span className="text-yellow-500 mr-2">▹</span>
                      {item}
                    </li>
                  ))}
                  {section.items.length > 5 && (
                    <li className="text-sm text-yellow-600 font-semibold mt-2">
                      + {section.items.length - 5} more topics
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="text-yellow-600 font-semibold hover:text-yellow-700">
              View Full Curriculum →
            </button>
          </div>
        </div>
      </div>

      {/* Who Is This For? */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Who Is This Tutorial For?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xl">👶</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Absolute Beginners</h3>
              <p className="text-gray-600">No prior programming experience needed. Start from scratch!</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xl">💻</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Self-Taught Developers</h3>
              <p className="text-gray-600">Fill knowledge gaps and learn best practices.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xl">🎓</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">CS Students</h3>
              <p className="text-gray-600">Supplement your academic learning with practical skills.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-xl">👔</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Career Changers</h3>
              <p className="text-gray-600">Transition into web development with confidence.</p>
            </div>
          </div>
        </div>
      </div>

      {/* What You Can Build Section */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What You Can Build After This Course
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Master JavaScript and build real-world applications that solve actual problems
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Todo Apps", icon: "✅", color: "bg-green-100" },
              { name: "Weather Apps", icon: "🌤️", color: "bg-blue-100" },
              { name: "E-commerce Sites", icon: "🛒", color: "bg-purple-100" },
              { name: "Social Media Dashboards", icon: "📱", color: "bg-pink-100" },
              { name: "Games", icon: "🎮", color: "bg-red-100" },
              { name: "Portfolio Websites", icon: "🎨", color: "bg-yellow-100" },
              { name: "Chrome Extensions", icon: "🔌", color: "bg-gray-100" },
              { name: "Mobile Apps", icon: "📲", color: "bg-indigo-100" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition">
                <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <p className="font-semibold text-gray-900">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600">Join 50,000+ successful students</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-xl">👩‍💻</span>
              </div>
              <div className="ml-3">
                <p className="font-semibold text-gray-900">Sarah Johnson</p>
                <div className="flex text-yellow-400">★★★★★</div>
              </div>
            </div>
            <p className="text-gray-600">
              "This tutorial series is amazing! I went from knowing nothing about JavaScript 
              to building my own web apps in just 3 months. The structured approach really works!"
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-xl">👨‍💻</span>
              </div>
              <div className="ml-3">
                <p className="font-semibold text-gray-900">Michael Chen</p>
                <div className="flex text-yellow-400">★★★★★</div>
              </div>
            </div>
            <p className="text-gray-600">
              "The interview preparation section helped me crack my FAANG interview. 
              The coding challenges are spot-on with what tech companies ask."
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-xl">👨‍🎓</span>
              </div>
              <div className="ml-3">
                <p className="font-semibold text-gray-900">David Kumar</p>
                <div className="flex text-yellow-400">★★★★★</div>
              </div>
            </div>
            <p className="text-gray-600">
              "Best free JavaScript resource out there! The projects are practical and 
              the explanations are crystal clear. Highly recommended!"
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Master JavaScript?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Start your journey today and join thousands of developers who have transformed 
            their careers through our comprehensive tutorial series.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
            onClick={()=>navigate("/javascript/js-introduction")}
             className="px-8 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200">
              Start Learning Now - It's Free!
            </button>
          </div>

          <div className="max-w-md mx-auto">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email for updates"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800">
                Subscribe
              </button>
            </div>
            <p className="text-sm mt-2 text-white/80">Get free updates, new tutorials, and coding challenges!</p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Is this tutorial really free?</h3>
            <p className="text-gray-600">Yes! This complete JavaScript tutorial series is 100% free and always will be.</p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Do I need prior programming experience?</h3>
            <p className="text-gray-600">No! This tutorial starts from absolute basics and assumes no prior knowledge.</p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-2">How long will it take to complete?</h3>
            <p className="text-gray-600">Depending on your pace, you can complete the core curriculum in 4-6 weeks with daily practice.</p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Will I get a certificate?</h3>
            <p className="text-gray-600">Yes! Upon completing all modules and projects, you'll receive a certificate of completion.</p>
          </div>
        </div>
      </div>

      {/* Footer
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold text-black">JS</span>
              </div>
              <span className="text-xl font-bold">JavaScript Tutorials</span>
            </div>
            <p className="text-gray-400 mb-4">
              Your complete guide to mastering JavaScript from beginner to expert
            </p>
            <div className="flex justify-center space-x-6 mb-4">
              <a href="#" className="text-gray-400 hover:text-white">About</a>
              <a href="#" className="text-gray-400 hover:text-white">Contact</a>
              <a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white">Terms of Use</a>
            </div>
            <p className="text-gray-500 text-sm">© 2024 JavaScript Tutorials. All rights reserved.</p>
          </div>
        </div>
      </footer> */}
    </div>
  );
};

export default JavascriptTutorialsHomePage;