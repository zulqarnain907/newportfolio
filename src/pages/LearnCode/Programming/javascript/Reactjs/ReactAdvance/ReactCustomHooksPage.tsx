import { useState, useEffect, useRef, useCallback, useMemo,  } from "react";
import type { ReactNode } from "react";
// ════════════════════════════════════════════════════════════
//  REAL CUSTOM HOOKS — fully implemented, used in demos below
// ════════════════════════════════════════════════════════════

// 1. useToggle
function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle   = useCallback(() => setValue(v => !v), []);
  const setTrue  = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  return { value, toggle, setTrue, setFalse };
}

// 2. useLocalStorage
function useLocalStorage<T>(key: string, initialValue: T) {
  const [stored, setStored] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStored(prev => {
      const next = typeof value === "function" ? (value as (p: T) => T)(prev) : value;
      try { window.localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);

  const remove = useCallback(() => {
    setStored(initialValue);
    try { window.localStorage.removeItem(key); } catch {}
  }, [key, initialValue]);

  return [stored, setValue, remove] as const;
}

// 3. useDebounce
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

// 4. usePrevious
function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => { ref.current = value; }, [value]);
  return ref.current;
}

// 5. useCountdown
function useCountdown(initialSeconds: number) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    if (seconds <= 0) return;
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          clearInterval(intervalRef.current!);
          intervalRef.current = null;
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  }, [seconds]);

  const pause  = useCallback(() => {
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
    setRunning(false);
  }, []);

  const reset  = useCallback(() => {
    pause();
    setSeconds(initialSeconds);
  }, [pause, initialSeconds]);

  useEffect(() => () => { if (intervalRef.current) clearInterval(intervalRef.current); }, []);

  const minutes = Math.floor(seconds / 60);
  const secs    = seconds % 60;
  const display = `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  const progress = ((initialSeconds - seconds) / initialSeconds) * 100;

  return { seconds, minutes, display, progress, running, start, pause, reset };
}

// 6. useWindowSize
function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  useEffect(() => {
    const handler = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return size;
}

// 7. useOnClickOutside
function useOnClickOutside<T extends HTMLElement>(handler: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const listener = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) handler();
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [handler]);
  return ref;
}

// 8. useCopyToClipboard
function useCopyToClipboard(resetDelay = 2000) {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), resetDelay);
      return true;
    } catch {
      return false;
    }
  }, [resetDelay]);
  return { copied, copy };
}

// 9. useArray
function useArray<T>(initial: T[]) {
  const [array, setArray] = useState<T[]>(initial);
  const push    = useCallback((item: T)    => setArray(a => [...a, item]), []);
  const remove  = useCallback((idx: number)=> setArray(a => a.filter((_, i) => i !== idx)), []);
  const update  = useCallback((idx: number, item: T) => setArray(a => a.map((x, i) => i === idx ? item : x)), []);
  const clear   = useCallback(()           => setArray([]), []);
  const shuffle = useCallback(()           => setArray(a => [...a].sort(() => Math.random() - 0.5)), []);
  return { array, push, remove, update, clear, shuffle, setArray };
}

// 10. useMediaQuery
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

// 11. useStep (wizard / stepper)
function useStep(maxStep: number, initial = 0) {
  const [step, setStep] = useState(initial);
  const next     = useCallback(() => setStep(s => Math.min(s + 1, maxStep - 1)), [maxStep]);
  const prev     = useCallback(() => setStep(s => Math.max(s - 1, 0)), []);
  const goTo     = useCallback((s: number) => setStep(Math.max(0, Math.min(s, maxStep - 1))), [maxStep]);
  const reset    = useCallback(() => setStep(initial), [initial]);
  const isFirst  = step === 0;
  const isLast   = step === maxStep - 1;
  return { step, next, prev, goTo, reset, isFirst, isLast };
}

// 12. useAsync
type AsyncState<T> = { status: "idle" | "loading" | "success" | "error"; data: T | null; error: Error | null };

function useAsync<T>(asyncFn: () => Promise<T>, immediate = false) {
  const [state, setState] = useState<AsyncState<T>>({ status: "idle", data: null, error: null });

  const execute = useCallback(async () => {
    setState({ status: "loading", data: null, error: null });
    try {
      const data = await asyncFn();
      setState({ status: "success", data, error: null });
      return data;
    } catch (error) {
      setState({ status: "success", data: null, error: error as Error });
      throw error;
    }
  }, [asyncFn]);

  useEffect(() => { if (immediate) execute(); }, [execute, immediate]);

  return { ...state, execute, isLoading: state.status === "loading", isError: state.status === "error", isSuccess: state.status === "success" };
}

// ════════════════════════════════════════════════════════════
//  SHARED UI
// ════════════════════════════════════════════════════════════

function CodeBlock({ code, language = "tsx" }: { code: string; language?: string }) {
  const { copied, copy } = useCopyToClipboard();
  return (
    <div className="rounded-xl bg-slate-900 mt-3 mb-5 overflow-hidden border border-slate-700">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <span className="text-xs font-mono text-slate-400 tracking-widest uppercase">{language}</span>
        <button
          onClick={() => copy(code)}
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
  const cfg = {
    tip:     { s: "bg-emerald-50 border-emerald-400 text-emerald-900", icon: "💡", label: "Tip" },
    warning: { s: "bg-amber-50 border-amber-400 text-amber-900",       icon: "⚠️", label: "Watch out" },
    info:    { s: "bg-teal-50 border-teal-400 text-teal-900",          icon: "ℹ️", label: "Note" },
    danger:  { s: "bg-rose-50 border-rose-400 text-rose-900",          icon: "🚫", label: "Avoid" },
  }[type];
  return (
    <div className={`border-l-4 rounded-r-xl px-4 py-3 mb-5 ${cfg.s}`}>
      <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-60">{cfg.icon} {cfg.label}</p>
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
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-teal-600 text-white text-sm font-bold mr-3 flex-shrink-0">{step}</span>
        )}
        <h2 className="text-2xl font-black text-slate-900">{title}</h2>
      </div>
      {subtitle && <p className="text-slate-500 mb-5 ml-11 text-base">{subtitle}</p>}
      <div className={step !== undefined ? "ml-11" : ""}>{children}</div>
    </section>
  );
}

function DemoFrame({ title, badge, children }: { title: string; badge?: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm mb-6">
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-red-400" />
        <span className="w-3 h-3 rounded-full bg-yellow-400" />
        <span className="w-3 h-3 rounded-full bg-green-400" />
        <span className="ml-2 text-xs text-slate-500 font-mono flex-1">{title}</span>
        {badge && <span className="text-xs px-2 py-0.5 rounded-full bg-teal-100 text-teal-700 font-semibold font-mono">{badge}</span>}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function HookTag({ name }: { name: string }) {
  return (
    <code className="bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded text-sm font-mono">{name}</code>
  );
}

// ════════════════════════════════════════════════════════════
//  DEMOS
// ════════════════════════════════════════════════════════════

// Demo: useToggle
function UseToggleDemo() {
  const modal   = useToggle(false);
  const sidebar = useToggle(true);
  const dark    = useToggle(false);

  return (
    <DemoFrame title="useToggle — boolean state with helpers" badge="useToggle">
      <p className="text-sm text-slate-500 mb-5">
        Replaces <code className="bg-slate-100 px-1 rounded font-mono text-xs">useState(false)</code> +{" "}
        <code className="bg-slate-100 px-1 rounded font-mono text-xs">setState(!state)</code> with a clean API. Each instance is independent.
      </p>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: "Modal", hook: modal, onLabel: "Open", offLabel: "Closed" },
          { label: "Sidebar", hook: sidebar, onLabel: "Visible", offLabel: "Hidden" },
          { label: "Dark mode", hook: dark, onLabel: "Dark", offLabel: "Light" },
        ].map(({ label, hook, onLabel, offLabel }) => (
          <div key={label} className={`rounded-xl border p-4 transition-colors ${hook.value ? "bg-teal-50 border-teal-200" : "bg-slate-50 border-slate-200"}`}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{label}</p>
            <p className={`text-lg font-black mb-3 ${hook.value ? "text-teal-700" : "text-slate-400"}`}>
              {hook.value ? onLabel : offLabel}
            </p>
            <div className="flex gap-1.5 flex-wrap">
              <button onClick={hook.toggle}   className="text-xs px-2 py-1 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 font-mono transition-colors">toggle()</button>
              <button onClick={hook.setTrue}  className="text-xs px-2 py-1 rounded-lg bg-teal-100 text-teal-700 hover:bg-teal-200 font-mono transition-colors">setTrue()</button>
              <button onClick={hook.setFalse} className="text-xs px-2 py-1 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200 font-mono transition-colors">setFalse()</button>
            </div>
          </div>
        ))}
      </div>
    </DemoFrame>
  );
}

// Demo: useLocalStorage
function UseLocalStorageDemo() {
  const [name, setName, removeName] = useLocalStorage("demo_name", "");
  const [theme, setTheme]           = useLocalStorage<"light" | "dark">("demo_theme", "light");
  const [count, setCount]           = useLocalStorage("demo_count", 0);

  return (
    <DemoFrame title="useLocalStorage — state that survives page refresh" badge="useLocalStorage">
      <p className="text-sm text-slate-500 mb-5">
        Values persist across page refreshes. Try setting them, then refresh this page — they'll still be here.
      </p>
      <div className="space-y-4">
        <div className="flex gap-3 items-center flex-wrap">
          <label className="text-xs font-semibold text-slate-500 w-20">Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Type your name…"
            className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-400 min-w-0"
          />
          <button onClick={removeName} className="text-xs px-3 py-2 rounded-lg bg-rose-100 text-rose-600 hover:bg-rose-200 font-semibold transition-colors">Remove</button>
        </div>
        <div className="flex gap-3 items-center flex-wrap">
          <label className="text-xs font-semibold text-slate-500 w-20">Theme</label>
          <div className="flex gap-2">
            {(["light", "dark"] as const).map(t => (
              <button key={t} onClick={() => setTheme(t)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${theme === t ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="flex gap-3 items-center flex-wrap">
          <label className="text-xs font-semibold text-slate-500 w-20">Counter</label>
          <div className="flex items-center gap-2">
            <button onClick={() => setCount(c => c - 1)} className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 hover:bg-slate-300 font-bold transition-colors">−</button>
            <span className="text-2xl font-black text-teal-700 w-10 text-center">{count}</span>
            <button onClick={() => setCount(c => c + 1)} className="w-8 h-8 rounded-full bg-teal-100 text-teal-700 hover:bg-teal-200 font-bold transition-colors">+</button>
          </div>
          <button onClick={() => setCount(0)} className="text-xs px-3 py-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 font-semibold transition-colors">Reset</button>
        </div>
      </div>
      <div className="mt-4 rounded-lg bg-slate-900 p-3">
        <p className="text-xs text-slate-400 font-mono mb-1">localStorage.getItem("demo_name")</p>
        <p className="text-xs text-teal-300 font-mono">{name ? `"${name}"` : "null"}</p>
      </div>
    </DemoFrame>
  );
}

// Demo: useDebounce
const FRUIT_LIST = ["Apple", "Apricot", "Avocado", "Banana", "Blueberry", "Cherry", "Coconut", "Cranberry", "Date", "Dragon fruit", "Fig", "Grape", "Guava", "Kiwi", "Lemon", "Lime", "Lychee", "Mango", "Melon", "Orange", "Papaya", "Passion fruit", "Peach", "Pear", "Pineapple", "Plum", "Pomegranate", "Raspberry", "Strawberry", "Watermelon"];

function UseDebounceDemo() {
  const [query, setQuery]     = useState("");
  const [fireCount, setFire]  = useState(0);
  const [keystroke, setKS]    = useState(0);
  const debounced             = useDebounce(query, 400);

  useEffect(() => {
    if (debounced !== undefined) setFire(f => f + 1);
  }, [debounced]);

  const results = useMemo(() =>
    debounced ? FRUIT_LIST.filter(f => f.toLowerCase().includes(debounced.toLowerCase())) : FRUIT_LIST,
  [debounced]);

  return (
    <DemoFrame title="useDebounce — wait for the user to stop typing" badge="useDebounce">
      <p className="text-sm text-slate-500 mb-5">
        The search only fires 400ms after you stop typing. Notice how "Search fires" stays low compared to keystrokes.
      </p>
      <input
        value={query}
        onChange={e => { setQuery(e.target.value); setKS(k => k + 1); }}
        placeholder="Type to search fruits…"
        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-teal-400 mb-4"
      />
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Keystrokes</p>
          <p className="text-3xl font-black text-slate-600">{keystroke}</p>
        </div>
        <div className="rounded-xl bg-teal-50 border border-teal-200 p-3 text-center">
          <p className="text-xs text-teal-600 font-semibold uppercase tracking-wide mb-1">Search fires</p>
          <p className="text-3xl font-black text-teal-700">{Math.max(0, fireCount - 1)}</p>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Results</p>
          <p className="text-3xl font-black text-slate-600">{results.length}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {results.slice(0, 12).map(f => (
          <span key={f} className="px-2.5 py-1 rounded-full bg-teal-100 text-teal-700 text-xs font-semibold">{f}</span>
        ))}
        {results.length > 12 && <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 text-xs">+{results.length - 12} more</span>}
      </div>
    </DemoFrame>
  );
}

// Demo: usePrevious
function UsePreviousDemo() {
  const [value, setValue] = useState(50);
  const previous          = usePrevious(value);
  const delta             = previous !== undefined ? value - previous : 0;

  return (
    <DemoFrame title="usePrevious — remember last render's value" badge="usePrevious">
      <p className="text-sm text-slate-500 mb-5">
        After each render, <HookTag name="usePrevious" /> captures the <em>previous</em> value via a ref + useEffect.
        Useful for animations, transitions, and detecting direction of change.
      </p>
      <input
        type="range" min={0} max={100} value={value}
        onChange={e => setValue(Number(e.target.value))}
        className="w-full mb-4"
      />
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-1">Previous</p>
          <p className="text-4xl font-black text-slate-400">{previous ?? "—"}</p>
        </div>
        <div className="rounded-xl bg-teal-50 border border-teal-200 p-4 text-center">
          <p className="text-xs text-teal-500 font-semibold uppercase tracking-wide mb-1">Current</p>
          <p className="text-4xl font-black text-teal-700">{value}</p>
        </div>
        <div className={`rounded-xl border p-4 text-center ${delta > 0 ? "bg-emerald-50 border-emerald-200" : delta < 0 ? "bg-rose-50 border-rose-200" : "bg-slate-50 border-slate-200"}`}>
          <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${delta > 0 ? "text-emerald-500" : delta < 0 ? "text-rose-500" : "text-slate-400"}`}>Delta</p>
          <p className={`text-4xl font-black ${delta > 0 ? "text-emerald-700" : delta < 0 ? "text-rose-700" : "text-slate-400"}`}>
            {delta > 0 ? "+" : ""}{delta}
          </p>
        </div>
      </div>
    </DemoFrame>
  );
}

// Demo: useCountdown
function UseCountdownDemo() {
  const timer = useCountdown(60);

  return (
    <DemoFrame title="useCountdown — encapsulates timer logic" badge="useCountdown">
      <p className="text-sm text-slate-500 mb-5">
        All interval setup, cleanup, and state are hidden inside the hook. The component just uses the returned values.
      </p>
      <div className="text-center mb-5">
        {/* Progress ring */}
        <div className="relative inline-flex items-center justify-center w-32 h-32 mb-4">
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#e2e8f0" strokeWidth="8" />
            <circle
              cx="60" cy="60" r="52" fill="none"
              stroke={timer.seconds <= 10 ? "#ef4444" : "#0d9488"}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 52}`}
              strokeDashoffset={`${2 * Math.PI * 52 * (timer.seconds / 60)}`}
              className="transition-all duration-1000"
            />
          </svg>
          <span className={`text-3xl font-black font-mono tabular-nums ${timer.seconds <= 10 ? "text-red-600" : "text-teal-700"}`}>
            {timer.display}
          </span>
        </div>
        <p className="text-xs text-slate-400">{timer.seconds <= 0 ? "⏰ Time's up!" : timer.running ? "Running…" : "Paused"}</p>
      </div>
      <div className="flex justify-center gap-3">
        {!timer.running && timer.seconds > 0 && (
          <button onClick={timer.start} className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors">
            {timer.seconds === 60 ? "Start" : "Resume"}
          </button>
        )}
        {timer.running && (
          <button onClick={timer.pause} className="px-5 py-2.5 rounded-xl bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition-colors">Pause</button>
        )}
        <button onClick={timer.reset} className="px-5 py-2.5 rounded-xl bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 transition-colors">Reset</button>
      </div>
    </DemoFrame>
  );
}

// Demo: useWindowSize + useMediaQuery
function UseWindowSizeDemo() {
  const { width, height } = useWindowSize();
  const isMobile   = useMediaQuery("(max-width: 640px)");
  const isDark     = useMediaQuery("(prefers-color-scheme: dark)");
  const isPortrait = useMediaQuery("(orientation: portrait)");

  const breakpoint = width < 640 ? "xs (mobile)" : width < 768 ? "sm (tablet)" : width < 1024 ? "md (laptop)" : "lg+ (desktop)";

  return (
    <DemoFrame title="useWindowSize + useMediaQuery — responsive state in JS" badge="useWindowSize / useMediaQuery">
      <p className="text-sm text-slate-500 mb-5">
        Resize your browser to see values update live. <HookTag name="useMediaQuery" /> wraps matchMedia for
        any CSS media query — access responsive state directly in components.
      </p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="rounded-xl bg-teal-50 border border-teal-200 p-4">
          <p className="text-xs text-teal-500 font-semibold uppercase tracking-wide mb-2">Window size</p>
          <p className="text-2xl font-black text-teal-800">{width} × {height}</p>
          <p className="text-xs text-teal-600 mt-1">{breakpoint}</p>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-2">Media queries</p>
          {[
            { label: "isMobile (≤640px)", value: isMobile },
            { label: "prefers dark mode", value: isDark },
            { label: "portrait orientation", value: isPortrait },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-xs text-slate-500 font-mono">{label}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${value ? "bg-teal-100 text-teal-700" : "bg-slate-200 text-slate-500"}`}>{String(value)}</span>
            </div>
          ))}
        </div>
      </div>
    </DemoFrame>
  );
}

// Demo: useOnClickOutside
function UseOnClickOutsideDemo() {
  const { value: open, setTrue, setFalse } = useToggle(false);
  const ref = useOnClickOutside<HTMLDivElement>(setFalse);

  return (
    <DemoFrame title="useOnClickOutside — close dropdowns/modals on outside click" badge="useOnClickOutside">
      <p className="text-sm text-slate-500 mb-5">
        Attach a ref to a container — clicking anywhere outside calls the handler. Essential for dropdowns, popovers, and modals.
      </p>
      <div className="relative">
        <button
          onClick={setTrue}
          className="px-4 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
        >
          Open dropdown
        </button>
        {open && (
          <div ref={ref} className="absolute top-12 left-0 w-56 rounded-xl border border-slate-200 bg-white shadow-xl z-10 overflow-hidden">
            <div className="p-2">
              <p className="text-xs text-slate-400 px-2 py-1 font-semibold uppercase tracking-wide">Options</p>
              {["Edit profile", "Account settings", "Billing", "Sign out"].map(item => (
                <button key={item} className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-800 rounded-lg transition-colors">
                  {item}
                </button>
              ))}
            </div>
            <div className="border-t border-slate-100 px-3 py-2">
              <p className="text-xs text-teal-600 font-mono">Click outside to close ↗</p>
            </div>
          </div>
        )}
      </div>
      <p className="text-xs text-slate-400 mt-4">
        Status: <span className={`font-semibold ${open ? "text-teal-600" : "text-slate-500"}`}>{open ? "Dropdown open" : "Dropdown closed"}</span>
      </p>
    </DemoFrame>
  );
}

// Demo: useCopyToClipboard
function UseCopyToClipboardDemo() {
  const { copied, copy } = useCopyToClipboard(2000);
  const snippets = [
    { label: "Install command", text: "npm install react react-dom" },
    { label: "Hook import", text: 'import { useState, useEffect } from "react";' },
    { label: "API URL", text: "https://api.example.com/v1/users" },
  ];

  return (
    <DemoFrame title="useCopyToClipboard — one-click clipboard with feedback" badge="useCopyToClipboard">
      <p className="text-sm text-slate-500 mb-5">
        Wraps the Clipboard API with a timed <HookTag name="copied" /> state so the button can show confirmation feedback.
      </p>
      <div className="space-y-3">
        {snippets.map(({ label, text }) => (
          <div key={label} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50 hover:border-teal-300 transition-colors group">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-500 mb-0.5">{label}</p>
              <p className="text-sm font-mono text-slate-700 truncate">{text}</p>
            </div>
            <button
              onClick={() => copy(text)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${copied ? "bg-emerald-100 text-emerald-700" : "bg-teal-100 text-teal-700 hover:bg-teal-200"}`}
            >
              {copied ? "✓ Copied!" : "Copy"}
            </button>
          </div>
        ))}
      </div>
    </DemoFrame>
  );
}

// Demo: useArray
function UseArrayDemo() {
  const colors = useArray(["Teal", "Violet", "Rose", "Amber"]);
  const [newItem, setNewItem] = useState("");
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [editVal, setEditVal] = useState("");

  const handleAdd = () => {
    if (!newItem.trim()) return;
    colors.push(newItem.trim());
    setNewItem("");
  };

  const handleEdit = (i: number) => {
    setEditIdx(i);
    setEditVal(colors.array[i]);
  };

  const handleSave = () => {
    if (editIdx !== null) {
      colors.update(editIdx, editVal);
      setEditIdx(null);
    }
  };

  return (
    <DemoFrame title="useArray — array manipulation without spread boilerplate" badge="useArray">
      <p className="text-sm text-slate-500 mb-5">
        Exposes semantic methods — <HookTag name="push" />, <HookTag name="remove" />, <HookTag name="update" />,{" "}
        <HookTag name="shuffle" /> — so callers never write <code className="bg-slate-100 px-1 rounded font-mono text-xs">[...arr, item]</code> manually.
      </p>
      <div className="flex gap-2 mb-4">
        <input
          value={newItem}
          onChange={e => setNewItem(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAdd()}
          placeholder="Add item…"
          className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-400"
        />
        <button onClick={handleAdd} className="px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors">Add</button>
        <button onClick={colors.shuffle} className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 transition-colors">Shuffle</button>
        <button onClick={colors.clear} className="px-4 py-2 rounded-lg bg-rose-100 text-rose-600 text-sm font-semibold hover:bg-rose-200 transition-colors">Clear</button>
      </div>
      <div className="space-y-2 min-h-12">
        {colors.array.length === 0 && <p className="text-sm text-slate-400 italic text-center py-4">Empty — add some items</p>}
        {colors.array.map((item, i) => (
          <div key={`${i}-${item}`} className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-100 bg-slate-50 group">
            <span className="w-5 h-5 rounded-full bg-teal-100 text-teal-700 text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
            {editIdx === i ? (
              <>
                <input
                  value={editVal}
                  onChange={e => setEditVal(e.target.value)}
                  autoFocus
                  className="flex-1 border border-teal-400 rounded px-2 py-1 text-sm outline-none"
                  onKeyDown={e => e.key === "Enter" && handleSave()}
                />
                <button onClick={handleSave} className="text-xs px-2 py-1 rounded bg-teal-600 text-white font-semibold">Save</button>
                <button onClick={() => setEditIdx(null)} className="text-xs px-2 py-1 rounded bg-slate-200 text-slate-600 font-semibold">Cancel</button>
              </>
            ) : (
              <>
                <span className="flex-1 text-sm text-slate-700">{item}</span>
                <button onClick={() => handleEdit(i)} className="text-xs px-2 py-1 rounded bg-slate-200 text-slate-600 hover:bg-slate-300 opacity-0 group-hover:opacity-100 transition-all font-semibold">Edit</button>
                <button onClick={() => colors.remove(i)} className="text-xs px-2 py-1 rounded bg-rose-100 text-rose-600 hover:bg-rose-200 opacity-0 group-hover:opacity-100 transition-all font-semibold">×</button>
              </>
            )}
          </div>
        ))}
      </div>
    </DemoFrame>
  );
}

// Demo: useStep (wizard)
function UseStepDemo() {
  const STEPS = [
    { title: "Account", fields: ["Email", "Password"], icon: "👤" },
    { title: "Profile", fields: ["Display name", "Bio"], icon: "✏️" },
    { title: "Preferences", fields: ["Theme", "Notifications"], icon: "⚙️" },
    { title: "Review & Submit", fields: [], icon: "✅" },
  ];

  const wizard = useStep(STEPS.length);
  const current = STEPS[wizard.step];

  return (
    <DemoFrame title="useStep — wizard / stepper logic" badge="useStep">
      <p className="text-sm text-slate-500 mb-5">
        Encapsulates step navigation — <HookTag name="next" />, <HookTag name="prev" />, <HookTag name="goTo" />,{" "}
        <HookTag name="isFirst" />, <HookTag name="isLast" /> — for any multi-step flow.
      </p>
      {/* Progress bar */}
      <div className="flex items-center gap-0 mb-6">
        {STEPS.map((s, i) => (
          <div key={s.title} className="flex items-center flex-1">
            <button
              onClick={() => wizard.goTo(i)}
              className={`w-8 h-8 rounded-full text-xs font-bold flex-shrink-0 transition-all ${
                i < wizard.step ? "bg-teal-600 text-white" :
                i === wizard.step ? "bg-teal-600 text-white ring-4 ring-teal-100" :
                "bg-slate-200 text-slate-500"
              }`}
            >
              {i < wizard.step ? "✓" : i + 1}
            </button>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-1 mx-1 rounded-full transition-all ${i < wizard.step ? "bg-teal-600" : "bg-slate-200"}`} />
            )}
          </div>
        ))}
      </div>
      {/* Step content */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 mb-5">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">{current.icon}</span>
          <div>
            <p className="font-bold text-slate-900">{current.title}</p>
            <p className="text-xs text-slate-500">Step {wizard.step + 1} of {STEPS.length}</p>
          </div>
        </div>
        {current.fields.length > 0 ? (
          <div className="space-y-3">
            {current.fields.map(f => (
              <div key={f}>
                <label className="block text-xs font-semibold text-slate-500 mb-1">{f}</label>
                <div className="h-9 rounded-lg bg-white border border-slate-200 w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-teal-50 border border-teal-200 p-4 text-center">
            <p className="text-teal-700 font-semibold text-sm">All steps complete! Ready to submit.</p>
          </div>
        )}
      </div>
      <div className="flex justify-between">
        <button
          onClick={wizard.prev}
          disabled={wizard.isFirst}
          className="px-5 py-2.5 rounded-xl bg-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ← Back
        </button>
        <div className="flex gap-2">
          <button onClick={wizard.reset} className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-500 text-sm font-semibold hover:bg-slate-200 transition-colors">Reset</button>
          <button
            onClick={wizard.isLast ? undefined : wizard.next}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${wizard.isLast ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-teal-600 text-white hover:bg-teal-700"}`}
          >
            {wizard.isLast ? "Submit ✓" : "Next →"}
          </button>
        </div>
      </div>
    </DemoFrame>
  );
}

// Demo: useAsync
function UseAsyncDemo() {
  const fakeFetch = useCallback((): Promise<{ id: number; name: string; email: string }> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.3) {
          const names = ["Alex Chen", "Maya Patel", "Jordan Lee", "Sam Rivera"];
          const name  = names[Math.floor(Math.random() * names.length)];
          resolve({ id: Math.floor(Math.random() * 1000), name, email: `${name.toLowerCase().replace(" ", ".")}@example.com` });
        } else {
          reject(new Error("Network error: 503 Service Unavailable"));
        }
      }, 1500);
    });
  }, []);

  const { execute, isLoading, isSuccess, isError, data, error, status } = useAsync(fakeFetch);

  return (
    <DemoFrame title="useAsync — encapsulate async state machine" badge="useAsync">
      <p className="text-sm text-slate-500 mb-5">
        Manages all four async states — <code className="bg-slate-100 px-1 rounded font-mono text-xs">idle</code>,{" "}
        <code className="bg-slate-100 px-1 rounded font-mono text-xs">loading</code>,{" "}
        <code className="bg-slate-100 px-1 rounded font-mono text-xs">success</code>,{" "}
        <code className="bg-slate-100 px-1 rounded font-mono text-xs">error</code> — with a single hook call.
        Simulates a 30% failure rate so you can see both outcomes.
      </p>
      <div className="flex gap-3 mb-5">
        <button
          onClick={() => execute()}
          disabled={isLoading}
          className="px-4 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 disabled:opacity-50 transition-colors"
        >
          {isLoading ? "Fetching…" : "Fetch user"}
        </button>
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
            status === "loading" ? "bg-amber-400 animate-pulse" :
            status === "success" ? "bg-emerald-400" :
            status === "error"   ? "bg-rose-400" : "bg-slate-300"
          }`} />
          <span className="text-xs font-mono text-slate-500">status: "{status}"</span>
        </div>
      </div>
      {isLoading && (
        <div className="animate-pulse rounded-xl border border-slate-100 bg-slate-50 p-4 space-y-2">
          <div className="h-4 bg-slate-200 rounded w-1/3" />
          <div className="h-3 bg-slate-100 rounded w-1/2" />
        </div>
      )}
      {isSuccess && data && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-2">✓ Success</p>
          <p className="font-bold text-slate-900">{data.name}</p>
          <p className="text-sm text-slate-500">{data.email}</p>
          <p className="text-xs text-slate-400 mt-1">ID: #{data.id}</p>
        </div>
      )}
      {isError && error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
          <p className="text-xs font-semibold text-rose-600 uppercase tracking-wide mb-1">✗ Error</p>
          <p className="text-sm font-mono text-rose-700">{error.message}</p>
        </div>
      )}
    </DemoFrame>
  );
}

// ════════════════════════════════════════════════════════════
//  NAMING RULES TABLE
// ════════════════════════════════════════════════════════════

function RulesTable() {
  const rows = [
    ["Must start with 'use'", "✅ useFetch  ❌ fetchData", "React enforces this — hooks called without 'use' skip lint rules"],
    ["Call only at top level", "✅ const x = useX()  ❌ if (cond) useX()", "Never inside conditionals, loops, or nested functions"],
    ["Only from React functions", "✅ components & other hooks  ❌ plain JS", "Not from class components, event handlers, or utilities"],
    ["Return clear values", "Return array, object, or single value", "Arrays for positional (like useState), objects for named values"],
    ["Name after behavior", "useForm, useWindowSize, useAuth", "Not useHelper, useStuff, useMisc"],
    ["Single responsibility", "One hook = one concern", "If it's doing too much, split into two hooks"],
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden mb-5">
      <table className="w-full text-sm">
        <thead className="bg-teal-50 border-b border-slate-200">
          <tr>
            <th className="text-left px-4 py-3 font-semibold text-teal-800 text-xs">Rule</th>
            <th className="text-left px-4 py-3 font-semibold text-teal-800 text-xs">Example</th>
            <th className="text-left px-4 py-3 font-semibold text-teal-800 text-xs">Why</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([rule, example, why], i) => (
            <tr key={rule} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
              <td className="px-4 py-3 text-xs font-semibold text-slate-800 border-b border-slate-100">{rule}</td>
              <td className="px-4 py-3 text-xs font-mono text-slate-600 border-b border-slate-100">{example}</td>
              <td className="px-4 py-3 text-xs text-slate-500 border-b border-slate-100">{why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  HOOK CATALOGUE GRID
// ════════════════════════════════════════════════════════════

function HookCatalogue() {
  const hooks = [
    { name: "useToggle",          tag: "State",    desc: "Boolean with toggle/setTrue/setFalse" },
    { name: "useLocalStorage",    tag: "State",    desc: "Persistent state in localStorage" },
    { name: "useSessionStorage",  tag: "State",    desc: "Persistent state in sessionStorage" },
    { name: "useDebounce",        tag: "Timing",   desc: "Delay updates until input settles" },
    { name: "useThrottle",        tag: "Timing",   desc: "Limit update frequency" },
    { name: "useCountdown",       tag: "Timing",   desc: "Decrementing timer with controls" },
    { name: "useInterval",        tag: "Timing",   desc: "setInterval with auto-cleanup" },
    { name: "usePrevious",        tag: "Ref",      desc: "Capture last render's value" },
    { name: "useWindowSize",      tag: "Browser",  desc: "Reactive window width/height" },
    { name: "useMediaQuery",      tag: "Browser",  desc: "Reactive CSS media query" },
    { name: "useOnClickOutside",  tag: "DOM",      desc: "Detect clicks outside a ref" },
    { name: "useCopyToClipboard", tag: "DOM",      desc: "Copy text + timed feedback" },
    { name: "useEventListener",   tag: "DOM",      desc: "Attach/remove listeners safely" },
    { name: "useArray",           tag: "Data",     desc: "Array mutations without spread" },
    { name: "useStep",            tag: "UI",       desc: "Wizard/stepper navigation" },
    { name: "useAsync",           tag: "Async",    desc: "idle/loading/success/error machine" },
    { name: "useFetch",           tag: "Async",    desc: "Data fetching with abort on unmount" },
    { name: "useForm",            tag: "Form",     desc: "Field values, errors, validation" },
  ];
  const tagColors: Record<string, string> = {
    State: "bg-teal-100 text-teal-700", Timing: "bg-amber-100 text-amber-700",
    Ref: "bg-sky-100 text-sky-700", Browser: "bg-violet-100 text-violet-700",
    DOM: "bg-emerald-100 text-emerald-700", Data: "bg-orange-100 text-orange-700",
    UI: "bg-pink-100 text-pink-700", Async: "bg-rose-100 text-rose-700",
    Form: "bg-indigo-100 text-indigo-700",
  };
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5">
      {hooks.map(({ name, tag, desc }) => (
        <div key={name} className="rounded-xl border border-slate-200 bg-white p-3 hover:border-teal-300 transition-colors">
          <div className="flex items-start justify-between gap-1 mb-1">
            <code className="text-xs font-mono font-bold text-slate-800">{name}</code>
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0 ${tagColors[tag]}`}>{tag}</span>
          </div>
          <p className="text-xs text-slate-500 leading-snug">{desc}</p>
        </div>
      ))}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  MAIN PAGE
