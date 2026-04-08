import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Code,
  Play,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Box,
  FunctionSquare,
  List,
  Hash,
  Sparkles,
} from "lucide-react";

// ─── Inline Sidebar (no external import) ────────────────────────────────────
const sidebarSections = [
  {
    title: "React Tutorial",
    items: [
      "React HOME","React Introduction","React Getting Started","React ES6",
      "React Render HTML","React JSX","React Components","React Class Components",
      "React Function Components","React Props","React State","React Lifecycle",
      "React Events","React Forms","React Router","React Hooks","React useState",
      "React useEffect","React useContext","React useRef","React useMemo",
      "React useCallback","React Conditional Rendering","React Lists","React Keys",
      "React Styling","React CSS","React Sass","React Bootstrap","React Tailwind",
    ],
  },
  {
    title: "Advanced React",
    items: [
      "React Performance","React Code Splitting","React Lazy Loading","React Suspense",
      "React Error Boundaries","React Context API","React Portals","React Refs",
      "React ForwardRef","React Custom Hooks",
    ],
  },
  {
    title: "React Ecosystem",
    items: [
      "React Redux","React Toolkit","React Query","React Axios","React Testing",
      "React Jest","React Deployment",
    ],
  },
];

// ─── Syntax Highlighter (CSS-class based, no external lib) ──────────────────
function CodeBlock({ code, language = "jsx" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlight = (src: string) => {
    const keywords = /\b(import|export|default|from|return|const|let|var|function|class|extends|super|constructor|new|if|else|for|while|of|in|async|await|true|false|null|undefined|this|static|get|set|yield|typeof|instanceof)\b/g;
    const strings = /(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g;
    const comments = /(\/\/.*|\/\*[\s\S]*?\*\/)/g;
    const jsxAttr = /\b([a-zA-Z]+)(?==)/g;
    const arrowFunc = /=>/g;
    const templateLiteral = /\$\{.*?\}/g;

    return src
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(comments,   '<span style="color:#6A9955">$1</span>')
      .replace(strings,    '<span style="color:#CE9178">$&</span>')
      .replace(templateLiteral, '<span style="color:#DCDCAA">$&</span>')
      .replace(keywords,   '<span style="color:#569CD6;font-weight:600">$1</span>')
      .replace(arrowFunc,  '<span style="color:#C586C0">$&</span>')
      .replace(/(&lt;\/?[A-Za-z][A-Za-z0-9.]*)/g, '<span style="color:#4EC9B0">$1</span>')
      .replace(jsxAttr,    '<span style="color:#9CDCFE">$1</span>');
  };

  return (
    <div style={{
      borderRadius: 10,
      overflow: "hidden",
      border: "1px solid #e2e8f0",
      boxShadow: "0 4px 24px 0 rgba(0,0,0,0.07)",
      marginTop: 16,
      marginBottom: 16,
    }}>
      <div style={{
        background: "#1e293b",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 16px",
      }}>
        <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
          <span style={{ marginLeft: 8, color: "#94a3b8", fontSize: 12, fontFamily: "monospace" }}>{language.toUpperCase()}</span>
        </div>
        <button
          onClick={copy}
          style={{
            background: copied ? "#22c55e22" : "#ffffff18",
            border: "1px solid #ffffff22",
            borderRadius: 6,
            padding: "4px 10px",
            color: copied ? "#22c55e" : "#94a3b8",
            cursor: "pointer",
            fontSize: 12,
            display: "flex",
            alignItems: "center",
            gap: 5,
            transition: "all .2s",
          }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <div style={{
        background: "#0d1117",
        padding: "20px 24px",
        overflowX: "auto",
      }}>
        <pre style={{ margin: 0, fontFamily: "'Fira Code', 'Cascadia Code', monospace", fontSize: 14, lineHeight: 1.7 }}>
          <code
            style={{ color: "#d4d4d4" }}
            dangerouslySetInnerHTML={{ __html: highlight(code) }}
          />
        </pre>
      </div>

      <div style={{
        background: "#f8fafc",
        borderTop: "1px solid #e2e8f0",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
      }}>
        <button style={{
          background: "linear-gradient(135deg, #059669, #10b981)",
          color: "#fff",
          border: "none",
          borderRadius: 7,
          padding: "7px 18px",
          fontWeight: 600,
          fontSize: 13,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 6,
          boxShadow: "0 2px 8px #10b98140",
          transition: "opacity .15s",
        }}>
          <Play size={14} fill="white" /> Try it Yourself »
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
const ReactES6Page = () => {
  const [activeItem, setActiveItem] = useState("React ES6");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const arrowFunctionExample = `// ES5 function
function greet(name) {
  return "Hello " + name;
}

// ES6 Arrow function
const greet = (name) => "Hello " + name;

// Arrow function with multiple parameters
const add = (a, b) => a + b;

// Arrow function with no parameters
const sayHello = () => console.log("Hello!");`;

  const templateLiteralsExample = `// ES5 string concatenation
const name = "John";
const age = 30;
const message = "My name is " + name + " and I am " + age + " years old.";

// ES6 Template Literals
const message = \`My name is \${name} and I am \${age} years old.\`;

// Multi-line strings
const html = \`
  <div>
    <h1>Hello \${name}!</h1>
    <p>Welcome to React</p>
  </div>
\`;`;

  const destructuringExample = `// Object Destructuring
const person = { firstName: "John", lastName: "Doe", age: 30 };

// ES5
const firstName = person.firstName;
const lastName = person.lastName;

// ES6 Destructuring
const { firstName, lastName, age } = person;

// Array Destructuring
const colors = ["red", "green", "blue"];
const [firstColor, secondColor] = colors;

// Function parameter destructuring
const displayPerson = ({ firstName, lastName }) => {
  console.log(\`\${firstName} \${lastName}\`);
};`;

  const spreadOperatorExample = `// Spread operator for arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2]; // [1,2,3,4,5,6]

// Spread operator for objects
const obj1 = { name: "John", age: 30 };
const obj2 = { ...obj1, city: "New York" };
// { name: "John", age: 30, city: "New York" }

// Spread in function calls
const numbers = [1, 2, 3, 4, 5];
const max = Math.max(...numbers);`;

  const classesExample = `// ES6 Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return \`Hello, my name is \${this.name}\`;
  }
}

// Inheritance
class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }

  study() {
    return \`\${this.name} is studying for grade \${this.grade}\`;
  }
}

const john = new Student("John", 20, "A");`;

  const modulesExample = `// person.js
export const name = "John";
export const age = 30;

export function greet() {
  return "Hello!";
}

export default class Person {
  constructor(name) {
    this.name = name;
  }
}

// app.js
import Person, { name, age, greet } from './person.js';

// Import everything as a namespace
import * as PersonModule from './person.js';`;

  const mapFilterReduceExample = `// map() - transform array elements
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
// [2, 4, 6, 8, 10]

// filter() - filter array elements
const evenNumbers = numbers.filter(n => n % 2 === 0);
// [2, 4]

// reduce() - accumulate values
const sum = numbers.reduce((total, n) => total + n, 0);
// 15

// Combining array methods
const users = [
  { name: "John", age: 25 },
  { name: "Jane", age: 30 },
  { name: "Bob", age: 18 }
];

const adultNames = users
  .filter(user => user.age >= 21)
  .map(user => user.name);
// ["John", "Jane"]`;

  const NAV_BTN: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "8px 18px", borderRadius: 7, border: "1.5px solid #e2e8f0",
    background: "#fff", color: "#334155", fontWeight: 600, fontSize: 14,
    cursor: "pointer", transition: "all .15s",
    boxShadow: "0 1px 4px #0001",
  };

  const SECTION_STYLE: React.CSSProperties = {
    marginBottom: 36,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');

        * { box-sizing: border-box; }

        body, #root { font-family: 'Plus Jakarta Sans', sans-serif; }

        .sidebar-link {
          display: block;
          padding: 7px 14px;
          border-radius: 7px;
          font-size: 13.5px;
          color: #475569;
          text-decoration: none;
          cursor: pointer;
          transition: background .13s, color .13s;
          line-height: 1.4;
        }
        .sidebar-link:hover { background: #f1f5f9; color: #0ea5e9; }
        .sidebar-link.active { background: #ecfdf5; color: #059669; font-weight: 700; }

        .nav-btn:hover { background: #f1f5f9 !important; border-color: #cbd5e1 !important; }

        .card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #0000000f !important; }
        .card { transition: transform .2s, box-shadow .2s; }

        @media (max-width: 1024px) {
          .sidebar-panel { transform: translateX(-100%); transition: transform .25s; }
          .sidebar-panel.open { transform: translateX(0); }
        }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Plus Jakarta Sans', sans-serif", marginTop: 96 }}>
       <div className="flex flex-col lg:flex-row relative">

          {sidebarOpen && (
            <div
              onClick={() => setSidebarOpen(false)}
              style={{
                position: "fixed", inset: 0, background: "#00000040",
                zIndex: 40, display: "block",
              }}
            />
          )}

          <aside
            className={`sidebar-panel${sidebarOpen ? " open" : ""}`}
            style={{
              width: 256, flexShrink: 0, height: "calc(100vh - 96px)",
              position: "sticky", top: 96, overflowY: "auto",
              background: "#fff", borderRight: "1px solid #e2e8f0",
              padding: "20px 10px",
              zIndex: 50,
            }}
          >
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "6px 12px 16px",
              borderBottom: "1px solid #f1f5f9", marginBottom: 10,
            }}>
              <span style={{
                background: "#059669", borderRadius: 8,
                width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Code size={15} color="#fff" />
              </span>
              <span style={{ fontWeight: 800, fontSize: 14, color: "#0f172a" }}>React Tutorial</span>
            </div>

            {sidebarSections.map((sec) => (
              <div key={sec.title} style={{ marginBottom: 18 }}>
                <div style={{
                  fontSize: 10.5, fontWeight: 800, letterSpacing: "0.1em",
                  color: "#94a3b8", textTransform: "uppercase",
                  padding: "0 14px", marginBottom: 4,
                }}>
                  {sec.title}
                </div>
                {sec.items.map((item) => (
                  <span
                    key={item}
                    className={`sidebar-link${activeItem === item ? " active" : ""}`}
                    onClick={() => { setActiveItem(item); setSidebarOpen(false); }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </aside>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              position: "fixed",
              bottom: 20,
              right: 20,
              zIndex: 50,
              width: 48,
              height: 48,
              borderRadius: 999,
              background: "#059669",
              color: "#fff",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px #05966960",
              cursor: "pointer",
            }}
            className="lg:hidden"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <main style={{ flex: 1, minWidth: 0, padding: "32px 0 64px" }}>
            <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 28px" }}>

              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#94a3b8", marginBottom: 24 }}>
                <Home size={14} />
                <ChevronRight size={13} />
                <span style={{ color: "#64748b" }}>React</span>
                <ChevronRight size={13} />
                <span style={{ color: "#059669", fontWeight: 600 }}>React ES6</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 32 }}>
                <button className="nav-btn" style={NAV_BTN}><ChevronLeft size={15} /> React Getting Started</button>
                <button className="nav-btn" style={{ ...NAV_BTN, background: "#059669", color: "#fff", border: "1.5px solid #059669", boxShadow: "0 2px 10px #05966940" }}>
                  Next <ChevronRight size={15} />
                </button>
              </div>

              <div style={{
                background: "linear-gradient(135deg, #ecfdf5 0%, #eff6ff 100%)",
                border: "1.5px solid #d1fae5",
                borderRadius: 14,
                padding: "28px 32px",
                marginBottom: 36,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{
                    background: "#059669", color: "#fff",
                    fontSize: 11, fontWeight: 700, letterSpacing: "0.06em",
                    padding: "3px 10px", borderRadius: 20, textTransform: "uppercase",
                  }}>Prerequisite</span>
                  <span style={{ color: "#94a3b8", fontSize: 13 }}>React › ES6</span>
                </div>
                <h1 style={{ fontSize: 36, fontWeight: 800, color: "#0f172a", margin: "0 0 10px", lineHeight: 1.2 }}>
                  React ES6
                </h1>
                <p style={{ color: "#475569", fontSize: 16, margin: 0, lineHeight: 1.7 }}>
                  ES6 (ECMAScript 2015) is a major update to JavaScript that adds powerful features used extensively in React development. Understanding these features is essential for writing modern React code.
                </p>
              </div>

              {/* Why ES6 for React */}
              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Why ES6 for React?
                </h2>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: 14,
                }}>
                  {[
                    { icon: <FunctionSquare size={18} />, title: "Arrow Functions", desc: "Simpler syntax, lexical 'this'" },
                    { icon: <Box size={18} />, title: "Destructuring", desc: "Extract values from objects/arrays" },
                    { icon: <List size={18} />, title: "Spread/Rest", desc: "Copy and merge data easily" },
                    { icon: <Hash size={18} />, title: "Template Literals", desc: "String interpolation & multiline" },
                  ].map((c) => (
                    <div key={c.title} className="card" style={{
                      background: "#fff", border: "1.5px solid #e2e8f0",
                      borderRadius: 12, padding: "16px 18px",
                      boxShadow: "0 2px 8px #0000000a",
                    }}>
                      <div style={{ color: "#059669", marginBottom: 8 }}>{c.icon}</div>
                      <div style={{ fontWeight: 700, color: "#0f172a", fontSize: 14, marginBottom: 4 }}>{c.title}</div>
                      <div style={{ color: "#64748b", fontSize: 13, lineHeight: 1.5 }}>{c.desc}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Arrow Functions */}
              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Arrow Functions
                </h2>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 0 }}>
                  Arrow functions provide a shorter syntax and automatically bind the <code style={{ background: "#f1f5f9", padding: "2px 6px", borderRadius: 5 }}>this</code> value.
                </p>
                <CodeBlock code={arrowFunctionExample} language="jsx" />
              </section>

              {/* Template Literals */}
              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Template Literals
                </h2>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 0 }}>
                  Template literals allow embedded expressions and multi-line strings using backticks.
                </p>
                <CodeBlock code={templateLiteralsExample} language="jsx" />
              </section>

              {/* Destructuring */}
              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Destructuring
                </h2>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 0 }}>
                  Destructuring unpacks values from objects and arrays into distinct variables — heavily used in React props.
                </p>
                <CodeBlock code={destructuringExample} language="jsx" />
              </section>

              {/* Spread Operator */}
              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Spread Operator (...)
                </h2>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 0 }}>
                  The spread operator expands iterables and objects — perfect for immutably updating state in React.
                </p>
                <CodeBlock code={spreadOperatorExample} language="jsx" />
              </section>

              {/* Classes */}
              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Classes
                </h2>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 0 }}>
                  ES6 classes are syntactical sugar over prototypes — used for React class components (though functional components are now preferred).
                </p>
                <CodeBlock code={classesExample} language="jsx" />
              </section>

              {/* Modules */}
              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  ES6 Modules (import/export)
                </h2>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 0 }}>
                  Modules allow you to split code into separate files — essential for organizing React components.
                </p>
                <CodeBlock code={modulesExample} language="jsx" />
              </section>

              {/* Array Methods */}
              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Array Methods: map, filter, reduce
                </h2>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 0 }}>
                  These methods are used constantly in React for rendering lists and transforming data.
                </p>
                <CodeBlock code={mapFilterReduceExample} language="jsx" />
              </section>

              {/* Did You Know */}
              <section style={SECTION_STYLE}>
                <div style={{
                  background: "linear-gradient(135deg, #fffbeb, #fef9c3)",
                  border: "1.5px solid #fde68a",
                  borderRadius: 12,
                  padding: "20px 24px",
                }}>
                  <h3 style={{ fontWeight: 800, fontSize: 16, color: "#92400e", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
                    <Sparkles size={17} color="#d97706" /> Pro Tips
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: 20, color: "#78350f", fontSize: 14, lineHeight: 2 }}>
                    <li><strong>Always use <code>const</code></strong> by default — only use <code>let</code> when you need to reassign</li>
                    <li><strong>Arrow functions</strong> are preferred in functional components for event handlers</li>
                    <li><strong>Destructuring props</strong> makes your component code cleaner: <code>const {"{"} name, age {"}"} = props;</code></li>
                    <li><strong>Spread operator</strong> is perfect for updating state immutably in React</li>
                    <li><strong>map()</strong> is the go-to method for rendering lists from arrays in JSX</li>
                  </ul>
                </div>
              </section>

