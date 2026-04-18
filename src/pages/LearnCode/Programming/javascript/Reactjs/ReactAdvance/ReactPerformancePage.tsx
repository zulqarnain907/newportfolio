import React, { useState, useCallback, useMemo } from "react";
import {
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  AlertTriangle,
  Info,
  CheckCircle2,
  XCircle,
  Zap,
  BarChart2,

  Eye,
  EyeOff,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// PRIMITIVES
// ─────────────────────────────────────────────────────────────────────────────
const CopyButton: React.FC<{ code: string }> = ({ code }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white text-xs transition-all"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
};

const CodeBlock: React.FC<{ filename: string; code: string }> = ({ filename, code }) => (
  <div className="rounded-xl overflow-hidden border border-gray-700 my-5 shadow-md">
    <div className="flex items-center justify-between px-4 py-2.5 bg-gray-800 border-b border-gray-700">
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/60" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <span className="w-3 h-3 rounded-full bg-green-500/60" />
        </div>
        <span className="text-xs font-mono text-gray-400 ml-1">{filename}</span>
      </div>
      <CopyButton code={code} />
    </div>
    <pre className="bg-gray-900 p-5 overflow-x-auto text-sm leading-7">
      <code className="font-mono text-gray-100 whitespace-pre">{code}</code>
    </pre>
  </div>
);

const SectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900 mt-12 mb-3">
    <span className="w-1 h-6 rounded-full bg-green-500 flex-shrink-0" />
    {children}
  </h2>
);

type CalloutType = "note" | "tip" | "warning";
const Callout: React.FC<{ type: CalloutType; children: React.ReactNode }> = ({ type, children }) => {
  const map = {
    note: {
      bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-800",
      icon: <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />, label: "Note",
    },
    tip: {
      bg: "bg-green-50", border: "border-green-200", text: "text-green-800",
      icon: <Lightbulb className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />, label: "Tip",
    },
    warning: {
      bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800",
      icon: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />, label: "Warning",
    },
  };
  const s = map[type];
  return (
    <div className={`flex items-start gap-3 ${s.bg} border ${s.border} rounded-xl px-4 py-3 my-4 text-sm ${s.text} leading-relaxed`}>
      {s.icon}
      <div><span className="font-semibold">{s.label}: </span>{children}</div>
    </div>
  );
};

const IC: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <code className="bg-gray-100 text-gray-800 text-[13px] font-mono px-1.5 py-0.5 rounded-md border border-gray-200">
    {children}
  </code>
);

const DoDont: React.FC<{ doCode: string; dontCode: string }> = ({ doCode, dontCode }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
    <div className="rounded-xl overflow-hidden border border-green-300 shadow-sm">
      <div className="flex items-center gap-2 px-4 py-2 bg-green-600">
        <CheckCircle2 className="w-4 h-4 text-white" />
        <span className="text-xs font-semibold text-white tracking-wide uppercase">Do</span>
      </div>
      <pre className="bg-gray-900 p-4 overflow-x-auto text-sm leading-7">
        <code className="font-mono text-green-300 whitespace-pre">{doCode}</code>
      </pre>
    </div>
    <div className="rounded-xl overflow-hidden border border-red-300 shadow-sm">
      <div className="flex items-center gap-2 px-4 py-2 bg-red-600">
        <XCircle className="w-4 h-4 text-white" />
        <span className="text-xs font-semibold text-white tracking-wide uppercase">Don't</span>
      </div>
      <pre className="bg-gray-900 p-4 overflow-x-auto text-sm leading-7">
        <code className="font-mono text-red-300 whitespace-pre">{dontCode}</code>
      </pre>
    </div>
  </div>
);

