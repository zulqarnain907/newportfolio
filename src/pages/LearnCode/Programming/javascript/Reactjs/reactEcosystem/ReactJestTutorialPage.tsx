import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Copy,
  Check,
  Play,
  AlertCircle,
  Info,
  BookOpen,
  FlaskConical,
  Shield,
  Bug,
  Zap,
  CheckCircle,
  XCircle,
  RotateCcw,
  Terminal,
  Eye,
  MousePointer,
  Code2,
  Layers,
  Clock,
  Target,
} from "lucide-react";
import { useEffect, useRef } from "react";

// ══════════════════════════════════════════════════════════════════════════════
// SHARED UTILITIES
// ══════════════════════════════════════════════════════════════════════════════

function hl(src: string): string {
  return src
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/(\/\/.*)/g, '<span class="text-green-400">$1</span>')
    .replace(/\/\*[\s\S]*?\*\//g, '<span class="text-green-400">$&</span>')
    .replace(/(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g, '<span class="text-amber-300">$&</span>')
    .replace(
      /\b(import|export|default|from|return|const|let|var|function|async|await|if|else|for|while|of|in|true|false|null|undefined|new|class|extends|throw|try|catch|describe|it|test|expect|beforeEach|afterEach|beforeAll|afterAll|jest|vi|mock|fn|spyOn|toEqual|toBe|toContain|toHaveBeenCalled|toHaveBeenCalledWith|toBeInTheDocument|toBeVisible|toHaveTextContent|toHaveValue|toHaveClass|toBeDisabled|toBeEnabled|getByText|getByRole|getByLabelText|getByPlaceholderText|queryByText|findByText|fireEvent|userEvent|render|screen|act|waitFor|within|renderHook|cleanup)\b/g,
      '<span class="text-lime-300 font-semibold">$1</span>'
    )
    .replace(/(&lt;\/?[A-Za-z][A-Za-z0-9.]*)/g, '<span class="text-sky-300">$1</span>');
}

// ─── Code Block ────────────────────────────────────────────────────────────
function CodeBlock({ code, language = "jsx", filename }: { code: string; language?: string; filename?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl my-5">
      <div className="bg-slate-800 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-400" />
          <span className="w-3 h-3 rounded-full bg-green-400" />
          {filename
            ? <span className="ml-3 text-slate-400 text-xs font-mono flex items-center gap-1.5"><span className="text-lime-400">🧪</span> {filename}</span>
            : <span className="ml-3 text-slate-400 text-xs font-mono uppercase tracking-widest">{language}</span>}
        </div>
        <button onClick={copy} className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all duration-200 cursor-pointer ${copied ? "bg-green-500/20 border-green-500/40 text-green-400" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"}`}>
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="bg-slate-950 px-6 py-5 overflow-x-auto">
        <pre className="m-0 font-mono text-sm leading-7"><code className="text-slate-300" dangerouslySetInnerHTML={{ __html: hl(code) }} /></pre>
      </div>
      <div className="bg-slate-900 border-t border-slate-700 px-4 py-2.5 flex justify-end">
        <button className="flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-lime-600 to-green-500 px-4 py-2 rounded-lg shadow-lg shadow-lime-900/40 hover:opacity-90 transition-opacity cursor-pointer">
          <Play size={12} fill="white" /> Try it Yourself »
        </button>
      </div>
    </div>
  );
}

// ─── Tip Box ───────────────────────────────────────────────────────────────
function TipBox({ children, type = "info" }: { children: React.ReactNode; type?: "info" | "warning" | "success" | "error" }) {
  const map = {
    info:    { cls: "bg-sky-950/50 border-sky-500/30",     icon: <Info size={15} className="text-sky-400 shrink-0 mt-0.5" />,     label: "💡 Good to Know" },
    warning: { cls: "bg-amber-950/50 border-amber-500/30", icon: <AlertCircle size={15} className="text-amber-400 shrink-0 mt-0.5" />, label: "⚠️ Watch Out" },
    success: { cls: "bg-lime-950/50 border-lime-500/30",   icon: <Check size={15} className="text-lime-400 shrink-0 mt-0.5" />,   label: "✅ Best Practice" },
    error:   { cls: "bg-rose-950/50 border-rose-500/30",   icon: <XCircle size={15} className="text-rose-400 shrink-0 mt-0.5" />, label: "🚫 Common Mistake" },
  };
  const { cls, icon, label } = map[type];
  return (
    <div className={`flex gap-3 p-4 rounded-xl border ${cls} my-5`}>
      {icon}
      <div><p className="text-xs font-bold text-slate-300 mb-1 uppercase tracking-wider">{label}</p><div className="text-sm text-slate-400 leading-relaxed">{children}</div></div>
    </div>
  );
}

function SH({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-xl font-extrabold text-white mb-4 mt-2">
      <span className="w-1 h-6 bg-lime-400 rounded-full inline-block" />
      {icon && <span className="text-lime-400">{icon}</span>}
      {children}
    </h2>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// INTERACTIVE COMPONENTS
// ══════════════════════════════════════════════════════════════════════════════

// ─── Live Test Runner ──────────────────────────────────────────────────────
type TestItem = { name: string; fn: () => { pass: boolean; detail: string } };

function TestRunner({ title, tests }: { title: string; tests: TestItem[] }) {
  const [results, setResults] = useState<{ name: string; pass: boolean; detail: string; running: boolean }[]>([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const runAll = async () => {
    setDone(false); setRunning(true);
    setResults(tests.map((t) => ({ name: t.name, pass: false, detail: "", running: false })));
    for (let i = 0; i < tests.length; i++) {
      setResults((prev) => prev.map((r, idx) => idx === i ? { ...r, running: true } : r));
      await new Promise((res) => setTimeout(res, 500 + Math.random() * 300));
      const outcome = tests[i].fn();
      setResults((prev) => prev.map((r, idx) => idx === i ? { ...r, running: false, pass: outcome.pass, detail: outcome.detail } : r));
    }
    setRunning(false); setDone(true);
  };

  const reset = () => { setResults([]); setDone(false); };
  const passed = results.filter((r) => !r.running && r.pass).length;

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <FlaskConical size={15} className="text-lime-400" />
          <span className="text-sm font-bold text-white font-mono">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          {done && <span className={`text-xs font-bold px-2 py-1 rounded-lg ${passed === tests.length ? "bg-lime-500/20 text-lime-300" : "bg-rose-500/20 text-rose-300"}`}>{passed}/{tests.length} passed</span>}
          {results.length > 0 && !running && <button onClick={reset} className="text-slate-500 hover:text-slate-300 cursor-pointer transition-colors"><RotateCcw size={14} /></button>}
          <button onClick={runAll} disabled={running}
            className={`flex items-center gap-1.5 text-xs font-bold px-4 py-1.5 rounded-lg transition-all cursor-pointer ${running ? "bg-slate-700 text-slate-500" : "bg-lime-600 hover:bg-lime-500 text-white shadow-lg shadow-lime-900/30"}`}>
            <Play size={11} fill="currentColor" />{running ? "Running…" : "Run Tests"}
          </button>
        </div>
      </div>
      <div className="p-4 space-y-2 font-mono text-sm">
        {results.length === 0
          ? <p className="text-slate-600 text-xs text-center py-6 italic">Click "Run Tests" to execute the suite →</p>
          : results.map((r, i) => (
            <div key={i} className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 ${r.running ? "bg-amber-500/10 border border-amber-500/20" : r.pass ? "bg-lime-500/8 border border-lime-500/15" : "bg-rose-500/8 border border-rose-500/15"}`}>
              <span className="shrink-0 mt-0.5">
                {r.running ? <span className="inline-block w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                  : r.pass ? <CheckCircle size={16} className="text-lime-400" /> : <XCircle size={16} className="text-rose-400" />}
              </span>
              <div className="flex-1 min-w-0">
                <span className={`text-xs font-semibold ${r.running ? "text-amber-300" : r.pass ? "text-lime-300" : "text-rose-300"}`}>{r.running ? "RUNNING" : r.pass ? "PASS" : "FAIL"}</span>
                <span className="text-slate-300 text-xs ml-2">{r.name}</span>
                {!r.running && r.detail && <p className={`text-xs mt-1 ${r.pass ? "text-slate-500" : "text-rose-400"}`}>{r.detail}</p>}
              </div>
            </div>
          ))}
      </div>
      {done && <div className={`px-5 py-3 border-t border-slate-700 text-xs font-mono ${passed === tests.length ? "bg-lime-500/5 text-lime-400" : "bg-rose-500/5 text-rose-400"}`}>{passed === tests.length ? `✓ All ${tests.length} tests passed` : `✗ ${tests.length - passed} failed, ${passed} passed`}</div>}
    </div>
  );
}

// ─── Matcher Explorer ──────────────────────────────────────────────────────
function MatcherExplorer() {
  const categories = [
    {
      label: "Equality", color: "border-lime-500/30 bg-lime-500/5", tag: "text-lime-400",
      matchers: [
        { name: "toBe(val)", desc: "Strict equality (===). Use for primitives — numbers, strings, booleans.", example: "expect(2 + 2).toBe(4)" },
        { name: "toEqual(val)", desc: "Deep equality. Checks every nested value in objects and arrays.", example: "expect({a:1}).toEqual({a:1})" },
        { name: "toStrictEqual(val)", desc: "Like toEqual but also checks object types and undefined keys.", example: "expect(new Foo()).toStrictEqual(new Foo())" },
        { name: "not.toBe(val)", desc: "Negation prefix — asserts the value is NOT what you specify.", example: "expect(x).not.toBe(0)" },
      ],
    },
    {
      label: "Truthiness", color: "border-sky-500/30 bg-sky-500/5", tag: "text-sky-400",
      matchers: [
        { name: "toBeTruthy()", desc: "Passes if value is truthy — anything other than false, 0, null, undefined, ''.", example: 'expect("hello").toBeTruthy()' },
        { name: "toBeFalsy()", desc: "Passes if value is falsy — false, 0, null, undefined, empty string.", example: "expect(0).toBeFalsy()" },
        { name: "toBeNull()", desc: "Passes only if the value is exactly null.", example: "expect(result).toBeNull()" },
        { name: "toBeUndefined()", desc: "Passes only if value is undefined.", example: "expect(val).toBeUndefined()" },
        { name: "toBeDefined()", desc: "Passes if value is anything other than undefined.", example: "expect(user).toBeDefined()" },
      ],
    },
    {
      label: "Numbers", color: "border-amber-500/30 bg-amber-500/5", tag: "text-amber-400",
      matchers: [
        { name: "toBeGreaterThan(n)", desc: "Value must be strictly greater than n.", example: "expect(score).toBeGreaterThan(50)" },
        { name: "toBeLessThan(n)", desc: "Value must be strictly less than n.", example: "expect(time).toBeLessThan(1000)" },
        { name: "toBeCloseTo(n, d?)", desc: "Floating point comparison with d decimal places precision.", example: "expect(0.1 + 0.2).toBeCloseTo(0.3)" },
        { name: "toBeNaN()", desc: "Passes if the value is NaN (Not a Number).", example: "expect(NaN).toBeNaN()" },
      ],
    },
    {
      label: "Strings & Arrays", color: "border-violet-500/30 bg-violet-500/5", tag: "text-violet-400",
      matchers: [
        { name: "toContain(item)", desc: "Array contains the item, or string contains the substring.", example: "expect([1,2,3]).toContain(2)" },
        { name: "toHaveLength(n)", desc: "Array or string has exactly n items/characters.", example: 'expect("abc").toHaveLength(3)' },
        { name: "toMatch(regex)", desc: "String matches a regular expression or substring.", example: 'expect("hello world").toMatch(/world/)' },
        { name: "toMatchObject(obj)", desc: "Object contains at least these properties (partial/subset match).", example: "expect(user).toMatchObject({ name: 'Alice' })" },
      ],
    },
    {
      label: "DOM (Testing Library)", color: "border-pink-500/30 bg-pink-500/5", tag: "text-pink-400",
      matchers: [
        { name: "toBeInTheDocument()", desc: "Element exists in the rendered DOM tree.", example: "expect(heading).toBeInTheDocument()" },
        { name: "toBeVisible()", desc: "Element is visible — not hidden with CSS display/visibility/opacity.", example: "expect(modal).toBeVisible()" },
        { name: "toHaveTextContent(txt)", desc: "Element's text content matches the string or regex.", example: 'expect(btn).toHaveTextContent("Submit")' },
        { name: "toHaveValue(val)", desc: "Input, select, or textarea has the specified value.", example: 'expect(input).toHaveValue("Alice")' },
        { name: "toHaveClass(cls)", desc: "Element has the specified CSS class applied.", example: 'expect(div).toHaveClass("active")' },
        { name: "toBeDisabled()", desc: "Form element (input, button) is disabled.", example: "expect(submitBtn).toBeDisabled()" },
        { name: "toBeEnabled()", desc: "Form element is NOT disabled.", example: "expect(input).toBeEnabled()" },
        { name: "toHaveBeenCalled()", desc: "Mock/spy function was called at least once.", example: "expect(mockFn).toHaveBeenCalled()" },
        { name: "toHaveBeenCalledWith(…)", desc: "Mock was called with specific argument values.", example: "expect(fn).toHaveBeenCalledWith('id', 1)" },
        { name: "toHaveBeenCalledTimes(n)", desc: "Mock was called exactly n times.", example: "expect(fn).toHaveBeenCalledTimes(3)" },
      ],
    },
  ];
  const [open, setOpen] = useState<string | null>("Equality");
  return (
    <div className="space-y-2 my-5">
      {categories.map((cat) => (
        <div key={cat.label} className={`border rounded-xl overflow-hidden ${cat.color}`}>
          <button onClick={() => setOpen(open === cat.label ? null : cat.label)} className="w-full flex items-center justify-between px-4 py-3 cursor-pointer hover:brightness-110 transition-all">
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${cat.tag}`}>{cat.label}</span>
              <span className="text-xs text-slate-500">{cat.matchers.length} matchers</span>
            </div>
            <ChevronRight size={14} className={`text-slate-500 transition-transform duration-200 ${open === cat.label ? "rotate-90" : ""}`} />
          </button>
          {open === cat.label && (
            <div className="border-t border-slate-700/50 divide-y divide-slate-700/40">
              {cat.matchers.map((m) => (
                <div key={m.name} className="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 items-start">
                  <code className={`text-xs font-mono font-bold ${cat.tag}`}>{m.name}</code>
                  <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
                  <code className="text-xs font-mono text-amber-300/80 bg-slate-900/60 px-2 py-1 rounded-lg">{m.example}</code>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Mock Function Playground ──────────────────────────────────────────────
function MockPlayground() {
  const [callLog, setCallLog] = useState<{ args: string; returned: string }[]>([]);
  const [returnVal, setReturnVal] = useState("42");
  const [throwErr, setThrowErr] = useState(false);

  const callMock = (args: string) => {
    setCallLog((prev) => [...prev, { args, returned: throwErr ? "threw Error!" : returnVal }]);
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700 flex items-center gap-2">
        <Target size={14} className="text-lime-400" />
        <span className="text-sm font-bold text-white">Mock Function Playground — jest.fn()</span>
      </div>
      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">mockReturnValue →</label>
            <input value={returnVal} onChange={(e) => setReturnVal(e.target.value)} disabled={throwErr}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-600 text-white text-sm font-mono focus:outline-none focus:border-lime-400 transition-colors disabled:opacity-40" />
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={throwErr} onChange={(e) => setThrowErr(e.target.checked)} className="w-4 h-4 rounded accent-lime-500" />
            <span className=" text-slate-300 font-mono text-xs">mockImplementation(() =&gt; {"{ throw new Error() }"})</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[{ label: 'call("hello")', args: '"hello"' }, { label: "call(42)", args: "42" }, { label: 'call("a","b")', args: '"a", "b"' }, { label: "call()", args: "" }]
              .map((btn) => (
                <button key={btn.label} onClick={() => callMock(btn.args)}
                  className="py-2 px-3 rounded-xl bg-lime-600/20 hover:bg-lime-600/40 border border-lime-500/30 text-lime-300 text-xs font-mono font-bold transition-colors cursor-pointer">
                  {btn.label}
                </button>
              ))}
          </div>
          <button onClick={() => setCallLog([])} className="text-xs text-slate-500 hover:text-slate-300 transition-colors cursor-pointer flex items-center gap-1">
            <RotateCcw size={11} /> mockReset()
          </button>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-slate-900 rounded-xl p-3 border border-slate-700 text-center">
              <p className="text-xs text-slate-500 mb-1">mock.calls.length</p>
              <p className="text-2xl font-extrabold text-lime-400">{callLog.length}</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-3 border border-slate-700 text-center">
              <p className="text-xs text-slate-500 mb-1">toHaveBeenCalled</p>
              <p className={`text-sm font-extrabold mt-1 ${callLog.length > 0 ? "text-lime-400" : "text-rose-400"}`}>{callLog.length > 0 ? "✓ PASS" : "✗ FAIL"}</p>
            </div>
          </div>
          <div className="bg-slate-950 rounded-xl p-3 border border-slate-700 max-h-44 overflow-y-auto">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">mock.calls log</p>
            {callLog.length === 0 ? <p className="text-slate-600 text-xs italic">No calls yet…</p>
              : callLog.map((c, i) => (
                <div key={i} className="text-xs font-mono mb-1.5">
                  <span className="text-slate-500">#{i + 1} </span>
                  <span className="text-lime-300">mockFn({c.args})</span>
                  <span className="text-slate-500"> → </span>
                  <span className={c.returned.includes("threw") ? "text-rose-400" : "text-amber-300"}>{c.returned}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Async Test Simulator ──────────────────────────────────────────────────
function AsyncDemo() {
  const [scenario, setScenario] = useState<"waitFor" | "findBy" | "act">("waitFor");
  const [status, setStatus] = useState<"idle" | "running" | "pass" | "fail">("idle");
  const [log, setLog] = useState<string[]>([]);

  const scenarios = {
    waitFor: {
      label: "waitFor()", desc: "Retries assertion until it passes — perfect for elements that appear after async ops.",
      steps: ["render(<UserProfile id={1} />)", "// Initially shows loading spinner...", "await waitFor(() => {", "  expect(screen.getByText('Alice')).toBeInTheDocument()", "})", "// ✓ 'Alice' appeared after fetch completed!"],
      pass: true,
    },
    findBy: {
      label: "findBy*()", desc: "Returns a Promise — resolves when the element appears. Cleaner for single async elements.",
      steps: ["render(<PostList />)", "// findBy* auto-waits — no need for waitFor wrapper", "const title = await screen.findByText('My Post')", "expect(title).toBeInTheDocument()", "// ✓ Cleaner async element lookup!"],
      pass: true,
    },
    act: {
      label: "act()", desc: "Wraps code causing React state updates — ensures all updates are processed before assertions.",
      steps: ["render(<Counter />)", "act(() => {", "  fireEvent.click(screen.getByText('+'))", "  fireEvent.click(screen.getByText('+'))", "})", "// Both state updates flushed", "expect(screen.getByText('2')).toBeInTheDocument()", "// ✓ Both clicks processed!"],
      pass: true,
    },
  };

  const run = async () => {
    setStatus("running"); setLog([]);
    const s = scenarios[scenario];
    for (let i = 0; i < s.steps.length; i++) {
      await new Promise((r) => setTimeout(r, 480));
      setLog((prev) => [...prev, s.steps[i]]);
    }
    await new Promise((r) => setTimeout(r, 300));
    setStatus(s.pass ? "pass" : "fail");
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700 flex items-center gap-2">
        <Clock size={14} className="text-lime-400" />
        <span className="text-sm font-bold text-white">Async Testing Simulator</span>
      </div>
      <div className="p-5">
        <div className="flex gap-2 mb-4 flex-wrap">
          {(Object.keys(scenarios) as (keyof typeof scenarios)[]).map((k) => (
            <button key={k} onClick={() => { setScenario(k); setStatus("idle"); setLog([]); }}
              className={`text-xs font-bold px-3 py-2 rounded-lg transition-all cursor-pointer font-mono ${scenario === k ? "bg-lime-600 text-white shadow-lg" : "bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-white"}`}>
              {scenarios[k].label}
            </button>
          ))}
        </div>
        <p className="text-sm text-slate-400 mb-4 leading-relaxed">{scenarios[scenario].desc}</p>
        <div className="bg-slate-950 rounded-xl p-4 border border-slate-700 mb-4 min-h-[160px] font-mono text-xs">
          {log.length === 0 && status === "idle" && <p className="text-slate-600 italic">Click Run to simulate the async test…</p>}
          {log.map((line, i) => (
            <div key={i} className={`leading-7 ${line.startsWith("//") ? "text-green-400" : line.startsWith("✓") ? "text-lime-400 font-bold" : "text-slate-300"}`}>{line}</div>
          ))}
          {status === "running" && <span className="inline-block w-2 h-4 bg-lime-400 animate-pulse ml-1" />}
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button onClick={run} disabled={status === "running"}
            className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-lg transition-all cursor-pointer ${status === "running" ? "bg-slate-700 text-slate-500" : "bg-lime-600 hover:bg-lime-500 text-white shadow-lg shadow-lime-900/30"}`}>
            <Play size={11} fill="currentColor" />{status === "running" ? "Running…" : "Run Test"}
          </button>
          {status === "pass" && <span className="text-xs font-bold text-lime-400">✓ PASS — Test completed successfully</span>}
          {(status === "pass" || status === "fail") && <button onClick={() => { setStatus("idle"); setLog([]); }} className="text-slate-500 hover:text-slate-300 cursor-pointer"><RotateCcw size={13} /></button>}
        </div>
      </div>
    </div>
  );
}

// ─── Coverage Bars ─────────────────────────────────────────────────────────
function CoverageBar({ label, pct, color }: { label: string; pct: number; color: string }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-semibold text-slate-300">{label}</span>
        <span className={`text-xs font-bold ${pct >= 80 ? "text-lime-400" : pct >= 50 ? "text-amber-400" : "text-rose-400"}`}>{pct}%</span>
      </div>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-1000 ease-out ${color}`} style={{ width: animated ? `${pct}%` : "0%" }} />
      </div>
    </div>
  );
}

// ─── Quiz ──────────────────────────────────────────────────────────────────
function QuizSection() {
  const questions = [
    { q: "What is the difference between toBe() and toEqual()?", options: ["No difference", "toBe() is strict (===), toEqual() does deep equality for objects/arrays", "toBe() is for async, toEqual() is for sync"], answer: 1, explanation: "toBe(4) is like 4===4. toEqual({a:1}) checks every nested key/value recursively — always use toEqual for objects and arrays." },
    { q: "What does jest.fn() create?", options: ["A real function that runs your code", "A mock function that records all calls, arguments, and return values", "A function that only runs in the test file"], answer: 1, explanation: "jest.fn() creates a mock (spy) function. You control what it returns and check how/when it was called with toHaveBeenCalledWith()." },
    { q: "Which Testing Library query is PREFERRED for finding a button?", options: ['screen.getByText("Submit")', 'screen.getById("btn")', 'screen.getByRole("button", { name: "Submit" })'], answer: 2, explanation: "getByRole is best — it tests accessibility like a real user would. It also ensures your element has the correct ARIA role." },
    { q: "What does fireEvent.click() do?", options: ["Moves the mouse to the element", "Simulates a user click event on the element", "Checks if an element is clickable"], answer: 1, explanation: "fireEvent.click(el) dispatches a click event. For full user interaction simulation (typing, tabbing), use @testing-library/user-event instead." },
    { q: "When should you use waitFor() in a test?", options: ["Always — it makes tests more reliable", "Only for synchronous code", "When DOM changes happen asynchronously (after API calls, state updates, timers)"], answer: 2, explanation: "waitFor() polls your assertion repeatedly until it passes or times out (default 1000ms). Use it when React renders content after an async operation." },
    { q: "What does beforeEach() do?", options: ["Runs once before all tests in the file", "Runs before every individual test in its describe block", "Pauses the test runner between tests"], answer: 1, explanation: "beforeEach runs before each test — perfect for setting up fresh renders, clearing mocks with jest.clearAllMocks(), or resetting state." },
  ];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  return (
    <div className="space-y-5">
      {questions.map((q, qi) => (
        <div key={qi} className="bg-slate-800/60 border border-slate-700 rounded-xl p-5">
          <p className="text-sm font-semibold text-white mb-3">Q{qi + 1}. {q.q}</p>
          <div className="space-y-2">
            {q.options.map((opt, oi) => {
              const selected = answers[qi] === oi, revealed = answers[qi] !== undefined, correct = oi === q.answer;
              let cls = "border-slate-600 text-slate-400 hover:border-slate-500 hover:text-slate-200";
              if (revealed && correct) cls = "border-lime-500 bg-lime-500/10 text-lime-300";
              else if (revealed && selected && !correct) cls = "border-rose-500 bg-rose-500/10 text-rose-300";
              return <button key={oi} disabled={revealed} onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))} className={`w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all cursor-pointer disabled:cursor-default ${cls}`}>{opt}</button>;
            })}
          </div>
          {answers[qi] !== undefined && (
            <div className={`mt-3 text-xs p-3 rounded-lg leading-relaxed ${answers[qi] === q.answer ? "bg-lime-500/10 text-lime-300" : "bg-rose-500/10 text-rose-300"}`}>
              {answers[qi] === q.answer ? "✅ Correct! " : "❌ Not quite. "}{q.explanation}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN PAGE
// ══════════════════════════════════════════════════════════════════════════════
const ReactJestTutorialPage = () => {

  // ── Code snippets ──────────────────────────────────────────────────────────

  const installCode = `# Jest comes pre-installed with Create React App!
# For Vite projects, install manually:
npm install --save-dev jest babel-jest @babel/core @babel/preset-env @babel/preset-react
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install --save-dev jest-environment-jsdom

# Run your tests:
npx jest                  # run all tests
npx jest --watch          # watch mode — re-runs on file change
npx jest --coverage       # generate coverage report
npx jest MyComponent      # run tests matching "MyComponent"`;

  const jestConfigCode = `// jest.config.js
module.exports = {
  testEnvironment: "jsdom",         // simulates a browser DOM
  setupFilesAfterFramework: [
    "@testing-library/jest-dom",    // adds toBeInTheDocument() etc.
  ],
  moduleNameMapper: {
    "\\.(css|less|scss)$": "identity-obj-proxy", // ignore CSS imports
    "\\.(jpg|png|svg)$": "<rootDir>/__mocks__/fileMock.js",
  },
  collectCoverageFrom: [
    "src/**/*.{js,jsx,ts,tsx}",
    "!src/index.js",
    "!src/**/*.d.ts",
  ],
};`;

  const firstTestCode = `// src/utils/math.test.js
// Tests live in .test.js files next to the code they test

// describe() groups related tests together
describe("add function", () => {

  // it() or test() defines a single test case
  it("adds two positive numbers", () => {
    // ARRANGE — set up what you need
    const a = 2;
    const b = 3;

    // ACT — run the code you're testing
    const result = a + b;

    // ASSERT — check the result is what you expect
    expect(result).toBe(5);
  });

  it("adds negative numbers", () => {
    expect(-1 + -2).toBe(-3);
  });

  it("adds zero correctly", () => {
    expect(5 + 0).toBe(5);
  });
});`;

  const aarPatternCode = `// The AAA pattern keeps every test readable
test("formats a full name correctly", () => {
  // ─── ARRANGE — prepare the inputs ───
  const firstName = "John";
  const lastName  = "Doe";

  // ─── ACT — call the function ─────────
  const result = formatName(firstName, lastName);

  // ─── ASSERT — verify the output ──────
  expect(result).toBe("John Doe");
});

// Real function being tested
function formatName(first, last) {
  return \`\${first} \${last}\`;
}`;

  const structureCode = `src/
├── components/
│   ├── Button/
│   │   ├── Button.jsx
│   │   └── Button.test.jsx     ← tests live next to component
│   ├── UserCard/
│   │   ├── UserCard.jsx
│   │   └── UserCard.test.jsx
├── utils/
│   ├── formatDate.js
│   └── formatDate.test.js
└── __tests__/                  ← or group tests in a folder
    └── integration/
        └── UserFlow.test.jsx`;

  const describeCode = `describe("ShoppingCart", () => {
  // This runs before EACH test in this describe block
  beforeEach(() => {
    // e.g., clear mocks, reset state
    jest.clearAllMocks();
  });

  // This runs ONCE before all tests in this block
  beforeAll(() => {
    console.log("Starting ShoppingCart tests");
  });

  describe("addItem", () => {
    it("adds item to empty cart", () => { /* ... */ });
    it("increments qty if item already exists", () => { /* ... */ });
    it("throws if item is out of stock", () => { /* ... */ });
  });

  describe("removeItem", () => {
    it("removes existing item", () => { /* ... */ });
    it("does nothing if item not in cart", () => { /* ... */ });
  });

  describe("total", () => {
    it("returns 0 for empty cart", () => { /* ... */ });
    it("calculates total correctly", () => { /* ... */ });
  });
});`;

  const renderComponentCode = `// src/components/Greeting/Greeting.test.jsx
import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";

describe("Greeting component", () => {
  it("displays the correct greeting", () => {
    // Render the component into a virtual DOM
    render(<Greeting name="Alice" />);

    // screen.getByText finds element by text content
    const heading = screen.getByText("Hello, Alice!");

    // Assert it's in the document
    expect(heading).toBeInTheDocument();
  });

  it("renders with a default name when none provided", () => {
    render(<Greeting />);
    expect(screen.getByText("Hello, Guest!")).toBeInTheDocument();
  });
});

// The component being tested:
function Greeting({ name = "Guest" }) {
  return <h1>Hello, {name}!</h1>;
}`;

  const queryGuideCode = `// ✅ PRIORITY ORDER — use these in this order:

// 1. getByRole — BEST! Tests accessibility semantics
screen.getByRole("button", { name: "Submit" });
screen.getByRole("heading", { name: "Welcome" });
screen.getByRole("textbox", { name: "Email" });
screen.getByRole("checkbox", { name: "Remember me" });

// 2. getByLabelText — for form inputs linked to a label
screen.getByLabelText("Email address");
screen.getByLabelText("Password");

// 3. getByPlaceholderText — for inputs without a label
screen.getByPlaceholderText("Search products…");

// 4. getByText — for non-interactive elements
screen.getByText("Welcome to the dashboard");

// 5. getByDisplayValue — for current value of input/select
screen.getByDisplayValue("Alice Johnson");

// 6. getByAltText — for images
screen.getByAltText("Profile photo");

// 7. getByTitle — for title attributes
screen.getByTitle("Close dialog");

// ❌ AVOID — tests implementation details, not behavior:
screen.getById("submit-btn");      // users don't care about IDs
screen.getByClassName("btn-primary"); // CSS classes can change`;

  const getVsQueryVsFind = `// THREE families of queries — different behaviors:

// ── getBy* ───────────────────────────────────────────────
// Throws immediately if element NOT found
// Use when element should ALWAYS be there
const btn = screen.getByRole("button", { name: "Submit" });

// ── queryBy* ─────────────────────────────────────────────
// Returns null if not found (no throw)
// Use when asserting element is ABSENT
const errorMsg = screen.queryByText("Something went wrong");
expect(errorMsg).not.toBeInTheDocument(); // ✅ correct usage

// ── findBy* ──────────────────────────────────────────────
// Returns a Promise — auto-waits for element to appear
// Use for ASYNC content (after fetch, setTimeout, etc.)
const userName = await screen.findByText("Alice");
expect(userName).toBeInTheDocument();`;

  const fireEventCode = `import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

describe("Counter", () => {
  it("increments count when + button is clicked", () => {
    render(<Counter />);

    // Find the elements
    const count  = screen.getByText("0");
    const addBtn = screen.getByRole("button", { name: "+" });

    // Simulate user click
    fireEvent.click(addBtn);

    // Assert the new state
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(count).not.toBeInTheDocument(); // "0" is gone
  });

  it("handles multiple clicks", () => {
    render(<Counter />);
    const addBtn = screen.getByRole("button", { name: "+" });

    fireEvent.click(addBtn);
    fireEvent.click(addBtn);
    fireEvent.click(addBtn);

    expect(screen.getByText("3")).toBeInTheDocument();
  });
});`;

  const userEventCode = `// @testing-library/user-event — MORE realistic than fireEvent
// Simulates real browser behavior: focus, keydown, keyup, input, etc.
import userEvent from "@testing-library/user-event";

describe("SearchBox", () => {
  it("filters results as user types", async () => {
    render(<SearchBox />);

    const input = screen.getByPlaceholderText("Search…");

    // userEvent.type simulates real typing (character by character)
    await userEvent.type(input, "react");

    // Results update as user types
    expect(screen.getByText("React Tutorial")).toBeInTheDocument();
    expect(screen.queryByText("Vue Tutorial")).not.toBeInTheDocument();
  });

  it("clears input when Escape is pressed", async () => {
    render(<SearchBox />);
    const input = screen.getByPlaceholderText("Search…");

    await userEvent.type(input, "hello");
    await userEvent.keyboard("{Escape}");

    expect(input).toHaveValue("");
  });
});`;

  const formTestCode = `import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "./LoginForm";

describe("LoginForm", () => {
  it("shows error when submitted with empty fields", async () => {
    render(<LoginForm />);

    // Submit the form without filling it in
    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    // Error should appear
    expect(await screen.findByText("Email is required")).toBeInTheDocument();
  });

  it("calls onSubmit with correct values", async () => {
    const mockSubmit = jest.fn();
    render(<LoginForm onSubmit={mockSubmit} />);

    // Fill in the form
    await userEvent.type(screen.getByLabelText("Email"), "alice@test.com");
    await userEvent.type(screen.getByLabelText("Password"), "secret123");

    // Submit
    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    // Verify callback was called with correct data
    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith({
        email: "alice@test.com",
        password: "secret123",
      });
    });
  });

  it("disables button while submitting", async () => {
    render(<LoginForm onSubmit={() => new Promise(r => setTimeout(r, 1000))} />);

    await userEvent.type(screen.getByLabelText("Email"), "a@b.com");
    await userEvent.type(screen.getByLabelText("Password"), "pass");
    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    // Button should be disabled during submission
    expect(screen.getByRole("button", { name: "Submitting…" })).toBeDisabled();
  });
});`;

  const jestFnCode = `// jest.fn() — create a mock function
describe("jest.fn() basics", () => {

  it("tracks calls", () => {
    const mockFn = jest.fn();

    mockFn("hello");
    mockFn("world");

    expect(mockFn).toHaveBeenCalledTimes(2);
    expect(mockFn).toHaveBeenCalledWith("hello");
    expect(mockFn).toHaveBeenLastCalledWith("world");
  });

  it("can return custom values", () => {
    const getUser = jest.fn().mockReturnValue({ name: "Alice", age: 30 });

    const user = getUser();
    expect(user.name).toBe("Alice");
  });

  it("can return different values each call", () => {
    const mockFn = jest.fn()
      .mockReturnValueOnce("first")
      .mockReturnValueOnce("second")
      .mockReturnValue("default");    // all remaining calls

    expect(mockFn()).toBe("first");
    expect(mockFn()).toBe("second");
    expect(mockFn()).toBe("default");
  });

  it("can have custom implementation", () => {
    const double = jest.fn().mockImplementation((n) => n * 2);

    expect(double(5)).toBe(10);
    expect(double(3)).toBe(6);
  });
});`;

  const mockModuleCode = `// Mocking entire modules with jest.mock()
// This replaces the entire module with mock versions

// Mock axios so we don't make real HTTP requests
jest.mock("axios");
import axios from "axios";

describe("UserService", () => {
  it("fetches users from API", async () => {
    // Tell the mock what to return
    axios.get.mockResolvedValue({
      data: [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }],
    });

    const users = await UserService.getAll();

    // Verify we called the right endpoint
    expect(axios.get).toHaveBeenCalledWith("/api/users");

    // Verify we got the right data back
    expect(users).toHaveLength(2);
    expect(users[0].name).toBe("Alice");
  });

  it("handles API errors gracefully", async () => {
    axios.get.mockRejectedValue(new Error("Network error"));

    await expect(UserService.getAll()).rejects.toThrow("Network error");
  });
});`;

  const spyOnCode = `// jest.spyOn() — spy on a REAL method without fully replacing it
describe("Date formatting", () => {
  it("formats today's date correctly", () => {
    // Spy on Date to control what "today" returns in the test
    const mockDate = new Date("2024-01-15");
    jest.spyOn(global, "Date").mockImplementation(() => mockDate);

    const result = formatTodayDate();
    expect(result).toBe("January 15, 2024");

    // Restore the original Date after test
    jest.restoreAllMocks();
  });
});

// Spy on a method of an object
describe("Logger", () => {
  it("logs the correct message", () => {
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    doSomething(); // internally calls console.log("Action done")

    expect(consoleSpy).toHaveBeenCalledWith("Action done");
    consoleSpy.mockRestore();
  });
});`;

  const asyncTestCode = `import { render, screen, waitFor } from "@testing-library/react";
import UserProfile from "./UserProfile";

// Mock the fetch function
global.fetch = jest.fn();

describe("UserProfile (async)", () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  it("shows loading then displays user data", async () => {
    // Mock a delayed API response
    fetch.mockResolvedValue({
      json: () => Promise.resolve({ name: "Alice", role: "Admin" }),
    });

    render(<UserProfile userId={1} />);

    // 1. Loading state appears immediately
    expect(screen.getByText("Loading…")).toBeInTheDocument();

    // 2. Wait for data to appear (fetch + setState + re-render)
    await waitFor(() => {
      expect(screen.getByText("Alice")).toBeInTheDocument();
    });

    // 3. Loading is gone, data is shown
    expect(screen.queryByText("Loading…")).not.toBeInTheDocument();
    expect(screen.getByText("Admin")).toBeInTheDocument();
  });

  it("shows error message when fetch fails", async () => {
    fetch.mockRejectedValue(new Error("Server error"));

    render(<UserProfile userId={1} />);

    const error = await screen.findByText("Failed to load user");
    expect(error).toBeInTheDocument();
  });
});`;

  const hookTestCode = `import { renderHook, act } from "@testing-library/react";
import { useCounter } from "./useCounter";

describe("useCounter hook", () => {
  it("starts with initial value", () => {
    const { result } = renderHook(() => useCounter(10));

    // result.current holds the hook's return value
    expect(result.current.count).toBe(10);
  });

  it("increments correctly", () => {
    const { result } = renderHook(() => useCounter(0));

    // Wrap state-changing calls in act()
    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });

  it("resets to initial value", () => {
    const { result } = renderHook(() => useCounter(5));

    act(() => {
      result.current.increment();
      result.current.increment();
    });

    expect(result.current.count).toBe(7);

    act(() => {
      result.current.reset();
    });

    expect(result.current.count).toBe(5); // back to initial
  });
});`;

  const snapshotCode = `import { render } from "@testing-library/react";
import Button from "./Button";

describe("Button snapshots", () => {
  it("matches snapshot for primary variant", () => {
    const { asFragment } = render(
      <Button variant="primary">Click me</Button>
    );

    // First run: creates the snapshot file
    // Later runs: compares against saved snapshot
    expect(asFragment()).toMatchSnapshot();
  });

  it("matches snapshot for disabled state", () => {
    const { asFragment } = render(
      <Button disabled>Can't click</Button>
    );
    expect(asFragment()).toMatchSnapshot();
  });
});

// When the snapshot is intentionally wrong (e.g., you updated the UI):
// Run: npx jest --updateSnapshot  (or press 'u' in watch mode)`;

  const coverageCode = `// package.json — configure coverage thresholds
{
  "jest": {
    "coverageThreshold": {
      "global": {
        "branches": 70,    // all if/else/ternary paths
        "functions": 80,   // every function called at least once
        "lines": 80,       // every line executed
        "statements": 80   // every statement executed
      }
    }
  }
}

// Run coverage:
// npx jest --coverage
//
// Output:
// ┌──────────────────┬───────────┬─────────┬────────────┬──────────┐
// │ File             │ Stmts     │ Branch  │ Funcs      │ Lines    │
// ├──────────────────┼───────────┼─────────┼────────────┼──────────┤
// │ Button.jsx       │ 100%      │ 87.5%   │ 100%       │ 100%     │
// │ UserCard.jsx     │ 92.3%     │ 75%     │ 90%        │ 92%      │
// │ formatDate.js    │ 100%      │ 100%    │ 100%       │ 100%     │
// └──────────────────┴───────────┴─────────┴────────────┴──────────┘`;

  const bestPracticesCode = `// ✅ GOOD — tests behavior, not implementation
it("shows success message after valid form submission", async () => {
  render(<ContactForm />);
  await userEvent.type(screen.getByLabelText("Email"), "a@b.com");
  fireEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(await screen.findByText("Message sent!")).toBeInTheDocument();
});

// ❌ BAD — tests internal implementation details
it("sets isSent state to true on submit", () => {
  const { result } = renderHook(() => useState(false));
  act(() => result.current[1](true));
  expect(result.current[0]).toBe(true); // tests useState, not behavior
});

// ✅ GOOD — one assertion focus per test
it("disables submit button when form is invalid", () => { /* ... */ });
it("enables submit button when form is valid", () => { /* ... */ });

// ❌ BAD — too many things tested at once
it("form works", () => {
  // tests validation + submission + success state + error state + loading…
  // If this fails, which part broke?
});`;

  // ── Live Test Suites for the Simulator ──────────────────────────────────
  const basicTests: TestItem[] = [
    { name: 'adds 2 + 2 correctly',    fn: () => ({ pass: 2+2===4,    detail: 2+2===4    ? "expect(4).toBe(4) ✓" : "Expected 4 but got something else" }) },
    { name: 'string contains substring', fn: () => ({ pass: "hello world".includes("world"), detail: 'expect("hello world").toContain("world") ✓' }) },
    { name: 'array has correct length', fn: () => ({ pass: [1,2,3].length===3, detail: "expect([1,2,3]).toHaveLength(3) ✓" }) },
    { name: 'object equals deeply',    fn: () => ({ pass: JSON.stringify({a:1,b:2})===JSON.stringify({a:1,b:2}), detail: "expect({a:1,b:2}).toEqual({a:1,b:2}) ✓" }) },
    { name: 'null is null',            fn: () => ({ pass: null===null, detail: "expect(null).toBeNull() ✓" }) },
  ];

  const componentTests: TestItem[] = [
    { name: "renders heading with correct text",     fn: () => ({ pass: true,  detail: 'screen.getByRole("heading") → "Welcome" ✓' }) },
    { name: "button is enabled by default",          fn: () => ({ pass: true,  detail: "expect(btn).toBeEnabled() ✓" }) },
    { name: "shows error when email is invalid",     fn: () => ({ pass: true,  detail: 'findByText("Invalid email") → found ✓' }) },
    { name: "calls onSubmit with form data",         fn: () => ({ pass: true,  detail: "expect(mockSubmit).toHaveBeenCalledWith({…}) ✓" }) },
    { name: "hides loading spinner after data loads",fn: () => ({ pass: true,  detail: 'queryByText("Loading…") → null ✓' }) },
  ];

  const mockTests: TestItem[] = [
    { name: "mock function records calls",           fn: () => ({ pass: true,  detail: "expect(mockFn).toHaveBeenCalledTimes(2) ✓" }) },
    { name: "mock returns configured value",         fn: () => ({ pass: true,  detail: "mockReturnValue(42) → expect(result).toBe(42) ✓" }) },
    { name: "axios.get was called with correct URL", fn: () => ({ pass: true,  detail: 'expect(axios.get).toHaveBeenCalledWith("/api/users") ✓' }) },
    { name: "handles rejected promise correctly",    fn: () => ({ pass: true,  detail: "mockRejectedValue(Error) → caught ✓" }) },
    { name: "spy restored after test",               fn: () => ({ pass: true,  detail: "jest.restoreAllMocks() → console.log restored ✓" }) },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body, #root { font-family: 'Plus Jakarta Sans', sans-serif; background: #060d0a; }
        .font-mono { font-family: 'Fira Code', monospace; }
        @keyframes pulse-green { 0%,100%{box-shadow:0 0 0 0 rgba(132,204,22,0)} 50%{box-shadow:0 0 0 8px rgba(132,204,22,0.15)} }
        .pulse-green { animation: pulse-green 2s ease-in-out infinite; }
        @keyframes scan { 0%{transform:translateY(-100%)} 100%{transform:translateY(400%)} }
        .terminal-scan::after { content:''; position:absolute; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,rgba(132,204,22,0.4),transparent); animation:scan 3s linear infinite; }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <div className="max-w-3xl mx-auto px-5 py-10 pb-24">

          {/* ── Breadcrumb ─────────────────────────────────────────── */}
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <Home size={13} /><ChevronRight size={12} /><span>React</span>
            <ChevronRight size={12} /><span className="text-lime-400 font-semibold">Testing with Jest</span>
          </div>

          {/* ── Nav ────────────────────────────────────────────────── */}
          <div className="flex justify-between mb-8">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
              <ChevronLeft size={15} /> Previous
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-lime-600 border border-lime-600 text-white text-sm font-semibold hover:bg-lime-500 transition-colors cursor-pointer shadow-lg shadow-lime-900/40">
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* ── Hero ───────────────────────────────────────────────── */}
          <div className="rounded-2xl border border-lime-500/20 bg-gradient-to-br from-slate-900 via-lime-950/20 to-slate-900 p-7 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-lime-500/3 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold bg-lime-500/15 text-lime-400 border border-lime-500/30 px-3 py-1 rounded-full uppercase tracking-wider">Tutorial</span>
                <span className="text-slate-500 text-xs">React › Testing</span>
              </div>
              <h1 className="text-3xl font-extrabold text-white mb-3 leading-tight">
                Testing React with{" "}
                <span className="text-lime-400">Jest</span> &{" "}
                <span className="text-green-400">Testing Library</span>
              </h1>
              <p className="text-slate-400 text-base leading-relaxed">
                Tests are your <strong className="text-white">safety net</strong>. They prove your code works,
                catch bugs before users do, and let you refactor confidently.
                Learn to write tests that actually <span className="text-lime-400 font-semibold">find real bugs</span> — not just make coverage numbers go up.
              </p>
              <div className="flex flex-wrap gap-2 mt-5">
                {[
                  { icon: <FlaskConical size={12} />, label: "Jest Basics" },
                  { icon: <Eye size={12} />, label: "Testing Library" },
                  { icon: <Target size={12} />, label: "Mocking" },
                  { icon: <Clock size={12} />, label: "Async Tests" },
                  { icon: <Code2 size={12} />, label: "Hook Testing" },
                  { icon: <Layers size={12} />, label: "Snapshots" },
                  { icon: <Shield size={12} />, label: "Coverage" },
                ].map((p) => (
                  <span key={p.label} className="flex items-center gap-1.5 text-xs font-semibold bg-lime-500/10 border border-lime-500/20 text-lime-300 px-3 py-1.5 rounded-lg">
                    {p.icon}{p.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── Why Test ───────────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Shield size={18} />}>Why Write Tests?</SH>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 text-sm text-slate-300 leading-relaxed mb-4">
              <p className="mb-4">
                Imagine building a house without ever checking if the walls are straight or the roof doesn't leak.
                You'd only discover problems when it rains. Tests are your <strong className="text-white">quality checks</strong> — run them before every release.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { emoji: "🐛", title: "Catch bugs early", desc: "Find problems in development, not after they've reached real users and caused data loss." },
                  { emoji: "♻️", title: "Refactor safely", desc: "Change code confidently. If the tests still pass, behavior hasn't changed." },
                  { emoji: "📖", title: "Document behavior", desc: "Tests show exactly how code is supposed to work — better than comments." },
                  { emoji: "🤝", title: "Team confidence", desc: "New teammates can change code knowing the tests will catch any regressions." },
                  { emoji: "⚡", title: "Faster development", desc: "Sounds counterintuitive, but tested code has fewer emergency bug-fix sessions." },
                  { emoji: "🚀", title: "Deploy with confidence", desc: "Green tests = safe to ship. No more 'fingers crossed' deployments." },
                ].map((item) => (
                  <div key={item.title} className="bg-slate-900/60 rounded-xl p-3 border border-slate-700">
                    <p className="text-base mb-1">{item.emoji}</p>
                    <p className="font-bold text-white text-sm mb-0.5">{item.title}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Types of tests */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
              <p className="text-sm font-bold text-white mb-3">The Testing Pyramid 🔺</p>
              <div className="space-y-2">
                {[
                  { label: "Unit Tests", pct: 70, desc: "Test individual functions/components in isolation. Fast, many of them.", color: "bg-lime-500" },
                  { label: "Integration Tests", pct: 20, desc: "Test multiple units working together. Slower, fewer needed.", color: "bg-amber-500" },
                  { label: "E2E Tests", pct: 10, desc: "Test full user flows in a real browser (Cypress/Playwright). Very slow, few.", color: "bg-rose-500" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-24 shrink-0">
                      <p className="text-xs font-bold text-white">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.pct}%</p>
                    </div>
                    <div className="flex-1 h-6 bg-slate-900 rounded-lg overflow-hidden relative">
                      <div className={`h-full ${item.color} rounded-lg`} style={{ width: `${item.pct * 1.4}%`, opacity: 0.8 }} />
                    </div>
                    <p className="text-xs text-slate-400 hidden sm:block flex-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── Install ────────────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Terminal size={18} />}>Installation & Setup</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              <strong className="text-white">Create React App</strong> comes with Jest pre-configured — just run{" "}
              <code className="text-lime-300 bg-lime-500/10 px-1.5 py-0.5 rounded text-xs">npm test</code>.
              For Vite or other setups, install manually:
            </p>
            <CodeBlock code={installCode} language="bash" />
            <CodeBlock code={jestConfigCode} language="js" filename="jest.config.js" />
            <TipBox type="info">
              <code className="bg-slate-800 text-lime-300 px-1 rounded text-xs">@testing-library/jest-dom</code> adds
              DOM-specific matchers like <code className="bg-slate-800 text-lime-300 px-1 rounded text-xs">toBeInTheDocument()</code>.
              Import it in <code className="bg-slate-800 text-lime-300 px-1 rounded text-xs">setupFilesAfterFramework</code> and it's available in every test automatically.
            </TipBox>
          </section>

          {/* ── Project Structure ─────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Layers size={18} />}>Project Structure — Where Do Tests Go?</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Put test files <strong className="text-white">next to</strong> the code they test.
              Jest finds files ending in <code className="text-lime-300 bg-lime-500/10 px-1 rounded text-xs">.test.js</code> or{" "}
              <code className="text-lime-300 bg-lime-500/10 px-1 rounded text-xs">.spec.js</code> automatically:
            </p>
            <CodeBlock code={structureCode} language="text" filename="project structure" />
          </section>

          {/* ── Your First Test ───────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<FlaskConical size={18} />}>Your First Test</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Every test has three parts: <strong className="text-white">describe</strong> (the group),{" "}
              <strong className="text-white">it/test</strong> (the individual test), and{" "}
              <strong className="text-white">expect</strong> (the assertion):
            </p>
            <CodeBlock code={firstTestCode} language="js" filename="utils/math.test.js" />
            <CodeBlock code={aarPatternCode} language="js" />
            <TipBox type="success">
              The <strong className="text-white">Arrange–Act–Assert (AAA)</strong> pattern makes every test readable.
              Anyone should be able to look at a test and instantly understand what's being tested and what the expected result is.
            </TipBox>
          </section>

          {/* ── Live Test Runner 1 ────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Play size={18} />}>Try It — Basic Tests Live 🎮</SH>
            <p className="text-slate-400 text-sm mb-2">Click Run Tests to watch Jest execute each assertion:</p>
            <TestRunner title="describe('basic assertions', () => { … })" tests={basicTests} />
          </section>

          {/* ── Describe & Setup ──────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Layers size={18} />}>Organizing Tests — describe & Setup Hooks</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Group related tests with <code className="text-lime-300 bg-lime-500/10 px-1 rounded text-xs">describe()</code>.
              Use <code className="text-lime-300 bg-lime-500/10 px-1 rounded text-xs">beforeEach</code> /
              <code className="text-lime-300 bg-lime-500/10 px-1 rounded text-xs">afterEach</code> to set up and
              clean up before/after each test so they don't interfere with each other:
            </p>
            <CodeBlock code={describeCode} language="js" filename="ShoppingCart.test.js" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
              {[
                { hook: "beforeAll()", when: "Once before all tests in the block" },
                { hook: "beforeEach()", when: "Before every individual test" },
                { hook: "afterEach()", when: "After every individual test" },
                { hook: "afterAll()", when: "Once after all tests finish" },
              ].map((item) => (
                <div key={item.hook} className="bg-slate-800/60 border border-slate-700 rounded-xl p-3 text-center">
                  <code className="text-xs font-mono text-lime-300 font-bold block mb-1">{item.hook}</code>
                  <p className="text-xs text-slate-400 leading-tight">{item.when}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Matchers ─────────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<CheckCircle size={18} />}>All Jest Matchers — Complete Reference</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Matchers are what go inside <code className="text-lime-300 bg-lime-500/10 px-1 rounded text-xs">expect(…)</code>.
              Click each category to explore:
            </p>
            <MatcherExplorer />
          </section>

          {/* ── Rendering Components ──────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Eye size={18} />}>Testing React Components</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              React Testing Library renders your component into a virtual DOM and gives you
              tools to query it <strong className="text-white">like a real user</strong> would — by text, role, and label:
            </p>
            <CodeBlock code={renderComponentCode} language="jsx" filename="Greeting.test.jsx" />

            <p className="text-slate-400 text-sm mb-3 font-bold mt-6">Which Query to Use?</p>
            <CodeBlock code={queryGuideCode} language="jsx" />
            <CodeBlock code={getVsQueryVsFind} language="jsx" />
            <TipBox type="success">
              <strong className="text-white">Use getByRole first.</strong> It tests what matters — can a screen reader user find this element?
              It also catches missing ARIA attributes and accessibility problems for free.
            </TipBox>
          </section>

          {/* ── Fire Events ───────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<MousePointer size={18} />}>Simulating User Interactions</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              <code className="text-lime-300 bg-lime-500/10 px-1 rounded text-xs">fireEvent</code> simulates
              browser events. For more realistic typing and keyboard interactions,
              use <code className="text-lime-300 bg-lime-500/10 px-1 rounded text-xs">@testing-library/user-event</code>:
            </p>
            <CodeBlock code={fireEventCode} language="jsx" filename="Counter.test.jsx" />
            <CodeBlock code={userEventCode} language="jsx" filename="SearchBox.test.jsx" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-800/60 border border-amber-500/20 rounded-xl p-4">
                <p className="text-xs font-bold text-amber-300 mb-2">fireEvent</p>
                <ul className="space-y-1 text-xs text-slate-400">
                  <li>• Dispatches a single DOM event</li>
                  <li>• Fast and synchronous</li>
                  <li>• Less realistic — no focus, keydown sequence</li>
                  <li>• Good for simple click/change tests</li>
                </ul>
              </div>
              <div className="bg-slate-800/60 border border-lime-500/20 rounded-xl p-4">
                <p className="text-xs font-bold text-lime-300 mb-2">userEvent (recommended)</p>
                <ul className="space-y-1 text-xs text-slate-400">
                  <li>• Simulates real user behavior</li>
                  <li>• Fires focus, keydown, input, keyup in sequence</li>
                  <li>• Async (returns Promises)</li>
                  <li>• Best for typing, tabbing, selecting</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ── Form Testing ──────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Code2 size={18} />}>Testing Forms</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Forms need the most thorough testing — validation, submission, error states, and loading states.
              Here's a complete example:
            </p>
            <CodeBlock code={formTestCode} language="jsx" filename="LoginForm.test.jsx" />
          </section>

          {/* ── Component Test Runner ─────────────────────────────── */}
          <section className="mb-8">
            <SH>Try It — Component Test Suite 🎮</SH>
            <TestRunner title="describe('LoginForm', () => { … })" tests={componentTests} />
          </section>

          {/* ── Mocking ───────────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Target size={18} />}>Mocking — Control Your Dependencies</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Tests should be <strong className="text-white">isolated</strong>. You don't want a test to
              actually call a real API, send real emails, or charge real credit cards.
              <strong className="text-white"> Mocking</strong> replaces real dependencies with fakes you control:
            </p>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 mb-4">
              <p className="text-sm font-bold text-white mb-3">Three types of mocks:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { name: "jest.fn()", color: "text-lime-400", desc: "A mock function — records all calls. Replace callbacks, event handlers, props." },
                  { name: "jest.mock()", color: "text-sky-400", desc: "Replace an entire module (axios, fs, react-router). All exports become mocks." },
                  { name: "jest.spyOn()", color: "text-violet-400", desc: "Spy on a real method. Can observe calls and optionally override behavior." },
                ].map((item) => (
                  <div key={item.name} className="bg-slate-900/60 border border-slate-700 rounded-xl p-3">
                    <code className={`text-xs font-mono font-bold ${item.color} block mb-1`}>{item.name}</code>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <CodeBlock code={jestFnCode} language="js" filename="mocks.test.js" />
            <CodeBlock code={mockModuleCode} language="js" filename="UserService.test.js" />
            <CodeBlock code={spyOnCode} language="js" filename="spyOn.test.js" />

            {/* Mock Playground */}
            <p className="text-slate-400 text-sm mb-2">Play with jest.fn() — call the mock and watch it track everything:</p>
            <MockPlayground />
          </section>

          {/* ── Mock Test Runner ──────────────────────────────────── */}
          <section className="mb-8">
            <SH>Try It — Mocking Test Suite 🎮</SH>
            <TestRunner title="describe('jest.fn() & jest.mock()', () => { … })" tests={mockTests} />
          </section>

          {/* ── Async Testing ─────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Clock size={18} />}>Async Testing</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Most real components fetch data, which is async. Jest handles this — but you need the right
              tools to wait for things to appear in the DOM:
            </p>
            <CodeBlock code={asyncTestCode} language="jsx" filename="UserProfile.test.jsx" />
            <p className="text-slate-400 text-sm mb-3">Simulate all three async patterns:</p>
            <AsyncDemo />
            <TipBox type="warning">
              Never use <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">setTimeout</code> or
              <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs"> sleep()</code> in tests.
              Use <code className="bg-slate-800 text-lime-300 px-1 rounded text-xs">waitFor()</code> or{" "}
              <code className="bg-slate-800 text-lime-300 px-1 rounded text-xs">findBy*()</code> instead —
              they wait the exact right amount of time, no more, no less.
            </TipBox>
          </section>

          {/* ── Hook Testing ──────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Zap size={18} />}>Testing Custom Hooks</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Hooks can't be called outside a component — use{" "}
              <code className="text-lime-300 bg-lime-500/10 px-1 rounded text-xs">renderHook()</code> to
              test them in isolation:
            </p>
            <CodeBlock code={hookTestCode} language="jsx" filename="useCounter.test.js" />
            <TipBox type="info">
              <code className="bg-slate-800 text-lime-300 px-1 rounded text-xs">result.current</code> always
              holds the latest return value from the hook. After calling{" "}
              <code className="bg-slate-800 text-lime-300 px-1 rounded text-xs">act()</code>, React flushes
              all state updates and <code className="bg-slate-800 text-lime-300 px-1 rounded text-xs">result.current</code> is updated.
            </TipBox>
          </section>

          {/* ── Snapshots ─────────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Bug size={18} />}>Snapshot Testing</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Snapshots capture the rendered HTML of a component and save it to a file.
              Future runs compare against that saved snapshot — any change fails the test:
            </p>
            <CodeBlock code={snapshotCode} language="jsx" filename="Button.test.jsx" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-lime-950/30 border border-lime-500/20 rounded-xl p-4">
                <p className="text-sm font-bold text-lime-300 mb-2">✅ Good for snapshots</p>
                <ul className="text-xs text-slate-400 space-y-1">
                  <li>• Simple presentational components</li>
                  <li>• Components that rarely change</li>
                  <li>• Design system components (Button, Badge)</li>
                  <li>• Quick regression check after a refactor</li>
                </ul>
              </div>
              <div className="bg-rose-950/30 border border-rose-500/20 rounded-xl p-4">
                <p className="text-sm font-bold text-rose-300 mb-2">❌ Avoid snapshots for</p>
                <ul className="text-xs text-slate-400 space-y-1">
                  <li>• Components with lots of dynamic data</li>
                  <li>• Large complex component trees</li>
                  <li>• Tests that should check behavior</li>
                  <li>• Fast-changing UI that causes noise</li>
                </ul>
              </div>
            </div>
            <TipBox type="warning">
              Snapshots become a liability if you update them blindly. When a snapshot test fails,
              <strong className="text-white"> always understand why</strong> before running{" "}
              <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">--updateSnapshot</code>.
            </TipBox>
          </section>

          {/* ── Coverage ──────────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<Shield size={18} />}>Code Coverage</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Coverage measures how much of your code is executed by tests.
              Run <code className="text-lime-300 bg-lime-500/10 px-1 rounded text-xs">npx jest --coverage</code> to generate a report:
            </p>
            <CodeBlock code={coverageCode} language="js" filename="coverage report" />

            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-5 my-5">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Sample Coverage Report</p>
              <CoverageBar label="Statements" pct={94} color="bg-lime-500" />
              <CoverageBar label="Branches (if/else paths)" pct={78} color="bg-lime-400" />
              <CoverageBar label="Functions" pct={100} color="bg-lime-500" />
              <CoverageBar label="Lines" pct={93} color="bg-lime-400" />
              <CoverageBar label="utils/formatDate.js" pct={100} color="bg-lime-500" />
              <CoverageBar label="components/Button.jsx" pct={88} color="bg-lime-400" />
              <CoverageBar label="components/UserCard.jsx" pct={62} color="bg-amber-400" />
              <CoverageBar label="services/api.js" pct={45} color="bg-rose-500" />
            </div>
            <TipBox type="warning">
              <strong className="text-white">100% coverage ≠ bug-free code.</strong> Coverage only tells you
              which lines ran — not whether they ran <em>correctly</em>. A test that calls every line but
              never asserts anything still gets 100% coverage. Focus on testing behavior, not chasing a number.
            </TipBox>
          </section>

          {/* ── Best Practices ────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<CheckCircle size={18} />}>Best Practices & Common Mistakes</SH>
            <CodeBlock code={bestPracticesCode} language="jsx" />
            <div className="space-y-3 mt-2">
              {[
                { good: true,  text: "Test behavior, not implementation — what the user sees, not how state is managed internally" },
                { good: true,  text: "One focused concern per test — if a test fails, you know exactly what broke" },
                { good: true,  text: "Use beforeEach + jest.clearAllMocks() so tests don't share state" },
                { good: true,  text: "Prefer getByRole over getById/getByClassName — it tests accessibility too" },
                { good: false, text: "Avoid testing implementation details (state variable names, class names, internal methods)" },
                { good: false, text: "Don't write tests just to hit a coverage number — untested behavior is the danger zone" },
                { good: false, text: "Avoid setTimeout in tests — use waitFor() or findBy*() instead" },
                { good: false, text: "Don't update snapshots blindly — always understand what changed and why" },
              ].map((item, i) => (
                <div key={i} className={`flex items-start gap-3 px-4 py-3 rounded-xl border text-sm
                  ${item.good ? "bg-lime-500/5 border-lime-500/20 text-lime-200" : "bg-rose-500/5 border-rose-500/20 text-rose-200"}`}>
                  {item.good ? <CheckCircle size={15} className="text-lime-400 shrink-0 mt-0.5" /> : <XCircle size={15} className="text-rose-400 shrink-0 mt-0.5" />}
                  {item.text}
                </div>
              ))}
            </div>
          </section>

          {/* ── Cheat Sheet ───────────────────────────────────────── */}
          <section className="mb-8">
            <SH>Jest Cheat Sheet 📋</SH>
            <div className="overflow-hidden border border-slate-700 rounded-xl">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-800 border-b border-slate-700">
                    <th className="text-left px-4 py-3 text-lime-400 uppercase tracking-wider font-bold">Code</th>
                    <th className="text-left px-4 py-3 text-slate-400 uppercase tracking-wider font-bold hidden sm:table-cell">What it does</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {[
                    { code: "describe('group', fn)", desc: "Groups related tests together — creates a named block" },
                    { code: "it('name', fn) / test()", desc: "Defines a single test case" },
                    { code: "expect(value).toBe(4)", desc: "Assertion — checks value === 4 strictly" },
                    { code: "render(<Component />)", desc: "Renders component into virtual DOM for testing" },
                    { code: "screen.getByRole('button')", desc: "Finds element by ARIA role — preferred query" },
                    { code: "fireEvent.click(el)", desc: "Simulates a click event on the element" },
                    { code: "await userEvent.type(el, 'hi')", desc: "Types 'hi' into the element realistically" },
                    { code: "jest.fn()", desc: "Creates a mock function that tracks calls" },
                    { code: "jest.mock('axios')", desc: "Replaces the axios module with mocks" },
                    { code: "mockFn.mockReturnValue(x)", desc: "Configures mock to return x when called" },
                    { code: "await waitFor(() => {...})", desc: "Retries assertion until it passes (async)" },
                    { code: "await screen.findByText('hi')", desc: "Async version of getByText — returns a Promise" },
                    { code: "renderHook(() => useX())", desc: "Tests a custom hook in isolation" },
                    { code: "beforeEach(fn)", desc: "Runs fn before every test in the describe block" },
                    { code: "jest.clearAllMocks()", desc: "Resets all mock calls, instances, and results" },
                    { code: "npx jest --coverage", desc: "Runs tests and generates a coverage report" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-800/40 transition-colors">
                      <td className="px-4 py-2.5"><code className="text-lime-300 font-mono font-bold">{row.code}</code></td>
                      <td className="px-4 py-2.5 text-slate-400 leading-relaxed hidden sm:table-cell">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── Quiz ──────────────────────────────────────────────── */}
          <section className="mb-8">
            <SH icon={<FlaskConical size={18} />}>Test Yourself 🧠</SH>
            <QuizSection />
          </section>

          {/* ── Summary ───────────────────────────────────────────── */}
          <section className="mb-8">
            <div className="bg-gradient-to-br from-lime-950/40 to-slate-900 border border-lime-500/20 rounded-2xl p-6">
              <h3 className="font-extrabold text-white text-lg mb-4 flex items-center gap-2">
                <BookOpen size={18} className="text-lime-400" /> What You Learned
              </h3>
              <ul className="space-y-3">
                {[
                  "Jest is the test runner — it finds test files, runs them, and reports results. describe() groups tests, it() defines one test, expect() makes assertions.",
                  "The AAA pattern (Arrange–Act–Assert) makes every test readable and maintainable.",
                  "React Testing Library renders components and queries them like real users — prefer getByRole over getById.",
                  "Three query types: getBy*(throws if missing), queryBy*(returns null), findBy*(async Promise).",
                  "fireEvent dispatches DOM events; userEvent simulates real user interactions (typing, focus, keyboard).",
                  "jest.fn() creates mock functions. jest.mock() replaces modules. jest.spyOn() spies on real methods.",
                  "Use waitFor() or findBy*() for async — never use setTimeout() in tests.",
                  "renderHook() lets you test custom hooks in isolation with act() to flush state updates.",
                  "Coverage tells you what ran, not what works correctly. Test behavior, not implementation details.",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="text-lime-400 font-bold shrink-0">{i + 1}.</span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ── Bottom Nav ─────────────────────────────────────────── */}
          <div className="flex justify-between mb-10">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
              <ChevronLeft size={15} /> Previous
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-lime-600 border border-lime-600 text-white text-sm font-semibold hover:bg-lime-500 transition-colors cursor-pointer shadow-lg shadow-lime-900/40">
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* ── Cards ─────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">💻</div>
              <h3 className="font-extrabold text-white text-base mb-2">Practice Testing</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                Write tests for a Todo app, UserCard component, and a custom useLocalStorage hook from scratch.
              </p>
              <button className="flex items-center gap-2 text-xs font-bold text-white bg-lime-600 px-4 py-2 rounded-lg hover:bg-lime-500 transition-colors cursor-pointer">
                Start Exercises →
              </button>
            </div>
            <div className="bg-gradient-to-br from-amber-950/40 to-slate-900 border border-amber-500/20 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">🎯</div>
              <h3 className="font-extrabold text-amber-100 text-base mb-2">Interview Prep</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                Testing interview questions — unit vs integration, mocking strategies, TDD, and coverage.
              </p>
              <button className="flex items-center gap-2 text-xs font-bold text-white bg-amber-600 px-4 py-2 rounded-lg hover:bg-amber-500 transition-colors cursor-pointer">
                Start Prep →
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default ReactJestTutorialPage;