{/* Comparison Table */}
<section style={SECTION_STYLE}>
  <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
    <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
    ES5 vs ES6 Quick Reference
  </h2>
  <div style={{
    background: "#fff",
    border: "1.5px solid #e2e8f0",
    borderRadius: 12,
    overflow: "auto",
  }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
      <thead>
        <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
          <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 700, color: "#0f172a" }}>ES5</th>
          <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 700, color: "#0f172a" }}>ES6</th>
        </tr>
      </thead>
      <tbody>
        <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
          <td style={{ padding: "10px 16px", color: "#475569", fontFamily: "monospace" }}>var x = 5;</td>
          <td style={{ padding: "10px 16px", color: "#475569", fontFamily: "monospace" }}>const x = 5; / let y = 10;</td>
        </tr>
        <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
          <td style={{ padding: "10px 16px", color: "#475569", fontFamily: "monospace" }}>function() {"{"} return "hi"; {"}"}</td>
          <td style={{ padding: "10px 16px", color: "#475569", fontFamily: "monospace" }}>() =&gt; "hi"</td>
        </tr>
        <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
          <td style={{ padding: "10px 16px", color: "#475569", fontFamily: "monospace" }}>"Hello " + name</td>
          <td style={{ padding: "10px 16px", color: "#475569", fontFamily: "monospace" }}>{`\`Hello \${name}\``}</td>
        </tr>
        <tr>
          <td style={{ padding: "10px 16px", color: "#475569", fontFamily: "monospace" }}>module.exports = {"{"} name {"}"}</td>
          <td style={{ padding: "10px 16px", color: "#475569", fontFamily: "monospace" }}>export default name</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 40 }}>
                <button className="nav-btn" style={NAV_BTN}><ChevronLeft size={15} /> React Getting Started</button>
                <button className="nav-btn" style={{ ...NAV_BTN, background: "#059669", color: "#fff", border: "1.5px solid #059669", boxShadow: "0 2px 10px #05966940" }}>
                  Next <ChevronRight size={15} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card" style={{
                  background: "linear-gradient(135deg, #0f172a, #1e3a5f)",
                  borderRadius: 14, padding: "24px 24px",
                  boxShadow: "0 4px 20px #0f172a22",
                }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>💻</div>
                  <h3 style={{ fontWeight: 800, color: "#fff", margin: "0 0 8px", fontSize: 16 }}>Practice React</h3>
                  <p style={{ color: "#94a3b8", fontSize: 13, margin: "0 0 16px", lineHeight: 1.5 }}>Hands-on exercises to reinforce what you learn</p>
                  <button style={{
                    background: "#3b82f6", color: "#fff", border: "none",
                    borderRadius: 8, padding: "8px 18px", fontWeight: 700,
                    fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                  }}>
                    Start Practice <ArrowRight size={14} />
                  </button>
                </div>

                <div className="card" style={{
                  background: "linear-gradient(135deg, #fffbeb, #fef3c7)",
                  border: "1.5px solid #fde68a",
                  borderRadius: 14, padding: "24px 24px",
                  boxShadow: "0 4px 20px #d9770610",
                }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>🎯</div>
                  <h3 style={{ fontWeight: 800, color: "#92400e", margin: "0 0 8px", fontSize: 16 }}>React Interview Prep</h3>
                  <p style={{ color: "#b45309", fontSize: 13, margin: "0 0 16px", lineHeight: 1.5 }}>Top React interview questions & answers</p>
                  <button style={{
                    background: "#d97706", color: "#fff", border: "none",
                    borderRadius: 8, padding: "8px 18px", fontWeight: 700,
                    fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                  }}>
                    Start <ExternalLink size={14} />
                  </button>
                </div>
              </div>

            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default ReactES6Page;