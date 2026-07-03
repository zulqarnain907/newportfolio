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

const ReactPropsPage = () => {
  const navigate = useNavigate();

  // Code Examples
  const basicProps = `// Props are like function parameters
// They pass data from parent to child components

// Parent component passes props
function App() {
  return (
    <div>
      <Welcome name="Zulqarnain" age={25} />
      <Welcome name="React Developer" age={30} />
    </div>
  );
}

// Child component receives props
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Or use destructuring (cleaner!)
function Welcome({ name, age }) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Age: {age}</p>
    </div>
  );
}`;

  const propsTypes = `// Props can be any data type:

// 1. String
<User name="John" />

// 2. Number
<Age value={25} />

// 3. Boolean
<IsLoggedIn loggedIn={true} />

// 4. Array
<TodoList items={["Task 1", "Task 2"]} />

// 5. Object
<UserProfile user={{ name: "John", age: 25 }} />

// 6. Function (callback)
<Button onClick={handleClick} />

// 7. JSX
<Card>
  <h1>Title</h1>
  <p>Content</p>
</Card>`;

  const childrenProp = `// Special prop: children
// Contains everything between opening and closing tags

function Card({ children }) {
  return <div className="card">{children}</div>;
}

// Usage:
<Card>
  <h1>Title</h1>
  <p>This is the card content</p>
  <button>Click me</button>
</Card>

// children is useful for:
// - Wrapping components
// - Layout components
// - Flexible content insertion`;

  const propsVsState = `// Props = Data passed DOWN from parent
// State = Data managed INSIDE the component

// ❌ BAD - Never modify props!
function User({ name }) {
  props.name = "New Name"; // Error!
  return <h1>{name}</h1>;
}

// ✅ GOOD - Use props as read-only
function User({ name }) {
  return <h1>{name}</h1>;
}

// ✅ GOOD - Use state for mutable data
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

// Props flow DOWN, Events flow UP`;

  const defaultProps = `// Default props - fallback values
// Useful when a prop might not be provided

// Method 1: Default parameters (ES6)
function Greeting({ name = "Guest" }) {
  return <h1>Hello, {name}!</h1>;
}

// Usage:
<Greeting /> // "Hello, Guest!"
<Greeting name="John" /> // "Hello, John!"

// Method 2: defaultProps property (older)
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}

Greeting.defaultProps = {
  name: "Guest"
};

// Method 3: Destructuring with defaults
function Greeting({ name, age = 18 }) {
  return <h1>Hello {name}, you are {age}</h1>;
}`;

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
            <span className="text-emerald-600 font-semibold">Props</span>
          </div>

          {/* Top Navigation */}
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300">
              <ChevronLeft size={15} /> Components
            </button>
            <button 
              onClick={() => navigate("/React/react-state")}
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
              <span className="text-slate-400 text-xs">React › Props</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
              React Props - Passing Data to Components
            </h1>
            <p className="text-slate-700 text-base leading-relaxed">
              Props (short for "properties") let you pass data from parent components to child components. 
              They're the way components communicate with each other.
            </p>
          </div>

          {/* What are Props */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              What are Props?
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                <strong>Props</strong> are inputs you pass to components. Think of them like function arguments - 
                they let you customize how a component works and what it displays.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-4">
                <p className="text-blue-800 text-sm leading-relaxed">
                  <strong>Simple analogy:</strong> If a component is a function, props are its parameters. 
                  Just like how a function can accept different values, a component can accept different props 
                  to display different content.
                </p>
              </div>
            </div>
          </section>

          {/* Basic Props Usage */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Using Props
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Pass props like HTML attributes, and access them in the component:
            </p>
            <CodeBlock code={basicProps} language="jsx" />
            <InfoCard
              icon={Lightbulb}
              iconBg="bg-amber-100"
              iconColor="#d97706"
              title="Pro Tip: Destructuring"
              type="success"
            >
              Use <strong>destructuring</strong> to extract props directly:{" "}
              <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">
                function Welcome({' {name, age} '})
              </code>{" "}
              instead of{" "}
              <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">
                function Welcome(props)
              </code>
              . It's cleaner and more readable!
            </InfoCard>
          </section>

          {/* Props Data Types */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Props Can Be Any Data Type
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Props aren't limited to strings. You can pass numbers, booleans, objects, arrays, functions, and even JSX:
            </p>
            <CodeBlock code={propsTypes} language="jsx" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-xs font-bold text-slate-700 mb-1">String & Number</p>
                <p className="text-xs text-slate-600">Most common - pass text and numeric data</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-xs font-bold text-slate-700 mb-1">Objects & Arrays</p>
                <p className="text-xs text-slate-600">Pass complex data structures</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-xs font-bold text-slate-700 mb-1">Functions</p>
                <p className="text-xs text-slate-600">Handle events and callbacks</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-xs font-bold text-slate-700 mb-1">JSX</p>
                <p className="text-xs text-slate-600">Nest components and content</p>
              </div>
            </div>
          </section>

          {/* Children Prop */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Special Prop: children
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              The <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm">children</code> prop contains everything between the opening and closing tags:
            </p>
            <CodeBlock code={childrenProp} language="jsx" />
            <div className="bg-emerald-50 border-l-4 border-emerald-600 rounded-lg p-4 mt-4">
              <p className="text-emerald-800 text-sm leading-relaxed">
                <strong>Why is children useful?</strong> It makes components more flexible. Instead of passing 
                all content as separate props, you can wrap any content inside the component tags. This is 
                perfect for layout components like Card, Modal, or Container.
              </p>
            </div>
          </section>

          {/* Props vs State */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Props vs State - Understanding the Difference
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Props and state are both used to store data, but they serve different purposes:
            </p>
            <CodeBlock code={propsVsState} language="jsx" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                  <CheckCircle size={16} className="text-blue-600" /> Props
                </h4>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Passed from parent to child</li>
                  <li>• Read-only (immutable)</li>
                  <li>• Help make components reusable</li>
                  <li>• Can change when parent re-renders</li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-bold text-green-900 mb-2 flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" /> State
                </h4>
                <ul className="text-xs text-green-800 space-y-1">
                  <li>• Managed inside the component</li>
                  <li>• Mutable (can be changed)</li>
                  <li>• Changes trigger re-renders</li>
                  <li>• Use useState hook to create it</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Default Props */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Default Props Values
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Provide fallback values in case a prop isn't passed:
            </p>
            <CodeBlock code={defaultProps} language="jsx" />
            <AlertTriangle className="w-5 h-5 text-amber-600 mb-2" />
            <p className="text-amber-800 text-sm">
              Default props prevent errors when required data is missing. They make your components 
              more robust and user-friendly.
            </p>
          </section>

          {/* Practice Exercise */}
          <section className="mb-9">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
                <Code size={20} /> Practice Time!
              </h3>
              <p className="text-blue-800 text-sm mb-4">
                Create a UserCard component that accepts name, role, and email as props. Display them in a nice card format:
              </p>
              <CodeBlock code={`// Practice: UserCard Component
function UserCard({ name, role, email }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>{role}</p>
      <a href="mailto:{email}">{email}</a>
    </div>
  );
}

// Use it:
<UserCard 
  name="Zulqarnain"
  role="Developer"
  email="dev@example.com"
/>`} language="jsx" />
            </div>
          </section>

          {/* Navigation */}
          <div className="flex justify-between items-center gap-4">
            <button
              onClick={() => navigate("/React/react-components")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"
            >
              <ChevronLeft size={15} /> Previous
            </button>
            <button
              onClick={() => navigate("/React/react-state")}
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

export default ReactPropsPage;