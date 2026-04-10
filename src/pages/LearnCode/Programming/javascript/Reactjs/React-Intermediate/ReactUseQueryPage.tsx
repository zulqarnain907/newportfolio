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
 
  Database,
  Clock,
  Shield,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// PRIMITIVES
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
    <span className="w-1 h-6 rounded-full bg-orange-500 flex-shrink-0" />
    {children}
  </h2>
);

// const SubHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
//   <h3 className="text-base font-bold text-gray-800 mt-6 mb-2">{children}</h3>
// );

type CalloutType = "note" | "tip" | "warning";
const Callout: React.FC<{ type: CalloutType; children: React.ReactNode }> = ({ type, children }) => {
  const map = {
    note:    { bg: "bg-blue-50",   border: "border-blue-200",   text: "text-blue-800",   icon: <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />,           label: "Note" },
    tip:     { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-800", icon: <Lightbulb className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />,    label: "Tip" },
    warning: { bg: "bg-amber-50",  border: "border-amber-200",  text: "text-amber-800",  icon: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />, label: "Warning" },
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
              <td key={j} className={`px-4 py-3 text-gray-700 ${j === 0 ? "font-mono text-xs text-orange-600 font-semibold" : ""}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: QUERY STATE MACHINE VISUALIZER
// ─────────────────────────────────────────────────────────────────────────────
const QueryStateMachine: React.FC = () => {
  const [currentState, setCurrentState] = useState<string>("idle");

  const states: Record<string, { color: string; bg: string; border: string; label: string; desc: string; fields: string[]; next: string[] }> = {
    idle: {
      color: "text-gray-600", bg: "bg-gray-100", border: "border-gray-300",
      label: "Idle", desc: "Query is disabled or has not been triggered yet. No fetch has occurred.",
      fields: ["status: 'pending'", "fetchStatus: 'idle'", "data: undefined"],
      next: ["loading"],
    },
    loading: {
      color: "text-blue-700", bg: "bg-blue-50", border: "border-blue-300",
      label: "Loading", desc: "First fetch in progress. No cached data exists yet. Show a loading spinner.",
      fields: ["isLoading: true", "isPending: true", "fetchStatus: 'fetching'", "data: undefined"],
      next: ["success", "error"],
    },
    success: {
      color: "text-green-700", bg: "bg-green-50", border: "border-green-300",
      label: "Success", desc: "Data was fetched successfully and stored in the cache. Component can render data.",
      fields: ["isSuccess: true", "status: 'success'", "data: YourData", "fetchStatus: 'idle'"],
      next: ["refetching", "stale"],
    },
    error: {
      color: "text-red-700", bg: "bg-red-50", border: "border-red-300",
      label: "Error", desc: "Fetch failed after all retries. The error object is available. Show an error message.",
      fields: ["isError: true", "status: 'error'", "error: Error", "data: undefined"],
      next: ["loading"],
    },
    stale: {
      color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-300",
      label: "Stale", desc: "Data exists but is considered outdated. React Query will refetch in the background on next trigger.",
      fields: ["isStale: true", "data: CachedData (still shown)", "fetchStatus: 'idle'"],
      next: ["refetching"],
    },
    refetching: {
      color: "text-purple-700", bg: "bg-purple-50", border: "border-purple-300",
      label: "Refetching", desc: "Background refetch in progress. Old data is still shown — no loading spinner needed.",
      fields: ["isRefetching: true", "data: OldData (still visible!)", "fetchStatus: 'fetching'"],
      next: ["success", "error"],
    },
  };

  const s = states[currentState];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Database className="w-4 h-4 text-orange-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: useQuery State Machine</span>
        <span className="ml-auto text-xs text-gray-400">Click a state to explore</span>
      </div>
      <div className="p-5">
        {/* state buttons */}
        <div className="flex flex-wrap gap-2 mb-5">
          {Object.entries(states).map(([key, val]) => (
            <button
              key={key}
              onClick={() => setCurrentState(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border-2 transition-all ${
                currentState === key
                  ? `${val.bg} ${val.border} ${val.color} shadow-sm`
                  : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              {val.label}
            </button>
          ))}
        </div>

        {/* active state detail */}
        <div className={`${s.bg} border ${s.border} rounded-xl p-4`}>
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-sm font-bold ${s.color}`}>{s.label} State</span>
            <span className="text-xs text-gray-400">— click next states below to follow the flow</span>
          </div>
          <p className="text-sm text-gray-700 mb-3 leading-relaxed">{s.desc}</p>

          {/* returned fields */}
          <div className="bg-gray-900 rounded-lg p-3 mb-3">
            {s.fields.map((f) => (
              <p key={f} className="font-mono text-xs text-gray-200 leading-6">{f}</p>
            ))}
          </div>

          {/* next states */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500 font-medium">Can go to:</span>
            {s.next.map((n) => (
              <button
                key={n}
                onClick={() => setCurrentState(n)}
                className={`text-xs px-2.5 py-1 rounded-lg border font-semibold transition-all ${states[n].bg} ${states[n].border} ${states[n].color} hover:shadow-sm`}
              >
                {states[n].label} →
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: CACHE & STALE TIME EXPLAINER
// ─────────────────────────────────────────────────────────────────────────────
const CacheExplainer: React.FC = () => {
  const [staleTime, setStaleTime] = useState(30);
  const [gcTime, setGcTime] = useState(300);
  const [elapsed, setElapsed] = useState(0);

//   const isFresh = elapsed < staleTime;
  const isStale = elapsed >= staleTime && elapsed < gcTime;
  const isGarbage = elapsed >= gcTime;

  const zone = isGarbage ? "garbage" : isStale ? "stale" : "fresh";
  const zoneStyles = {
    fresh:   { bg: "bg-green-50",  border: "border-green-300",  text: "text-green-700",  label: "Fresh — served from cache instantly" },
    stale:   { bg: "bg-amber-50",  border: "border-amber-200",  text: "text-amber-700",  label: "Stale — still shown, background refetch triggered" },
    garbage: { bg: "bg-red-50",    border: "border-red-200",    text: "text-red-700",    label: "Garbage collected — removed from cache" },
  };
  const z = zoneStyles[zone];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Clock className="w-4 h-4 text-orange-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: Cache Lifetime Explorer</span>
      </div>
      <div className="p-5 space-y-5">
        {/* sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1 block">
              staleTime: <span className="text-orange-600">{staleTime}s</span>
            </label>
            <input type="range" min={0} max={120} value={staleTime}
              onChange={(e) => { const v = +e.target.value; setStaleTime(v); if (v > gcTime) setGcTime(v + 10); }}
              className="w-full accent-orange-500" />
            <p className="text-xs text-gray-400 mt-0.5">How long data stays "fresh"</p>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1 block">
              gcTime: <span className="text-orange-600">{gcTime}s</span>
            </label>
            <input type="range" min={staleTime} max={600} value={gcTime}
              onChange={(e) => setGcTime(+e.target.value)}
              className="w-full accent-orange-500" />
            <p className="text-xs text-gray-400 mt-0.5">How long before cache is removed</p>
          </div>
        </div>

        {/* elapsed time scrubber */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1 block">
            Simulated time elapsed: <span className="text-orange-600">{elapsed}s</span>
          </label>
          <input type="range" min={0} max={gcTime + 30} value={elapsed}
            onChange={(e) => setElapsed(+e.target.value)}
            className="w-full accent-orange-500" />
        </div>

        {/* visual timeline */}
        <div className="relative h-10 rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
          {/* fresh zone */}
          <div className="absolute top-0 left-0 h-full bg-green-200 flex items-center justify-center"
            style={{ width: `${(staleTime / (gcTime + 30)) * 100}%` }}>
            <span className="text-xs font-bold text-green-700 truncate px-1">Fresh</span>
          </div>
          {/* stale zone */}
          <div className="absolute top-0 h-full bg-amber-200 flex items-center justify-center"
            style={{ left: `${(staleTime / (gcTime + 30)) * 100}%`, width: `${((gcTime - staleTime) / (gcTime + 30)) * 100}%` }}>
            <span className="text-xs font-bold text-amber-700 truncate px-1">Stale</span>
          </div>
          {/* gc zone */}
          <div className="absolute top-0 right-0 h-full bg-red-200 flex items-center justify-center"
            style={{ width: `${(30 / (gcTime + 30)) * 100}%` }}>
            <span className="text-xs font-bold text-red-600 truncate px-1">GC</span>
          </div>
          {/* cursor */}
          <div className="absolute top-0 w-0.5 h-full bg-gray-800 transition-all"
            style={{ left: `${(elapsed / (gcTime + 30)) * 100}%` }} />
        </div>

        {/* result */}
        <div className={`${z.bg} border ${z.border} rounded-xl px-4 py-3`}>
          <p className={`text-sm font-semibold ${z.text}`}>{z.label}</p>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: OPTIONS EXPLORER
// ─────────────────────────────────────────────────────────────────────────────
const OptionsExplorer: React.FC = () => {
  const [active, setActive] = useState<number | null>(null);

  const options = [
    { name: "queryKey", type: "unknown[]", required: true,  desc: "Unique identifier for this query. React Query uses it for caching, deduplication, and automatic refetching. Always include any variables the fetch depends on.", example: "queryKey: ['user', userId]" },
    { name: "queryFn",  type: "() => Promise<T>", required: true,  desc: "The async function that fetches your data. Must return a promise. Throw an error to signal failure — React Query will catch it.", example: "queryFn: () => fetch('/api/user').then(r => r.json())" },
    { name: "staleTime", type: "number (ms)", required: false, desc: "How long (ms) fetched data is considered 'fresh'. During this window, cached data is served instantly with no refetch. Default: 0 (immediately stale).", example: "staleTime: 1000 * 60 * 5  // 5 minutes" },
    { name: "gcTime",    type: "number (ms)", required: false, desc: "How long (ms) inactive cached data is kept in memory before garbage collection. Default: 5 minutes. Previously called cacheTime.", example: "gcTime: 1000 * 60 * 10  // 10 minutes" },
    { name: "retry",     type: "boolean | number", required: false, desc: "How many times to retry a failed query. Default: 3. Set to false to disable retries, or a number for custom retry count.", example: "retry: 2" },
    { name: "retryDelay", type: "number | (n) => number", required: false, desc: "Delay in ms between retries. Can be a function for exponential backoff. Default uses exponential backoff up to 30 seconds.", example: "retryDelay: (n) => Math.min(1000 * 2 ** n, 30000)" },
    { name: "enabled",   type: "boolean", required: false, desc: "Set to false to disable the query. It won't run until you set it to true. Useful for dependent queries that need data from another query first.", example: "enabled: !!userId  // only fetch when userId exists" },
    { name: "refetchOnWindowFocus", type: "boolean", required: false, desc: "Automatically refetch when the browser tab regains focus. Ensures data is fresh when users return to the tab. Default: true.", example: "refetchOnWindowFocus: false" },
    { name: "refetchInterval", type: "number (ms)", required: false, desc: "Poll / refetch data on a set interval in the background. Great for live data like stock prices or notifications.", example: "refetchInterval: 5000  // every 5 seconds" },
    { name: "select",    type: "(data: T) => R", required: false, desc: "Transform or select a slice of the fetched data. The component only receives what select returns. Also helps memoize derived data.", example: "select: (data) => data.users.filter(u => u.active)" },
    { name: "initialData", type: "T | () => T", required: false, desc: "Pre-populate the cache with data before the first fetch. Useful for SSR or when you already have data from a parent query.", example: "initialData: cachedUser" },
    { name: "placeholderData", type: "T | () => T", required: false, desc: "Show placeholder data while the real fetch is in progress. Unlike initialData, it is not persisted in the cache.", example: "placeholderData: previousData" },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Shield className="w-4 h-4 text-orange-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: useQuery Options Explorer</span>
        <span className="ml-auto text-xs text-gray-400">Click any option</span>
      </div>
      <div className="divide-y divide-gray-100">
        {options.map((opt, i) => (
          <div key={opt.name} className="cursor-pointer" onClick={() => setActive(active === i ? null : i)}>
            <div className={`flex items-center gap-3 px-5 py-3 transition-colors ${active === i ? "bg-orange-50" : "hover:bg-gray-50"}`}>
              <code className="text-xs font-mono font-bold text-orange-600 w-36 flex-shrink-0">{opt.name}</code>
              <code className="text-xs font-mono text-gray-400 hidden sm:block w-36 flex-shrink-0">{opt.type}</code>
              {opt.required
                ? <span className="text-xs font-bold text-red-500 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full ml-auto flex-shrink-0">required</span>
                : <span className="text-xs text-gray-400 bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-full ml-auto flex-shrink-0">optional</span>}
            </div>
            {active === i && (
              <div className="px-5 pb-4 bg-orange-50 border-t border-orange-100">
                <p className="text-sm text-gray-700 leading-relaxed mb-2">{opt.desc}</p>
                <div className="bg-gray-900 rounded-lg px-4 py-2">
                  <code className="text-xs font-mono text-orange-300">{opt.example}</code>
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
                <span className="text-orange-500 font-bold mr-2">Q{qIdx + 1}.</span>{q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls = "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all ";
                if (!isRevealed) cls += selected[qIdx] === oIdx ? "border-orange-400 bg-orange-50 text-orange-800 font-medium" : "border-gray-200 hover:border-orange-300 hover:bg-orange-50/50 text-gray-700";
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
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${selected[qIdx] !== null ? "bg-orange-500 hover:bg-orange-600 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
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
const ReactUseQueryPage: React.FC = () => {

  const installCode = `# npm
npm install @tanstack/react-query

# yarn
yarn add @tanstack/react-query

# pnpm
pnpm add @tanstack/react-query`;

  const providerSetup = `// main.tsx  — wrap your app once at the root
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Create a QueryClient — holds cache, config, and state for ALL queries
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,   // 5 min fresh window (global default)
      retry: 2,                    // retry failed queries twice
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/users" element={<UsersPage />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}`;

  const basicQuery = `import { useQuery } from '@tanstack/react-query';

// Step 1 — define your fetch function (plain async function)
const fetchUser = async (id: number) => {
  const res = await fetch(\`https://api.example.com/users/\${id}\`);
  if (!res.ok) throw new Error('Failed to fetch user');  // ← throw to signal error
  return res.json();
};

// Step 2 — call useQuery in your component
function UserProfile({ userId }: { userId: number }) {
  const {
    data,           // the fetched data
    isLoading,      // true on first fetch (no cached data)
    isError,        // true when fetch failed
    error,          // the Error object
    isSuccess,      // true when data is available
  } = useQuery({
    queryKey: ['user', userId],   // unique cache key
    queryFn: () => fetchUser(userId),
  });

  if (isLoading) return <p>Loading user...</p>;
  if (isError)   return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.email}</p>
    </div>
  );
}`;

  const queryKeyPatterns = `// ── Simple string key (no params)
useQuery({ queryKey: ['todos'], queryFn: fetchTodos })

// ── Key with ID (refetches when userId changes)
useQuery({ queryKey: ['user', userId], queryFn: () => fetchUser(userId) })

// ── Key with filters object
useQuery({
  queryKey: ['todos', { status: 'active', page: 2 }],
  queryFn: () => fetchTodos({ status: 'active', page: 2 }),
})

// ── Nested resource
useQuery({
  queryKey: ['user', userId, 'posts'],
  queryFn: () => fetchUserPosts(userId),
})

// ✅ Rule: Include ALL variables that the queryFn uses in the queryKey
// React Query will automatically refetch when any key value changes`;

  const loadingStates = `function UserCard({ userId }: { userId: number }) {
  const { data, isLoading, isFetching, isError, error, isStale } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
  });

  return (
    <div>
      {/* isLoading = true only on FIRST load (no cache) */}
      {isLoading && <Spinner />}

      {/* isFetching = true during ANY fetch, including background refetch */}
      {isFetching && !isLoading && <RefetchIndicator />}

      {isError && <ErrorBanner message={error.message} />}

      {data && (
        <div>
          <h2>{data.name}</h2>
          {/* isStale — data exists but may be outdated */}
          {isStale && <span className="badge">Updating...</span>}
        </div>
      )}
    </div>
  );
}`;

  const staleFreshConfig = `useQuery({
  queryKey: ['products'],
  queryFn: fetchProducts,

  // Fresh for 5 minutes — no refetch even if user switches tabs
  staleTime: 1000 * 60 * 5,

  // Keep cached data for 10 minutes after component unmounts
  gcTime: 1000 * 60 * 10,

  // Don't refetch when user switches back to the tab
  refetchOnWindowFocus: false,

  // Don't refetch when network reconnects
  refetchOnReconnect: false,
})

// ── Common staleTime presets ──────────────────────────
// Static data (config, enums):     staleTime: Infinity
// User profile:                    staleTime: 1000 * 60 * 5   (5 min)
// Feed / timeline:                 staleTime: 1000 * 30        (30 sec)
// Live prices / notifications:     staleTime: 0                (always stale)`;

  const refetchOptions = `// ── 1. Refetch on interval (polling)
useQuery({
  queryKey: ['notifications'],
  queryFn: fetchNotifications,
  refetchInterval: 5000,        // every 5 seconds
  refetchIntervalInBackground: true,  // even when tab is inactive
})

// ── 2. Manual refetch with refetch()
function NotificationBell() {
  const { data, refetch, isFetching } = useQuery({
    queryKey: ['notifications'],
    queryFn: fetchNotifications,
  });

  return (
    <button onClick={() => refetch()} disabled={isFetching}>
      {isFetching ? 'Refreshing...' : \`Notifications (\${data?.length})\`}
    </button>
  );
}

// ── 3. Invalidate from anywhere via queryClient
import { useQueryClient } from '@tanstack/react-query';

function LogoutButton() {
  const queryClient = useQueryClient();

  const handleLogout = () => {
    // Remove all cached data on logout
    queryClient.invalidateQueries({ queryKey: ['user'] });
    queryClient.clear();
  };
}`;

  const dependentQuery = `function UserDashboard({ userId }: { userId: number }) {
  // Query 1 — fetch user
  const { data: user } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
  });

  // Query 2 — depends on user.organizationId from Query 1
  // enabled: false until user data is available
  const { data: org } = useQuery({
    queryKey: ['organization', user?.organizationId],
    queryFn: () => fetchOrganization(user!.organizationId),
    enabled: !!user?.organizationId,   // ← only runs when this is truthy
  });

  return (
    <div>
      <h1>{user?.name}</h1>
      <p>Org: {org?.name ?? 'Loading...'}</p>
    </div>
  );
}`;

  const parallelQueries = `// ── Parallel queries — just call useQuery multiple times
function Dashboard() {
  const usersQuery   = useQuery({ queryKey: ['users'],   queryFn: fetchUsers });
  const statsQuery   = useQuery({ queryKey: ['stats'],   queryFn: fetchStats });
  const eventsQuery  = useQuery({ queryKey: ['events'],  queryFn: fetchEvents });

  // All three fetch simultaneously!
  const isLoading = usersQuery.isLoading || statsQuery.isLoading || eventsQuery.isLoading;

  if (isLoading) return <DashboardSkeleton />;

  return (
    <div>
      <UserList users={usersQuery.data} />
      <StatsPanel stats={statsQuery.data} />
      <EventFeed events={eventsQuery.data} />
    </div>
  );
}`;

  const selectTransform = `// select — transform data before it reaches your component
function ActiveUserList() {
  const { data: activeUsers } = useQuery({
    queryKey: ['users'],
    queryFn: fetchAllUsers,

    // Only active users are returned to the component
    // React Query memoizes this — won't re-render if activeUsers is unchanged
    select: (data) => data.filter((u) => u.isActive),
  });

  return <ul>{activeUsers?.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}

// select for a single field
const { data: userName } = useQuery({
  queryKey: ['user', 1],
  queryFn: fetchUser,
  select: (data) => data.name,   // only returns the name string
});`;

  const paginationQuery = `import { keepPreviousData } from '@tanstack/react-query';

function ProductList() {
  const [page, setPage] = useState(1);

  const { data, isPlaceholderData } = useQuery({
    queryKey: ['products', page],
    queryFn: () => fetchProducts(page),

    // keepPreviousData — show old page while new page loads
    // prevents layout jumping between pages
    placeholderData: keepPreviousData,
  });

  return (
    <div>
      <div className={isPlaceholderData ? 'opacity-50' : ''}>
        {data?.products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      <div className="pagination">
        <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>
          Previous
        </button>
        <span>Page {page}</span>
        <button onClick={() => setPage(p => p + 1)} disabled={!data?.hasNextPage}>
          Next
        </button>
      </div>
    </div>
  );
}`;

  const errorRetry = `useQuery({
  queryKey: ['user', userId],
  queryFn: fetchUser,

  // Retry configuration
  retry: 3,                                    // retry 3 times before isError = true
  retryDelay: (attemptIndex) =>
    Math.min(1000 * 2 ** attemptIndex, 30000), // exponential backoff (max 30s)
})

// ── Custom retry logic — don't retry on 404 (not found)
useQuery({
  queryKey: ['user', userId],
  queryFn: fetchUser,
  retry: (failureCount, error) => {
    if (error.status === 404) return false;   // don't retry 404
    return failureCount < 3;                  // retry others up to 3 times
  },
})`;

  const withAxios = `import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

// ── With Axios ─────────────────────────────────────────
const fetchUser = async (id: number) => {
  const { data } = await axios.get(\`/api/users/\${id}\`);
  return data;   // axios unwraps .data automatically
};

// Axios throws automatically on non-2xx — no need for if(!res.ok) throw
function UserPage({ userId }: { userId: number }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
  });

  ...
}

// ── Custom query function pattern with typed response ──
interface User { id: number; name: string; email: string; }

const getUser = (id: number) =>
  axios.get<User>(\`/api/users/\${id}\`).then((r) => r.data);

useQuery<User>({
  queryKey: ['user', userId],
  queryFn: () => getUser(userId),
});`;

  const devtools = `// main.tsx — add DevTools (only shows in development)
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>...</Router>

      {/* Floating panel in bottom-right corner during development */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

// What DevTools shows:
// - All active, inactive, and stale queries
// - Cache contents for each query
// - Refetch / invalidate any query manually
// - Query state: fresh, stale, fetching, error`;

  const useQueryVsUseEffect = `// ── Without React Query (manual useEffect approach) ──
function UserProfile({ userId }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(\`/api/users/\${userId}\`)
      .then(r => r.json())
      .then(data => { setUser(data); setLoading(false); })
      .catch(err => { setError(err); setLoading(false); });
  }, [userId]);

  // ❌ No caching — refetches every mount
  // ❌ No deduplication — parallel components fetch separately
  // ❌ No background refresh
  // ❌ No retry logic
  // ❌ 15+ lines of boilerplate
}

// ── With React Query ───────────────────────────────────
function UserProfile({ userId }) {
  const { data: user, isLoading, isError, error } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetch(\`/api/users/\${userId}\`).then(r => r.json()),
  });

  // ✅ Cached automatically
  // ✅ Deduplicated — 10 components use same cache entry
  // ✅ Background refresh on tab focus
  // ✅ Auto retry on failure
  // ✅ 5 lines of code
}`;

  const doCode = `// ✅ Always include variables used in queryFn inside queryKey
useQuery({
  queryKey: ['user', userId],    // userId is in both
  queryFn: () => fetchUser(userId),
})

// ✅ Throw errors in queryFn — React Query will catch them
const fetchUser = async (id) => {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}

// ✅ Use enabled for dependent queries
useQuery({
  queryKey: ['posts', user?.id],
  queryFn: () => fetchPosts(user.id),
  enabled: !!user?.id,
})`;

  const dontCode = `// ❌ queryKey missing variables used in queryFn — stale data!
useQuery({
  queryKey: ['user'],              // userId NOT listed
  queryFn: () => fetchUser(userId), // but used here — bug!
})

// ❌ Don't return null/undefined for errors — always throw
const fetchUser = async (id) => {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) return null;   // React Query won't know it failed!
  return res.json();
}

// ❌ Don't use useQuery for mutations (POST/PUT/DELETE)
useQuery({
  queryKey: ['createUser'],
  queryFn: () => createUser(formData),  // use useMutation instead!
})`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What are the two required options for useQuery?",
      options: [
        "queryFn and staleTime",
        "queryKey and queryFn",
        "queryKey and enabled",
        "queryFn and retry",
      ],
      correctIndex: 1,
      explanation: "queryKey (unique cache identifier) and queryFn (async function that fetches data) are the only two required options. Everything else has defaults.",
    },
    {
      question: "What is the difference between isLoading and isFetching?",
      options: [
        "They are identical — both mean a fetch is happening",
        "isLoading is true only on the very first fetch (no cache). isFetching is true during any fetch including background refetches",
        "isLoading is for background fetches, isFetching is for first loads",
        "isFetching only applies when refetchInterval is set",
      ],
      correctIndex: 1,
      explanation: "isLoading (or isPending) is true only when there is no cached data and a fetch is in progress. isFetching is true during any network request, including background refetches when cached data already exists.",
    },
    {
      question: "What does staleTime: 0 (the default) mean?",
      options: [
        "Data is never fetched",
        "Data is cached forever",
        "Data is considered stale immediately after fetching — it will refetch on the next trigger",
        "The query retries 0 times on failure",
      ],
      correctIndex: 2,
      explanation: "staleTime: 0 means data becomes stale as soon as it is fetched. React Query will refetch it on the next window focus, component mount, or network reconnect.",
    },
    {
      question: "How do you prevent a query from running until certain data is available?",
      options: [
        "Set retry: false",
        "Remove the queryFn until ready",
        "Set enabled: false (or a condition like enabled: !!userId)",
        "Wrap the useQuery call in an if statement",
      ],
      correctIndex: 2,
      explanation: "The enabled option controls whether the query runs. Setting enabled: !!userId means the query only fires when userId is truthy — perfect for dependent queries.",
    },
    {
      question: "What should you use for data-modifying operations like POST, PUT, DELETE?",
      options: [
        "useQuery with a special method: 'POST' option",
        "useMutation — it's designed for side-effects and mutations",
        "useQuery with enabled: false until ready",
        "A regular useEffect with fetch",
      ],
      correctIndex: 1,
      explanation: "useMutation is the React Query hook for write operations (POST, PUT, DELETE). useQuery is only for reading data — using it for mutations would cause unintended automatic refetches.",
    },
    {
      question: "What does the select option in useQuery do?",
      options: [
        "Selects which cache to store data in",
        "Enables or disables the query based on a condition",
        "Transforms the fetched data before it reaches your component",
        "Selects which fields to include in the queryKey",
      ],
      correctIndex: 2,
      explanation: "The select option is a function that receives the raw fetched data and returns a transformed version. Your component only sees the result of select, not the full API response.",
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
          <span className="text-orange-500 font-semibold">useQuery</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next<ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* hero */}
        <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-orange-600 bg-orange-100 border border-orange-200 px-3 py-1 rounded-full mb-3 uppercase">Tutorial</span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">useQuery — TanStack Query</h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            <IC>useQuery</IC> is the most powerful data-fetching hook in the React ecosystem.
            It replaces manual <IC>useEffect</IC> + <IC>useState</IC> fetching patterns with
            automatic caching, background refetching, deduplication, error handling, and much more.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Setup", "queryKey", "queryFn", "Loading States", "Caching & staleTime", "Refetching", "Dependent Queries", "Parallel Queries", "select", "Pagination", "Error & Retry", "DevTools"].map((tag) => (
              <span key={tag} className="text-xs font-medium bg-white border border-orange-200 text-orange-600 px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        {/* why */}
        <SectionHeading>Why useQuery? The Problem it Solves</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Fetching data with <IC>useEffect</IC> works, but it has serious problems at scale:
          no caching (same data fetched repeatedly), no deduplication (10 components make 10
          identical requests), no background refresh, no retry logic, and 15+ lines of
          boilerplate per component. <strong>TanStack Query</strong> (formerly React Query)
          solves all of this.
        </p>

        <CodeBlock filename="comparison.tsx" code={useQueryVsUseEffect} />

        <Callout type="tip">
          TanStack Query is not a replacement for your state manager (Redux, Zustand). It
          manages <strong>server state</strong> — data that lives on your server. Your UI
          state (modals open/closed, form values) still belongs in local or global state.
        </Callout>

        {/* install */}
        <SectionHeading>Installation & Setup</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Install the package, then wrap your entire app in a <IC>QueryClientProvider</IC>{" "}
          once. This provides the shared cache and configuration to all components.
        </p>

        <CodeBlock filename="terminal" code={installCode} />
        <CodeBlock filename="main.tsx" code={providerSetup} />

        <Callout type="note">
          Create the <IC>QueryClient</IC> <strong>outside</strong> of any component so it
          is not re-created on every render. One <IC>QueryClientProvider</IC> at the root
          is all you need — no matter how many <IC>useQuery</IC> calls you have.
        </Callout>

        {/* basic usage */}
        <SectionHeading>Basic useQuery Usage</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Call <IC>useQuery</IC> with a <IC>queryKey</IC> and a <IC>queryFn</IC>. React
          Query handles everything else: caching the result, tracking loading/error states,
          and refetching automatically when needed.
        </p>

        <CodeBlock filename="UserProfile.tsx" code={basicQuery} />

        {/* query state machine */}
        <SectionHeading>Understanding Query States</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Every query goes through a series of states. Understanding when each state is
          active is key to building great UX — knowing when to show a spinner, when to
          show stale data, and when to show errors.
        </p>

        <QueryStateMachine />

        <CodeBlock filename="LoadingStates.tsx" code={loadingStates} />

        <ComparisonTable
          headers={["Flag", "True when", "Use it for"]}
          rows={[
            ["isLoading / isPending", "First fetch with no cached data", "Show full-page skeleton or spinner"],
            ["isFetching", "Any active network request", "Show subtle refresh indicator"],
            ["isSuccess", "Data available", "Render your data"],
            ["isError", "Fetch failed after all retries", "Show error message"],
            ["isStale", "Data exists but is outdated", "Show 'updating' badge"],
            ["isRefetching", "Background refetch in progress", "Show subtle loading bar"],
          ]}
        />

        {/* queryKey */}
        <SectionHeading>The queryKey — Your Cache Identity</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The <IC>queryKey</IC> is an array that uniquely identifies a query in the cache.
          React Query uses it like a <strong>primary key</strong> — the same key always
          points to the same cached data. When any value in the key changes, React Query
          automatically refetches for the new key.
        </p>

        <CodeBlock filename="queryKey-patterns.ts" code={queryKeyPatterns} />

        <Callout type="warning">
          This is the most common mistake beginners make: forgetting to include a
          variable in <IC>queryKey</IC> that is used inside <IC>queryFn</IC>. Your
          component will show stale data when the variable changes.
        </Callout>

        {/* options explorer */}
        <SectionHeading>All useQuery Options</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>useQuery</IC> accepts many options to customize caching, refetching, retries,
          and data transformation. Click any option below to learn what it does and see an example:
        </p>

        <OptionsExplorer />

        {/* caching & staleTime */}
        <SectionHeading>Caching, staleTime & gcTime</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React Query caches every query result by its key. <IC>staleTime</IC> controls how
          long that data is considered <em>fresh</em> (no refetch needed). <IC>gcTime</IC>{" "}
          controls how long <em>inactive</em> cached data sits in memory before being
          garbage collected. Use the explorer below to understand the difference:
        </p>

        <CacheExplainer />

        <CodeBlock filename="caching-config.ts" code={staleFreshConfig} />

        {/* refetching */}
        <SectionHeading>Refetching Strategies</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React Query automatically refetches stale data on window focus and network
          reconnect. You can also refetch on an interval (polling) or trigger a manual
          refetch from anywhere in your app via <IC>refetch()</IC> or{" "}
          <IC>queryClient.invalidateQueries()</IC>.
        </p>

        <CodeBlock filename="refetch-strategies.tsx" code={refetchOptions} />

        {/* dependent */}
        <SectionHeading>Dependent Queries</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Sometimes one query needs data from another before it can run. Use the{" "}
          <IC>enabled</IC> option to pause a query until its dependency is ready. React
          Query handles the sequencing automatically.
        </p>

        <CodeBlock filename="DependentQuery.tsx" code={dependentQuery} />

        {/* parallel */}
        <SectionHeading>Parallel Queries</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          To fetch multiple independent resources simultaneously, simply call{" "}
          <IC>useQuery</IC> multiple times. React Query fires all fetches in parallel
          automatically — no <IC>Promise.all</IC> needed.
        </p>

        <CodeBlock filename="Dashboard.tsx" code={parallelQueries} />

        {/* select */}
        <SectionHeading>Transforming Data with select</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The <IC>select</IC> option lets you transform, filter, or pick a slice of the
          fetched data before it reaches your component. React Query memoizes the result —
          your component only re-renders if the selected value actually changed.
        </p>

        <CodeBlock filename="select-example.tsx" code={selectTransform} />

        <Callout type="tip">
          <IC>select</IC> is great for keeping your components decoupled from the shape
          of your API response. The full response is still cached — only the component's
          view of it changes.
        </Callout>

        {/* pagination */}
        <SectionHeading>Pagination with keepPreviousData</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          When paginating, switching pages would normally show a loading state while the
          new page loads — causing a jarring layout jump. Use <IC>placeholderData: keepPreviousData</IC>{" "}
          to keep the previous page visible while the new page loads in the background.
        </p>

        <CodeBlock filename="ProductList.tsx" code={paginationQuery} />

        {/* error & retry */}
        <SectionHeading>Error Handling & Retry Logic</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React Query automatically retries failed queries 3 times with exponential
          backoff before marking them as errored. You can customize this behaviour —
          including smart retry logic that skips retrying for certain HTTP status codes.
        </p>

        <CodeBlock filename="error-retry.ts" code={errorRetry} />

        {/* with axios */}
        <SectionHeading>Using useQuery with Axios</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React Query is fetch-library agnostic — it works with <IC>fetch</IC>,{" "}
          <IC>axios</IC>, <IC>ky</IC>, or any library that returns a Promise. Using
          Axios is common in production because it automatically throws on non-2xx
          responses and unwraps the <IC>.data</IC> property.
        </p>

        <CodeBlock filename="api.ts" code={withAxios} />

        {/* devtools */}
        <SectionHeading>React Query DevTools</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          TanStack Query ships with excellent developer tools. Add them to your app to
          inspect every query's state, cache contents, and manually trigger refetches
          during development. They are automatically stripped in production builds.
        </p>

        <CodeBlock filename="main.tsx" code={devtools} />

        <Callout type="tip">
          DevTools are your best friend when debugging stale data or unexpected refetches.
          Install them on Day 1 of any project that uses React Query.
        </Callout>

        {/* do / don't */}
        <SectionHeading>Common Mistakes</SectionHeading>
        <DoDont doCode={doCode} dontCode={dontCode} />

        {/* quick reference */}
        <SectionHeading>Quick Reference</SectionHeading>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">useQuery Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["queryKey: ['key', var]", "Cache identity — include all variables used in queryFn"],
              ["queryFn: async () => data", "Async function that returns data or throws"],
              ["isLoading", "True on first fetch (no cache exists)"],
              ["isFetching", "True during any network request (including background)"],
              ["isError / error", "Fetch failed — display error.message"],
              ["isSuccess / data", "Data is available — render it"],
              ["staleTime: ms", "How long data is 'fresh' — no refetch in this window"],
              ["gcTime: ms", "How long inactive cache is kept in memory"],
              ["enabled: boolean", "False = query is paused — use for dependent queries"],
              ["refetch()", "Manually trigger a refetch"],
              ["select: (data) => R", "Transform data before it reaches the component"],
              ["refetchInterval: ms", "Poll for new data on an interval"],
              ["retry: n", "How many times to retry on failure (default: 3)"],
              ["placeholderData: keepPreviousData", "Keep previous page visible during pagination"],
              ["invalidateQueries({ queryKey })", "Mark a query stale and trigger refetch"],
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
          6 questions covering the most important <IC>useQuery</IC> concepts.
        </p>
        <QuizWidget questions={quizQuestions} />

        {/* next steps */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          You now have a deep understanding of <IC>useQuery</IC>. The natural next step is
          learning <strong>useMutation</strong> for write operations, then{" "}
          <strong>Infinite Queries</strong> for infinite scroll.
        </p>
        <div className="bg-gradient-to-br from-gray-50 to-orange-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">Up next in this series:</p>
          <div className="space-y-2">
            {[
              ["useMutation", "POST, PUT, DELETE operations with optimistic updates and cache invalidation"],
              ["useInfiniteQuery", "Infinite scroll and load-more patterns with automatic pagination"],
              ["QueryClient & Cache Management", "Prefetching, seeding cache from SSR, and manual updates"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-orange-200 hover:shadow-md transition-all cursor-pointer">
                <ChevronRight className="w-4 h-4 text-orange-400 flex-shrink-0" />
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
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next<ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReactUseQueryPage;