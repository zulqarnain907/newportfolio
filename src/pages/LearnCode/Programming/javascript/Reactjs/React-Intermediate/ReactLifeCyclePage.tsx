import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Copy,
  Check,
  Play,
  Zap,
  RefreshCw,
  Trash2,
  Eye,
  ArrowDown,
  Info,
  BookOpen,
  AlertCircle,
} from "lucide-react";

// ─── Code Block ────────────────────────────────────────────────────────────────
function CodeBlock({ code, language = "jsx" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlight = (src: string) => {
    return src
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/(\/\/.*)/g, '<span class="text-green-400">$1</span>')
      .replace(/(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g, '<span class="text-amber-300">$&</span>')
      .replace(
        /\b(import|export|default|from|return|const|let|var|function|class|extends|new|if|else|for|while|of|in|async|await|true|false|null|undefined|useEffect|useState|componentDidMount|componentDidUpdate|componentWillUnmount|render)\b/g,
        '<span class="text-blue-400 font-semibold">$1</span>'
      )
      .replace(/(&lt;\/?[A-Za-z][A-Za-z0-9.]*)/g, '<span class="text-teal-300">$1</span>');
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl my-5">
      {/* Top bar */}
      <div className="bg-slate-800 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
          <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block" />
          <span className="w-3 h-3 rounded-full bg-green-400 inline-block" />
          <span className="ml-3 text-slate-400 text-xs font-mono uppercase tracking-widest">{language}</span>
        </div>
        <button
          onClick={copy}
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all duration-200 cursor-pointer
            ${copied
              ? "bg-green-500/20 border-green-500/40 text-green-400"
              : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
            }`}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code */}
      <div className="bg-slate-950 px-6 py-5 overflow-x-auto">
        <pre className="m-0 font-mono text-sm leading-7">
          <code
            className="text-slate-300"
            dangerouslySetInnerHTML={{ __html: highlight(code) }}
          />
        </pre>
      </div>

      {/* Try it */}
      <div className="bg-slate-900 border-t border-slate-700 px-4 py-2.5 flex justify-end">
        <button className="flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2 rounded-lg shadow-lg shadow-emerald-900/40 hover:opacity-90 transition-opacity cursor-pointer">
          <Play size={12} fill="white" /> Try it Yourself »
        </button>
      </div>
    </div>
  );
}

// ─── Phase Badge ────────────────────────────────────────────────────────────────
function PhaseBadge({ phase }: { phase: "mounting" | "updating" | "unmounting" }) {
  const map = {
    mounting: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    updating: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    unmounting: "bg-rose-500/15 text-rose-400 border-rose-500/30",
  };
  return (
    <span className={`text-xs font-bold px-3 py-1 rounded-full border uppercase tracking-wider ${map[phase]}`}>
      {phase}
    </span>
  );
}

// ─── Tip Box ────────────────────────────────────────────────────────────────────
function TipBox({ children, type = "info" }: { children: React.ReactNode; type?: "info" | "warning" | "success" }) {
  const map = {
    info: { bg: "bg-blue-950/50 border-blue-500/30", icon: <Info size={16} className="text-blue-400 shrink-0 mt-0.5" />, title: "💡 Good to Know" },
    warning: { bg: "bg-amber-950/50 border-amber-500/30", icon: <AlertCircle size={16} className="text-amber-400 shrink-0 mt-0.5" />, title: "⚠️ Watch Out" },
    success: { bg: "bg-emerald-950/50 border-emerald-500/30", icon: <Check size={16} className="text-emerald-400 shrink-0 mt-0.5" />, title: "✅ Best Practice" },
  };
  const { bg, icon, title } = map[type];
  return (
    <div className={`flex gap-3 p-4 rounded-xl border ${bg} my-5`}>
      {icon}
      <div>
        <p className="text-xs font-bold text-slate-300 mb-1 uppercase tracking-wider">{title}</p>
        <div className="text-sm text-slate-400 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

// ─── Method Card ────────────────────────────────────────────────────────────────
function MethodCard({
  name,
  phase,
  when,
  use,
  icon,
}: {
  name: string;
  phase: "mounting" | "updating" | "unmounting";
  when: string;
  use: string;
  icon: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const colors = {
    mounting: { border: "border-emerald-500/40", glow: "hover:shadow-emerald-900/30", icon: "bg-emerald-500/15 text-emerald-400" },
    updating: { border: "border-blue-500/40", glow: "hover:shadow-blue-900/30", icon: "bg-blue-500/15 text-blue-400" },
    unmounting: { border: "border-rose-500/40", glow: "hover:shadow-rose-900/30", icon: "bg-rose-500/15 text-rose-400" },
  };
  const c = colors[phase];

  return (
    <div
      className={`bg-slate-800/60 border ${c.border} rounded-xl p-4 cursor-pointer hover:shadow-lg ${c.glow} transition-all duration-200`}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center gap-3">
        <span className={`w-9 h-9 rounded-lg flex items-center justify-center ${c.icon}`}>{icon}</span>
        <div className="flex-1">
          <p className="font-bold text-white font-mono text-sm">{name}</p>
          <p className="text-slate-400 text-xs mt-0.5">{when}</p>
        </div>
        <PhaseBadge phase={phase} />
        <ChevronRight size={16} className={`text-slate-500 transition-transform duration-200 ${open ? "rotate-90" : ""}`} />
      </div>
      {open && (
        <div className="mt-3 pt-3 border-t border-slate-700">
          <p className="text-slate-300 text-sm leading-relaxed">
            <span className="text-slate-500 font-semibold">Use it for: </span>
            {use}
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────────
const ReactLifeCyclePage = () => {
  const [activeTab, setActiveTab] = useState<"class" | "hooks">("hooks");

  // ── Code Snippets ──────────────────────────────────────────────────────────

  const mountingCode = `import { useEffect, useState } from "react";

function MyComponent() {
  const [data, setData] = useState(null);

  // ✅ Runs ONCE when component appears on screen
  useEffect(() => {
    console.log("Component is now visible!");

    // Great place to fetch data from an API
    fetch("https://api.example.com/data")
      .then(res => res.json())
      .then(json => setData(json));
  }, []); // 👈 empty [] means "run only once"

  return <div>{data ? data.title : "Loading..."}</div>;
}`;

  const updatingCode = `import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // ✅ Runs every time 'count' changes
  useEffect(() => {
    console.log("Count changed to:", count);
    document.title = \`You clicked \${count} times\`;
  }, [count]); // 👈 [count] means "watch this value"

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}`;

  const unmountingCode = `import { useEffect } from "react";

function Timer() {
  useEffect(() => {
    // Start a timer when component appears
    const timer = setInterval(() => {
      console.log("Tick!");
    }, 1000);

    // ✅ CLEANUP — runs when component disappears
    return () => {
      clearInterval(timer); // Stop the timer!
      console.log("Timer cleaned up.");
    };
  }, []);

  return <div>I am timing things...</div>;
}`;

  const classCode = `import React from "react";

class MyComponent extends React.Component {

  // 1️⃣  MOUNTING — component just appeared
  componentDidMount() {
    console.log("I am now on the screen!");
    // Fetch data, set up subscriptions here
  }

  // 2️⃣  UPDATING — something changed
  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log("Count just changed!");
    }
  }

  // 3️⃣  UNMOUNTING — component is leaving
  componentWillUnmount() {
    console.log("Goodbye! Cleaning up...");
    // Cancel timers, clear subscriptions
  }

  render() {
    return <h1>Hello, Class Component!</h1>;
  }
}`;

  const fullExampleCode = `import { useState, useEffect } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🚀 MOUNT: fetch user when component loads
  // 🔄 UPDATE: re-fetch when userId changes
  useEffect(() => {
    setLoading(true);

    fetch(\`https://api.example.com/users/\${userId}\`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });

    // 🧹 CLEANUP: cancel if userId changes mid-fetch
    return () => {
      console.log("Cleaning up previous fetch...");
    };
  }, [userId]); // re-runs whenever userId changes

  if (loading) return <p>Loading user...</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}`;

  // ─── Section heading ──────────────────────────────────────────────────────
  const SectionHeading = ({ children }: { children: React.ReactNode }) => (
    <h2 className="flex items-center gap-3 text-xl font-extrabold text-white mb-4 mt-2">
      <span className="w-1 h-6 bg-emerald-400 rounded-full inline-block" />
      {children}
    </h2>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body, #root { font-family: 'Plus Jakarta Sans', sans-serif; background: #0b0f1a; }
        .font-mono { font-family: 'Fira Code', monospace; }
        .lifecycle-glow { box-shadow: 0 0 40px -10px rgba(16,185,129,0.15); }

        /* Phase line animation */
        @keyframes flow {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .flow-line {
          background: linear-gradient(90deg, #10b981, #3b82f6, #f43f5e, #10b981);
          background-size: 200% 100%;
          animation: flow 3s linear infinite;
        }
        .tab-active { border-bottom: 2px solid #10b981; }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <div className="max-w-3xl mx-auto px-5 py-10 pb-24">

          {/* ── Breadcrumb ─────────────────────────────────────────── */}
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <Home size={13} />
            <ChevronRight size={12} />
            <span>React</span>
            <ChevronRight size={12} />
            <span className="text-emerald-400 font-semibold">Lifecycle</span>
          </div>

          {/* ── Nav ────────────────────────────────────────────────── */}
          <div className="flex justify-between mb-8">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
              <ChevronLeft size={15} /> React HOME
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-emerald-600 bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500 transition-colors cursor-pointer shadow-lg shadow-emerald-900/30">
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* ── Hero ───────────────────────────────────────────────── */}
          <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-slate-900 to-slate-800 p-7 mb-8 lifecycle-glow">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
                Tutorial
              </span>
              <span className="text-slate-500 text-xs">React › Lifecycle</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white mb-3 leading-tight">
              React Component Lifecycle
            </h1>
            <p className="text-slate-400 text-base leading-relaxed">
              Every React component has a <span className="text-emerald-400 font-semibold">life</span> — it's born, it lives, and it dies.
              Understanding this lifecycle helps you control <strong className="text-white">when</strong> your code runs
              and avoid common bugs like memory leaks and stale data.
            </p>

            {/* Phase pills */}
            <div className="flex flex-wrap gap-3 mt-5">
              {[
                { label: "🟢 Mounting", sub: "Born", color: "bg-emerald-500/10 border-emerald-500/30 text-emerald-300" },
                { label: "🔵 Updating", sub: "Living", color: "bg-blue-500/10 border-blue-500/30 text-blue-300" },
                { label: "🔴 Unmounting", sub: "Gone", color: "bg-rose-500/10 border-rose-500/30 text-rose-300" },
              ].map((p) => (
                <div key={p.label} className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold ${p.color}`}>
                  {p.label}
                  <span className="text-xs opacity-60">({p.sub})</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Think of it like a plant ────────────────────────────── */}
          <section className="mb-8">
            <SectionHeading>Think of it like a plant 🌱</SectionHeading>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 text-slate-300 text-sm leading-relaxed">
              <p className="mb-3">
                Imagine you're planting a tree. The lifecycle of that tree is simple:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { emoji: "🌱", title: "Mounting", desc: "You plant the seed. The tree appears. You water it for the first time." },
                  { emoji: "🌳", title: "Updating", desc: "The tree grows. Each time it rains (data changes), it grows more leaves." },
                  { emoji: "🍂", title: "Unmounting", desc: "Autumn comes. The tree loses leaves and eventually is removed from the garden." },
                ].map((item) => (
                  <div key={item.title} className="bg-slate-900/60 rounded-xl p-4 border border-slate-700">
                    <div className="text-2xl mb-2">{item.emoji}</div>
                    <p className="font-bold text-white mb-1">{item.title}</p>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-slate-400">
                React components work the same way. They <strong className="text-white">appear</strong> on screen,
                they <strong className="text-white">update</strong> as data changes, and they
                <strong className="text-white"> disappear</strong> when no longer needed.
              </p>
            </div>
          </section>

          {/* ── Visual Lifecycle Flow ───────────────────────────────── */}
          <section className="mb-8">
            <SectionHeading>The 3 Phases at a Glance</SectionHeading>
            <div className="relative">
              {/* Flow line */}
              <div className="absolute left-6 top-8 bottom-8 w-0.5 flow-line rounded-full" />

              <div className="space-y-4 pl-14">
                {[
                  {
                    num: "1",
                    phase: "Mounting",
                    color: "text-emerald-400",
                    dot: "bg-emerald-400",
                    border: "border-emerald-500/30",
                    bg: "bg-emerald-500/5",
                    steps: ["Component is created", "JSX is rendered to the screen", "useEffect(() => {}, []) runs"],
                    emoji: "🚀",
                  },
                  {
                    num: "2",
                    phase: "Updating",
                    color: "text-blue-400",
                    dot: "bg-blue-400",
                    border: "border-blue-500/30",
                    bg: "bg-blue-500/5",
                    steps: ["State or props change", "Component re-renders with new data", "useEffect(() => {}, [value]) runs"],
                    emoji: "🔄",
                  },
                  {
                    num: "3",
                    phase: "Unmounting",
                    color: "text-rose-400",
                    dot: "bg-rose-400",
                    border: "border-rose-500/30",
                    bg: "bg-rose-500/5",
                    steps: ["Component is removed from the screen", "Cleanup function in useEffect runs", "Memory is freed"],
                    emoji: "🧹",
                  },
                ].map((item) => (
                  <div key={item.phase} className={`relative border ${item.border} ${item.bg} rounded-xl p-5`}>
                    {/* Dot on line */}
                    <div className={`absolute -left-9 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full ${item.dot} border-4 border-slate-950`} />
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{item.emoji}</span>
                      <div className="flex-1">
                        <p className={`font-extrabold text-base ${item.color} mb-2`}>
                          Phase {item.num}: {item.phase}
                        </p>
                        <ul className="space-y-1">
                          {item.steps.map((s) => (
                            <li key={s} className="flex items-center gap-2 text-sm text-slate-400">
                              <ArrowDown size={12} className="text-slate-600 shrink-0" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── Hooks vs Class tabs ─────────────────────────────────── */}
          <section className="mb-8">
            <SectionHeading>How to Use the Lifecycle</SectionHeading>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              React gives you two ways to work with the lifecycle. Most developers today use <strong className="text-white">Hooks</strong> — they're simpler and cleaner. Class components are the older way, but you might still see them in older projects.
            </p>

            {/* Tabs */}
            <div className="flex border-b border-slate-700 mb-5">
              {(["hooks", "class"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 text-sm font-bold capitalize transition-colors cursor-pointer
                    ${activeTab === tab ? "text-emerald-400 tab-active" : "text-slate-500 hover:text-slate-300"}`}
                >
                  {tab === "hooks" ? "⚡ Hooks (Modern)" : "📦 Class (Old Way)"}
                </button>
              ))}
            </div>

            {activeTab === "hooks" ? (
              <div>
                <p className="text-slate-400 text-sm mb-1">
                  With <strong className="text-white">Hooks</strong>, you use one simple function called <code className="bg-slate-800 text-emerald-300 px-1.5 py-0.5 rounded text-xs">useEffect</code> to handle all 3 lifecycle phases.
                </p>
                <TipBox type="success">
                  <strong className="text-white">useEffect</strong> is your best friend. It lets you run code when the component mounts, updates, or unmounts — all from one place!
                </TipBox>
              </div>
            ) : (
              <div>
                <p className="text-slate-400 text-sm mb-1">
                  With <strong className="text-white">Class Components</strong>, you use three separate methods — one for each phase.
                </p>
                <TipBox type="info">
                  You'll see class components in older codebases. Modern React prefers Hooks, but knowing class methods helps you read and maintain legacy code.
                </TipBox>
              </div>
            )}
          </section>

          {/* ── Phase 1: Mounting ───────────────────────────────────── */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl">🚀</span>
              <h2 className="text-xl font-extrabold text-white">Phase 1 — Mounting</h2>
              <PhaseBadge phase="mounting" />
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 mb-4">
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                <strong className="text-white">Mounting</strong> is when your component first appears on the screen.
                Think of it like opening a new app — the very first time it loads.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                This is the perfect time to:
              </p>
              <ul className="mt-2 space-y-1.5">
                {[
                  "📡 Fetch data from an API",
                  "⏱️ Start timers",
                  "🎧 Add event listeners",
                  "📊 Set up subscriptions (like live data)",
                ].map((item) => (
                  <li key={item} className="text-sm text-slate-400 flex items-center gap-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {activeTab === "hooks" ? (
              <>
                <p className="text-slate-500 text-sm mb-1">
                  👇 Pass an empty array <code className="bg-slate-800 text-amber-300 px-1 rounded">[]</code> as the second argument to run code only once on mount:
                </p>
                <CodeBlock code={mountingCode} language="jsx" />
                <TipBox type="info">
                  The <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">[]</code> at the end is called the <strong className="text-white">dependency array</strong>.
                  When it's empty, React says: "Run this effect only when the component first loads."
                </TipBox>
              </>
            ) : (
              <CodeBlock code={`componentDidMount() {
  // Runs once after the component appears
  console.log("Component mounted!");
  fetch("/api/data")
    .then(res => res.json())
    .then(data => this.setState({ data }));
}`} language="jsx" />
            )}
          </section>

          {/* ── Phase 2: Updating ───────────────────────────────────── */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl">🔄</span>
              <h2 className="text-xl font-extrabold text-white">Phase 2 — Updating</h2>
              <PhaseBadge phase="updating" />
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 mb-4">
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                <strong className="text-white">Updating</strong> happens every time something in your component changes —
                like a user clicking a button or new data arriving.
              </p>
              <p className="text-slate-400 text-sm">Use this phase to:</p>
              <ul className="mt-2 space-y-1.5">
                {[
                  "🔄 Re-fetch data when a filter changes",
                  "📊 Update a chart when new numbers arrive",
                  "🔔 Trigger notifications when state changes",
                  "🎯 Sync state with an external source",
                ].map((item) => (
                  <li key={item} className="text-sm text-slate-400">{item}</li>
                ))}
              </ul>
            </div>

            {activeTab === "hooks" ? (
              <>
                <p className="text-slate-500 text-sm mb-1">
                  👇 Add a value inside the array to watch it — your effect runs every time that value changes:
                </p>
                <CodeBlock code={updatingCode} language="jsx" />
                <TipBox type="warning">
                  If you forget the dependency array entirely, your effect runs <strong className="text-white">after every single render</strong>. This can cause infinite loops or slow your app down!
                </TipBox>
              </>
            ) : (
              <CodeBlock code={`componentDidUpdate(prevProps, prevState) {
  // Check what changed before running code
  if (prevState.count !== this.state.count) {
    console.log("Count changed:", this.state.count);
    document.title = "Count: " + this.state.count;
  }
}`} language="jsx" />
            )}
          </section>

          {/* ── Phase 3: Unmounting ─────────────────────────────────── */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl">🧹</span>
              <h2 className="text-xl font-extrabold text-white">Phase 3 — Unmounting</h2>
              <PhaseBadge phase="unmounting" />
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 mb-4">
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                <strong className="text-white">Unmounting</strong> is when your component leaves the screen.
                Maybe the user navigated to a different page, or a modal was closed.
              </p>
              <p className="text-slate-400 text-sm">
                You <strong className="text-white">must clean up</strong> after yourself to avoid <em className="text-rose-400">memory leaks</em>:
              </p>
              <ul className="mt-2 space-y-1.5">
                {[
                  "⏱️ Clear timers and intervals",
                  "🎧 Remove event listeners",
                  "📡 Cancel API requests",
                  "🔌 Disconnect sockets",
                ].map((item) => (
                  <li key={item} className="text-sm text-slate-400">{item}</li>
                ))}
              </ul>
            </div>

            {activeTab === "hooks" ? (
              <>
                <p className="text-slate-500 text-sm mb-1">
                  👇 <strong className="text-white">Return a function</strong> from your useEffect — React calls it automatically when the component leaves:
                </p>
                <CodeBlock code={unmountingCode} language="jsx" />
                <TipBox type="success">
                  The <strong className="text-white">return function</strong> inside useEffect is called the <em>cleanup function</em>. Always use it when you start something that needs to be stopped later.
                </TipBox>
              </>
            ) : (
              <CodeBlock code={`componentWillUnmount() {
  // Clean up before the component disappears
  clearInterval(this.timer);
  window.removeEventListener("resize", this.handleResize);
  console.log("Component unmounted. All clean!");
}`} language="jsx" />
            )}
          </section>

          {/* ── Quick reference methods ─────────────────────────────── */}
          <section className="mb-8">
            <SectionHeading>Lifecycle Methods Quick Reference</SectionHeading>
            <p className="text-slate-400 text-sm mb-4">Click any method to see what it's best used for 👇</p>

            <div className="space-y-3">
              <MethodCard
                name="useEffect(() => {}, [])"
                phase="mounting"
                when="Runs once after component appears"
                use="Fetching initial data from an API, setting up subscriptions, reading from localStorage, starting background timers"
                icon={<Zap size={16} />}
              />
              <MethodCard
                name="useEffect(() => {}, [value])"
                phase="updating"
                when="Runs every time 'value' changes"
                use="Re-fetching data when a filter changes, syncing to an external system, updating the document title, logging analytics"
                icon={<RefreshCw size={16} />}
              />
              <MethodCard
                name="return () => { cleanup }"
                phase="unmounting"
                when="Runs just before component is removed"
                use="Cancelling timers, removing event listeners, closing websocket connections, aborting in-flight API calls"
                icon={<Trash2 size={16} />}
              />
              <MethodCard
                name="componentDidMount()"
                phase="mounting"
                when="Class: runs once after first render"
                use="Same as useEffect with []. Fetch data, start timers, set up subscriptions"
                icon={<Eye size={16} />}
              />
              <MethodCard
                name="componentDidUpdate()"
                phase="updating"
                when="Class: runs after every re-render"
                use="Compare prevState / prevProps to decide if you need to do something. Always add an if-check to avoid infinite loops"
                icon={<RefreshCw size={16} />}
              />
              <MethodCard
                name="componentWillUnmount()"
                phase="unmounting"
                when="Class: runs just before component is removed"
                use="Same as the cleanup return in useEffect. Clear timers, remove listeners, cancel subscriptions"
                icon={<Trash2 size={16} />}
              />
            </div>
          </section>

          {/* ── Full Real-World Example ─────────────────────────────── */}
          <section className="mb-8">
            <SectionHeading>Real-World Example 🌍</SectionHeading>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              Here's a complete, real-world component that uses all 3 lifecycle phases together.
              It fetches a user's profile and updates when the user ID changes:
            </p>
            <CodeBlock code={fullExampleCode} language="jsx" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
              {[
                { badge: "🚀 Mount", desc: "Fetches user data when component loads for the first time" },
                { badge: "🔄 Update", desc: "Re-fetches automatically when userId prop changes" },
                { badge: "🧹 Cleanup", desc: "Cancels any pending work when switching users" },
              ].map((item) => (
                <div key={item.badge} className="bg-slate-800/60 border border-slate-700 rounded-xl p-3 text-center">
                  <p className="text-sm font-bold text-white mb-1">{item.badge}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Class vs Hooks comparison ───────────────────────────── */}
          <section className="mb-8">
            <SectionHeading>Class vs Hooks — Side by Side</SectionHeading>
            <p className="text-slate-400 text-sm mb-4">Both do the same thing. Hooks are just cleaner and shorter.</p>
            <CodeBlock code={classCode} language="jsx" />
            <TipBox type="info">
              <strong className="text-white">Should I use Hooks or Class components?</strong>
              <br />
              Always use <strong className="text-white">Hooks</strong> for new projects. They're simpler, more readable, and the official React recommendation. Class components are only needed if you're maintaining old code.
            </TipBox>
          </section>

          {/* ── Common Mistakes ─────────────────────────────────────── */}
          <section className="mb-8">
            <SectionHeading>Common Mistakes to Avoid 🚫</SectionHeading>
            <div className="space-y-3">
              {[
                {
                  mistake: "Missing dependency array",
                  code: "useEffect(() => { ... }) // no []",
                  problem: "Runs after every render — can cause infinite loops and performance issues",
                  fix: "Always add [] or [yourValue] as the second argument",
                },
                {
                  mistake: "Not cleaning up",
                  code: "setInterval(() => ..., 1000) // no cleanup",
                  problem: "The timer keeps running even after the component is gone — this is a memory leak",
                  fix: "Return clearInterval(...) from your useEffect",
                },
                {
                  mistake: "Missing dependency values",
                  code: "useEffect(() => { use(count) }, []) // count missing!",
                  problem: "Your effect uses 'count' but doesn't watch it, so it gets stale old values",
                  fix: "Add every variable you use inside the effect to the dependency array",
                },
              ].map((item) => (
                <div key={item.mistake} className="bg-slate-800/60 border border-rose-500/20 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-rose-400 text-lg shrink-0">❌</span>
                    <div className="flex-1">
                      <p className="font-bold text-white text-sm mb-1">{item.mistake}</p>
                      <code className="text-xs text-rose-300 bg-rose-500/10 px-2 py-1 rounded block mb-2">{item.code}</code>
                      <p className="text-xs text-slate-400 mb-1"><strong className="text-rose-300">Problem:</strong> {item.problem}</p>
                      <p className="text-xs text-slate-400"><strong className="text-emerald-300">Fix:</strong> {item.fix}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Quick Quiz ──────────────────────────────────────────── */}
          <section className="mb-8">
            <SectionHeading>Test Yourself 🧠</SectionHeading>
            <QuizSection />
          </section>

          {/* ── Summary Box ─────────────────────────────────────────── */}
          <section className="mb-8">
            <div className="bg-gradient-to-br from-emerald-950/60 to-slate-900 border border-emerald-500/20 rounded-2xl p-6">
              <h3 className="font-extrabold text-white text-lg mb-4 flex items-center gap-2">
                <BookOpen size={18} className="text-emerald-400" /> What You Learned
              </h3>
              <ul className="space-y-3">
                {[
                  { emoji: "🟢", text: "Mounting is when a component appears. Use useEffect with [] to run code once." },
                  { emoji: "🔵", text: "Updating is when state or props change. Use useEffect with [value] to react to changes." },
                  { emoji: "🔴", text: "Unmounting is when a component disappears. Return a cleanup function to avoid memory leaks." },
                  { emoji: "⚡", text: "Modern React uses Hooks (useEffect). Class methods like componentDidMount are the old way." },
                  { emoji: "🚫", text: "Always add a dependency array. Always clean up timers, listeners, and subscriptions." },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="text-lg leading-none">{item.emoji}</span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ── Bottom Nav ─────────────────────────────────────────── */}
          <div className="flex justify-between mb-10">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
              <ChevronLeft size={15} /> React HOME
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-emerald-600 bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500 transition-colors cursor-pointer shadow-lg shadow-emerald-900/30">
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* ── Cards ───────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">💻</div>
              <h3 className="font-extrabold text-white text-base mb-2">Practice Lifecycle</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                Hands-on exercises to cement what you just learned about component lifecycles.
              </p>
              <button className="flex items-center gap-2 text-xs font-bold text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors cursor-pointer">
                Start Practice →
              </button>
            </div>
            <div className="bg-gradient-to-br from-amber-950/40 to-slate-900 border border-amber-500/20 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">🎯</div>
              <h3 className="font-extrabold text-amber-100 text-base mb-2">Interview Questions</h3>
              <p className="text-amber-900/80 text-slate-400 text-sm mb-4 leading-relaxed">
                Top React lifecycle interview questions asked at top companies.
              </p>
              <button className="flex items-center gap-2 text-xs font-bold text-white bg-amber-600 px-4 py-2 rounded-lg hover:bg-amber-500 transition-colors cursor-pointer">
                Start Prep →
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

// ─── Quiz Component ──────────────────────────────────────────────────────────────
function QuizSection() {
  const questions = [
    {
      q: "You want to fetch data when a component loads for the first time. Which useEffect do you use?",
      options: [
        "useEffect(() => { fetch() })",
        "useEffect(() => { fetch() }, [])",
        "useEffect(() => { fetch() }, [data])",
      ],
      answer: 1,
      explanation: "Empty [] means 'run only on mount' — perfect for initial data fetching!",
    },
    {
      q: "Your component starts a setInterval timer. What happens if you DON'T clean it up?",
      options: [
        "Nothing, React cleans it automatically",
        "The timer stops when the component unmounts",
        "The timer keeps running forever — memory leak!",
      ],
      answer: 2,
      explanation: "Without cleanup, timers keep running in the background even when the component is gone. Always return clearInterval()!",
    },
    {
      q: "Which of these is the CORRECT way to run code when 'userId' changes?",
      options: [
        "useEffect(() => { fetchUser(userId) }, [])",
        "useEffect(() => { fetchUser(userId) }, [userId])",
        "useEffect(() => { fetchUser(userId) })",
      ],
      answer: 1,
      explanation: "[userId] tells React: 'Re-run this effect whenever userId changes.'",
    },
  ];

  const [answers, setAnswers] = useState<Record<number, number>>({});

  return (
    <div className="space-y-5">
      {questions.map((q, qi) => (
        <div key={qi} className="bg-slate-800/60 border border-slate-700 rounded-xl p-5">
          <p className="text-sm font-semibold text-white mb-3">
            Q{qi + 1}. {q.q}
          </p>
          <div className="space-y-2">
            {q.options.map((opt, oi) => {
              const selected = answers[qi] === oi;
              const revealed = answers[qi] !== undefined;
              const correct = oi === q.answer;
              let cls = "border-slate-600 text-slate-400 hover:border-slate-500 hover:text-slate-200";
              if (revealed && correct) cls = "border-emerald-500 bg-emerald-500/10 text-emerald-300";
              else if (revealed && selected && !correct) cls = "border-rose-500 bg-rose-500/10 text-rose-300";

              return (
                <button
                  key={oi}
                  disabled={revealed}
                  onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                  className={`w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all duration-150 cursor-pointer disabled:cursor-default ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {answers[qi] !== undefined && (
            <div className={`mt-3 text-xs p-3 rounded-lg ${answers[qi] === q.answer ? "bg-emerald-500/10 text-emerald-300" : "bg-rose-500/10 text-rose-300"}`}>
              {answers[qi] === q.answer ? "✅ Correct! " : "❌ Not quite. "}
              {q.explanation}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ReactLifeCyclePage;