import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  CheckCircle,
  Copy,
  Check,
  Code,
  Lightbulb,
  AlertTriangle,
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

/**
 * CodeBlock Component - Displays code with copy and try-it-yourself functionality
 */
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
          <span className="text-xs text-slate-400 font-mono uppercase tracking-widest ml-2">
            {language}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all duration-200 ${
              copied
                ? "bg-green-500/20 border-green-500/40 text-green-400"
                : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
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

/**
 * InfoCard Component - For tips and warnings
 */
const InfoCard = ({
  icon: Icon,
  iconBg,
  iconColor,
  title,
  children,
  type = "info",
}: {
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  title: string;
  children: React.ReactNode;
  type?: "info" | "warning" | "success";
}) => {
  const borderColors = {
    info: "border-blue-200",
    warning: "border-amber-200",
    success: "border-green-200",
  };

  return (
    <div className={`bg-white border ${borderColors[type]} rounded-xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg`}>
      <div className="flex items-start gap-3">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg} flex-shrink-0`}
        >
          <Icon size={20} color={iconColor} />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-base text-slate-900 mb-1.5">{title}</h3>
          <div className="text-slate-600 text-sm leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ReactJSXPage = () => {
  const navigate = useNavigate();

  // Code Examples
  const basicJSX = `// JSX looks like HTML, but it's actually JavaScript!
const element = <h1>Hello, World!</h1>;

// JSX expressions
const name = "React Developer";
const element2 = <h1>Hello, {name}!</h1>;

// JSX with attributes
const element3 = <img src={profilePic} alt={userName} />;

// JSX with styles (use camelCase!)
const element4 = <h1 style={{ fontSize: '24px', color: 'blue' }}>Styled Heading</h1>;

// JSX with className
const element5 = <div className="container">Content here</div>;`;

  const jsxExpressions = `// JavaScript expressions in JSX using curly braces {}
const firstName = "John";
const lastName = "Doe";

// Strings
const element = <h1>Hello, {firstName} {lastName}!</h1>;

// Numbers
const quantity = 5;
const element2 = <p>Quantity: {quantity}</p>;

// Arrays (for lists)
const numbers = [1, 2, 3, 4, 5];
const list = <ul>{numbers.map(n => <li key={n}>{n}</li>)}</ul>;

// Function calls
const formatName = (user) => user.firstName + " " + user.lastName;
const element3 = <h1>Hello, {formatName(user)}!</h1>;

// Conditional (ternary operator)
const isLoggedIn = true;
const greeting = <h1>Welcome {isLoggedIn ? 'back' : 'guest'}!</h1>;

// Boolean values (don't render anything)
const showMessage = false;
const element4 = <div>{showMessage && <p>This won't show</p>}</div>;`;

  const jsxAttributes = `// className instead of class
const element = <div className="header">Content</div>;

// camelCase for other attributes
const element2 = <input type="text" onChange={handleChange} readOnly={true} />;

// Custom components start with UPPERCASE
const MyComponent = () => <h1>Hello!</h1>;
const element3 = <MyComponent />;

// Self-closing tags need closing slash
const element4 = <img src={avatar} alt="User" />;
const element5 = <input type="text" />;
const element6 = <br />;`;

  const jsxVsHtml = `// ❌ HTML - string concatenation
<div class="header" onclick="handleClick()">
  <span id="name"></span>
</div>

// ✅ JSX - JavaScript expressions
<div className="header" onClick={handleClick}>
  <span>{name}</span>
</div>

// Key differences:
// 1. class → className
// 2. onclick → onClick
// 3. {expression} instead of string concatenation
// 4. Self-closing tags need closing slash: <img />
// 5. style uses object: style={{ fontSize: 16 }}`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Main Content */}
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} />
            <ChevronRight size={12} />
            <span className="text-slate-600">React</span>
            <ChevronRight size={12} />
            <span className="text-emerald-600 font-semibold">JSX</span>
          </div>

          {/* Top Navigation */}
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300">
              <ChevronLeft size={15} /> Getting Started
            </button>
            <button 
              onClick={() => navigate("/React/react-components")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700"
            >
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* Hero Section */}
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">
                Tutorial
              </span>
              <span className="text-slate-400 text-xs">React › JSX</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
              React JSX - Write HTML in JavaScript
            </h1>
            <p className="text-slate-700 text-base leading-relaxed">
              JSX makes writing React components easier. It looks like HTML but has the power of JavaScript.
              Learn how to use JSX to build dynamic user interfaces.
            </p>
          </div>

          {/* What is JSX */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              What is JSX?
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                JSX stands for <strong>JavaScript XML</strong>. It's a syntax extension for JavaScript that lets you 
                write HTML-like code inside your JavaScript files. Think of it as a "template language" that compiles down to regular JavaScript.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-4">
                <p className="text-blue-800 text-sm leading-relaxed">
                  <strong>Why use JSX?</strong> It makes your code more readable and expressive. Instead of writing 
                  complex JavaScript function calls to create UI elements, you can write markup that looks like HTML.
                  It also helps you spot errors early because it's closer to the final output.
                </p>
              </div>
            </div>
          </section>

          {/* Basic JSX Example */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Basic JSX Syntax
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              JSX allows you to write HTML-like elements directly in your JavaScript code:
            </p>
            <CodeBlock code={basicJSX} language="jsx" />
            <div className="bg-emerald-50 border-l-4 border-emerald-600 rounded-lg p-4 mt-4">
              <p className="text-emerald-800 text-sm leading-relaxed">
                <strong>Key point:</strong> JSX is <em>syntactic sugar</em> — it makes your code prettier, but under the hood 
                it's all JavaScript. React transforms JSX into efficient JavaScript function calls.
              </p>
            </div>
          </section>

          {/* JavaScript Expressions */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Embedding JavaScript Expressions
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              You can embed any valid JavaScript expression inside JSX using curly braces <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm">{'{...}'}</code>:
            </p>
            <CodeBlock code={jsxExpressions} language="jsx" />
            <InfoCard
              icon={Lightbulb}
              iconBg="bg-amber-100"
              iconColor="#d97706"
              title="Pro Tip"
              type="success"
            >
              You can only use <strong>expressions</strong> (things that evaluate to a value) inside curly braces, 
              not <strong>statements</strong> (like if-else blocks or for loops). For complex logic, move it outside JSX!
            </InfoCard>
          </section>

          {/* JSX Attributes */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              JSX Attributes & Syntax Rules
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              JSX is similar to HTML, but with some important differences:
            </p>
            <CodeBlock code={jsxAttributes} language="jsx" />
            <ul className="space-y-2 text-slate-600 text-sm mt-4">
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>className</strong> instead of <code>class</code> (because <code>class</code> is reserved in JavaScript)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>camelCase</strong> for event handlers: <code>onClick</code>, <code>onChange</code>, <code>onSubmit</code></span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Custom components must <strong>start with uppercase</strong>: <code>{'<MyComponent />'}</code></span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Self-closing tags need closing slash: <code>{'<img />'}</code>, <code>{'<input />'}</code></span>
              </li>
            </ul>
          </section>

          {/* JSX vs HTML */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              JSX vs HTML - Quick Comparison
            </h2>
            <CodeBlock code={jsxVsHtml} language="jsx" />
            <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-amber-800 text-sm leading-relaxed">
                Remember: JSX is stricter than HTML. You need to close all tags, use camelCase for attributes, 
                and wrap multiple elements in a single parent element.
              </p>
            </div>
          </section>

          {/* Practice Exercise */}
          <section className="mb-9">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
                <Code size={20} /> Practice Time!
              </h3>
              <p className="text-blue-800 text-sm mb-4">
                Try creating a simple JSX element that displays your name and a greeting message. 
                Use expressions to make it dynamic!
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <p className="text-sm text-slate-700 font-mono">
                  const name = "Your Name";<br />
                  const greeting = <h1>Hello, {`name`}!</h1>;
                </p>
              </div>
            </div>
          </section>

          {/* Navigation */}
          <div className="flex justify-between items-center gap-4">
            <button
              onClick={() => navigate("/React/react-getting-started")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"
            >
              <ChevronLeft size={15} /> Previous
            </button>
            <button
              onClick={() => navigate("/React/react-components")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700"
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactJSXPage;