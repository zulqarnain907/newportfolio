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

const ReactListsPage = () => {
  const navigate = useNavigate();
 

  const basicMap = `// Rendering lists with map()
// The most common way to render lists in React

const numbers = [1, 2, 3, 4, 5];

// Map each number to a JSX element
const numberElements = numbers.map((number) => {
  return <li key={number}>{number}</li>;
});

// Inside render:
return <ul>{numberElements}</ul>;

// Or inline:
return (
  <ul>
    {numbers.map((number) => (
      <li key={number}>{number}</li>
    ))}
  </ul>
);`;

  const keysExplanation = `// Keys help React identify which items changed

// ✅ GOOD - unique key for each item
{items.map(item => (
  <li key={item.id}>{item.name}</li>
))}

// ✅ Use item ID if available
{users.map(user => (
  <UserCard key={user.id} user={user} />
))}

// ⚠️ OK - use index only if no unique ID
{items.map((item, index) => (
  <li key={index}>{item.name}</li>
))}

// ❌ BAD - never use random values
{items.map(item => (
  <li key={Math.random()}>{item.name}</li>
))}`;

  const listExample = `// Complete list example
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', done: true },
    { id: 2, text: 'Build project', done: false },
  ]);

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <input type="checkbox" checked={todo.done} />
          <span>{todo.text}</span>
        </li>
      ))}
    </ul>
  );
}

// Each list item needs a unique "key" prop`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} /><ChevronRight size={12} /><span className="text-slate-600">React</span><ChevronRight size={12} /><span className="text-emerald-600 font-semibold">Lists & Keys</span>
          </div>
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Conditional Rendering</button>
            <button onClick={() => navigate("/React/react-keys")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">Tutorial</span>
              <span className="text-slate-400 text-xs">React › Lists</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">Rendering Lists in React</h1>
            <p className="text-slate-700 text-base leading-relaxed">Learn how to display lists of data using JavaScript's map() method and why keys are important for performance.</p>
          </div>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />What are Lists in React?</h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">In React, you often need to show multiple items - like a list of todos, products, or posts. You use JavaScript's <code>map()</code> method to transform arrays into JSX elements.</p>
              <CodeBlock code={basicMap} language="jsx" />
              <InfoCard icon={Lightbulb} iconBg="bg-amber-100" iconColor="#d97706" title="Remember">
                Always include a <code>key</code> prop when rendering lists. Keys help React efficiently update the UI.
              </InfoCard>
            </div>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Understanding Keys</h2>
            <CodeBlock code={keysExplanation} language="jsx" />
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-4 mt-4">
              <p className="text-blue-800 text-sm leading-relaxed">
                <strong>Why keys matter:</strong> Keys help React identify which items changed, added, or removed. Without keys, React can't optimize re-renders, leading to performance issues and bugs.
              </p>
            </div>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />List Rendering Example</h2>
            <CodeBlock code={listExample} language="jsx" />
          </section>
          <div className="flex justify-between items-center gap-4">
            <button onClick={() => navigate("/React/react-conditional-rendering")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Previous</button>
            <button onClick={() => navigate("/React/react-keys")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactListsPage;