import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

// ─── Types ────────────────────────────────────────────────────────────────────

type Language = "HTML + CSS + JS" | "JavaScript";

interface CodeBlockProps {
  code: string;
  language?: Language;
  title?: string;
}

// ─── Shared Components ────────────────────────────────────────────────────────

function CodeBlock({ code, language = "JavaScript", title }: CodeBlockProps) {
  const navigate = useNavigate();
  const handleTryIt = useCallback(() => {
    navigate("/all-compilers", { state: { code, language } });
  }, [navigate, code, language]);

  return (
    <div className="my-5 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
          </div>
          {title && <span className="text-xs font-mono text-gray-400">{title}</span>}
        </div>
        <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded-full border border-indigo-800/60">
          {language}
        </span>
      </div>
      <div className="bg-gray-950 overflow-x-auto">
        <pre className="p-5 text-sm font-mono text-gray-200 leading-relaxed whitespace-pre">
          <code>{code}</code>
        </pre>
      </div>
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-900 border-t border-gray-800">
        <span className="text-xs text-gray-500 font-mono">✦ Example</span>
        <button
          onClick={handleTryIt}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-green-600 hover:bg-green-500 active:scale-95 transition-all duration-150 text-white text-sm font-semibold shadow-md cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
          Try it Yourself »
        </button>
      </div>
    </div>
  );
}

function NoteBox({
  type,
  children,
}: {
  type: "note" | "warning" | "tip";
  children: React.ReactNode;
}) {
  const styles = {
    note: { wrapper: "bg-blue-50 border-l-4 border-blue-500", label: "text-blue-700 font-bold", text: "text-blue-800", icon: "ℹ️" },
    warning: { wrapper: "bg-yellow-50 border-l-4 border-yellow-500", label: "text-yellow-700 font-bold", text: "text-yellow-800", icon: "⚠️" },
    tip: { wrapper: "bg-green-50 border-l-4 border-green-500", label: "text-green-700 font-bold", text: "text-green-800", icon: "💡" },
  };
  const s = styles[type];
  return (
    <div className={`${s.wrapper} rounded-r-xl px-4 py-3 my-4`}>
      <p className={`${s.text} text-sm leading-relaxed`}>
        <span className={`${s.label} mr-1`}>
          {s.icon} {type.charAt(0).toUpperCase() + type.slice(1)}:
        </span>
        {children}
      </p>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-3 pb-2 border-b-2 border-indigo-100">
      {children}
    </h2>
  );
}

// function SubHeading({ children }: { children: React.ReactNode }) {
//   return <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-2">{children}</h3>;
// }

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="bg-gray-100 text-indigo-600 text-sm font-mono px-1.5 py-0.5 rounded">
      {children}
    </code>
  );
}

function PageNav() {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-between mt-12 pt-6 border-t border-gray-200">
      <button
        onClick={() => navigate("/tutorials/js/operators")}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-sm transition-colors cursor-pointer"
      >
        ← Previous: Operators
      </button>
      <button
        onClick={() => navigate("/tutorials/js/comments")}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors cursor-pointer"
      >
        Next: Comments →
      </button>
    </div>
  );
}

// ─── Comparison Table — Expression vs Statement ───────────────────────────────

