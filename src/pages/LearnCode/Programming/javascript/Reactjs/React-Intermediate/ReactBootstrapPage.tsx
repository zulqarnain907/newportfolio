import { useState,  } from "react";
import type {ReactNode} from "react";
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
    info: "bg-indigo-50 border-indigo-400 text-indigo-900",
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
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-bold mr-3 flex-shrink-0">{step}</span>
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

// ─── Demo 1: Grid system ──────────────────────────────────────────────────
function GridDemo() {
  const [cols, setCols] = useState(3);
  const layouts: Record<number, string[]> = {
    1: ["col-12"],
    2: ["col-6", "col-6"],
    3: ["col-4", "col-4", "col-4"],
    4: ["col-3", "col-3", "col-3", "col-3"],
    6: ["col-2", "col-2", "col-2", "col-2", "col-2", "col-2"],
  };
  const colors = ["bg-indigo-100 border-indigo-300 text-indigo-700", "bg-violet-100 border-violet-300 text-violet-700", "bg-sky-100 border-sky-300 text-sky-700", "bg-emerald-100 border-emerald-300 text-emerald-700", "bg-amber-100 border-amber-300 text-amber-700", "bg-rose-100 border-rose-300 text-rose-700"];

  return (
    <DemoFrame title="Demo 1 — Bootstrap 12-column grid">
      <p className="text-sm text-slate-500 mb-4">
        Bootstrap divides each row into 12 columns. <code className="bg-slate-100 px-1 rounded font-mono text-xs">col-4</code> takes 4/12 = ⅓ width.
      </p>
      <div className="flex gap-2 mb-4 flex-wrap">
        {[1, 2, 3, 4, 6].map((n) => (
          <button
            key={n}
            onClick={() => setCols(n)}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${cols === n ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
          >
            {n} col{n > 1 ? "s" : ""}
          </button>
        ))}
      </div>
      {/* Simulated Bootstrap grid */}
      <div className="flex flex-wrap gap-0 -mx-1">
        {layouts[cols].map((cls, i) => {
          const span = parseInt(cls.split("-")[1]);
          const width = `${(span / 12) * 100}%`;
          return (
            <div key={i} style={{ width }} className="px-1">
              <div className={`border rounded-lg py-3 text-center text-xs font-bold ${colors[i % colors.length]}`}>
                .{cls}<br />
                <span className="font-normal opacity-70">{Math.round((span / 12) * 100)}%</span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 rounded-lg bg-slate-900 p-3">
        <p className="text-xs text-indigo-300 font-mono">
          {`<div className="row">\n  ${layouts[cols].map(c => `<div className="${c} col-md-${layouts[cols][0].split("-")[1]}">...</div>`).join("\n  ")}\n</div>`}
        </p>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 2: Button variants ──────────────────────────────────────────────
function ButtonDemo() {
  const variants = [
    { label: "btn-primary", bg: "bg-indigo-600 hover:bg-indigo-700", text: "text-white", border: "border-indigo-600" },
    { label: "btn-secondary", bg: "bg-slate-500 hover:bg-slate-600", text: "text-white", border: "border-slate-500" },
    { label: "btn-success", bg: "bg-emerald-600 hover:bg-emerald-700", text: "text-white", border: "border-emerald-600" },
    { label: "btn-danger", bg: "bg-rose-600 hover:bg-rose-700", text: "text-white", border: "border-rose-600" },
    { label: "btn-warning", bg: "bg-amber-400 hover:bg-amber-500", text: "text-slate-900", border: "border-amber-400" },
    { label: "btn-info", bg: "bg-cyan-500 hover:bg-cyan-600", text: "text-white", border: "border-cyan-500" },
    { label: "btn-light", bg: "bg-slate-100 hover:bg-slate-200", text: "text-slate-800", border: "border-slate-200" },
    { label: "btn-dark", bg: "bg-slate-900 hover:bg-slate-800", text: "text-white", border: "border-slate-900" },
  ];
  const outlines = [
    { label: "btn-outline-primary", text: "text-indigo-600 hover:text-white", bg: "hover:bg-indigo-600", border: "border-indigo-600" },
    { label: "btn-outline-success", text: "text-emerald-600 hover:text-white", bg: "hover:bg-emerald-600", border: "border-emerald-600" },
    { label: "btn-outline-danger", text: "text-rose-600 hover:text-white", bg: "hover:bg-rose-600", border: "border-rose-600" },
    { label: "btn-outline-warning", text: "text-amber-600 hover:text-white", bg: "hover:bg-amber-500", border: "border-amber-500" },
  ];

  return (
    <DemoFrame title="Demo 2 — Bootstrap button variants">
      <p className="text-sm text-slate-500 mb-4">
        Bootstrap provides a semantic button system. Each variant maps to a purpose, not just a color.
      </p>
      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Solid buttons</p>
        <div className="flex flex-wrap gap-2">
          {variants.map(({ label, bg, text, border }) => (
            <button key={label} className={`px-4 py-2 rounded-md text-sm font-medium border transition-colors ${bg} ${text} ${border}`}>
              {label.replace("btn-", "")}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Outline buttons</p>
        <div className="flex flex-wrap gap-2">
          {outlines.map(({ label, text, bg, border }) => (
            <button key={label} className={`px-4 py-2 rounded-md text-sm font-medium border transition-colors bg-transparent ${text} ${bg} ${border}`}>
              {label.replace("btn-outline-", "")}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Sizes</p>
        <div className="flex flex-wrap items-center gap-2">
          <button className="px-3 py-1 rounded text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-700">btn-sm</button>
          <button className="px-4 py-2 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700">btn (default)</button>
          <button className="px-6 py-3 rounded-lg text-base font-medium bg-indigo-600 text-white hover:bg-indigo-700">btn-lg</button>
        </div>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 3: Card ─────────────────────────────────────────────────────────
function CardDemo() {
  const [active, setActive] = useState(0);
  const cards = [
    { title: "Basic card", type: "basic" },
    { title: "Card with header/footer", type: "header" },
    { title: "Horizontal card", type: "horizontal" },
  ];

  return (
    <DemoFrame title="Demo 3 — Bootstrap card component">
      <div className="flex gap-2 mb-5">
        {cards.map(({ title }, i) => (
          <button
            key={title}
            onClick={() => setActive(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${active === i ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
          >
            {title}
          </button>
        ))}
      </div>

      {active === 0 && (
        <div className="border border-slate-200 rounded-xl overflow-hidden max-w-sm">
          <div className="bg-indigo-100 h-36 flex items-center justify-center text-4xl">🖼</div>
          <div className="p-4">
            <h5 className="font-bold text-slate-900 mb-2">Card title</h5>
            <p className="text-sm text-slate-500 mb-4">Quick example text to build on the card title and make up the bulk of the card's content.</p>
            <button className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors">Go somewhere</button>
          </div>
        </div>
      )}

      {active === 1 && (
        <div className="border border-slate-200 rounded-xl overflow-hidden max-w-sm">
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-3">
            <p className="font-semibold text-slate-700 text-sm">Featured</p>
          </div>
          <div className="p-4">
            <h5 className="font-bold text-slate-900 mb-1">Special title treatment</h5>
            <p className="text-sm text-slate-500 mb-3">With supporting text below as a natural lead-in to additional content.</p>
            <button className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors">Go somewhere</button>
          </div>
          <div className="bg-slate-50 border-t border-slate-200 px-4 py-3">
            <p className="text-xs text-slate-400">2 days ago</p>
          </div>
        </div>
      )}

      {active === 2 && (
        <div className="border border-slate-200 rounded-xl overflow-hidden max-w-md flex">
          <div className="bg-indigo-100 w-32 flex-shrink-0 flex items-center justify-center text-4xl">🖼</div>
          <div className="p-4">
            <h5 className="font-bold text-slate-900 mb-1">Card title</h5>
            <p className="text-sm text-slate-500 mb-3">This is a wider card with supporting text below.</p>
            <p className="text-xs text-slate-400">Last updated 3 mins ago</p>
          </div>
        </div>
      )}
    </DemoFrame>
  );
}

// ─── Demo 4: Alert ────────────────────────────────────────────────────────
function AlertDemo() {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const alerts = [
    { type: "success", label: "alert-success", cls: "bg-emerald-50 border-emerald-300 text-emerald-800", msg: "Your changes have been saved successfully." },
    { type: "danger", label: "alert-danger", cls: "bg-rose-50 border-rose-300 text-rose-800", msg: "An error occurred. Please try again." },
    { type: "warning", label: "alert-warning", cls: "bg-amber-50 border-amber-300 text-amber-800", msg: "You have unsaved changes." },
    { type: "info", label: "alert-info", cls: "bg-sky-50 border-sky-300 text-sky-800", msg: "A new software update is available." },
  ];

  return (
    <DemoFrame title="Demo 4 — Bootstrap alerts (dismissible)">
      <div className="flex justify-end mb-3">
        <button
          onClick={() => setDismissed([])}
          className="text-xs px-3 py-1 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 font-semibold transition-colors"
        >
          Reset alerts
        </button>
      </div>
      <div className="space-y-3">
        {alerts.filter(a => !dismissed.includes(a.type)).map(({ type, label, cls, msg }) => (
          <div key={type} className={`flex items-start justify-between px-4 py-3 rounded-lg border ${cls}`}>
            <div>
              <p className="text-xs font-mono font-bold opacity-60 mb-0.5">.{label}</p>
              <p className="text-sm">{msg}</p>
            </div>
            <button
              onClick={() => setDismissed(d => [...d, type])}
              className="ml-4 text-lg font-bold opacity-50 hover:opacity-100 leading-none flex-shrink-0"
            >
              ×
            </button>
          </div>
        ))}
        {dismissed.length === alerts.length && (
          <p className="text-sm text-slate-400 italic text-center py-4">All alerts dismissed. Click Reset to restore.</p>
        )}
      </div>
    </DemoFrame>
  );
}

// ─── Demo 5: Form ─────────────────────────────────────────────────────────
function FormDemo() {
  const [submitted, setSubmitted] = useState(false);
  const [validated, setValidated] = useState(false);
  const [values, setValues] = useState({ email: "", password: "", remember: false });

  const handleSubmit = () => {
    setValidated(true);
    if (values.email && values.password) {
      setSubmitted(true);
      setTimeout(() => { setSubmitted(false); setValidated(false); setValues({ email: "", password: "", remember: false }); }, 2500);
    }
  };

  return (
    <DemoFrame title="Demo 5 — Bootstrap form controls & validation">
      {submitted ? (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-lg px-4 py-3 text-sm font-semibold text-center">
          ✓ Form submitted successfully!
        </div>
      ) : (
        <div className="max-w-sm space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email address</label>
            <input
              type="email"
              value={values.email}
              onChange={e => setValues(v => ({ ...v, email: e.target.value }))}
              placeholder="name@example.com"
              className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-all ${
                validated && !values.email
                  ? "border-rose-400 ring-1 ring-rose-300 bg-rose-50"
                  : "border-slate-200 focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              }`}
            />
            {validated && !values.email && <p className="text-xs text-rose-600 mt-1">Please provide a valid email.</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={values.password}
              onChange={e => setValues(v => ({ ...v, password: e.target.value }))}
              placeholder="••••••••"
              className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-all ${
                validated && !values.password
                  ? "border-rose-400 ring-1 ring-rose-300 bg-rose-50"
                  : "border-slate-200 focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              }`}
            />
            {validated && !values.password && <p className="text-xs text-rose-600 mt-1">Please provide a password.</p>}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="remember"
              checked={values.remember}
              onChange={e => setValues(v => ({ ...v, remember: e.target.checked }))}
              className="w-4 h-4 rounded border-slate-300 text-indigo-600 accent-indigo-600"
            />
            <label htmlFor="remember" className="text-sm text-slate-600">Remember me</label>
          </div>
          <button
            onClick={handleSubmit}
            className="w-full py-2.5 rounded-lg bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 active:scale-95 transition-all"
          >
            Sign in
          </button>
        </div>
      )}
    </DemoFrame>
  );
}

// ─── Demo 6: Navbar ───────────────────────────────────────────────────────
function NavbarDemo() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const links = ["Home", "Features", "Pricing", "About"];

  return (
    <DemoFrame title="Demo 6 — Bootstrap navbar (responsive)">
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        {/* Navbar */}
        <div className="bg-indigo-700 px-4 py-3 flex items-center justify-between">
          <span className="text-white font-bold text-lg">MyApp</span>
          {/* Desktop links */}
          <div className="hidden sm:flex items-center gap-1">
            {links.map(link => (
              <button
                key={link}
                onClick={() => setActive(link)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  active === link ? "bg-indigo-900 text-white" : "text-indigo-200 hover:text-white hover:bg-indigo-600"
                }`}
              >
                {link}
              </button>
            ))}
          </div>
          {/* Mobile toggle */}
          <button
            className="sm:hidden text-white text-xl font-bold px-2"
            onClick={() => setOpen(o => !o)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
        {/* Mobile menu */}
        {open && (
          <div className="sm:hidden bg-indigo-800 px-4 py-2 space-y-1">
            {links.map(link => (
              <button
                key={link}
                onClick={() => { setActive(link); setOpen(false); }}
                className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  active === link ? "bg-indigo-900 text-white" : "text-indigo-200 hover:text-white hover:bg-indigo-600"
                }`}
              >
                {link}
              </button>
            ))}
          </div>
        )}
        {/* Content area */}
        <div className="p-5 bg-white">
          <p className="text-sm text-slate-500">Active page: <strong className="text-slate-800">{active}</strong></p>
        </div>
      </div>
    </DemoFrame>
  );
}

// ─── Bootstrap vs react-bootstrap ────────────────────────────────────────
function ApproachCompare() {
  const approaches = [
    {
      title: "CDN (quick start)",
      color: "bg-slate-50 border-slate-200",
      header: "text-slate-700",
      pros: ["Zero install", "Good for prototypes", "Always latest version"],
      cons: ["No tree-shaking", "Full Bootstrap loaded", "No TypeScript"],
    },
    {
      title: "react-bootstrap",
      color: "bg-indigo-50 border-indigo-200",
      header: "text-indigo-700",
      pros: ["React components", "TypeScript support", "No jQuery needed", "Full API"],
      cons: ["Larger bundle", "Bootstrap JS dependency", "Opinionated structure"],
    },
    {
      title: "bootstrap + CSS only",
      color: "bg-violet-50 border-violet-200",
      header: "text-violet-700",
      pros: ["Minimal JS", "Use Bootstrap classes directly", "Flexible", "Good with Tailwind"],
      cons: ["No JS components", "Manual implementation", "No built-in accessibility"],
    },
  ];
  return (
    <div className="grid grid-cols-3 gap-3 mb-5">
      {approaches.map(({ title, color, header, pros, cons }) => (
        <div key={title} className={`rounded-xl border p-4 ${color}`}>
          <p className={`font-bold text-sm mb-3 ${header}`}>{title}</p>
          <div className="space-y-1 mb-3">
            {pros.map(p => <p key={p} className="text-xs text-slate-700 flex gap-1.5"><span className="text-emerald-500 flex-shrink-0">✓</span>{p}</p>)}
          </div>
          <div className="space-y-1">
            {cons.map(c => <p key={c} className="text-xs text-slate-500 flex gap-1.5"><span className="text-rose-400 flex-shrink-0">✗</span>{c}</p>)}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Spacing utilities table ──────────────────────────────────────────────
function BootstrapUtilities() {
  const categories = [
    {
      name: "Spacing (m- / p-)",
      color: "bg-indigo-50 border-indigo-200",
      header: "text-indigo-700",
      items: [
        ["m-0 to m-5", "margin (0–3rem, steps of 0.25rem)"],
        ["p-0 to p-5", "padding (same scale)"],
        ["mx-auto", "horizontal centering"],
        ["mt-3 mb-4", "top/bottom margin"],
        ["ps-3 pe-3", "padding start/end (RTL-aware)"],
        ["gap-3", "gap in flex/grid"],
      ],
    },
    {
      name: "Display & flex",
      color: "bg-violet-50 border-violet-200",
      header: "text-violet-700",
      items: [
        ["d-flex", "display: flex"],
        ["d-grid", "display: grid"],
        ["d-none", "display: none"],
        ["d-md-block", "responsive display"],
        ["justify-content-between", "justify-content"],
        ["align-items-center", "align-items"],
      ],
    },
    {
      name: "Text & colors",
      color: "bg-emerald-50 border-emerald-200",
      header: "text-emerald-700",
      items: [
        ["text-primary", "Bootstrap blue"],
        ["text-muted", "muted gray"],
        ["text-center", "text-align: center"],
        ["fw-bold", "font-weight: bold"],
        ["fs-4", "font-size (h4 size)"],
        ["text-truncate", "ellipsis overflow"],
      ],
    },
  ];
  return (
    <div className="grid grid-cols-3 gap-3">
      {categories.map(({ name, color, header, items }) => (
        <div key={name} className={`rounded-xl border p-4 ${color}`}>
          <p className={`font-bold text-xs mb-3 ${header} uppercase tracking-wide`}>{name}</p>
          <div className="space-y-1.5">
            {items.map(([cls, desc]) => (
              <div key={cls}>
                <code className="text-xs font-mono text-slate-800 bg-white px-1 py-0.5 rounded block">{cls}</code>
                <span className="text-xs text-slate-500">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────
export default function ReactBootstrapPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-50">
      {/* Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full mb-4">
            React Styling Series
          </span>
          <h1 className="text-4xl font-black text-slate-900 mb-4 leading-tight">
            Bootstrap{" "}
            <span className="text-indigo-600">with React</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Use Bootstrap's battle-tested component system and grid in your React apps.
            Learn the class-based approach, react-bootstrap components, and how to integrate
            Bootstrap without jQuery headaches.
          </p>
          <div className="flex items-center gap-6 mt-6 text-sm text-slate-500">
            <span>⏱ ~15 min read</span>
            <span>🎨 Beginner–Intermediate</span>
            <span>⚛️ React 18+ · Bootstrap 5</span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Pills */}
        <div className="flex items-center gap-1 flex-wrap mb-10">
          {["Setup options", "Installation", "Grid system", "Components", "Forms", "Utilities", "vs Tailwind"].map((s, i, arr) => (
            <span key={s} className="flex items-center gap-1">
              <span className="text-xs px-2 py-1 rounded-full bg-indigo-100 text-indigo-700 font-semibold">{s}</span>
              {i < arr.length - 1 && <span className="text-slate-300 text-sm">›</span>}
            </span>
          ))}
        </div>

        {/* What is Bootstrap */}
        <Section title="What is Bootstrap?">
          <p className="text-slate-700 leading-relaxed mb-4">
            Bootstrap is the world's most popular CSS framework — a comprehensive set of pre-built
            components, a 12-column grid system, and utility classes that cover layout, spacing,
            typography, and colors. Unlike Tailwind (which is utility-only), Bootstrap ships
            complete, opinionated components: navbars, modals, dropdowns, carousels, and more.
          </p>
          <p className="text-slate-700 leading-relaxed mb-5">
            In React projects, Bootstrap 5 dropped jQuery entirely — you can use either plain
            Bootstrap CSS classes in JSX or the{" "}
            <code className="bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded text-sm font-mono">react-bootstrap</code>{" "}
            package, which wraps components with a proper React API.
          </p>
          <Callout type="info">
            Bootstrap 5 requires NO jQuery. Its JS components use vanilla JavaScript internally,
            and <code>react-bootstrap</code> reimplements them entirely in React — no Bootstrap JS bundle needed.
          </Callout>
        </Section>

        {/* Setup options */}
        <Section title="Setup options" subtitle="Three ways to use Bootstrap in a React project">
          <ApproachCompare />
          <Callout type="tip">
            For production React apps, <strong>react-bootstrap</strong> is the recommended approach.
            It gives you React components with proper props, TypeScript types, and accessibility built in —
            without needing Bootstrap's JS bundle.
          </Callout>
        </Section>

        {/* Installation */}
        <Section step={1} title="Installation" subtitle="react-bootstrap — the React-native approach">
          <div className="space-y-4">
            {[
              {
                n: 1,
                title: "Install react-bootstrap and Bootstrap",
                code: `npm install react-bootstrap bootstrap`,
                lang: "bash",
              },
              {
                n: 2,
                title: "Import Bootstrap CSS in your entry file",
                code: `// src/main.tsx
import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
                lang: "tsx",
              },
              {
                n: 3,
                title: "Import and use components",
                code: `// No className needed — react-bootstrap handles it
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function App() {
  return (
    <Container>
      <Row>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Hello Bootstrap</Card.Title>
              <Button variant="primary">Click me</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}`,
                lang: "tsx",
              },
              {
                n: 4,
                title: "Or use Bootstrap CSS classes directly in JSX",
                code: `// className approach — same as writing HTML Bootstrap
function MyComponent() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Hello Bootstrap</h5>
              <button className="btn btn-primary">Click me</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}`,
                lang: "tsx",
              },
            ].map(({ n, title, code, lang }) => (
              <div key={n} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="flex items-center gap-3 px-4 pt-4 pb-0">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{n}</span>
                  <p className="font-bold text-slate-800 text-sm">{title}</p>
                </div>
                <CodeBlock code={code} language={lang} />
              </div>
            ))}
          </div>
        </Section>

        {/* Grid system */}
        <Section step={2} title="The 12-column grid" subtitle="Flexible layouts with Container, Row, and Col">
          <p className="text-slate-700 leading-relaxed mb-4">
            Bootstrap's grid is built on flexbox. Every layout starts with a{" "}
            <code className="bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded text-sm font-mono">Container</code> → <code className="bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded text-sm font-mono">Row</code> → <code className="bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded text-sm font-mono">Col</code> structure.
            Each row has 12 columns — specify how many each column takes.
          </p>
          <GridDemo />
          <CodeBlock code={`import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Layout() {
  return (
    <Container>
      {/* Equal thirds */}
      <Row>
        <Col>⅓ wide</Col>
        <Col>⅓ wide</Col>
        <Col>⅓ wide</Col>
      </Row>

      {/* Specific widths */}
      <Row>
        <Col md={8}>Main content (8/12)</Col>
        <Col md={4}>Sidebar (4/12)</Col>
      </Row>

      {/* Responsive — stack on mobile, side-by-side on md+ */}
      <Row>
        <Col xs={12} md={6} lg={4}>
          Responsive column
        </Col>
        <Col xs={12} md={6} lg={8}>
          Responsive column
        </Col>
      </Row>

      {/* Auto width */}
      <Row>
        <Col xs="auto">Auto width</Col>
        <Col>Fills remaining</Col>
      </Row>
    </Container>
  );
}`} />
        </Section>

        {/* Components */}
        <Section step={3} title="Core components" subtitle="Buttons, cards, alerts, navbars — ready to use">
          <ButtonDemo />
          <CodeBlock code={`import Button from "react-bootstrap/Button";

// Variants — semantic colors
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="success">Success</Button>
<Button variant="danger">Danger</Button>
<Button variant="warning">Warning</Button>
<Button variant="outline-primary">Outline</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>

// States
<Button disabled>Disabled</Button>
<Button active>Active</Button>

// Full width
<Button className="w-100">Full width</Button>`} />
          <CardDemo />
          <CodeBlock code={`import Card from "react-bootstrap/Card";

// Basic card
<Card>
  <Card.Img variant="top" src="image.jpg" />
  <Card.Body>
    <Card.Title>Card title</Card.Title>
    <Card.Text>Some body text for the card.</Card.Text>
    <Button variant="primary">Go somewhere</Button>
  </Card.Body>
</Card>

// Card with header and footer
<Card>
  <Card.Header>Featured</Card.Header>
  <Card.Body>
    <Card.Title>Special title treatment</Card.Title>
    <Button variant="primary">Go somewhere</Button>
  </Card.Body>
  <Card.Footer className="text-muted">2 days ago</Card.Footer>
</Card>`} />
          <AlertDemo />
          <CodeBlock code={`import Alert from "react-bootstrap/Alert";

// Basic alert
<Alert variant="success">Changes saved successfully!</Alert>
<Alert variant="danger">Something went wrong.</Alert>

// Dismissible alert with React state
function DismissibleAlert() {
  const [show, setShow] = useState(true);

  return show ? (
    <Alert variant="warning" onClose={() => setShow(false)} dismissible>
      <Alert.Heading>Warning!</Alert.Heading>
      <p>You have unsaved changes.</p>
    </Alert>
  ) : null;
}`} />
        </Section>

        {/* Navbar */}
        <Section step={4} title="Navbar" subtitle="Responsive navigation with collapse behavior">
          <NavbarDemo />
          <CodeBlock code={`import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";

function AppNavbar() {
  return (
    <Navbar bg="primary" variant="dark" expand="md" sticky="top">
      <Container>
        <Navbar.Brand href="/">MyApp</Navbar.Brand>

        {/* Hamburger toggle — auto-generates for mobile */}
        <Navbar.Toggle aria-controls="main-nav" />

        {/* Collapsible links */}
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link href="/" active>Home</Nav.Link>
            <Nav.Link href="/features">Features</Nav.Link>
            <Nav.Link href="/pricing">Pricing</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link href="/login">Login</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}`} />
        </Section>

        {/* Forms */}
        <Section step={5} title="Forms & validation" subtitle="Form controls, labels, validation states">
          <FormDemo />
          <CodeBlock code={`import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function LoginForm() {
  const [validated, setValidated] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      e.stopPropagation();
    }
    setValidated(true);
  };

  return (
    <Form noValidate validated={validated} onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="email">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="name@example.com" required />
        <Form.Control.Feedback type="invalid">
          Please provide a valid email.
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="password">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" required minLength={8} />
        <Form.Text className="text-muted">
          Must be at least 8 characters.
        </Form.Text>
        <Form.Control.Feedback type="invalid">
          Please provide a password.
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Check type="checkbox" id="remember" label="Remember me" className="mb-3" />

      <Button type="submit" variant="primary" className="w-100">
        Sign in
      </Button>
    </Form>
  );
}`} />
        </Section>

        {/* Utilities */}
        <Section title="Bootstrap utility classes" subtitle="Spacing, display, text, and color utilities">
          <p className="text-slate-700 leading-relaxed mb-4">
            Bootstrap 5 includes a utility API similar to Tailwind — spacing, display,
            flex, text alignment, colors, and more. These work in both the className approach
            and alongside react-bootstrap components.
          </p>
          <BootstrapUtilities />
          <CodeBlock code={`{/* Spacing utilities */}
<div className="mt-3 mb-4 px-5">
<div className="mx-auto" style={{ maxWidth: "600px" }}>

{/* Flex utilities */}
<div className="d-flex align-items-center justify-content-between gap-3">
<div className="d-none d-md-block">Hidden on mobile</div>

{/* Text utilities */}
<p className="text-muted fw-bold fs-5 text-center">
<span className="text-truncate d-block" style={{ maxWidth: "200px" }}>

{/* Background & color */}
<div className="bg-primary text-white p-3 rounded">
<span className="badge bg-success">Active</span>
<span className="badge bg-danger rounded-pill">12</span>`} />
        </Section>

        {/* Bootstrap vs Tailwind */}
        <Section title="Bootstrap vs Tailwind — choosing the right tool">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden mb-5">
            <table className="w-full text-sm">
              <thead className="bg-indigo-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">Aspect</th>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">Bootstrap</th>
                  <th className="text-left px-4 py-3 font-semibold text-cyan-700 text-xs">Tailwind</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Approach", "Component-based classes", "Utility-first classes"],
                  ["Learning curve", "Low — familiar HTML patterns", "Medium — new mental model"],
                  ["Design consistency", "Opinionated (Bootstrap look)", "Your design system"],
                  ["Bundle size", "~30 KB min+gzip", "~5–10 KB (PurgeCSS)"],
                  ["Ready components", "✅ Navbars, modals, dropdowns", "❌ Build from scratch"],
                  ["Customization", "Sass variables / overrides", "Tailwind config + arbitrary"],
                  ["Best for", "Rapid prototyping, admin panels", "Custom design systems"],
                  ["React integration", "react-bootstrap library", "Native className prop"],
                ].map(([aspect, bs, tw], i) => (
                  <tr key={aspect} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-2.5 text-slate-700 border-b border-slate-100 font-medium text-xs">{aspect}</td>
                    <td className="px-4 py-2.5 text-slate-600 border-b border-slate-100 text-xs">{bs}</td>
                    <td className="px-4 py-2.5 text-slate-600 border-b border-slate-100 text-xs">{tw}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Callout type="info">
            You can use both in the same project. A common pattern: Bootstrap for rapid scaffolding
            of complex components (modals, dropdowns, data tables), Tailwind for fine-grained layout
            and custom design work. They don't conflict if imported carefully.
          </Callout>
        </Section>

        {/* Common mistakes */}
        <Section title="Common mistakes & fixes">
          <div className="space-y-5">
            {[
              {
                mistake: "Forgetting to import Bootstrap CSS",
                fix: "react-bootstrap components render the correct HTML structure, but they need Bootstrap CSS for styling. Without the import, components render as unstyled HTML.",
                code: `// ❌ Components render unstyled
import Button from "react-bootstrap/Button";
// Missing: import "bootstrap/dist/css/bootstrap.min.css";

// ✅ Import CSS in your entry file (main.tsx / index.tsx)
import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";`,
              },
              {
                mistake: "Using Bootstrap JS (Popper, dropdowns) alongside React",
                fix: "Bootstrap's vanilla JS manipulates the DOM directly — this conflicts with React's virtual DOM. Use react-bootstrap components instead, which implement all JS behavior in React.",
                code: `// ❌ Bootstrap JS + React = DOM conflicts
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // Don't do this

// ❌ Also wrong — vanilla Bootstrap Dropdown in React
new bootstrap.Dropdown(document.getElementById("myDropdown"));

// ✅ Use react-bootstrap Dropdown instead
import Dropdown from "react-bootstrap/Dropdown";

<Dropdown>
  <Dropdown.Toggle variant="primary">Options</Dropdown.Toggle>
  <Dropdown.Menu>
    <Dropdown.Item href="#">Action</Dropdown.Item>
    <Dropdown.Item href="#">Another action</Dropdown.Item>
  </Dropdown.Menu>
</Dropdown>`,
              },
              {
                mistake: "Nesting Col outside of Row, or Row outside of Container",
                fix: "Bootstrap's grid depends on the three-level Container → Row → Col hierarchy. Skipping a level breaks the negative margin / padding offset system and causes layout issues.",
                code: `// ❌ Col directly in Container — grid gutters break
<Container>
  <Col md={6}>Content</Col>
</Container>

// ❌ Row without Container — horizontal overflow on page
<Row>
  <Col>Content</Col>
</Row>

// ✅ Always: Container → Row → Col
<Container>
  <Row>
    <Col md={6}>Left</Col>
    <Col md={6}>Right</Col>
  </Row>
</Container>`,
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

        {/* Quick ref */}
        <Section title="Quick reference cheat sheet">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-indigo-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">Task</th>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">react-bootstrap</th>
                  <th className="text-left px-4 py-3 font-semibold text-indigo-800 text-xs">CSS class approach</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Primary button", '<Button variant="primary">', '<button className="btn btn-primary">'],
                  ["Success alert", '<Alert variant="success">', '<div className="alert alert-success">'],
                  ["3-column grid", "<Container><Row><Col>", '<div className="row"><div className="col-md-4">'],
                  ["Badge", '<Badge bg="primary">', '<span className="badge bg-primary">'],
                  ["Spinner", '<Spinner animation="border">', '<div className="spinner-border">'],
                  ["Modal", '<Modal show={open}>', "Use react-bootstrap (no JS conflict)"],
                  ["Navbar", "<Navbar expand='md'>", '<nav className="navbar navbar-expand-md">'],
                  ["Form control", "<Form.Control type='email'>", '<input className="form-control">'],
                ].map(([task, rbs, css], i) => (
                  <tr key={task} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-4 py-2.5 text-slate-700 border-b border-slate-100 text-xs font-medium">{task}</td>
                    <td className="px-4 py-2.5 border-b border-slate-100"><code className="bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded text-xs font-mono">{rbs}</code></td>
                    <td className="px-4 py-2.5 border-b border-slate-100"><code className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-xs font-mono">{css}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <div className="border-t border-slate-200 pt-10 mt-8 text-center">
          <p className="text-slate-400 text-sm">
            React Styling Series · Bootstrap 5 · React 18 + TypeScript + react-bootstrap
          </p>
        </div>
      </div>
    </div>
  );
}