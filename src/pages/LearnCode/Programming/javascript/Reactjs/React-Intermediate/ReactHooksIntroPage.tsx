import { useState } from "react";
import { ChevronRight, ChevronLeft, Home, Play, Copy, Check, Zap } from "lucide-react";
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

const ReactHooksIntroPage = () => {
  const navigate = useNavigate();

  const whatAreHooks = `// Hooks = Special functions that let you "hook into" React features
// They let you use state and other React features in function components

// Before Hooks (React 16.7 and earlier):
// - Only class components could have state
// - Function components were "stateless"

// After Hooks (React 16.8+):
// - Function components can have state!
// - Reuse stateful logic between components
// - Better code organization`;

  const builtInHooks = `// React comes with several built-in hooks:

// 1. useState - Add state to your component
import { useState } from 'react';
const [count, setCount] = useState(0);

// 2. useEffect - Handle side effects (API calls, subscriptions)
import { useEffect } from 'react';
useEffect(() => { /* code */ });

// 3. useContext - Access context values
import { useContext } from 'react';
const value = useContext(MyContext);

// 4. useReducer - Complex state logic
import { useReducer } from 'react';
const [state, dispatch] = useReducer(reducer, initial);

// 5. useCallback - Memoize functions
// 6. useMemo - Memoize values
// 7. useRef - Access DOM elements
// 8. useLayoutEffect - Sync with DOM`;

  const hookRules = `// 🔴 RULE 1: Only call hooks at the TOP level
// ✅ CORRECT
function MyComponent() {
  const [count, setCount] = useState(0);
  useEffect(() => { /* ... */ });
  return <div>{count}</div>;
}

// ❌ WRONG - Don't call inside conditions/loops
function MyComponent() {
  if (condition) {
    const [count, setCount] = useState(0); // ERROR!
  }
}

// 🔴 RULE 2: Only call hooks from React functions
// ✅ CORRECT - From function components
function MyComponent() { useState(0); }

// ✅ CORRECT - From custom hooks
function useCustom() { useState(0); }

// ❌ WRONG - Don't call from regular JavaScript functions
function regularFunction() {
  useState(0); // ERROR!
}`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} /><ChevronRight size={12} /><span className="text-slate-600">React</span><ChevronRight size={12} /><span className="text-emerald-600 font-semibold">Hooks Intro</span>
          </div>
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Keys</button>
            <button onClick={() => navigate("/React/react-use-state")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">Tutorial</span>
              <span className="text-slate-400 text-xs">React › Hooks</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">Introduction to React Hooks</h1>
            <p className="text-slate-700 text-base leading-relaxed">Hooks let you use React features like state and lifecycle in function components. They make your code cleaner and more reusable.</p>
          </div>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />What are Hooks?</h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">Hooks are special functions that let you "hook into" React state and lifecycle features from function components. They were introduced in React 16.8 and changed how we write React code.</p>
              <CodeBlock code={whatAreHooks} language="jsx" />
              <InfoCard icon={Zap} iconBg="bg-yellow-100" iconColor="#d97706" title="Why Hooks?">
                Hooks solve many problems: they let you reuse stateful logic, organize components by logic instead of lifecycle methods, and use React without classes.
              </InfoCard>
            </div>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Built-in Hooks</h2>
            <p className="text-slate-500 text-sm mb-4">React provides many useful hooks out of the box:</p>
            <CodeBlock code={builtInHooks} language="jsx" />
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Hook Rules</h2>
            <CodeBlock code={hookRules} language="jsx" />
            <div className="bg-red-50 border-l-4 border-red-600 rounded-lg p-4 mt-4">
              <p className="text-red-800 text-sm leading-relaxed font-semibold">
                ⚠️ Breaking these rules will cause bugs! React uses the call order of hooks to associate state with each hook. Don't break this order.
              </p>
            </div>
          </section>
          <div className="flex justify-between items-center gap-4">
            <button onClick={() => navigate("/React/react-keys")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Previous</button>
            <button onClick={() => navigate("/React/react-use-state")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactHooksIntroPage;