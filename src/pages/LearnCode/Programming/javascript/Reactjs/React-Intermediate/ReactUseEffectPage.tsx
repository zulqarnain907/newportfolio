import React, { useState, useEffect, useRef } from "react";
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
  RefreshCw,
  Clock,
  Activity,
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
    <span className="w-1 h-6 rounded-full bg-teal-500 flex-shrink-0" />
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
      bg: "bg-teal-50", border: "border-teal-200", text: "text-teal-800",
      icon: <Lightbulb className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />, label: "Tip",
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
          {headers.map((h) => <th key={h} className="px-4 py-3 text-left font-semibold text-gray-700">{h}</th>)}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {rows.map((row, i) => (
          <tr key={i} className="hover:bg-gray-50 transition-colors">
            {row.map((cell, j) => (
              <td key={j} className={`px-4 py-3 text-gray-700 ${j === 0 ? "font-mono text-xs text-teal-700 font-semibold" : ""}`}>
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
// INTERACTIVE: DEPENDENCY ARRAY SANDBOX
// ─────────────────────────────────────────────────────────────────────────────
const DepArraySandbox: React.FC = () => {
  const [mode, setMode] = useState<"none" | "empty" | "deps">("empty");
  const [count, setCount] = useState(0);
  const [name, setName]   = useState("Sara");
  const [log, setLog]     = useState<{ msg: string; time: string; color: string }[]>([]);
  const runRef            = useRef(0);

  const addLog = (msg: string, color: string) => {
    const time = new Date().toLocaleTimeString("en", { hour12: false });
    setLog((l) => [...l.slice(-6), { msg, time, color }]);
  };

  useEffect(() => {
    runRef.current += 1;
    if (mode === "none") {
      addLog(`🔁 Effect ran (count=${count}, name=${name}) — run #${runRef.current}`, "text-amber-700");
    }
  });

  useEffect(() => {
    if (mode === "empty") {
      runRef.current += 1;
      addLog(`✅ Effect ran ONCE on mount — run #${runRef.current}`, "text-teal-700");
    }
  }, []);

  useEffect(() => {
    if (mode === "deps") {
      runRef.current += 1;
      addLog(`🎯 Effect ran because count changed → count=${count}`, "text-blue-700");
    }
  }, [count]);

  const clearLog = () => { setLog([]); runRef.current = 0; };

  const descriptions = {
    none:  { label: "No dep array", tag: "Runs after EVERY render", color: "bg-amber-100 border-amber-300 text-amber-800" },
    empty: { label: "Empty [] array", tag: "Runs ONCE on mount", color: "bg-teal-100 border-teal-300 text-teal-800" },
    deps:  { label: "With [count]", tag: "Runs when count changes", color: "bg-blue-100 border-blue-300 text-blue-800" },
  };

  const d = descriptions[mode];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Activity className="w-4 h-4 text-teal-500" />
        <span className="text-sm font-bold text-gray-800">Live Demo: Dependency Array Behaviour</span>
        <span className="ml-auto text-xs text-gray-400">Interact and watch the log</span>
      </div>
      <div className="p-5 space-y-4">
        {/* mode selector */}
        <div className="grid grid-cols-3 gap-2">
          {(["none", "empty", "deps"] as const).map((m) => (
            <button
              key={m}
              onClick={() => { clearLog(); setMode(m); }}
              className={`py-2 px-2 rounded-xl text-xs font-semibold border-2 transition-all text-center leading-tight ${mode === m ? descriptions[m].color + " shadow-sm" : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"}`}
            >
              {descriptions[m].label}
            </button>
          ))}
        </div>

        {/* active mode badge */}
        <div className={`${d.color} border rounded-xl px-4 py-2.5 flex items-center gap-2`}>
          <Zap className="w-4 h-4 flex-shrink-0" />
          <div>
            <span className="text-xs font-bold">{d.label}: </span>
            <span className="text-xs">{d.tag}</span>
          </div>
        </div>

        {/* controls */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3">
            <p className="text-xs font-semibold text-gray-500 mb-2">count state</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setCount(c => c + 1)} className="px-3 py-1.5 bg-teal-500 text-white text-sm font-bold rounded-lg hover:bg-teal-600 transition-colors">+1</button>
              <span className="text-xl font-extrabold text-teal-700 w-8 text-center">{count}</span>
              <button onClick={() => setCount(0)} className="px-2 py-1.5 bg-gray-200 text-gray-600 text-xs font-semibold rounded-lg hover:bg-gray-300 transition-colors">Reset</button>
            </div>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3">
            <p className="text-xs font-semibold text-gray-500 mb-2">name state</p>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="Change name..."
            />
          </div>
        </div>

        {/* log */}
        <div className="bg-gray-900 rounded-xl p-3 min-h-[100px]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-gray-500">// Effect log</span>
            <button onClick={clearLog} className="text-xs text-gray-500 hover:text-gray-300 transition-colors flex items-center gap-1">
              <RefreshCw className="w-3 h-3" />clear
            </button>
          </div>
          {log.length === 0 ? (
            <p className="text-xs text-gray-600 font-mono">Interact above to see effects run...</p>
          ) : (
            log.map((entry, i) => (
              <p key={i} className={`text-xs font-mono leading-6 ${entry.color.replace("text-", "text-")}`}>
                <span className="text-gray-600 mr-2">{entry.time}</span>{entry.msg}
              </p>
            ))
          )}
        </div>

        <p className="text-xs text-gray-400 text-center">
          {mode === "none" && "⚠️ No dep array → effect fires on every single state change, even unrelated ones."}
          {mode === "empty" && "✅ Empty [] → effect runs exactly once after first render. Changing count or name has no effect."}
          {mode === "deps" && "🎯 [count] → effect only fires when count changes. Changing name does NOT trigger it."}
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: CLEANUP DEMO — LIVE TIMER
// ─────────────────────────────────────────────────────────────────────────────
const CleanupDemo: React.FC = () => {
  const [mounted, setMounted] = useState(true);
  const [log, setLog]         = useState<string[]>(["Component mounted ✅"]);

  const TimerChild: React.FC = () => {
  

    useEffect(() => {
      const addLog = (msg: string) => setLog((l) => [...l.slice(-7), msg]);
      addLog("⚡ useEffect ran → interval started");
   
      return () => {
        addLog("🧹 Cleanup ran → interval cleared");
      };
    }, []);

    return (
      <div className="flex items-center gap-3 bg-teal-50 border border-teal-200 rounded-xl px-4 py-3">
        <Clock className="w-5 h-5 text-teal-500" />
        <div>
          <p className="text-sm font-bold text-teal-800">Timer Component</p>
          {/* <p className="text-xs text-teal-600 mt-0.5">Running for <strong>{seconds}s</strong></p> */}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <RefreshCw className="w-4 h-4 text-teal-500" />
        <span className="text-sm font-bold text-gray-800">Live Demo: Cleanup Function — Mount & Unmount</span>
      </div>
      <div className="p-5 space-y-4">
        <div className="flex gap-3">
          <button
            onClick={() => { setMounted(true); setLog((l) => [...l, "Component mounted ✅"]); }}
            disabled={mounted}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${mounted ? "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed" : "bg-teal-500 text-white border-teal-500 hover:bg-teal-600"}`}
          >
            Mount Component
          </button>
          <button
            onClick={() => { setMounted(false); setLog((l) => [...l, "Component unmounted ❌"]); }}
            disabled={!mounted}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${!mounted ? "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed" : "bg-red-500 text-white border-red-500 hover:bg-red-600"}`}
          >
            Unmount Component
          </button>
        </div>

        {mounted ? <TimerChild /> : (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
            <span className="text-lg">💀</span>
            <p className="text-sm font-semibold text-red-700">Timer Component is unmounted</p>
          </div>
        )}

        <div className="bg-gray-900 rounded-xl p-3 min-h-[120px]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-gray-500">// Lifecycle log</span>
            <button onClick={() => setLog([])} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">clear</button>
          </div>
          {log.map((entry, i) => (
            <p key={i} className={`text-xs font-mono leading-6 ${
              entry.includes("Cleanup") ? "text-amber-400" :
              entry.includes("mounted ✅") || entry.includes("interval started") ? "text-teal-400" :
              entry.includes("unmounted") ? "text-red-400" :
              "text-gray-400"
            }`}>{entry}</p>
          ))}
        </div>
        <p className="text-xs text-gray-400 text-center">
          Unmount the component to see the cleanup function run and the interval stop.
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: USE-CASES EXPLORER
// ─────────────────────────────────────────────────────────────────────────────
const UseCasesExplorer: React.FC = () => {
  const [active, setActive] = useState<number | null>(0);

  const useCases = [
    {
      icon: "🌐",
      title: "Data Fetching",
      when: "Fetch data from an API when a component mounts or when a dependency changes.",
      deps: "[userId]  or  []",
      cleanup: "Abort the fetch with AbortController to prevent stale state.",
      code: `useEffect(() => {
  const controller = new AbortController();

  const fetchUser = async () => {
    try {
      const res = await fetch(\`/api/users/\${userId}\`, {
        signal: controller.signal,
      });
      const data = await res.json();
      setUser(data);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message);
    }
  };

  fetchUser();
  return () => controller.abort();  // cleanup: cancel on unmount
}, [userId]);`,
    },
    {
      icon: "⏱",
      title: "Timers & Intervals",
      when: "Start a timer or interval when the component mounts. Always clear it on unmount.",
      deps: "[]  (run once)",
      cleanup: "clearInterval / clearTimeout — prevents memory leaks.",
      code: `useEffect(() => {
  const intervalId = setInterval(() => {
    setTime(new Date());
  }, 1000);

  return () => clearInterval(intervalId);  // ✅ always clean up
}, []);`,
    },
    {
      icon: "📡",
      title: "WebSocket / Subscriptions",
      when: "Subscribe to real-time data streams, WebSockets, or event emitters.",
      deps: "[]  or  [channel]",
      cleanup: "Disconnect / unsubscribe to prevent duplicate listeners and memory leaks.",
      code: `useEffect(() => {
  const ws = new WebSocket('wss://api.example.com/live');

  ws.onmessage = (event) => {
    setMessages((m) => [...m, JSON.parse(event.data)]);
  };

  ws.onerror = (err) => setError('WebSocket error');

  return () => ws.close();  // ✅ disconnect on unmount
}, []);`,
    },
    {
      icon: "🎯",
      title: "DOM / Event Listeners",
      when: "Add global event listeners (scroll, resize, keydown) imperatively.",
      deps: "[]  or  [handler]",
      cleanup: "removeEventListener — prevents handler from running after unmount.",
      code: `useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  };

  document.addEventListener('keydown', handleKeyDown);

  return () => {
    document.removeEventListener('keydown', handleKeyDown);
  };
}, [onClose]);`,
    },
    {
      icon: "📌",
      title: "Syncing with External Store",
      when: "Keep React state in sync with an external source (localStorage, URL params, third-party lib).",
      deps: "[key]  or specific dep",
      cleanup: "Rarely needed — but unsubscribe if the external store has listeners.",
      code: `useEffect(() => {
  // Sync state TO localStorage whenever theme changes
  localStorage.setItem('theme', theme);
  document.documentElement.setAttribute('data-theme', theme);
}, [theme]);  // runs every time theme changes`,
    },
    {
      icon: "📜",
      title: "Document Title / Meta",
      when: "Update the browser tab title or meta tags based on current page/state.",
      deps: "[title]",
      cleanup: "Optionally reset to default title on unmount.",
      code: `useEffect(() => {
  const previousTitle = document.title;
  document.title = \`\${pageTitle} | MyApp\`;

  return () => {
    document.title = previousTitle;  // restore on unmount
  };
}, [pageTitle]);`,
    },
    {
      icon: "🎬",
      title: "Third-party Libraries",
      when: "Initialise libraries that need a DOM node (charts, maps, video players, editors).",
      deps: "[]  (initialise once)",
      cleanup: "Call the library's destroy/dispose method to prevent memory leaks.",
      code: `useEffect(() => {
  // Initialise Chart.js when component mounts
  const ctx = canvasRef.current?.getContext('2d');
  const chart = new Chart(ctx, { type: 'bar', data: chartData });

  return () => chart.destroy();  // ✅ cleanup on unmount
}, []);`,
    },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Zap className="w-4 h-4 text-teal-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: useEffect Use-Cases</span>
        <span className="ml-auto text-xs text-gray-400">Click any use case</span>
      </div>
      <div className="divide-y divide-gray-100">
        {useCases.map((u, i) => (
          <div key={u.title} className="cursor-pointer" onClick={() => setActive(active === i ? null : i)}>
            <div className={`flex items-center gap-3 px-5 py-3.5 transition-colors ${active === i ? "bg-teal-50" : "hover:bg-gray-50"}`}>
              <span className="text-xl">{u.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">{u.title}</p>
                <p className="text-xs text-gray-400 mt-0.5 truncate">{u.when}</p>
              </div>
              <ChevronRight className={`w-4 h-4 text-gray-300 transition-transform ${active === i ? "rotate-90" : ""}`} />
            </div>
            {active === i && (
              <div className="px-5 pb-5 bg-teal-50 border-t border-teal-100 pt-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white border border-teal-100 rounded-xl p-3">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Dependency array</p>
                    <code className="text-xs font-mono font-bold text-teal-700">{u.deps}</code>
                  </div>
                  <div className="bg-white border border-teal-100 rounded-xl p-3">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Cleanup needed</p>
                    <p className="text-xs text-gray-700 leading-relaxed">{u.cleanup}</p>
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden border border-gray-700">
                  <div className="px-4 py-2 bg-gray-800 border-b border-gray-700">
                    <span className="text-xs font-mono text-gray-400">{u.title}.tsx</span>
                  </div>
                  <pre className="bg-gray-900 p-4 overflow-x-auto text-sm leading-7">
                    <code className="font-mono text-gray-100 whitespace-pre">{u.code}</code>
                  </pre>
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
        const isCorrect  = selected[qIdx] === q.correctIndex;
        return (
          <div key={qIdx} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-gray-50 border-b border-gray-100 px-5 py-3">
              <p className="text-sm font-semibold text-gray-800">
                <span className="text-teal-600 font-bold mr-2">Q{qIdx + 1}.</span>{q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls = "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all ";
                if (!isRevealed) cls += selected[qIdx] === oIdx ? "border-teal-400 bg-teal-50 text-teal-800 font-medium" : "border-gray-200 hover:border-teal-300 hover:bg-teal-50/50 text-gray-700";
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
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${selected[qIdx] !== null ? "bg-teal-500 hover:bg-teal-600 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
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
const ReactUseEffectTutorialPage: React.FC = () => {

  const whatIsEffect = `// useEffect lets you run code AFTER React renders the component.
// It is for "side effects" — things that happen outside of rendering:
//   • Fetching data from an API
//   • Setting up a timer or interval
//   • Subscribing to a WebSocket
//   • Adding a DOM event listener
//   • Updating document.title
//   • Initialising a third-party library

import { useEffect } from 'react';

function MyComponent() {
  useEffect(() => {
    // This code runs AFTER the component is painted to the screen
    console.log('Component rendered!');
  });

  return <div>Hello</div>;
}`;

  const syntaxBreakdown = `useEffect(
  () => {
    // 1️⃣  SETUP — your effect code runs here
    //    (fetch data, start timer, add listener, etc.)

    return () => {
      // 2️⃣  CLEANUP (optional) — runs before the next effect
      //    AND when the component unmounts
      //    (clear timer, cancel fetch, remove listener, etc.)
    };
  },
  [dep1, dep2]  // 3️⃣  DEPENDENCY ARRAY — controls when effect re-runs
);`;

  const depArrayPatterns = `// ─── Pattern 1: No dependency array ─────────────────────────
// Runs after EVERY render — usually not what you want
useEffect(() => {
  console.log('Rendered!');          // fires on every render
});

// ─── Pattern 2: Empty array [] ────────────────────────────
// Runs ONCE after the first render (mount) — equivalent to componentDidMount
useEffect(() => {
  fetchInitialData();
}, []);

// ─── Pattern 3: With dependencies ────────────────────────
// Runs after mount AND whenever a dependency changes
useEffect(() => {
  fetchUser(userId);
}, [userId]);   // re-runs whenever userId changes

// ─── Pattern 4: With cleanup ─────────────────────────────
// Cleanup runs before the next effect AND on unmount
useEffect(() => {
  const sub = subscribeToChannel(channel);
  return () => sub.unsubscribe();   // cleanup
}, [channel]);`;

  const fetchingData = `import { useState, useEffect } from 'react';

interface Post { id: number; title: string; body: string; }

function PostDetail({ postId }: { postId: number }) {
  const [post, setPost]       = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    // ✅ Always create a new controller for each effect run
    const controller = new AbortController();

    const fetchPost = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          \`https://jsonplaceholder.typicode.com/posts/\${postId}\`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data: Post = await res.json();
        setPost(data);
      } catch (err: any) {
        if (err.name !== 'AbortError') {   // ignore expected cancellation
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPost();

    // Cleanup: cancel the request if postId changes or component unmounts
    return () => controller.abort();
  }, [postId]);  // ← re-runs when postId changes

  if (loading) return <p>Loading...</p>;
  if (error)   return <p>Error: {error}</p>;
  if (!post)   return null;

  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </article>
  );
}`;

  const cleanupPatterns = `// ─── Timer cleanup ───────────────────────────────────────────
useEffect(() => {
  const timerId = setTimeout(() => {
    setShouldShow(false);
  }, 3000);

  return () => clearTimeout(timerId);  // ✅
}, []);

// ─── Interval cleanup ─────────────────────────────────────────
useEffect(() => {
  const intervalId = setInterval(() => {
    setTick((t) => t + 1);
  }, 1000);

  return () => clearInterval(intervalId);  // ✅
}, []);

// ─── Event listener cleanup ───────────────────────────────────
useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', handleResize);

  return () => window.removeEventListener('resize', handleResize);  // ✅
}, []);

// ─── WebSocket cleanup ────────────────────────────────────────
useEffect(() => {
  const ws = new WebSocket('wss://api.example.com/live');
  ws.onmessage = (e) => setMessages((m) => [...m, e.data]);

  return () => ws.close();  // ✅
}, []);`;

  const staleClosureProb = `// ❌ Stale closure — count is always 0 inside the effect
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      // This captures count = 0 from the first render
      // and never updates — setCount always sets 0 + 1 = 1
      setCount(count + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);  // ❌ count is not in deps — stale closure!

  return <p>{count}</p>;
}

// ✅ Fix 1: Use functional setState (reads latest value)
useEffect(() => {
  const id = setInterval(() => {
    setCount((prev) => prev + 1);  // prev is always current
  }, 1000);
  return () => clearInterval(id);
}, []);   // [] is fine now — no stale closure

// ✅ Fix 2: Add the dependency (effect re-runs but restarts timer)
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);
  }, 1000);
  return () => clearInterval(id);
}, [count]);   // re-runs every second — timer restarts each time`;

  const racecondition = `// ❌ Race condition — fast clicks can show wrong user data
function UserProfile({ userId }: { userId: number }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(\`/api/users/\${userId}\`)
      .then((r) => r.json())
      .then((data) => setUser(data));  // ❌ no cancellation!
      // If userId changes while a request is in flight, the
      // older request might resolve AFTER the newer one,
      // showing stale data for the wrong userId.
  }, [userId]);

  return <Profile user={user} />;
}

// ✅ Fix: AbortController cancels the stale request
useEffect(() => {
  const controller = new AbortController();

  fetch(\`/api/users/\${userId}\`, { signal: controller.signal })
    .then((r) => r.json())
    .then((data) => setUser(data))
    .catch((err) => { if (err.name !== 'AbortError') setError(err.message); });

  return () => controller.abort();   // cancels on userId change ✅
}, [userId]);`;

  const asyncInEffect = `// ❌ Wrong: making the effect callback itself async
useEffect(async () => {           // ← async here is wrong!
  const data = await fetchData(); // React expects no returned Promise
  setData(data);
}, []);
// The effect returns a Promise, but React expects either
// a cleanup function or undefined — this causes bugs.

// ✅ Correct: define async function inside, call it immediately
useEffect(() => {
  const load = async () => {      // async lives inside
    try {
      const data = await fetchData();
      setData(data);
    } catch (err) {
      setError(err.message);
    }
  };

  load();   // call it right away
}, []);

// ✅ Also correct: async IIFE pattern
useEffect(() => {
  (async () => {
    const data = await fetchData();
    setData(data);
  })();
}, []);`;

  const avoidInEffect = `// ─── Things that don't belong in useEffect ──────────────────

// ❌ Transforming data for rendering — use useMemo instead
useEffect(() => {
  const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));
  setSortedItems(sorted);  // extra render for no reason
}, [items]);

// ✅ Use useMemo — no effect, no extra render
const sortedItems = useMemo(
  () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
  [items]
);

// ─────────────────────────────────────────────────────────────

// ❌ Updating state based on another state — causes extra renders
useEffect(() => {
  setFullName(\`\${firstName} \${lastName}\`);
}, [firstName, lastName]);

// ✅ Derive it during render — no effect needed
const fullName = \`\${firstName} \${lastName}\`;

// ─────────────────────────────────────────────────────────────

// ❌ Handling user events in useEffect
useEffect(() => {
  if (isLoggedIn) navigate('/dashboard');
}, [isLoggedIn]);

// ✅ Handle in the event handler directly
const handleLogin = async () => {
  await login(credentials);
  navigate('/dashboard');  // direct — no effect needed
};`;

  const customHookPattern = `// Extract reusable effect logic into a custom hook

// hooks/useFetch.ts
import { useState, useEffect } from 'react';

function useFetch<T>(url: string) {
  const [data, setData]       = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const json: T = await res.json();
        setData(json);
      } catch (err: any) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

// Usage — any component can now fetch with 1 line
function UserList() {
  const { data: users, loading, error } = useFetch<User[]>('/api/users');

  if (loading) return <Spinner />;
  if (error)   return <Error message={error} />;
  return <ul>{users?.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}`;

  const effectVsLayoutEffect = `// useEffect     → runs AFTER the browser paints (async)
// useLayoutEffect → runs BEFORE the browser paints (sync)

// ─── useEffect (99% of the time) ─────────────────────────────
useEffect(() => {
  // Runs after paint — user sees the render first
  // Good for: data fetching, subscriptions, timers, logging
  document.title = 'New Title';
}, []);

// ─── useLayoutEffect (rare — DOM measurement/mutation) ────────
import { useLayoutEffect } from 'react';

useLayoutEffect(() => {
  // Runs synchronously after DOM update but BEFORE paint
  // Good for: reading DOM dimensions, preventing visual flicker
  const height = ref.current?.getBoundingClientRect().height ?? 0;
  setTooltipOffset(height);
}, []);

// Rule of thumb:
// Start with useEffect. Switch to useLayoutEffect only if
// you see a visual flicker and need DOM measurements.`;

  const doCode = `// ✅ Always return a cleanup function for subscriptions/timers
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);    // cleanup ✅
}, []);

// ✅ Use async function INSIDE the effect, not as the callback
useEffect(() => {
  const load = async () => { ... };
  load();
}, [dep]);

// ✅ Include ALL used values in the dependency array
useEffect(() => {
  fetchUser(userId);  // userId used inside
}, [userId]);          // so it's listed ✅

// ✅ Use AbortController for fetch cleanup
return () => controller.abort();`;

  const dontCode = `// ❌ Never make the effect callback itself async
useEffect(async () => { ... }, []);   // returns a Promise!

// ❌ Don't lie about dependencies — causes stale closures
useEffect(() => {
  doSomething(value);  // value used inside
}, []);                 // but not listed — stale bug!

// ❌ Don't set state unconditionally in an effect with no deps
useEffect(() => {
  setCount(count + 1);   // infinite loop!
});   // no dep array — runs after every render

// ❌ Don't derive state in an effect — use useMemo
useEffect(() => {
  setSorted([...items].sort(...));  // extra render wasted
}, [items]);`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What does useEffect with an empty dependency array [] do?",
      options: [
        "Runs the effect after every render",
        "Runs the effect once after the first render (mount), then never again",
        "Runs the effect only when the component unmounts",
        "Disables the effect completely",
      ],
      correctIndex: 1,
      explanation: "An empty [] dependency array means useEffect runs exactly once — right after the component first appears on screen. This is equivalent to componentDidMount in class components.",
    },
    {
      question: "When does the cleanup function returned from useEffect run?",
      options: [
        "Only when the component unmounts",
        "Only before the next effect run",
        "Before every re-render, regardless of the dependency array",
        "Before the next effect run AND when the component unmounts",
      ],
      correctIndex: 3,
      explanation: "The cleanup function runs in two situations: (1) before React runs the effect again because a dependency changed, and (2) when the component unmounts. This ensures you always clean up the previous effect before starting a new one.",
    },
    {
      question: "What is wrong with making the useEffect callback itself async?",
      options: [
        "async/await is not supported inside useEffect",
        "An async function returns a Promise, but React expects the callback to return either undefined or a cleanup function",
        "It makes the component re-render too many times",
        "Nothing — it is the recommended way to use async in effects",
      ],
      correctIndex: 1,
      explanation: "React expects the useEffect callback to return either nothing (undefined) or a cleanup function. An async function always returns a Promise, which React doesn't know how to handle as a cleanup. Define an async function inside the effect and call it immediately instead.",
    },
    {
      question: "What causes a stale closure bug in useEffect?",
      options: [
        "Using useCallback inside useEffect",
        "Having too many dependencies in the dependency array",
        "Using a value inside the effect but not listing it as a dependency — the effect captures an old version of the value",
        "Using async/await inside the effect",
      ],
      correctIndex: 2,
      explanation: "When you use a variable inside useEffect but omit it from the dependency array, the effect 'closes over' the value from the first render and never sees updates. Always list every value the effect uses in the dependency array.",
    },
    {
      question: "Which of these is NOT an appropriate use case for useEffect?",
      options: [
        "Fetching data from an API when a component mounts",
        "Setting up a WebSocket connection",
        "Deriving a sorted version of an array for rendering",
        "Updating document.title when the page changes",
      ],
      correctIndex: 2,
      explanation: "Deriving data (like sorting) doesn't need an effect — it's a pure computation that belongs in the render phase using useMemo or a plain variable. Using useEffect for this causes an unnecessary extra render cycle.",
    },
    {
      question: "How do you prevent a race condition when fetching data that depends on a prop?",
      options: [
        "Add a delay before each fetch request",
        "Use an AbortController and cancel the previous request in the cleanup function",
        "Store the userId in a ref instead of a dependency",
        "Fetch all possible user IDs at once",
      ],
      correctIndex: 1,
      explanation: "An AbortController lets you cancel an in-flight fetch. Returning controller.abort() from useEffect's cleanup ensures that when the dependency (like userId) changes, the previous pending request is cancelled before the new one starts — preventing stale data from arriving late.",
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
          <span className="text-teal-600 font-semibold">useEffect</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-teal-500 hover:bg-teal-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next<ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* hero */}
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-teal-700 bg-teal-100 border border-teal-200 px-3 py-1 rounded-full mb-3 uppercase">Tutorial</span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">useEffect</h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            <IC>useEffect</IC> is one of the most important and most misused hooks in React.
            It lets you synchronise your component with the outside world — fetching data,
            managing timers, subscribing to events, and more. Master it completely here.
          </p>
          <div className="flex flex-wrap gap-2">
            {["What is useEffect?", "Dependency Array", "Cleanup", "Data Fetching", "Stale Closures", "Race Conditions", "Async in Effects", "Common Pitfalls", "Custom Hooks", "useLayoutEffect"].map((tag) => (
              <span key={tag} className="text-xs font-medium bg-white border border-teal-200 text-teal-700 px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        {/* what is useEffect */}
        <SectionHeading>What is useEffect?</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>useEffect</IC> is a Hook that lets you perform <strong>side effects</strong>{" "}
          in functional components. A side effect is anything that reaches outside of
          React's rendering cycle — talking to a server, starting a timer, or reading
          from the DOM. React runs your effect <em>after</em> painting to the screen so
          it never blocks the UI.
        </p>

        <CodeBlock filename="MyComponent.tsx" code={whatIsEffect} />

        <Callout type="note">
          The name "side effect" comes from functional programming. A pure function
          only computes a return value. Anything else — network calls, subscriptions,
          DOM mutations — is a "side effect" and belongs in <IC>useEffect</IC>.
        </Callout>

        {/* syntax */}
        <SectionHeading>Anatomy of useEffect</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>useEffect</IC> takes two arguments: a <strong>callback</strong> (the
          effect) and an optional <strong>dependency array</strong>. The callback can
          optionally return a <strong>cleanup function</strong>. Understanding these
          three parts is the entire API.
        </p>

        <CodeBlock filename="syntax.ts" code={syntaxBreakdown} />

        {/* dependency array */}
        <SectionHeading>The Dependency Array — The Most Important Part</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The dependency array is what makes <IC>useEffect</IC> powerful. It tells
          React <em>exactly</em> when to re-run your effect. There are three distinct
          patterns — each with a very different behaviour:
        </p>

        <CodeBlock filename="dep-patterns.ts" code={depArrayPatterns} />

        <ComparisonTable
          headers={["Dependency array", "When effect runs", "Equivalent class method"]}
          rows={[
            ["No array", "After every single render", "componentDidUpdate (always)"],
            ["[]  (empty)", "Once after first render (mount)", "componentDidMount"],
            ["[dep1, dep2]", "Mount + when dep1 or dep2 changes", "componentDidUpdate with condition"],
            ["Cleanup return", "Before next run + on unmount", "componentWillUnmount"],
          ]}
        />

        {/* live sandbox */}
        <DepArraySandbox />

        {/* cleanup */}
        <SectionHeading>The Cleanup Function</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          If your effect starts something that needs to stop — a timer, subscription,
          WebSocket, or event listener — return a <strong>cleanup function</strong>.
          React calls it automatically in two situations: just before the component
          unmounts, and before re-running the effect because a dependency changed.
        </p>

        <CodeBlock filename="cleanup-patterns.ts" code={cleanupPatterns} />

        {/* cleanup live demo */}
        <CleanupDemo />

        <Callout type="warning">
          Skipping cleanup causes <strong>memory leaks</strong> and{" "}
          <strong>stale state updates</strong>. If you set state after a component
          unmounts, React logs a warning and the update is ignored — but the leaked
          resource keeps running. Always clean up.
        </Callout>

        {/* data fetching */}
        <SectionHeading>Data Fetching Pattern</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The most common use of <IC>useEffect</IC> is fetching data. Here is the
          complete production pattern: <IC>async</IC> function inside the effect,
          loading/error state, and <IC>AbortController</IC> cleanup to prevent
          stale state when the dependency changes.
        </p>

        <CodeBlock filename="PostDetail.tsx" code={fetchingData} />

        {/* async */}
        <SectionHeading>Async / Await Inside useEffect</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          A very common beginner mistake is making the <IC>useEffect</IC> callback
          itself <IC>async</IC>. This is wrong — an async function returns a Promise,
          and React expects either <IC>undefined</IC> or a cleanup function. The fix
          is simple: define the async function <em>inside</em> the effect.
        </p>

        <CodeBlock filename="async-in-effect.ts" code={asyncInEffect} />

        {/* stale closure */}
        <SectionHeading>Stale Closures — The Hidden Bug</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          A stale closure happens when your effect uses a variable but doesn't list it
          as a dependency. The effect captures the variable's value from the first
          render and <em>never sees updates</em>. This is one of the most common
          and confusing bugs in React.
        </p>

        <CodeBlock filename="stale-closure.tsx" code={staleClosureProb} />

        <Callout type="warning">
          The ESLint plugin <IC>eslint-plugin-react-hooks</IC> (included with
          Create React App and Vite) automatically warns you about missing
          dependencies. Never ignore these warnings — they prevent stale closure bugs.
        </Callout>

        {/* race condition */}
        <SectionHeading>Race Conditions — Why You Must Cancel Fetches</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          If your effect fetches data based on a prop (like <IC>userId</IC>) and that
          prop changes quickly, multiple requests can be in-flight simultaneously. An
          older request might resolve after a newer one, overwriting your UI with stale
          data. <IC>AbortController</IC> prevents this.
        </p>

        <CodeBlock filename="race-condition.tsx" code={racecondition} />

        {/* what not to put in effects */}
        <SectionHeading>What Doesn't Belong in useEffect</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Not everything needs an effect. A very common over-use pattern is putting
          data derivations (sorting, filtering, computing) inside <IC>useEffect</IC>{" "}
          and storing the result in state. This causes an unnecessary extra render.
          Use <IC>useMemo</IC> or a plain variable instead.
        </p>

        <CodeBlock filename="avoid-in-effects.tsx" code={avoidInEffect} />

        {/* use-cases explorer */}
        <SectionHeading>useEffect Use-Cases Reference</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Here are the seven most common real-world patterns for <IC>useEffect</IC> —
          including the correct dependency array and cleanup for each:
        </p>

        <UseCasesExplorer />

        {/* custom hooks */}
        <SectionHeading>Extracting Effects into Custom Hooks</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          When you find yourself writing the same <IC>useEffect</IC> logic in multiple
          components — like a fetch with loading/error state — extract it into a
          <strong> custom hook</strong>. Custom hooks are just functions that use other
          hooks. They make your components dramatically simpler.
        </p>

        <CodeBlock filename="hooks/useFetch.ts" code={customHookPattern} />

        {/* useLayoutEffect */}
        <SectionHeading>useEffect vs useLayoutEffect</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          There are actually two effect hooks. <IC>useEffect</IC> runs
          <em> after</em> the browser paints — the user sees the render before the
          effect runs. <IC>useLayoutEffect</IC> runs <em>synchronously before</em>{" "}
          the browser paints, which lets you measure or mutate the DOM without visual
          flicker. Use <IC>useEffect</IC> almost always.
        </p>

        <CodeBlock filename="layout-effect.tsx" code={effectVsLayoutEffect} />

        <ComparisonTable
          headers={["Hook", "When it runs", "Use for"]}
          rows={[
            ["useEffect", "After browser paints (async)", "99% of effects — data fetching, timers, subscriptions"],
            ["useLayoutEffect", "Before browser paints (sync)", "DOM measurements, tooltip positioning, preventing flicker"],
          ]}
        />

        {/* do / don't */}
        <SectionHeading>Common Mistakes</SectionHeading>
        <DoDont doCode={doCode} dontCode={dontCode} />

        {/* quick reference */}
        <SectionHeading>Quick Reference</SectionHeading>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">useEffect Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["useEffect(fn)", "Runs after every render — rarely needed"],
              ["useEffect(fn, [])", "Runs once on mount — fetch initial data, setup subscriptions"],
              ["useEffect(fn, [dep])", "Runs on mount + when dep changes"],
              ["return () => cleanup", "Cleanup: runs before next effect + on unmount"],
              ["AbortController + signal", "Cancel fetch in cleanup to prevent race conditions"],
              ["const load = async () => {}; load()", "Correct pattern for async inside effect"],
              ["useEffect(async () => {}, [])", "❌ WRONG — async callback returns Promise"],
              ["All used values in deps array", "Prevent stale closures — always list deps"],
              ["useMemo instead of useEffect", "For data derivation (sorting, filtering)"],
              ["Custom hook", "Extract repeated effect logic — keeps components clean"],
              ["useLayoutEffect", "Only for DOM measurements before paint — rare"],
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
          6 questions — including tricky edge cases that trip up even experienced developers.
        </p>
        <QuizWidget questions={quizQuestions} />

        {/* next steps */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          You now have a deep understanding of <IC>useEffect</IC>. The natural next
          topics are <strong>custom hooks</strong> (to extract and reuse effect logic)
          and <strong>useRef</strong> (for values that persist across renders without
          triggering re-renders).
        </p>
        <div className="bg-gradient-to-br from-gray-50 to-teal-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">Up next in this series:</p>
          <div className="space-y-2">
            {[
              ["React Custom Hooks", "Extract and share useEffect logic — useFetch, useDebounce, useWindowSize"],
              ["React useRef", "Persist values across renders without re-rendering, access DOM nodes"],
              ["React useReducer", "Manage complex state with actions and reducers — like Redux but built-in"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-teal-200 hover:shadow-md transition-all cursor-pointer">
                <ChevronRight className="w-4 h-4 text-teal-400 flex-shrink-0" />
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
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-teal-500 hover:bg-teal-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next<ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReactUseEffectTutorialPage;