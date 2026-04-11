import { useState, Component, } from "react";
import type {  ReactNode, ErrorInfo } from "react";

// ─── Shared UI ────────────────────────────────────────────────────────────

function CodeBlock({ code, language = "tsx" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-xl bg-slate-900 mt-3 mb-5 overflow-hidden border border-slate-700">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <span className="text-xs font-mono text-slate-400 tracking-widest uppercase">{language}</span>
        <button
          onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
          className="text-xs px-3 py-1 rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white transition-colors font-mono"
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
        <code className="font-mono text-slate-100 whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}

function Callout({ type, children }: { type: "tip" | "warning" | "info" | "danger"; children: ReactNode }) {
  const s = {
    tip: "bg-emerald-50 border-emerald-400 text-emerald-900",
    warning: "bg-amber-50 border-amber-400 text-amber-900",
    info: "bg-red-50 border-red-400 text-red-900",
    danger: "bg-rose-50 border-rose-400 text-rose-900",
  }[type];
  const icons = { tip: "💡", warning: "⚠️", info: "ℹ️", danger: "🚫" };
  const labels = { tip: "Tip", warning: "Watch out", info: "Note", danger: "Avoid" };
  return (
    <div className={`border-l-4 rounded-r-xl px-4 py-3 mb-5 ${s}`}>
      <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-60">{icons[type]} {labels[type]}</p>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}

function Section({ title, subtitle, step, children }: {
  title: string; subtitle?: string; step?: number; children: ReactNode;
}) {
  return (
    <section className="mb-14">
      <div className="flex items-center mb-2">
        {step !== undefined && (
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-500 text-white text-sm font-bold mr-3 flex-shrink-0">{step}</span>
        )}
        <h2 className="text-2xl font-black text-slate-900">{title}</h2>
      </div>
      {subtitle && <p className="text-slate-500 mb-5 ml-11 text-base">{subtitle}</p>}
      <div className={step !== undefined ? "ml-11" : ""}>{children}</div>
    </section>
  );
}

function DemoFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm mb-6">
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-red-400" />
        <span className="w-3 h-3 rounded-full bg-yellow-400" />
        <span className="w-3 h-3 rounded-full bg-green-400" />
        <span className="ml-2 text-xs text-slate-500 font-mono">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

// ─── Real ErrorBoundary class component ───────────────────────────────────

interface EBProps {
  fallback: ReactNode | ((error: Error, reset: () => void) => ReactNode);
  onError?: (error: Error, info: ErrorInfo) => void;
  children: ReactNode;
}

interface EBState { hasError: boolean; error: Error | null; }

class ErrorBoundary extends Component<EBProps, EBState> {
  state: EBState = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): EBState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info);
  }

  reset = () => this.setState({ hasError: false, error: null });

  render() {
    if (this.state.hasError && this.state.error) {
      const { fallback } = this.props;
      if (typeof fallback === "function") {
        return fallback(this.state.error, this.reset);
      }
      return fallback;
    }
    return this.props.children;
  }
}

// ─── Buggy components ─────────────────────────────────────────────────────

function BuggyCounter({ shouldCrash }: { shouldCrash: boolean }) {
  if (shouldCrash) {
    throw new Error("BuggyCounter: cannot render with null data!");
  }
  return (
    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center">
      <p className="text-2xl font-black text-emerald-700">42</p>
      <p className="text-sm text-emerald-600">Counter working ✓</p>
    </div>
  );
}

function BuggyList({ data }: { data: null | string[] }) {
  // This will throw if data is null
  return (
    <ul className="space-y-1">
      {(data as string[]).map(item => (
        <li key={item} className="text-sm text-slate-700 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100">
          {item}
        </li>
      ))}
    </ul>
  );
}

function BuggyImage({ src }: { src: string }) {
  if (!src.startsWith("https://")) {
    throw new Error(`Invalid image URL: "${src}" — must start with https://`);
  }
  return (
    <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 text-center">
      <p className="text-3xl mb-1">🖼</p>
      <p className="text-sm text-blue-600">Image loaded ✓</p>
    </div>
  );
}

// ─── Fallback UI components ───────────────────────────────────────────────

function MinimalFallback() {
  return (
    <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-center">
      <p className="text-2xl mb-2">😕</p>
      <p className="text-sm font-semibold text-rose-700">Something went wrong</p>
    </div>
  );
}

function DetailedFallback({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0">🚨</span>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-rose-800 text-sm">Component crashed</p>
          <p className="text-xs text-rose-600 mt-1 font-mono break-all">{error.message}</p>
          <button
            onClick={reset}
            className="mt-3 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 transition-colors"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}

function WidgetFallback({ reset }: { reset: () => void }) {
  return (
    <div className="rounded-xl border border-dashed border-rose-300 bg-rose-50 p-6 text-center">
      <p className="text-3xl mb-2">⚠️</p>
      <p className="font-bold text-rose-800 text-sm mb-1">This section failed to load</p>
      <p className="text-xs text-rose-600 mb-3">The rest of the page is still working.</p>
      <button
        onClick={reset}
        className="px-4 py-2 rounded-lg bg-white border border-rose-300 text-rose-700 text-xs font-semibold hover:bg-rose-100 transition-colors"
      >
        Retry
      </button>
    </div>
  );
}

// ─── Demo 1: Basic boundary ───────────────────────────────────────────────

function Demo1BasicBoundary() {
  const [crashed, setCrashed] = useState(false);
  const [key, setKey] = useState(0);
  const [log, setLog] = useState<string[]>([]);

  const handleError = (error: Error) => {
    setLog(l => [`[${new Date().toLocaleTimeString()}] Caught: ${error.message}`, ...l].slice(0, 5));
  };

  const reset = () => {
    setCrashed(false);
    setKey(k => k + 1);
  };

  return (
    <DemoFrame title="Demo 1 — ErrorBoundary: catch and isolate crashes">
      <p className="text-sm text-slate-500 mb-5">
        Click "Crash component" to trigger a render error. The boundary catches it and shows a fallback
        instead of crashing the whole app.
      </p>
      <div className="grid grid-cols-2 gap-5">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Isolated component</p>
          <div className="rounded-xl border-2 border-dashed border-red-200 p-3">
            <p className="text-xs text-red-400 font-mono mb-2">&lt;ErrorBoundary&gt;</p>
            <ErrorBoundary
              key={key}
              fallback={(error, rst) => <DetailedFallback error={error} reset={() => { rst(); reset(); }} />}
              onError={handleError}
            >
              <BuggyCounter shouldCrash={crashed} />
            </ErrorBoundary>
            <p className="text-xs text-red-400 font-mono mt-2">&lt;/ErrorBoundary&gt;</p>
          </div>
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setCrashed(true)}
              disabled={crashed}
              className="flex-1 px-3 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              💥 Crash component
            </button>
            <button
              onClick={reset}
              disabled={!crashed}
              className="flex-1 px-3 py-2 rounded-lg bg-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              🔄 Reset
            </button>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Error log</p>
          <div className="rounded-xl bg-slate-900 p-3 min-h-32">
            {log.length === 0 ? (
              <p className="text-xs text-slate-500 font-mono italic">No errors yet…</p>
            ) : (
              <div className="space-y-2">
                {log.map((entry, i) => (
                  <p key={i} className={`text-xs font-mono ${i === 0 ? "text-rose-400" : "text-slate-500"}`}>{entry}</p>
                ))}
              </div>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-2">
            componentDidCatch logs here — in production, send to Sentry/Datadog.
          </p>
        </div>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 2: Granular vs coarse boundaries ────────────────────────────────

function SidebarWidget({ crashed }: { crashed: boolean }) {
  if (crashed) throw new Error("Sidebar widget failed to render");
  return (
    <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3">
      <p className="text-xs font-semibold text-emerald-700">📊 Stats Widget</p>
      <p className="text-xs text-emerald-600 mt-1">Revenue: $48,230</p>
    </div>
  );
}

function MainContent({ crashed }: { crashed: boolean }) {
  if (crashed) throw new Error("Main content fetch failed");
  return (
    <div className="rounded-lg bg-blue-50 border border-blue-200 p-3">
      <p className="text-xs font-semibold text-blue-700">📄 Main Content</p>
      <p className="text-xs text-blue-600 mt-1">Article body loaded ✓</p>
    </div>
  );
}

function Demo2GranularBoundaries() {
  const [sidebarCrash, setSidebarCrash] = useState(false);
  const [contentCrash, setContentCrash] = useState(false);
  const [sidebarKey, setSidebarKey] = useState(0);
  const [contentKey, setContentKey] = useState(0);

  return (
    <DemoFrame title="Demo 2 — Granular boundaries: isolate crashes to the smallest possible area">
      <p className="text-sm text-slate-500 mb-5">
        Each section has its own boundary. Crashing one doesn't affect others — the rest of the page keeps working.
      </p>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {/* Header — no boundary needed, it's stable */}
        <div className="col-span-3 rounded-lg bg-slate-100 border border-slate-200 p-3 flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-600">🧭 Navbar (no boundary — stable, no data)</p>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-600">Always renders</span>
        </div>
        {/* Sidebar */}
        <div>
          <ErrorBoundary
            key={sidebarKey}
            fallback={(e, rst) => (
              <WidgetFallback reset={() => { rst(); setSidebarCrash(false); setSidebarKey(k => k + 1); }} />
            )}
          >
            <SidebarWidget crashed={sidebarCrash} />
          </ErrorBoundary>
        </div>
        {/* Main content */}
        <div className="col-span-2">
          <ErrorBoundary
            key={contentKey}
            fallback={(e, rst) => (
              <WidgetFallback reset={() => { rst(); setContentCrash(false); setContentKey(k => k + 1); }} />
            )}
          >
            <MainContent crashed={contentCrash} />
          </ErrorBoundary>
        </div>
      </div>
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={() => setSidebarCrash(true)}
          disabled={sidebarCrash}
          className="px-3 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          💥 Crash sidebar
        </button>
        <button
          onClick={() => setContentCrash(true)}
          disabled={contentCrash}
          className="px-3 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          💥 Crash main content
        </button>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 3: Error types ──────────────────────────────────────────────────

function Demo3ErrorTypes() {
  const [scenario, setScenario] = useState<"none" | "null" | "url" | "list">("none");
  const [demoKey, setDemoKey] = useState(0);

  const reset = () => { setScenario("none"); setDemoKey(k => k + 1); };

  const scenarios = [
    { id: "null" as const, label: "Null data crash", desc: "Accessing .map() on null" },
    { id: "url" as const, label: "Prop validation", desc: "Invalid URL format" },
    { id: "list" as const, label: "Undefined access", desc: "Rendering undefined array" },
  ];

  return (
    <DemoFrame title="Demo 3 — Different error types all caught by one boundary">
      <p className="text-sm text-slate-500 mb-4">
        ErrorBoundary catches <em>any</em> error thrown during rendering, regardless of cause.
      </p>
      <div className="flex gap-2 flex-wrap mb-5">
        {scenarios.map(({ id, label, desc }) => (
          <button
            key={id}
            onClick={() => { setScenario(id); setDemoKey(k => k + 1); }}
            className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors text-left ${
              scenario === id ? "bg-rose-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <p>{label}</p>
            <p className="opacity-70 font-normal">{desc}</p>
          </button>
        ))}
        {scenario !== "none" && (
          <button onClick={reset} className="px-3 py-2 rounded-lg text-xs font-semibold bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors">
            Reset
          </button>
        )}
      </div>
      <ErrorBoundary
        key={demoKey}
        fallback={(error, rst) => (
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
            <p className="font-bold text-rose-800 text-sm mb-1">🚨 Caught by ErrorBoundary</p>
            <p className="text-xs text-rose-600 font-mono bg-rose-100 rounded px-2 py-1.5 mb-3 break-all">{error.message}</p>
            <div className="flex gap-2">
              <button onClick={() => { rst(); reset(); }} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 transition-colors">
                Try again
              </button>
            </div>
          </div>
        )}
      >
        {scenario === "none" && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center">
            <p className="text-sm text-emerald-700">All good — pick a scenario above to trigger an error</p>
          </div>
        )}
        {scenario === "null" && <BuggyList data={null} />}
        {scenario === "url" && <BuggyImage src="not-a-valid-url.jpg" />}
        {scenario === "list" && <BuggyList data={undefined as unknown as string[]} />}
      </ErrorBoundary>
    </DemoFrame>
  );
}

// ─── Demo 4: Suspense + ErrorBoundary ─────────────────────────────────────

function Demo4SuspenseCombo() {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [key, setKey] = useState(0);

  const simulate = (outcome: "success" | "error") => {
    setState("loading");
    setTimeout(() => setState(outcome), 1500);
  };

  const reset = () => { setState("idle"); setKey(k => k + 1); };

  return (
    <DemoFrame title="Demo 4 — Suspense + ErrorBoundary: the complete async pattern">
      <p className="text-sm text-slate-500 mb-5">
        The full production pattern: <code className="bg-slate-100 px-1 rounded font-mono text-xs">ErrorBoundary</code> wraps{" "}
        <code className="bg-slate-100 px-1 rounded font-mono text-xs">Suspense</code> — loading states AND errors both handled declaratively.
      </p>
      <div className="flex gap-3 mb-5 flex-wrap">
        <button
          onClick={() => simulate("success")}
          disabled={state === "loading"}
          className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50 transition-colors"
        >
          Simulate success
        </button>
        <button
          onClick={() => simulate("error")}
          disabled={state === "loading"}
          className="px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 disabled:opacity-50 transition-colors"
        >
          Simulate error
        </button>
        {state !== "idle" && state !== "loading" && (
          <button onClick={reset} className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 transition-colors">
            Reset
          </button>
        )}
      </div>
      <div className="rounded-xl border-2 border-dashed border-rose-200 p-3">
        <p className="text-xs text-rose-400 font-mono mb-2">&lt;ErrorBoundary fallback=&#123;&lt;ErrorUI /&gt;&#125;&gt;</p>
        <div className="rounded-xl border-2 border-dashed border-orange-200 p-3">
          <p className="text-xs text-orange-400 font-mono mb-2">&lt;Suspense fallback=&#123;&lt;Skeleton /&gt;&#125;&gt;</p>
          {state === "idle" && (
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 text-center">
              <p className="text-sm text-slate-500">Click a button to simulate an async operation</p>
            </div>
          )}
          {state === "loading" && (
            <div className="animate-pulse space-y-3 py-2">
              <div className="h-4 bg-slate-200 rounded w-1/3" />
              <div className="h-3 bg-slate-100 rounded w-2/3" />
              <div className="h-3 bg-slate-100 rounded w-1/2" />
              <p className="text-xs text-orange-500 font-mono mt-2">↑ Suspense fallback showing</p>
            </div>
          )}
          {state === "success" && (
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
              <p className="font-bold text-emerald-800">✓ Data loaded successfully</p>
              <p className="text-sm text-emerald-600 mt-1">Component rendered with data — Suspense boundary cleared.</p>
            </div>
          )}
          {state === "error" && (() => { throw new Error("Network request failed: 503 Service Unavailable"); })()}
          <p className="text-xs text-orange-400 font-mono mt-2">&lt;/Suspense&gt;</p>
        </div>
        <p className="text-xs text-rose-400 font-mono mt-2">&lt;/ErrorBoundary&gt;</p>
      </div>
    </DemoFrame>
  );
}

// ─── Error propagation diagram ────────────────────────────────────────────

function PropagationDiagram() {
  const layers = [
    { label: "App", depth: 0, note: "Root boundary — catches everything that escapes", color: "border-red-300 bg-red-50" },
    { label: "Router / Layout", depth: 1, note: "Section-level boundary", color: "border-rose-300 bg-rose-50" },
    { label: "Page", depth: 2, note: "Page-level boundary — shows page error UI", color: "border-orange-300 bg-orange-50" },
    { label: "Widget / Card", depth: 3, note: "Component-level boundary — isolates widget", color: "border-amber-300 bg-amber-50" },
    { label: "💥 Crashing Component", depth: 4, note: "Error thrown here", color: "border-red-500 bg-red-100 font-bold" },
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 mb-5">
      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Error propagation: bubbles up to the nearest boundary</p>
      <div className="space-y-2">
        {layers.map(({ label, depth, note, color }) => (
          <div key={label} className="flex items-center gap-2">
            <div style={{ marginLeft: `${depth * 20}px` }} className={`flex-1 rounded-lg border px-3 py-2 ${color}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800">{label}</span>
                <span className="text-xs text-slate-500 text-right">{note}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">
        Error stops at the <strong>nearest</strong> ancestor with an ErrorBoundary. Components above it continue rendering normally.
      </p>
    </div>
  );
}

// ─── What errors are NOT caught ───────────────────────────────────────────

function NotCaughtTable() {
  const rows = [
    ["✅ Render errors", "throw new Error() in render()", "Caught"],
    ["✅ Constructor errors", "throw in class component constructor", "Caught"],
    ["✅ Lifecycle errors", "throw in componentDidMount etc.", "Caught"],
    ["❌ Event handlers", "onClick, onChange throws", "NOT caught — use try/catch"],
    ["❌ Async code", "setTimeout, fetch().catch()", "NOT caught — use try/catch"],
    ["❌ Server-side errors", "SSR errors (Next.js etc.)", "NOT caught by client boundary"],
    ["❌ The boundary itself", "Error inside ErrorBoundary component", "NOT caught by itself"],
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden mb-5">
      <table className="w-full text-sm">
        <thead className="bg-red-50 border-b border-slate-200">
          <tr>
            <th className="text-left px-4 py-3 font-semibold text-red-800 text-xs">Error type</th>
            <th className="text-left px-4 py-3 font-semibold text-red-800 text-xs">Example</th>
            <th className="text-left px-4 py-3 font-semibold text-red-800 text-xs">Caught?</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([type, example, caught], i) => (
            <tr key={type} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
              <td className="px-4 py-2.5 border-b border-slate-100 text-xs font-medium text-slate-800">{type}</td>
              <td className="px-4 py-2.5 border-b border-slate-100 text-xs font-mono text-slate-600">{example}</td>
              <td className="px-4 py-2.5 border-b border-slate-100 text-xs">
                <span className={`px-2 py-0.5 rounded-full font-semibold text-xs ${caught === "Caught" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                  {caught}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── react-error-boundary library ────────────────────────────────────────

function LibrarySection() {
  return (
    <>
      <p className="text-slate-700 leading-relaxed mb-4">
        Writing ErrorBoundary class components from scratch every time is repetitive. The{" "}
        <code className="bg-red-100 text-red-800 px-1.5 py-0.5 rounded text-sm font-mono">react-error-boundary</code>{" "}
        library provides a battle-tested, fully-typed component with reset, retry, and render-prop support out of the box.
      </p>
      <CodeBlock code={`npm install react-error-boundary`} language="bash" />
      <CodeBlock code={`import { ErrorBoundary, useErrorBoundary } from "react-error-boundary";

// ─── Basic usage ──────────────────────────────────────────────────────────
function App() {
  return (
    <ErrorBoundary fallbackRender={({ error, resetErrorBoundary }) => (
      <div className="error-ui">
        <h2>Something went wrong</h2>
        <p>{error.message}</p>
        <button onClick={resetErrorBoundary}>Try again</button>
      </div>
    )}>
      <MyComponent />
    </ErrorBoundary>
  );
}

// ─── With onError for logging ─────────────────────────────────────────────
function App() {
  const logError = (error: Error, info: { componentStack: string }) => {
    // Send to Sentry, Datadog, Bugsnag, etc.
    Sentry.captureException(error, { extra: info });
  };

  return (
    <ErrorBoundary
      fallbackRender={({ error, resetErrorBoundary }) => (
        <ErrorPage error={error} onRetry={resetErrorBoundary} />
      )}
      onError={logError}
      onReset={() => queryClient.clear()} // Optional: reset state on retry
    >
      <Routes />
    </ErrorBoundary>
  );
}

// ─── useErrorBoundary: throw from event handlers ──────────────────────────
// ErrorBoundary only catches render errors — this hook bridges event handlers
function UserForm() {
  const { showBoundary } = useErrorBoundary();

  const handleSubmit = async (data: FormData) => {
    try {
      await submitForm(data);
    } catch (error) {
      // This forwards the error to the nearest ErrorBoundary
      showBoundary(error);
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}`} />
    </>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────

export default function ReactErrorBoundariesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50/30 to-slate-50">
      {/* Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-red-600 bg-red-100 px-3 py-1 rounded-full mb-4">
            React Advanced Series
          </span>
          <h1 className="text-4xl font-black text-slate-900 mb-4 leading-tight">
            Understanding{" "}
            <span className="text-red-500">Error Boundaries</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Prevent a single component crash from taking down your entire UI. Catch rendering errors,
            show graceful fallbacks, and report issues to your monitoring service — declaratively.
          </p>
          <div className="flex items-center gap-6 mt-6 text-sm text-slate-500">
            <span>⏱ ~15 min read</span>
            <span>🧩 Intermediate–Advanced</span>
            <span>⚛️ React 18+</span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Pills */}
        <div className="flex items-center gap-1 flex-wrap mb-10">
          {["What are they", "Class component", "Error propagation", "What's caught", "Granular boundaries", "With Suspense", "react-error-boundary"].map((s, i, arr) => (
            <span key={s} className="flex items-center gap-1">
              <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 font-semibold">{s}</span>
              {i < arr.length - 1 && <span className="text-slate-300 text-sm">›</span>}
            </span>
          ))}
        </div>

        {/* What are error boundaries */}
        <Section title="What are Error Boundaries?">
          <p className="text-slate-700 leading-relaxed mb-4">
            By default, when a React component throws an error during rendering, the entire component
            tree unmounts — the user sees a blank screen. <em>Error Boundaries</em> are React class
            components that act as a try/catch for their child component tree. They catch errors,
            log them, and render a fallback UI instead of crashing the page.
          </p>
          <CodeBlock code={`// Without ErrorBoundary — one bad component = blank screen
function App() {
  return (
    <div>
      <Header />
      <BuggyWidget />  {/* throws → entire app unmounts */}
      <Footer />
    </div>
  );
}

// With ErrorBoundary — crash is isolated, rest of app works
function App() {
  return (
    <div>
      <Header />
      <ErrorBoundary fallback={<WidgetError />}>
        <BuggyWidget />  {/* throws → only this shows fallback */}
      </ErrorBoundary>
      <Footer />
    </div>
  );
}`} />
          <Callout type="info">
            Error Boundaries must be <strong>class components</strong> — there's no hook equivalent
            because they rely on <code>getDerivedStateFromError</code> and <code>componentDidCatch</code>,
            which only exist on class components. In practice, you write one and reuse it everywhere,
            or use the <code>react-error-boundary</code> library.
          </Callout>
        </Section>

        {/* Live Demo 1 */}
        <Demo1BasicBoundary />

        {/* Step 1: Writing one */}
        <Section step={1} title="Writing an ErrorBoundary" subtitle="The complete class component implementation">
          <CodeBlock code={`import { Component, ReactNode, ErrorInfo } from "react";

interface ErrorBoundaryProps {
  /** Static fallback node, or a render function receiving error + reset */
  fallback: ReactNode | ((error: Error, reset: () => void) => ReactNode);
  /** Called when an error is caught — use to report to Sentry, Datadog, etc. */
  onError?: (error: Error, info: ErrorInfo) => void;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null };

  // 1. Called during rendering when a child throws
  //    Must be static — runs before re-render with fallback
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  // 2. Called after the fallback renders
  //    Use for side effects: logging, reporting to monitoring services
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info.componentStack);
    this.props.onError?.(error, info);
  }

  // 3. Reset method — call this to retry the failed component
  reset = () => this.setState({ hasError: false, error: null });

  render() {
    if (this.state.hasError && this.state.error) {
      const { fallback } = this.props;
      // Support both static fallback and render prop
      return typeof fallback === "function"
        ? fallback(this.state.error, this.reset)
        : fallback;
    }
    return this.props.children;
  }
}`} />
        </Section>

        {/* Step 2: Fallback UIs */}
        <Section step={2} title="Designing fallback UIs" subtitle="Match the severity and context of the error">
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Minimal</p>
              <MinimalFallback />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Detailed + retry</p>
              <DetailedFallback error={new Error("Cannot read 'name' of null")} reset={() => {}} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Widget-level</p>
              <WidgetFallback reset={() => {}} />
            </div>
          </div>
          <CodeBlock code={`// 1. Minimal — for small isolated widgets
function MinimalFallback() {
  return (
    <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-center">
      <p className="text-2xl mb-2">😕</p>
      <p className="text-sm font-semibold text-rose-700">Something went wrong</p>
    </div>
  );
}

// 2. Detailed with error message and retry button
function DetailedFallback({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
      <p className="font-bold text-rose-800">This section failed to load</p>
      <p className="text-xs text-rose-600 font-mono mt-1">{error.message}</p>
      <button onClick={reset} className="mt-3 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs">
        Try again
      </button>
    </div>
  );
}

// 3. Full page fallback — for page-level boundaries
function PageErrorFallback({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center max-w-md">
        <p className="text-6xl mb-6">⚠️</p>
        <h1 className="text-2xl font-black text-slate-900 mb-2">Unexpected error</h1>
        <p className="text-slate-500 mb-6">{error.message}</p>
        <div className="flex gap-3 justify-center">
          <button onClick={reset}>Try again</button>
          <button onClick={() => window.location.href = "/"}>Go home</button>
        </div>
      </div>
    </div>
  );
}`} />
        </Section>

        {/* Step 3: Placement */}
        <Section step={3} title="Where to place boundaries" subtitle="Error propagation and the boundary hierarchy">
          <PropagationDiagram />
          <Demo2GranularBoundaries />
          <CodeBlock code={`// ─── Recommended boundary architecture ─────────────────────────────────
function App() {
  return (
    // 1. Root boundary — safety net for everything
    <ErrorBoundary fallback={<RootErrorPage />} onError={reportToSentry}>
      <Router>
        {/* 2. Route-level boundary — per-page isolation */}
        <ErrorBoundary fallback={<PageError />} onError={reportToSentry}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </ErrorBoundary>
      </Router>
    </ErrorBoundary>
  );
}

function Dashboard() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {/* 3. Widget-level boundaries — most granular */}
      <ErrorBoundary fallback={<WidgetFallback />}>
        <RevenueChart />
      </ErrorBoundary>

      <ErrorBoundary fallback={<WidgetFallback />}>
        <ActivityFeed />
      </ErrorBoundary>

      <ErrorBoundary fallback={<WidgetFallback />}>
        <UserTable />
      </ErrorBoundary>
    </div>
  );
}`} />
        </Section>

        {/* What's caught */}
        <Section title="What Error Boundaries catch — and what they don't">
          <NotCaughtTable />
          <Demo3ErrorTypes />
          <CodeBlock code={`// ❌ NOT caught by ErrorBoundary — errors in event handlers
function Button() {
  const handleClick = () => {
    throw new Error("This won't be caught!"); // Must use try/catch
  };
  return <button onClick={handleClick}>Click</button>;
}

// ✅ Handle event handler errors manually
function Button() {
  const handleClick = () => {
    try {
      doRiskyThing();
    } catch (error) {
      setErrorState(error); // Show in-component error UI
    }
  };
  return <button onClick={handleClick}>Click</button>;
}

// ✅ OR use useErrorBoundary() from react-error-boundary
// to forward event handler errors to the nearest boundary
function Button() {
  const { showBoundary } = useErrorBoundary();

  const handleClick = async () => {
    try {
      await fetchData();
    } catch (error) {
      showBoundary(error); // Triggers the nearest ErrorBoundary
    }
  };
  return <button onClick={handleClick}>Click</button>;
}`} />
        </Section>

        {/* Step 4: With Suspense */}
        <Section step={4} title="Combining with Suspense" subtitle="The complete async pattern — loading AND errors handled declaratively">
          <Demo4SuspenseCombo />
          <CodeBlock code={`// The full production pattern:
// ErrorBoundary (outer) wraps Suspense (inner)
//   → Suspense handles: loading state
//   → ErrorBoundary handles: data fetch errors, render errors

import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useSuspenseQuery } from "@tanstack/react-query";

// Component: no loading state, no error state — clean!
function UserProfile({ userId }: { userId: number }) {
  const { data: user } = useSuspenseQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUser(userId),
  });
  return <div>{user.name}</div>;
}

// Wrapper handles all async states declaratively
function UserProfilePage({ userId }: { userId: number }) {
  return (
    <ErrorBoundary
      fallbackRender={({ error, resetErrorBoundary }) => (
        <div className="error-card">
          <p>Failed to load profile: {error.message}</p>
          <button onClick={resetErrorBoundary}>Retry</button>
        </div>
      )}
      onError={(error) => Sentry.captureException(error)}
    >
      <Suspense fallback={<ProfileSkeleton />}>
        <UserProfile userId={userId} />
      </Suspense>
    </ErrorBoundary>
  );
}`} />
        </Section>

        {/* react-error-boundary */}
        <Section title="Using react-error-boundary library" subtitle="The community-standard — no boilerplate class component">
          <LibrarySection />
        </Section>

        {/* Error reporting */}
        <Section title="Error reporting in production">
          <p className="text-slate-700 leading-relaxed mb-4">
            The <code className="bg-red-100 text-red-800 px-1.5 py-0.5 rounded text-sm font-mono">componentDidCatch</code> (or{" "}
            <code className="bg-red-100 text-red-800 px-1.5 py-0.5 rounded text-sm font-mono">onError</code> in react-error-boundary)
            is where you integrate error monitoring. Every caught error should be reported
            so your team can find and fix issues in production.
          </p>
          <CodeBlock code={`// ─── Sentry integration ──────────────────────────────────────────────────
import * as Sentry from "@sentry/react";

// Option 1: Use Sentry's built-in ErrorBoundary
import { ErrorBoundary } from "@sentry/react";

function App() {
  return (
    <ErrorBoundary fallback={<ErrorPage />} showDialog>
      <MyApp />
    </ErrorBoundary>
  );
}

// Option 2: Manual reporting in componentDidCatch
componentDidCatch(error: Error, info: ErrorInfo) {
  Sentry.withScope(scope => {
    scope.setExtras({ componentStack: info.componentStack });
    Sentry.captureException(error);
  });
}

// ─── Custom logging ───────────────────────────────────────────────────────
componentDidCatch(error: Error, info: ErrorInfo) {
  // Log to your own backend
  fetch("/api/errors", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: error.message,
      stack: error.stack,
      componentStack: info.componentStack,
      userId: getCurrentUserId(),
      url: window.location.href,
      timestamp: new Date().toISOString(),
    }),
  });
}`} />
        </Section>

        {/* Common mistakes */}
        <Section title="Common mistakes & fixes">
          <div className="space-y-5">
            {[
              {
                mistake: "Putting all components under one root boundary",
                fix: "One root boundary means any component error replaces the entire UI. Place granular boundaries at the widget level so failures are isolated — the rest of the page keeps working.",
                code: `// ❌ One boundary for everything — any error = full page error
<ErrorBoundary fallback={<FullPageError />}>
  <Navbar />
  <Sidebar />
  <UserTable />       {/* crashes → entire page fails */}
  <RevenueChart />
</ErrorBoundary>

// ✅ Granular boundaries — only the failing widget shows fallback
<Navbar />
<Sidebar />
<ErrorBoundary fallback={<TableError />}>
  <UserTable />       {/* crashes → only UserTable fails */}
</ErrorBoundary>
<ErrorBoundary fallback={<ChartError />}>
  <RevenueChart />    {/* unaffected */}
</ErrorBoundary>`,
              },
              {
                mistake: "Not providing a way to reset / retry",
                fix: "Showing an error with no way to recover is a dead end. Always offer a retry button that resets the boundary — which re-attempts rendering the failed component.",
                code: `// ❌ No recovery — user is stuck
<ErrorBoundary fallback={<p>Something went wrong.</p>}>

// ✅ Retry button — calls reset() which sets hasError: false
<ErrorBoundary fallback={(error, reset) => (
  <div>
    <p>Failed to load: {error.message}</p>
    <button onClick={reset}>Try again</button>  {/* ← essential */}
  </div>
)}>

// ⚠️ Important: also reset any external state when retrying
// For React Query: reset() + queryClient.resetQueries(["myQuery"])
// For SWR: reset() + mutate(key, undefined, { revalidate: true })`,
              },
              {
                mistake: "Using ErrorBoundary for async / event handler errors",
                fix: "ErrorBoundary only catches render-phase errors. Errors in event handlers, useEffect, and async functions need try/catch — or the useErrorBoundary() hook to forward them to a boundary.",
                code: `// ❌ Won't be caught — async error in useEffect
useEffect(() => {
  fetchData().then(setData); // .catch() not handled!
}, []);

// ✅ Catch async errors and set local error state or use showBoundary
useEffect(() => {
  fetchData()
    .then(setData)
    .catch(error => {
      setError(error);          // local handling
      // OR: showBoundary(error); // forward to ErrorBoundary
    });
}, []);`,
              },
            ].map(({ mistake, fix, code }) => (
              <div key={mistake} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="px-4 pt-4 pb-0">
                  <p className="font-bold text-slate-800 text-sm">❌ {mistake}</p>
                  <p className="text-slate-500 text-sm mt-1">{fix}</p>
                </div>
                <CodeBlock code={code} />
              </div>
            ))}
          </div>
        </Section>

        {/* Cheat sheet */}
        <Section title="Quick reference cheat sheet">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-red-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-red-800 text-xs">Scenario</th>
                  <th className="text-left px-4 py-3 font-semibold text-red-800 text-xs">Solution</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Catch render errors in a subtree", "Wrap with <ErrorBoundary>"],
                  ["Show fallback UI when crashed", "fallback prop (node or render fn)"],
                  ["Log error to Sentry / Datadog", "onError / componentDidCatch"],
                  ["Let user retry the failed component", "reset() in fallback"],
                  ["Isolate widget crashes", "One ErrorBoundary per widget"],
                  ["Handle loading + error together", "ErrorBoundary wrapping Suspense"],
                  ["Forward event handler errors to boundary", "useErrorBoundary().showBoundary(err)"],
                  ["Avoid writing class component manually", "npm install react-error-boundary"],
                ].map(([scenario, solution], i) => (
                  <tr key={scenario} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-2.5 text-slate-700 border-b border-slate-100 text-xs">{scenario}</td>
                    <td className="px-4 py-2.5 border-b border-slate-100">
                      <code className="bg-red-50 text-red-800 px-2 py-0.5 rounded text-xs font-mono">{solution}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <div className="border-t border-slate-200 pt-10 mt-8 text-center">
          <p className="text-slate-400 text-sm">
            React Advanced Series · Error Boundaries · React 18 + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}