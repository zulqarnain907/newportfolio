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
  Puzzle,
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
}: {
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="bg-white border border-slate-200 rounded-xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg">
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

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ReactComponentsPage = () => {
  const navigate = useNavigate();

  // Code Examples
  const functionComponent = `// ✅ Function Component - Modern way (React 16.8+)
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Or with destructuring
function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// Using arrow function
const Welcome = ({ name }) => {
  return <h1>Hello, {name}!</h1>;
};

// Using the component
<Welcome name="React Developer" />`;

  const componentStructure = `// Components are like JavaScript functions
// They accept inputs (props) and return React elements

// 1. Simple component
function Greeting() {
  return <h1>Welcome!</h1>;
}

// 2. Component with props
function Greeting({ name, age }) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>You are {age} years old</p>
    </div>
  );
}

// 3. Component with multiple elements
function Profile() {
  return (
    <div className="profile">
      <img src={avatar} alt="Profile" />
      <h2>John Doe</h2>
      <p>React Developer</p>
    </div>
  );
}`;

  const propsExample = `// Props = Properties passed to components
// Think of them as function parameters

// Parent component
function App() {
  return (
    <div>
      <Card 
        title="React Tutorial" 
        description="Learn React step by step"
        author="Zulqarnain"
      />
    </div>
  );
}

// Child component
function Card({ title, description, author }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>
      <small>By {author}</small>
    </div>
  );
}

// Props are READ-ONLY - never modify them!`;

  const componentComposition = `// Component Composition = Building components from other components

// Small reusable pieces
function Button({ children }) {
  return <button className="btn">{children}</button>;
}

function Card({ children }) {
  return <div className="card">{children}</div>;
}

// Compose them together
function UserProfile() {
  return (
    <Card>
      <img src={avatar} alt="User" />
      <h2>John Doe</h2>
      <p>Developer</p>
      <Button>Follow</Button>
    </Card>
  );
}

// This is like LEGO blocks - small pieces building something bigger!`;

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
            <span className="text-emerald-600 font-semibold">Components</span>
          </div>

          {/* Top Navigation */}
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300">
              <ChevronLeft size={15} /> JSX
            </button>
            <button 
              onClick={() => navigate("/React/react-props")}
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
              <span className="text-slate-400 text-xs">React › Components</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
              React Components - Building Blocks of React
            </h1>
            <p className="text-slate-700 text-base leading-relaxed">
              Components are the heart of React. Learn how to create reusable, independent pieces of UI 
              that you can combine to build complex user interfaces.
            </p>
          </div>

          {/* What are Components */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              What are React Components?
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                Components are <strong>reusable, independent building blocks</strong> of your user interface. 
                Think of them as <strong>custom HTML elements</strong> that you can use over and over in your app.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-4">
                <p className="text-blue-800 text-sm leading-relaxed">
                  <strong>Simple analogy:</strong> Components are like LEGO blocks. Each block is independent 
                  and can be used anywhere. You build small blocks first, then combine them to create 
                  complex structures. In React, each component is a piece of your UI - a button, a header, 
                  a card, etc.
                </p>
              </div>
            </div>
          </section>

          {/* Function Components */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Function Components
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              The modern way to write components. They're just JavaScript functions that return JSX:
            </p>
            <CodeBlock code={functionComponent} language="jsx" />
            <InfoCard
              icon={Lightbulb}
              iconBg="bg-amber-100"
              iconColor="#d97706"
              title="Why Function Components?"
            >
              Function components are <strong>simpler, easier to test, and recommended</strong> by React. 
              They work with hooks (useState, useEffect, etc.) to add state and lifecycle features. 
              This is the modern standard - use these!
            </InfoCard>
          </section>

          {/* Component Structure */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Component Structure
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Components must return JSX. Here are different ways to structure them:
            </p>
            <CodeBlock code={componentStructure} language="jsx" />
            <ul className="space-y-2 text-slate-600 text-sm mt-4">
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Component names must <strong>start with uppercase</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Return a <strong>single parent element</strong> (use a div or React Fragment)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>Accept <strong>props</strong> (inputs) as function parameters</span>
              </li>
            </ul>
          </section>

          {/* Understanding Props */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Passing Data with Props
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Props allow you to pass data from parent to child components. They're like function arguments:
            </p>
            <CodeBlock code={propsExample} language="jsx" />
            <div className="bg-amber-50 border-l-4 border-amber-600 rounded-lg p-4 mt-4">
              <p className="text-amber-800 text-sm leading-relaxed">
                <strong>Remember:</strong> Props are <strong>read-only</strong>. Never modify props inside a component. 
                If you need to change data, use <strong>state</strong> instead (we'll cover that later).
              </p>
            </div>
          </section>

          {/* Component Composition */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Component Composition
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Build complex UIs by combining simple components together:
            </p>
            <CodeBlock code={componentComposition} language="jsx" />
            <InfoCard
              icon={Puzzle}
              iconBg="bg-purple-100"
              iconColor="#9333ea"
              title="Key Concept: Composition"
            >
              Composition is the heart of React. You build <strong>small, focused components</strong> and 
              combine them to create complex UIs. Each component has one responsibility. This makes your 
              code <strong>reusable, testable, and maintainable</strong>.
            </InfoCard>
          </section>

          {/* Practice Exercise */}
          <section className="mb-9">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
                <Code size={20} /> Practice Time!
              </h3>
              <p className="text-blue-800 text-sm mb-4">
                Create a simple component structure. Build a Header component that accepts a title prop, 
                and an App component that uses it:
              </p>
              <CodeBlock code={`// Your first component!
function Header({ title }) {
  return <h1>{title}</h1>;
}

function App() {
  return <Header title="My React App" />;
}`} language="jsx" />
            </div>
          </section>

          {/* Navigation */}
          <div className="flex justify-between items-center gap-4">
            <button
              onClick={() => navigate("/React/react-jsx")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"
            >
              <ChevronLeft size={15} /> Previous
            </button>
            <button
              onClick={() => navigate("/React/react-props")}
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

export default ReactComponentsPage;