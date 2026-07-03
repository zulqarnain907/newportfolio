import { useState } from "react";
import { ChevronRight, ChevronLeft, Home, Play, Copy, Check, AlertTriangle, Lightbulb } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface CodeBlockProps { code: string; language?: "bash" | "jsx" | "javascript"; }

const CodeBlock = ({ code, language = "jsx" }: CodeBlockProps) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const handleCopy = () => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const handleTryItYourself = () => { navigate("/all-compilers", { state: { code, language: "React JS" } }); };
  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl my-6">
      <div className="bg-slate-800 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500" /><div className="w-3 h-3 rounded-full bg-yellow-400" /><div className="w-3 h-3 rounded-full bg-green-400" /></div>
          <span className="text-xs text-slate-400 font-mono uppercase tracking-widest ml-2">{language}</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleCopy} className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all ${copied ? "bg-green-500/20 border-green-500/40 text-green-400" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"}`}>{copied ? <Check size={12} /> : <Copy size={12} />}{copied ? "Copied!" : "Copy"}</button>
          {language === "jsx" && <button onClick={handleTryItYourself} className="flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-500 px-3 py-1.5 rounded-md shadow-lg hover:opacity-90 transition-opacity"><Play size={12} fill="white" /> Try it Yourself »</button>}
        </div>
      </div>
      <div className="bg-slate-900 p-5 overflow-x-auto"><pre className="text-slate-300 font-mono text-sm leading-7 whitespace-pre-wrap break-words"><code>{code}</code></pre></div>
    </div>
  );
};

const InfoCard = ({ icon: Icon, iconBg, iconColor, title, children }: { icon: React.ElementType; iconBg: string; iconColor: string; title: string; children: React.ReactNode }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg">
    <div className="flex items-start gap-3">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg} flex-shrink-0`}><Icon size={20} color={iconColor} /></div>
      <div className="flex-1"><h3 className="font-bold text-base text-slate-900 mb-1.5">{title}</h3><div className="text-slate-600 text-sm leading-relaxed">{children}</div></div>
    </div>
  </div>
);

const ReactUseEffectPage = () => {
  const navigate = useNavigate();

  const basicEffect = `// useEffect - Run side effects in your component
// Side effects: API calls, subscriptions, DOM manipulation

import { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  // Runs after every render where count changes
  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  }, [count]); // Dependency array

  return (
    <button onClick={() => setCount(count + 1)}>
      Click me
    </button>
  );
}`;

  const noDeps = `// No dependency array - Runs after EVERY render
useEffect(() => {
  console.log('Component rendered');
});

// ⚠️ Can cause infinite loops if you update state!`;

  const emptyDeps = `// Empty dependency array - Runs ONCE after mount
useEffect(() => {
  console.log('Component mounted');
  fetchData();
}, []); // Empty array

// ✅ Perfect for:
// - Initial data fetching
// - Setting up subscriptions
// - One-time DOM updates`;

  const withDeps = `// With dependencies - Runs when deps change
useEffect(() => {
  document.title = \`User: \${username}\`;
}, [username]); // Runs when username changes

// ✅ Perfect for:
// - Syncing with props/state
// - Re-fetching when data changes
// - Updating based on dependencies`;

  const cleanupEffect = `// Cleanup function - Runs before component unmounts
useEffect(() => {
  const timer = setInterval(() => {
    console.log('Tick');
  }, 1000);

  // Cleanup function
  return () => {
    clearInterval(timer);
    console.log('Cleanup!');
  };
}, []);

// Use cleanup for:
// - Clearing timers
// - Canceling API requests
// - Removing event listeners`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} /><ChevronRight size={12} /><span className="text-slate-600">React</span><ChevronRight size={12} /><span className="text-emerald-600 font-semibold">useEffect</span>
          </div>
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> useState Deep Dive</button>
            <button onClick={() => navigate("/React/react-use-context")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">Tutorial</span>
              <span className="text-slate-400 text-xs">React › useEffect</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">useEffect Hook - Handling Side Effects</h1>
            <p className="text-slate-700 text-base leading-relaxed">useEffect lets you perform side effects in function components - things like data fetching, subscriptions, or DOM manipulation.</p>
          </div>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />What is useEffect?</h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">useEffect is a hook that lets you perform side effects in your components. Side effects are actions that happen outside of your component's render cycle.</p>
              <CodeBlock code={basicEffect} language="jsx" />
              <InfoCard icon={Lightbulb} iconBg="bg-amber-100" iconColor="#d97706" title="Remember">
                useEffect runs <strong>after</strong> the render is committed to the screen. Think of it as "after the UI updates".
              </InfoCard>
            </div>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Dependency Array</h2>
            <p className="text-slate-500 text-sm mb-4">The second argument to useEffect controls when it runs:</p>
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h4 className="font-bold text-slate-900 mb-2">No array - Runs every render</h4>
                <CodeBlock code={noDeps} language="jsx" />
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h4 className="font-bold text-slate-900 mb-2">Empty array [] - Runs once on mount</h4>
                <CodeBlock code={emptyDeps} language="jsx" />
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h4 className="font-bold text-slate-900 mb-2">With values [dep1, dep2] - Runs when deps change</h4>
                <CodeBlock code={withDeps} language="jsx" />
              </div>
            </div>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Cleanup Function</h2>
            <CodeBlock code={cleanupEffect} language="jsx" />
            <div className="flex items-start gap-2 bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
              <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-blue-800 text-sm">
                <strong>Cleanup is important!</strong> Always clean up subscriptions, timers, and event listeners to prevent memory leaks.
              </p>
            </div>
          </section>
          <div className="flex justify-between items-center gap-4">
            <button onClick={() => navigate("/React/react-use-state")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Previous</button>
            <button onClick={() => navigate("/React/react-use-context")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactUseEffectPage;