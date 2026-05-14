import { useState } from "react";
import {

  Play,
  CheckCircle,
  Copy,
  Check,
  Zap,
  Globe,
  Layers,
  Users,
  Rocket,
  Briefcase,
  Heart,
  Star,
  Code,
  Smartphone,
  Cloud,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { NAV_BTN } from "./ReactES6";

// ─── Code Block Component ──────────────────────────────────────────────
function CodeBlock({ code, language = "jsx" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlight = (src: string) => {

    return src
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

      .replace(/(&lt;\/?[A-Za-z][A-Za-z0-9.]*)/g, '<span style="color:#e5c07b">$1</span>')

  };

  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 shadow-lg my-6">
      <div className="bg-gray-800 flex items-center justify-between px-4 py-2">
        <div className="flex gap-2 items-center">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
          <span className="ml-2 text-gray-400 text-xs font-mono">{language.toUpperCase()}</span>
        </div>
        <button
          onClick={copy}
          className="bg-gray-700 hover:bg-gray-600 text-gray-300 text-xs px-3 py-1 rounded-md transition flex items-center gap-1"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="bg-gray-900 p-6 overflow-x-auto">
        <pre className="text-gray-100 font-mono text-sm leading-relaxed m-0">
          <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />
        </pre>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────
const ReactIntroPage = () => {
  const navigate = useNavigate()
  const simpleComponent = `function WelcomeMessage() {
  return (
    <div className="greeting">
      <h1>Hello React Developer! 🚀</h1>
      <p>You're about to build amazing things!</p>
    </div>
  );
}

// Render it to the screen
ReactDOM.render(
  <WelcomeMessage />,
  document.getElementById('root')
);`;

  const counterExample = `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times ✨
    </button>
  );
}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Hero Section - Exciting & Engaging */}
      <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400 opacity-10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-16">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Rocket className="w-5 h-5" />
              <span className="text-sm font-semibold">Used by 2M+ websites worldwide</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              Welcome to React.js
              <span className="block text-2xl lg:text-3xl mt-4 text-blue-200">
                The Library for Web and Native User Interfaces
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Build amazing user interfaces that millions of people use every day — from Facebook and Instagram to Netflix and Airbnb.
            </p>
            

          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        
        {/* STATS SECTION - Social Proof */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {[
            { number: "20M+", label: "Weekly npm downloads", icon: <Download className="w-6 h-6" /> },
            { number: "100k+", label: "GitHub stars", icon: <Star className="w-6 h-6" /> },
            { number: "200+", label: "Fortune 500 companies", icon: <Briefcase className="w-6 h-6" /> },
            { number: "50M+", label: "Sites built with React", icon: <Globe className="w-6 h-6" /> },
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition">
              <div className="text-blue-600 mb-2 flex justify-center">{stat.icon}</div>
              <div className="text-2xl font-bold text-gray-800">{stat.number}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* WHY REACT SECTION - The BIG Question */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold mb-4">
              Why Learn React?
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              The #1 Skill Every Developer Needs in 2024
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              React isn't just another library — it's the key to unlocking high-paying jobs and building world-class applications
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Career Impact Card */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Boost Your Career</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                React developers earn <strong className="text-green-600">30-40% more</strong> than average frontend developers. With React skills, you're looking at:
              </p>
              <ul className="space-y-2 mb-6 text-gray-600">
                <li className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-green-600" /> Junior: $75k - $95k</li>
                <li className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-green-600" /> Mid-level: $100k - $140k</li>
                <li className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-green-600" /> Senior: $150k - $200k+</li>
              </ul>
              <div className="bg-white rounded-lg p-3 text-center">
                <span className="text-sm font-semibold text-gray-600">📍 150,000+ React jobs on LinkedIn right now</span>
              </div>
            </div>

            {/* What Companies Say Card */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200">
              <div className="text-5xl mb-4">🏢</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Trusted by Industry Leaders</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                The world's most successful companies chose React for their products:
              </p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {["Facebook", "Netflix", "Airbnb", "Uber", "Instagram", "WhatsApp", "Twitter", "Dropbox", "BBC"].map(company => (
                  <div key={company} className="text-xs font-semibold text-gray-700 bg-white/50 rounded px-2 py-1 text-center">
                    {company}
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <span className="text-sm text-gray-600">"React allows us to build fast, interactive UIs that our users love" — Netflix Engineering</span>
              </div>
            </div>
          </div>
        </div>

        {/* WHAT IS REACT - Clear Explanation */}
        <div className="mb-20">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-6">
              <h2 className="text-3xl font-bold text-white mb-2">So, What Exactly IS React?</h2>
              <p className="text-blue-100 text-lg">A simple definition that makes sense</p>
            </div>
            <div className="p-8">
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                <strong className="text-blue-600">React is a JavaScript library for building user interfaces</strong> — but that doesn't fully capture its power. Think of React as a <strong className="text-indigo-600">toolbox for creating interactive, fast, and reusable UI components</strong> that feel smooth and responsive.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 my-8">
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Layers className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">Component-Based</h4>
                  <p className="text-sm text-gray-600">Build encapsulated components that manage their own state</p>
                </div>
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Zap className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">Declarative</h4>
                  <p className="text-sm text-gray-600">Tell React what you want, it handles the updates efficiently</p>
                </div>
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Smartphone className="w-8 h-8 text-purple-600" />
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">Learn Once, Write Anywhere</h4>
                  <p className="text-sm text-gray-600">Web, mobile (React Native), and even VR with React 360</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 text-center">
                <p className="text-gray-700">
                  <strong className="text-blue-600">Simple analogy:</strong> React components are like LEGO blocks. You build small, reusable pieces, then assemble them into amazing structures. Each block works perfectly on its own and with others.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SEE REACT IN ACTION */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              See How Simple React Really Is
            </h2>
            <p className="text-xl text-gray-600">
              You don't need to be an expert to start building with React
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <CodeBlock code={simpleComponent} language="jsx" />
            <CodeBlock code={counterExample} language="jsx" />
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-3 bg-green-50 border border-green-200 rounded-full px-6 py-3">
              <Play className="w-5 h-5 text-green-600" />
              <span className="text-green-800 font-semibold">That's it! With just these few lines, you're already building React apps</span>
            </div>
          </div>
        </div>

        {/* BENEFITS THAT EXCITE */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              What Makes React So Exciting?
            </h2>
            <p className="text-xl text-gray-600">
              Features that developers absolutely love
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: <Zap className="w-6 h-6" />, color: "yellow", title: "Blazing Fast Performance", desc: "Virtual DOM makes updates lightning quick without manual optimization" },
              { icon: <Code className="w-6 h-6" />, color: "blue", title: "JSX - Write HTML in JavaScript", desc: "Mix markup and logic naturally - it feels like magic the first time" },
              { icon: <Users className="w-6 h-6" />, color: "green", title: "Huge Community Support", desc: "Stack Overflow answers, thousands of tutorials, and helpful developers worldwide" },
              { icon: <Rocket className="w-6 h-6" />, color: "purple", title: "Future-Proof Your Career", desc: "React isn't going anywhere - it's continuously evolving with industry needs" },
              { icon: <Heart className="w-6 h-6" />, color: "red", title: "Developer Experience First", desc: "Excellent tooling, hot reloading, and debugging tools make development joyful" },
              { icon: <Cloud className="w-6 h-6" />, color: "indigo", title: "Works with Everything", desc: "Integrate with any backend, any API, any existing project" },
            ].map((benefit, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all group">
                <div className={`w-12 h-12 bg-${benefit.color}-100 rounded-lg flex items-center justify-center mb-4 text-${benefit.color}-600 group-hover:scale-110 transition`}>
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SUCCESS STORIES */}
        <div className="mb-20 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Real Developers, Real Success
            </h2>
            <p className="text-gray-600">Join the thousands who transformed their careers with React</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Sarah K.", before: "Self-taught, struggling to find job", after: "React Developer at Google", salary: "$165k", quote: "Learning React was the best decision I ever made for my career" },
              { name: "Michael R.", before: "Backend developer feeling stuck", after: "Full-stack React Lead", salary: "$145k", quote: "React opened up so many opportunities I never knew existed" },
              { name: "Jessica T.", before: "Bootcamp graduate, 0 experience", after: "Frontend Engineer at Spotify", salary: "$135k", quote: "React was the skill that got me hired within 3 months" },
            ].map((story, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {story.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">{story.name}</div>
                    <div className="text-sm text-green-600 font-semibold">{story.salary}</div>
                  </div>
                </div>
                <p className="text-sm text-gray-500 line-through mb-2">❌ {story.before}</p>
                <p className="text-sm text-green-600 font-semibold mb-3">✅ {story.after}</p>
                <p className="text-gray-700 italic text-sm">"{story.quote}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* FINAL CTA - EXCITING CONCLUSION */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 32 }}>
                <button onClick={()=>navigate("/React/react-es6")}
                 className="nav-btn" style={{ ...NAV_BTN, background: "#059669", color: "#fff", border: "1.5px solid #059669", boxShadow: "0 2px 10px #05966940" }}>
                  Next <ChevronRight size={15} />
                </button>
              </div>
      </div>
    </div>
  );
};

function Download(props: any) {
  return <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
}

export default ReactIntroPage;