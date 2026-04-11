import React, { useState, useContext, createContext, useMemo, useCallback } from "react";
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
  Share2,
  GitBranch,
  Layers,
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
    <span className="w-1 h-6 rounded-full bg-fuchsia-500 flex-shrink-0" />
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
      bg: "bg-fuchsia-50", border: "border-fuchsia-200", text: "text-fuchsia-800",
      icon: <Lightbulb className="w-4 h-4 text-fuchsia-400 flex-shrink-0 mt-0.5" />, label: "Tip",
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
              <td key={j} className={`px-4 py-3 text-gray-700 ${j === 0 ? "font-mono text-xs text-fuchsia-700 font-semibold" : ""}`}>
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
// INTERACTIVE: PROP DRILLING VISUALIZER
// ─────────────────────────────────────────────────────────────────────────────
const PropDrillingVisualizer: React.FC = () => {
  const [mode, setMode] = useState<"drilling" | "context">("drilling");
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes = {
    drilling: [
      { id: "App",       level: 0, passes: true,  consumes: false, label: "App",       note: "Has user state — passes it down" },
      { id: "Layout",    level: 1, passes: true,  consumes: false, label: "Layout",    note: "Doesn't need user — just passes it through ❌" },
      { id: "Sidebar",   level: 2, passes: true,  consumes: false, label: "Sidebar",   note: "Doesn't need user — just passes it through ❌" },
      { id: "UserMenu",  level: 3, passes: false, consumes: true,  label: "UserMenu",  note: "Finally uses user — 3 levels of drilling!" },
      { id: "Header",    level: 2, passes: true,  consumes: false, label: "Header",    note: "Doesn't need user — just passes it through ❌" },
      { id: "Avatar",    level: 3, passes: false, consumes: true,  label: "Avatar",    note: "Finally uses user — 3 levels of drilling!" },
    ],
    context: [
      { id: "Provider",  level: 0, passes: false, consumes: false, label: "UserProvider", note: "Wraps the tree — provides user to all children" },
      { id: "Layout",    level: 1, passes: false, consumes: false, label: "Layout",       note: "No user prop needed ✅" },
      { id: "Sidebar",   level: 2, passes: false, consumes: false, label: "Sidebar",      note: "No user prop needed ✅" },
      { id: "UserMenu",  level: 3, passes: false, consumes: true,  label: "UserMenu",     note: "Reads user directly from context ✅" },
      { id: "Header",    level: 2, passes: false, consumes: false, label: "Header",       note: "No user prop needed ✅" },
      { id: "Avatar",    level: 3, passes: false, consumes: true,  label: "Avatar",       note: "Reads user directly from context ✅" },
    ],
  };

  const current = nodes[mode];

  const getBg = (node: typeof current[0]) => {
    if (node.consumes) return "bg-fuchsia-100 border-fuchsia-400 text-fuchsia-800";
    if (node.passes)   return "bg-amber-50 border-amber-300 text-amber-800";
    if (node.id === "Provider") return "bg-fuchsia-500 border-fuchsia-600 text-white";
    return "bg-white border-gray-200 text-gray-700";
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <GitBranch className="w-4 h-4 text-fuchsia-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: Prop Drilling vs Context</span>
      </div>
      <div className="p-5">
        {/* toggle */}
        <div className="flex gap-2 mb-5">
          <button
            onClick={() => setMode("drilling")}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${mode === "drilling" ? "bg-amber-500 text-white border-amber-500 shadow-sm" : "bg-white border-gray-200 text-gray-600 hover:border-amber-300"}`}
          >
            ❌ Prop Drilling
          </button>
          <button
            onClick={() => setMode("context")}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${mode === "context" ? "bg-fuchsia-500 text-white border-fuchsia-500 shadow-sm" : "bg-white border-gray-200 text-gray-600 hover:border-fuchsia-300"}`}
          >
            ✅ Context API
          </button>
        </div>

        {/* tree */}
        <div className="space-y-1.5">
          {current.map((node) => (
            <div
              key={node.id}
              style={{ marginLeft: node.level * 28 }}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${getBg(node)} ${hoveredNode === node.id ? "shadow-md scale-105" : ""}`}>
                <span className="font-mono opacity-60">&lt;</span>
                {node.label}
                <span className="font-mono opacity-60">/&gt;</span>
                {node.passes   && <span className="text-amber-600 text-[10px] font-bold">passes user prop ↓</span>}
                {node.consumes && <span className="text-fuchsia-600 text-[10px] font-bold">uses user</span>}
              </div>
              {hoveredNode === node.id && (
                <div className="ml-2 mt-1 text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 max-w-xs leading-relaxed">
                  {node.note}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* legend */}
        <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-gray-100">
          {mode === "drilling" && (
            <>
              <span className="flex items-center gap-1.5 text-xs text-amber-700"><span className="w-3 h-3 rounded bg-amber-200 border border-amber-300" />Passes prop (not needed here)</span>
              <span className="flex items-center gap-1.5 text-xs text-fuchsia-700"><span className="w-3 h-3 rounded bg-fuchsia-200 border border-fuchsia-300" />Consumes prop</span>
            </>
          )}
          {mode === "context" && (
            <>
              <span className="flex items-center gap-1.5 text-xs text-white bg-fuchsia-500 px-2 py-0.5 rounded-full text-[10px] font-bold">Provider</span>
              <span className="flex items-center gap-1.5 text-xs text-fuchsia-700"><span className="w-3 h-3 rounded bg-fuchsia-100 border border-fuchsia-300" />Reads from context</span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-white border border-gray-200" />No prop needed</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: LIVE THEME CONTEXT DEMO
// ─────────────────────────────────────────────────────────────────────────────
type Theme = "light" | "dark";
interface ThemeCtx { theme: Theme; toggleTheme: () => void; }
const ThemeContext = createContext<ThemeCtx>({ theme: "light", toggleTheme: () => {} });

const ThemeCard: React.FC = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div className={`rounded-xl border p-4 transition-all ${theme === "dark" ? "bg-gray-800 border-gray-600" : "bg-white border-gray-200"}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-bold ${theme === "dark" ? "text-white" : "text-gray-800"}`}>
            ThemeCard (deep child)
          </p>
          <p className={`text-xs mt-0.5 ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
            Current theme: <strong>{theme}</strong> — reads from context
          </p>
        </div>
        <button
          onClick={toggleTheme}
          className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all ${theme === "dark" ? "bg-fuchsia-500 text-white hover:bg-fuchsia-600" : "bg-fuchsia-100 text-fuchsia-700 border border-fuchsia-200 hover:bg-fuchsia-200"}`}
        >
          Toggle Theme
        </button>
      </div>
    </div>
  );
};

const LiveThemeDemo: React.FC = () => {
  const [theme, setTheme] = useState<Theme>("light");
  const toggleTheme = useCallback(() => setTheme((t) => (t === "light" ? "dark" : "light")), []);
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Layers className="w-4 h-4 text-fuchsia-500" />
        <span className="text-sm font-bold text-gray-800">Live Demo: Theme Context</span>
        <span className="ml-auto text-xs text-gray-400">No props passed down — pure context</span>
      </div>
      <div className="p-5">
        <ThemeContext.Provider value={value}>
          <div className={`rounded-xl border p-4 mb-3 transition-all ${theme === "dark" ? "bg-gray-900 border-gray-700" : "bg-gray-50 border-gray-200"}`}>
            <p className={`text-xs font-bold mb-3 uppercase tracking-wide ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
              Provider wraps this entire section
            </p>
            <div className={`rounded-lg border p-3 mb-3 ${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
              <p className={`text-xs font-semibold mb-2 ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                Layout (no theme prop)
              </p>
              <div className={`rounded-lg border p-3 ${theme === "dark" ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-100"}`}>
                <p className={`text-xs font-semibold mb-2 ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                  Content (no theme prop)
                </p>
                <ThemeCard />
              </div>
            </div>
          </div>
        </ThemeContext.Provider>
        <p className="text-xs text-gray-400 text-center">
          Theme toggled from deep inside the tree — no prop drilling at all.
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: CONTEXT PATTERNS EXPLORER
// ─────────────────────────────────────────────────────────────────────────────
const PatternsExplorer: React.FC = () => {
  const [active, setActive] = useState<number | null>(null);

  const patterns = [
    {
      name: "Theme Context",
      icon: "🎨",
      when: "App-wide UI theme (light/dark), color scheme, font size",
      shape: "{ theme: 'light' | 'dark', toggleTheme: () => void }",
      tip: "Combine with localStorage to persist theme across sessions.",
    },
    {
      name: "Auth Context",
      icon: "🔐",
      when: "Current logged-in user, auth token, login/logout functions",
      shape: "{ user: User | null, login: (creds) => void, logout: () => void }",
      tip: "Never store raw passwords. Store the user object and token only.",
    },
    {
      name: "Language / i18n Context",
      icon: "🌐",
      when: "Current locale, translation function, RTL/LTR direction",
      shape: "{ locale: string, t: (key: string) => string, dir: 'ltr' | 'rtl' }",
      tip: "Pair with a translation library like react-i18next for full i18n support.",
    },
    {
      name: "Toast / Notification Context",
      icon: "🔔",
      when: "Show global notifications or toast messages from anywhere",
      shape: "{ addToast: (msg: string, type) => void, toasts: Toast[] }",
      tip: "Keep the toast list in the provider's state and render it at the root level.",
    },
    {
      name: "Modal Context",
      icon: "📦",
      when: "Open/close modals from deeply nested components",
      shape: "{ openModal: (content: ReactNode) => void, closeModal: () => void }",
      tip: "Render one <Modal> at the root. Pass any JSX as content via context.",
    },
    {
      name: "Cart / Store Context",
      icon: "🛒",
      when: "Shopping cart state accessible across the whole app",
      shape: "{ items: CartItem[], addItem, removeItem, total: number }",
      tip: "For complex cart logic, combine with useReducer instead of useState.",
    },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Share2 className="w-4 h-4 text-fuchsia-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: Common Context Patterns</span>
        <span className="ml-auto text-xs text-gray-400">Click any pattern</span>
      </div>
      <div className="divide-y divide-gray-100">
        {patterns.map((p, i) => (
          <div key={p.name} className="cursor-pointer" onClick={() => setActive(active === i ? null : i)}>
            <div className={`flex items-center gap-3 px-5 py-3.5 transition-colors ${active === i ? "bg-fuchsia-50" : "hover:bg-gray-50"}`}>
              <span className="text-xl">{p.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">{p.name}</p>
                <p className="text-xs text-gray-400 mt-0.5 truncate">{p.when}</p>
              </div>
              <ChevronRight className={`w-4 h-4 text-gray-300 transition-transform ${active === i ? "rotate-90" : ""}`} />
            </div>
            {active === i && (
              <div className="px-5 pb-5 bg-fuchsia-50 border-t border-fuchsia-100 space-y-3 pt-3">
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">When to use</p>
                  <p className="text-sm text-gray-700">{p.when}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Context shape</p>
                  <div className="bg-gray-900 rounded-lg px-4 py-2">
                    <code className="text-xs font-mono text-fuchsia-300">{p.shape}</code>
                  </div>
                </div>
                <div className="flex items-start gap-2 bg-white border border-fuchsia-100 rounded-xl px-3 py-2.5">
                  <Lightbulb className="w-3.5 h-3.5 text-fuchsia-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-fuchsia-800 leading-relaxed">{p.tip}</p>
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
                <span className="text-fuchsia-500 font-bold mr-2">Q{qIdx + 1}.</span>{q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls = "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all ";
                if (!isRevealed) cls += selected[qIdx] === oIdx ? "border-fuchsia-400 bg-fuchsia-50 text-fuchsia-800 font-medium" : "border-gray-200 hover:border-fuchsia-300 hover:bg-fuchsia-50/50 text-gray-700";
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
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${selected[qIdx] !== null ? "bg-fuchsia-500 hover:bg-fuchsia-600 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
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
const ReactContextAPIPage: React.FC = () => {

  const propDrillingProblem = `// ❌ Prop drilling — user passed through 3 levels of components
//    that don't even use it

function App() {
  const [user, setUser] = useState({ name: "Sara", role: "Admin" });
  return <Layout user={user} />;         // Layout doesn't need user
}

function Layout({ user }) {
  return <Sidebar user={user} />;        // Sidebar doesn't need user
}

function Sidebar({ user }) {
  return <UserMenu user={user} />;       // Sidebar doesn't need user
}

function UserMenu({ user }) {
  return <p>Welcome, {user.name}!</p>;   // Finally — this is the only one that needs it
}

// The problem:
// - Layout and Sidebar are "burdened" with a prop they don't use
// - If the shape of user changes, you update every intermediate component
// - Adding a new consumer deep in the tree requires threading through again`;

  const createContextBasic = `import { createContext, useContext, useState } from 'react';

// Step 1: Create the context with a default value
// The default is used when a component is rendered OUTSIDE a Provider
const UserContext = createContext<{
  user: { name: string; role: string } | null;
}>({ user: null });

// Step 2: Create a Provider component that holds the state
function UserProvider({ children }: { children: React.ReactNode }) {
  const [user] = useState({ name: "Sara", role: "Admin" });

  return (
    <UserContext.Provider value={{ user }}>
      {children}
    </UserContext.Provider>
  );
}

// Step 3: Wrap your app (or a subtree) with the Provider
function App() {
  return (
    <UserProvider>
      <Layout />    {/* No user prop needed here! */}
    </UserProvider>
  );
}

// Step 4: Consume the context anywhere in the tree
function UserMenu() {
  const { user } = useContext(UserContext);
  return <p>Welcome, {user?.name}!</p>;
}`;

  const customHookPattern = `// Best practice: wrap useContext in a custom hook
// This gives you a clean API and error checking

import { createContext, useContext, useState } from 'react';

interface AuthContextType {
  user: User | null;
  login:  (credentials: Credentials) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Provider component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (credentials: Credentials) => {
    const data = await api.login(credentials);
    setUser(data.user);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook — much cleaner than calling useContext directly
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}

// Usage — clean, no imports of AuthContext needed
function ProfilePage() {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Redirect to="/login" />;
  return (
    <div>
      <h1>Hello, {user!.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}`;

  const themeContextFull = `import { createContext, useContext, useState, useMemo, useCallback } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');

  // ✅ Stable callback — won't cause unnecessary re-renders
  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }, []);

  // ✅ Memoized value — context consumers only re-render when theme changes
  const value = useMemo(
    () => ({ theme, toggleTheme, isDark: theme === 'dark' }),
    [theme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}

// Usage anywhere in the tree
function NavBar() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <nav className={isDark ? 'bg-gray-900' : 'bg-white'}>
      <button onClick={toggleTheme}>
        {isDark ? '☀️ Light' : '🌙 Dark'}
      </button>
    </nav>
  );
}`;

  const multipleContexts = `// Multiple contexts can be nested — each serves a different purpose
// Order matters: inner providers can consume outer ones

function App() {
  return (
    <ThemeProvider>          {/* outermost — app-wide theme */}
      <AuthProvider>         {/* auth depends on nothing */}
        <CartProvider>       {/* cart may depend on auth */}
          <ToastProvider>    {/* toasts are UI-only */}
            <Router>
              <AppRoutes />
            </Router>
          </ToastProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

// Any component can consume any or multiple contexts:
function CheckoutButton() {
  const { user }     = useAuth();
  const { items }    = useCart();
  const { addToast } = useToast();
  const { theme }    = useTheme();

  const handleCheckout = async () => {
    if (!user) { addToast('Please log in first', 'warning'); return; }
    await processCheckout(items);
    addToast('Order placed!', 'success');
  };

  return (
    <button className={theme === 'dark' ? 'btn-dark' : 'btn'} onClick={handleCheckout}>
      Checkout ({items.length} items)
    </button>
  );
}`;

  const contextWithReducer = `import { createContext, useContext, useReducer, useMemo } from 'react';

// Combine Context + useReducer for complex state
interface CartItem { id: number; name: string; price: number; qty: number; }
type CartState = { items: CartItem[] };
type CartAction =
  | { type: 'ADD';    item: CartItem }
  | { type: 'REMOVE'; id: number }
  | { type: 'CLEAR' };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD':
      const existing = state.items.find((i) => i.id === action.item.id);
      if (existing) {
        return { items: state.items.map((i) => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { items: [...state.items, { ...action.item, qty: 1 }] };
    case 'REMOVE':
      return { items: state.items.filter((i) => i.id !== action.id) };
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  total: number;
} | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const total = useMemo(
    () => state.items.reduce((sum, i) => sum + i.price * i.qty, 0),
    [state.items]
  );

  const value = useMemo(() => ({ state, dispatch, total }), [state, total]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}

// Usage
function AddToCartButton({ product }: { product: CartItem }) {
  const { dispatch } = useCart();
  return (
    <button onClick={() => dispatch({ type: 'ADD', item: product })}>
      Add to Cart
    </button>
  );
}`;

  const contextPerformance = `// ❌ Bad: Entire app re-renders when ANY context value changes
const AppContext = createContext({
  user: null,
  theme: 'light',
  cart: [],
  notifications: [],
  // All in one context — changing cart re-renders EVERY consumer
});

// ✅ Good: Split by update frequency — each consumer only re-renders
// when its specific context changes
const UserContext         = createContext(null);   // rarely changes
const ThemeContext        = createContext(null);   // changes on toggle
const CartContext         = createContext(null);   // changes on add/remove
const NotificationContext = createContext(null);  // changes frequently

// ✅ Also good: memoize context value to prevent unnecessary re-renders
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const toggleTheme = useCallback(() => setTheme(t => t === 'light' ? 'dark' : 'light'), []);

  // Without useMemo: new object every render → all consumers re-render
  // With useMemo: same object reference when theme hasn't changed
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}`;

  const contextVsRedux = `// Context API is great for:
// ✅ Low-frequency updates (theme, auth, locale)
// ✅ Simple state shape
// ✅ Small to medium apps
// ✅ No extra dependencies needed

// Consider Redux / Zustand when:
// ⚠️  Very frequent updates (e.g., live data, animations)
// ⚠️  Complex state with many actions and derived values
// ⚠️  Need time-travel debugging or Redux DevTools
// ⚠️  Large team that benefits from stricter patterns

// Rule of thumb:
// Start with Context → add Redux/Zustand only when you hit real pain points

// Zustand (minimal, no Provider needed)
import { create } from 'zustand';

const useUserStore = create((set) => ({
  user: null,
  login:  (user)  => set({ user }),
  logout: ()      => set({ user: null }),
}));

// Context equivalent
const { user, login, logout } = useUserStore();`;

  const defaultValuePattern = `// Always provide a meaningful default to createContext
// This is the fallback when a component is used outside a Provider

// ❌ Bad default — causes silent bugs
const UserContext = createContext(undefined);
// useContext(UserContext) returns undefined — crash with no clear error

// ✅ Option 1: Null default + throw in custom hook (recommended)
const UserContext = createContext<UserContextType | null>(null);

export function useUser() {
  const ctx = useContext(UserContext);
  if (ctx === null) {
    throw new Error('useUser must be used within a <UserProvider>');
    // Clear error message pinpoints the exact problem
  }
  return ctx;
}

// ✅ Option 2: Safe default value (for contexts with optional providers)
const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => {},  // no-op fallback
});
// Safe to use without a Provider — just gets default values`;

  const doCode = `// ✅ Split contexts by concern and update frequency
const ThemeContext = createContext(null);
const AuthContext  = createContext(null);

// ✅ Wrap useContext in a custom hook with error guard
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme outside ThemeProvider');
  return ctx;
}

// ✅ Memoize context value to prevent unnecessary re-renders
const value = useMemo(
  () => ({ theme, toggleTheme }),
  [theme, toggleTheme]
);`;

  const dontCode = `// ❌ Don't put everything in one giant context
const AppContext = createContext({
  user, theme, cart, modals, toasts  // too much in one place
});

// ❌ Don't pass a new object literal directly — re-renders everything
<MyContext.Provider value={{ theme, toggleTheme }}>
  {children}
</MyContext.Provider>
// New object every render! Use useMemo instead.

// ❌ Don't use context for frequently-changing values (e.g., mouse position)
// Every consumer re-renders on every mouse move — very expensive`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What problem does the Context API solve?",
      options: [
        "It makes API calls faster",
        "It replaces useState for all state management",
        "It eliminates prop drilling — sharing data across many components without manually passing props through every level",
        "It prevents components from re-rendering",
      ],
      correctIndex: 2,
      explanation: "Prop drilling is passing props through intermediate components that don't need them just to reach a deeply nested consumer. Context lets any component in the tree read shared data directly without threading props through every level.",
    },
    {
      question: "What are the three steps to use Context?",
      options: [
        "import, export, consume",
        "createContext, Provider, useContext",
        "useState, useEffect, useContext",
        "createContext, connect, mapStateToProps",
      ],
      correctIndex: 1,
      explanation: "1) createContext() creates the context object. 2) Context.Provider wraps the component tree and provides the value. 3) useContext(MyContext) reads the value inside any child component.",
    },
    {
      question: "What happens when the context value changes?",
      options: [
        "Only the Provider component re-renders",
        "Nothing — context is static",
        "Every component that calls useContext for that context re-renders",
        "Only the nearest consumer re-renders",
      ],
      correctIndex: 2,
      explanation: "When the value passed to a Provider changes, React re-renders ALL components that consume that context via useContext. This is why splitting contexts and memoizing values with useMemo is important for performance.",
    },
    {
      question: "Why should you wrap context value in useMemo?",
      options: [
        "useMemo is required for context to work",
        "Without useMemo, a new object is created every render — even unchanged context causes all consumers to re-render",
        "useMemo makes the context value available globally",
        "It prevents the Provider from re-rendering",
      ],
      correctIndex: 1,
      explanation: "Object literals ({ a, b }) create a new reference every render. Even if a and b haven't changed, consumers see a 'new' object and re-render. useMemo returns the same object reference when dependencies haven't changed.",
    },
    {
      question: "When should you consider using Redux or Zustand instead of Context?",
      options: [
        "For any state shared between 2 or more components",
        "When your app has more than 5 pages",
        "For very frequent updates, complex derived state, or when you need time-travel debugging",
        "Context should never be used — always use Redux",
      ],
      correctIndex: 2,
      explanation: "Context is great for low-frequency updates like theme, auth, and locale. For highly dynamic state (live feeds, complex business logic, frequent updates), dedicated state managers like Zustand or Redux offer better performance and developer tooling.",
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
          <span className="text-fuchsia-600 font-semibold">Context API</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-fuchsia-500 hover:bg-fuchsia-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next<ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* hero */}
        <div className="bg-gradient-to-br from-fuchsia-50 to-pink-50 border border-fuchsia-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-fuchsia-700 bg-fuchsia-100 border border-fuchsia-200 px-3 py-1 rounded-full mb-3 uppercase">Tutorial</span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">React Context API</h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            The Context API is React's built-in solution for sharing data across a component
            tree without manually passing props at every level. Master it to build clean,
            scalable architecture for themes, auth, carts, and more.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Prop Drilling", "createContext", "Provider", "useContext", "Custom Hook Pattern", "Multiple Contexts", "Context + useReducer", "Performance", "Context vs Redux"].map((tag) => (
              <span key={tag} className="text-xs font-medium bg-white border border-fuchsia-200 text-fuchsia-700 px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        {/* prop drilling */}
        <SectionHeading>The Problem: Prop Drilling</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          As your component tree grows, you often need to share data — like the current
          user, theme, or cart — across many levels. Without Context, you'd pass this data
          as props through <em>every intermediate component</em>, even ones that don't use
          it. This is called <strong>prop drilling</strong>, and it creates tight coupling
          and maintenance headaches.
        </p>

        <CodeBlock filename="PropDrilling.tsx" code={propDrillingProblem} />

        {/* visual */}
        <PropDrillingVisualizer />

        {/* solution: context */}
        <SectionHeading>The Solution: createContext + Provider + useContext</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The Context API solves prop drilling in three steps: create the context, wrap
          a part of your tree with a <IC>Provider</IC> that holds the value, and read
          that value from any descendant with <IC>useContext</IC> — regardless of depth.
        </p>

        <CodeBlock filename="UserContext.tsx" code={createContextBasic} />

        <Callout type="note">
          The default value passed to <IC>createContext()</IC> is only used when a
          component is rendered <strong>outside</strong> any matching Provider. It is
          not the initial state of the Provider — that's defined inside the Provider
          component itself.
        </Callout>

        {/* live demo */}
        <LiveThemeDemo />

        {/* custom hook pattern */}
        <SectionHeading>Best Practice: Wrap in a Custom Hook</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Calling <IC>useContext(SomeContext)</IC> directly in consumer components is
          fine, but the <strong>custom hook pattern</strong> is far cleaner. It hides
          the context internals, provides a clear import name, and — most importantly —
          throws a helpful error if you forget to add the Provider.
        </p>

        <CodeBlock filename="AuthContext.tsx" code={customHookPattern} />

        <Callout type="tip">
          The error guard <IC>{"if (!ctx) throw new Error('...')"}</IC> is the single
          most useful habit when writing Context. It turns a cryptic{" "}
          <IC>Cannot read properties of undefined</IC> crash into a clear message that
          tells you exactly what to fix.
        </Callout>

        {/* full theme example */}
        <SectionHeading>Full Example: Theme Context with useMemo</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Here is a complete, production-ready theme context with proper performance
          optimization. Notice how <IC>useMemo</IC> and <IC>useCallback</IC> prevent
          unnecessary re-renders in context consumers.
        </p>

        <CodeBlock filename="ThemeContext.tsx" code={themeContextFull} />

        {/* multiple contexts */}
        <SectionHeading>Composing Multiple Contexts</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Real apps typically have several contexts — one for auth, one for theme, one
          for the cart. Each context is independent and focused on one concern. Nest
          their Providers at the app root and consume any of them from anywhere in the tree.
        </p>

        <CodeBlock filename="App.tsx" code={multipleContexts} />

        <Callout type="tip">
          If nesting many Providers feels messy, extract a single{" "}
          <IC>AppProviders</IC> component that wraps them all. Your{" "}
          <IC>main.tsx</IC> stays clean: <IC>{"<AppProviders><App /></AppProviders>"}</IC>.
        </Callout>

        {/* context + reducer */}
        <SectionHeading>Context + useReducer — Scalable State</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          For complex state with many possible actions — like a shopping cart — combine
          Context with <IC>useReducer</IC>. The reducer handles all state transitions
          predictably, and Context distributes both state and dispatch to the whole tree.
          This is a lightweight alternative to Redux.
        </p>

        <CodeBlock filename="CartContext.tsx" code={contextWithReducer} />

        {/* performance */}
        <SectionHeading>Context Performance — Avoid Unnecessary Re-renders</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Context's biggest footgun is performance. When the context value changes, every
          consumer re-renders — even if the part they use didn't change. Two rules keep
          context fast: <strong>split contexts by concern</strong>, and{" "}
          <strong>always memoize the value</strong> object.
        </p>

        <CodeBlock filename="context-performance.tsx" code={contextPerformance} />

        <ComparisonTable
          headers={["Scenario", "Impact", "Fix"]}
          rows={[
            ["One big context object", "All consumers re-render on any change", "Split into separate contexts by update frequency"],
            ["Value passed as literal: {{ a, b }}", "New object every render — all consumers re-render", "Wrap in useMemo(() => ({ a, b }), [a, b])"],
            ["Callback as value without useCallback", "New function reference every render", "Wrap in useCallback"],
            ["Frequently updating data in context", "Constant re-renders across tree", "Use Zustand/Redux or keep in local state"],
          ]}
        />

        {/* common patterns */}
        <SectionHeading>Common Context Patterns in Production</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Context is most useful for a handful of well-understood patterns. Explore
          the most common ones below — including typical context shapes and pro tips:
        </p>

        <PatternsExplorer />

        {/* context vs redux */}
        <SectionHeading>Context vs Redux vs Zustand</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Context is not a replacement for every state manager. Understanding when to
          use each tool prevents over-engineering and under-engineering alike.
        </p>

        <CodeBlock filename="context-vs-redux.ts" code={contextVsRedux} />

        <ComparisonTable
          headers={["", "Context API", "Zustand", "Redux Toolkit"]}
          rows={[
            ["Setup", "Zero — built-in", "Minimal", "Medium"],
            ["Best for", "Low-frequency global state", "Simple to medium apps", "Complex, large-scale apps"],
            ["DevTools", "React DevTools", "Dedicated extension", "Redux DevTools (time-travel)"],
            ["Performance", "Good with useMemo", "Excellent", "Excellent"],
            ["Learning curve", "Low", "Very Low", "Medium"],
            ["Bundle size", "0 kb (built-in)", "~1 kb", "~10 kb"],
          ]}
        />

        {/* default value pattern */}
        <SectionHeading>Default Values — The Right Way</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The default value in <IC>createContext(default)</IC> is a safety net. Choose
          it carefully — a bad default causes silent bugs while a good one with a clear
          error message catches mistakes immediately.
        </p>

        <CodeBlock filename="context-defaults.ts" code={defaultValuePattern} />

        {/* do / don't */}
        <SectionHeading>Common Mistakes</SectionHeading>
        <DoDont doCode={doCode} dontCode={dontCode} />

        {/* quick reference */}
        <SectionHeading>Quick Reference</SectionHeading>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">Context API Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["createContext(default)", "Create a context object — default used outside Provider"],
              ["<Ctx.Provider value={val}>", "Provide value to all descendants"],
              ["useContext(MyContext)", "Read context value in any child component"],
              ["useMemo(() => ({...}), [deps])", "Memoize context value — prevents mass re-renders"],
              ["useCallback(fn, [])", "Stable function reference for context callbacks"],
              ["Custom hook + error guard", "Wrap useContext — clear errors + clean API"],
              ["Split contexts by concern", "Theme, Auth, Cart as separate contexts"],
              ["Context + useReducer", "Lightweight Redux alternative for complex state"],
              ["null default + throw in hook", "Best pattern for catching missing Providers"],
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
          5 questions covering Context API fundamentals and best practices.
        </p>
        <QuizWidget questions={quizQuestions} />

        {/* next steps */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          You now understand the Context API deeply. The natural next step is
          <strong> useReducer</strong> — which pairs perfectly with Context for managing
          complex state, and is the foundation of the Redux pattern.
        </p>
        <div className="bg-gradient-to-br from-gray-50 to-fuchsia-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">Up next in this series:</p>
          <div className="space-y-2">
            {[
              ["React useReducer", "Complex state management with actions and reducers"],
              ["React Custom Hooks", "Extract and share stateful logic — including context logic"],
              ["React Router", "Client-side routing and navigation for multi-page React apps"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-fuchsia-200 hover:shadow-md transition-all cursor-pointer">
                <ChevronRight className="w-4 h-4 text-fuchsia-400 flex-shrink-0" />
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
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-fuchsia-500 hover:bg-fuchsia-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next<ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReactContextAPIPage;