import { useState, useRef, useEffect, useCallback,  } from "react";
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
    info: "bg-sky-50 border-sky-400 text-sky-900",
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

function StepBadge({ step, color = "sky" }: { step: number; color?: string }) {
  const colors: Record<string, string> = {
    sky: "bg-sky-600",
    emerald: "bg-emerald-600",
    violet: "bg-violet-600",
  };
  return (
    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${colors[color] ?? "bg-sky-600"} text-white text-sm font-bold mr-3 flex-shrink-0`}>
      {step}
    </span>
  );
}

function Section({ title, subtitle, step, accent = "sky", children }: {
  title: string; subtitle?: string; step?: number; accent?: string; children: ReactNode;
}) {
  return (
    <section className="mb-14">
      <div className="flex items-center mb-2">
        {step !== undefined && <StepBadge step={step} color={accent} />}
        <h2 className="text-2xl font-black text-slate-900">{title}</h2>
      </div>
      {subtitle && <p className="text-slate-500 mb-5 ml-11 text-base">{subtitle}</p>}
      <div className={step !== undefined ? "ml-11" : ""}>{children}</div>
    </section>
  );
}

function TopicPill({ label }: { label: string }) {
  return (
    <span className="text-xs px-2 py-1 rounded-full bg-sky-100 text-sky-700 font-semibold">
      {label}
    </span>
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

function Badge({ label, variant }: { label: string; variant: "sky" | "emerald" | "amber" | "rose" }) {
  const cls = {
    sky: "bg-sky-100 text-sky-700",
    emerald: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-700",
    rose: "bg-rose-100 text-rose-700",
  }[variant];
  return <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${cls}`}>{label}</span>;
}

// ─── Demo 1: DOM Access — Focus Input ────────────────────────────────────
function FocusDemo() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);

  const handleFocus = () => {
    inputRef.current?.focus();
    setFocused(true);
  };

  return (
    <DemoFrame title="Demo 1 — DOM Access: auto-focus with useRef">
      <p className="text-sm text-slate-500 mb-4">
        Click the button to programmatically focus the input field — no state needed.
      </p>
      <div className="flex gap-3 items-center flex-wrap">
        <input
          ref={inputRef}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Click the button to focus me →"
          className={`flex-1 border rounded-lg px-3 py-2 text-sm outline-none transition-all min-w-0 ${
            focused ? "border-sky-400 ring-2 ring-sky-100" : "border-slate-200"
          }`}
        />
        <button
          onClick={handleFocus}
          className="px-4 py-2 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors whitespace-nowrap"
        >
          Focus input
        </button>
      </div>
      {focused && (
        <p className="text-xs text-sky-600 mt-2 font-semibold">
          ✓ inputRef.current.focus() was called — no re-render triggered!
        </p>
      )}
    </DemoFrame>
  );
}

// ─── Demo 2: Mutable Value — Render Counter ───────────────────────────────
function RenderCounterDemo() {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);


  // This runs every render
  renderCount.current += 1;

  return (
    <DemoFrame title="Demo 2 — Mutable value: tracking renders without re-rendering">
      <p className="text-sm text-slate-500 mb-4">
        <code className="bg-slate-100 px-1 rounded text-xs font-mono">renderCount</code> is stored in a ref — mutating it never causes a re-render.
        Compare with state: clicking "Force re-render" triggers a render but doesn't increment count.
      </p>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-center">
          <p className="text-xs text-sky-600 font-semibold uppercase tracking-widest mb-1">State value</p>
          <p className="text-4xl font-black text-sky-700">{count}</p>
        </div>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center">
          <p className="text-xs text-emerald-600 font-semibold uppercase tracking-widest mb-1">Total renders (ref)</p>
          <p className="text-4xl font-black text-emerald-700">{renderCount.current}</p>
        </div>
      </div>
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={() => setCount((c) => c + 1)}
          className="px-4 py-2 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors"
        >
          Increment count
        </button>
        <button
          onClick={() => setCount((c) => c)}
          className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 transition-colors"
        >
          Force re-render
        </button>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 3: Previous Value ───────────────────────────────────────────────
function PreviousValueDemo() {
  const [value, setValue] = useState(0);
  const prevValue = useRef<number | undefined>(undefined);

  useEffect(() => {
    prevValue.current = value;
  }, [value]);

  return (
    <DemoFrame title="Demo 3 — Previous value: capture the last render's value">
      <p className="text-sm text-slate-500 mb-4">
        After each render, a <code className="bg-slate-100 px-1 rounded text-xs font-mono">useEffect</code> updates the ref with the current value — giving you the <em>previous</em> value during the current render.
      </p>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-1">Previous</p>
          <p className="text-4xl font-black text-slate-400">{prevValue.current ?? "—"}</p>
        </div>
        <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-center">
          <p className="text-xs text-sky-600 font-semibold uppercase tracking-widest mb-1">Current</p>
          <p className="text-4xl font-black text-sky-700">{value}</p>
        </div>
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => setValue((v) => v + 1)}
          className="px-4 py-2 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors"
        >
          Increment
        </button>
        <button
          onClick={() => setValue((v) => v - 1)}
          className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 transition-colors"
        >
          Decrement
        </button>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 4: Interval / Timer ─────────────────────────────────────────────
function TimerDemo() {
  const [running, setRunning] = useState(false);
  const [ms, setMs] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    if (intervalRef.current) return;
    setRunning(true);
    intervalRef.current = setInterval(() => setMs((m) => m + 10), 10);
  }, []);

  const pause = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setRunning(false);
  }, []);

  const reset = useCallback(() => {
    pause();
    setMs(0);
  }, [pause]);

  useEffect(() => () => { if (intervalRef.current) clearInterval(intervalRef.current); }, []);

  const fmt = (n: number) => {
    const min = Math.floor(n / 60000).toString().padStart(2, "0");
    const sec = Math.floor((n % 60000) / 1000).toString().padStart(2, "0");
    const cs = Math.floor((n % 1000) / 10).toString().padStart(2, "0");
    return `${min}:${sec}.${cs}`;
  };

  return (
    <DemoFrame title="Demo 4 — Interval ref: stopwatch without timer ID in state">
      <p className="text-sm text-slate-500 mb-4">
        The interval ID is stored in a ref — clearing it never triggers a re-render. The timer ID is purely internal implementation detail.
      </p>
      <div className="text-center py-4">
        <p className="font-mono text-5xl font-black text-slate-800 tabular-nums tracking-tight">
          {fmt(ms)}
        </p>
        <p className="text-xs text-slate-400 mt-1 font-mono">
          intervalRef.current = {running ? "<IntervalID>" : "null"}
        </p>
      </div>
      <div className="flex justify-center gap-3 mt-2">
        {!running ? (
          <button onClick={start} className="px-5 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors">
            {ms === 0 ? "Start" : "Resume"}
          </button>
        ) : (
          <button onClick={pause} className="px-5 py-2 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition-colors">
            Pause
          </button>
        )}
        <button onClick={reset} className="px-5 py-2 rounded-lg bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 transition-colors">
          Reset
        </button>
      </div>
    </DemoFrame>
  );
}

// ─── Ref vs State Comparison Table ───────────────────────────────────────
function CompareTable() {
  const rows = [
    ["Triggers re-render on change?", "❌ No", "✅ Yes"],
    ["Persists across renders?", "✅ Yes", "✅ Yes"],
    ["Readable during render?", "⚠️ Yes, but stale risk", "✅ Always current"],
    ["DOM access?", "✅ Yes (via ref prop)", "❌ No"],
    ["Synchronous mutation?", "✅ Yes", "❌ No (batched)"],
    ["Good for timers / IDs?", "✅ Yes", "❌ Avoid"],
    ["Good for UI values?", "❌ No", "✅ Yes"],
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden mb-5">
      <div className="grid grid-cols-3 bg-sky-50 border-b border-slate-200">
        <div className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-widest">Property</div>
        <div className="px-4 py-3 text-xs font-bold text-sky-700 uppercase tracking-widest">useRef</div>
        <div className="px-4 py-3 text-xs font-bold text-violet-700 uppercase tracking-widest">useState</div>
      </div>
      {rows.map(([prop, ref, state], i) => (
        <div key={prop} className={`grid grid-cols-3 border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
          <div className="px-4 py-3 text-sm text-slate-700">{prop}</div>
          <div className="px-4 py-3 text-sm font-mono">{ref}</div>
          <div className="px-4 py-3 text-sm font-mono">{state}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Use Cases Grid ───────────────────────────────────────────────────────
function UseCaseGrid() {
  const cases = [
    { icon: "🎯", title: "DOM elements", desc: "Focus, scroll, measure, animate", badge: "sky" as const },
    { icon: "⏱", title: "Timers & intervals", desc: "Store IDs to clear later", badge: "emerald" as const },
    { icon: "🔁", title: "Previous value", desc: "Track last render's value", badge: "sky" as const },
    { icon: "🚩", title: "Mounted flag", desc: "Prevent setState on unmounted", badge: "amber" as const },
    { icon: "🎥", title: "Media players", desc: "Control video/audio elements", badge: "emerald" as const },
    { icon: "📐", title: "Measurements", desc: "getBoundingClientRect etc.", badge: "sky" as const },
  ];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
      {cases.map(({ icon, title, desc, badge }) => (
        <div key={title} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-sky-300 transition-colors">
          <span className="text-2xl">{icon}</span>
          <p className="font-bold text-slate-800 text-sm mt-2">{title}</p>
          <p className="text-xs text-slate-500 mt-1 mb-2">{desc}</p>
          <Badge label="useRef" variant={badge} />
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────
export default function ReactUseRefPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50/30 to-slate-50">
      {/* Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-sky-600 bg-sky-100 px-3 py-1 rounded-full mb-4">
            React Hooks Series
          </span>
          <h1 className="text-4xl font-black text-slate-900 mb-4 leading-tight">
            Understanding{" "}
            <span className="text-sky-600">useRef</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Access DOM elements directly and persist mutable values across renders —
            without causing re-renders. The escape hatch from React's unidirectional data flow.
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
          {["What is useRef", "DOM access", "Mutable values", "vs useState", "4 Live demos", "Best practices"].map((s, i, arr) => (
            <span key={s} className="flex items-center gap-1">
              <TopicPill label={s} />
              {i < arr.length - 1 && <span className="text-slate-300 text-sm">›</span>}
            </span>
          ))}
        </div>

        {/* What is useRef */}
        <Section title="What is useRef?">
          <p className="text-slate-700 leading-relaxed mb-4">
            <code className="bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded text-sm font-mono">useRef</code> returns a mutable object with a single property:{" "}
            <code className="bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded text-sm font-mono">.current</code>. Unlike state, mutating{" "}
            <code className="bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded text-sm font-mono">.current</code>{" "}
            does <strong>not</strong> trigger a re-render. The ref object itself persists for the
            full lifetime of the component.
          </p>
          <CodeBlock code={`const ref = useRef(initialValue);
// ref = { current: initialValue }

// Reading — always in sync, won't cause re-render
console.log(ref.current);

// Writing — silent mutation, no re-render
ref.current = newValue;`} />
          <p className="text-slate-700 leading-relaxed mb-5">
            This gives you two distinct superpowers: <strong>DOM access</strong> (by attaching
            the ref to a JSX element via the <code className="bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded text-sm font-mono">ref</code> prop) and{" "}
            <strong>mutable instance variables</strong> (like class fields, but for function components).
          </p>
        </Section>

        {/* Step 1: Basic syntax */}
        <Section step={1} title="Basic syntax" subtitle="Import, create, and attach" accent="sky">
          <CodeBlock code={`import { useRef } from "react";

function SearchBar() {
  // 1. Create the ref — type the element it will point to
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    // 3. Access the DOM element via .current
    inputRef.current?.focus();
    inputRef.current?.select();
  };

  return (
    <>
      {/* 2. Attach to a DOM element via the ref prop */}
      <input ref={inputRef} type="text" placeholder="Search..." />
      <button onClick={handleClick}>Focus & Select</button>
    </>
  );
}`} />
          <Callout type="info">
            TypeScript tip: initialize with <code>null</code> and type as{" "}
            <code>useRef&lt;HTMLInputElement&gt;(null)</code>. React sets{" "}
            <code>.current</code> to the DOM node when the component mounts and back to{" "}
            <code>null</code> when it unmounts.
          </Callout>
        </Section>

        {/* Step 2: DOM Access */}
        <Section step={2} title="DOM access" subtitle="Focus, scroll, measure, and control elements" accent="sky">
          <p className="text-slate-700 leading-relaxed mb-4">
            The most common use: attaching a ref to an element lets you call DOM methods
            imperatively — without managing focus state, without useEffect for simple cases.
          </p>
          <FocusDemo />
          <CodeBlock code={`function SearchModal() {
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when modal opens
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Scroll to element
  const scrollToRef = useRef<HTMLDivElement>(null);
  const scrollTo = () => {
    scrollToRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <input ref={inputRef} placeholder="Type to search..." />
      <button onClick={scrollTo}>Scroll to section</button>
      <div ref={scrollToRef}>Target section</div>
    </>
  );
}`} />
        </Section>

        {/* Step 3: Mutable values */}
        <Section step={3} title="Mutable values" subtitle="Store data that shouldn't trigger re-renders" accent="sky">
          <p className="text-slate-700 leading-relaxed mb-4">
            Refs are perfect for data your component needs to <em>remember</em> but that
            doesn't affect what's displayed on screen — timer IDs, render counts, flags, previous values.
          </p>
          <RenderCounterDemo />
          <PreviousValueDemo />
          <CodeBlock code={`// Storing a timer ID — classic ref use case
function Debounced() {
  const [query, setQuery] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Clear previous timer without a re-render
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setQuery(e.target.value); // Only this triggers a render
    }, 300);
  };

  useEffect(() => {
    return () => {
      // Cleanup on unmount — no stale timer leak
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return <input onChange={handleChange} placeholder="Debounced search" />;
}`} />
        </Section>

        {/* Step 4: Stopwatch demo */}
        <Section step={4} title="Interval management" subtitle="Store timer IDs so you can clear them" accent="sky">
          <TimerDemo />
          <Callout type="danger">
            Never store a timer ID in <code>useState</code>. Calling <code>clearInterval</code> and updating state are independent operations —
            storing the ID in state causes an unnecessary re-render every time the timer starts or stops, and can create race conditions.
          </Callout>
        </Section>

        {/* useRef vs useState */}
        <Section title="useRef vs useState — choosing the right tool">
          <p className="text-slate-700 leading-relaxed mb-4">
            The key question: <em>does this value need to appear in the UI?</em> If yes — use state.
            If it's implementation detail — use a ref.
          </p>
          <CompareTable />
          <CodeBlock code={`// ❌ Wrong: timer ID in state — pointless re-render
const [timerId, setTimerId] = useState<number | null>(null);

// ✅ Right: timer ID in ref — no re-render needed
const timerRef = useRef<number | null>(null);

// ❌ Wrong: counter that shows in UI stored in ref
const counter = useRef(0);
counter.current++; // UI never updates!

// ✅ Right: counter that shows in UI stored in state
const [counter, setCounter] = useState(0);`} />
        </Section>

        {/* Common patterns */}
        <Section title="Common useRef patterns">
          <UseCaseGrid />
          <CodeBlock code={`// Pattern 1: isMounted flag — prevent setState after unmount
function DataLoader() {
  const isMounted = useRef(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData().then((result) => {
      if (isMounted.current) setData(result); // Safe!
    });
    return () => { isMounted.current = false; };
  }, []);
}

// Pattern 2: usePrevious custom hook
function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => { ref.current = value; }, [value]);
  return ref.current;
}

// Pattern 3: Measure DOM element
function MeasuredBox() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    if (!boxRef.current) return;
    const { width, height } = boxRef.current.getBoundingClientRect();
    setSize({ w: Math.round(width), h: Math.round(height) });
  }, []);

  return (
    <div ref={boxRef}>
      Size: {size.w} × {size.h}px
    </div>
  );
}`} />
        </Section>

        {/* Common Mistakes */}
        <Section title="Common mistakes & fixes">
          <div className="space-y-5">
            {[
              {
                mistake: "Reading ref during render to show in UI",
                fix: "Ref mutations are invisible to React's rendering. If the value should appear on screen, use useState instead.",
                code: `// ❌ ref.current won't update the display
const countRef = useRef(0);
countRef.current++;
return <p>Count: {countRef.current}</p>; // Always shows 0!

// ✅ Use state for UI values
const [count, setCount] = useState(0);
return <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>;`,
              },
              {
                mistake: "Accessing ref.current before mount",
                fix: "React sets ref.current after the component mounts. Access it inside useEffect, event handlers, or callbacks — never at the top level of the component.",
                code: `// ❌ ref.current is null during first render
function Bad() {
  const ref = useRef<HTMLDivElement>(null);
  ref.current?.focus(); // null! Component hasn't mounted yet

  return <div ref={ref} />;
}

// ✅ Access inside useEffect (after mount)
function Good() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus(); // Safe — DOM is ready
  }, []);

  return <div ref={ref} />;
}`,
              },
              {
                mistake: "Using useRef for state that affects rendering",
                fix: "If changing a value should cause the UI to update, it must be state. Refs are invisible to React's diffing algorithm.",
                code: `// ❌ Toggling ref won't re-render — modal stays hidden
const isOpenRef = useRef(false);
isOpenRef.current = true;
return isOpenRef.current ? <Modal /> : null; // Never shows Modal!

// ✅ State causes re-render
const [isOpen, setIsOpen] = useState(false);
return isOpen ? <Modal onClose={() => setIsOpen(false)} /> : null;`,
              },
            ].map(({ mistake, fix, code }) => (
              <div key={mistake} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="px-4 pt-4 pb-1">
                  <p className="font-bold text-slate-800 text-sm">❌ {mistake}</p>
                  <p className="text-slate-500 text-sm mt-1 mb-0">{fix}</p>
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
              <thead className="bg-sky-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-sky-800">Scenario</th>
                  <th className="text-left px-4 py-3 font-semibold text-sky-800">Use</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Focus / blur / scroll a DOM element", "useRef + ref prop"],
                  ["Store timer or interval ID", "useRef"],
                  ["Track render count (not shown in UI)", "useRef"],
                  ["Remember previous state value", "useRef + useEffect"],
                  ["Value shown in UI", "useState"],
                  ["Prevent setState after unmount", "useRef isMounted flag"],
                  ["Measure element width/height", "useRef + getBoundingClientRect()"],
                  ["Control video / audio element", "useRef + media methods"],
                ].map(([scenario, use], i) => (
                  <tr key={scenario} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-3 text-slate-700 border-b border-slate-100">{scenario}</td>
                    <td className="px-4 py-3 border-b border-slate-100">
                      <code className="bg-sky-100 text-sky-800 px-2 py-0.5 rounded text-xs font-mono">{use}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <div className="border-t border-slate-200 pt-10 mt-8 text-center">
          <p className="text-slate-400 text-sm">
            React Hooks Series · useRef · Built with React 18 + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}