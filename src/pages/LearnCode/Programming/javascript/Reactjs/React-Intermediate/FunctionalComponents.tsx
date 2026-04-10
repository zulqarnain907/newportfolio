import React, { useState } from "react";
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
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// SHARED PRIMITIVES
// ─────────────────────────────────────────────────────────────────────────────
const CopyButton: React.FC<{ code: string }> = ({ code }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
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
    <span className="w-1 h-6 rounded-full bg-rose-500 flex-shrink-0" />
    {children}
  </h2>
);

type CalloutType = "note" | "tip" | "warning";
const Callout: React.FC<{ type: CalloutType; children: React.ReactNode }> = ({ type, children }) => {
  const map = {
    note:    { bg: "bg-blue-50",  border: "border-blue-200",  text: "text-blue-800",  icon: <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />,          label: "Note" },
    tip:     { bg: "bg-rose-50",  border: "border-rose-200",  text: "text-rose-800",  icon: <Lightbulb className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />,      label: "Tip" },
    warning: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800", icon: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />, label: "Warning" },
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
  <code className="bg-gray-100 text-gray-800 text-[13px] font-mono px-1.5 py-0.5 rounded-md border border-gray-200">{children}</code>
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
          {headers.map((h) => <th key={h} className="px-4 py-3 text-left font-semibold text-gray-700">{h}</th>)}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {rows.map((row, i) => (
          <tr key={i} className="hover:bg-gray-50 transition-colors">
            {row.map((cell, j) => (
              <td key={j} className={`px-4 py-3 text-gray-700 ${j === 0 ? "font-mono text-xs text-rose-600 font-semibold" : ""}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: LIVE COUNTER DEMO
// ─────────────────────────────────────────────────────────────────────────────
const LiveCounterDemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Zap className="w-4 h-4 text-rose-500" />
        <span className="text-sm font-bold text-gray-800">Live Demo: useState Counter</span>
        <span className="ml-auto text-xs text-gray-400">This component is running live!</span>
      </div>
      <div className="p-6 flex flex-col items-center gap-5">
        {/* count display */}
        <div className="flex flex-col items-center">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Current Count</span>
          <span className={`text-6xl font-extrabold tabular-nums transition-all ${count > 0 ? "text-rose-500" : count < 0 ? "text-blue-500" : "text-gray-700"}`}>
            {count}
          </span>
        </div>

        {/* step selector */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 font-medium">Step:</span>
          {[1, 5, 10].map((s) => (
            <button
              key={s}
              onClick={() => setStep(s)}
              className={`px-3 py-1 rounded-lg text-sm font-semibold border transition-all ${step === s ? "bg-rose-500 text-white border-rose-500" : "bg-white text-gray-600 border-gray-200 hover:border-rose-300"}`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCount(c => c - step)}
            className="w-12 h-12 rounded-xl bg-blue-50 border-2 border-blue-200 text-blue-700 font-bold text-xl hover:bg-blue-100 transition-all active:scale-95"
          >−</button>
          <button
            onClick={() => setCount(0)}
            className="px-4 py-2 rounded-xl bg-gray-100 border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-200 transition-all"
          >
            Reset
          </button>
          <button
            onClick={() => setCount(c => c + step)}
            className="w-12 h-12 rounded-xl bg-rose-50 border-2 border-rose-200 text-rose-600 font-bold text-xl hover:bg-rose-100 transition-all active:scale-95"
          >+</button>
        </div>

        <p className="text-xs text-gray-400 text-center max-w-xs">
          Every time you click, React calls <code className="bg-gray-100 px-1 rounded text-gray-600">setCount()</code>, the state updates, and the component re-renders automatically.
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: HOOKS vs LIFECYCLE MAPPER
// ─────────────────────────────────────────────────────────────────────────────
const HooksMapper: React.FC = () => {
  const [active, setActive] = useState<number | null>(null);
  const pairs = [
    {
      classMethod: "constructor() + this.state = {}",
      hook: "useState(initialValue)",
      desc: "Both initialize state. useState returns [value, setter] — cleaner and no this needed.",
    },
    {
      classMethod: "componentDidMount()",
      hook: "useEffect(() => {}, [])",
      desc: "Empty dependency array [] means the effect runs once after the first render — same as componentDidMount.",
    },
    {
      classMethod: "componentDidUpdate(prev, prevState)",
      hook: "useEffect(() => {}, [dep])",
      desc: "Listing dependencies means the effect re-runs whenever those values change — equivalent to checking prevProps/prevState.",
    },
    {
      classMethod: "componentWillUnmount()",
      hook: "useEffect(() => { return () => cleanup }, [])",
      desc: "Returning a function from useEffect is the cleanup function — it runs when the component unmounts.",
    },
    {
      classMethod: "shouldComponentUpdate()",
      hook: "React.memo() + useMemo()",
      desc: "React.memo wraps a component to skip re-renders when props haven't changed. useMemo memoizes expensive computed values.",
    },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <span className="text-sm font-bold text-gray-800">Interactive: Class → Hooks Equivalents</span>
        <span className="ml-auto text-xs text-gray-400">Click any row</span>
      </div>
      <div className="divide-y divide-gray-100">
        {pairs.map((p, i) => (
          <div key={i} className="cursor-pointer" onClick={() => setActive(active === i ? null : i)}>
            <div className={`flex items-stretch gap-0 transition-colors ${active === i ? "bg-rose-50" : "hover:bg-gray-50"}`}>
              <div className="flex-1 px-4 py-3 border-r border-gray-100">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-0.5">Class</p>
                <code className="text-xs font-mono text-sky-700">{p.classMethod}</code>
              </div>
              <div className="flex-1 px-4 py-3">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-0.5">Hook</p>
                <code className="text-xs font-mono text-rose-600">{p.hook}</code>
              </div>
            </div>
            {active === i && (
              <div className="bg-rose-50 border-t border-rose-100 px-4 py-3">
                <p className="text-sm text-rose-800 leading-relaxed">{p.desc}</p>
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
                <span className="text-rose-500 font-bold mr-2">Q{qIdx + 1}.</span>{q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls = "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all ";
                if (!isRevealed) cls += selected[qIdx] === oIdx ? "border-rose-400 bg-rose-50 text-rose-800 font-medium" : "border-gray-200 hover:border-rose-300 hover:bg-rose-50/50 text-gray-700";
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
                <button
                  onClick={() => { if (selected[qIdx] !== null) { const r = [...revealed]; r[qIdx] = true; setRevealed(r); } }}
                  disabled={selected[qIdx] === null}
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${selected[qIdx] !== null ? "bg-rose-500 hover:bg-rose-600 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
                >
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
const FunctionalComponentsPage: React.FC = () => {

  const basicFunctional = `// The simplest possible functional component
function Welcome() {
  return <h1>Hello, World!</h1>;
}

export default Welcome;`;

  const functionalWithProps = `// Props are received as a plain function argument
function UserCard({ name, role, avatarUrl }: {
  name: string;
  role: string;
  avatarUrl?: string;
}) {
  return (
    <div className="card">
      <img src={avatarUrl ?? '/default.png'} alt={name} />
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

// Usage
<UserCard name="Sara" role="Admin" />`;

  const useStateBasic = `import { useState } from 'react';

function Counter() {
  // useState returns [currentValue, setterFunction]
  const [count, setCount] = useState(0);   // 0 is the initial value

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`;

  const useStateMultiple = `import { useState } from 'react';

function LoginForm() {
  // Each piece of state is its own useState call
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState<string | null>(null);

  const handleSubmit = () => {
    if (!email || !password) {
      setError('Both fields are required.');
      return;
    }
    setError(null);
    // proceed with login...
  };

  return (
    <form>
      <input value={email}    onChange={(e) => setEmail(e.target.value)}    placeholder="Email" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
      {error && <p className="error">{error}</p>}
      <button type="button" onClick={handleSubmit}>Login</button>
    </form>
  );
}`;

  const useEffectBasic = `import { useState, useEffect } from 'react';

function UserProfile({ userId }: { userId: number }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Runs after render when userId changes
    setLoading(true);
    fetch(\`/api/users/\${userId}\`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);   // ← dependency array

  if (loading) return <p>Loading...</p>;
  return <h2>{user?.name}</h2>;
}`;

  const useEffectCleanup = `import { useState, useEffect } from 'react';

function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup function — runs when component unmounts
    return () => clearInterval(timer);
  }, []);   // [] = run once on mount, clean up on unmount

  return <p>Time: {time.toLocaleTimeString()}</p>;
}`;

  const useEffectDeps = `// 1️⃣  No dependency array → runs after EVERY render
useEffect(() => {
  console.log('Rendered');
});

// 2️⃣  Empty array [] → runs ONCE after first render (mount)
useEffect(() => {
  fetchInitialData();
}, []);

// 3️⃣  With deps → runs when any listed value changes
useEffect(() => {
  fetchUser(userId);
}, [userId]);

// 4️⃣  With cleanup → clean up before next run or on unmount
useEffect(() => {
  const sub = subscribe(channel);
  return () => sub.unsubscribe();
}, [channel]);`;

  const customHook = `import { useState, useEffect } from 'react';

// Custom Hook — always starts with "use"
function useFetch<T>(url: string) {
  const [data, setData]       = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then((json) => { setData(json); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, [url]);

  return { data, loading, error };
}

// Usage — reuse this logic in any component
function UserList() {
  const { data, loading, error } = useFetch<User[]>('/api/users');

  if (loading) return <p>Loading...</p>;
  if (error)   return <p>Error: {error}</p>;
  return <ul>{data?.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}`;

  const reactMemo = `import { memo, useState, useCallback } from 'react';

// memo — skips re-render if props haven't changed
const ExpensiveList = memo(({ items }: { items: string[] }) => {
  console.log('List re-rendered');
  return <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>;
});

function App() {
  const [count, setCount] = useState(0);
  const [items] = useState(['Apple', 'Banana', 'Mango']);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>
      {/* ExpensiveList only re-renders if items changes */}
      <ExpensiveList items={items} />
    </div>
  );
}`;

  const doCode = `// ✅ Call hooks at the top level of the function
function MyComponent() {
  const [count, setCount] = useState(0);
  useEffect(() => { document.title = count; }, [count]);

  return <div>{count}</div>;
}

// ✅ Name custom hooks starting with "use"
function useWindowSize() { ... }

// ✅ Include all dependencies in useEffect array
useEffect(() => {
  fetchUser(userId);   // userId is used inside
}, [userId]);           // so it must be listed`;

  const dontCode = `// ❌ Never call hooks inside conditions or loops
function MyComponent() {
  if (someCondition) {
    const [x, setX] = useState(0); // breaks Rules of Hooks!
  }
}

// ❌ Don't forget cleanup — causes memory leaks
useEffect(() => {
  const timer = setInterval(tick, 1000);
  // missing: return () => clearInterval(timer);
}, []);

// ❌ Missing dependencies — causes stale closure bugs
useEffect(() => {
  fetchUser(userId);   // userId used inside
}, []);                 // but not listed — stale!`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What does useState return?",
      options: [
        "The current state value only",
        "A function to update state only",
        "An array with the current state value and a setter function",
        "An object with get and set properties",
      ],
      correctIndex: 2,
      explanation: "useState returns an array: [currentValue, setterFunction]. Use destructuring to name them: const [count, setCount] = useState(0).",
    },
    {
      question: "What does an empty dependency array [] in useEffect mean?",
      options: [
        "The effect runs after every render",
        "The effect never runs",
        "The effect runs only once after the first render",
        "The effect runs only when the component unmounts",
      ],
      correctIndex: 2,
      explanation: "An empty [] dependency array means useEffect runs once after the first render — equivalent to componentDidMount in class components.",
    },
    {
      question: "How do you clean up a side effect in useEffect?",
      options: [
        "Call componentWillUnmount() inside the effect",
        "Return a cleanup function from the useEffect callback",
        "Call clearEffect() after the hook",
        "Use a finally block inside the effect",
      ],
      correctIndex: 1,
      explanation: "Return a function from useEffect to run cleanup. React calls this function before the component unmounts and before the effect runs again.",
    },
    {
      question: "What is the rule about where you can call React Hooks?",
      options: [
        "Only inside class components",
        "Anywhere in your JavaScript code",
        "Only at the top level of a functional component or custom Hook",
        "Only inside event handlers",
      ],
      correctIndex: 2,
      explanation: "Hooks must be called at the top level — not inside loops, conditions, or nested functions. This ensures React processes hooks in the same order every render.",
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
          <span className="text-rose-500 font-semibold">Functional Components</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-rose-500 hover:bg-rose-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next<ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* hero */}
        <div className="bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-rose-600 bg-rose-100 border border-rose-200 px-3 py-1 rounded-full mb-3 uppercase">Tutorial</span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">Functional Components</h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            Functional components are the modern standard in React. With Hooks, they can do
            everything class components could — with less code and greater clarity.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Function Syntax", "Props", "useState", "useEffect", "Custom Hooks", "React.memo", "Rules of Hooks"].map((tag) => (
              <span key={tag} className="text-xs font-medium bg-white border border-rose-200 text-rose-600 px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        {/* what is a functional component */}
        <SectionHeading>What is a Functional Component?</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          A functional component is simply a <strong>JavaScript function</strong> that
          accepts props and returns JSX. Before React 16.8, these were called "stateless"
          components because they couldn't manage state. <strong>Hooks</strong> changed
          everything — now functional components can handle state, side effects, context,
          and more.
        </p>

        <CodeBlock filename="Welcome.jsx" code={basicFunctional} />

        <Callout type="note">
          Functional components are now the <strong>recommended way</strong> to write
          React. React's own documentation, all new features, and the community have
          fully embraced them over class components.
        </Callout>

        {/* props */}
        <SectionHeading>Receiving Props</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Props are passed as the first argument to the function. You can destructure
          them directly in the parameter list for clean, readable code. Unlike class
          components, there is no <IC>this</IC> — just plain function arguments.
        </p>

        <CodeBlock filename="UserCard.jsx" code={functionalWithProps} />

        <Callout type="tip">
          TypeScript users: define a type or interface for props inline or separately
          and pass it as a generic to keep your component fully type-safe.
        </Callout>

        {/* useState */}
        <SectionHeading>State with useState</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>useState</IC> is the Hook that lets functional components hold and update
          state. Call it with an initial value and it returns a pair:{" "}
          <IC>[currentValue, setterFunction]</IC>. Calling the setter triggers a
          re-render with the new value.
        </p>

        <CodeBlock filename="Counter.jsx" code={useStateBasic} />

        {/* live demo */}
        <LiveCounterDemo />

        <p className="text-gray-700 leading-relaxed text-[15px] mt-4">
          For components with multiple independent values, call <IC>useState</IC>{" "}
          multiple times — one per piece of state. This keeps your state flat and easy
          to reason about.
        </p>

        <CodeBlock filename="LoginForm.jsx" code={useStateMultiple} />

        {/* useEffect */}
        <SectionHeading>Side Effects with useEffect</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>useEffect</IC> is where you handle <em>side effects</em> — things that
          happen outside of rendering: data fetching, subscriptions, timers, or
          manually updating the DOM. React runs the effect after every render by
          default, but you control when it runs with the <strong>dependency array</strong>.
        </p>

        <CodeBlock filename="UserProfile.jsx" code={useEffectBasic} />

        <SectionHeading>useEffect — Dependency Array Patterns</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The dependency array is the most important part of <IC>useEffect</IC>.
          It controls exactly when your effect re-runs. Here are all four patterns:
        </p>

        <CodeBlock filename="useEffect-patterns.jsx" code={useEffectDeps} />

        <ComparisonTable
          headers={["Dependency Array", "When effect runs"]}
          rows={[
            ["No array", "After every single render"],
            ["[]  (empty)", "Once — after the first render only"],
            ["[dep1, dep2]", "After first render, then whenever dep1 or dep2 changes"],
            ["Cleanup return", "Cleanup runs before next effect AND on unmount"],
          ]}
        />

        {/* cleanup */}
        <SectionHeading>Cleanup in useEffect</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          If your effect starts something that needs to stop — like an interval, a
          subscription, or an event listener — return a <strong>cleanup function</strong>.
          React automatically calls it when the component unmounts or before the effect
          runs again.
        </p>

        <CodeBlock filename="LiveClock.jsx" code={useEffectCleanup} />

        <Callout type="warning">
          Always clean up timers, subscriptions, and event listeners. Forgetting to do
          so causes <strong>memory leaks</strong> — the effect keeps running even after
          the component is gone from the screen.
        </Callout>

        {/* hooks mapper */}
        <SectionHeading>Hooks vs Class Lifecycle Methods</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          If you've studied class components, here is how every lifecycle method maps
          to a Hook equivalent. Click any row to understand the connection:
        </p>

        <HooksMapper />

        {/* custom hooks */}
        <SectionHeading>Custom Hooks — Reusable Logic</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          A <strong>custom Hook</strong> is a JavaScript function whose name starts
          with <IC>use</IC> and that calls other Hooks inside. They let you extract
          and reuse stateful logic across multiple components — without changing your
          component tree.
        </p>

        <CodeBlock filename="useFetch.ts" code={customHook} />

        <Callout type="tip">
          Custom Hooks are one of the most powerful patterns in React. Any time you
          find yourself copying stateful logic between components, move it into a
          custom Hook.
        </Callout>

        {/* React.memo */}
        <SectionHeading>Performance — React.memo</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          By default, a functional component re-renders every time its parent re-renders.
          Wrap a component in <IC>React.memo()</IC> to tell React: <em>"skip re-rendering
          this component if its props haven't changed."</em>
        </p>

        <CodeBlock filename="App.jsx" code={reactMemo} />

        <Callout type="note">
          Don't wrap every component in <IC>React.memo</IC> — only use it for
          components that are genuinely expensive to render and whose props change
          infrequently. Premature optimization adds complexity without benefit.
        </Callout>

        {/* rules of hooks */}
        <SectionHeading>Rules of Hooks</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React enforces two strict rules about where you can call Hooks. Breaking these
          rules causes subtle bugs and React will warn you in development.
        </p>

        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-4">
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-800">The Two Rules of Hooks</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              {
                rule: "Only call at the top level",
                detail: "Never inside if/else, loops, or nested functions. This ensures hooks run in the same order on every render.",
              },
              {
                rule: "Only call from React functions",
                detail: "Call hooks inside functional components or custom hooks only — never in regular JavaScript functions.",
              },
            ].map(({ rule, detail }) => (
              <li key={rule} className="flex items-start gap-3 px-5 py-4">
                <span className="w-6 h-6 rounded-full bg-rose-100 border border-rose-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-rose-600 text-xs font-bold">!</span>
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{rule}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{detail}</p>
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
            <h3 className="font-bold text-gray-800 text-sm">Functional Components Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["function Foo({ prop }) { return JSX }", "Define a functional component with props"],
              ["const [val, setVal] = useState(init)", "Declare a piece of state"],
              ["setVal(newValue)", "Update state and trigger re-render"],
              ["setVal(prev => prev + 1)", "Functional update — safe with stale state"],
              ["useEffect(() => {}, [])", "Run once on mount"],
              ["useEffect(() => {}, [dep])", "Run when dep changes"],
              ["useEffect(() => { return () => cleanup }, [])", "Mount + unmount cleanup"],
              ["React.memo(Component)", "Skip re-render when props unchanged"],
              ["function useXxx() { ... }", "Define a custom hook"],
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
          Select an answer and hit <strong>Check Answer</strong>.
        </p>
        <QuizWidget questions={quizQuestions} />

        {/* next steps */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          You now know the modern way to build React components. Next, go deeper into
          state and how data flows between components with <strong>Props and State</strong>.
        </p>
        <div className="bg-gradient-to-br from-gray-50 to-rose-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">Up next in this series:</p>
          <div className="space-y-2">
            {[
              ["Props and State", "Deep dive into how data flows down and how state drives your UI"],
              ["React Hooks Deep Dive", "useContext, useReducer, useRef, useMemo, useCallback"],
              ["React Events", "Handling user interactions the React way"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-rose-200 hover:shadow-md transition-all cursor-pointer">
                <ChevronRight className="w-4 h-4 text-rose-400 flex-shrink-0" />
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
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-rose-500 hover:bg-rose-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next<ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default FunctionalComponentsPage;