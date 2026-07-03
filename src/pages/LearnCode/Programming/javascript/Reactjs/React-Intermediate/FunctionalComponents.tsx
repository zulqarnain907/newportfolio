import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  Copy,
  Check,
  Lightbulb,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// ============================================================================
// TYPES
// ============================================================================

interface CodeBlockProps {
  code: string;
  language?: "bash" | "jsx" | "javascript";
}

// ============================================================================
// COMPONENTS
// ============================================================================

const CodeBlock = ({ code, language = "jsx" }: CodeBlockProps) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTryItYourself = () => {
    navigate("/all-compilers", { state: { code, language: "React JS" } });
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl my-6">
      <div className="bg-slate-800 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="text-xs text-slate-400 font-mono uppercase tracking-widest ml-2">{language}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all duration-200 ${
              copied ? "bg-green-500/20 border-green-500/40 text-green-400" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "Copied!" : "Copy"}
          </button>
          {language === "jsx" && (
            <button
              onClick={handleTryItYourself}
              className="flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-500 px-3 py-1.5 rounded-md shadow-lg hover:opacity-90 transition-opacity"
            >
              <Play size={12} fill="white" /> Try it Yourself »
            </button>
          )}
        </div>
      </div>
      <div className="bg-slate-900 p-5 overflow-x-auto">
        <pre className="text-slate-300 font-mono text-sm leading-7 whitespace-pre-wrap break-words">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
};

const InfoCard = ({ icon: Icon, iconBg, iconColor, title, children }: { icon: React.ElementType; iconBg: string; iconColor: string; title: string; children: React.ReactNode }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg">
    <div className="flex items-start gap-3">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg} flex-shrink-0`}>
        <Icon size={20} color={iconColor} />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-base text-slate-900 mb-1.5">{title}</h3>
        <div className="text-slate-600 text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  </div>
);

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const FunctionalComponents = () => {
  const navigate = useNavigate();

  const functionComponentCode = `// Function Component - The Modern Standard
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// With destructuring (cleaner)
function Welcome({ name, age }) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Age: {age}</p>
    </div>
  );
}

// Arrow function style
const Welcome = ({ name }) => {
  return <h1>Hello, {name}!</h1>;
};

// Usage
<Welcome name="Zulqarnain" age={25} />`;

  const arrowFunctionCode = `// Arrow Functions - Concise Syntax

// Traditional function
function Greeting() {
  return <h1>Hello!</h1>;
}

// Arrow function (same result)
const Greeting = () => {
  return <h1>Hello!</h1>;
};

// Implicit return (even shorter!)
const Greeting = () => <h1>Hello!</h1>;

// With parameters
const Welcome = ({ name }) => <h1>Hello, {name}!</h1>;

// Arrow functions are preferred in modern React!`;

  const componentRules = `// Component Naming Rules:

// ✅ MUST start with Uppercase
function MyComponent() { ... }
const App = () => { ... }

// ❌ DON'T start with lowercase (treated as HTML tag)
function myComponent() { ... }  // Wrong!

// ✅ MUST return JSX or null
function Component() {
  return <div>Content</div>;
}

// ✅ CAN return null (renders nothing)
function Component() {
  if (!props.data) return null;
  return <div>{props.data}</div>;
}`;

  const bestPractices = `// Best Practices:

// ✅ One component per file
// components/Button.jsx
// components/Header.jsx

// ✅ Descriptive names
function UserProfile() { ... }
function SubmitButton() { ... }

// ✅ Keep components small and focused
// A component should do ONE thing well

// ✅ Use props for customization
function Button({ text, onClick, variant }) { ... }

// ❌ DON'T create huge components
// ❌ DON'T use generic names like "Component", "Data"
// ❌ DON'T modify props inside component`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} />
            <ChevronRight size={12} />
            <span className="text-slate-600">React</span>
            <ChevronRight size={12} />
            <span className="text-emerald-600 font-semibold">Functional Components</span>
          </div>

          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300">
              <ChevronLeft size={15} /> Home
            </button>
            <button onClick={() => navigate("/React/react-props")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">
              Next <ChevronRight size={15} />
            </button>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">Tutorial</span>
              <span className="text-slate-400 text-xs">React › Components</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">Functional Components</h1>
            <p className="text-slate-700 text-base leading-relaxed">
              Learn how to create reusable function components - the building blocks of React applications.
            </p>
          </div>

          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              What are Function Components?
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                <strong>Function components</strong> are JavaScript functions that return React elements (JSX).
                They're the modern way to build React components - simple, reusable, and perfect with hooks.
              </p>
              <CodeBlock code={functionComponentCode} language="jsx" />
              <InfoCard icon={Lightbulb} iconBg="bg-amber-100" iconColor="#d97706" title="Why Function Components?">
                Function components are <strong>simpler, easier to test, and recommended</strong> by React. They work with hooks (useState, useEffect) for state and lifecycle features. This is the modern standard!
              </InfoCard>
            </div>
          </section>

          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Arrow Function Syntax
            </h2>
            <CodeBlock code={arrowFunctionCode} language="jsx" />
          </section>

          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Component Rules & Best Practices
            </h2>
            <CodeBlock code={componentRules} language="jsx" />
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-4 mt-4">
              <p className="text-blue-800 text-sm leading-relaxed">
                <strong>Remember:</strong> Components are like JavaScript functions - they accept inputs (props) and return React elements. Keep them small, focused, and reusable.
              </p>
            </div>
          </section>

          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Best Practices
            </h2>
            <CodeBlock code={bestPractices} language="jsx" />
          </section>

          <div className="flex justify-between items-center gap-4">
            <button onClick={() => navigate("/React/react-home")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300">
              <ChevronLeft size={15} /> Previous
            </button>
            <button onClick={() => navigate("/React/react-props")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">
              Next <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FunctionalComponents;