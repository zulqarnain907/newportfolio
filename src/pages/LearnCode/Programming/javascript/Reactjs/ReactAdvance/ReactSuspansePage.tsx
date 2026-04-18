import { useState } from "react";
import type { ReactNode } from "react";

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
    info: "bg-orange-50 border-orange-400 text-orange-900",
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
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-500 text-white text-sm font-bold mr-3 flex-shrink-0">{step}</span>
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

// ─── Skeleton components ──────────────────────────────────────────────────

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-slate-200" />
        <div className="flex-1 space-y-1.5">
          <div className="h-3 bg-slate-200 rounded w-1/2" />
          <div className="h-2.5 bg-slate-100 rounded w-1/3" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-2.5 bg-slate-100 rounded w-full" />
        <div className="h-2.5 bg-slate-100 rounded w-5/6" />
        <div className="h-2.5 bg-slate-100 rounded w-4/6" />
      </div>
    </div>
  );
}

function SkeletonList() {
  return (
    <div className="space-y-2 animate-pulse">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100">
          <div className="w-8 h-8 rounded-md bg-slate-200 flex-shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2.5 bg-slate-200 rounded" style={{ width: `${60 + i * 8}%` }} />
            <div className="h-2 bg-slate-100 rounded w-1/3" />
          </div>
          <div className="w-16 h-6 rounded-full bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

function SkeletonProfile() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-slate-200" />
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-slate-200 rounded w-1/3" />
          <div className="h-3 bg-slate-100 rounded w-1/2" />
          <div className="h-3 bg-slate-100 rounded w-1/4" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="rounded-xl bg-slate-100 h-16" />
        ))}
      </div>
      <div className="space-y-2">
        <div className="h-2.5 bg-slate-100 rounded w-full" />
        <div className="h-2.5 bg-slate-100 rounded w-5/6" />
        <div className="h-2.5 bg-slate-100 rounded w-4/6" />
      </div>
    </div>
  );
}

// ─── Fake async "components" for simulation ───────────────────────────────

function FakeUserCard({ delay }: { delay: number }) {
  const users = [
    { name: "Alex Chen", role: "Senior Engineer", avatar: "AC", color: "bg-orange-500", posts: 142, followers: "2.4k" },
    { name: "Maya Patel", role: "Product Designer", avatar: "MP", color: "bg-violet-500", posts: 87, followers: "1.1k" },
    { name: "Jordan Lee", role: "Data Scientist", avatar: "JL", color: "bg-emerald-500", posts: 63, followers: "890" },
  ];
  const user = users[Math.floor(delay / 1000) % 3];
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-full ${user.color} text-white flex items-center justify-center text-sm font-bold`}>{user.avatar}</div>
        <div>
          <p className="font-bold text-slate-900 text-sm">{user.name}</p>
          <p className="text-xs text-slate-500">{user.role}</p>
        </div>
      </div>
      <div className="flex gap-4 text-center">
        <div><p className="font-black text-slate-900">{user.posts}</p><p className="text-xs text-slate-500">Posts</p></div>
        <div><p className="font-black text-slate-900">{user.followers}</p><p className="text-xs text-slate-500">Followers</p></div>
      </div>
    </div>
  );
}

// ─── Demo 1: Basic Suspense simulation ───────────────────────────────────

function Demo1BasicSuspense() {
  const [key, setKey] = useState(0);
  const [delay, setDelay] = useState(2000);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(true);

  const simulate = () => {
    setLoaded(false);
    setLoading(true);
    setKey(k => k + 1);
    setTimeout(() => {
      setLoading(false);
      setLoaded(true);
    }, delay);
  };

  return (
    <DemoFrame title="Demo 1 — Suspense: fallback while content loads">
      <p className="text-sm text-slate-500 mb-4">
        Suspense shows a <code className="bg-slate-100 px-1 rounded font-mono text-xs">fallback</code> UI while the component or data is loading.
        Click to simulate a lazy-loaded component resolving after a delay.
      </p>
      <div className="flex items-center gap-4 mb-5 flex-wrap">
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-500">Delay:</label>
          <input
            type="range" min={500} max={4000} step={500} value={delay}
            onChange={e => setDelay(Number(e.target.value))}
            className="w-28"
          />
          <span className="text-xs font-mono text-slate-600 w-14">{delay / 1000}s</span>
        </div>
        <button
          onClick={simulate}
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Loading…" : "Simulate load"}
        </button>
      </div>

      {/* Simulated Suspense boundary */}
      <div className="rounded-xl border-2 border-dashed border-orange-200 p-3 mb-3">
        <p className="text-xs text-orange-400 font-semibold mb-2 font-mono">&lt;Suspense fallback=&#123;&lt;SkeletonCard /&gt;&#125;&gt;</p>
        {loading ? <SkeletonCard /> : loaded ? <FakeUserCard key={key} delay={delay} /> : null}
        <p className="text-xs text-orange-400 font-semibold mt-2 font-mono">&lt;/Suspense&gt;</p>
      </div>

      <div className="flex items-center gap-2 mt-2">
        <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${loading ? "bg-amber-400 animate-pulse" : "bg-emerald-400"}`} />
        <span className="text-xs text-slate-500 font-mono">
          {loading ? `Showing fallback… (${delay / 1000}s)` : "Component resolved — showing content"}
        </span>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 2: Multiple boundaries ─────────────────────────────────────────

function Demo2MultipleBoundaries() {
  const [loading, setLoading] = useState<string[]>([]);
  const panels = [
    { id: "profile", label: "User Profile", delay: 1200, skeleton: <SkeletonProfile /> },
    { id: "feed", label: "Activity Feed", delay: 2000, skeleton: <SkeletonList /> },
    { id: "card", label: "Stats Card", delay: 800, skeleton: <SkeletonCard /> },
  ];

  const simulateAll = () => {
    const ids = panels.map(p => p.id);
    setLoading(ids);
    panels.forEach(({ id, delay }) => {
      setTimeout(() => setLoading(l => l.filter(x => x !== id)), delay);
    });
  };

  return (
    <DemoFrame title="Demo 2 — Multiple Suspense boundaries: independent loading">
      <p className="text-sm text-slate-500 mb-4">
        Each section has its own <code className="bg-slate-100 px-1 rounded font-mono text-xs">&lt;Suspense&gt;</code> boundary.
        They resolve independently — fast data shows immediately without waiting for slow data.
      </p>
      <button
        onClick={simulateAll}
        disabled={loading.length > 0}
        className="mb-5 px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading.length > 0 ? `Loading ${loading.length} panel${loading.length > 1 ? "s" : ""}…` : "Simulate all loading"}
      </button>
      <div className="grid grid-cols-3 gap-3">
        {panels.map(({ id, label, delay, skeleton }) => (
          <div key={id} className="rounded-xl border-2 border-dashed border-orange-100 p-2">
            <p className="text-xs text-orange-400 font-mono mb-2 truncate">
              &lt;Suspense&gt; {label}
            </p>
            <div className="min-h-24">
              {loading.includes(id) ? skeleton : (
                <div className="rounded-lg bg-orange-50 border border-orange-200 p-3 flex items-center justify-center min-h-24">
                  <div className="text-center">
                    <p className="text-2xl mb-1">✓</p>
                    <p className="text-xs font-semibold text-orange-700">{label}</p>
                    <p className="text-xs text-orange-500">{delay / 1000}s load</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg bg-slate-900 p-3">
        <p className="text-xs text-orange-300 font-mono whitespace-pre">{`<>
  <Suspense fallback={<ProfileSkeleton />}><UserProfile /></Suspense>
  <Suspense fallback={<FeedSkeleton />}><ActivityFeed /></Suspense>
  <Suspense fallback={<CardSkeleton />}><StatsCard /></Suspense>
</>`}</p>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 3: Nested boundaries ────────────────────────────────────────────

function Demo3NestedBoundaries() {
  const [phase, setPhase] = useState(0);
  // 0 = all loading, 1 = outer done, 2 = inner done

  const simulate = () => {
    setPhase(0);
    setTimeout(() => setPhase(1), 1200);
    setTimeout(() => setPhase(2), 2500);
  };

  return (
    <DemoFrame title="Demo 3 — Nested boundaries: outer shell loads first, then inner content">
      <p className="text-sm text-slate-500 mb-4">
        Nest boundaries to create a loading waterfall: the page shell resolves first,
        then inner components fill in progressively.
      </p>
      <button
        onClick={simulate}
        disabled={phase === 0}
        className="mb-5 px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {phase === 0 ? "Loading…" : "Simulate nested loading"}
      </button>
      <div className="rounded-xl border-2 border-dashed border-orange-300 p-3">
        <p className="text-xs text-orange-400 font-mono mb-2">&lt;Suspense fallback=&#123;&lt;PageSkeleton /&gt;&#125;&gt;</p>
        {phase === 0 ? (
          <div className="animate-pulse space-y-3 py-2">
            <div className="h-8 bg-slate-200 rounded-lg w-1/3" />
            <div className="h-4 bg-slate-100 rounded w-2/3" />
            <div className="h-32 bg-slate-100 rounded-xl" />
          </div>
        ) : (
          <div className="rounded-lg bg-white border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-slate-900">Page shell ✓ resolved at 1.2s</h3>
              <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">Outer done</span>
            </div>
            {/* Inner Suspense */}
            <div className="rounded-xl border-2 border-dashed border-violet-200 p-3">
              <p className="text-xs text-violet-400 font-mono mb-2">&lt;Suspense fallback=&#123;&lt;ContentSkeleton /&gt;&#125;&gt;</p>
              {phase < 2 ? (
                <div className="animate-pulse space-y-2 py-2">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-3 bg-slate-100 rounded" style={{ width: `${80 - i * 15}%` }} />
                  ))}
                </div>
              ) : (
                <div className="rounded-lg bg-violet-50 border border-violet-200 p-3">
                  <p className="text-sm font-semibold text-violet-800">Inner content ✓ resolved at 2.5s</p>
                  <p className="text-xs text-violet-600 mt-1">Nested boundary filled in without re-rendering outer shell.</p>
                </div>
              )}
              <p className="text-xs text-violet-400 font-mono mt-2">&lt;/Suspense&gt;</p>
            </div>
          </div>
        )}
        <p className="text-xs text-orange-400 font-mono mt-2">&lt;/Suspense&gt;</p>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 4: Lazy loading ─────────────────────────────────────────────────

function HeavyChart() {
  return (
    <div className="rounded-xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 p-5">
      <p className="text-xs font-semibold text-orange-600 uppercase tracking-widest mb-3">Lazy-loaded Chart Component</p>
      <div className="flex items-end gap-2 h-24">
        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
          <div
            key={i}
            className="flex-1 bg-orange-400 rounded-t-sm opacity-80 hover:opacity-100 transition-opacity"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <p className="text-xs text-orange-500 mt-2 text-right">Loaded on demand — not in initial bundle</p>
    </div>
  );
}

function Demo4LazyLoading() {
  const [showChart, setShowChart] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const handleLoad = () => {
    if (loaded) { setShowChart(s => !s); return; }
    setLoading(true);
    setShowChart(true);
    setTimeout(() => { setLoading(false); setLoaded(true); }, 1800);
  };

  return (
    <DemoFrame title="Demo 4 — React.lazy(): code-split and load on demand">
      <p className="text-sm text-slate-500 mb-4">
        <code className="bg-slate-100 px-1 rounded font-mono text-xs">React.lazy()</code> splits a component into a separate JS chunk.
        It only downloads when first rendered — reducing your initial bundle size.
      </p>
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <button
          onClick={handleLoad}
          className="px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors"
        >
          {!showChart ? "Load chart component" : showChart && !loaded ? "Loading…" : showChart ? "Hide chart" : "Show chart"}
        </button>
        {loaded && (
          <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
            ✓ Chunk loaded and cached
          </span>
        )}
      </div>
      {showChart && (
        <div className="rounded-xl border-2 border-dashed border-orange-200 p-3">
          <p className="text-xs text-orange-400 font-mono mb-2">
            &lt;Suspense fallback=&#123;&lt;ChartSkeleton /&gt;&#125;&gt;
          </p>
          {loading ? (
            <div className="animate-pulse">
              <div className="h-4 bg-slate-200 rounded w-1/3 mb-3" />
              <div className="flex items-end gap-2 h-24">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="flex-1 bg-slate-200 rounded-t-sm" style={{ height: `${30 + Math.random() * 50}%` }} />
                ))}
              </div>
            </div>
          ) : (
            <HeavyChart />
          )}
          <p className="text-xs text-orange-400 font-mono mt-2">&lt;/Suspense&gt;</p>
        </div>
      )}
    </DemoFrame>
  );
}

// ─── Skeleton pattern gallery ─────────────────────────────────────────────

function SkeletonGallery() {
  return (
    <div className="grid grid-cols-2 gap-4 mb-5">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Card skeleton</p>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <SkeletonCard />
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">List skeleton</p>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <SkeletonList />
        </div>
      </div>
      <div className="col-span-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Profile skeleton</p>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <SkeletonProfile />
        </div>
      </div>
    </div>
  );
}

// ─── How Suspense works diagram ────────────────────────────────────────────

function HowItWorks() {
  const steps = [
    { icon: "🚀", label: "Render", desc: "React renders component tree" },
    { icon: "⏳", label: "Suspend", desc: "Component throws a Promise" },
    { icon: "🎨", label: "Fallback", desc: "Nearest Suspense shows fallback" },
    { icon: "✅", label: "Resolve", desc: "Promise settles — component renders" },
  ];
  return (
    <div className="flex items-start gap-0 mb-5 overflow-x-auto pb-2">
      {steps.map(({ icon, label, desc }, i) => (
        <div key={label} className="flex items-center">
          <div className="flex flex-col items-center min-w-28 px-2">
            <div className="w-12 h-12 rounded-full bg-orange-100 border-2 border-orange-300 flex items-center justify-center text-xl mb-2">
              {icon}
            </div>
            <p className="text-xs font-bold text-slate-800 text-center">{label}</p>
            <p className="text-xs text-slate-500 text-center mt-1 leading-tight">{desc}</p>
          </div>
          {i < steps.length - 1 && (
            <div className="flex-shrink-0 flex items-center mb-6">
              <div className="h-0.5 w-6 bg-orange-300" />
              <span className="text-orange-400 text-xs">▶</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Use cases grid ───────────────────────────────────────────────────────

function UseCaseGrid() {
  const cases = [
    { icon: "📦", title: "Code splitting", desc: "Lazy-load routes and heavy components", tag: "React.lazy()" },
    { icon: "🌐", title: "Data fetching", desc: "With React Query, SWR, or server components", tag: "Async data" },
    { icon: "🖼", title: "Image loading", desc: "Show skeleton until image is decoded", tag: "Media" },
    { icon: "🗺", title: "Route-based splitting", desc: "Each route loaded only when visited", tag: "React Router" },
    { icon: "🔌", title: "Third-party widgets", desc: "Heavy map, chart, or editor libraries", tag: "Heavy libs" },
    { icon: "🔄", title: "Transitions", desc: "useTransition keeps old UI during navigation", tag: "Concurrent" },
  ];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
      {cases.map(({ icon, title, desc, tag }) => (
        <div key={title} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-orange-300 transition-colors">
          <span className="text-2xl">{icon}</span>
          <p className="font-bold text-slate-800 text-sm mt-2">{title}</p>
          <p className="text-xs text-slate-500 mt-1 mb-2">{desc}</p>
          <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 font-semibold">{tag}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────

export default function ReactSuspensePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50/30 to-slate-50">
      {/* Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100 px-3 py-1 rounded-full mb-4">
            React Advanced Series
          </span>
          <h1 className="text-4xl font-black text-slate-900 mb-4 leading-tight">
            Understanding{" "}
            <span className="text-orange-500">Suspense</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Declaratively handle loading states across your component tree. Show meaningful
            fallbacks while data and code load — without callbacks, loading booleans, or useEffect chains.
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
          {["What is Suspense", "How it works", "React.lazy", "Multiple boundaries", "Skeleton UI", "useTransition", "Best practices"].map((s, i, arr) => (
            <span key={s} className="flex items-center gap-1">
              <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-700 font-semibold">{s}</span>
              {i < arr.length - 1 && <span className="text-slate-300 text-sm">›</span>}
            </span>
          ))}
        </div>

        {/* What is Suspense */}
        <Section title="What is Suspense?">
          <p className="text-slate-700 leading-relaxed mb-4">
            Suspense is React's mechanism for <em>declaratively</em> handling asynchronous loading states.
            Instead of manually tracking <code className="bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded text-sm font-mono">isLoading</code> booleans
            and conditionally rendering spinners, you wrap components in a{" "}
            <code className="bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded text-sm font-mono">&lt;Suspense&gt;</code> boundary with a{" "}
            <code className="bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded text-sm font-mono">fallback</code> prop — React takes care of the rest.
          </p>
          <CodeBlock code={`// ❌ Manual loading state — imperative, verbose
function UserProfile() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUser()
      .then(setUser)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage error={error} />;
  return <div>{user.name}</div>;
}

// ✅ With Suspense — declarative, clean
function App() {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <UserProfile />  {/* suspends automatically while data loads */}
    </Suspense>
  );
}`} />
          <Callout type="info">
            Suspense doesn't fetch data itself — it's a boundary that <em>responds</em> to components
            that suspend. Libraries like React Query, SWR, and Next.js server components integrate
            with Suspense so your components can suspend while their data resolves.
          </Callout>
        </Section>

        {/* How it works */}
        <Section title="How Suspense works under the hood">
          <HowItWorks />
          <p className="text-slate-700 leading-relaxed mb-4">
            When a component needs data that isn't ready, it <em>throws a Promise</em>.
            React catches this throw, walks up the component tree to the nearest{" "}
            <code className="bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded text-sm font-mono">&lt;Suspense&gt;</code> boundary,
            renders the <code className="bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded text-sm font-mono">fallback</code>,
            and retries the component when the Promise resolves.
          </p>
          <CodeBlock code={`// How a Suspense-compatible data source works internally
// (simplified — libraries like React Query do this for you)

const cache = new Map();

function fetchWithSuspense(url: string) {
  if (cache.has(url)) {
    const entry = cache.get(url);
    if (entry.status === "success") return entry.data;
    if (entry.status === "error") throw entry.error;
    throw entry.promise; // ← This is what triggers Suspense!
  }

  const promise = fetch(url)
    .then(res => res.json())
    .then(data => { cache.set(url, { status: "success", data }); })
    .catch(err => { cache.set(url, { status: "error", error: err }); });

  cache.set(url, { status: "pending", promise });
  throw promise; // ← React catches this and shows the fallback
}`} />
          <Callout type="tip">
            You almost never implement this yourself. Use{" "}
            <strong>React Query</strong> (<code>suspense: true</code>),{" "}
            <strong>SWR</strong> (<code>suspense: true</code>), or{" "}
            <strong>Next.js Server Components</strong> — they handle the Promise throwing for you.
          </Callout>
        </Section>

        {/* Step 1: Basic usage */}
        <Section step={1} title="Basic usage" subtitle="Wrap any component that might suspend">
          <Demo1BasicSuspense />
          <CodeBlock code={`import { Suspense } from "react";

// The simplest Suspense usage
function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <SlowComponent />
    </Suspense>
  );
}

// Better: a meaningful skeleton fallback
function App() {
  return (
    <Suspense fallback={<UserProfileSkeleton />}>
      <UserProfile userId={123} />
    </Suspense>
  );
}

// Skeleton component — matches the shape of the real content
function UserProfileSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-slate-200" />
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-slate-200 rounded w-1/3" />
          <div className="h-3 bg-slate-100 rounded w-1/2" />
        </div>
      </div>
      <div className="h-3 bg-slate-100 rounded w-full" />
      <div className="h-3 bg-slate-100 rounded w-5/6" />
    </div>
  );
}`} />
        </Section>

        {/* Step 2: React.lazy */}
        <Section step={2} title="React.lazy() — code splitting" subtitle="Load components only when they're needed">
          <p className="text-slate-700 leading-relaxed mb-4">
            <code className="bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded text-sm font-mono">React.lazy()</code> lets you
            import a component dynamically. Bundlers like Vite and webpack split the component into a
            separate chunk — it only downloads when first rendered, reducing your initial bundle.
          </p>
          <Demo4LazyLoading />
          <CodeBlock code={`import { lazy, Suspense } from "react";

// ❌ Eager import — always in the bundle
import HeavyChart from "./HeavyChart";
import AdminPanel from "./AdminPanel";

// ✅ Lazy imports — separate chunks, loaded on demand
const HeavyChart = lazy(() => import("./HeavyChart"));
const AdminPanel = lazy(() => import("./AdminPanel"));

// The component MUST be the default export of the module
// HeavyChart.tsx → export default function HeavyChart() { ... }

function Dashboard() {
  const [showChart, setShowChart] = useState(false);

  return (
    <>
      <button onClick={() => setShowChart(true)}>Load chart</button>

      {showChart && (
        <Suspense fallback={<ChartSkeleton />}>
          <HeavyChart /> {/* downloaded only when showChart is true */}
        </Suspense>
      )}
    </>
  );
}

// ─── Route-based code splitting (React Router v6) ─────────────────────────
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Home    = lazy(() => import("./pages/Home"));
const About   = lazy(() => import("./pages/About"));
const Profile = lazy(() => import("./pages/Profile"));

function App() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/about"   element={<About />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Suspense>
  );
}`} />
        </Section>

        {/* Step 3: Multiple boundaries */}
        <Section step={3} title="Multiple & nested boundaries" subtitle="Granular control over what loads independently">
          <Demo2MultipleBoundaries />
          <Demo3NestedBoundaries />
          <CodeBlock code={`// Multiple independent boundaries — each section loads at its own pace
function Dashboard() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {/* Each has its own fallback — they don't block each other */}
      <Suspense fallback={<ProfileSkeleton />}>
        <UserProfile />        {/* slow: 1.2s */}
      </Suspense>

      <Suspense fallback={<FeedSkeleton />}>
        <ActivityFeed />       {/* slower: 2.0s */}
      </Suspense>

      <Suspense fallback={<CardSkeleton />}>
        <StatsCard />          {/* fast: 0.8s */}
      </Suspense>
    </div>
  );
}

// Nested boundaries — outer shell first, then inner content
function Page() {
  return (
    <Suspense fallback={<FullPageSkeleton />}>   {/* outer */}
      <PageShell>
        <Suspense fallback={<ContentSkeleton />}>  {/* inner */}
          <MainContent />
        </Suspense>
      </PageShell>
    </Suspense>
  );
}`} />
        </Section>

        {/* Step 4: Skeleton UI */}
        <Section step={4} title="Designing skeleton fallbacks" subtitle="Match the shape of real content to reduce layout shift">
          <p className="text-slate-700 leading-relaxed mb-4">
            The best fallback matches the <em>size and shape</em> of the real content. This prevents
            layout shift when content loads and gives users an accurate expectation of what's coming.
            Use <code className="bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded text-sm font-mono">animate-pulse</code> from Tailwind
            to add a breathing shimmer effect.
          </p>
          <SkeletonGallery />
          <CodeBlock code={`// Generic skeleton building blocks
function SkeletonText({ className = "" }: { className?: string }) {
  return <div className={\`h-3 bg-slate-200 rounded animate-pulse \${className}\`} />;
}

function SkeletonAvatar({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-8 h-8", md: "w-10 h-10", lg: "w-16 h-16" };
  return <div className={\`rounded-full bg-slate-200 animate-pulse \${sizes[size]}\`} />;
}

// Match your real component's layout exactly
function UserCardSkeleton() {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <SkeletonAvatar size="md" />
        <div className="flex-1 space-y-1.5">
          <SkeletonText className="w-1/2" />
          <SkeletonText className="w-1/3 h-2" />
        </div>
      </div>
      <div className="space-y-2">
        <SkeletonText className="w-full" />
        <SkeletonText className="w-5/6" />
        <SkeletonText className="w-4/6" />
      </div>
    </div>
  );
}`} />
        </Section>

        {/* Step 5: useTransition */}
        <Section step={5} title="useTransition — smooth navigation" subtitle="Keep old UI visible while new content loads">
          <p className="text-slate-700 leading-relaxed mb-4">
            By default, switching to a suspended component immediately replaces the current UI
            with the fallback. <code className="bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded text-sm font-mono">useTransition</code> lets
            you mark a state update as non-urgent — React keeps the current UI visible (with a{" "}
            <code className="bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded text-sm font-mono">isPending</code> flag) while the next page loads in the background.
          </p>
          <CodeBlock code={`import { useState, useTransition, Suspense } from "react";

function Navigation() {
  const [page, setPage] = useState("home");
  const [isPending, startTransition] = useTransition();

  const navigate = (newPage: string) => {
    // Mark as a transition — React won't replace UI immediately
    startTransition(() => {
      setPage(newPage);
    });
  };

  return (
    <>
      <nav>
        {["home", "profile", "settings"].map(p => (
          <button
            key={p}
            onClick={() => navigate(p)}
            className={\`px-4 py-2 \${isPending ? "opacity-60" : ""}\`}
          >
            {p}
          </button>
        ))}
        {isPending && <span>Loading next page…</span>}
      </nav>

      <Suspense fallback={<PageSkeleton />}>
        {/* Old UI stays until new page resolves */}
        {page === "home"     && <HomePage />}
        {page === "profile"  && <ProfilePage />}
        {page === "settings" && <SettingsPage />}
      </Suspense>
    </>
  );
}`} />
          <Callout type="tip">
            <strong>useTransition vs showing fallback immediately:</strong> Use <code>useTransition</code> for navigation
            between pages where you prefer the old content to stay visible briefly.
            Use immediate suspension (no transition) for initial data loads where there's nothing to show yet.
          </Callout>
        </Section>

        {/* With React Query */}
        <Section title="Suspense with data libraries">
          <p className="text-slate-700 leading-relaxed mb-4">
            The most common real-world use of Suspense is combining it with a data-fetching library.
            React Query and SWR both support Suspense mode — enabling clean, loading-state-free components.
          </p>
          <CodeBlock code={`// ─── With React Query (v5) ────────────────────────────────────────────────
import { useSuspenseQuery } from "@tanstack/react-query";

// Component has ZERO loading state — React Query suspends for you
function UserProfile({ userId }: { userId: number }) {
  const { data: user } = useSuspenseQuery({
    queryKey: ["user", userId],
    queryFn: () => fetch(\`/api/users/\${userId}\`).then(r => r.json()),
  });

  // Always has data here — no null checks needed
  return <div>{user.name}</div>;
}

// Wrap in Suspense (and ErrorBoundary) at the page level
function Page() {
  return (
    <ErrorBoundary fallback={<ErrorUI />}>
      <Suspense fallback={<ProfileSkeleton />}>
        <UserProfile userId={42} />
      </Suspense>
    </ErrorBoundary>
  );
}

// ─── With SWR ──────────────────────────────────────────────────────────────
import useSWR from "swr";

function UserProfile({ userId }: { userId: number }) {
  const { data: user } = useSWR(
    \`/api/users/\${userId}\`,
    fetcher,
    { suspense: true }  // ← Enable Suspense mode
  );

  return <div>{user.name}</div>; // data is always defined
}`} />
        </Section>

        {/* Use cases */}
        <Section title="Use cases for Suspense">
          <UseCaseGrid />
        </Section>

        {/* Common mistakes */}
        <Section title="Common mistakes & fixes">
          <div className="space-y-5">
            {[
              {
                mistake: "Using Suspense without an ErrorBoundary",
                fix: "Suspense handles loading states but not errors. If the Promise rejects, the error bubbles up uncaught. Always pair Suspense with an ErrorBoundary.",
                code: `// ❌ No error handling — rejected Promise = uncaught error
<Suspense fallback={<Skeleton />}>
  <UserProfile />
</Suspense>

// ✅ ErrorBoundary wraps Suspense for complete coverage
<ErrorBoundary fallback={<ErrorCard />}>
  <Suspense fallback={<Skeleton />}>
    <UserProfile />
  </Suspense>
</ErrorBoundary>`,
              },
              {
                mistake: "Placing the Suspense boundary too high",
                fix: "A boundary too high in the tree hides ALL content while any one part loads. Place boundaries as close to the loading component as possible for granular control.",
                code: `// ❌ Whole page disappears while StatsCard loads
<Suspense fallback={<FullPageSkeleton />}>
  <Header />        {/* already loaded — why hide this? */}
  <Sidebar />       {/* already loaded — why hide this? */}
  <StatsCard />     {/* only this needs to load */}
</Suspense>

// ✅ Boundary wraps only what needs to load
<Header />
<Sidebar />
<Suspense fallback={<CardSkeleton />}>
  <StatsCard />
</Suspense>`,
              },
              {
                mistake: "Forgetting React.lazy requires a default export",
                fix: "React.lazy() only works with modules that have a default export. Named exports need to be re-exported or wrapped.",
                code: `// ❌ Named export — lazy() will fail
// HeavyChart.tsx
export function HeavyChart() { ... }  // named export

// React.lazy won't find this
const HeavyChart = lazy(() => import("./HeavyChart")); // ❌

// ✅ Option 1: Use default export
export default function HeavyChart() { ... }

// ✅ Option 2: Re-export as default
const HeavyChart = lazy(() =>
  import("./HeavyChart").then(m => ({ default: m.HeavyChart }))
);`,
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
              <thead className="bg-orange-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-orange-800 text-xs">Scenario</th>
                  <th className="text-left px-4 py-3 font-semibold text-orange-800 text-xs">Solution</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Show skeleton while data loads", "<Suspense fallback={<Skeleton />}>"],
                  ["Load component only when needed", "React.lazy() + Suspense"],
                  ["Split routes into separate chunks", "lazy() each route + one Suspense"],
                  ["Keep old UI during navigation", "useTransition + startTransition"],
                  ["Independent loading sections", "Multiple Suspense boundaries"],
                  ["Handle load + error together", "ErrorBoundary wrapping Suspense"],
                  ["Data fetching that suspends", "React Query useSuspenseQuery / SWR suspense: true"],
                  ["Loading indicator during transition", "isPending from useTransition"],
                ].map(([scenario, solution], i) => (
                  <tr key={scenario} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-2.5 text-slate-700 border-b border-slate-100 text-xs">{scenario}</td>
                    <td className="px-4 py-2.5 border-b border-slate-100">
                      <code className="bg-orange-50 text-orange-800 px-2 py-0.5 rounded text-xs font-mono">{solution}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <div className="border-t border-slate-200 pt-10 mt-8 text-center">
          <p className="text-slate-400 text-sm">
            React Advanced Series · Suspense · React 18 + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}