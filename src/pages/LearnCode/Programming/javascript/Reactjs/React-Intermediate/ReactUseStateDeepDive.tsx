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

const ReactUseStateDeepDive = () => {
  const navigate = useNavigate();

  const basicUseState = `// useState - The simplest way to add state
import { useState } from 'react';

function Counter() {
  // useState returns [currentValue, setterFunction]
  const [count, setCount] = useState(0); // 0 is initial value

  return (
    <button onClick={() => setCount(count + 1)}>
      You clicked {count} times
    </button>
  );
}`;

  const multipleState = `// Multiple useState hooks
function Profile() {
  const [name, setName] = useState('John');
  const [age, setAge] = useState(25);
  const [email, setEmail] = useState('john@example.com');

  // Each state variable is independent!
}`;

  const stateWithObjects = `// State with objects - Remember immutability!
const [user, setUser] = useState({
  name: 'John',
  age: 25,
  email: 'john@example.com'
});

// ✅ CORRECT - Create new object
const updateName = () => {
  setUser({
    ...user,        // Copy existing properties
    name: 'Jane'    // Override name
  });
};

// ❌ WRONG - Don't mutate directly
user.name = 'Jane'; // Never do this!`;

  const functionalUpdate = `// Functional update - When new state depends on old
const [count, setCount] = useState(0);

// ✅ CORRECT - Use function when new state depends on old
setCount(prevCount => prevCount + 1);

// This is safer for:
// - Multiple state updates
// - Async updates
// - When value might be stale

// ❌ WRONG - Using current value directly
setCount(count + 1); // May use stale value!`;

  const lazyInitialization = `// Lazy initialization - For expensive calculations
const [data, setData] = useState(() => {
  // This function runs ONLY on initial render
  const initialData = expensiveCalculation();
  return initialData;
});

// Benefit: Expensive calculation runs only once
// Not on every re-render!`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} /><ChevronRight size={12} /><span className="text-slate-600">React</span><ChevronRight size={12} /><span className="text-emerald-600 font-semibold">useState Deep Dive</span>
          </div>
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Hooks Intro</button>
            <button onClick={() => navigate("/React/react-use-effect")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">Tutorial</span>
              <span className="text-slate-400 text-xs">React › useState</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">useState Hook - Deep Dive</h1>
            <p className="text-slate-700 text-base leading-relaxed">Master the useState hook with advanced patterns and best practices for managing state in your React components.</p>
          </div>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Basic useState</h2>
            <CodeBlock code={basicUseState} language="jsx" />
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Multiple State Variables</h2>
            <CodeBlock code={multipleState} language="jsx" />
            <InfoCard icon={Lightbulb} iconBg="bg-amber-100" iconColor="#d97706" title="Tip">
              Use multiple useState calls when state variables are unrelated. This keeps your updates efficient and code readable.
            </InfoCard>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Updating Objects in State</h2>
            <CodeBlock code={stateWithObjects} language="jsx" />
            <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-amber-800 text-sm">
                <strong>Critical Rule:</strong> Never mutate state directly! Always create a new object/array and pass it to the setter.
              </p>
            </div>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Functional Updates</h2>
            <CodeBlock code={functionalUpdate} language="jsx" />
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Lazy Initialization</h2>
            <CodeBlock code={lazyInitialization} language="jsx" />
            <InfoCard icon={Lightbulb} iconBg="bg-green-100" iconColor="#16a34a" title="When to Use">
              Use lazy initialization when your initial state requires expensive computation (calculations, parsing JSON, reading localStorage).
            </InfoCard>
          </section>
          <div className="flex justify-between items-center gap-4">
            <button onClick={() => navigate("/React/react-hooks-intro")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Previous</button>
            <button onClick={() => navigate("/React/react-use-effect")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactUseStateDeepDive;