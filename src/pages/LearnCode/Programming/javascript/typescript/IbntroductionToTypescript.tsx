import { useState } from "react";
import {  Menu, X, ChevronRight, Copy, Check, BookOpen, Terminal, Zap, Shield, Layers } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface SidebarItem {
  label: string;
  icon?: React.ReactNode;
}

interface SidebarSection {
  title: string;
  items: SidebarItem[];
}

// ─── CodeBlock ────────────────────────────────────────────────────────────────
const CodeBlock = ({ code, language = "typescript" }: { code: string; language?: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-5 rounded-xl overflow-hidden border border-slate-700 shadow-lg">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-3 text-xs text-slate-400 font-mono uppercase tracking-widest">{language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2 py-1 rounded hover:bg-slate-700"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code area */}
      <div className="bg-[#0d1117] p-5 overflow-x-auto">
        <pre className="text-sm font-mono leading-relaxed">
          <code className="text-slate-200 whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Try it button */}
      <div className="bg-slate-800 px-4 py-2 flex justify-end border-t border-slate-700">
        <button className="text-xs bg-[#04AA6D] hover:bg-[#038f5c] text-white px-4 py-1.5 rounded-md font-semibold transition-colors flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5" />
          Try it Yourself »
        </button>
      </div>
    </div>
  );
};

// ─── Callout ──────────────────────────────────────────────────────────────────
const Callout = ({ type = "note", children }: { type?: "note" | "tip" | "warning"; children: React.ReactNode }) => {
  const styles = {
    note:    { bg: "bg-blue-50 border-blue-400",   icon: "💡", label: "Note",    text: "text-blue-800" },
    tip:     { bg: "bg-green-50 border-green-400",  icon: "✅", label: "Tip",     text: "text-green-800" },
    warning: { bg: "bg-yellow-50 border-yellow-400", icon: "⚠️", label: "Warning", text: "text-yellow-800" },
  };
  const s = styles[type];
  return (
    <div className={`my-5 border-l-4 rounded-r-xl p-4 ${s.bg}`}>
      <p className={`text-sm font-bold mb-1 ${s.text}`}>{s.icon} {s.label}</p>
      <div className={`text-sm ${s.text} leading-relaxed`}>{children}</div>
    </div>
  );
};

// ─── Section ──────────────────────────────────────────────────────────────────
const Section = ({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) => (
  <section id={id} className="mb-12 scroll-mt-24">
    <h2 className="text-2xl font-bold mb-4 text-slate-800 flex items-center gap-2">
      <span className="w-1 h-7 rounded-full bg-[#04AA6D] inline-block" />
      {title}
    </h2>
    <div className="text-slate-600 leading-8">{children}</div>
  </section>
);

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const Sidebar = ({
  sections,
  isOpen,
  onClose,
  activeItem,
  onItemClick,
}: {
  sections: SidebarSection[];
  isOpen: boolean;
  onClose: () => void;
  activeItem: string;
  onItemClick: (item: string) => void;
}) => (
  <aside
    className={`
      fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-200 z-40 pt-20 pb-6 overflow-y-auto
      transform transition-transform duration-300 ease-in-out shadow-xl
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
      lg:translate-x-0 lg:shadow-none
    `}
  >
    {/* Close btn (mobile) */}
    <button onClick={onClose} className="absolute top-4 right-4 lg:hidden text-slate-400 hover:text-slate-700">
      <X className="w-5 h-5" />
    </button>

    {sections.map((sec) => (
      <div key={sec.title} className="mb-4">
        <p className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-slate-400">{sec.title}</p>
        <ul>
          {sec.items.map((item) => (
            <li key={item.label}>
              <button
                onClick={() => { onItemClick(item.label); onClose(); }}
                className={`
                  w-full text-left px-5 py-2.5 text-sm flex items-center gap-2 transition-all duration-150
                  ${activeItem === item.label
                    ? "bg-[#04AA6D] text-white font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}
                `}
              >
                <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 transition-transform ${activeItem === item.label ? "rotate-90" : ""}`} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </aside>
);

// ─── Main Feature Cards ────────────────────────────────────────────────────────
const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="flex-1 min-w-[160px] bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
    <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center mb-3 text-[#04AA6D]">{icon}</div>
    <h4 className="font-bold text-slate-800 mb-1">{title}</h4>
    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
  </div>
);

// ─── Page ─────────────────────────────────────────────────────────────────────
const IntroductionToTypescript = () => {
  const sidebarSections: SidebarSection[] = [
    {
      title: "TypeScript Tutorial",
      items: [
        { label: "TS Introduction" },
        { label: "TS Get Started" },
        { label: "TS Simple Types" },
        { label: "TS Special Types" },
        { label: "TS Arrays" },
        { label: "TS Tuples" },
        { label: "TS Object Types" },
        { label: "TS Enums" },
        { label: "TS Functions" },
        { label: "TS Casting" },
        { label: "TS Classes" },
        { label: "TS Interfaces" },
        { label: "TS Generics" },
      ],
    },
  ];

  const [activeItem, setActiveItem] = useState("TS Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const tableOfContents = [
    "What is TypeScript?",
    "Why Use TypeScript?",
    "Installation",
    "Your First Program",
    "Basic Types",
    "Functions with Types",
    "Interfaces",
    "Advantages",
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <Sidebar
        sections={sidebarSections}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={setActiveItem}
      />

      {/* Mobile toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-6 right-6 lg:hidden z-50 p-3.5 bg-[#04AA6D] text-white rounded-full shadow-xl hover:scale-105 active:scale-95 transition-transform"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Main content */}
      <main className="lg:ml-64 px-5 lg:px-12 xl:px-20 pt-10 pb-20 max-w-5xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
          <span className="hover:text-[#04AA6D] cursor-pointer transition-colors">Home</span>
          <ChevronRight className="w-3 h-3" />
          <span className="hover:text-[#04AA6D] cursor-pointer transition-colors">TypeScript</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 font-medium">Introduction</span>
        </nav>

        {/* Hero */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <span className="text-white font-black text-sm">TS</span>
            </div>
            <span className="text-xs uppercase tracking-widest font-semibold text-[#04AA6D] bg-green-50 px-3 py-1 rounded-full">Tutorial</span>
          </div>

          <h1 className="text-4xl font-black text-slate-900 mb-3 leading-tight">
            TypeScript <span className="text-[#04AA6D]">Introduction</span>
          </h1>

          <p className="text-lg text-slate-500 leading-relaxed max-w-2xl">
            TypeScript is a strongly typed superset of JavaScript developed by Microsoft. It adds static typing to JavaScript, helping you write more predictable, maintainable code.
          </p>

          {/* Quick nav */}
          <div className="mt-6 flex flex-wrap gap-2">
            {tableOfContents.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-xs text-slate-500 hover:text-[#04AA6D] hover:bg-green-50 border border-slate-200 rounded-full px-3 py-1 transition-all">
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* Feature cards */}
        <div className="flex flex-wrap gap-4 mb-10">
          <FeatureCard icon={<Shield className="w-5 h-5" />} title="Type Safety"    desc="Catch bugs before they happen with compile-time checks." />
          <FeatureCard icon={<Zap className="w-5 h-5" />}    title="Productivity"   desc="Rich IntelliSense and auto-complete in your editor." />
          <FeatureCard icon={<Layers className="w-5 h-5" />} title="Scalability"    desc="Built for large codebases and team collaboration." />
          <FeatureCard icon={<BookOpen className="w-5 h-5" />} title="JavaScript+"  desc="Any valid JS is valid TS — learn incrementally." />
        </div>

        {/* ── What is TypeScript ── */}
        <Section title="What is TypeScript?" id="what-is-typescript?">
          <p>
            TypeScript is an open-source language built and maintained by <strong className="text-slate-800">Microsoft</strong>. It is a superset of JavaScript, meaning any valid JavaScript code also runs as TypeScript.
          </p>
          <p className="mt-3">
            TypeScript compiles down to plain JavaScript, so it works in any browser or JavaScript runtime — no special runtime required.
          </p>
          <Callout type="tip">
            TypeScript files use the <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs">.ts</code> extension (or <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs">.tsx</code> for React components).
          </Callout>

          <ul className="mt-3 space-y-2">
            {["Helps catch errors at compile time, not at runtime", "Improves code readability and self-documentation", "Provides better tooling, auto-complete, and IntelliSense", "Works seamlessly with existing JavaScript libraries"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="mt-1 w-4 h-4 rounded-full bg-green-100 text-[#04AA6D] flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </Section>

        {/* ── Why Use ── */}
        <Section title="Why Use TypeScript?" id="why-use-typescript?">
          <p>As JavaScript projects grow, managing types manually becomes error-prone. TypeScript solves this with a structured type system.</p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: "Static Type Checking", desc: "Know the shape of your data before running the code." },
              { title: "Better Scalability",   desc: "Ideal for large teams and long-lived codebases." },
              { title: "Enhanced DX",          desc: "Rich editor support with real-time error feedback." },
              { title: "Safer Refactoring",    desc: "Rename symbols confidently across the whole project." },
            ].map((c) => (
              <div key={c.title} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                <h4 className="font-bold text-slate-800 text-sm mb-1">{c.title}</h4>
                <p className="text-sm text-slate-500">{c.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Installation ── */}
        <Section title="Installation" id="installation">
          <p>Install TypeScript globally via npm:</p>
          <CodeBlock code={`npm install -g typescript`} language="bash" />

          <p>Verify the installation:</p>
          <CodeBlock code={`tsc --version\n# Output: Version 5.x.x`} language="bash" />

          <p className="mt-2">Initialize a TypeScript project:</p>
          <CodeBlock code={`tsc --init`} language="bash" />

          <Callout type="note">
            <code className="bg-white/60 px-1.5 py-0.5 rounded font-mono text-xs">tsc --init</code> generates a <code className="bg-white/60 px-1.5 py-0.5 rounded font-mono text-xs">tsconfig.json</code> file which controls compiler options for your project.
          </Callout>
        </Section>

        {/* ── First Program ── */}
        <Section title="Your First TypeScript Program" id="your-first-program">
          <p>Create a file called <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs">hello.ts</code>:</p>
          <CodeBlock
            code={`let message: string = "Hello, TypeScript!";\nconsole.log(message);`}
          />
          <p>Compile and run it:</p>
          <CodeBlock code={`tsc hello.ts\nnode hello.js`} language="bash" />
        </Section>

        {/* ── Basic Types ── */}
        <Section title="Basic Types" id="basic-types">
          <p>TypeScript includes all JavaScript primitives plus additional type annotations:</p>
          <CodeBlock
            code={`// Primitive types
let username: string  = "Alice";
let age:      number  = 30;
let isActive: boolean = true;

// Arrays
let scores: number[]     = [95, 87, 78];
let tags:   Array<string> = ["ts", "js", "web"];

// Any — escape hatch (use sparingly)
let flexible: any = "hello";
flexible = 42;

// Unknown — safer than any
let userInput: unknown = "data";

// Null & Undefined
let nothing: null      = null;
let notSet:  undefined = undefined;`}
          />
          <Callout type="warning">
            Avoid overusing <code className="bg-white/60 px-1.5 py-0.5 rounded font-mono text-xs">any</code> — it disables type checking and defeats the purpose of TypeScript.
          </Callout>
        </Section>

        {/* ── Functions ── */}
        <Section title="Functions with Types" id="functions-with-types">
          <p>Annotate parameter types and return types explicitly:</p>
          <CodeBlock
            code={`// Basic typed function
function add(a: number, b: number): number {
  return a + b;
}

// Optional parameter with ?
function greet(name: string, greeting?: string): string {
  return \`\${greeting ?? "Hello"}, \${name}!\`;
}

// Arrow function
const multiply = (x: number, y: number): number => x * y;

// Void return type
function logMessage(msg: string): void {
  console.log(msg);
}`}
          />
        </Section>

        {/* ── Interfaces ── */}
        <Section title="Interfaces" id="interfaces">
          <p>Interfaces define the shape of an object — a contract your code must follow:</p>
          <CodeBlock
            code={`interface User {
  id:       number;
  name:     string;
  email:    string;
  role?:    "admin" | "member"; // optional, union type
}

const user: User = {
  id:    1,
  name:  "Zulqarnain",
  email: "z@example.com",
  role:  "admin",
};

// Using an interface in a function
function displayUser(u: User): string {
  return \`\${u.name} (\${u.email})\`;
}`}
          />
          <Callout type="tip">
            Interfaces are erased at compile time — they add zero runtime overhead.
          </Callout>
        </Section>

        {/* ── Advantages ── */}
        <Section title="Advantages of TypeScript" id="advantages">
          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="px-5 py-3 font-semibold">Feature</th>
                  <th className="px-5 py-3 font-semibold text-center">JavaScript</th>
                  <th className="px-5 py-3 font-semibold text-center">TypeScript</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Static Typing",       "❌", "✅"],
                  ["IntelliSense",        "Limited", "Full"],
                  ["Early Error Detection","❌", "✅"],
                  ["Interfaces",          "❌", "✅"],
                  ["Generics",            "❌", "✅"],
                  ["Runs in Browser",     "✅", "Compiled → JS"],
                ].map(([feat, js, ts], i) => (
                  <tr key={feat} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="px-5 py-3 font-medium text-slate-700">{feat}</td>
                    <td className="px-5 py-3 text-center text-slate-500">{js}</td>
                    <td className="px-5 py-3 text-center text-[#04AA6D] font-semibold">{ts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── Prev / Next ── */}
        <div className="flex justify-between items-center mt-14 pt-6 border-t border-slate-200">
          <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 hover:shadow-sm transition-all font-medium text-sm">
            <ChevronRight className="w-4 h-4 rotate-180" />
            Previous
          </button>

          <div className="text-xs text-slate-400">1 / 13</div>

          <button className="flex items-center gap-2 px-5 py-3 bg-[#04AA6D] text-white rounded-xl hover:bg-[#038f5c] transition-all font-semibold text-sm shadow-md shadow-green-200">
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-slate-400 mt-8">
          W3Dev Tutorials — Learn to Code, Better.
        </p>
      </main>
    </div>
  );
};

export default IntroductionToTypescript;