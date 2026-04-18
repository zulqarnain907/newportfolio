import React, { useState } from "react";
import {
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  AlertTriangle,
  Info,
  CheckCircle2,
  XCircle,
  Puzzle,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// COPY BUTTON
// ─────────────────────────────────────────────────────────────────────────────
const CopyButton: React.FC<{ code: string }> = ({ code }) => {
  const [copied, setCopied] = useState(false);
  const handle = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handle}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white text-xs transition-all duration-150"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-green-400" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// CODE BLOCK
// ─────────────────────────────────────────────────────────────────────────────
const CodeBlock: React.FC<{ filename: string; code: string }> = ({
  filename,
  code,
}) => (
  <div className="rounded-xl overflow-hidden border border-gray-700 my-5 shadow-md">
    <div className="flex items-center justify-between px-4 py-2.5 bg-gray-800 border-b border-gray-700">
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/60" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <span className="w-3 h-3 rounded-full bg-green-500/60" />
        </div>
        <span className="text-xs font-mono text-gray-400 ml-1">{filename}</span>
      </div>
      <CopyButton code={code} />
    </div>
    <pre className="bg-gray-900 p-5 overflow-x-auto text-sm leading-7">
      <code className="font-mono text-gray-100 whitespace-pre">{code}</code>
    </pre>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// SECTION HEADING
// ─────────────────────────────────────────────────────────────────────────────
const SectionHeading: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900 mt-12 mb-3">
    <span className="w-1 h-6 rounded-full bg-violet-500 flex-shrink-0" />
    {children}
  </h2>
);

// ─────────────────────────────────────────────────────────────────────────────
// CALLOUT
// ─────────────────────────────────────────────────────────────────────────────
type CalloutType = "note" | "tip" | "warning";
const Callout: React.FC<{ type: CalloutType; children: React.ReactNode }> = ({
  type,
  children,
}) => {
  const map = {
    note: {
      bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-800",
      icon: <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />, label: "Note",
    },
    tip: {
      bg: "bg-violet-50", border: "border-violet-200", text: "text-violet-800",
      icon: <Lightbulb className="w-4 h-4 text-violet-500 flex-shrink-0 mt-0.5" />, label: "Tip",
    },
    warning: {
      bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800",
      icon: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />, label: "Warning",
    },
  };
  const s = map[type];
  return (
    <div className={`flex items-start gap-3 ${s.bg} border ${s.border} rounded-xl px-4 py-3 my-4 text-sm ${s.text} leading-relaxed`}>
      {s.icon}
      <div><span className="font-semibold">{s.label}: </span>{children}</div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INLINE CODE
// ─────────────────────────────────────────────────────────────────────────────
const IC: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <code className="bg-gray-100 text-gray-800 text-[13px] font-mono px-1.5 py-0.5 rounded-md border border-gray-200">
    {children}
  </code>
);

// ─────────────────────────────────────────────────────────────────────────────
// DO / DON'T
// ─────────────────────────────────────────────────────────────────────────────
const DoDont: React.FC<{ doCode: string; dontCode: string }> = ({
  doCode,
  dontCode,
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
    <div className="rounded-xl overflow-hidden border border-green-300 shadow-sm">
      <div className="flex items-center gap-2 px-4 py-2 bg-green-600">
        <CheckCircle2 className="w-4 h-4 text-white" />
        <span className="text-xs font-semibold text-white tracking-wide uppercase">Do</span>
      </div>
      <pre className="bg-gray-900 p-4 overflow-x-auto text-sm leading-7">
        <code className="font-mono text-green-300 whitespace-pre">{doCode}</code>
      </pre>
    </div>
    <div className="rounded-xl overflow-hidden border border-red-300 shadow-sm">
      <div className="flex items-center gap-2 px-4 py-2 bg-red-600">
        <XCircle className="w-4 h-4 text-white" />
        <span className="text-xs font-semibold text-white tracking-wide uppercase">Don't</span>
      </div>
      <pre className="bg-gray-900 p-4 overflow-x-auto text-sm leading-7">
        <code className="font-mono text-red-300 whitespace-pre">{dontCode}</code>
      </pre>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// COMPARISON TABLE
// ─────────────────────────────────────────────────────────────────────────────
const ComparisonTable: React.FC<{ headers: string[]; rows: string[][] }> = ({
  headers,
  rows,
}) => (
  <div className="overflow-x-auto my-5 rounded-xl border border-gray-200 shadow-sm">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-gray-50 border-b border-gray-200">
          {headers.map((h) => (
            <th key={h} className="px-4 py-3 text-left font-semibold text-gray-700">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {rows.map((row, i) => (
          <tr key={i} className="hover:bg-gray-50 transition-colors">
            {row.map((cell, j) => (
              <td key={j} className={`px-4 py-3 text-gray-700 ${j === 0 ? "font-mono text-xs text-violet-700 font-semibold" : ""}`}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE LIVE DEMO — component tree visualizer
// ─────────────────────────────────────────────────────────────────────────────
const ComponentTreeDemo: React.FC = () => {
  const [active, setActive] = useState<string | null>(null);

  const nodes = [
    { id: "App", label: "App", level: 0, desc: "Root component — entry point of the app. Renders the whole page." },
    { id: "Header", label: "Header", level: 1, desc: "Displays the navigation bar and logo at the top." },
    { id: "Main", label: "Main", level: 1, desc: "Holds the primary content of the page." },
    { id: "Footer", label: "Footer", level: 1, desc: "Renders copyright info and footer links." },
    { id: "NavLinks", label: "NavLinks", level: 2, desc: "List of navigation anchor links inside Header." },
    { id: "ProductList", label: "ProductList", level: 2, desc: "Maps over data and renders multiple ProductCard components." },
    { id: "ProductCard", label: "ProductCard", level: 3, desc: "Displays a single product — image, title, price, and button." },
  ];

  const indents: Record<number, string> = { 0: "ml-0", 1: "ml-6", 2: "ml-12", 3: "ml-18" };
  const colors: Record<number, string> = {
    0: "bg-violet-100 border-violet-400 text-violet-800",
    1: "bg-blue-50 border-blue-300 text-blue-800",
    2: "bg-teal-50 border-teal-300 text-teal-800",
    3: "bg-emerald-50 border-emerald-300 text-emerald-800",
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Puzzle className="w-4 h-4 text-violet-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: Component Tree</span>
        <span className="ml-auto text-xs text-gray-400">Click a component to learn more</span>
      </div>
      <div className="p-5 space-y-2">
        {nodes.map((n) => (
          <div key={n.id} className={`${indents[n.level]}`} style={{ marginLeft: n.level * 24 }}>
            <button
              onClick={() => setActive(active === n.id ? null : n.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-semibold transition-all ${colors[n.level]} hover:shadow-sm`}
            >
              <span className="font-mono text-xs opacity-60">&lt;</span>
              {n.label}
              <span className="font-mono text-xs opacity-60">/&gt;</span>
            </button>
            {active === n.id && (
              <div className="mt-1.5 ml-2 text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 leading-relaxed max-w-xs">
                {n.desc}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// QUIZ
// ─────────────────────────────────────────────────────────────────────────────
interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QuizWidget: React.FC<{ questions: QuizQuestion[] }> = ({ questions }) => {
  const [selected, setSelected] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [revealed, setRevealed] = useState<boolean[]>(Array(questions.length).fill(false));

  const handleSelect = (qIdx: number, oIdx: number) => {
    if (revealed[qIdx]) return;
    const s = [...selected]; s[qIdx] = oIdx; setSelected(s);
  };
  const handleReveal = (qIdx: number) => {
    if (selected[qIdx] === null) return;
    const r = [...revealed]; r[qIdx] = true; setRevealed(r);
  };

  return (
    <div className="my-6 space-y-6">
      {questions.map((q, qIdx) => {
        const isRevealed = revealed[qIdx];
        const isCorrect = selected[qIdx] === q.correctIndex;
        return (
          <div key={qIdx} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-gray-50 border-b border-gray-100 px-5 py-3">
              <p className="text-sm font-semibold text-gray-800">
                <span className="text-violet-600 font-bold mr-2">Q{qIdx + 1}.</span>
                {q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls = "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all duration-150 ";
                if (!isRevealed) {
                  cls += selected[qIdx] === oIdx
                    ? "border-violet-400 bg-violet-50 text-violet-800 font-medium"
                    : "border-gray-200 hover:border-violet-300 hover:bg-violet-50/50 text-gray-700";
                } else {
                  if (oIdx === q.correctIndex) cls += "border-green-400 bg-green-50 text-green-800 font-medium";
                  else if (selected[qIdx] === oIdx) cls += "border-red-300 bg-red-50 text-red-700 line-through";
                  else cls += "border-gray-100 text-gray-400";
                }
                return (
                  <button key={oIdx} onClick={() => handleSelect(qIdx, oIdx)} className={cls}>
                    <span className="font-mono text-xs mr-2 opacity-60">{String.fromCharCode(65 + oIdx)}.</span>
                    {opt}
                  </button>
                );
              })}
            </div>
            {!isRevealed ? (
              <div className="px-5 pb-4">
                <button
                  onClick={() => handleReveal(qIdx)}
                  disabled={selected[qIdx] === null}
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${selected[qIdx] !== null ? "bg-violet-500 hover:bg-violet-600 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
                >
                  Check Answer
                </button>
              </div>
            ) : (
              <div className={`mx-5 mb-4 px-4 py-3 rounded-xl text-sm ${isCorrect ? "bg-green-50 border border-green-200 text-green-800" : "bg-red-50 border border-red-200 text-red-800"}`}>
                <span className="font-bold mr-1">{isCorrect ? "✅ Correct!" : "❌ Incorrect."}</span>
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
const ReactComponentsPage: React.FC = () => {

  // ── code snippets ──────────────────────────────────────────────────────────

  const firstComponent = `// Greeting.jsx
function Greeting() {
  return <h1>Hello, World!</h1>;
}

export default Greeting;`;

  const usingComponent = `// App.jsx
import Greeting from './Greeting';

function App() {
  return (
    <div>
      <Greeting />
      <Greeting />
      <Greeting />
    </div>
  );
}

export default App;`;

  const arrowComponent = `// Both styles are equally valid in React

// ── Function Declaration ───────────────────────
function Welcome() {
  return <h2>Welcome!</h2>;
}

// ── Arrow Function Expression ─────────────────
const Welcome = () => {
  return <h2>Welcome!</h2>;
};

// ── Arrow Function (implicit return) ──────────
const Welcome = () => <h2>Welcome!</h2>;`;

  const propsBasic = `// Button.jsx — accepts props
function Button({ label, color }: { label: string; color: string }) {
  return (
    <button style={{ backgroundColor: color }}>
      {label}
    </button>
  );
}

// App.jsx — passes props
function App() {
  return (
    <div>
      <Button label="Save"   color="green" />
      <Button label="Delete" color="red"   />
      <Button label="Edit"   color="blue"  />
    </div>
  );
}`;

  const defaultProps = `// ProfileCard.jsx
function ProfileCard({
  name,
  role = "Member",        // default prop value
  avatarUrl = "/default-avatar.png",
}: {
  name: string;
  role?: string;
  avatarUrl?: string;
}) {
  return (
    <div className="card">
      <img src={avatarUrl} alt={name} />
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}

// Usage
<ProfileCard name="Sara" />                      // role = "Member"
<ProfileCard name="Ali" role="Admin" />          // role = "Admin"`;

  const childrenProp = `// Card.jsx — uses children prop
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}

// App.jsx — anything between tags becomes children
function App() {
  return (
    <Card title="My Profile">
      <p>Name: Ahmed</p>
      <p>Role: Developer</p>
      <button>Edit Profile</button>
    </Card>
  );
}`;

  const compositionExample = `// Small, focused components
function Avatar({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} className="avatar" />;
}

function UserInfo({ name, email }: { name: string; email: string }) {
  return (
    <div>
      <p className="name">{name}</p>
      <p className="email">{email}</p>
    </div>
  );
}

// Composed into one larger component
function UserCard({ user }: { user: User }) {
  return (
    <div className="user-card">
      <Avatar src={user.photo} alt={user.name} />
      <UserInfo name={user.name} email={user.email} />
    </div>
  );
}`;

  const exportStyles = `// ── Named Export ──────────────────────────────
export function Button() { ... }

// Import (must use exact name)
import { Button } from './Button';


// ── Default Export ─────────────────────────────
function Button() { ... }
export default Button;

// Import (can use any name)
import Button from './Button';
import Btn   from './Button';   // also valid


// ── Named + Default together ───────────────────
export function IconButton() { ... }   // named
export default function Button() { }  // default`;

  const doCode = `// ✅ Component name starts with capital letter
function UserCard() {
  return <div>User</div>;
}

// ✅ One component per file (recommended)
// UserCard.jsx → exports UserCard

// ✅ Keep components small & focused
function Avatar({ src }: { src: string }) {
  return <img src={src} alt="avatar" />;
}`;

  const dontCode = `// ❌ Lowercase = React treats it as HTML tag
function userCard() {
  return <div>User</div>;   // renders <usercard>, not a component!
}

// ❌ Avoid giant components doing everything
function Page() {
  // 300 lines of mixed logic, layout, data...
  // Hard to read, test, or reuse
}`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What is the correct way to name a React component?",
      options: ["myComponent", "my_component", "MyComponent", "mycomponent"],
      correctIndex: 2,
      explanation: "React component names must start with a capital letter. Lowercase names are treated as plain HTML tags by React.",
    },
    {
      question: "What is the purpose of props in React?",
      options: [
        "To store data that changes over time inside a component",
        "To pass data from a parent component to a child component",
        "To style a component with CSS",
        "To fetch data from an API",
      ],
      correctIndex: 1,
      explanation: "Props (short for properties) allow you to pass data from a parent component down to a child component, making components reusable.",
    },
    {
      question: "Which special prop lets you pass JSX elements as content between component tags?",
      options: ["content", "innerHTML", "children", "slots"],
      correctIndex: 2,
      explanation: "The children prop automatically receives anything placed between the opening and closing tags of a component.",
    },
    {
      question: "What does component composition mean in React?",
      options: [
        "Writing CSS inside a component file",
        "Combining smaller components together to build larger UIs",
        "Using TypeScript types inside components",
        "Exporting multiple components from one file",
      ],
      correctIndex: 1,
      explanation: "Composition means building complex UIs by combining small, focused, reusable components — rather than writing one giant component.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── sticky nav ──────────────────────────────────────────────────── */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
        <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>
        <span className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400 font-mono">
          React
          <ChevronRight className="w-3 h-3" />
          <span className="text-violet-600 font-semibold">Component Structure</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-violet-500 hover:bg-violet-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* ── body ────────────────────────────────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* ── hero card ─────────────────────────────────────────────────── */}
        <div className="bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-violet-700 bg-violet-100 border border-violet-200 px-3 py-1 rounded-full mb-3 uppercase">
            Tutorial
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
            Component Structure
          </h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            Components are the building blocks of every React application. Learn
            how to create, reuse, and compose them to build any UI you can imagine.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Your First Component",
              "Function vs Arrow",
              "Props",
              "Default Props",
              "children Prop",
              "Composition",
              "Exports",
              "Naming Rules",
            ].map((tag) => (
              <span key={tag} className="text-xs font-medium bg-white border border-violet-200 text-violet-700 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ── what is a component ───────────────────────────────────────── */}
        <SectionHeading>What is a Component?</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          A React component is a <strong>JavaScript function</strong> that
          returns JSX. Think of it like a custom HTML tag you define yourself —
          reusable, self-contained, and composable. Every React UI, no matter
          how complex, is built from components nested inside each other.
        </p>

        <Callout type="note">
          React components are just functions. If a function returns JSX and its
          name starts with a capital letter, React treats it as a component.
        </Callout>

        {/* ── your first component ──────────────────────────────────────── */}
        <SectionHeading>Your First Component</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Creating a component is as simple as writing a function that returns
          JSX and exporting it. You can then use it anywhere like an HTML tag.
        </p>

        <CodeBlock filename="Greeting.jsx" code={firstComponent} />
        <CodeBlock filename="App.jsx" code={usingComponent} />

        <Callout type="tip">
          Notice how <IC>&lt;Greeting /&gt;</IC> is used three times. This is
          the power of components — write once, reuse anywhere.
        </Callout>

        {/* ── function vs arrow ─────────────────────────────────────────── */}
        <SectionHeading>Function Declaration vs Arrow Function</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          You can write React components as a <strong>function declaration</strong>{" "}
          or as an <strong>arrow function expression</strong>. Both work
          identically — it's a matter of personal or team style preference.
        </p>

        <CodeBlock filename="Welcome.jsx" code={arrowComponent} />

        <ComparisonTable
          headers={["Style", "Hoisted?", "Common Use"]}
          rows={[
            ["function Foo() {}", "Yes — can be used before defined", "Components, page-level functions"],
            ["const Foo = () => {}", "No — must be defined first", "Callbacks, utility functions, components"],
            ["const Foo = () =>", "No", "Simple one-liner returns"],
          ]}
        />

        {/* ── component tree ────────────────────────────────────────────── */}
        <SectionHeading>The Component Tree</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React apps are structured as a <strong>tree of components</strong>.
          The root is always <IC>App</IC>, and every other component is a
          descendant. Data flows <em>down</em> the tree via props.
        </p>

        <ComponentTreeDemo />

        {/* ── props ─────────────────────────────────────────────────────── */}
        <SectionHeading>Passing Data with Props</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <strong>Props</strong> (short for properties) are how you pass data
          from a parent component to a child. They look like HTML attributes on
          the component tag. Inside the component, props are received as a
          function argument.
        </p>

        <CodeBlock filename="Button.jsx" code={propsBasic} />

        <Callout type="warning">
          Props are <strong>read-only</strong>. A child component must never
          modify its own props — that would break the predictable data flow.
          Use state (covered in the next lesson) for data that changes.
        </Callout>

        {/* ── default props ─────────────────────────────────────────────── */}
        <SectionHeading>Default Prop Values</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          You can define fallback values for props directly in the function
          parameter using JavaScript default values. This makes props optional
          and keeps your component safe when a value is not provided.
        </p>

        <CodeBlock filename="ProfileCard.jsx" code={defaultProps} />

        {/* ── children ──────────────────────────────────────────────────── */}
        <SectionHeading>The children Prop</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React automatically provides a special prop called{" "}
          <IC>children</IC>. It contains whatever JSX you place{" "}
          <em>between</em> the opening and closing tags of your component. This
          is how you build wrapper or layout components.
        </p>

        <CodeBlock filename="Card.jsx" code={childrenProp} />

        <Callout type="tip">
          The <IC>children</IC> prop is incredibly powerful — it lets you build
          flexible layout components like modals, cards, tooltips, and panels
          without knowing their content in advance.
        </Callout>

        {/* ── composition ───────────────────────────────────────────────── */}
        <SectionHeading>Component Composition</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <strong>Composition</strong> means building complex UIs by combining
          small, focused components. Each component should ideally do{" "}
          <em>one thing well</em>. This makes your code easier to read, test,
          and reuse across different parts of the app.
        </p>

        <CodeBlock filename="UserCard.jsx" code={compositionExample} />

        {/* ── exports ───────────────────────────────────────────────────── */}
        <SectionHeading>Named vs Default Exports</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React components need to be exported so other files can import and use
          them. There are two kinds of exports — <strong>default</strong> and{" "}
          <strong>named</strong>. Most components use a default export, but a
          file can have multiple named exports.
        </p>

        <CodeBlock filename="Button.jsx" code={exportStyles} />

        <ComparisonTable
          headers={["Type", "Syntax", "Import Syntax", "Limit per file"]}
          rows={[
            ["Default", "export default Foo", "import Foo from './Foo'", "1"],
            ["Named", "export function Foo", "import { Foo } from './Foo'", "Unlimited"],
          ]}
        />

        {/* ── do / don't ────────────────────────────────────────────────── */}
        <SectionHeading>Common Mistakes</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-1">
          These are the most common component mistakes beginners make:
        </p>

        <DoDont doCode={doCode} dontCode={dontCode} />

        {/* ── naming rules summary ──────────────────────────────────────── */}
        <SectionHeading>Component Naming Rules</SectionHeading>

        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-4">
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-800">Rules to Remember</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["Must start with capital", "UserCard ✅   userCard ❌   usercard ❌"],
              ["Use PascalCase", "ProductList ✅   product_list ❌"],
              ["Descriptive name", "UserAvatar ✅   Comp1 ❌"],
              ["One component per file", "UserCard.jsx ✅   components.jsx (many) ❌"],
              ["File name = Component name", "UserCard.jsx exports UserCard ✅"],
            ].map(([rule, example]) => (
              <li key={rule as string} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-5 py-3 text-sm">
                <span className="font-semibold text-gray-800 sm:w-48 flex-shrink-0">{rule}</span>
                <span className="font-mono text-xs text-gray-500">{example}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── cheat sheet ───────────────────────────────────────────────── */}
        <SectionHeading>Quick Reference</SectionHeading>

        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">Components Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["function Foo() { return JSX }", "Define a component"],
              ["export default Foo", "Export component for use in other files"],
              ["<Foo />", "Use (render) a component"],
              ["<Foo name='Ali' />", "Pass a prop to a component"],
              ["{ name }", "Destructure a prop inside component"],
              ["role = 'Member'", "Default prop value"],
              ["children", "Content placed between component tags"],
              ["<Foo><p>...</p></Foo>", "Passing children"],
            ].map(([code, desc]) => (
              <li key={code} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-5 py-3 text-sm hover:bg-gray-50 transition-colors">
                <IC>{code}</IC>
                <span className="text-gray-600">{desc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── quiz ──────────────────────────────────────────────────────── */}
        <SectionHeading>Test Your Knowledge</SectionHeading>
        <p className="text-gray-600 text-[15px] mb-1">
          Select an answer and hit <strong>Check Answer</strong> to see if you've got it.
        </p>

        <QuizWidget questions={quizQuestions} />

        {/* ── next steps ────────────────────────────────────────────────── */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          You now know how to create and compose React components. The next big
          topic is <strong>Props and State</strong> — how components receive
          data and how they manage changes over time.
        </p>

        <div className="bg-gradient-to-br from-gray-50 to-violet-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">Up next in this series:</p>
          <div className="space-y-2">
            {[
              ["Props and State", "Learn how data flows into components and how to manage changes"],
              ["React Render HTML", "Understand how React renders your JSX to the real DOM"],
              ["React Elements", "The smallest building block — what React.createElement returns"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-violet-200 hover:shadow-md transition-all cursor-pointer">
                <ChevronRight className="w-4 h-4 text-violet-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── bottom nav ────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between mt-12">
          <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 px-4 py-2 rounded-lg transition-colors shadow-sm">
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-violet-500 hover:bg-violet-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReactComponentsPage;