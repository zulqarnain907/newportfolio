import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  Copy,
  Check,
  Lightbulb,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// ============================================================================
// COMPONENTS
// ============================================================================

interface CodeBlockProps {
  code: string;
  language?: "bash" | "jsx" | "javascript";
}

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
          <button onClick={handleCopy} className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all duration-200 ${copied ? "bg-green-500/20 border-green-500/40 text-green-400" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"}`}>
            {copied ? <Check size={12} /> : <Copy size={12} />}{copied ? "Copied!" : "Copy"}
          </button>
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

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ReactConditionalRenderingPage = () => {
  const navigate = useNavigate();

  const basicIfElse = `// Simple if-else with ternary operator
function Greeting({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? (
        <h1>Welcome back!</h1>
      ) : (
        <h1>Please sign in.</h1>
      )}
    </div>
  );
}`;

  const logicalAnd = `// Using && operator - render if condition is true
function Notification({ hasMessages }) {
  return (
    <div>
      {hasMessages && <p>You have new messages!</p>}
      {hasMessages && <span className="badge">3</span>}
    </div>
  );
}

// If hasMessages is false, nothing renders`;

  const ifElseVariable = `// Store conditional JSX in a variable
function Greeting({ isLoggedIn }) {
  const greeting = isLoggedIn ? (
    <h1>Welcome back!</h1>
  ) : (
    <h1>Please sign in.</h1>
  );

  return <div>{greeting}</div>;
}`;

  const mapConditional = `// Conditional rendering with lists
function TodoList({ todos, filter }) {
  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.done;
    if (filter === 'active') return !todo.done;
    return true;
  });

  return (
    <ul>
      {filteredTodos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} /><ChevronRight size={12} /><span className="text-slate-600">React</span><ChevronRight size={12} /><span className="text-emerald-600 font-semibold">Conditional Rendering</span>
          </div>
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Events</button>
            <button onClick={() => navigate("/React/react-lists")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">Tutorial</span>
              <span className="text-slate-400 text-xs">React › Conditional Rendering</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">Conditional Rendering</h1>
            <p className="text-slate-700 text-base leading-relaxed">Learn how to show different UI based on conditions - like showing different content for logged-in vs guest users.</p>
          </div>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />What is Conditional Rendering?</h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">Conditional rendering means showing different UI based on conditions - like showing a "Welcome" message only when the user is logged in, or showing a "Sign In" button for guests.</p>
              <CodeBlock code={basicIfElse} language="jsx" />
            </div>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Using && Operator</h2>
            <CodeBlock code={logicalAnd} language="jsx" />
            <InfoCard icon={Lightbulb} iconBg="bg-amber-100" iconColor="#d97706" title="Pro Tip">
              Use && when you want to render something ONLY if a condition is true. If false, nothing renders.
            </InfoCard>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Storing Conditional JSX</h2>
            <CodeBlock code={ifElseVariable} language="jsx" />
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Conditional Lists</h2>
            <CodeBlock code={mapConditional} language="jsx" />
          </section>
          <div className="flex justify-between items-center gap-4">
            <button onClick={() => navigate("/React/react-events")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Previous</button>
            <button onClick={() => navigate("/React/react-lists")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactConditionalRenderingPage;