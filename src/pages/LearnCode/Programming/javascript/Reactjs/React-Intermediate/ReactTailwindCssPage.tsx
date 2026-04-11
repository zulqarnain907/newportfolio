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
    <pre className="overflow-x-auto max-w-full p-4 text-sm leading-relaxed">
        <code className="font-mono text-slate-100 whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}

function Callout({ type, children }: { type: "tip" | "warning" | "info" | "danger"; children: ReactNode }) {
  const s = {
    tip: "bg-emerald-50 border-emerald-400 text-emerald-900",
    warning: "bg-amber-50 border-amber-400 text-amber-900",
    info: "bg-cyan-50 border-cyan-400 text-cyan-900",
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
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-cyan-600 text-white text-sm font-bold mr-3 flex-shrink-0">{step}</span>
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

// ─── Demo 1: Utility class live playground ────────────────────────────────
function UtilityPlayground() {
  const [bg, setBg] = useState("bg-cyan-500");
  const [text, setText] = useState("text-white");
  const [rounded, setRounded] = useState("rounded-xl");
  const [padding, setPadding] = useState("p-6");
  const [shadow, setShadow] = useState("shadow-lg");

  const bgOptions = ["bg-cyan-500", "bg-violet-600", "bg-rose-500", "bg-emerald-500", "bg-amber-400", "bg-slate-800"];
  const textOptions = ["text-white", "text-slate-900", "text-yellow-300"];
  const roundedOptions = ["rounded-none", "rounded-md", "rounded-xl", "rounded-full"];
  const paddingOptions = ["p-2", "p-4", "p-6", "p-10"];
  const shadowOptions = ["shadow-none", "shadow-sm", "shadow-md", "shadow-lg", "shadow-2xl"];

  const classes = `${bg} ${text} ${rounded} ${padding} ${shadow}`;

  return (
    <DemoFrame title="Demo 1 — Utility class playground">
      <p className="text-sm text-slate-500 mb-5">
        Mix utility classes live. Every class does exactly one thing — composing them builds your UI.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {/* Controls */}
        <div className="space-y-3">
          {[
            { label: "Background", value: bg, setter: setBg, options: bgOptions },
            { label: "Text color", value: text, setter: setText, options: textOptions },
            { label: "Border radius", value: rounded, setter: setRounded, options: roundedOptions },
            { label: "Padding", value: padding, setter: setPadding, options: paddingOptions },
            { label: "Shadow", value: shadow, setter: setShadow, options: shadowOptions },
          ].map(({ label, value, setter, options }) => (
            <div key={label}>
              <p className="text-xs font-semibold text-slate-500 mb-1">{label}</p>
              <div className="flex flex-wrap gap-1">
                {options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setter(opt)}
                    className={`text-xs px-2 py-1 rounded-md border font-mono transition-colors ${
                      value === opt
                        ? "bg-cyan-600 text-white border-cyan-600"
                        : "bg-white text-slate-600 border-slate-200 hover:border-cyan-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Preview */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-center flex-1 bg-slate-100 rounded-xl p-4 min-h-32">
            <div className={`${classes} font-semibold text-center`}>
              Hello, Tailwind!
            </div>
          </div>
          <div className="rounded-lg bg-slate-900 p-3">
            <p className="text-xs text-slate-400 font-mono mb-1">Applied classes:</p>
            <p className="text-xs text-cyan-300 font-mono break-all">{classes}</p>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 2: Responsive layout ────────────────────────────────────────────
function ResponsiveDemo() {
  const [viewport, setViewport] = useState<"mobile" | "tablet" | "desktop">("desktop");
  const widths = { 
  mobile: "max-w-xs w-full", 
  tablet: "max-w-md w-full", 
  desktop: "w-full" 
};  

  const cards = [
    { title: "Components", count: "42", icon: "🧩", color: "bg-cyan-50 border-cyan-200" },
    { title: "Pages", count: "8", icon: "📄", color: "bg-violet-50 border-violet-200" },
    { title: "Users", count: "1.2k", icon: "👤", color: "bg-emerald-50 border-emerald-200" },
  ];

  return (
    <DemoFrame title="Demo 2 — Responsive prefixes: sm: md: lg:">
      <p className="text-sm text-slate-500 mb-4">
        Tailwind's responsive system uses prefixes. Simulate different viewport sizes below.
      </p>
      <div className="flex gap-2 mb-5">
        {(["mobile", "tablet", "desktop"] as const).map((v) => (
          <button
            key={v}
            onClick={() => setViewport(v)}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              viewport === v ? "bg-cyan-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {v === "mobile" ? "📱 Mobile" : v === "tablet" ? "💻 Tablet" : "🖥 Desktop"}
          </button>
        ))}
      </div>
      <div className={`${widths[viewport]} mx-auto transition-all duration-300 overflow-hidden`}>
        <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4`}>
          {cards.map(({ title, count, icon, color }) => (
            <div key={title} className={`rounded-xl border p-4 ${color}`}>
              <p className="text-2xl mb-2">{icon}</p>
              <p className="text-2xl font-black text-slate-800">{count}</p>
              <p className="text-sm text-slate-500">{title}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 rounded-lg bg-slate-900 p-3">
        <p className="text-xs text-cyan-300 font-mono">
          {`<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">`}
        </p>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 3: Dark mode ────────────────────────────────────────────────────
function DarkModeDemo() {
  const [dark, setDark] = useState(false);

  return (
    <DemoFrame title="Demo 3 — Dark mode with dark: prefix">
      <p className="text-sm text-slate-500 mb-4">
        Toggle dark mode. Every <code className="bg-slate-100 px-1 rounded font-mono text-xs">dark:</code> class activates when the parent has the <code className="bg-slate-100 px-1 rounded font-mono text-xs">dark</code> class.
      </p>
      <div className={`rounded-xl p-5 transition-colors duration-300 ${dark ? "bg-slate-900" : "bg-white border border-slate-200"}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold text-lg transition-colors ${dark ? "text-white" : "text-slate-900"}`}>
            Dashboard
          </h3>
          <button
            onClick={() => setDark((d) => !d)}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              dark ? "bg-slate-700 text-slate-200 hover:bg-slate-600" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
        <p className={`text-sm mb-4 transition-colors ${dark ? "text-slate-400" : "text-slate-500"}`}>
          This card adapts to dark mode using Tailwind's dark: variant.
        </p>
        <div className="grid grid-cols-3 gap-3">
          {[["Revenue", "$48k", "↑ 12%"], ["Orders", "1,204", "↑ 8%"], ["Returns", "23", "↓ 3%"]].map(([label, val, change]) => (
            <div key={label} className={`rounded-lg p-3 transition-colors ${dark ? "bg-slate-800" : "bg-slate-50 border border-slate-200"}`}>
              <p className={`text-xs mb-1 ${dark ? "text-slate-400" : "text-slate-500"}`}>{label}</p>
              <p className={`font-black text-lg ${dark ? "text-white" : "text-slate-900"}`}>{val}</p>
              <p className={`text-xs font-semibold ${change.startsWith("↑") ? "text-emerald-500" : "text-rose-500"}`}>{change}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 rounded-lg bg-slate-900 p-3">
        <p className="text-xs font-mono text-cyan-300">
          {`<div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">`}
        </p>
      </div>
    </DemoFrame>
  );
}

// ─── Demo 4: Hover / focus states ────────────────────────────────────────
function StateVariantsDemo() {
  return (
    <DemoFrame title="Demo 4 — State variants: hover: focus: active: disabled:">
      <p className="text-sm text-slate-500 mb-5">
        Tailwind handles pseudo-states with prefixes — no custom CSS needed.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Buttons</p>
          <div className="space-y-3">
            <button className="w-full px-4 py-2.5 rounded-xl bg-cyan-600 text-white font-semibold text-sm hover:bg-cyan-700 active:scale-95 transition-all">
              hover:bg-cyan-700 active:scale-95
            </button>
            <button className="w-full px-4 py-2.5 rounded-xl border-2 border-cyan-600 text-cyan-600 font-semibold text-sm hover:bg-cyan-50 active:bg-cyan-100 transition-all">
              hover:bg-cyan-50
            </button>
            <button disabled className="w-full px-4 py-2.5 rounded-xl bg-slate-200 text-slate-400 font-semibold text-sm cursor-not-allowed opacity-60">
              disabled — cursor-not-allowed opacity-60
            </button>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Inputs</p>
          <div className="space-y-3">
            <input
              placeholder="focus:ring-2 focus:ring-cyan-500"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
            />
            <input
              placeholder="focus:border-violet-500"
              className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 text-sm outline-none focus:border-violet-500 transition-all"
            />
            <div className="group flex items-center gap-2 p-3 rounded-xl border border-slate-200 hover:border-cyan-400 hover:bg-cyan-50 transition-all cursor-pointer">
              <span className="text-lg">🔔</span>
              <span className="text-sm text-slate-600 group-hover:text-cyan-700 font-medium transition-colors">group-hover changes child too</span>
            </div>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}

// ─── Spacing scale visual ─────────────────────────────────────────────────
function SpacingScale() {
  const sizes = [
    { cls: "p-1", px: "4px" }, { cls: "p-2", px: "8px" },
    { cls: "p-3", px: "12px" }, { cls: "p-4", px: "16px" },
    { cls: "p-6", px: "24px" }, { cls: "p-8", px: "32px" },
    { cls: "p-10", px: "40px" }, { cls: "p-12", px: "48px" },
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 mb-5">
      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Spacing scale (1 unit = 4px)</p>
      <div className="space-y-2">
        {sizes.map(({ cls, px }) => (
          <div key={cls} className="flex items-center gap-3">
            <span className="font-mono text-xs text-slate-500 w-10">{cls}</span>
            <div className={`${cls} bg-cyan-500 rounded`} style={{ height: 20, display: "inline-block" }} />
            <span className="text-xs text-slate-400">{px}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Installation steps ───────────────────────────────────────────────────
function InstallSteps() {
  const steps = [
    {
      title: "Install Tailwind",
      code: `# With Vite + React
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install -D tailwindcss @tailwindcss/vite`,
      lang: "bash",
    },
    {
      title: "Configure the Vite plugin",
      code: `// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Add this
  ],
});`,
      lang: "ts",
    },
    {
      title: "Add the CSS import",
      code: `/* src/index.css */
@import "tailwindcss";`,
      lang: "css",
    },
    {
      title: "Import in your entry file",
      code: `// src/main.tsx
import "./index.css"; // ← Make sure this is here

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
  ];
  return (
    <div className="space-y-4">
      {steps.map(({ title, code, lang }, i) => (
        <div key={title} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex items-center gap-3 px-4 pt-4 pb-0">
            <span className="w-6 h-6 rounded-full bg-cyan-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
            <p className="font-bold text-slate-800 text-sm">{title}</p>
          </div>
          <CodeBlock code={code} language={lang} />
        </div>
      ))}
    </div>
  );
}

// ─── Cheat sheet ──────────────────────────────────────────────────────────
function CheatSheet() {
  const categories = [
    {
      name: "Layout",
      color: "bg-cyan-50 border-cyan-200",
      header: "text-cyan-700",
      items: [
        ["flex", "display: flex"],
        ["grid", "display: grid"],
        ["hidden", "display: none"],
        ["block", "display: block"],
        ["items-center", "align-items: center"],
        ["justify-between", "justify-content: space-between"],
        ["gap-4", "gap: 16px"],
        ["grid-cols-3", "grid-template-columns: repeat(3, 1fr)"],
      ],
    },
    {
      name: "Spacing",
      color: "bg-violet-50 border-violet-200",
      header: "text-violet-700",
      items: [
        ["p-4", "padding: 16px"],
        ["px-4", "padding-left/right: 16px"],
        ["py-2", "padding-top/bottom: 8px"],
        ["m-4", "margin: 16px"],
        ["mx-auto", "margin-left/right: auto"],
        ["mt-6", "margin-top: 24px"],
        ["space-y-4", "gap between children"],
        ["w-full", "width: 100%"],
      ],
    },
    {
      name: "Typography",
      color: "bg-emerald-50 border-emerald-200",
      header: "text-emerald-700",
      items: [
        ["text-sm", "font-size: 14px"],
        ["text-xl", "font-size: 20px"],
        ["font-bold", "font-weight: 700"],
        ["font-mono", "font-family: monospace"],
        ["text-slate-600", "color: #475569"],
        ["leading-relaxed", "line-height: 1.625"],
        ["tracking-wide", "letter-spacing: 0.025em"],
        ["truncate", "text-overflow: ellipsis"],
      ],
    },
    {
      name: "Visual",
      color: "bg-amber-50 border-amber-200",
      header: "text-amber-700",
      items: [
        ["rounded-xl", "border-radius: 12px"],
        ["border", "border-width: 1px"],
        ["shadow-md", "box-shadow: medium"],
        ["opacity-50", "opacity: 0.5"],
        ["ring-2", "box-shadow ring"],
        ["transition-all", "transition: all 150ms"],
        ["overflow-hidden", "overflow: hidden"],
        ["cursor-pointer", "cursor: pointer"],
      ],
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {categories.map(({ name, color, header, items }) => (
        <div key={name} className={`rounded-xl border p-4 ${color}`}>
          <p className={`font-bold text-sm mb-3 ${header}`}>{name}</p>
          <div className="space-y-1">
            {items.map(([cls, desc]) => (
              <div key={cls} className="flex justify-between items-baseline gap-2">
                <code className="text-xs font-mono text-slate-800 bg-white px-1 py-0.5 rounded">{cls}</code>
                <span className="text-xs text-slate-500 text-right shrink-0">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Tailwind vs CSS-in-JS ────────────────────────────────────────────────
function CompareApproaches() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
      {[
        {
          label: "Traditional CSS / CSS Modules",
          color: "bg-slate-50 border-slate-200",
          header: "text-slate-700",
          pros: ["Full CSS power", "Scoped class names", "Familiar mental model"],
          cons: ["Naming classes is hard", "Unused CSS grows", "Context-switching files"],
        },
        {
          label: "Tailwind CSS",
          color: "bg-cyan-50 border-cyan-200",
          header: "text-cyan-700",
          pros: ["Zero naming overhead", "PurgeCSS — tiny bundles", "Everything co-located", "Consistent design tokens"],
          cons: ["Long className strings", "Learning curve for utilities", "Needs VS Code extension"],
        },
      ].map(({ label, color, header, pros, cons }) => (
        <div key={label} className={`rounded-xl border p-4 ${color}`}>
          <p className={`font-bold text-sm mb-3 ${header}`}>{label}</p>
          <div className="space-y-1 mb-3">
            {pros.map((p) => <p key={p} className="text-xs text-slate-700 flex gap-1.5"><span className="text-emerald-500">✓</span>{p}</p>)}
          </div>
          <div className="space-y-1">
            {cons.map((c) => <p key={c} className="text-xs text-slate-500 flex gap-1.5"><span className="text-rose-400">✗</span>{c}</p>)}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────
export default function ReactTailwindCssPage() {
  return (
    <div className="min-h-screen  bg-gradient-to-br from-slate-50 via-cyan-50/30 to-slate-50">
      {/* Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-cyan-600 bg-cyan-100 px-3 py-1 rounded-full mb-4">
            React Styling Series
          </span>
          <h1 className="text-4xl font-black text-slate-900 mb-4 leading-tight">
            Tailwind CSS{" "}
            <span className="text-cyan-600">with React</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Style your React components using utility classes — no separate CSS files, no naming conflicts,
            and a consistent design system out of the box. Build fast, ship faster.
          </p>
          <div className="flex items-center gap-6 mt-6 text-sm text-slate-500">
            <span>⏱ ~15 min read</span>
            <span>🎨 Beginner–Intermediate</span>
            <span>⚛️ React 18+ · Tailwind v4</span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Pills */}
        <div className="flex items-center gap-1 flex-wrap mb-10">
          {["What is Tailwind", "Installation", "Utility classes", "Responsive", "Dark mode", "States", "Cheat sheet"].map((s, i, arr) => (
            <span key={s} className="flex items-center gap-1">
              <span className="text-xs px-2 py-1 rounded-full bg-cyan-100 text-cyan-700 font-semibold">{s}</span>
              {i < arr.length - 1 && <span className="text-slate-300 text-sm">›</span>}
            </span>
          ))}
        </div>

        {/* What is Tailwind */}
        <Section title="What is Tailwind CSS?">
          <p className="text-slate-700 leading-relaxed mb-4">
            Tailwind CSS is a <em>utility-first</em> CSS framework. Instead of writing custom CSS classes like{" "}
            <code className="bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded text-sm font-mono">.card-title</code>, you compose
            small, single-purpose classes directly in your JSX:{" "}
            <code className="bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded text-sm font-mono">text-xl font-bold text-slate-900</code>.
          </p>
          <CodeBlock code={`{/* Traditional CSS approach */}
<h2 className="card-title">Hello</h2>

{/* Tailwind utility approach — everything in the JSX */}
<h2 className="text-2xl font-bold text-slate-900 mb-2">Hello</h2>`} />
          <CompareApproaches />
          <Callout type="tip">
            Tailwind's PurgeCSS scans your files at build time and removes every unused class.
            Your final CSS bundle is typically under 10 KB — regardless of how many utilities
            exist in the framework.
          </Callout>
        </Section>

        {/* Installation */}
        <Section step={1} title="Installation" subtitle="Set up Tailwind in a Vite + React + TypeScript project">
          <InstallSteps />
          <Callout type="info">
            Using Next.js? Tailwind is included out of the box when you run{" "}
            <code>npx create-next-app</code> — just check "Yes" when prompted. The setup above
            is for a standalone Vite project.
          </Callout>
        </Section>

        {/* Utility Classes */}
        <Section step={2} title="Utility classes" subtitle="One class = one CSS property. Compose them to build anything.">
          <p className="text-slate-700 leading-relaxed mb-4">
            Every Tailwind class maps to a specific CSS property and value. You don't name things —
            you just describe what you want: <code className="bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded text-sm font-mono">text-lg</code> is{" "}
            <code className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-sm font-mono">font-size: 1.125rem</code>,{" "}
            <code className="bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded text-sm font-mono">rounded-xl</code> is{" "}
            <code className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-sm font-mono">border-radius: 12px</code>.
          </p>
          <UtilityPlayground />
          <CodeBlock code={`// A complete card component — zero external CSS
function ProductCard({ name, price, badge }: CardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-bold text-slate-900">{name}</h3>
        {badge && (
          <span className="text-xs px-2 py-1 rounded-full bg-cyan-100 text-cyan-700 font-semibold">
            {badge}
          </span>
        )}
      </div>
      <p className="text-2xl font-black text-cyan-600 mb-4">\${price}</p>
      <button className="w-full py-2.5 rounded-xl bg-cyan-600 text-white font-semibold
                         hover:bg-cyan-700 active:scale-95 transition-all">
        Add to cart
      </button>
    </div>
  );
}`} />
        </Section>

        {/* Spacing scale */}
        <Section step={3} title="The spacing scale" subtitle="Tailwind's consistent 4px grid system">
          <p className="text-slate-700 leading-relaxed mb-4">
            All spacing utilities — padding, margin, gap, width, height — use a scale where{" "}
            <strong>1 unit = 4px</strong>. So <code className="bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded text-sm font-mono">p-4</code> is 16px,{" "}
            <code className="bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded text-sm font-mono">mt-8</code> is 32px, and{" "}
            <code className="bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded text-sm font-mono">gap-6</code> is 24px.
          </p>
          <SpacingScale />
          <CodeBlock code={`{/* Padding — all sides */}
<div className="p-4">   {/* 16px all sides */}
<div className="px-6">  {/* 24px left + right */}
<div className="py-2">  {/* 8px top + bottom */}
<div className="pt-4 pb-8"> {/* top: 16px, bottom: 32px */}

{/* Margin */}
<div className="m-4">      {/* 16px all sides */}
<div className="mx-auto">  {/* center horizontally */}
<div className="mt-6 mb-2"> {/* top: 24px, bottom: 8px */}

{/* Gap in flex/grid */}
<div className="flex gap-4">    {/* 16px between flex children */}
<div className="grid gap-6">    {/* 24px between grid cells */}`} />
        </Section>

        {/* Responsive */}
        <Section step={4} title="Responsive design" subtitle="Mobile-first breakpoints with sm: md: lg: xl: 2xl: prefixes">
          <p className="text-slate-700 leading-relaxed mb-4">
            Tailwind is mobile-first. Classes without a prefix apply to all sizes.
            Prefixed classes apply <em>at that breakpoint and above</em>.
          </p>
          <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto mb-5">
            <table className="w-full min-w-[340px] text-xs sm:text-sm">
              <thead className="bg-cyan-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-2 sm:py-3 font-semibold text-cyan-800 text-xs whitespace-nowrap">Prefix</th>
                  <th className="text-left px-2 sm:px-4 py-2 sm:py-3 font-semibold text-cyan-800 text-xs whitespace-nowrap">Min-width</th>
                  <th className="text-left px-2 sm:px-4 py-2 sm:py-3 font-semibold text-cyan-800 text-xs whitespace-nowrap">Device</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["(none)", "0px", "All — mobile first"],
                  ["sm:", "640px", "Large phones / small tablets"],
                  ["md:", "768px", "Tablets"],
                  ["lg:", "1024px", "Laptops"],
                  ["xl:", "1280px", "Desktops"],
                  ["2xl:", "1536px", "Large screens"],
                ].map(([prefix, min, device], i) => (
                  <tr key={prefix} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-2 sm:px-4 py-2.5 font-mono text-xs text-cyan-700 whitespace-nowrap">{prefix}</td>
                    <td className="px-2 sm:px-4 py-2.5 text-xs text-slate-600 whitespace-nowrap">{min}</td>
                    <td className="px-2 sm:px-4 py-2.5 text-xs text-slate-500 whitespace-nowrap">{device}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ResponsiveDemo />
          <CodeBlock code={`// Mobile first — start with mobile, add larger breakpoints
function Layout() {
  return (
    <div className="
      grid
      grid-cols-1        // mobile: 1 column
      md:grid-cols-2     // tablet: 2 columns
      lg:grid-cols-3     // desktop: 3 columns
      gap-4
      px-4 md:px-8 lg:px-12
    ">
      {/* Text sizing */}
      <h1 className="text-2xl md:text-3xl lg:text-5xl font-black">
        Hello
      </h1>

      {/* Show/hide */}
      <nav className="hidden md:flex gap-4">...</nav>
      <button className="md:hidden">☰ Menu</button>
    </div>
  );
}`} />
        </Section>

        {/* Dark mode */}
        <Section step={5} title="Dark mode" subtitle="Add dark: prefix to any class — one class, two themes">
          <DarkModeDemo />
          <CodeBlock code={`// tailwind.config.ts — enable class-based dark mode
// (In Tailwind v4 this is automatic via CSS media query by default)

// Component using dark: variant
function Card() {
  return (
    <div className="
      bg-white dark:bg-slate-800
      text-slate-900 dark:text-white
      border border-slate-200 dark:border-slate-700
      rounded-2xl p-5
    ">
      <h2 className="font-bold text-lg mb-2">Card title</h2>
      <p className="text-slate-500 dark:text-slate-400">
        This paragraph adapts to dark mode automatically.
      </p>
    </div>
  );
}

// Toggle dark mode by adding/removing "dark" class on <html>
function ThemeToggle() {
  const toggle = () => document.documentElement.classList.toggle("dark");
  return <button onClick={toggle}>Toggle theme</button>;
}`} />
        </Section>

        {/* State variants */}
        <Section step={6} title="State variants" subtitle="hover: focus: active: disabled: group-hover: and more">
          <StateVariantsDemo />
          <CodeBlock code={`// hover, focus, active
<button className="
  bg-cyan-600 text-white
  hover:bg-cyan-700      // on mouse hover
  focus:ring-2 focus:ring-cyan-400  // on keyboard focus
  active:scale-95        // while pressing
  transition-all duration-150
">
  Click me
</button>

// group — parent state affects children
<div className="group flex items-center gap-3 p-4 rounded-xl hover:bg-cyan-50 cursor-pointer">
  <span className="text-slate-500 group-hover:text-cyan-600 transition-colors">🔔</span>
  <p className="text-slate-700 group-hover:text-cyan-800 font-medium">Notifications</p>
</div>

// peer — sibling state affects other siblings
<input type="checkbox" className="peer hidden" id="toggle" />
<label htmlFor="toggle" className="peer-checked:text-cyan-600">
  Toggle me
</label>`} />
        </Section>

        {/* Custom values */}
        <Section title="Arbitrary values & custom tokens" subtitle="When the scale doesn't have what you need">
          <p className="text-slate-700 leading-relaxed mb-4">
            Tailwind lets you use any value with square bracket syntax. You can also define
            custom tokens in <code className="bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded text-sm font-mono">tailwind.config.ts</code> to extend the design system.
          </p>
          <CodeBlock code={`{/* Arbitrary values — use [value] syntax */}
<div className="w-[380px] h-[240px] top-[13px]">
<div className="bg-[#FF6B6B] text-[14px]">
<div className="grid-cols-[1fr_2fr_1fr]">

{/* Custom tokens in tailwind.config.ts */}
// tailwind.config.ts
import type { Config } from "tailwindcss";

export default {
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eff6ff",
          500: "#3b82f6",
          900: "#1e3a8a",
        },
      },
      fontFamily: {
        display: ["Cabinet Grotesk", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
} satisfies Config;

{/* Now use your custom tokens */}
<h1 className="font-display text-brand-900">Hello</h1>
<div className="bg-brand-50 border border-brand-500 rounded-4xl">`} />
        </Section>

        {/* cn() helper */}
        <Section title="Conditional classes with cn()">
          <p className="text-slate-700 leading-relaxed mb-4">
            Combining many classes conditionally can get messy. The{" "}
            <code className="bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded text-sm font-mono">cn()</code> utility (from{" "}
            <code className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-sm font-mono">clsx</code> +{" "}
            <code className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-sm font-mono">tailwind-merge</code>) is the
            community-standard solution. It merges classes and resolves Tailwind conflicts.
          </p>
          <CodeBlock code={`npm install clsx tailwind-merge`} language="bash" />
          <CodeBlock code={`// lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Usage ───────────────────────────────────────────────────
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";

function Button({ variant = "primary", disabled, className, children }: {
  variant?: ButtonVariant;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      disabled={disabled}
      className={cn(
        // Base classes always applied
        "px-4 py-2.5 rounded-xl font-semibold text-sm transition-all",

        // Variant-specific classes
        variant === "primary" && "bg-cyan-600 text-white hover:bg-cyan-700",
        variant === "outline" && "border-2 border-cyan-600 text-cyan-600 hover:bg-cyan-50",
        variant === "ghost"   && "text-slate-600 hover:bg-slate-100",

        // Conditional state
        disabled && "opacity-50 cursor-not-allowed pointer-events-none",

        // Allow parent to override via className prop
        className
      )}
    >
      {children}
    </button>
  );
}`} />
          <Callout type="tip">
            <code>tailwind-merge</code> resolves conflicts: <code>cn("p-4", "p-6")</code> gives{" "}
            <code>"p-6"</code> — the last one wins, just like CSS specificity, without the headache.
          </Callout>
        </Section>

        {/* Cheat sheet */}
        <Section title="Utility class cheat sheet">
          <CheatSheet />
        </Section>

        {/* Common mistakes */}
        <Section title="Common mistakes & fixes">
          <div className="space-y-5">
            {[
              {
                mistake: "Dynamic class names with string interpolation",
                fix: "Tailwind's PurgeCSS scans for complete class names. Interpolated strings like `text-${color}-500` are invisible to the scanner — the class never makes it into the bundle.",
                code: `// ❌ Purged — class never included in bundle
const color = "cyan";
<div className={\`text-\${color}-500\`} />

// ✅ Use complete class names — always safe
const colorMap = {
  cyan: "text-cyan-500",
  rose: "text-rose-500",
  violet: "text-violet-500",
};
<div className={colorMap[color]} />`,
              },
              {
                mistake: "Using style= attribute instead of Tailwind",
                fix: "Tailwind covers the vast majority of CSS. Only fall back to style= for truly dynamic values (e.g. a variable width from user input).",
                code: `// ❌ Unnecessary inline style
<div style={{ display: "flex", alignItems: "center", gap: "16px" }}>

// ✅ Tailwind utilities
<div className="flex items-center gap-4">

// ✅ Acceptable: genuinely dynamic value
<div style={{ width: \`\${progress}%\` }} className="h-2 bg-cyan-500 rounded-full" />`,
              },
              {
                mistake: "Conflicting Tailwind classes",
                fix: "When two classes target the same property (e.g. p-4 and p-6), both are in the DOM but CSS applies whichever comes later in the stylesheet — which is not always the last one you wrote. Use cn() with tailwind-merge to resolve this.",
                code: `// ❌ Conflict — which padding wins? Unpredictable!
<div className=" p-6">

// ✅ Use cn() — tailwind-merge resolves to p-6
import { cn } from "@/lib/utils";
<div className={cn("p-4", isLarge && "p-6")}>`,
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

        <div className="border-t border-slate-200 pt-10 mt-8 text-center">
          <p className="text-slate-400 text-sm">
            React Styling Series · Tailwind CSS · React 18 + TypeScript + Tailwind v4
          </p>
        </div>
      </div>
    </div>
  );
}