import { useState, useMemo, useCallback, memo,  } from "react";
import type { ReactNode } from "react";
// ─── Shared UI Components ─────────────────────────────────────────────────

function CodeBlock({ code, language = "tsx" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative rounded-xl bg-slate-900 mt-3 mb-5 overflow-hidden border border-slate-700">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <span className="text-xs font-mono text-slate-400 tracking-widest uppercase">{language}</span>
        <button
          onClick={handleCopy}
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
  const styles = {
    tip: "bg-emerald-50 border-emerald-400 text-emerald-900",
    warning: "bg-amber-50 border-amber-400 text-amber-900",
    info: "bg-violet-50 border-violet-400 text-violet-900",
    danger: "bg-rose-50 border-rose-400 text-rose-900",
  };
  const icons = { tip: "💡", warning: "⚠️", info: "ℹ️", danger: "🚫" };
  const labels = { tip: "Tip", warning: "Watch out", info: "Note", danger: "Avoid" };
  return (
    <div className={`border-l-4 rounded-r-xl px-4 py-3 mb-5 ${styles[type]}`}>
      <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-70">{icons[type]} {labels[type]}</p>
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
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-violet-600 text-white text-sm font-bold mr-3 flex-shrink-0">
            {step}
          </span>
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

// ─── Fake slow computation ─────────────────────────────────────────────────
function slowSum(arr: number[]): number {
  // Simulate expensive work (synchronous — real apps would use workers)
  const start = performance.now();
  while (performance.now() - start < 50) { /* intentional busy wait */ }
  return arr.reduce((a, b) => a + b, 0);
}

function generateNumbers(count: number): number[] {
  return Array.from({ length: count }, (_, i) => i + 1);
}

// ─── Demo 1: Without vs With useMemo ─────────────────────────────────────
function SlowComputeDemo() {
  const [count, setCount] = useState(10);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [useMemoEnabled, setUseMemoEnabled] = useState(false);

 

  // Force re-render tracking
  const numbers = generateNumbers(count);

  let result: number;
  if (useMemoEnabled) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    result = useMemo(() => {
     
      return slowSum(numbers);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [count]); // Only recomputes when count changes
  } else {
  
    result = slowSum(numbers); // Runs on EVERY render — including theme changes
  }

  const handleThemeToggle = () => {
    setTheme((t) => (t === "light" ? "dark" : "light"));

  };

  return (
    <DemoFrame title="Demo 1 — useMemo: skip expensive recalculation">
      <p className="text-sm text-slate-500 mb-4">
        Toggling the theme causes a re-render. Without <code className="bg-slate-100 px-1 rounded font-mono text-xs">useMemo</code>, the slow sum
        reruns even though <code className="bg-slate-100 px-1 rounded font-mono text-xs">count</code> didn't change.
        Enable it and feel the difference.
      </p>

      <div className="flex items-center gap-3 mb-4 p-3 rounded-xl bg-violet-50 border border-violet-200">
        <span className="text-sm font-semibold text-violet-800">useMemo</span>
        <button
          onClick={() => setUseMemoEnabled((e) => !e)}
          className={`relative w-10 h-5 rounded-full transition-colors ${useMemoEnabled ? "bg-violet-600" : "bg-slate-300"}`}
        >
          <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform shadow ${useMemoEnabled ? "translate-x-5" : "translate-x-0.5"}`} />
        </button>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${useMemoEnabled ? "bg-violet-100 text-violet-700" : "bg-slate-100 text-slate-500"}`}>
          {useMemoEnabled ? "ON" : "OFF"}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Array size</p>
          <p className="text-2xl font-black text-slate-700">{count}</p>
        </div>
        <div className="rounded-xl bg-violet-50 border border-violet-200 p-3 text-center">
          <p className="text-xs text-violet-600 font-semibold uppercase tracking-wide mb-1">Sum result</p>
          <p className="text-2xl font-black text-violet-700">{result.toLocaleString()}</p>
        </div>
        <div className={`rounded-xl border p-3 text-center ${useMemoEnabled ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"}`}>
          <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${useMemoEnabled ? "text-emerald-600" : "text-rose-600"}`}>
            Last computed
          </p>
          <p className={`text-xs font-mono font-bold ${useMemoEnabled ? "text-emerald-700" : "text-rose-700"}`}>
           
          </p>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500 font-semibold">Array size:</label>
          <input
            type="range"
            min={5}
            max={30}
            step={1}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-28"
          />
          <span className="text-xs font-mono text-slate-600 w-4">{count}</span>
        </div>
        <button
          onClick={handleThemeToggle}
          className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 transition-colors"
        >
          Toggle theme ({theme}) — triggers re-render
        </button>
      </div>
      <p className="text-xs text-slate-400 mt-3">
        With useMemo ON: theme changes skip the slow computation (50ms delay). OFF: it runs every render.
      </p>
    </DemoFrame>
  );
}

// ─── Demo 2: Filtered List ────────────────────────────────────────────────
const ITEMS = [
  "React", "TypeScript", "Next.js", "Tailwind CSS", "Vite", "Zustand",
  "React Query", "Framer Motion", "Radix UI", "shadcn/ui", "Prisma",
  "Drizzle ORM", "tRPC", "Zod", "Vitest", "Playwright", "ESLint", "Prettier",
  "Storybook", "Turbopack", "Bun", "Deno", "Node.js", "Express", "Fastify",
];

function FilteredListDemo() {
  const [query, setQuery] = useState("");
  const [unrelated, setUnrelated] = useState(0);
  const [filterCount, setFilterCount] = useState(0);

  const filtered = useMemo(() => {
    setFilterCount((c) => c + 1);
    if (!query) return ITEMS;
    return ITEMS.filter((item) =>
      item.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]); // Only re-filters when query changes

  return (
    <DemoFrame title="Demo 2 — Filtered list: memo only reruns on query change">
      <p className="text-sm text-slate-500 mb-4">
        The filter runs only when <code className="bg-slate-100 px-1 rounded font-mono text-xs">query</code> changes.
        Clicking "Unrelated state" re-renders the component but the filter is skipped.
      </p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Unrelated renders</p>
          <p className="text-3xl font-black text-slate-600">{unrelated}</p>
        </div>
        <div className="rounded-xl bg-violet-50 border border-violet-200 p-3 text-center">
          <p className="text-xs text-violet-600 font-semibold uppercase tracking-wide mb-1">Filter runs</p>
          <p className="text-3xl font-black text-violet-700">{filterCount}</p>
        </div>
      </div>
      <div className="flex gap-3 mb-4 flex-wrap">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools..."
          className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 min-w-0"
        />
        <button
          onClick={() => setUnrelated((u) => u + 1)}
          className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 transition-colors whitespace-nowrap"
        >
          Unrelated state +
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {filtered.length === 0 ? (
          <p className="text-sm text-slate-400 italic">No matches for "{query}"</p>
        ) : (
          filtered.map((item) => (
            <span key={item} className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-semibold">
              {item}
            </span>
          ))
        )}
      </div>
      <p className="text-xs text-slate-400 mt-3">
        {filtered.length} of {ITEMS.length} items shown
      </p>
    </DemoFrame>
  );
}

// ─── Demo 3: Stable Reference for React.memo ─────────────────────────────
const ExpensiveChild = memo(function ExpensiveChild({ items, onSelect }: {
  items: string[];
  onSelect: (item: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onSelect(item)}
          className="px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 hover:border-violet-400 hover:bg-violet-50 transition-all text-left"
        >
          {item}
        </button>
      ))}
    </div>
  );
});

function StableReferenceDemo() {
  const [selected, setSelected] = useState<string | null>(null);
  const [counter, setCounter] = useState(0);
  const [childRenders, setChildRenders] = useState(0);

  // useMemo: stable array reference — won't change unless deps change
  const items = useMemo(() => ["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta"], []);

  // useCallback: stable function reference (companion to useMemo)
  const handleSelect = useCallback((item: string) => {
    setSelected(item);
    setChildRenders((c) => c + 1);
  }, []); // Never recreated — React.memo child won't re-render

  return (
    <DemoFrame title="Demo 3 — Stable references: prevent React.memo bypasses">
      <p className="text-sm text-slate-500 mb-4">
        <code className="bg-slate-100 px-1 rounded font-mono text-xs">ExpensiveChild</code> is wrapped in{" "}
        <code className="bg-slate-100 px-1 rounded font-mono text-xs">React.memo</code>. Without stable refs,
        it would re-render every time the parent does. With <code className="bg-slate-100 px-1 rounded font-mono text-xs">useMemo</code> +{" "}
        <code className="bg-slate-100 px-1 rounded font-mono text-xs">useCallback</code>, it only renders on selection.
      </p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Parent renders</p>
          <p className="text-3xl font-black text-slate-600">{counter}</p>
        </div>
        <div className="rounded-xl bg-violet-50 border border-violet-200 p-3 text-center">
          <p className="text-xs text-violet-600 font-semibold uppercase tracking-wide mb-1">Child renders</p>
          <p className="text-3xl font-black text-violet-700">{childRenders}</p>
        </div>
      </div>
      {selected && (
        <div className="mb-3 px-3 py-2 rounded-lg bg-violet-100 border border-violet-200">
          <p className="text-sm text-violet-800 font-semibold">Selected: {selected}</p>
        </div>
      )}
      <ExpensiveChild items={items} onSelect={handleSelect} />
      <button
        onClick={() => setCounter((c) => c + 1)}
        className="mt-4 px-4 py-2 rounded-lg bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 transition-colors"
      >
        Re-render parent (child stays same)
      </button>
    </DemoFrame>
  );
}

// ─── useMemo vs useCallback ───────────────────────────────────────────────
function CompareTable() {
  const rows = [
    ["What it memoizes", "A computed value", "A function"],
    ["Returns", "The value itself", "The function itself"],
    ["Runs the function?", "Yes, caches the result", "No, caches the reference"],
    ["Common use", "Expensive calculations", "Stable callbacks for children"],
    ["Works with React.memo?", "✅ Stable object/array props", "✅ Stable function props"],
    ["Dependency array?", "✅ Required", "✅ Required"],
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden mb-5">
      <div className="grid grid-cols-3 bg-violet-50 border-b border-slate-200">
        <div className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-widest">Feature</div>
        <div className="px-4 py-3 text-xs font-bold text-violet-700 uppercase tracking-widest">useMemo</div>
        <div className="px-4 py-3 text-xs font-bold text-sky-700 uppercase tracking-widest">useCallback</div>
      </div>
      {rows.map(([feature, memo, cb], i) => (
        <div key={feature} className={`grid grid-cols-3 border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
          <div className="px-4 py-3 text-sm text-slate-700">{feature}</div>
          <div className="px-4 py-3 text-sm text-slate-600">{memo}</div>
          <div className="px-4 py-3 text-sm text-slate-600">{cb}</div>
        </div>
      ))}
    </div>
  );
}

// ─── When to use / not use ────────────────────────────────────────────────
function WhenCards() {
  const use = [
    { icon: "🔢", title: "Expensive calculations", desc: "Sorting, filtering large arrays, heavy math" },
    { icon: "📦", title: "Stable object/array refs", desc: "Props to React.memo children" },
    { icon: "🔗", title: "Derived data from props", desc: "Transforming or aggregating prop data" },
    { icon: "🗂", title: "Memoized selectors", desc: "Filtering state like a Redux selector" },
  ];
  const avoid = [
    { icon: "➕", title: "Simple additions / strings", desc: "Overhead > savings for trivial ops" },
    { icon: "🔄", title: "Always-changing deps", desc: "Memo never hits cache — wasted work" },
    { icon: "🆕", title: "Primitive props", desc: "Numbers and strings compare by value anyway" },
    { icon: "🚀", title: "Premature optimization", desc: "Profile first, optimize second" },
  ];
  return (
    <div className="grid grid-cols-2 gap-4 mb-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3">✅ Good use cases</p>
        <div className="space-y-2">
          {use.map(({ icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <p className="font-bold text-slate-800 text-sm">{icon} {title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-rose-600 mb-3">❌ Over-optimization</p>
        <div className="space-y-2">
          {avoid.map(({ icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-rose-200 bg-rose-50 p-3">
              <p className="font-bold text-slate-800 text-sm">{icon} {title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────
export default function ReactUseMemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-slate-50">
      {/* Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-violet-600 bg-violet-100 px-3 py-1 rounded-full mb-4">
            React Hooks Series
          </span>
          <h1 className="text-4xl font-black text-slate-900 mb-4 leading-tight">
            Understanding{" "}
            <span className="text-violet-600">useMemo</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Cache expensive computations and stabilize object references across renders.
            Know exactly when to reach for it — and when it's unnecessary overhead.
          </p>
          <div className="flex items-center gap-6 mt-6 text-sm text-slate-500">
            <span>⏱ ~12 min read</span>
            <span>🧩 Intermediate</span>
            <span>⚛️ React 18+</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Topic pills */}
        <div className="flex items-center gap-1 flex-wrap mb-10">
          {["What is useMemo", "Syntax", "Expensive calcs", "Stable refs", "vs useCallback", "3 Live demos", "When not to use"].map((s, i, arr) => (
            <span key={s} className="flex items-center gap-1">
              <span className="text-xs px-2 py-1 rounded-full bg-violet-100 text-violet-700 font-semibold">{s}</span>
              {i < arr.length - 1 && <span className="text-slate-300 text-sm">›</span>}
            </span>
          ))}
        </div>

        {/* What is useMemo */}
        <Section title="What is useMemo?">
          <p className="text-slate-700 leading-relaxed mb-4">
            <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">useMemo</code> is a
            React hook that <em>memoizes</em> (caches) the result of a computation. It only
            re-runs the computation when one of its declared dependencies changes — skipping the work on every other render.
          </p>
          <CodeBlock code={`const memoizedValue = useMemo(() => {
  return expensiveComputation(a, b);
}, [a, b]); // Recomputes only when a or b changes`} />
          <p className="text-slate-700 leading-relaxed mb-4">
            Think of it as a smart cache with automatic invalidation. React stores the last result.
            On the next render, if <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">[a, b]</code> hasn't changed,
            it returns the cached result immediately — no re-computation needed.
          </p>
          <Callout type="info">
            <strong>Two reasons to use useMemo:</strong><br />
            1. Skip expensive recalculations on unrelated re-renders.<br />
            2. Stabilize object/array references so <code>React.memo</code> children don't re-render unnecessarily.
          </Callout>
        </Section>

        {/* Step 1: Syntax */}
        <Section step={1} title="Syntax & anatomy" subtitle="The three parts of every useMemo call">
          <CodeBlock code={`import { useMemo } from "react";

function ProductList({ products, filters }) {
  //   ┌── cached value     ┌── computation function
  const filtered = useMemo(() => {
    // This runs only when 'products' or 'filters' changes
    return products
      .filter(p => p.price >= filters.minPrice)
      .filter(p => p.category === filters.category)
      .sort((a, b) => a.price - b.price);
  }, [products, filters]);
  //  └─────────────────┘
  //  dependency array — same rules as useEffect

  return <ul>{filtered.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}`} />
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: "1. Callback", desc: "A function that returns the value to cache", color: "bg-violet-50 border-violet-200 text-violet-800" },
              { label: "2. Deps array", desc: "Values the computation depends on — same as useEffect", color: "bg-sky-50 border-sky-200 text-sky-800" },
              { label: "3. Return value", desc: "The cached result, updated only when deps change", color: "bg-emerald-50 border-emerald-200 text-emerald-800" },
            ].map(({ label, desc, color }) => (
              <div key={label} className={`rounded-xl border p-3 ${color}`}>
                <p className="font-bold text-sm mb-1">{label}</p>
                <p className="text-xs opacity-80">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Step 2: Expensive calcs */}
        <Section step={2} title="Skipping expensive calculations" subtitle="The primary use case — cache heavy work">
          <p className="text-slate-700 leading-relaxed mb-4">
            When a component re-renders for any reason (a parent re-rendered, unrelated state changed),
            all code inside the component body runs again. Without <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">useMemo</code>,
            expensive calculations run on every single render — even when their inputs haven't changed.
          </p>
          <SlowComputeDemo />
          <CodeBlock code={`function Dashboard({ userId }) {
  const [theme, setTheme] = useState("light"); // Unrelated to the stats

  // Without useMemo — runs on EVERY render (including theme changes)
  const stats = computeStats(rawData); // 🐢 Slow!

  // With useMemo — runs only when rawData changes
  const stats = useMemo(() => computeStats(rawData), [rawData]); // ⚡ Fast!

  return (
    <>
      <ThemeToggle value={theme} onChange={setTheme} />
      <StatsPanel data={stats} />
    </>
  );
}`} />
        </Section>

        {/* Step 3: Stable references */}
        <Section step={3} title="Stable object & array references" subtitle="Prevent React.memo children from re-rendering">
          <p className="text-slate-700 leading-relaxed mb-4">
            In JavaScript, <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">[] !== []</code> and{" "}
            <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">{"{}"} !== {"{}"}</code> — new objects and arrays are
            never equal, even with identical contents. React compares props by reference, so a child wrapped in{" "}
            <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">React.memo</code> will re-render every time
            the parent creates a new array, even if the content is the same.
          </p>
          <StableReferenceDemo />
          <CodeBlock code={`// ❌ New array on every render — React.memo child always re-renders
function Parent() {
  const items = ["A", "B", "C"]; // New reference each render!
  return <MemoizedChild items={items} />;
}

// ✅ Stable reference — child only re-renders when items truly change
function Parent() {
  const items = useMemo(() => ["A", "B", "C"], []); // Stable!
  return <MemoizedChild items={items} />;
}

// Also applies to objects
// ❌ New object each render
const config = { color: "violet", size: "large" };

// ✅ Stable object
const config = useMemo(() => ({ color: "violet", size: "large" }), []);`} />
        </Section>

        {/* useMemo vs useCallback */}
        <Section title="useMemo vs useCallback — what's the difference?">
          <p className="text-slate-700 leading-relaxed mb-4">
            <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">useCallback</code> is essentially{" "}
            <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">useMemo</code> for functions. In fact,{" "}
            <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">useCallback(fn, deps)</code> is equivalent to{" "}
            <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">useMemo(() =&gt; fn, deps)</code>.
            Use useMemo for values, useCallback for functions.
          </p>
          <CompareTable />
          <CodeBlock code={`// useMemo — caches the RESULT of calling the function
const sortedList = useMemo(() => {
  return [...items].sort((a, b) => a.name.localeCompare(b.name));
}, [items]);
// sortedList is an array

// useCallback — caches the FUNCTION ITSELF (not its result)
const handleClick = useCallback((id: string) => {
  setSelected(id);
  logAnalytics(id);
}, []);
// handleClick is a function

// They're equivalent under the hood:
const fn = useCallback(() => doSomething(), []);
const fn = useMemo(() => () => doSomething(), []); // Same thing!`} />
        </Section>

        {/* Demo 2 and 3 */}
        <Section title="More live demos">
          <FilteredListDemo />
        </Section>

        {/* When to use / not use */}
        <Section title="When to use — and when not to">
          <p className="text-slate-700 leading-relaxed mb-4">
            <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">useMemo</code> has overhead:
            React still runs your callback on first render, stores the result, and compares
            dependencies on every render. For trivial computations, this overhead exceeds the savings.
            Profile first, optimize second.
          </p>
          <WhenCards />
          <Callout type="warning">
            Don't add <code>useMemo</code> everywhere "just in case." React's rendering is
            faster than you think. Adding useMemo to everything actually makes your app slower
            because of the added dependency comparison work. Use the React DevTools Profiler
            to identify actual bottlenecks.
          </Callout>
        </Section>

        {/* Common Mistakes */}
        <Section title="Common mistakes & fixes">
          <div className="space-y-5">
            {[
              {
                mistake: "Missing or wrong dependencies",
                fix: "Always include every value used inside the useMemo callback. eslint-plugin-react-hooks will warn you about missing deps.",
                code: `// ❌ Missing dependency — stale closure bug!
const filtered = useMemo(() => {
  return items.filter(item => item.type === type); // 'type' is used
}, [items]); // 'type' is missing — uses stale value!

// ✅ All dependencies declared
const filtered = useMemo(() => {
  return items.filter(item => item.type === type);
}, [items, type]); // Correct`,
              },
              {
                mistake: "Using useMemo for simple/cheap computations",
                fix: "Only memoize computations that are actually expensive. For simple arithmetic, string operations, or short array maps, the comparison overhead outweighs the benefit.",
                code: `// ❌ Unnecessary — React is already fast for this
const fullName = useMemo(() => {
  return \`\${firstName} \${lastName}\`;
}, [firstName, lastName]);

// ✅ Just compute it inline
const fullName = \`\${firstName} \${lastName}\`;

// ✅ useMemo IS appropriate for
const sortedAndFiltered = useMemo(() => {
  return largeDataset
    .filter(complexPredicate)
    .sort(complexComparator)
    .map(expensiveTransform);
}, [largeDataset, filters]);`,
              },
              {
                mistake: "Forgetting that React.memo is also required for stable refs to matter",
                fix: "A stable prop reference only prevents re-renders if the child uses React.memo. Without it, the child re-renders regardless.",
                code: `// ❌ useMemo alone doesn't prevent child re-renders
function Parent() {
  const items = useMemo(() => ["A", "B", "C"], []);
  return <Child items={items} />; // Child re-renders anyway — it's not memoized!
}

// ✅ Child must also be wrapped in React.memo
const Child = React.memo(function Child({ items }) {
  return <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>;
});

function Parent() {
  const items = useMemo(() => ["A", "B", "C"], []);
  return <Child items={items} />; // Now child skips re-renders when items is stable
}`,
              },
            ].map(({ mistake, fix, code }) => (
              <div key={mistake} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="px-4 pt-4 pb-1">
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
              <thead className="bg-violet-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-violet-800">Scenario</th>
                  <th className="text-left px-4 py-3 font-semibold text-violet-800">Solution</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Cache a sorted/filtered large array", "useMemo"],
                  ["Stabilize array prop for React.memo child", "useMemo"],
                  ["Stabilize object prop for React.memo child", "useMemo"],
                  ["Stabilize a callback for React.memo child", "useCallback"],
                  ["Simple string concatenation", "Inline (no memo)"],
                  ["Arithmetic with 2 numbers", "Inline (no memo)"],
                  ["Derive data from expensive API response", "useMemo"],
                  ["Heavy transform in a render loop", "useMemo + consider Web Worker"],
                ].map(([scenario, solution], i) => (
                  <tr key={scenario} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-3 text-slate-700 border-b border-slate-100">{scenario}</td>
                    <td className="px-4 py-3 border-b border-slate-100">
                      <code className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${
                        solution.startsWith("useMemo") ? "bg-violet-100 text-violet-800" :
                        solution.startsWith("useCallback") ? "bg-sky-100 text-sky-800" :
                        "bg-slate-100 text-slate-600"
                      }`}>{solution}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <div className="border-t border-slate-200 pt-10 mt-8 text-center">
          <p className="text-slate-400 text-sm">
            React Hooks Series · useMemo · Built with React 18 + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}