function ExprStmtTable() {
  const rows = [
    { item: "5 + 3", type: "Expression", reason: "Produces a value (8)" },
    { item: "x = 5 + 3", type: "Statement", reason: "Performs an action (assignment), built from an expression" },
    { item: "isLoggedIn ? \"Yes\" : \"No\"", type: "Expression", reason: "Produces a value" },
    { item: "if (x > 5) { ... }", type: "Statement", reason: "Controls program flow, produces no value" },
    { item: "function add(a, b) { return a + b; }", type: "Statement", reason: "Declares something — a function declaration" },
    { item: "function(a, b) { return a + b; }", type: "Expression", reason: "Anonymous function used as a value (function expression)" },
    { item: "user.name", type: "Expression", reason: "Produces a value — the property's value" },
    { item: "for (let i = 0; i < 5; i++) { ... }", type: "Statement", reason: "Controls flow, produces no value" },
  ];

  return (
    <div className="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="bg-indigo-600 text-white">
            <th className="px-4 py-3 font-semibold">Code</th>
            <th className="px-4 py-3 font-semibold">Type</th>
            <th className="px-4 py-3 font-semibold">Why</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <td className="px-4 py-2.5 font-mono text-gray-700">{row.item}</td>
              <td className="px-4 py-2.5">
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    row.type === "Expression"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {row.type}
                </span>
              </td>
              <td className="px-4 py-2.5 text-gray-600">{row.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ExpressionsStatementsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6 font-mono">
          <span className="hover:text-indigo-500 cursor-pointer">JS Tutorial</span>
          <span>›</span>
          <span className="text-indigo-600 font-medium">Expressions & Statements</span>
        </nav>

        {/* Title */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-indigo-100">
            <span>⚡</span> JavaScript Fundamentals
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
            Expressions <span className="text-indigo-600">&amp; Statements</span>
          </h1>
          <p className="mt-3 text-gray-500 text-base leading-relaxed max-w-2xl">
            Every line of JavaScript is built from two basic building blocks — <strong>expressions</strong> and{" "}
            <strong>statements</strong>. Understanding the difference helps you read error messages,
            write cleaner code, and understand why some things "return a value" and others don't.
          </p>
        </div>

        {/* ════════════ SECTION 1 — What is an Expression ════════════ */}
        <SectionHeading>1. What is an Expression?</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          An <strong>expression</strong> is any piece of code that <strong>produces a value</strong>.
          If you can imagine putting it on the right side of <Code>console.log( ... )</Code>, it's an expression.
        </p>

        <CodeBlock
          title="expressions.js"
          code={`// All of these are expressions — they all produce a value

5 + 3              // produces 8
"Hello" + " World" // produces "Hello World"
age >= 18          // produces true or false
isLoggedIn ? "Yes" : "No" // produces "Yes" or "No"
Math.max(4, 9)     // produces 9
user.name          // produces the value stored in user.name

// You can pass any expression to console.log()
console.log(5 + 3);              // 8
console.log("Hello" + " World"); // "Hello World"
console.log(Math.max(4, 9));     // 9`}
        />

        <NoteBox type="tip">
          Quick test: if it makes sense to write <Code>let result = ___;</Code> with your code in the blank,
          it's an expression — because expressions produce values that can be stored.
        </NoteBox>

        {/* ════════════ SECTION 2 — What is a Statement ════════════ */}
        <SectionHeading>2. What is a Statement?</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          A <strong>statement</strong> is an instruction that <strong>performs an action</strong>.
          Statements don't produce a value themselves — they tell the program <em>what to do</em>.
          A program is really just a list of statements, executed one by one.
        </p>

        <CodeBlock
          title="statements.js"
          code={`// All of these are statements — they perform actions, no value is "produced"

let age = 25;          // variable declaration statement

if (age >= 18) {        // if statement — controls flow
  console.log("Adult");
}

for (let i = 0; i < 3; i++) { // for statement — repeats an action
  console.log(i);
}

function greet(name) {  // function declaration statement
  return "Hello, " + name;
}

return value;           // return statement (inside a function)`}
        />

        <NoteBox type="note">
          Notice that statements are often <strong>built from expressions</strong>. In{" "}
          <Code>let age = 25;</Code>, the statement is the whole declaration, but{" "}
          <Code>25</Code> (and even <Code>age = 25</Code>) is an expression — it produces the value 25.
        </NoteBox>

        {/* ════════════ SECTION 3 — Side by Side ════════════ */}
        <SectionHeading>3. Expression vs Statement — Side by Side</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          Here's the simplest way to remember it:
        </p>

        <div className="grid sm:grid-cols-2 gap-4 my-5">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <h4 className="font-bold text-emerald-700 mb-2 flex items-center gap-2">
              <span className="text-xl">📦</span> Expression
            </h4>
            <p className="text-sm text-emerald-800 leading-relaxed">
              Produces a <strong>value</strong>.<br />
              Can be used wherever a value is expected — assigned to a variable, passed to a function,
              returned, or logged.
            </p>
            <p className="mt-3 font-mono text-xs text-emerald-700 bg-white rounded-lg px-3 py-2 border border-emerald-100">
              5 + 3 &nbsp;→&nbsp; 8
            </p>
          </div>
          <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
            <h4 className="font-bold text-orange-700 mb-2 flex items-center gap-2">
              <span className="text-xl">🎬</span> Statement
            </h4>
            <p className="text-sm text-orange-800 leading-relaxed">
              Performs an <strong>action</strong>.<br />
              Cannot be "used" as a value. It controls flow, declares things, or executes side effects.
            </p>
            <p className="mt-3 font-mono text-xs text-orange-700 bg-white rounded-lg px-3 py-2 border border-orange-100">
              if (x &gt; 5) {"{ ... }"}
            </p>
          </div>
        </div>

        <ExprStmtTable />

        {/* ════════════ SECTION 4 — Expression Statements ════════════ */}
        <SectionHeading>4. Expression Statements</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          JavaScript allows an expression to stand alone as a statement — this is called an{" "}
          <strong>expression statement</strong>. The expression runs for its <em>side effect</em>,
          and its produced value is simply discarded.
        </p>

        <CodeBlock
          title="expression-statements.js"
          code={`// This expression's value (the sum) is discarded —
// but the function call itself causes a side effect (printing)
console.log(5 + 3);

// Function calls are expressions, but used alone they become statements
alert("Hi!");      // expression statement
fetchUserData();   // expression statement

// Assignment is technically an expression too (it produces the assigned value)
let x;
x = 10;            // expression statement — value 10 is produced AND discarded here
console.log(x = 10); // but here the value IS used: prints 10`}
        />

        <NoteBox type="tip">
          This is why <Code>x = 10</Code> can be used inside a condition like{" "}
          <Code>if ((x = 10) &gt; 5)</Code> — assignment is an expression and produces a value
          (the assigned value), even though it's most often used as a standalone statement.
        </NoteBox>

        {/* ════════════ SECTION 5 — Block Statements ════════════ */}
        <SectionHeading>5. Block Statements</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          A <strong>block statement</strong> groups multiple statements together using curly braces{" "}
          <Code>{"{ }"}</Code>. Blocks are used after <Code>if</Code>, <Code>for</Code>,{" "}
          <Code>while</Code>, function bodies, and more. JavaScript treats the whole block as
          a single statement.
        </p>

        <CodeBlock
          title="block-statements.js"
          code={`// A block statement — multiple statements grouped together
{
  let a = 1;
  let b = 2;
  console.log(a + b); // 3
}

// Most commonly seen attached to control structures
if (true) {
  console.log("This");
  console.log("is");
  console.log("a block"); // all 3 statements run as one unit
}

// Function bodies are also block statements
function multiply(a, b) {
  const result = a * b; // statement
  return result;        // statement
}`}
        />

        {/* ════════════ SECTION 6 — Declarations ════════════ */}
        <SectionHeading>6. Declaration Statements</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          Declarations are statements that introduce new variables, functions, or classes into
          your program.
        </p>

        <CodeBlock
          title="declarations.js"
          code={`// Variable declarations
var oldWay = "avoid this";
let mutable = "can change";
const fixed = "cannot reassign";

// Function declaration — hoisted, can be called before it's defined
function sayHi() {
  console.log("Hi!");
}

// Class declaration
class Person {
  constructor(name) {
    this.name = name;
  }
}

// All of the above are statements — they declare something,
// they don't produce a usable value themselves`}
        />

        <NoteBox type="warning">
          A common interview gotcha: <Code>const x = 5;</Code> looks similar to <Code>x = 5;</Code> but
          they're different. The first is a <strong>declaration statement</strong> (creates a new
          binding). The second is an <strong>expression statement</strong> (assigns to an existing
          variable). Forgetting <Code>const</Code>/<Code>let</Code> can accidentally create global
          variables in non-strict mode.
        </NoteBox>

        {/* ════════════ SECTION 7 — Function Declaration vs Expression ════════════ */}
        <SectionHeading>7. Function Declaration vs Function Expression</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          Functions can be written as either a <strong>statement</strong> or an{" "}
          <strong>expression</strong> — and the difference matters for hoisting.
        </p>

        <CodeBlock
          title="function-decl-vs-expr.js"
          code={`// Function DECLARATION — a statement
// Hoisted: can be called BEFORE its definition in the code
sayHello(); // works! prints "Hello"

function sayHello() {
  console.log("Hello");
}

// Function EXPRESSION — assigned to a variable, it's an expression
// NOT hoisted: must be defined before use
// sayBye(); // ❌ ReferenceError if called here

const sayBye = function () {
  console.log("Bye");
};
sayBye(); // ✅ works now

// Arrow functions are also expressions
const add = (a, b) => a + b;
console.log(add(2, 3)); // 5`}
        />

        {/* ════════════ SECTION 8 — Real World: React Connection ════════════ */}
        <SectionHeading>8. Why This Matters in React</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          JSX (the syntax used in React) only allows <strong>expressions</strong> inside curly
          braces <Code>{"{ }"}</Code> — not statements. This is one of the most common sources of
          confusion for beginners.
        </p>

        <CodeBlock
          title="jsx-expressions.jsx"
          code={`function Greeting({ isLoggedIn, name }) {
  return (
    <div>
      {/* ✅ Works — ternary is an EXPRESSION */}
      <p>{isLoggedIn ? \`Welcome, \${name}\` : "Please log in"}</p>

      {/* ✅ Works — && short-circuit is an EXPRESSION */}
      {isLoggedIn && <button>Logout</button>}

      {/* ❌ Does NOT work — if is a STATEMENT, not an expression */}
      {/*
      {if (isLoggedIn) {
        <button>Logout</button>
      }}
      */}
    </div>
  );
}`}
        />

        <NoteBox type="tip">
          This is exactly why React developers reach for the ternary operator (<Code>? :</Code>) and{" "}
          <Code>&amp;&amp;</Code> instead of <Code>if/else</Code> inside JSX — only expressions are
          allowed there, and both of those are expressions.
        </NoteBox>

        {/* ════════════ SECTION 9 — Interview Questions ════════════ */}
        <SectionHeading>9. Interview Questions 🎯</SectionHeading>

        <div className="space-y-4 my-4">
          {[
            {
              q: "What is the core difference between an expression and a statement?",
              a: "An expression produces a value and can be used wherever a value is expected (e.g. assigned to a variable, passed as an argument, logged). A statement performs an action — it controls program flow, declares something, or causes a side effect — and does not itself produce a usable value.",
            },
            {
              q: "Is 'x = 5' an expression or a statement?",
              a: "It's actually both! The assignment 'x = 5' is an expression because it produces the value 5 (this is why you can write 'if ((x = 5) > 3)'). When it's used on its own line ending with a semicolon, it becomes an 'expression statement'.",
            },
            {
              q: "Why can't you use an if/else statement inside JSX curly braces?",
              a: "JSX curly braces {} only accept expressions, because JSX itself compiles down to expressions (React.createElement calls). An if/else statement does not produce a value, so it can't be placed where a value is expected. Use the ternary operator (condition ? a : b) or && instead, since both are expressions.",
            },
            {
              q: "What is the difference between a function declaration and a function expression?",
              a: "A function declaration (function foo() {}) is a statement and is hoisted — it can be called before its definition appears in the code. A function expression (const foo = function() {} or an arrow function) is an expression assigned to a variable, and is NOT hoisted — it must be defined before it's used.",
            },
            {
              q: "What is a block statement and where is it commonly used?",
              a: "A block statement groups multiple statements inside curly braces {}, and JavaScript treats the whole block as a single statement. It's commonly used after if, else, for, while, and as the body of functions — allowing multiple lines of code to run as one unit under a condition or loop.",
            },
          ].map((item, i) => (
            <details
              key={i}
              className="group rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm"
            >
              <summary className="flex items-center justify-between px-5 py-4 cursor-pointer select-none font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                <span>Q{i + 1}. {item.q}</span>
                <span className="text-indigo-500 group-open:rotate-180 transition-transform duration-200 text-xl leading-none">↓</span>
              </summary>
              <div className="px-5 py-4 border-t border-gray-100 bg-indigo-50">
                <p className="text-sm text-gray-700 leading-relaxed">✅ {item.a}</p>
              </div>
            </details>
          ))}
        </div>

        <PageNav />
      </div>
    </div>
  );
}