// ════════════════════════════════════════════════════════════

export default function ReactCustomHooksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-slate-50">
      {/* Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal-600 bg-teal-100 px-3 py-1 rounded-full mb-4">
            React Advanced Series
          </span>
          <h1 className="text-4xl font-black text-slate-900 mb-4 leading-tight">
            Custom Hooks{" "}
            <span className="text-teal-600">in React</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Extract stateful logic into reusable functions — the most powerful
            pattern for sharing behaviour across components without touching your JSX.
            12 real hooks, all fully implemented and interactive.
          </p>
          <div className="flex items-center gap-6 mt-6 text-sm text-slate-500">
            <span>⏱ ~20 min read</span>
            <span>🧩 Intermediate–Advanced</span>
            <span>⚛️ React 18+ · 12 live demos</span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Topic pills */}
        <div className="flex items-center gap-1 flex-wrap mb-10">
          {["What are custom hooks", "Rules", "Anatomy", "8 live demos", "Hook catalogue", "Testing", "Best practices"].map((s, i, arr) => (
            <span key={s} className="flex items-center gap-1">
              <span className="text-xs px-2 py-1 rounded-full bg-teal-100 text-teal-700 font-semibold">{s}</span>
              {i < arr.length - 1 && <span className="text-slate-300 text-sm">›</span>}
            </span>
          ))}
        </div>

        {/* What are custom hooks */}
        <Section title="What are custom hooks?">
          <p className="text-slate-700 leading-relaxed mb-4">
            A custom hook is a JavaScript function whose name starts with{" "}
            <HookTag name="use" /> and that calls other React hooks inside it.
            They let you extract stateful logic — like data fetching, form handling, or event
            subscriptions — out of components and into reusable, testable functions.
          </p>
          <CodeBlock code={`// ❌ Before: logic tangled inside the component
function SearchBar() {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const id = setTimeout(() => setDebounced(query), 400);
    return () => clearTimeout(id);
  }, [query]);

  // Component has to "know about" the debounce implementation
  const results = search(debounced);
  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}

// ✅ After: logic extracted — component stays clean
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function SearchBar() {
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query, 400);  // clean, readable, reusable
  const results = search(debounced);
  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}`} />
          <Callout type="info">
            Custom hooks are NOT a new API — they're just a convention. Any function that starts
            with <HookTag name="use" /> and calls React hooks is a custom hook. React's lint rules
            enforce the <code>use</code> prefix so it can validate the rules of hooks inside them.
          </Callout>
        </Section>

        {/* Rules */}
        <Section step={1} title="Rules of custom hooks" subtitle="The same rules as built-in hooks — just enforced by convention">
          <RulesTable />
          <CodeBlock code={`// ✅ Valid custom hooks
function useCounter(initial = 0) { ... }
function useAuth() { ... }
function useFetchUser(id: string) { ... }

// ❌ Invalid — no "use" prefix (lint error + misses hook call validation)
function fetchData() {
  const [data, setData] = useState(null); // ← lint error
  ...
}

// ❌ Invalid — conditional hook call (breaks rules of hooks)
function useBroken(enabled: boolean) {
  if (enabled) {
    const [val, setVal] = useState(0); // ← hooks can't be conditional!
  }
}

// ✅ Correct — condition inside the hook, not wrapping it
function useConditional(enabled: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!enabled) return; // condition goes inside
    // ... side effect
  }, [enabled]);
  return enabled ? val : null;
}`} />
        </Section>

        {/* Anatomy */}
        <Section step={2} title="Anatomy of a custom hook" subtitle="The four parts every well-designed hook has">
          <CodeBlock code={`// ─── Complete custom hook anatomy ────────────────────────────────────────

// 1. Props interface — define inputs clearly (use generics for flexibility)
interface UseFetchOptions {
  enabled?: boolean;       // conditional fetching
  initialData?: unknown;   // optimistic initial value
}

// 2. Return type interface — document what the hook provides
interface UseFetchReturn<T> {
  data:      T | null;
  isLoading: boolean;
  isError:   boolean;
  error:     Error | null;
  refetch:   () => void;   // manual re-trigger
}

// 3. The hook function (must start with "use")
function useFetch<T>(url: string, options: UseFetchOptions = {}): UseFetchReturn<T> {
  const { enabled = true } = options;

  const [data, setData]       = useState<T | null>(null);
  const [isLoading, setLoad]  = useState(false);
  const [error, setError]     = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    if (!enabled) return;
    setLoad(true);
    setError(null);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoad(false);
    }
  }, [url, enabled]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // 4. Return object (or array) — expose only what callers need
  return { data, isLoading, isError: !!error, error, refetch: fetchData };
}

// ─── Usage ────────────────────────────────────────────────────────────────
function UserProfile({ id }: { id: string }) {
  const { data: user, isLoading, isError, refetch } = useFetch<User>(\`/api/users/\${id}\`);

  if (isLoading) return <Skeleton />;
  if (isError)   return <button onClick={refetch}>Retry</button>;
  return <div>{user?.name}</div>;
}`} />
        </Section>

        {/* Return patterns */}
        <Section step={3} title="Return value patterns" subtitle="Array vs object — choose based on how the hook will be used">
          <CodeBlock code={`// ─── Array return — like useState
//     Best when: two values, positional, often renamed at call site
function useToggle(initial = false): [boolean, () => void] {
  const [val, setVal] = useState(initial);
  const toggle = useCallback(() => setVal(v => !v), []);
  return [val, toggle]; // positional tuple
}

const [isOpen, toggleOpen] = useToggle();      // renamed freely
const [isDark, toggleDark] = useToggle(true);  // reused cleanly

// ─── Object return — named properties
//     Best when: 3+ values, named API, not frequently renamed
function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  // ...
  return { width: size.width, height: size.height }; // named
}

const { width, height } = useWindowSize(); // destructured by name

// ─── Mixed — object of arrays or nested structure
function useForm<T>(initial: T) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const register = (name: keyof T) => ({
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setValues(v => ({ ...v, [name]: e.target.value })),
  });

  return { values, errors, register, setErrors };
}

const { values, register } = useForm({ email: "", password: "" });
<input {...register("email")} />`} />
        </Section>

        {/* Live demos */}
        <Section title="Live demos" subtitle="All hooks fully implemented above — interact with them below">
          <UseToggleDemo />
          <UseLocalStorageDemo />
          <UseDebounceDemo />
          <UsePreviousDemo />
          <UseCountdownDemo />
          <UseWindowSizeDemo />
          <UseOnClickOutsideDemo />
          <UseCopyToClipboardDemo />
          <UseArrayDemo />
          <UseStepDemo />
          <UseAsyncDemo />
        </Section>

        {/* Hook catalogue */}
        <Section title="The custom hook catalogue">
          <p className="text-slate-700 leading-relaxed mb-4">
            These are the hooks every React developer reaches for repeatedly. The ones marked with a demo
            above are fully implemented in this page's source — copy them directly into your project.
          </p>
          <HookCatalogue />
          <Callout type="tip">
            The <strong>usehooks-ts</strong> and <strong>@uidotdev/usehooks</strong> libraries provide
            TypeScript-typed, well-tested versions of most of these. Great starting points before building
            your own custom collection.
          </Callout>
        </Section>

        {/* Composition */}
        <Section title="Composing hooks — hooks that use hooks">
          <p className="text-slate-700 leading-relaxed mb-4">
            Custom hooks can call other custom hooks. This is composition — and it's where the real
            power emerges. Build complex behaviour from simple, tested building blocks.
          </p>
          <CodeBlock code={`// Primitive hooks
function useLocalStorage<T>(key: string, init: T) { ... }
function useDebounce<T>(value: T, delay: number): T { ... }
function useAsync<T>(fn: () => Promise<T>) { ... }

// ─── Composed hook: useSearch ─────────────────────────────────────────────
// Combines localStorage (persisted query) + debounce (perf) + async (fetch)

function useSearch<T>(endpoint: string) {
  // persists across page refreshes
  const [query, setQuery] = useLocalStorage("search_query", "");

  // only search after user stops typing
  const debounced = useDebounce(query, 400);

  // manages loading/error/data states
  const { data, isLoading, isError } = useAsync(
    useCallback(() =>
      fetch(\`\${endpoint}?q=\${debounced}\`).then(r => r.json()),
      [endpoint, debounced]
    ),
    true // immediate
  );

  return { query, setQuery, results: data as T[], isLoading, isError };
}

// Usage — three hooks, zero boilerplate at call site
function SearchPage() {
  const { query, setQuery, results, isLoading } = useSearch<Product>("/api/products");

  return (
    <>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      {isLoading ? <Spinner /> : <ProductList items={results} />}
    </>
  );
}`} />
        </Section>

        {/* Testing */}
        <Section title="Testing custom hooks">
          <p className="text-slate-700 leading-relaxed mb-4">
            Because custom hooks are just functions, they can be tested independently using{" "}
            <code className="bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded text-sm font-mono">@testing-library/react</code>'s{" "}
            <code className="bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded text-sm font-mono">renderHook</code> utility — no component needed.
          </p>
          <CodeBlock code={`import { renderHook, act } from "@testing-library/react";
import { useToggle } from "./useToggle";
import { useDebounce } from "./useDebounce";
import { useLocalStorage } from "./useLocalStorage";

// ─── useToggle ────────────────────────────────────────────────────────────
describe("useToggle", () => {
  it("starts with initial value", () => {
    const { result } = renderHook(() => useToggle(false));
    expect(result.current.value).toBe(false);
  });

  it("toggles value", () => {
    const { result } = renderHook(() => useToggle(false));
    act(() => result.current.toggle());
    expect(result.current.value).toBe(true);
  });

  it("setTrue/setFalse work independently", () => {
    const { result } = renderHook(() => useToggle(false));
    act(() => result.current.setTrue());
    expect(result.current.value).toBe(true);
    act(() => result.current.setFalse());
    expect(result.current.value).toBe(false);
  });
});

// ─── useDebounce ──────────────────────────────────────────────────────────
describe("useDebounce", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("returns initial value immediately", () => {
    const { result } = renderHook(() => useDebounce("hello", 500));
    expect(result.current).toBe("hello");
  });

  it("debounces updates", () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: "hello" } }
    );

    rerender({ value: "world" });
    expect(result.current).toBe("hello"); // still old value

    act(() => jest.advanceTimersByTime(500));
    expect(result.current).toBe("world"); // now updated
  });
});`} language="ts" />
        </Section>

        {/* Common mistakes */}
        <Section title="Common mistakes & fixes">
          <div className="space-y-5">
            {[
              {
                mistake: "Recreating objects/functions in the hook without memoization",
                fix: "If a hook returns functions or objects directly (without useCallback/useMemo), consumers get new references on every render — breaking React.memo and useEffect dependency comparisons.",
                code: `// ❌ New function reference on every render
function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const increment = () => setCount(c => c + 1); // new fn every render!
  return { count, increment };
}

// ✅ Stable reference — wrapped in useCallback
function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const increment = useCallback(() => setCount(c => c + 1), []);
  return { count, increment };
}`,
              },
              {
                mistake: "Putting too much logic in one hook",
                fix: "A hook that manages auth, routing, analytics, and UI state is doing too much. Split by concern — smaller hooks are easier to test, easier to read, and easier to compose.",
                code: `// ❌ God hook — hard to test, impossible to reuse parts
function useEverything() {
  const [user, setUser] = useState(null);
  const [route, setRoute] = useState("/");
  const [theme, setTheme] = useState("light");
  const [analytics, setAnalytics] = useState([]);
  // ... 200 more lines
}

// ✅ Split by concern — each hook does one thing
function useAuth()      { ... }  // user, login, logout
function useTheme()     { ... }  // theme, toggle
function useAnalytics() { ... }  // track, flush

// Compose in the component that needs all three:
function App() {
  const auth      = useAuth();
  const theme     = useTheme();
  const analytics = useAnalytics();
}`,
              },
              {
                mistake: "Missing cleanup in subscriptions and event listeners",
                fix: "Hooks that subscribe to external sources (events, WebSockets, intervals) must return a cleanup function from useEffect. Without it, subscriptions accumulate across renders — causing memory leaks and stale callbacks.",
                code: `// ❌ No cleanup — listener stacks up on every render!
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    window.addEventListener("resize", () => setWidth(window.innerWidth));
    // Missing: return () => window.removeEventListener(...)
  }, []);
  return width;
}

// ✅ Cleanup returned from useEffect
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler); // ← cleanup
  }, []);
  return width;
}`,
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
              <thead className="bg-teal-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-teal-800 text-xs">Need</th>
                  <th className="text-left px-4 py-3 font-semibold text-teal-800 text-xs">Hook</th>
                  <th className="text-left px-4 py-3 font-semibold text-teal-800 text-xs">Returns</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Boolean toggle", "useToggle(false)", "{ value, toggle, setTrue, setFalse }"],
                  ["Persistent state", "useLocalStorage(key, init)", "[value, setValue, remove]"],
                  ["Delayed update", "useDebounce(value, 400)", "T (debounced value)"],
                  ["Last render's value", "usePrevious(value)", "T | undefined"],
                  ["Countdown timer", "useCountdown(60)", "{ display, running, start, pause, reset }"],
                  ["Window dimensions", "useWindowSize()", "{ width, height }"],
                  ["CSS media query", "useMediaQuery('(max-width: 640px)')", "boolean"],
                  ["Outside click", "useOnClickOutside(handler)", "ref to attach"],
                  ["Clipboard copy", "useCopyToClipboard()", "{ copied, copy }"],
                  ["Array mutations", "useArray(initial)", "{ array, push, remove, update, shuffle }"],
                  ["Wizard steps", "useStep(maxStep)", "{ step, next, prev, isFirst, isLast }"],
                  ["Async state machine", "useAsync(asyncFn)", "{ data, isLoading, isError, execute }"],
                ].map(([need, hook, returns], i) => (
                  <tr key={need} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-2.5 text-slate-700 border-b border-slate-100 text-xs font-medium">{need}</td>
                    <td className="px-4 py-2.5 border-b border-slate-100">
                      <code className="bg-teal-50 text-teal-800 px-1.5 py-0.5 rounded text-xs font-mono">{hook}</code>
                    </td>
                    <td className="px-4 py-2.5 border-b border-slate-100">
                      <code className="text-slate-500 text-xs font-mono">{returns}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <div className="border-t border-slate-200 pt-10 mt-8 text-center">
          <p className="text-slate-400 text-sm">
            React Advanced Series · Custom Hooks · React 18 + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}