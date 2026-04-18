import { useState } from "react";

// ============================================================
// TYPES
// ============================================================
type Section = "intro" | "setup" | "state" | "logic" | "ui" | "styling" | "final" | "challenge";

interface TabProps {
  id: Section;
  label: string;
  active: boolean;
  onClick: (id: Section) => void;
}

// ============================================================
// CALCULATOR COMPONENT (Live Demo)
// ============================================================
function LiveCalculator() {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) { setDisplay("0."); setWaitingForOperand(false); return; }
    if (!display.includes(".")) setDisplay(display + ".");
  };

  const handleOperator = (nextOperator: string) => {
    const current = parseFloat(display);
    if (prev !== null && !waitingForOperand) {
      const result = calculate(parseFloat(prev), current, operator!);
      setDisplay(String(result));
      setPrev(String(result));
    } else {
      setPrev(display);
    }
    setOperator(nextOperator);
    setWaitingForOperand(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case "+": return a + b;
      case "−": return a - b;
      case "×": return a * b;
      case "÷": return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (prev === null || operator === null) return;
    const result = calculate(parseFloat(prev), parseFloat(display), operator);
    setDisplay(String(parseFloat(result.toFixed(10))));
    setPrev(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const handleClear = () => {
    setDisplay("0"); setPrev(null); setOperator(null); setWaitingForOperand(false);
  };

  const handleToggleSign = () => setDisplay(String(parseFloat(display) * -1));
  const handlePercent = () => setDisplay(String(parseFloat(display) / 100));

  const btnBase = "flex items-center justify-center rounded-2xl text-xl font-semibold cursor-pointer select-none transition-all duration-100 active:scale-95 h-14 w-14";

  const Btn = ({ label, onClick, variant = "default" }: { label: string; onClick: () => void; variant?: "operator" | "function" | "equals" | "default" }) => {
    const variants = {
      operator: "bg-amber-400 text-white hover:bg-amber-300",
      function:  "bg-slate-600 text-white hover:bg-slate-500",
      equals:    "bg-amber-400 text-white hover:bg-amber-300",
      default:   "bg-slate-700 text-white hover:bg-slate-600",
    };
    return (
      <button onClick={onClick} className={`${btnBase} ${variants[variant]}`}>
        {label}
      </button>
    );
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-5 w-64 shadow-2xl mx-auto">
      {/* Display */}
      <div className="mb-4 text-right">
        <div className="text-slate-400 text-sm h-5">{prev ? `${prev} ${operator}` : ""}</div>
        <div className="text-white text-4xl font-light truncate">{display}</div>
      </div>
      {/* Buttons */}
      <div className="grid grid-cols-4 gap-3">
        <Btn label="AC" onClick={handleClear} variant="function" />
        <Btn label="+/-" onClick={handleToggleSign} variant="function" />
        <Btn label="%" onClick={handlePercent} variant="function" />
        <Btn label="÷" onClick={() => handleOperator("÷")} variant="operator" />
        <Btn label="7" onClick={() => inputDigit("7")} />
        <Btn label="8" onClick={() => inputDigit("8")} />
        <Btn label="9" onClick={() => inputDigit("9")} />
        <Btn label="×" onClick={() => handleOperator("×")} variant="operator" />
        <Btn label="4" onClick={() => inputDigit("4")} />
        <Btn label="5" onClick={() => inputDigit("5")} />
        <Btn label="6" onClick={() => inputDigit("6")} />
        <Btn label="−" onClick={() => handleOperator("−")} variant="operator" />
        <Btn label="1" onClick={() => inputDigit("1")} />
        <Btn label="2" onClick={() => inputDigit("2")} />
        <Btn label="3" onClick={() => inputDigit("3")} />
        <Btn label="+" onClick={() => handleOperator("+")} variant="operator" />
        {/* Zero spans 2 cols */}
        <button
          onClick={() => inputDigit("0")}
          className="col-span-2 flex items-center justify-start pl-5 rounded-2xl text-xl font-semibold cursor-pointer bg-slate-700 text-white hover:bg-slate-600 transition-all duration-100 active:scale-95 h-14"
        >
          0
        </button>
        <Btn label="." onClick={inputDecimal} />
        <Btn label="=" onClick={handleEquals} variant="equals" />
      </div>
    </div>
  );
}

// ============================================================
// CODE BLOCK COMPONENT
// ============================================================
function CodeBlock({ code, language = "tsx" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative rounded-xl overflow-hidden border border-slate-700 my-4">
      <div className="flex items-center justify-between bg-slate-800 px-4 py-2">
        <span className="text-xs text-slate-400 font-mono">{language}</span>
        <button
          onClick={copy}
          className="text-xs text-slate-400 hover:text-white transition-colors px-2 py-1 rounded bg-slate-700 hover:bg-slate-600"
        >
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-slate-950 text-slate-100 p-4 overflow-x-auto text-sm leading-relaxed font-mono whitespace-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ============================================================
// CALLOUT COMPONENT
// ============================================================
function Callout({ type, children }: { type: "info" | "tip" | "warning"; children: React.ReactNode }) {
  const styles = {
    info:    { border: "border-blue-500",   bg: "bg-blue-950/40",   icon: "💡", label: "Info",    text: "text-blue-300" },
    tip:     { border: "border-emerald-500", bg: "bg-emerald-950/40", icon: "✅", label: "Tip",     text: "text-emerald-300" },
    warning: { border: "border-amber-500",  bg: "bg-amber-950/40",  icon: "⚠️", label: "Note",    text: "text-amber-300" },
  };
  const s = styles[type];
  return (
    <div className={`rounded-xl border-l-4 ${s.border} ${s.bg} p-4 my-4`}>
      <p className={`text-sm font-semibold ${s.text} mb-1`}>{s.icon} {s.label}</p>
      <div className="text-slate-300 text-sm">{children}</div>
    </div>
  );
}

// ============================================================
// SECTION HEADING
// ============================================================
function SectionHeading({ step, title, subtitle }: { step: string; title: string; subtitle: string }) {
  return (
    <div className="mb-8">
      <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">{step}</span>
      <h2 className="text-3xl font-bold text-white mt-1">{title}</h2>
      <p className="text-slate-400 mt-2">{subtitle}</p>
    </div>
  );
}

// ============================================================
// NAV TAB
// ============================================================
function Tab({ id, label, active, onClick }: TabProps) {
  return (
    <button
      onClick={() => onClick(id)}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
        active
          ? "bg-amber-400 text-slate-900"
          : "text-slate-400 hover:text-white hover:bg-slate-800"
      }`}
    >
      {label}
    </button>
  );
}

// ============================================================
// SECTION CONTENTS
// ============================================================

const sections: { id: Section; label: string }[] = [
  { id: "intro",     label: "1. Intro" },
  { id: "setup",     label: "2. Setup" },
  { id: "state",     label: "3. State" },
  { id: "logic",     label: "4. Logic" },
  { id: "ui",        label: "5. UI" },
  { id: "styling",   label: "6. Styling" },
  { id: "final",     label: "7. Full Code" },
  { id: "challenge", label: "8. Challenges" },
];

function IntroSection() {
  return (
    <div>
      <SectionHeading step="Project Overview" title="React Calculator App" subtitle="Build a fully functional iOS-style calculator using React hooks and Tailwind CSS." />
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">What You'll Learn</h3>
          <ul className="space-y-2 text-slate-300 text-sm">
            {["useState hook for managing calculator state","Event handling for button clicks","Conditional rendering & dynamic classes","Component composition patterns","Tailwind CSS grid layout & utilities","Operator logic & floating-point handling"].map(item => (
              <li key={item} className="flex items-start gap-2"><span className="text-amber-400 mt-0.5">→</span>{item}</li>
            ))}
          </ul>
          <h3 className="text-lg font-semibold text-white mb-3 mt-6">Prerequisites</h3>
          <ul className="space-y-2 text-slate-300 text-sm">
            {["Basic JavaScript (variables, functions, arrays)","Basic React (JSX, props, components)","Tailwind CSS classes installed"].map(item => (
              <li key={item} className="flex items-start gap-2"><span className="text-slate-500 mt-0.5">•</span>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4 text-center">Live Preview</h3>
          <LiveCalculator />
          <p className="text-center text-slate-500 text-xs mt-3">👆 This is the app you'll build!</p>
        </div>
      </div>
    </div>
  );
}

function SetupSection() {
  return (
    <div>
      <SectionHeading step="Step 1" title="Project Setup" subtitle="Create a new React project and install Tailwind CSS." />
      <h3 className="text-white font-semibold mb-2">1. Create a new Vite + React project</h3>
      <CodeBlock language="bash" code={`npm create vite@latest calculator-app -- --template react-ts
cd calculator-app
npm install`} />
      <h3 className="text-white font-semibold mb-2 mt-6">2. Install Tailwind CSS</h3>
      <CodeBlock language="bash" code={`npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p`} />
      <h3 className="text-white font-semibold mb-2 mt-6">3. Configure tailwind.config.js</h3>
      <CodeBlock language="js" code={`/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`} />
      <h3 className="text-white font-semibold mb-2 mt-6">4. Add Tailwind to src/index.css</h3>
      <CodeBlock language="css" code={`@tailwind base;
@tailwind components;
@tailwind utilities;`} />
      <h3 className="text-white font-semibold mb-2 mt-6">5. Create your Calculator file</h3>
      <CodeBlock language="bash" code={`touch src/Calculator.tsx`} />
      <Callout type="tip">
        Run <code className="bg-slate-800 px-1 rounded text-amber-300">npm run dev</code> to start the dev server. You'll see changes live in your browser at <strong>http://localhost:5173</strong>
      </Callout>
    </div>
  );
}

function StateSection() {
  return (
    <div>
      <SectionHeading step="Step 2" title="Managing State" subtitle="Understand what state our calculator needs and why." />
      <p className="text-slate-300 mb-4">
        A calculator needs to track several pieces of data. Let's think about what changes over time — that's our <strong className="text-white">state</strong>.
      </p>
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {[
          { name: "display", type: "string", desc: "The number currently shown on screen (e.g. '42.5')" },
          { name: "previousValue", type: "string | null", desc: "The first operand stored when user presses an operator" },
          { name: "operator", type: "string | null", desc: "Which operation was chosen: +, −, ×, ÷" },
          { name: "waitingForOperand", type: "boolean", desc: "True after pressing operator — next digit starts a new number" },
        ].map(s => (
          <div key={s.name} className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-1">
              <code className="text-amber-300 font-mono text-sm">{s.name}</code>
              <span className="text-slate-500 text-xs font-mono">{s.type}</span>
            </div>
            <p className="text-slate-400 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
      <h3 className="text-white font-semibold mb-2">Declaring state with useState</h3>
      <CodeBlock code={`import { useState } from "react";

function Calculator() {
  // What's shown on the display
  const [display, setDisplay] = useState("0");

  // The first number entered before an operator
  const [previousValue, setPreviousValue] = useState<string | null>(null);

  // Which operator was pressed: +, −, ×, ÷
  const [operator, setOperator] = useState<string | null>(null);

  // Are we waiting for the next operand?
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  return <div>Calculator UI goes here</div>;
}`} />
      <Callout type="info">
        <strong>Why strings for numbers?</strong> We store numbers as strings because the display can show things like "0.", "−0", or very long decimals. We only parse to <code className="bg-slate-800 px-1 rounded">float</code> when doing math.
      </Callout>
      <Callout type="warning">
        The <code className="bg-slate-800 px-1 rounded">waitingForOperand</code> flag is the trickiest part. When it's <code className="bg-slate-800 px-1 rounded">true</code>, the next digit press <em>replaces</em> the display instead of appending to it.
      </Callout>
    </div>
  );
}

function LogicSection() {
  return (
    <div>
      <SectionHeading step="Step 3" title="Calculator Logic" subtitle="Write the functions that power each button action." />

      <h3 className="text-white font-semibold mb-2">inputDigit — Entering a number</h3>
      <CodeBlock code={`const inputDigit = (digit: string) => {
  if (waitingForOperand) {
    // Start a fresh number after pressing an operator
    setDisplay(digit);
    setWaitingForOperand(false);
  } else {
    // Append digit, but don't let "0" become "00"
    setDisplay(display === "0" ? digit : display + digit);
  }
};`} />

      <h3 className="text-white font-semibold mb-2 mt-6">inputDecimal — Adding a decimal point</h3>
      <CodeBlock code={`const inputDecimal = () => {
  if (waitingForOperand) {
    setDisplay("0.");
    setWaitingForOperand(false);
    return;
  }
  // Only add decimal if there isn't one already
  if (!display.includes(".")) {
    setDisplay(display + ".");
  }
};`} />

      <h3 className="text-white font-semibold mb-2 mt-6">calculate — The math engine</h3>
      <CodeBlock code={`const calculate = (a: number, b: number, op: string): number => {
  switch (op) {
    case "+": return a + b;
    case "−": return a - b;
    case "×": return a * b;
    case "÷": return b !== 0 ? a / b : 0; // Prevent divide by zero!
    default:  return b;
  }
};`} />

      <h3 className="text-white font-semibold mb-2 mt-6">handleOperator — Pressing +, −, ×, ÷</h3>
      <CodeBlock code={`const handleOperator = (nextOperator: string) => {
  const current = parseFloat(display);

  if (previousValue !== null && !waitingForOperand) {
    // Chain calculation: 5 + 3 × ...  calculates 5+3=8 first
    const result = calculate(parseFloat(previousValue), current, operator!);
    setDisplay(String(result));
    setPreviousValue(String(result));
  } else {
    // Store current number as the first operand
    setPreviousValue(display);
  }

  setOperator(nextOperator);
  setWaitingForOperand(true); // Next digit starts fresh
};`} />

      <h3 className="text-white font-semibold mb-2 mt-6">handleEquals — Pressing =</h3>
      <CodeBlock code={`const handleEquals = () => {
  if (previousValue === null || operator === null) return;

  const result = calculate(
    parseFloat(previousValue),
    parseFloat(display),
    operator
  );

  // Fix floating point quirks: 0.1 + 0.2 = 0.30000000004
  setDisplay(String(parseFloat(result.toFixed(10))));
  setPreviousValue(null);
  setOperator(null);
  setWaitingForOperand(true);
};`} />

      <Callout type="info">
        <strong>toFixed(10)</strong> trims floating-point errors like <code className="bg-slate-800 px-1 rounded">0.1 + 0.2 = 0.30000000000000004</code> — then <code className="bg-slate-800 px-1 rounded">parseFloat()</code> removes trailing zeros.
      </Callout>

      <h3 className="text-white font-semibold mb-2 mt-6">Utility functions — AC, +/−, %</h3>
      <CodeBlock code={`// Clear Everything
const handleClear = () => {
  setDisplay("0");
  setPreviousValue(null);
  setOperator(null);
  setWaitingForOperand(false);
};

// Toggle positive / negative
const handleToggleSign = () => {
  setDisplay(String(parseFloat(display) * -1));
};

// Convert to percentage
const handlePercent = () => {
  setDisplay(String(parseFloat(display) / 100));
};`} />
    </div>
  );
}

function UISection() {
  return (
    <div>
      <SectionHeading step="Step 4" title="Building the UI" subtitle="Create buttons and layout using JSX and Tailwind." />
      <h3 className="text-white font-semibold mb-2">Button Component</h3>
      <p className="text-slate-300 text-sm mb-3">We'll create a reusable Button component to avoid repeating classes for each of the 19 buttons.</p>
      <CodeBlock code={`interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "default" | "operator" | "function" | "zero";
}

function CalcButton({ label, onClick, variant = "default" }: ButtonProps) {
  const base =
    "flex items-center justify-center rounded-2xl text-xl font-semibold " +
    "cursor-pointer select-none transition-all duration-100 active:scale-95 h-16 w-16";

  const variants = {
    default:  "bg-slate-700 text-white hover:bg-slate-600",
    operator: "bg-amber-400 text-white hover:bg-amber-300",
    function: "bg-slate-500 text-white hover:bg-slate-400",
    zero:     "col-span-2 w-full justify-start pl-6 bg-slate-700 text-white hover:bg-slate-600",
  };

  return (
    <button onClick={onClick} className={\`\${base} \${variants[variant]}\`}>
      {label}
    </button>
  );
}`} />

      <h3 className="text-white font-semibold mb-2 mt-6">Display Area</h3>
      <CodeBlock code={`{/* Display */}
<div className="mb-4 text-right px-2">
  {/* Shows the stored previous value and operator */}
  <div className="text-slate-400 text-sm h-5">
    {previousValue ? \`\${previousValue} \${operator}\` : ""}
  </div>

  {/* Main display number */}
  <div className="text-white text-5xl font-light truncate">
    {display}
  </div>
</div>`} />

      <h3 className="text-white font-semibold mb-2 mt-6">Button Grid Layout</h3>
      <CodeBlock code={`{/* 4-column grid */}
<div className="grid grid-cols-4 gap-3">
  {/* Row 1 - Function buttons */}
  <CalcButton label="AC"  onClick={handleClear}        variant="function" />
  <CalcButton label="+/-" onClick={handleToggleSign}   variant="function" />
  <CalcButton label="%"   onClick={handlePercent}      variant="function" />
  <CalcButton label="÷"   onClick={() => handleOperator("÷")} variant="operator" />

  {/* Row 2 */}
  <CalcButton label="7" onClick={() => inputDigit("7")} />
  <CalcButton label="8" onClick={() => inputDigit("8")} />
  <CalcButton label="9" onClick={() => inputDigit("9")} />
  <CalcButton label="×" onClick={() => handleOperator("×")} variant="operator" />

  {/* Row 3 */}
  <CalcButton label="4" onClick={() => inputDigit("4")} />
  <CalcButton label="5" onClick={() => inputDigit("5")} />
  <CalcButton label="6" onClick={() => inputDigit("6")} />
  <CalcButton label="−" onClick={() => handleOperator("−")} variant="operator" />

  {/* Row 4 */}
  <CalcButton label="1" onClick={() => inputDigit("1")} />
  <CalcButton label="2" onClick={() => inputDigit("2")} />
  <CalcButton label="3" onClick={() => inputDigit("3")} />
  <CalcButton label="+" onClick={() => handleOperator("+")} variant="operator" />

  {/* Row 5 - Zero spans 2 columns */}
  <CalcButton label="0" onClick={() => inputDigit("0")} variant="zero" />
  <CalcButton label="." onClick={inputDecimal} />
  <CalcButton label="=" onClick={handleEquals} variant="operator" />
</div>`} />

      <Callout type="tip">
        The <code className="bg-slate-800 px-1 rounded">col-span-2</code> on the "0" button makes it span two grid columns — exactly how iOS calculator works!
      </Callout>
    </div>
  );
}

function StylingSection() {
  return (
    <div>
      <SectionHeading step="Step 5" title="Tailwind Styling Deep Dive" subtitle="Understand every utility class used in the calculator." />

      <div className="space-y-6">
        {[
          {
            category: "Container",
            code: "bg-slate-900 rounded-3xl p-6 w-64 shadow-2xl",
            items: [
              ["bg-slate-900", "Very dark background (almost black)"],
              ["rounded-3xl", "Extra-large border radius for pill shape"],
              ["p-6", "Padding 24px on all sides"],
              ["w-64", "Fixed width 256px"],
              ["shadow-2xl", "Heavy drop shadow for depth"],
            ],
          },
          {
            category: "Display",
            code: "text-white text-5xl font-light truncate text-right",
            items: [
              ["text-white", "White text"],
              ["text-5xl", "Font size 48px"],
              ["font-light", "Light weight (300) — looks elegant"],
              ["truncate", "Prevents overflow with ellipsis"],
              ["text-right", "Align numbers to the right"],
            ],
          },
          {
            category: "Button Base",
            code: "h-16 w-16 rounded-2xl text-xl font-semibold active:scale-95 transition-all",
            items: [
              ["h-16 w-16", "Fixed 64×64px square"],
              ["rounded-2xl", "Large border radius"],
              ["text-xl", "Font size 20px"],
              ["font-semibold", "Bold-ish weight"],
              ["active:scale-95", "Shrinks 5% on click — tactile feel"],
              ["transition-all", "Smooth all transitions"],
            ],
          },
          {
            category: "Grid",
            code: "grid grid-cols-4 gap-3",
            items: [
              ["grid", "Enable CSS grid"],
              ["grid-cols-4", "4 equal columns"],
              ["gap-3", "12px gap between buttons"],
            ],
          },
        ].map(section => (
          <div key={section.category} className="bg-slate-800 rounded-xl p-4 border border-slate-700">
            <h3 className="text-white font-semibold mb-2">{section.category}</h3>
            <code className="text-amber-300 text-xs font-mono block mb-3">{section.code}</code>
            <div className="space-y-1">
              {section.items.map(([cls, desc]) => (
                <div key={cls} className="flex gap-3 text-sm">
                  <code className="text-slate-300 font-mono w-40 shrink-0">{cls}</code>
                  <span className="text-slate-400">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FinalSection() {
  return (
    <div>
      <SectionHeading step="Step 6" title="Complete Source Code" subtitle="The full Calculator.tsx file — copy and run it!" />
      <Callout type="tip">This is 100% standalone. Paste it into your <code className="bg-slate-800 px-1 rounded">src/Calculator.tsx</code> and import it in <code className="bg-slate-800 px-1 rounded">App.tsx</code>.</Callout>
      <CodeBlock code={`import { useState } from "react";

// ─── Types ──────────────────────────────────────────────────
type Variant = "default" | "operator" | "function" | "zero";

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: Variant;
}

// ─── Reusable Button ────────────────────────────────────────
function CalcButton({ label, onClick, variant = "default" }: ButtonProps) {
  const base =
    "flex items-center justify-center rounded-2xl text-xl " +
    "font-semibold cursor-pointer select-none transition-all " +
    "duration-100 active:scale-95 h-16 w-16";

  const variants: Record<Variant, string> = {
    default:  "bg-slate-700 text-white hover:bg-slate-600",
    operator: "bg-amber-400 text-white hover:bg-amber-300",
    function: "bg-slate-500 text-white hover:bg-slate-400",
    zero:     "col-span-2 w-full justify-start pl-6 " +
              "bg-slate-700 text-white hover:bg-slate-600",
  };

  return (
    <button onClick={onClick} className={\`\${base} \${variants[variant]}\`}>
      {label}
    </button>
  );
}

// ─── Main Calculator ─────────────────────────────────────────
export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  // ── Core math ──
  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case "+": return a + b;
      case "−": return a - b;
      case "×": return a * b;
      case "÷": return b !== 0 ? a / b : 0;
      default:  return b;
    }
  };

  // ── Input handlers ──
  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes(".")) setDisplay(display + ".");
  };

  const handleOperator = (nextOperator: string) => {
    const current = parseFloat(display);
    if (previousValue !== null && !waitingForOperand) {
      const result = calculate(parseFloat(previousValue), current, operator!);
      setDisplay(String(result));
      setPreviousValue(String(result));
    } else {
      setPreviousValue(display);
    }
    setOperator(nextOperator);
    setWaitingForOperand(true);
  };

  const handleEquals = () => {
    if (previousValue === null || operator === null) return;
    const result = calculate(parseFloat(previousValue), parseFloat(display), operator);
    setDisplay(String(parseFloat(result.toFixed(10))));
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const handleClear       = () => { setDisplay("0"); setPreviousValue(null); setOperator(null); setWaitingForOperand(false); };
  const handleToggleSign  = () => setDisplay(String(parseFloat(display) * -1));
  const handlePercent     = () => setDisplay(String(parseFloat(display) / 100));

  // ── Render ──
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="bg-slate-900 rounded-3xl p-6 w-64 shadow-2xl">

        {/* Display */}
        <div className="mb-4 text-right px-2">
          <div className="text-slate-400 text-sm h-5">
            {previousValue ? \`\${previousValue} \${operator}\` : ""}
          </div>
          <div className="text-white text-5xl font-light truncate">
            {display}
          </div>
        </div>

        {/* Button Grid */}
        <div className="grid grid-cols-4 gap-3">
          <CalcButton label="AC"  onClick={handleClear}             variant="function" />
          <CalcButton label="+/-" onClick={handleToggleSign}        variant="function" />
          <CalcButton label="%"   onClick={handlePercent}           variant="function" />
          <CalcButton label="÷"   onClick={() => handleOperator("÷")} variant="operator" />

          <CalcButton label="7"   onClick={() => inputDigit("7")} />
          <CalcButton label="8"   onClick={() => inputDigit("8")} />
          <CalcButton label="9"   onClick={() => inputDigit("9")} />
          <CalcButton label="×"   onClick={() => handleOperator("×")} variant="operator" />

          <CalcButton label="4"   onClick={() => inputDigit("4")} />
          <CalcButton label="5"   onClick={() => inputDigit("5")} />
          <CalcButton label="6"   onClick={() => inputDigit("6")} />
          <CalcButton label="−"   onClick={() => handleOperator("−")} variant="operator" />

          <CalcButton label="1"   onClick={() => inputDigit("1")} />
          <CalcButton label="2"   onClick={() => inputDigit("2")} />
          <CalcButton label="3"   onClick={() => inputDigit("3")} />
          <CalcButton label="+"   onClick={() => handleOperator("+")} variant="operator" />

          <CalcButton label="0"   onClick={() => inputDigit("0")} variant="zero" />
          <CalcButton label="."   onClick={inputDecimal} />
          <CalcButton label="="   onClick={handleEquals} variant="operator" />
        </div>
      </div>
    </div>
  );
}
`} />
      <h3 className="text-white font-semibold mb-2 mt-6">Update App.tsx</h3>
      <CodeBlock code={`import Calculator from "./Calculator";

function App() {
  return <Calculator />;
}

export default App;`} />
    </div>
  );
}

function ChallengeSection() {
  return (
    <div>
      <SectionHeading step="Step 7" title="Practice Challenges" subtitle="Extend the calculator to solidify your React skills." />
      <div className="space-y-4">
        {[
          {
            level: "Beginner",
            color: "emerald",
            challenges: [
              "Add a backspace / delete button (⌫) to remove the last digit",
              "Show the current operator highlighted (amber) when it's active",
              "Add a history display that shows the last 3 calculations",
            ],
          },
          {
            level: "Intermediate",
            color: "amber",
            challenges: [
              "Add keyboard support — map keys 0–9, +, -, *, /, Enter, Escape",
              "Limit display to 9 digits to prevent overflow",
              "Add a dark/light mode toggle with Tailwind's dark: variant",
            ],
          },
          {
            level: "Advanced",
            color: "red",
            challenges: [
              "Add a scientific mode with sin, cos, tan, √, x², log buttons",
              "Save calculation history to localStorage and display it in a sidebar",
              "Add smooth slide/fade animations between number changes using CSS transitions",
            ],
          },
        ].map(({ level, color, challenges }) => (
          <div key={level} className={`bg-${color}-950/30 border border-${color}-800 rounded-xl p-5`}>
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-${color}-300 bg-${color}-900/50 mb-3`}>
              {level}
            </div>
            <ul className="space-y-2">
              {challenges.map(c => (
                <li key={c} className="text-slate-300 text-sm flex items-start gap-2">
                  <span className={`text-${color}-400 mt-0.5`}>→</span>{c}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h3 className="text-white font-semibold mb-2">🎉 Project Complete!</h3>
        <p className="text-slate-300 text-sm">
          You've built a fully functional React calculator with real-world patterns — state management, event handling, component composition, and Tailwind styling. These are the same building blocks used in production React apps.
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {["useState", "Event Handling", "Component Props", "Conditional Classes", "CSS Grid", "TypeScript"].map(tag => (
            <span key={tag} className="px-3 py-1 bg-slate-700 text-slate-300 text-xs rounded-full">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================
export default function ReactCalculatorAppProjectPage() {
  const [activeSection, setActiveSection] = useState<Section>("intro");

  const renderSection = () => {
    switch (activeSection) {
      case "intro":     return <IntroSection />;
      case "setup":     return <SetupSection />;
      case "state":     return <StateSection />;
      case "logic":     return <LogicSection />;
      case "ui":        return <UISection />;
      case "styling":   return <StylingSection />;
      case "final":     return <FinalSection />;
      case "challenge": return <ChallengeSection />;
    }
  };

  const currentIndex = sections.findIndex(s => s.id === activeSection);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">React Project</span>
              <h1 className="text-xl font-bold text-white">Calculator App</h1>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-2 h-2 bg-emerald-400 rounded-full inline-block"></span>
              Beginner Friendly
            </div>
          </div>
          {/* Navigation tabs — scrollable on mobile */}
          <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
            {sections.map(s => (
              <Tab key={s.id} id={s.id} label={s.label} active={activeSection === s.id} onClick={setActiveSection} />
            ))}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-0.5 bg-slate-800">
        <div
          className="h-full bg-amber-400 transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / sections.length) * 100}%` }}
        />
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-10">
        {renderSection()}

        {/* Prev / Next */}
        <div className="flex justify-between mt-12 pt-6 border-t border-slate-800">
          <button
            onClick={() => currentIndex > 0 && setActiveSection(sections[currentIndex - 1].id)}
            disabled={currentIndex === 0}
            className="px-5 py-2.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-medium"
          >
            ← Previous
          </button>
          <span className="text-slate-500 text-sm self-center">
            {currentIndex + 1} / {sections.length}
          </span>
          <button
            onClick={() => currentIndex < sections.length - 1 && setActiveSection(sections[currentIndex + 1].id)}
            disabled={currentIndex === sections.length - 1}
            className="px-5 py-2.5 rounded-lg bg-amber-400 text-slate-900 hover:bg-amber-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-bold"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}