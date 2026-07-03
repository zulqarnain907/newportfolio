import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  CheckCircle,
  Copy,
  Check,
  Lightbulb,
  AlertTriangle,
  Database,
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

const ReactStatePage = () => {
  const navigate = useNavigate();

  // Code Examples
  const basicState = `// useState hook - the simplest way to add state
import { useState } from 'react';

function Counter() {
  // Declare a state variable called "count"
  // useState(0) = initial value is 0
  // count = current value
  // setCount = function to update it
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      You clicked {count} times
    </button>
  );
}

// When count changes, React re-renders the component!`;

  const multipleState = `// Multiple state variables
function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState(0);

  return (
    <form>
      <input 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <input 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
      />
      <input 
        type="number"
        value={age} 
        onChange={(e) => setAge(Number(e.target.value))} 
      />
    </form>
  );
}

// Each state variable is independent!`;

  const stateWithObjects = `// State can be objects or arrays
function UserProfile() {
  const [user, setUser] = useState({
    name: 'John',
    age: 25,
    email: 'john@example.com'
  });

  const updateName = () => {
    // IMPORTANT: Must create NEW object!
    // Never mutate state directly
    setUser({
      ...user,           // Copy existing values
      name: 'Jane'       // Override name
    });
  };

  return (
    <div>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <button onClick={updateName}>Change Name</button>
    </div>
  );
}

// Spread operator (...) creates a new object`;

  const stateVsProps = `// QUICK COMPARISON:

// PROPS - passed from parent, read-only
function Greeting({ name }) {
  // Can't change props!
  return <h1>Hello, {name}</h1>;
}

// STATE - managed inside component, mutable
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}

// WHEN TO USE WHAT?
// Props: Data that comes from parent
// State: Data that changes inside component`;

  const stateBestPractices = `// ✅ GOOD - Simple and clear
const [count, setCount] = useState(0);

// ✅ GOOD - Descriptive names
const [isModalOpen, setIsModalOpen] = useState(false);
const [userName, setUserName] = useState('');

// ❌ BAD - Don't mutate state directly!
const [user, setUser] = useState({ name: 'John' });
user.name = 'Jane'; // Never do this!
setUser(user);      // Wrong!

// ✅ GOOD - Create new object
setUser({ ...user, name: 'Jane' });

// ✅ GOOD - Use functional updates when new state depends on old
setCount(prevCount => prevCount + 1);`;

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
            <span className="text-emerald-600 font-semibold">State</span>
          </div>

          {/* Top Navigation */}
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300">
              <ChevronLeft size={15} /> Props
            </button>
            <button 
              onClick={() => navigate("/React/react-events")}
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
              <span className="text-slate-400 text-xs">React › State</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
              React State - Managing Component Data
            </h1>
            <p className="text-slate-700 text-base leading-relaxed">
              State is React's way of remembering data that changes over time. Learn how to use the useState 
              hook to make your components interactive and dynamic.
            </p>
          </div>

          {/* What is State */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              What is State?
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                <strong>State</strong> is data that a component <strong>owns and manages</strong>. When state changes, 
                React automatically re-renders the component to reflect the new data.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <Database className="w-8 h-8 text-blue-600 mb-2" />
                  <h4 className="font-bold text-blue-900 mb-1">State Examples</h4>
                  <ul className="text-xs text-blue-800 space-y-1">
                    <li>• Counter value (0, 1, 2...)</li>
                    <li>• Form input values</li>
                    <li>• Modal open/closed</li>
                    <li>• User authentication status</li>
                  </ul>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <Lightbulb className="w-8 h-8 text-green-600 mb-2" />
                  <h4 className="font-bold text-green-900 mb-1">State Remember</h4>
                  <ul className="text-xs text-green-800 space-y-1">
                    <li>• Changes trigger re-renders</li>
                    <li>• Each component has its own state</li>
                    <li>• Use setter to update state</li>
                    <li>• Never modify state directly!</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* useState Hook */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              The useState Hook
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              The useState hook is the simplest way to add state to your function components:
            </p>
            <CodeBlock code={basicState} language="jsx" />
            <div className="bg-emerald-50 border-l-4 border-emerald-600 rounded-lg p-4 mt-4">
              <p className="text-emerald-800 text-sm leading-relaxed">
                <strong>How it works:</strong> useState(0) creates a state variable called count. It returns 
                an array with two values: the current state (count) and a function to update it (setCount). 
                When you call setCount, React re-renders the component with the new value.
              </p>
            </div>
          </section>

          {/* Multiple State Variables */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Multiple State Variables
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              You can use useState multiple times in one component. Each call is independent:
            </p>
            <CodeBlock code={multipleState} language="jsx" />
            <InfoCard
              icon={Lightbulb}
              iconBg="bg-amber-100"
              iconColor="#d97706"
              title="Pro Tip: Multiple useState calls"
              type="success"
            >
              Keep related state together. If you have form fields, give each its own useState. This keeps 
              your code <strong>clean and organized</strong>. Each state update only affects its own variable.
            </InfoCard>
          </section>

          {/* State with Objects */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              State with Objects
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              State can hold objects, but you must create a new object when updating:
            </p>
            <CodeBlock code={stateWithObjects} language="jsx" />
            <div className="bg-amber-50 border-l-4 border-amber-600 rounded-lg p-4 mt-4">
              <p className="text-amber-800 text-sm leading-relaxed">
                <AlertTriangle className="inline w-5 h-5 mr-1" />
                <strong>Critical Rule:</strong> Never mutate state directly! Always create a <strong>new copy</strong>.
                Use the spread operator <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">{'{...user}'}</code> to copy 
                existing values, then override what you need.
              </p>
            </div>
          </section>

          {/* State vs Props */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              State vs Props - The Key Difference
            </h2>
            <CodeBlock code={stateVsProps} language="jsx" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                  <CheckCircle size={16} className="text-blue-600" /> Props
                </h4>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Passed from parent</li>
                  <li>• Read-only</li>
                  <li>• Same for all instances</li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-900 mb-2 flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" /> State
                </h4>
                <ul className="text-xs text-green-800 space-y-1">
                  <li>• Managed internally</li>
                  <li>• Can change over time</li>
                  <li>• Unique per instance</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Best Practices */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              State Best Practices
            </h2>
            <CodeBlock code={stateBestPractices} language="jsx" />
            <InfoCard
              icon={Lightbulb}
              iconBg="bg-green-100"
              iconColor="#16a34a"
              title="Remember: Immutability"
              type="success"
            >
              React expects <strong>immutable state updates</strong>. This means you create a new copy 
              instead of modifying the existing state. Think of state like a <strong>frozen object</strong> - 
              you can't change it, you can only create a new one.
            </InfoCard>
          </section>

          {/* Navigation */}
          <div className="flex justify-between items-center gap-4">
            <button
              onClick={() => navigate("/React/react-props")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"
            >
              <ChevronLeft size={15} /> Previous
            </button>
            <button
              onClick={() => navigate("/React/react-events")}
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

export default ReactStatePage;