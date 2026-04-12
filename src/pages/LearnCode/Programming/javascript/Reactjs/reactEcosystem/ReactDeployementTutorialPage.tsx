import { useState,  } from "react";
import type { ReactNode } from "react";
// ════════════════════════════════════════════════════════════
//  SHARED UI
// ════════════════════════════════════════════════════════════

function CodeBlock({ code, language = "bash" }: { code: string; language?: string }) {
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
  const cfg = {
    tip:     { s: "bg-emerald-50 border-emerald-400 text-emerald-900", icon: "💡", label: "Tip" },
    warning: { s: "bg-amber-50 border-amber-400 text-amber-900",       icon: "⚠️", label: "Watch out" },
    info:    { s: "bg-indigo-50 border-indigo-400 text-indigo-900",    icon: "ℹ️", label: "Note" },
    danger:  { s: "bg-rose-50 border-rose-400 text-rose-900",          icon: "🚫", label: "Avoid" },
  }[type];
  return (
    <div className={`border-l-4 rounded-r-xl px-4 py-3 mb-5 ${cfg.s}`}>
      <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-60">{cfg.icon} {cfg.label}</p>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}

function Section({ title, subtitle, step, accent = "indigo", children }: {
  title: string; subtitle?: string; step?: number; accent?: string; children: ReactNode;
}) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-600", violet: "bg-violet-600", emerald: "bg-emerald-600",
    rose: "bg-rose-600", amber: "bg-amber-500", sky: "bg-sky-600",
  };
  return (
    <section className="mb-14">
      <div className="flex items-center mb-2">
        {step !== undefined && (
          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${colors[accent] ?? "bg-indigo-600"} text-white text-sm font-bold mr-3 flex-shrink-0`}>{step}</span>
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

function Tag({ label, color }: { label: string; color: string }) {
  return <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${color}`}>{label}</span>;
}

// ════════════════════════════════════════════════════════════
//  INTERACTIVE: Platform Picker
// ════════════════════════════════════════════════════════════

const PLATFORMS = [
  {
    id: "vercel",
    name: "Vercel",
    icon: "▲",
    tagline: "Zero-config, instant deploys",
    badge: "Recommended",
    badgeColor: "bg-indigo-100 text-indigo-700",
    iconBg: "bg-black text-white",
    pros: ["Zero config for Vite/CRA/Next.js", "Preview URLs for every PR", "Global CDN edge network", "Free tier is generous", "Analytics & Web Vitals built-in"],
    cons: ["Vendor lock-in for serverless fns", "Build minutes cap on free tier"],
    bestFor: "SPAs, Next.js, any React project",
    freeTier: "100 GB bandwidth, unlimited projects",
  },
  {
    id: "netlify",
    name: "Netlify",
    icon: "◆",
    tagline: "Forms, functions & edge built in",
    badge: "Popular",
    badgeColor: "bg-teal-100 text-teal-700",
    iconBg: "bg-teal-500 text-white",
    pros: ["Drag-and-drop deploy", "Built-in form handling", "Split testing (A/B)", "Identity & auth service", "Edge Functions support"],
    cons: ["Slower cold starts than Vercel", "Build minutes limited on free"],
    bestFor: "SPAs, JAMstack, marketing sites",
    freeTier: "100 GB bandwidth, 300 min/mo builds",
  },
  {
    id: "github-pages",
    name: "GitHub Pages",
    icon: "⬡",
    tagline: "Free hosting from your repo",
    badge: "Free",
    badgeColor: "bg-emerald-100 text-emerald-700",
    iconBg: "bg-slate-800 text-white",
    pros: ["Completely free", "Tight GitHub Actions integration", "Custom domain support", "Zero additional accounts needed"],
    cons: ["Static files only", "No serverless functions", "Requires base path config", "Build config manual setup"],
    bestFor: "Portfolios, docs, open source demos",
    freeTier: "Unlimited — 1 GB storage, 100 GB/mo",
  },
  {
    id: "docker",
    name: "Docker + Cloud",
    icon: "🐳",
    tagline: "Full control, any cloud provider",
    badge: "Advanced",
    badgeColor: "bg-sky-100 text-sky-700",
    iconBg: "bg-sky-600 text-white",
    pros: ["Complete environment control", "Works with AWS/GCP/Azure", "Custom server config (nginx)", "Ideal for monorepos", "Scales to enterprise"],
    cons: ["Most setup required", "You manage infrastructure", "Higher baseline cost"],
    bestFor: "Teams, enterprise, full-stack apps",
    freeTier: "Varies by cloud provider",
  },
];

function PlatformPicker() {
  const [selected, setSelected] = useState("vercel");
  const platform = PLATFORMS.find(p => p.id === selected)!;

  return (
    <DemoFrame title="Platform selector — choose your deployment target">
      <p className="text-sm text-slate-500 mb-5">
        Pick a platform to see its specific deployment steps, pros/cons, and configuration.
      </p>
      <div className="grid grid-cols-4 gap-2 mb-6">
        {PLATFORMS.map(p => (
          <button
            key={p.id}
            onClick={() => setSelected(p.id)}
            className={`rounded-xl border-2 p-3 text-left transition-all ${selected === p.id ? "border-indigo-500 bg-indigo-50" : "border-slate-200 hover:border-indigo-300"}`}
          >
            <div className={`w-8 h-8 rounded-lg ${p.iconBg} flex items-center justify-center text-sm font-bold mb-2`}>{p.icon}</div>
            <p className="font-bold text-slate-800 text-xs">{p.name}</p>
            <p className="text-xs text-slate-500 mt-0.5 leading-tight">{p.tagline}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-8 h-8 rounded-lg ${platform.iconBg} flex items-center justify-center text-sm font-bold flex-shrink-0`}>{platform.icon}</div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-bold text-slate-900">{platform.name}</p>
                <Tag label={platform.badge} color={platform.badgeColor} />
              </div>
              <p className="text-xs text-slate-500">{platform.bestFor}</p>
            </div>
          </div>
          <div className="mb-3">
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-1.5">Strengths</p>
            <ul className="space-y-1">
              {platform.pros.map(p => <li key={p} className="text-xs text-slate-700 flex gap-1.5"><span className="text-emerald-500 flex-shrink-0">✓</span>{p}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-rose-500 uppercase tracking-wide mb-1.5">Limitations</p>
            <ul className="space-y-1">
              {platform.cons.map(c => <li key={c} className="text-xs text-slate-500 flex gap-1.5"><span className="text-rose-400 flex-shrink-0">✗</span>{c}</li>)}
            </ul>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Free tier</p>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 mb-3">
            <p className="text-sm text-slate-700">{platform.freeTier}</p>
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Quick start command</p>
          <div className="rounded-lg bg-slate-900 p-3">
            <p className="text-xs font-mono text-indigo-300">
              {platform.id === "vercel"       && "npx vercel"}
              {platform.id === "netlify"      && "npx netlify-cli deploy"}
              {platform.id === "github-pages" && "npm run deploy"}
              {platform.id === "docker"       && "docker build -t my-app ."}
            </p>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}

// ════════════════════════════════════════════════════════════
//  INTERACTIVE: Build Size Analyser
// ════════════════════════════════════════════════════════════

const BUNDLE_ITEMS = [
  { name: "react + react-dom", size: 42, color: "bg-indigo-500", tip: "Always included. React 18 is ~42 KB gzipped." },
  { name: "react-router-dom", size: 18, color: "bg-violet-500", tip: "Client-side routing. ~18 KB gzipped." },
  { name: "date-fns", size: 12, color: "bg-amber-500", tip: "Only imports what you use — tree-shakeable." },
  { name: "lodash", size: 72, color: "bg-rose-500", tip: "Full lodash is 72 KB! Use lodash-es or cherry-pick." },
  { name: "moment.js", size: 67, color: "bg-rose-600", tip: "Avoid! Moment is not tree-shakeable. Use date-fns instead." },
  { name: "axios", size: 11, color: "bg-emerald-500", tip: "Smaller than you'd think. Or use native fetch." },
  { name: "framer-motion", size: 43, color: "bg-pink-500", tip: "Animation library. Only import what you use." },
  { name: "your app code", size: 22, color: "bg-sky-500", tip: "Your actual component and business logic." },
];

function BundleAnalyser() {
  const [included, setIncluded] = useState<Set<string>>(new Set(["react + react-dom", "react-router-dom", "your app code"]));
  const [hovered, setHovered] = useState<string | null>(null);

  const toggle = (name: string) => {
    if (name === "react + react-dom" || name === "your app code") return;
    setIncluded(s => { const n = new Set(s); n.has(name) ? n.delete(name) : n.add(name); return n; });
  };

  const total = BUNDLE_ITEMS.filter(b => included.has(b.name)).reduce((s, b) => s + b.size, 0);
  const hoveredItem = BUNDLE_ITEMS.find(b => b.name === hovered);

  const grade = total < 80 ? { label: "Excellent", color: "text-emerald-600", bg: "bg-emerald-100" }
    : total < 150 ? { label: "Good",      color: "text-teal-600",    bg: "bg-teal-100" }
    : total < 250 ? { label: "Warning",   color: "text-amber-600",   bg: "bg-amber-100" }
    :               { label: "Too heavy", color: "text-rose-600",    bg: "bg-rose-100" };

  return (
    <DemoFrame title="Interactive bundle size estimator">
      <p className="text-sm text-slate-500 mb-5">
        Toggle dependencies to see how they affect your total gzipped bundle size.
        React core and your app code are always included.
      </p>
      <div className="grid grid-cols-2 gap-5">
        <div className="space-y-2">
          {BUNDLE_ITEMS.map(item => {
            const on = included.has(item.name);
            const locked = item.name === "react + react-dom" || item.name === "your app code";
            return (
              <button
                key={item.name}
                onClick={() => toggle(item.name)}
                onMouseEnter={() => setHovered(item.name)}
                onMouseLeave={() => setHovered(null)}
                disabled={locked}
                className={`w-full flex items-center gap-3 p-2.5 rounded-xl border-2 text-left transition-all ${
                  on ? "border-indigo-300 bg-indigo-50" : "border-slate-200 bg-white opacity-50"
                } ${locked ? "cursor-default" : "cursor-pointer hover:border-indigo-400"}`}
              >
                <div className={`w-3 h-3 rounded-full flex-shrink-0 ${on ? item.color : "bg-slate-300"}`} />
                <span className="text-xs font-semibold text-slate-700 flex-1 truncate">{item.name}</span>
                <span className={`text-xs font-mono font-bold flex-shrink-0 ${item.size > 50 ? "text-rose-600" : item.size > 30 ? "text-amber-600" : "text-emerald-600"}`}>
                  {item.size} KB
                </span>
              </button>
            );
          })}
        </div>
        <div>
          <div className={`rounded-2xl ${grade.bg} border-2 border-current p-5 text-center mb-4`}>
            <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${grade.color} opacity-70`}>Estimated bundle</p>
            <p className={`text-5xl font-black ${grade.color}`}>{total}</p>
            <p className={`text-sm font-semibold ${grade.color}`}>KB gzipped</p>
            <span className={`inline-block mt-2 text-xs px-3 py-1 rounded-full font-bold ${grade.bg} ${grade.color} border border-current`}>{grade.label}</span>
          </div>
          {/* Bar chart */}
          <div className="space-y-1.5 mb-4">
            {BUNDLE_ITEMS.filter(b => included.has(b.name)).map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="text-xs text-slate-500 w-28 truncate flex-shrink-0">{item.name}</span>
                <div className="flex-1 bg-slate-100 rounded-full h-2">
                  <div className={`h-2 rounded-full ${item.color} transition-all`} style={{ width: `${Math.min((item.size / 80) * 100, 100)}%` }} />
                </div>
                <span className="text-xs font-mono text-slate-500 w-12 text-right">{item.size} KB</span>
              </div>
            ))}
          </div>
          {hoveredItem && (
            <div className="rounded-xl bg-slate-800 text-white p-3">
              <p className="text-xs font-bold mb-1">{hoveredItem.name}</p>
              <p className="text-xs text-slate-300">{hoveredItem.tip}</p>
            </div>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}

// ════════════════════════════════════════════════════════════
//  INTERACTIVE: Production Checklist
// ════════════════════════════════════════════════════════════

const CHECKLIST_ITEMS = [
  { id: "build",    category: "Build",       severity: "critical", label: "Production build passes without errors",   detail: "Run `npm run build` locally and fix any TypeScript or lint errors before deploying." },
  { id: "env",      category: "Build",       severity: "critical", label: "Environment variables set on host platform", detail: "Never commit .env files. Set all VITE_* vars in Vercel/Netlify dashboard or CI secrets." },
  { id: "lint",     category: "Build",       severity: "high",     label: "ESLint passes with zero errors",           detail: "Add `eslint --max-warnings 0` to your build script so lint errors block deploys." },
  { id: "404",      category: "Routing",     severity: "critical", label: "SPA 404 fallback configured",              detail: "For SPAs, configure your host to serve index.html for all routes. Otherwise /about returns a real 404." },
  { id: "base",     category: "Routing",     severity: "high",     label: "Base URL set if not deploying to root",   detail: "Set `base` in vite.config.ts if deploying to /my-app/ (e.g., GitHub Pages sub-paths)." },
  { id: "envpfx",   category: "Security",    severity: "critical", label: "No secrets in VITE_* variables",          detail: "VITE_* vars are embedded in the JS bundle — anyone can read them. Never put API secrets here." },
  { id: "https",    category: "Security",    severity: "high",     label: "HTTPS enforced (auto on Vercel/Netlify)",  detail: "Ensure HTTP → HTTPS redirect is on. Most platforms do this automatically." },
  { id: "headers",  category: "Security",    severity: "medium",   label: "Security headers configured",             detail: "Add X-Frame-Options, CSP, and X-Content-Type-Options via netlify.toml or vercel.json." },
  { id: "perf1",    category: "Performance", severity: "high",     label: "Code splitting on all routes",            detail: "Use React.lazy() for each route so users only download code for pages they visit." },
  { id: "perf2",    category: "Performance", severity: "high",     label: "Images optimised (WebP, correct sizing)",  detail: "Convert images to WebP, serve appropriately sized variants, add width/height to prevent CLS." },
  { id: "perf3",    category: "Performance", severity: "medium",   label: "Lighthouse score ≥ 90 on mobile",         detail: "Run Lighthouse in Chrome DevTools. Fix LCP, CLS, and TBT issues before launch." },
  { id: "cache",    category: "Performance", severity: "medium",   label: "Cache headers on static assets",          detail: "Vite outputs hashed filenames — configure `Cache-Control: max-age=31536000` on /assets/*." },
  { id: "errors",   category: "Monitoring",  severity: "high",     label: "Error monitoring connected (Sentry etc.)", detail: "Integrate Sentry or Datadog before launch so you're alerted to real-user errors." },
  { id: "404mon",   category: "Monitoring",  severity: "medium",   label: "404 / broken link audit run",             detail: "Use a link checker tool to find broken internal links before users do." },
  { id: "domain",   category: "Launch",      severity: "high",     label: "Custom domain configured & verified",     detail: "Add your domain in platform settings. Configure A/CNAME records. Wait for DNS propagation." },
  { id: "robots",   category: "Launch",      severity: "medium",   label: "robots.txt present",                      detail: "Add /public/robots.txt. Block /admin and staging routes from indexing." },
  { id: "og",       category: "Launch",      severity: "medium",   label: "Open Graph meta tags on key pages",       detail: "Add og:title, og:description, og:image for proper link previews on social and Slack." },
];

const SEVERITY_CONFIG = {
  critical: { label: "Critical", color: "bg-rose-100 text-rose-700 border-rose-200" },
  high:     { label: "High",     color: "bg-amber-100 text-amber-700 border-amber-200" },
  medium:   { label: "Medium",   color: "bg-sky-100 text-sky-700 border-sky-200" },
};

function ProductionChecklist() {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState<string>("All");

  const toggle = (id: string) => setChecked(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const categories = ["All", ...Array.from(new Set(CHECKLIST_ITEMS.map(i => i.category)))];
  const visible = filter === "All" ? CHECKLIST_ITEMS : CHECKLIST_ITEMS.filter(i => i.category === filter);
  const total = CHECKLIST_ITEMS.length;
  const done  = CHECKLIST_ITEMS.filter(i => checked.has(i.id)).length;
  const criticalLeft = CHECKLIST_ITEMS.filter(i => i.severity === "critical" && !checked.has(i.id)).length;
  const pct = Math.round((done / total) * 100);

  return (
    <DemoFrame title="Production deployment checklist">
      <p className="text-sm text-slate-500 mb-5">
        Work through this before every production release. Critical items block launch — complete them first.
      </p>
      {/* Progress */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-center">
          <p className="text-xs text-indigo-500 font-semibold uppercase tracking-wide mb-1">Progress</p>
          <p className="text-3xl font-black text-indigo-700">{pct}%</p>
          <p className="text-xs text-indigo-500">{done}/{total} done</p>
        </div>
        <div className={`rounded-xl border p-3 text-center ${criticalLeft === 0 ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"}`}>
          <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${criticalLeft === 0 ? "text-emerald-500" : "text-rose-500"}`}>Critical left</p>
          <p className={`text-3xl font-black ${criticalLeft === 0 ? "text-emerald-700" : "text-rose-700"}`}>{criticalLeft}</p>
          <p className={`text-xs ${criticalLeft === 0 ? "text-emerald-500" : "text-rose-500"}`}>{criticalLeft === 0 ? "All clear ✓" : "must fix"}</p>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-1">Launch ready</p>
          <p className="text-3xl font-black text-slate-700">{criticalLeft === 0 && done > 10 ? "✓" : "✗"}</p>
          <p className="text-xs text-slate-500">{criticalLeft === 0 && done > 10 ? "Ship it!" : "Keep going"}</p>
        </div>
      </div>
      {/* Progress bar */}
      <div className="h-2 bg-slate-100 rounded-full mb-5 overflow-hidden">
        <div className="h-full bg-indigo-500 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
      {/* Category filter */}
      <div className="flex gap-2 flex-wrap mb-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors ${filter === cat ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
          >
            {cat}
          </button>
        ))}
        <button onClick={() => setChecked(new Set())} className="ml-auto text-xs px-3 py-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 font-semibold transition-colors">Reset</button>
      </div>
      {/* Items */}
      <div className="space-y-2">
        {visible.map(item => {
          const done = checked.has(item.id);
          const sev  = SEVERITY_CONFIG[item.severity as keyof typeof SEVERITY_CONFIG];
          return (
            <div
              key={item.id}
              onClick={() => toggle(item.id)}
              className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${done ? "bg-slate-50 border-slate-200 opacity-60" : "bg-white border-slate-200 hover:border-indigo-300"}`}
            >
              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${done ? "bg-indigo-600 border-indigo-600" : "border-slate-300"}`}>
                {done && <span className="text-white text-xs font-bold">✓</span>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <p className={`text-sm font-semibold ${done ? "line-through text-slate-400" : "text-slate-800"}`}>{item.label}</p>
                  <span className={`text-xs px-1.5 py-0.5 rounded border font-semibold ${sev.color}`}>{sev.label}</span>
                </div>
                {!done && <p className="text-xs text-slate-500 leading-snug">{item.detail}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </DemoFrame>
  );
}

// ════════════════════════════════════════════════════════════
//  INTERACTIVE: Environment Variables Helper
// ════════════════════════════════════════════════════════════

function EnvVarsDemo() {
  const [vars,] = useState([
    { key: "VITE_API_URL", value: "https://api.example.com", secret: false },
    { key: "VITE_ANALYTICS_ID", value: "G-XXXXXXXX", secret: false },
    { key: "VITE_STRIPE_PK", value: "pk_live_...", secret: false },
    { key: "DB_PASSWORD", value: "super_secret_123", secret: true },
    { key: "STRIPE_SECRET_KEY", value: "sk_live_...", secret: true },
  ]);

  return (
    <DemoFrame title="Environment variables — safe vs. dangerous">
      <p className="text-sm text-slate-500 mb-5">
        <code className="bg-slate-100 px-1 rounded font-mono text-xs">VITE_</code> variables are embedded in your JS bundle at build time — anyone can read them in DevTools.
        Only non-secret, client-safe values belong here.
      </p>
      <div className="space-y-2 mb-5">
        <div className="grid grid-cols-3 gap-2 px-3 py-2">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Variable</p>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Value</p>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Status</p>
        </div>
        {vars.map((v, i) => (
          <div key={i} className={`grid grid-cols-3 gap-2 items-center px-3 py-2.5 rounded-xl border ${v.secret && v.key.startsWith("VITE_") ? "bg-rose-50 border-rose-200" : v.secret ? "bg-slate-50 border-slate-200" : "bg-emerald-50 border-emerald-200"}`}>
            <code className={`text-xs font-mono font-bold truncate ${v.key.startsWith("VITE_") ? "text-indigo-700" : "text-slate-700"}`}>{v.key}</code>
            <code className="text-xs font-mono text-slate-600 truncate">
              {v.secret ? "••••••••••" : v.value}
            </code>
            <div>
              {v.secret && v.key.startsWith("VITE_") ? (
                <div className="flex items-center gap-1">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold border border-rose-200">🚨 EXPOSED!</span>
                </div>
              ) : v.secret ? (
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 font-semibold">Server-only ✓</span>
              ) : (
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold border border-emerald-200">Safe ✓</span>
              )}
            </div>
          </div>
        ))}
      </div>
      <Callout type="danger">
        <strong>VITE_DB_PASSWORD or VITE_STRIPE_SECRET_KEY = disaster.</strong> Even if the value
        looks obscured in your source, Vite embeds it directly in the compiled JavaScript file.
        Open DevTools → Sources on any production site and search — it's there in plain text.
      </Callout>
    </DemoFrame>
  );
}

// ════════════════════════════════════════════════════════════
//  INTERACTIVE: CI/CD Pipeline Visualiser
// ════════════════════════════════════════════════════════════

function CICDVisualiser() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(-1);

  const stages = [
    { icon: "📝", label: "Push to GitHub", desc: "git push origin main", color: "bg-slate-600" },
    { icon: "🔍", label: "Lint & type-check", desc: "eslint + tsc --noEmit", color: "bg-violet-600" },
    { icon: "🧪", label: "Run tests", desc: "vitest run", color: "bg-indigo-600" },
    { icon: "🏗", label: "Production build", desc: "vite build", color: "bg-sky-600" },
    { icon: "📦", label: "Upload artifacts", desc: "dist/ → CDN", color: "bg-teal-600" },
    { icon: "🚀", label: "Deploy to prod", desc: "Go live ✓", color: "bg-emerald-600" },
  ];

  const simulate = () => {
    if (running) return;
    setRunning(true);
    setPhase(-1);
    stages.forEach((_, i) => {
      setTimeout(() => {
        setPhase(i);
        if (i === stages.length - 1) setTimeout(() => setRunning(false), 700);
      }, i * 900 + 300);
    });
  };

  return (
    <DemoFrame title="CI/CD pipeline visualiser — GitHub Actions flow">
      <p className="text-sm text-slate-500 mb-5">
        Every push triggers this automated pipeline. Nothing reaches production without passing all checks.
      </p>
      <button
        onClick={simulate}
        disabled={running}
        className="mb-6 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors"
      >
        {running ? "Pipeline running…" : "▶  Simulate git push"}
      </button>
      <div className="relative">
        {/* Connector line */}
        <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-slate-200" />
        <div className="space-y-3">
          {stages.map((s, i) => {
            const done    = phase >= i;
            const active  = phase === i && running;
            return (
              <div key={s.label} className="flex items-center gap-4 relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg z-10 transition-all duration-500 flex-shrink-0 ${
                  done ? s.color + " text-white scale-105 shadow-md" :
                  active ? "bg-amber-400 text-white animate-pulse scale-110" :
                  "bg-slate-100 text-slate-400"
                }`}>
                  {done && !active ? "✓" : s.icon}
                </div>
                <div className={`flex-1 rounded-xl border px-4 py-3 transition-all duration-300 ${
                  done ? "bg-white border-indigo-200 shadow-sm" :
                  "bg-slate-50 border-slate-200"
                }`}>
                  <div className="flex items-center justify-between">
                    <p className={`text-sm font-bold ${done ? "text-slate-900" : "text-slate-400"}`}>{s.label}</p>
                    {done && <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">Passed</span>}
                    {active && <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-semibold animate-pulse">Running…</span>}
                  </div>
                  <p className={`text-xs font-mono ${done ? "text-slate-500" : "text-slate-300"}`}>{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DemoFrame>
  );
}

// ════════════════════════════════════════════════════════════
//  MAIN PAGE
// ════════════════════════════════════════════════════════════

export default function ReactDeploymentTutorialPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-50">
      {/* Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full mb-4">
            React Production Series
          </span>
          <h1 className="text-4xl font-black text-slate-900 mb-4 leading-tight">
            Deploying React Apps{" "}
            <span className="text-indigo-600">to Production</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            From <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-base">npm run build</code> to live URL —
            every step covered. Vercel, Netlify, GitHub Pages, Docker, environment variables,
            CI/CD pipelines, and the production checklist you'll use on every launch.
          </p>
          <div className="flex items-center gap-6 mt-6 text-sm text-slate-500">
            <span>⏱ ~20 min read</span>
            <span>🚀 Beginner–Intermediate</span>
            <span>⚛️ React 18 + Vite</span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Pills */}
        <div className="flex items-center gap-1 flex-wrap mb-10">
          {["Build process", "Platform picker", "Vercel", "Netlify", "GitHub Pages", "Docker", "Env vars", "CI/CD", "Checklist"].map((s, i, arr) => (
            <span key={s} className="flex items-center gap-1">
              <span className="text-xs px-2 py-1 rounded-full bg-indigo-100 text-indigo-700 font-semibold">{s}</span>
              {i < arr.length - 1 && <span className="text-slate-300 text-sm">›</span>}
            </span>
          ))}
        </div>

        {/* Step 0: The build */}
        <Section step={0} title="Step zero — the production build" subtitle="What `npm run build` actually does" accent="indigo">
          <p className="text-slate-700 leading-relaxed mb-4">
            Before deploying anything, you need a production build. Vite (and CRA) compile,
            tree-shake, minify, and output a static <code className="bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded text-sm font-mono">dist/</code> folder
            that can be served from any static host or CDN.
          </p>
          <CodeBlock code={`# Build for production
npm run build

# Preview the production build locally before deploying
npm run preview

# Output structure
dist/
├── index.html          ← entry point
├── assets/
│   ├── index-Bx3mW1uX.js    ← your app code (hashed filename)
│   ├── vendor-CkJz9p2q.js   ← react + dependencies (hashed)
│   └── index-D3nP7sKw.css   ← styles
└── favicon.ico`} />
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { icon: "🗜", title: "Minification", desc: "Removes whitespace, shortens variable names. Typically 3–5× size reduction." },
              { icon: "🌳", title: "Tree-shaking", desc: "Removes exported code you never import. Keeps your bundle lean." },
              { icon: "#️⃣", title: "Content hashing", desc: "Filenames include a hash so browsers cache aggressively and bust on update." },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="rounded-xl border border-slate-200 bg-white p-4">
                <span className="text-2xl">{icon}</span>
                <p className="font-bold text-slate-800 text-sm mt-2">{title}</p>
                <p className="text-xs text-slate-500 mt-1">{desc}</p>
              </div>
            ))}
          </div>
          <BundleAnalyser />
        </Section>

        {/* Platform picker */}
        <Section title="Choose your deployment platform" subtitle="Each has a different sweet spot — pick based on your project's needs">
          <PlatformPicker />
        </Section>

        {/* Vercel */}
        <Section step={1} title="Deploy to Vercel" subtitle="The fastest zero-config path for React + Vite" accent="indigo">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center text-lg font-bold">▲</div>
            <div>
              <p className="font-bold text-slate-900">Vercel</p>
              <p className="text-xs text-slate-500">Detects Vite automatically — zero config needed</p>
            </div>
            <Tag label="Recommended for most projects" color="bg-indigo-100 text-indigo-700" />
          </div>
          <CodeBlock code={`# Option A: Vercel CLI (fastest)
npm install -g vercel
vercel          # follow prompts — done in ~60 seconds

# Option B: GitHub integration (recommended for teams)
# 1. Push your project to GitHub
# 2. Go to vercel.com → New Project → Import from GitHub
# 3. Select your repo — Vercel auto-detects Vite
# 4. Click Deploy — that's it
# Every git push → auto-deploy with preview URL`} />
          <CodeBlock code={`// vercel.json — optional, for custom config
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options",        "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" }
      ]
    }
  ]
}`} language="json" />
          <Callout type="tip">
            After importing your GitHub repo, Vercel automatically creates a preview deployment
            for every pull request. Share the preview URL with teammates to review changes
            before merging — no staging server needed.
          </Callout>
        </Section>

        {/* Netlify */}
        <Section step={2} title="Deploy to Netlify" subtitle="Great for static sites with built-in form handling and A/B testing" accent="violet">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-teal-500 text-white flex items-center justify-center text-lg font-bold">◆</div>
            <div>
              <p className="font-bold text-slate-900">Netlify</p>
              <p className="text-xs text-slate-500">Git-based deploys with a powerful plugin ecosystem</p>
            </div>
          </div>
          <CodeBlock code={`# Option A: Netlify CLI
npm install -g netlify-cli
netlify login
netlify init     # link to existing site or create new
netlify deploy   # draft deploy (preview)
netlify deploy --prod  # production deploy

# Option B: Drag & drop
# Build locally: npm run build
# Drag your dist/ folder to app.netlify.com/drop`} />
          <CodeBlock code={`# netlify.toml — place in project root
[build]
  command   = "npm run build"
  publish   = "dist"

# SPA routing — serve index.html for all paths
[[redirects]]
  from   = "/*"
  to     = "/index.html"
  status = 200

# Cache static assets forever (Vite hashes filenames)
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

# Security headers
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options        = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy        = "strict-origin-when-cross-origin"`} language="toml" />
        </Section>

        {/* GitHub Pages */}
        <Section step={3} title="Deploy to GitHub Pages" subtitle="Free hosting directly from your repository — great for portfolios and open source" accent="emerald">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center text-lg font-bold">⬡</div>
            <div>
              <p className="font-bold text-slate-900">GitHub Pages</p>
              <p className="text-xs text-slate-500">Free, but requires a little extra config for SPAs</p>
            </div>
          </div>
          <Callout type="warning">
            GitHub Pages serves from <code>username.github.io/repo-name/</code> — not the root.
            You must set <code>base</code> in <code>vite.config.ts</code> or all asset paths will break.
          </Callout>
          <CodeBlock code={`// vite.config.ts — set base to your repo name
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/your-repo-name/",  // ← must match your GitHub repo name
});`} language="ts" />
          <CodeBlock code={`# Install the gh-pages package
npm install --save-dev gh-pages

# Add deploy script to package.json
{
  "scripts": {
    "build":    "vite build",
    "preview":  "vite preview",
    "deploy":   "npm run build && gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/your-repo-name"
}

# Deploy
npm run deploy`} language="json" />
          <CodeBlock code={`# .github/workflows/deploy.yml — auto-deploy on push to main
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - run: npm ci
      - run: npm run build

      - name: Deploy to gh-pages branch
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist`} language="yaml" />
          <Callout type="info">
            GitHub Pages doesn't support server-side routing out of the box. For SPAs, add
            a <code>404.html</code> that copies <code>index.html</code> — or use the{" "}
            <code>spa-github-pages</code> workaround to redirect 404s back to your app.
          </Callout>
        </Section>

        {/* Docker */}
        <Section step={4} title="Deploy with Docker" subtitle="Full control — works with AWS, GCP, Azure, Render, Fly.io, and any VPS" accent="sky">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center text-xl">🐳</div>
            <div>
              <p className="font-bold text-slate-900">Docker + nginx</p>
              <p className="text-xs text-slate-500">Build your app in a container, serve with nginx</p>
            </div>
            <Tag label="Advanced" color="bg-sky-100 text-sky-700" />
          </div>
          <CodeBlock code={`# Dockerfile — multi-stage build
# Stage 1: Build the React app
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci                    # install all deps
COPY . .
RUN npm run build             # outputs to /app/dist

# Stage 2: Serve with nginx (tiny image — ~25 MB total)
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]`} />
          <CodeBlock code={`# nginx.conf — SPA config with gzip and caching
server {
  listen 80;
  root /usr/share/nginx/html;
  index index.html;

  # SPA fallback — all routes serve index.html
  location / {
    try_files $uri $uri/ /index.html;
  }

  # Cache hashed assets forever
  location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
    try_files $uri =404;
  }

  # Gzip compression
  gzip on;
  gzip_types text/plain text/css application/json application/javascript;
  gzip_min_length 1000;

  # Security headers
  add_header X-Frame-Options "DENY";
  add_header X-Content-Type-Options "nosniff";
}`} language="nginx" />
          <CodeBlock code={`# Build and run locally
docker build -t my-react-app .
docker run -p 8080:80 my-react-app
# → http://localhost:8080

# .dockerignore — exclude from build context
node_modules
dist
.env
.env.local
*.log
.git`} />
          <CodeBlock code={`# docker-compose.yml — with HTTPS via Caddy
version: "3.8"
services:
  app:
    build: .
    restart: unless-stopped
    labels:
      - "caddy=my-app.com"
      - "caddy.reverse_proxy={{upstreams 80}}"

  caddy:
    image: lucaslorentz/caddy-docker-proxy:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - caddy_data:/data

volumes:
  caddy_data:`} language="yaml" />
        </Section>

        {/* Environment variables */}
        <Section step={5} title="Environment variables" subtitle="Config that changes between environments — done safely" accent="amber">
          <p className="text-slate-700 leading-relaxed mb-4">
            Vite exposes environment variables prefixed with{" "}
            <code className="bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded text-sm font-mono">VITE_</code> to your client code.
            Everything else is only available at build time (in <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm font-mono">vite.config.ts</code>)
            and stays out of the browser completely.
          </p>
          <EnvVarsDemo />
          <CodeBlock code={`# .env                  ← loaded always
VITE_API_URL=http://localhost:3000

# .env.development       ← loaded in dev only
VITE_API_URL=http://localhost:3000
VITE_DEBUG_MODE=true

# .env.production        ← loaded in production build
VITE_API_URL=https://api.myapp.com
VITE_ANALYTICS_ID=G-XXXXXXXXXX

# .env.local             ← local overrides, never commit
VITE_API_URL=http://localhost:4000  # personal dev override`} />
          <CodeBlock code={`// Reading env vars in your code
const apiUrl = import.meta.env.VITE_API_URL;
const isDev  = import.meta.env.DEV;   // true in development
const isProd = import.meta.env.PROD;  // true in production
const mode   = import.meta.env.MODE;  // "development" | "production"

// TypeScript — add types to vite-env.d.ts
/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_ANALYTICS_ID?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}`} language="ts" />
          <CodeBlock code={`# Setting env vars on each platform

# Vercel — via dashboard or CLI
vercel env add VITE_API_URL production
vercel env add VITE_API_URL preview

# Netlify — via dashboard
# Site settings → Environment variables → Add variable

# GitHub Actions — via repository secrets
# Settings → Secrets → Actions → New repository secret
# Then use in workflow:
env:
  VITE_API_URL: \${{ secrets.VITE_API_URL }}`} language="yaml" />
        </Section>

        {/* CI/CD */}
        <Section step={6} title="CI/CD with GitHub Actions" subtitle="Automate testing, building, and deploying on every push" accent="indigo">
          <CICDVisualiser />
          <CodeBlock code={`# .github/workflows/ci.yml
name: CI / Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  # ── Run on every push and PR ───────────────────────────────
  ci:
    name: Lint, type-check & test
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Lint (zero warnings allowed)
        run: npx eslint . --max-warnings 0

      - name: Type check
        run: npx tsc --noEmit

      - name: Unit tests
        run: npx vitest run --coverage

      - name: Production build
        run: npm run build
        env:
          VITE_API_URL: \${{ secrets.VITE_API_URL }}

  # ── Deploy only on main branch push ───────────────────────
  deploy:
    name: Deploy to Vercel
    needs: ci               # only runs if ci job passes
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token:   \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id:  \${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: \${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: "--prod"`} language="yaml" />
          <Callout type="tip">
            Add <code>npm ci</code> (not <code>npm install</code>) in CI — it's faster, uses the
            lockfile exactly, and fails if <code>package-lock.json</code> is out of sync with{" "}
            <code>package.json</code>. This catches dependency drift before it reaches production.
          </Callout>
        </Section>

        {/* Custom domain */}
        <Section step={7} title="Custom domains & HTTPS" subtitle="Point your domain to your deployment" accent="violet">
          <CodeBlock code={`# DNS configuration — what to add at your registrar
# (Namecheap, GoDaddy, Cloudflare, etc.)

# Apex domain (myapp.com) — use A record or ALIAS
Type: A
Name: @
Value: 76.76.21.21        ← Vercel's IP (check their docs for current)
TTL:  3600

# www subdomain — use CNAME
Type: CNAME
Name: www
Value: cname.vercel-dns.com.
TTL:  3600

# Netlify — similar pattern
Type: CNAME
Name: www
Value: your-site.netlify.app.

# Verification — check DNS propagation
npx dns-lookup myapp.com A
# or: https://dnschecker.org`} />
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden mb-5">
            <table className="w-full text-sm">
              <thead className="bg-indigo-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">Platform</th>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">Custom domain</th>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">HTTPS</th>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">Setup</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Vercel", "✅ Free", "✅ Auto TLS", "Add domain in dashboard → update DNS"],
                  ["Netlify", "✅ Free", "✅ Auto TLS", "Site settings → Domain management"],
                  ["GitHub Pages", "✅ Free", "✅ After config", "Settings → Pages → Custom domain"],
                  ["Docker / VPS", "✅ Your setup", "⚙️ Configure nginx + certbot", "Let's Encrypt via certbot or Caddy"],
                ].map(([platform, domain, https, setup], i) => (
                  <tr key={platform} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-2.5 text-sm font-semibold text-slate-800 border-b border-slate-100">{platform}</td>
                    <td className="px-4 py-2.5 text-sm text-slate-600 border-b border-slate-100">{domain}</td>
                    <td className="px-4 py-2.5 text-sm text-slate-600 border-b border-slate-100">{https}</td>
                    <td className="px-4 py-2.5 text-xs text-slate-500 border-b border-slate-100">{setup}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Performance */}
        <Section title="Performance for production" subtitle="Optimisations that matter before you go live">
          <CodeBlock code={`// vite.config.ts — production optimisations
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  build: {
    // Split vendor chunk so react/react-dom cache separately from app code
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          router: ["react-router-dom"],
        },
      },
    },
    // Warn when any chunk exceeds 500 KB
    chunkSizeWarningLimit: 500,
    // Generate source maps for error monitoring (Sentry etc.)
    sourcemap: true,
  },

  // Path aliases — cleaner imports
  resolve: {
    alias: { "@": "/src" },
  },
});`} language="ts" />
          <CodeBlock code={`// Route-based code splitting — most impactful optimisation
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Each route = separate chunk, loaded only when visited
const Home      = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Settings  = lazy(() => import("./pages/Settings"));
const Admin     = lazy(() => import("./pages/Admin")); // 80 KB only for admins!

function App() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings"  element={<Settings />} />
        <Route path="/admin"     element={<Admin />} />
      </Routes>
    </Suspense>
  );
}`} language="tsx" />
        </Section>

        {/* Production checklist */}
        <Section title="Production launch checklist" subtitle="Run through every item before you hit deploy">
          <ProductionChecklist />
        </Section>

        {/* Common mistakes */}
        <Section title="Common deployment mistakes & fixes">
          <div className="space-y-5">
            {[
              {
                mistake: "Blank page after deploy — SPA routing not configured",
                fix: "React Router handles routing in the browser. When a user hits /dashboard directly, the server looks for a real /dashboard file, finds nothing, and returns 404. Configure your host to always serve index.html.",
                code: `# Vercel — vercel.json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }

# Netlify — netlify.toml
[[redirects]]
  from = "/*"
  to   = "/index.html"
  status = 200

# nginx
location / {
  try_files $uri $uri/ /index.html;
}

# GitHub Pages — add a 404.html that copies index.html
cp dist/index.html dist/404.html`,
              },
              {
                mistake: "Environment variables missing in production",
                fix: "Variables in your local .env file don't automatically exist in production. You must add them to your platform's environment settings. The build will succeed but `import.meta.env.VITE_API_URL` will be `undefined`.",
                code: `# Common symptom: API calls fail, app is blank, or you see "undefined"

# Vercel: Settings → Environment Variables → Add
# Netlify: Site settings → Build & deploy → Environment

# Verify they're set by adding a build-time check
// vite.config.ts — fail fast if required vars are missing
export default defineConfig({
  plugins: [react()],
  define: {
    // Throw at build time if missing
    __API_URL__: JSON.stringify(
      process.env.VITE_API_URL ?? (() => { throw new Error("VITE_API_URL is not set"); })()
    ),
  },
});`,
              },
              {
                mistake: "Committing .env files to Git",
                fix: "Your .env file contains sensitive values. Once committed, they're in Git history forever — even if you delete them later. Always add .env to .gitignore before your first commit.",
                code: `# .gitignore — these must be present
.env
.env.local
.env.*.local

# If you already committed .env by accident:
git rm --cached .env         # remove from git tracking
git commit -m "Remove .env from tracking"
# Then rotate all secrets that were exposed!

# Verify nothing sensitive is tracked:
git ls-files | grep .env     # should return nothing`,
              },
              {
                mistake: "Missing base path for GitHub Pages sub-path deployment",
                fix: "GitHub Pages deploys to username.github.io/repo-name/ — not the root. Without setting base, all JS/CSS asset URLs point to the wrong path and the app loads as a blank page.",
                code: `// vite.config.ts — set base for GitHub Pages
export default defineConfig({
  base: "/your-repo-name/",  // ← must match your GitHub repo name exactly

  // If deploying to root (custom domain): leave base as "/"
  // base: "/",              ← default, explicit for clarity
});

// Also update React Router's basename prop:
<BrowserRouter basename="/your-repo-name">
  <App />
</BrowserRouter>`,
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
              <thead className="bg-indigo-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">Task</th>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">Command / Config</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Build for production",       "npm run build"],
                  ["Preview build locally",      "npm run preview"],
                  ["Deploy to Vercel (CLI)",     "npx vercel"],
                  ["Deploy to Netlify (CLI)",    "npx netlify-cli deploy --prod"],
                  ["Deploy to GitHub Pages",     "npm run deploy (with gh-pages)"],
                  ["Build Docker image",         "docker build -t my-app ."],
                  ["Read env var in code",       "import.meta.env.VITE_MY_VAR"],
                  ["SPA routing — Vercel",       "vercel.json rewrites: /* → /index.html"],
                  ["SPA routing — Netlify",      "netlify.toml [[redirects]] /* → /index.html 200"],
                  ["SPA routing — nginx",        "try_files $uri $uri/ /index.html"],
                  ["GitHub Pages base path",     "base: '/repo-name/' in vite.config.ts"],
                  ["Split vendor chunk",         "manualChunks: { vendor: ['react','react-dom'] }"],
                  ["Analyse bundle size",        "npx vite-bundle-visualizer"],
                  ["Check DNS propagation",      "npx dns-lookup myapp.com A"],
                ].map(([task, cmd], i) => (
                  <tr key={task} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-2.5 text-slate-700 border-b border-slate-100 text-xs font-medium">{task}</td>
                    <td className="px-4 py-2.5 border-b border-slate-100">
                      <code className="bg-indigo-50 text-indigo-800 px-1.5 py-0.5 rounded text-xs font-mono">{cmd}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <div className="border-t border-slate-200 pt-10 mt-8 text-center">
          <p className="text-slate-400 text-sm">
            React Production Series · Deployment · React 18 + Vite + TypeScript
          </p>
        </div>
      </div>
    </div>
  );
}