const ComparisonTable: React.FC<{ headers: string[]; rows: string[][] }> = ({ headers, rows }) => (
  <div className="overflow-x-auto my-5 rounded-xl border border-gray-200 shadow-sm">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-gray-50 border-b border-gray-200">
          {headers.map((h) => (
            <th key={h} className="px-4 py-3 text-left font-semibold text-gray-700">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {rows.map((row, i) => (
          <tr key={i} className="hover:bg-gray-50 transition-colors">
            {row.map((cell, j) => (
              <td key={j} className={`px-4 py-3 text-gray-700 ${j === 0 ? "font-mono text-xs text-green-700 font-semibold" : ""}`}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: RE-RENDER COUNTER DEMO
// ─────────────────────────────────────────────────────────────────────────────
let renderCountWithout = 0;
let renderCountWith = 0;

const ExpensiveChildWithout: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  renderCountWithout++;
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-red-50 border border-red-200 rounded-xl">
      <div>
        <p className="text-sm font-semibold text-red-800">Without React.memo</p>
        <p className="text-xs text-red-500 mt-0.5">Re-renders: <strong>{renderCountWithout}</strong> times</p>
      </div>
      <button onClick={onClick} className="text-xs px-3 py-1.5 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors">
        Click me
      </button>
    </div>
  );
};

const ExpensiveChildWith: React.FC<{ onClick: () => void }> = React.memo(({ onClick }) => {
  renderCountWith++;
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-green-50 border border-green-200 rounded-xl">
      <div>
        <p className="text-sm font-semibold text-green-800">With React.memo + useCallback</p>
        <p className="text-xs text-green-600 mt-0.5">Re-renders: <strong>{renderCountWith}</strong> times</p>
      </div>
      <button onClick={onClick} className="text-xs px-3 py-1.5 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors">
        Click me
      </button>
    </div>
  );
});

const RerenderDemo: React.FC = () => {
  const [parentCount, setParentCount] = useState(0);
  const [childCount, setChildCount] = useState(0);
  console.log(childCount);
  

  // Without useCallback — new function reference every render
  const handleClickWithout = () => setChildCount((c) => c + 1);

  // With useCallback — stable function reference
  const handleClickWith = useCallback(() => setChildCount((c) => c + 1), []);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <BarChart2 className="w-4 h-4 text-green-500" />
        <span className="text-sm font-bold text-gray-800">Live Demo: Re-render Counter</span>
        <span className="ml-auto text-xs text-gray-400">Click "Update Parent" and watch</span>
      </div>
      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-gray-700">Parent Component</p>
            <p className="text-xs text-gray-400 mt-0.5">Count: <strong>{parentCount}</strong></p>
          </div>
          <button
            onClick={() => setParentCount((c) => c + 1)}
            className="text-xs px-3 py-1.5 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            Update Parent
          </button>
        </div>
        <ExpensiveChildWithout onClick={handleClickWithout} />
        <ExpensiveChildWith onClick={handleClickWith} />
        <p className="text-xs text-gray-400 text-center leading-relaxed">
          Click "Update Parent" repeatedly — the red child re-renders every time, the green one does not.
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: USEMEMO COST VISUALIZER
// ─────────────────────────────────────────────────────────────────────────────
const MemoizedCalcDemo: React.FC = () => {
  const [count, setCount] = useState(5);
  const [unrelated, setUnrelated] = useState(0);
  const [showCalc, setShowCalc] = useState(true);

  // Simulate expensive calculation
  const expensiveResult = useMemo(() => {
    let sum = 0;
    for (let i = 1; i <= count * 1000; i++) sum += i;
    return sum;
  }, [count]);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Zap className="w-4 h-4 text-green-500" />
        <span className="text-sm font-bold text-gray-800">Live Demo: useMemo — Skipping Expensive Calculations</span>
      </div>
      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-green-50 border border-green-200 rounded-xl p-3">
            <p className="text-xs font-semibold text-green-700 mb-1">count (useMemo dependency)</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setCount((c) => Math.max(1, c - 1))} className="w-7 h-7 rounded-lg bg-green-500 text-white font-bold text-sm hover:bg-green-600 transition-colors flex items-center justify-center">−</button>
              <span className="text-2xl font-extrabold text-green-700 w-8 text-center">{count}</span>
              <button onClick={() => setCount((c) => Math.min(20, c + 1))} className="w-7 h-7 rounded-lg bg-green-500 text-white font-bold text-sm hover:bg-green-600 transition-colors flex items-center justify-center">+</button>
            </div>
            <p className="text-xs text-green-600 mt-1">↑ Changing this re-runs calculation</p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3">
            <p className="text-xs font-semibold text-gray-600 mb-1">unrelated state</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setUnrelated((c) => c + 1)} className="w-7 h-7 rounded-lg bg-gray-400 text-white font-bold text-sm hover:bg-gray-500 transition-colors flex items-center justify-center">+</button>
              <span className="text-2xl font-extrabold text-gray-500 w-8 text-center">{unrelated}</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">↑ This does NOT re-run calculation</p>
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 font-mono mb-1">// useMemo result (sum of 1 to {count * 1000})</p>
            <p className="text-lg font-extrabold text-green-400 font-mono">{expensiveResult.toLocaleString()}</p>
          </div>
          <button onClick={() => setShowCalc(!showCalc)} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
            {showCalc ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
        </div>
        <p className="text-xs text-gray-400 text-center">
          Incrementing "unrelated" triggers a re-render but useMemo returns the cached result instantly.
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: PERFORMANCE TOOLS EXPLORER
// ─────────────────────────────────────────────────────────────────────────────
const ToolsExplorer: React.FC = () => {
  const [active, setActive] = useState<number | null>(null);
  const tools = [
    {
      name: "React.memo()",
      category: "Component",
      when: "Child receives same props but parent re-renders frequently",
      how: "Wraps a component — skips re-render if props are shallowly equal",
      cost: "Shallow prop comparison on every parent render",
      example: "const List = React.memo(({ items }) => <ul>...</ul>);",
    },
    {
      name: "useCallback()",
      category: "Hook",
      when: "Passing a callback function as a prop to a memoized child",
      how: "Returns the same function reference across renders unless deps change",
      cost: "Memory to store the memoized function + dependency comparison",
      example: "const handle = useCallback(() => doSomething(id), [id]);",
    },
    {
      name: "useMemo()",
      category: "Hook",
      when: "Expensive computation that depends on specific values",
      how: "Caches the computed value — only recalculates when deps change",
      cost: "Memory to store result + dependency comparison",
      example: "const sorted = useMemo(() => [...items].sort(), [items]);",
    },
    {
      name: "React.lazy()",
      category: "Code Split",
      when: "Heavy components not needed on initial page load",
      how: "Dynamically imports the component — loads only when rendered",
      cost: "Network request on first render of the component",
      example: "const Chart = React.lazy(() => import('./Chart'));",
    },
    {
      name: "Suspense",
      category: "Code Split",
      when: "Paired with React.lazy() for code splitting",
      how: "Shows a fallback while lazy components load",
      cost: "Minimal — just a loading state wrapper",
      example: "<Suspense fallback={<Spinner />}><Chart /></Suspense>",
    },
    {
      name: "useTransition()",
      category: "Concurrent",
      when: "Slow state updates that block urgent UI interactions",
      how: "Marks an update as non-urgent — keeps UI responsive during it",
      cost: "Slightly delayed update; requires React 18+",
      example: "const [isPending, startTransition] = useTransition();",
    },
    {
      name: "useDeferredValue()",
      category: "Concurrent",
      when: "Expensive renders driven by fast-changing input (like search)",
      how: "Defers a value — shows stale UI while new value renders in background",
      cost: "Renders twice (once with old, once with new value); React 18+",
      example: "const deferredQuery = useDeferredValue(query);",
    },
    {
      name: "Virtualization",
      category: "List",
      when: "Rendering hundreds or thousands of list items",
      how: "Only renders items currently visible in the viewport",
      cost: "Library overhead; scroll position management",
      example: "import { FixedSizeList } from 'react-window';",
    },
  ];

  const categoryColor: Record<string, string> = {
    Component: "bg-green-100 text-green-700 border-green-200",
    Hook:      "bg-blue-100 text-blue-700 border-blue-200",
    "Code Split": "bg-purple-100 text-purple-700 border-purple-200",
    Concurrent: "bg-orange-100 text-orange-700 border-orange-200",
    List:      "bg-rose-100 text-rose-700 border-rose-200",
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Zap className="w-4 h-4 text-green-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: Performance Tools Explorer</span>
        <span className="ml-auto text-xs text-gray-400">Click any tool</span>
      </div>
      <div className="divide-y divide-gray-100">
        {tools.map((tool, i) => (
          <div key={tool.name} className="cursor-pointer" onClick={() => setActive(active === i ? null : i)}>
            <div className={`flex items-center gap-3 px-5 py-3 transition-colors ${active === i ? "bg-green-50" : "hover:bg-gray-50"}`}>
              <code className="text-xs font-mono font-bold text-green-700 w-40 flex-shrink-0">{tool.name}</code>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${categoryColor[tool.category]}`}>{tool.category}</span>
              <span className="text-xs text-gray-400 hidden sm:block truncate">{tool.when}</span>
            </div>
            {active === i && (
              <div className="px-5 pb-5 bg-green-50 border-t border-green-100 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                  {[
                    { label: "When to use", value: tool.when, color: "text-gray-700" },
                    { label: "How it works", value: tool.how, color: "text-gray-700" },
                    { label: "Cost", value: tool.cost, color: "text-amber-700" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="bg-white border border-gray-100 rounded-xl p-3">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{label}</p>
                      <p className={`text-xs leading-relaxed ${color}`}>{value}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-gray-900 rounded-xl px-4 py-3">
                  <code className="text-xs font-mono text-green-300">{tool.example}</code>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// QUIZ
// ─────────────────────────────────────────────────────────────────────────────
interface QuizQuestion { question: string; options: string[]; correctIndex: number; explanation: string; }

const QuizWidget: React.FC<{ questions: QuizQuestion[] }> = ({ questions }) => {
  const [selected, setSelected] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [revealed, setRevealed] = useState<boolean[]>(Array(questions.length).fill(false));

  return (
    <div className="my-6 space-y-6">
      {questions.map((q, qIdx) => {
        const isRevealed = revealed[qIdx];
        const isCorrect = selected[qIdx] === q.correctIndex;
        return (
          <div key={qIdx} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-gray-50 border-b border-gray-100 px-5 py-3">
              <p className="text-sm font-semibold text-gray-800">
                <span className="text-green-600 font-bold mr-2">Q{qIdx + 1}.</span>{q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls = "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all ";
                if (!isRevealed) cls += selected[qIdx] === oIdx ? "border-green-400 bg-green-50 text-green-800 font-medium" : "border-gray-200 hover:border-green-300 hover:bg-green-50/50 text-gray-700";
                else if (oIdx === q.correctIndex) cls += "border-green-400 bg-green-50 text-green-800 font-medium";
                else if (selected[qIdx] === oIdx) cls += "border-red-300 bg-red-50 text-red-700 line-through";
                else cls += "border-gray-100 text-gray-400";
                return (
                  <button key={oIdx} onClick={() => { if (!isRevealed) { const s = [...selected]; s[qIdx] = oIdx; setSelected(s); } }} className={cls}>
                    <span className="font-mono text-xs mr-2 opacity-60">{String.fromCharCode(65 + oIdx)}.</span>{opt}
                  </button>
                );
              })}
            </div>
            {!isRevealed ? (
              <div className="px-5 pb-4">
                <button onClick={() => { if (selected[qIdx] !== null) { const r = [...revealed]; r[qIdx] = true; setRevealed(r); } }}
                  disabled={selected[qIdx] === null}
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${selected[qIdx] !== null ? "bg-green-500 hover:bg-green-600 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                  Check Answer
                </button>
              </div>
            ) : (
              <div className={`mx-5 mb-4 px-4 py-3 rounded-xl text-sm ${isCorrect ? "bg-green-50 border border-green-200 text-green-800" : "bg-red-50 border border-red-200 text-red-800"}`}>
                <span className="font-bold mr-1">{isCorrect ? "✅ Correct!" : "❌ Incorrect."}</span>{q.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
const ReactPerformancePage: React.FC = () => {

  const renderingBasics = `// React re-renders a component when:
// 1. Its own state changes
// 2. Its parent re-renders (even if props haven't changed)
// 3. A context it subscribes to changes

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
      {/* Child re-renders every time Parent re-renders */}
      <Child name="Sara" />
    </div>
  );
}

function Child({ name }: { name: string }) {
  // Logs every time Parent's count changes — even though
  // Child's props haven't changed at all
  console.log('Child rendered');
  return <p>Hello, {name}</p>;
}`;

  const reactMemoBasic = `import { memo } from 'react';

// ✅ Wrap with memo — Child now skips re-render
// if its props haven't changed
const Child = memo(function Child({ name }: { name: string }) {
  console.log('Child rendered');  // only logs when name changes
  return <p>Hello, {name}</p>;
});

// Arrow function version
const Child = memo(({ name }: { name: string }) => {
  return <p>Hello, {name}</p>;
});

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
      {/* Child NO LONGER re-renders when count changes */}
      <Child name="Sara" />
    </div>
  );
}`;

  const memoCustomComparator = `import { memo } from 'react';

interface User { id: number; name: string; role: string; }

// Custom comparator — only re-render if id or name changes
// (ignore role changes for this component)
const UserBadge = memo(
  ({ user }: { user: User }) => (
    <div className="badge">{user.name}</div>
  ),
  (prevProps, nextProps) =>
    prevProps.user.id   === nextProps.user.id &&
    prevProps.user.name === nextProps.user.name
    // role is intentionally excluded — changes to role don't re-render
);`;

  const useCallbackBasic = `import { useState, useCallback, memo } from 'react';

// memo'd child — only re-renders when props change
const Button = memo(({ onClick, label }: { onClick: () => void; label: string }) => {
  console.log('Button rendered:', label);
  return <button onClick={onClick}>{label}</button>;
});

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [input, setInput] = useState('');

  // ❌ Without useCallback — new function created every render
  // const addTodo = () => setTodos(t => [...t, input]);

  // ✅ With useCallback — same function reference when deps unchanged
  const addTodo = useCallback(() => {
    setTodos((t) => [...t, input]);
    setInput('');
  }, [input]);  // only recreates when input changes

  const clearAll = useCallback(() => setTodos([]), []);
  // [] means clearAll is created ONCE and never changes

  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <Button onClick={addTodo} label="Add" />
      <Button onClick={clearAll} label="Clear All" />
    </div>
  );
}`;

  const useMemoBasic = `import { useState, useMemo } from 'react';

const products = [
  { id: 1, name: "Laptop",  price: 999,  category: "Electronics" },
  { id: 2, name: "T-Shirt", price: 29,   category: "Clothing"    },
  { id: 3, name: "Phone",   price: 699,  category: "Electronics" },
  // ... 1000 more items
];

function ProductList() {
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy]     = useState<"name" | "price">("name");
  const [darkMode, setDarkMode] = useState(false);  // unrelated state

  // ✅ useMemo — only recalculates when category or sortBy changes
  // Changing darkMode does NOT re-run this expensive operation
  const filtered = useMemo(() => {
    console.log('Filtering and sorting...');  // only runs when needed
    return products
      .filter((p) => category === "All" || p.category === category)
      .sort((a, b) => a[sortBy] > b[sortBy] ? 1 : -1);
  }, [category, sortBy]);  // ← only these deps trigger recalc

  return (
    <div className={darkMode ? "dark" : ""}>
      <button onClick={() => setDarkMode(!darkMode)}>Toggle Theme</button>
      <p>{filtered.length} products</p>
      {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}`;

  const memoVsCallback = `// useMemo  → caches a COMPUTED VALUE
const sortedList = useMemo(
  () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
  [items]
);
// sortedList is the sorted array itself

// useCallback → caches a FUNCTION REFERENCE
const handleSort = useCallback(
  () => setSortedItems([...items].sort(...)),
  [items]
);
// handleSort is the function itself

// Mental model:
// useMemo(() => computeValue(), [deps])     ← memoize a VALUE
// useCallback(() => doSomething(), [deps])  ← memoize a FUNCTION
//
// useCallback(fn, deps) === useMemo(() => fn, deps)`;

  const lazyLoading = `import { lazy, Suspense } from 'react';

// ✅ Lazily import heavy components
// The JS bundle for Chart is only downloaded when
// the user actually navigates to a page that renders it
const Chart         = lazy(() => import('./components/Chart'));
const DataTable     = lazy(() => import('./components/DataTable'));
const RichTextEditor = lazy(() => import('./components/RichTextEditor'));

function Dashboard() {
  const [tab, setTab] = useState<'chart' | 'table'>('chart');

  return (
    <div>
      <TabBar onSelect={setTab} />

      {/* Suspense shows fallback while lazy component loads */}
      <Suspense fallback={<div className="spinner">Loading...</div>}>
        {tab === 'chart' ? <Chart /> : <DataTable />}
      </Suspense>
    </div>
  );
}

// Route-based code splitting (most impactful)
const HomePage      = lazy(() => import('./pages/Home'));
const ProfilePage   = lazy(() => import('./pages/Profile'));
const SettingsPage  = lazy(() => import('./pages/Settings'));`;

  const virtualizationCode = `// Without virtualization: renders ALL 10,000 rows in the DOM
// ❌ Extremely slow — 10,000 DOM nodes
function SlowList({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>{item}</li>   // 10,000 <li> elements in DOM!
      ))}
    </ul>
  );
}

// ─────────────────────────────────────────────────────────────
// With react-window: only renders ~20 visible rows at a time
// ✅ Fast regardless of list size
// npm install react-window
import { FixedSizeList } from 'react-window';

function FastList({ items }: { items: string[] }) {
  return (
    <FixedSizeList
      height={400}        // viewport height
      itemCount={items.length}
      itemSize={48}       // height of each row in px
      width="100%"
    >
      {({ index, style }) => (
        // style is required — sets position for virtual scrolling
        <div style={style}>
          {items[index]}
        </div>
      )}
    </FixedSizeList>
  );
}`;

  const useTransitionCode = `import { useState, useTransition } from 'react';

function SearchPage({ allItems }: { allItems: string[] }) {
  const [query, setQuery]     = useState('');
  const [results, setResults] = useState(allItems);
  const [isPending, startTransition] = useTransition();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // ✅ Urgent update — input responds instantly
    setQuery(value);

    // ✅ Non-urgent update — deferred, won't block the input
    startTransition(() => {
      // This expensive filter runs in the background
      setResults(allItems.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase())
      ));
    });
  };

  return (
    <div>
      <input value={query} onChange={handleSearch} placeholder="Search..." />

      {/* Show loading indicator while transition is pending */}
      {isPending && <p className="text-gray-400">Updating results...</p>}

      <ul className={isPending ? 'opacity-50' : ''}>
        {results.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}`;

  const useDeferredCode = `import { useState, useDeferredValue, memo } from 'react';

// Expensive component — wrap in memo so it only re-renders
// when its prop actually changes
const ExpensiveResults = memo(({ query }: { query: string }) => {
  // Simulate expensive computation
  const results = filterAndRank(query);
  return <ul>{results.map(r => <li key={r}>{r}</li>)}</ul>;
});

function SearchBox({ items }: { items: string[] }) {
  const [query, setQuery] = useState('');

  // Deferred value — lags behind the real query
  // React renders twice: once with old value (fast),
  // once with new value (in background)
  const deferredQuery = useDeferredValue(query);

  const isStale = query !== deferredQuery;

  return (
    <div>
      {/* Input stays responsive — always shows latest query */}
      <input value={query} onChange={(e) => setQuery(e.target.value)} />

      {/* Results show stale data while new results compute */}
      <div className={isStale ? 'opacity-60 transition-opacity' : ''}>
        <ExpensiveResults query={deferredQuery} />
      </div>
    </div>
  );
}`;

  const stateStructure = `// ─── Bad state structure — causes unnecessary re-renders ───
function UserDashboard() {
  // ❌ One giant object — ANY change re-renders everything
  const [user, setUser] = useState({
    name: "Sara",
    theme: "dark",
    notifications: 42,
    sidebarOpen: false,
  });
}

// ─── Good state structure — split by update frequency ────
function UserDashboard() {
  // ✅ Split state — each piece updates independently
  const [userName, setUserName]           = useState("Sara");
  const [theme, setTheme]                 = useState("dark");
  const [notifications, setNotifications] = useState(42);
  const [sidebarOpen, setSidebarOpen]     = useState(false);

  // Changing sidebarOpen no longer re-renders parts
  // that only use userName
}

// ─── Co-locate state — keep state as low as possible ─────
function App() {
  // ❌ Lifting state too high — forces whole tree to re-render
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div>
      <Sidebar />
      <MainContent />
      <Modal isOpen={modalOpen} />
    </div>
  );
}

function Header() {
  // ✅ State lives where it's used — only Header re-renders
  const [dropdownOpen, setDropdownOpen] = useState(false);
  return <nav>...</nav>;
}`;

  const avoidAnonymous = `// ─── Anonymous functions as props ───────────────────────────

// ❌ New function reference every render — breaks React.memo
<Button onClick={() => handleDelete(item.id)} />

// ✅ Use useCallback OR pre-bind the handler
const handleDelete = useCallback((id: number) => {
  setItems((prev) => prev.filter((i) => i.id !== id));
}, []);

<Button onClick={() => handleDelete(item.id)} />

// ─── Object literals as props ────────────────────────────────

// ❌ New object reference every render — breaks React.memo
<Chart config={{ color: "blue", size: 100 }} />

// ✅ Define outside component or memoize
const CHART_CONFIG = { color: "blue", size: 100 };  // outside
<Chart config={CHART_CONFIG} />

// Or with useMemo if it depends on props/state
const config = useMemo(
  () => ({ color: theme.primary, size }),
  [theme.primary, size]
);
<Chart config={config} />`;

  const profileCode = `// React DevTools Profiler — built into React DevTools browser extension

// Step 1: Open DevTools → Profiler tab
// Step 2: Click Record
// Step 3: Interact with your app
// Step 4: Click Stop

// What to look for:
// - Components with tall bars (long render time)
// - Components that re-render when they shouldn't
// - Render count per component

// Why Did You Render — advanced re-render tracking
// npm install @welldone-software/why-did-you-render

import React from 'react';
import whyDidYouRender from '@welldone-software/why-did-you-render';

if (process.env.NODE_ENV === 'development') {
  whyDidYouRender(React, {
    trackAllPureComponents: true,  // track memo'd components
  });
}

// Then mark a component to track:
MyComponent.whyDidYouRender = true;
// It will log to console whenever it re-renders unnecessarily`;

  const doCode = `// ✅ Wrap expensive children with React.memo
const ExpensiveList = memo(({ items }) => (
  <ul>{items.map(i => <li key={i.id}>{i.name}</li>)}</ul>
));

// ✅ Stabilize callbacks with useCallback
const handleSubmit = useCallback(() => {
  submitForm(data);
}, [data]);

// ✅ Memoize expensive computations with useMemo
const chartData = useMemo(
  () => processRawData(rawData),
  [rawData]
);

// ✅ Lazy load heavy components
const HeavyEditor = lazy(() => import('./Editor'));`;

  const dontCode = `// ❌ Don't wrap every component in memo — adds overhead
const SimpleText = memo(({ text }) => <p>{text}</p>);
// This <p> is so cheap, memo comparison costs more

// ❌ Don't use useMemo for cheap operations
const doubled = useMemo(() => count * 2, [count]);
// Just write: const doubled = count * 2;

// ❌ Don't forget deps in useCallback/useMemo
const handler = useCallback(() => {
  process(data);  // data used inside
}, []);           // but not listed — stale closure bug!

// ❌ Don't optimise before measuring
// Profile first — fix actual bottlenecks, not imagined ones`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "When does React.memo() prevent a re-render?",
      options: [
        "When the component's state changes",
        "When the parent's state changes but the component's props remain shallowly equal",
        "Always — it blocks all re-renders",
        "When the component's key prop doesn't change",
      ],
      correctIndex: 1,
      explanation: "React.memo does a shallow comparison of props. If the parent re-renders but passes the same prop values, the memoized child skips its re-render. It does NOT prevent re-renders caused by the component's own state or context changes.",
    },
    {
      question: "Why do you need useCallback when passing a function to a React.memo'd child?",
      options: [
        "useCallback makes functions run faster",
        "Without useCallback, a new function reference is created each render — memo's shallow comparison sees it as a changed prop and re-renders anyway",
        "React.memo only works with useCallback functions",
        "useCallback prevents the function from being garbage collected",
      ],
      correctIndex: 1,
      explanation: "Functions are objects in JavaScript — every render creates a new function instance at a new memory address. Even if the logic is identical, memo sees a 'new' prop and re-renders. useCallback returns the same reference unless dependencies change.",
    },
    {
      question: "What is the key difference between useMemo and useCallback?",
      options: [
        "useMemo is for class components, useCallback is for functional components",
        "useMemo caches a computed value; useCallback caches a function reference",
        "useMemo is faster than useCallback",
        "They are identical — useCallback(fn, deps) is just an alias for useMemo(fn, deps)",
      ],
      correctIndex: 1,
      explanation: "useMemo(() => computeValue(), deps) returns a memoized value. useCallback(() => doSomething(), deps) returns a memoized function. useCallback(fn, deps) is actually equivalent to useMemo(() => fn, deps) under the hood.",
    },
    {
      question: "What does React.lazy() achieve?",
      options: [
        "Makes components render more slowly to avoid UI flicker",
        "Caches component render output",
        "Splits the component into a separate JS bundle that loads only when the component is first rendered",
        "Prevents a component from re-rendering",
      ],
      correctIndex: 2,
      explanation: "React.lazy() enables code splitting — the component's JavaScript is bundled separately and downloaded from the server only when the component needs to render for the first time. This reduces initial bundle size.",
    },
    {
      question: "When should you use virtualization (like react-window)?",
      options: [
        "For any list with more than 10 items",
        "Only for infinite scroll implementations",
        "When rendering large lists (hundreds or thousands of items) where rendering all DOM nodes at once causes slow performance",
        "When using React.memo on list items",
      ],
      correctIndex: 2,
      explanation: "Virtualization only renders the items visible in the viewport — typically 20-30 rows. For short lists (under ~100 items) the overhead of a virtualization library isn't worth it. Use it when your list genuinely has hundreds or thousands of items.",
    },
    {
      question: "What is the golden rule of React performance optimization?",
      options: [
        "Always wrap every component in React.memo",
        "Always use useCallback for every function",
        "Measure first with the Profiler — only optimize components you've confirmed are slow",
        "Never use anonymous functions as props",
      ],
      correctIndex: 2,
      explanation: "Premature optimization adds complexity and can even harm performance (memo comparison costs, extra memoization overhead). Always profile your app first to find actual bottlenecks, then apply targeted optimizations to the confirmed slow spots.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* sticky nav */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
        <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition-colors">
          <ChevronLeft className="w-4 h-4" />Previous
        </button>
        <span className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400 font-mono">
          React <ChevronRight className="w-3 h-3" />
          <span className="text-green-600 font-semibold">Performance</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-green-500 hover:bg-green-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next<ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* hero */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-green-700 bg-green-100 border border-green-200 px-3 py-1 rounded-full mb-3 uppercase">Tutorial</span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">React Performance</h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            React is fast by default — but as your app grows, unnecessary re-renders,
            heavy computations, and large bundles can slow things down. Learn every tool
            React gives you to keep your UI snappy at any scale.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Re-renders", "React.memo", "useCallback", "useMemo", "Code Splitting", "Virtualization", "useTransition", "useDeferredValue", "State Structure", "Profiling"].map((tag) => (
              <span key={tag} className="text-xs font-medium bg-white border border-green-200 text-green-700 px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        {/* understanding re-renders */}
        <SectionHeading>Understanding React Re-renders</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Before optimizing, you need to understand <em>when</em> React re-renders a
          component. A re-render is not inherently bad — React is very fast at updating
          the DOM. The problem is <strong>unnecessary</strong> re-renders: components
          re-rendering when their output hasn't changed.
        </p>

        <CodeBlock filename="renders.tsx" code={renderingBasics} />

        <ComparisonTable
          headers={["Trigger", "Re-renders", "Stops at"]}
          rows={[
            ["Own state changes", "The component + all its children", "Children wrapped in React.memo"],
            ["Parent re-renders", "This component + its children", "This component if wrapped in React.memo"],
            ["Context value changes", "All consumers of that context", "useMemo inside context provider"],
            ["Props change", "Always re-renders", "Cannot be prevented — props changed"],
          ]}
        />

        <Callout type="note">
          A React re-render means React calls your function component again and computes
          a new virtual DOM. It does <strong>not</strong> necessarily mean a real DOM
          update — React only patches the actual DOM where the output differs.
        </Callout>

        {/* live rerender demo */}
        <RerenderDemo />

        {/* react.memo */}
        <SectionHeading>React.memo — Skip Re-renders</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>React.memo()</IC> is a higher-order component that wraps your component
          and tells React: <em>"only re-render this if its props changed."</em> It does a
          shallow comparison of previous and next props. If they're equal, the previous
          render result is reused.
        </p>

        <CodeBlock filename="Child.tsx" code={reactMemoBasic} />

        <Callout type="warning">
          Shallow comparison means object and array props are compared by reference, not
          by value. <IC>{`{ name: "Sara" } !== { name: "Sara" }`}</IC> — they're two
          different objects. If you pass a new object/array on every render, memo won't
          help. Pair it with <IC>useMemo</IC> or stable references.
        </Callout>

        <CodeBlock filename="CustomComparator.tsx" code={memoCustomComparator} />

        {/* useCallback */}
        <SectionHeading>useCallback — Stabilize Function References</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Every time a component re-renders, every function defined inside it is
          recreated as a new object in memory. This breaks <IC>React.memo</IC> — the
          child sees a "new" prop even though the function logic is identical.{" "}
          <IC>useCallback</IC> returns the <strong>same function reference</strong> across
          renders unless its dependencies change.
        </p>

        <CodeBlock filename="TodoApp.tsx" code={useCallbackBasic} />

        <Callout type="tip">
          <IC>useCallback</IC> is most useful when passing callbacks to memoized child
          components, or as dependencies of other hooks like <IC>useEffect</IC>. For
          callbacks only used in the same component (e.g., event handlers on a button
          in the same render), <IC>useCallback</IC> adds complexity with no benefit.
        </Callout>

        {/* useMemo */}
        <SectionHeading>useMemo — Cache Expensive Computations</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>useMemo</IC> caches the result of an expensive calculation and only
          recomputes it when its dependencies change. If an unrelated piece of state
          changes and causes a re-render, <IC>useMemo</IC> returns the cached result
          instantly — skipping the expensive work entirely.
        </p>

        <CodeBlock filename="ProductList.tsx" code={useMemoBasic} />

        {/* live useMemo demo */}
        <MemoizedCalcDemo />

        <CodeBlock filename="memo-vs-callback.ts" code={memoVsCallback} />

        <ComparisonTable
          headers={["Hook", "Returns", "Use when"]}
          rows={[
            ["useMemo(fn, deps)", "A computed value", "Expensive filtering, sorting, or data transformation"],
            ["useCallback(fn, deps)", "A function reference", "Passing callbacks to memo'd children or as useEffect deps"],
            ["Neither", "Fresh value/function", "Cheap operations — array.length, boolean flags, simple math"],
          ]}
        />

        {/* tools explorer */}
        <SectionHeading>All Performance Tools at a Glance</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React provides a full toolkit for performance optimization. Click any tool
          below to learn when to use it, how it works, and what it costs:
        </p>

        <ToolsExplorer />

        {/* lazy + suspense */}
        <SectionHeading>Code Splitting with React.lazy & Suspense</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Your JavaScript bundle grows as your app grows. <IC>React.lazy()</IC> splits
          a component into its own chunk that's only downloaded when the component first
          renders. This dramatically reduces the <strong>initial load time</strong> of
          your app — users don't download code for pages they haven't visited yet.
        </p>

        <CodeBlock filename="Dashboard.tsx" code={lazyLoading} />

        <Callout type="tip">
          The biggest win from code splitting comes from <strong>route-level splitting</strong>
          — each page becomes its own bundle. A user visiting your home page never
          downloads the code for your settings page.
        </Callout>

        {/* virtualization */}
        <SectionHeading>Virtualization for Long Lists</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Rendering thousands of DOM nodes is the single fastest way to kill scroll
          performance. <strong>List virtualization</strong> solves this by only rendering
          items that are currently visible in the viewport. As the user scrolls, items are
          recycled. The DOM always has ~20–30 nodes regardless of list size.
        </p>

        <CodeBlock filename="VirtualList.tsx" code={virtualizationCode} />

        {/* useTransition */}
        <SectionHeading>useTransition — Keep UI Responsive</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React 18 introduced <strong>Concurrent Features</strong>. <IC>useTransition</IC>{" "}
          lets you mark a state update as <em>non-urgent</em>. React prioritizes urgent
          updates (like typing in an input) over non-urgent ones (like filtering a list),
          keeping the UI responsive during heavy work.
        </p>

        <CodeBlock filename="SearchPage.tsx" code={useTransitionCode} />

        {/* useDeferredValue */}
        <SectionHeading>useDeferredValue — Stale-While-Revalidate for UI</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>useDeferredValue</IC> is similar to <IC>useTransition</IC> but works
          differently — it defers a <em>value</em> rather than a state update. The
          component renders twice: first with the old (stale) value for immediate display,
          then again in the background with the new value. Perfect for search inputs
          driving expensive result lists.
        </p>

        <CodeBlock filename="SearchBox.tsx" code={useDeferredCode} />

        {/* state structure */}
        <SectionHeading>State Structure & Co-location</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          How you structure your state significantly affects how often components
          re-render. Two key principles: <strong>split state</strong> by how often each
          piece changes, and <strong>co-locate state</strong> as close as possible to
          where it's used.
        </p>

        <CodeBlock filename="state-structure.tsx" code={stateStructure} />

        {/* anonymous functions */}
        <SectionHeading>Avoid Unstable References in Props</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Inline arrow functions and object literals create new references on every render.
          When passed as props to memoized children, they defeat memoization entirely.
          Know the patterns that cause this and how to fix them:
        </p>

        <CodeBlock filename="stable-refs.tsx" code={avoidAnonymous} />

        {/* profiling */}
        <SectionHeading>Profiling — Measure Before You Optimize</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The golden rule of performance: <strong>measure first, optimize second</strong>.
          React DevTools Profiler shows exactly which components render, how long they
          take, and why they rendered. Never add <IC>React.memo</IC> or{" "}
          <IC>useMemo</IC> blindly — always confirm the problem first.
        </p>

        <CodeBlock filename="profiling.ts" code={profileCode} />

        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-5">
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-800">Profiling Checklist</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["Open React DevTools Profiler", "Record → interact → stop → inspect render bars"],
              ["Look for unexpected re-renders", "Components that render when they shouldn't"],
              ["Check render duration", "Any component taking > 16ms causes frame drops"],
              ["Use why-did-you-render", "Logs the exact reason a component re-rendered"],
              ["Check bundle size", "Use webpack-bundle-analyzer or Vite's rollup-plugin-visualizer"],
              ["Lighthouse audit", "Measures real-world performance including FCP, LCP, TTI"],
            ].map(([step, detail]) => (
              <li key={step} className="flex items-start gap-3 px-5 py-3">
                <span className="w-5 h-5 rounded-full bg-green-100 border border-green-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-green-600 text-xs font-bold">✓</span>
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{step}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* do / don't */}
        <SectionHeading>Common Mistakes</SectionHeading>
        <DoDont doCode={doCode} dontCode={dontCode} />

        {/* quick reference */}
        <SectionHeading>Quick Reference</SectionHeading>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">Performance Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["React.memo(Component)", "Skip re-render when props are shallowly equal"],
              ["useCallback(fn, deps)", "Stable function reference — needed for memo'd children"],
              ["useMemo(() => val, deps)", "Cache expensive computed value"],
              ["React.lazy(() => import())", "Code-split a component — load on demand"],
              ["<Suspense fallback={...}>", "Show fallback while lazy component loads"],
              ["useTransition()", "Mark update as non-urgent — keeps input responsive"],
              ["useDeferredValue(val)", "Defer a value — stale UI while new UI renders in background"],
              ["react-window FixedSizeList", "Virtualize long lists — only render visible rows"],
              ["Split state by update frequency", "Prevents unrelated state from triggering full tree re-render"],
              ["Co-locate state", "Keep state as close to its usage as possible"],
              ["Profile before optimizing", "React DevTools Profiler → find real bottlenecks"],
            ].map(([code, desc]) => (
              <li key={code} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-5 py-3 text-sm hover:bg-gray-50 transition-colors">
                <IC>{code}</IC>
                <span className="text-gray-600">{desc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* quiz */}
        <SectionHeading>Test Your Knowledge</SectionHeading>
        <p className="text-gray-600 text-[15px] mb-1">
          6 questions covering React performance fundamentals.
        </p>
        <QuizWidget questions={quizQuestions} />

        {/* next steps */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          You now have a complete picture of React performance optimization. The next
          topics build on this foundation — learn about state management patterns and
          how to scale your React architecture.
        </p>
        <div className="bg-gradient-to-br from-gray-50 to-green-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">Up next in this series:</p>
          <div className="space-y-2">
            {[
              ["React Context", "Share state across the component tree without prop drilling"],
              ["React useReducer", "Manage complex state with a reducer pattern"],
              ["React Custom Hooks", "Extract and share stateful logic across components"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-green-200 hover:shadow-md transition-all cursor-pointer">
                <ChevronRight className="w-4 h-4 text-green-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* bottom nav */}
        <div className="flex items-center justify-between mt-12">
          <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 px-4 py-2 rounded-lg transition-colors shadow-sm">
            <ChevronLeft className="w-4 h-4" />Previous
          </button>
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-green-500 hover:bg-green-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next<ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReactPerformancePage;