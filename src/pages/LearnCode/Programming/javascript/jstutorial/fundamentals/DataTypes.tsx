import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

// ─── Types ────────────────────────────────────────────────────────────────────

type Language = "HTML + CSS + JS" | "JavaScript";

interface CodeBlockProps {
  code: string;
  language?: Language;
  title?: string;
}

// ─── Reusable Components ──────────────────────────────────────────────────────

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

function NoteBox({ type, children }: { type: "note" | "warning" | "tip"; children: React.ReactNode }) {
  const styles = {
    note: { wrapper: "bg-blue-50 border-l-4 border-blue-500", label: "text-blue-700 font-bold", text: "text-blue-800", icon: "ℹ️" },
    warning: { wrapper: "bg-yellow-50 border-l-4 border-yellow-500", label: "text-yellow-700 font-bold", text: "text-yellow-800", icon: "⚠️" },
    tip: { wrapper: "bg-green-50 border-l-4 border-green-500", label: "text-green-700 font-bold", text: "text-green-800", icon: "💡" },
  };
  const s = styles[type];
  return (
    <div className={`${s.wrapper} rounded-r-xl px-4 py-3 my-4`}>
      <p className={`${s.text} text-sm leading-relaxed`}>
        <span className={`${s.label} mr-1`}>{s.icon} {type.charAt(0).toUpperCase() + type.slice(1)}:</span>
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
  return <code className="bg-gray-100 text-indigo-600 text-sm font-mono px-1.5 py-0.5 rounded">{children}</code>;
}

function PageNav() {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-between mt-12 pt-6 border-t border-gray-200">
      <button
        onClick={() => navigate("/tutorials/js/var-let-const")}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-sm transition-colors cursor-pointer"
      >
        ← Previous: var, let & const
      </button>
      <button
        onClick={() => navigate("/tutorials/js/type-conversion")}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors cursor-pointer"
      >
        Next: Type Conversion →
      </button>
    </div>
  );
}

// ─── Data Types Table ─────────────────────────────────────────────────────────

function DataTypesTable() {
  const rows = [
    { type: "String", example: '"Hello"', category: "Primitive", typeof: '"string"' },
    { type: "Number", example: "42, 3.14", category: "Primitive", typeof: '"number"' },
    { type: "BigInt", example: "9007199254740991n", category: "Primitive", typeof: '"bigint"' },
    { type: "Boolean", example: "true / false", category: "Primitive", typeof: '"boolean"' },
    { type: "Undefined", example: "undefined", category: "Primitive", typeof: '"undefined"' },
    { type: "Null", example: "null", category: "Primitive", typeof: '"object" ⚠️' },
    { type: "Symbol", example: "Symbol('id')", category: "Primitive", typeof: '"symbol"' },
    { type: "Object", example: "{ name: 'Ali' }", category: "Non-Primitive", typeof: '"object"' },
    { type: "Array", example: "[1, 2, 3]", category: "Non-Primitive", typeof: '"object"' },
    { type: "Function", example: "function() {}", category: "Non-Primitive", typeof: '"function"' },
  ];

  return (
    <div className="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="bg-indigo-600 text-white">
            <th className="px-4 py-3 font-semibold">Type</th>
            <th className="px-4 py-3 font-semibold">Example</th>
            <th className="px-4 py-3 font-semibold">Category</th>
            <th className="px-4 py-3 font-semibold">typeof</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.type} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <td className="px-4 py-3 font-mono font-semibold text-indigo-600">{row.type}</td>
              <td className="px-4 py-3 font-mono text-gray-600">{row.example}</td>
              <td className="px-4 py-3">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${row.category === "Primitive" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"}`}>
                  {row.category}
                </span>
              </td>
              <td className="px-4 py-3 font-mono text-gray-600">{row.typeof}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DataTypesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6 font-mono">
          <span className="hover:text-indigo-500 cursor-pointer">JS Tutorial</span>
          <span>›</span>
          <span className="text-indigo-600 font-medium">Data Types</span>
        </nav>

        {/* Title */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-indigo-100">
            <span>⚡</span> JavaScript Fundamentals
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
            JavaScript <span className="text-indigo-600">Data Types</span>
          </h1>
          <p className="mt-3 text-gray-500 text-base leading-relaxed max-w-2xl">
            In JavaScript, every value has a type. Understanding data types is the foundation
            of writing bug-free, predictable code — and a must-know for any JavaScript interview.
          </p>
        </div>

        {/* ── Overview ── */}
        <SectionHeading>1. What are Data Types?</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          A <strong>data type</strong> tells JavaScript what kind of value a variable holds.
          JavaScript has <strong>8 data types</strong> — 7 <em>primitive</em> types and 1 <em>non-primitive</em> (Object) type.
        </p>

        <CodeBlock
          title="data-types-overview.js"
          code={`// Primitive Types
let name    = "Alice";        // String
let age     = 25;             // Number
let price   = 9.99;           // Number (floats too)
let isAdmin = true;           // Boolean
let score;                    // Undefined
let empty   = null;           // Null
let id      = Symbol("id");   // Symbol
let bigNum  = 9007199254740991n; // BigInt

// Non-Primitive Types
let user    = { name: "Alice", age: 25 }; // Object
let colors  = ["red", "green", "blue"];   // Array
let greet   = function() { return "Hi"; }; // Function`}
        />

        {/* ── All Types Table ── */}
        <SectionHeading>2. All Data Types at a Glance</SectionHeading>
        <DataTypesTable />

        {/* ── Primitive vs Non-Primitive ── */}
        <SectionHeading>3. Primitive vs Non-Primitive</SectionHeading>

        <div className="grid sm:grid-cols-2 gap-4 my-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <h4 className="font-bold text-blue-700 mb-2">🧱 Primitive Types</h4>
            <ul className="text-sm text-blue-700 space-y-1 leading-relaxed">
              <li>• Stored directly in memory (stack)</li>
              <li>• Copied by <strong>value</strong></li>
              <li>• Immutable — cannot be changed</li>
              <li>• 7 types: String, Number, BigInt, Boolean, Undefined, Null, Symbol</li>
            </ul>
          </div>
          <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
            <h4 className="font-bold text-orange-700 mb-2">📦 Non-Primitive Types</h4>
            <ul className="text-sm text-orange-700 space-y-1 leading-relaxed">
              <li>• Stored as a reference (heap)</li>
              <li>• Copied by <strong>reference</strong></li>
              <li>• Mutable — can be changed</li>
              <li>• Objects, Arrays, Functions</li>
            </ul>
          </div>
        </div>

        <CodeBlock
          title="copy-by-value-vs-reference.js"
          code={`// ── Primitive: Copy by VALUE ──
let a = 10;
let b = a;   // b gets a COPY of 10
b = 99;

console.log(a); // 10  ✅ — a is unchanged
console.log(b); // 99

// ── Non-Primitive: Copy by REFERENCE ──
let user1 = { name: "Alice" };
let user2 = user1;  // user2 points to the SAME object in memory

user2.name = "Bob";

console.log(user1.name); // "Bob" ⚠️ — user1 also changed!
console.log(user2.name); // "Bob"`}
        />

        <NoteBox type="warning">
          When you assign an object to another variable, both variables point to the <strong>same object</strong> in memory.
          Changing one will change the other! This is one of the most common sources of bugs in JavaScript.
        </NoteBox>

        {/* ── String ── */}
        <SectionHeading>4. String</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          A <Code>String</Code> is a sequence of characters used to represent text.
          You can use single quotes, double quotes, or backticks (template literals).
        </p>

        <CodeBlock
          title="strings.js"
          code={`let single  = 'Hello World';
let double  = "Hello World";
let backtick = \`Hello World\`;

// Template Literals (backtick) — best practice
let name = "Alice";
let age  = 25;
let greeting = \`My name is \${name} and I am \${age} years old.\`;
console.log(greeting); // My name is Alice and I am 25 years old.

// String Properties & Methods
console.log("Hello".length);          // 5
console.log("hello".toUpperCase());   // HELLO
console.log("  trim me  ".trim());    // "trim me"
console.log("Hello".includes("ell")); // true
console.log("a,b,c".split(","));      // ["a", "b", "c"]`}
        />

        <NoteBox type="tip">
          Always prefer <Code>{"`template literals`"}</Code> over string concatenation with <Code>+</Code>.
          They are cleaner, more readable, and support multi-line strings.
        </NoteBox>

        {/* ── Number ── */}
        <SectionHeading>5. Number</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          JavaScript has only <strong>one number type</strong> for both integers and decimals (floating-point).
          It also has special values: <Code>Infinity</Code>, <Code>-Infinity</Code>, and <Code>NaN</Code>.
        </p>

        <CodeBlock
          title="numbers.js"
          code={`let integer = 42;
let decimal = 3.14;
let negative = -10;

// Special Number Values
console.log(1 / 0);       // Infinity
console.log(-1 / 0);      // -Infinity
console.log("abc" / 2);   // NaN (Not a Number)

// Checking for NaN
console.log(isNaN("abc")); // true
console.log(isNaN(42));    // false

// Number Methods
console.log((3.14159).toFixed(2)); // "3.14"
console.log(Number.isInteger(5));  // true
console.log(Number.isInteger(5.5));// false

// Safe Integer Range
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991`}
        />

        <NoteBox type="warning">
          Floating-point arithmetic can be tricky: <Code>0.1 + 0.2</Code> gives <Code>0.30000000000000004</Code> in JavaScript,
          not <Code>0.3</Code>. This is an IEEE 754 standard issue, not a JavaScript bug.
          For money/precise calculations, use <Code>BigInt</Code> or a library like <Code>decimal.js</Code>.
        </NoteBox>

        {/* ── Boolean ── */}
        <SectionHeading>6. Boolean</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          A <Code>Boolean</Code> has only two values: <Code>true</Code> or <Code>false</Code>.
          It is used for conditions and logical operations.
        </p>

        <CodeBlock
          title="booleans.js"
          code={`let isLoggedIn = true;
let isAdmin    = false;

if (isLoggedIn) {
  console.log("Welcome back!"); // runs ✅
}

// Comparison operators return booleans
console.log(5 > 3);   // true
console.log(5 === 3); // false
console.log(5 !== 3); // true

// Falsy values in JavaScript
// These all evaluate to false in a condition:
console.log(Boolean(0));          // false
console.log(Boolean(""));         // false
console.log(Boolean(null));       // false
console.log(Boolean(undefined));  // false
console.log(Boolean(NaN));        // false
console.log(Boolean(false));      // false

// Everything else is truthy
console.log(Boolean(1));          // true
console.log(Boolean("hello"));    // true
console.log(Boolean([]));         // true ← array, even empty!
console.log(Boolean({}));         // true ← object, even empty!`}
        />

        {/* ── Undefined & Null ── */}
        <SectionHeading>7. Undefined vs Null</SectionHeading>

        <div className="grid sm:grid-cols-2 gap-4 my-4">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <h4 className="font-bold text-gray-700 mb-2 font-mono">undefined</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              A variable that has been <strong>declared but not assigned</strong> a value is <Code>undefined</Code>.
              JavaScript sets this automatically.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <h4 className="font-bold text-gray-700 mb-2 font-mono">null</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              <Code>null</Code> means <strong>intentionally empty</strong>. You, the developer, set a variable to
              null to say "this has no value on purpose."
            </p>
          </div>
        </div>

        <CodeBlock
          title="undefined-vs-null.js"
          code={`// undefined — set by JavaScript automatically
let username;
console.log(username);          // undefined
console.log(typeof username);   // "undefined"

// null — set intentionally by developer
let currentUser = null;  // no user is logged in yet
console.log(currentUser);       // null
console.log(typeof currentUser); // "object" ← famous JS quirk!

// Checking for both
console.log(username == null);  // true  (loose — catches both)
console.log(username === null); // false (strict — only null)
console.log(username === undefined); // true`}
        />

        <NoteBox type="note">
          <Code>typeof null</Code> returns <Code>"object"</Code> — this is a well-known JavaScript bug
          that was never fixed to keep backward compatibility. Always use <Code>=== null</Code> to check for null.
        </NoteBox>

        {/* ── Symbol ── */}
        <SectionHeading>8. Symbol</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          A <Code>Symbol</Code> is a <strong>unique, immutable identifier</strong>. Every Symbol is guaranteed
          to be different from every other Symbol — even with the same description.
          They are mostly used as unique object property keys.
        </p>

        <CodeBlock
          title="symbol.js"
          code={`const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2); // false — always unique!
console.log(typeof id1);  // "symbol"

// Practical use: unique keys in objects
const USER_ID = Symbol("userId");
const user = {
  name: "Alice",
  [USER_ID]: 101,  // Symbol as property key
};

console.log(user[USER_ID]); // 101
console.log(user.name);     // "Alice"`}
        />

        {/* ── BigInt ── */}
        <SectionHeading>9. BigInt</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          <Code>BigInt</Code> is used when you need numbers larger than <Code>Number.MAX_SAFE_INTEGER</Code> (2⁵³ - 1).
          Add an <Code>n</Code> at the end of a number to make it BigInt.
        </p>

        <CodeBlock
          title="bigint.js"
          code={`const maxSafe = Number.MAX_SAFE_INTEGER;
console.log(maxSafe);         // 9007199254740991
console.log(maxSafe + 1);     // 9007199254740992 — might be wrong!
console.log(maxSafe + 2);     // 9007199254740992 — same! ⚠️

// BigInt handles this correctly
const big = 9007199254740991n;
console.log(big + 1n);        // 9007199254740992n ✅
console.log(big + 2n);        // 9007199254740993n ✅

console.log(typeof big);      // "bigint"`}
        />

        {/* ── typeof ── */}
        <SectionHeading>10. The typeof Operator</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          <Code>typeof</Code> returns a string representing the data type of a value.
          It's useful for runtime type checking.
        </p>

        <CodeBlock
          title="typeof.js"
          code={`console.log(typeof "Hello");       // "string"
console.log(typeof 42);            // "number"
console.log(typeof 3.14);          // "number"
console.log(typeof true);          // "boolean"
console.log(typeof undefined);     // "undefined"
console.log(typeof null);          // "object"  ← JS bug, be careful!
console.log(typeof Symbol());      // "symbol"
console.log(typeof 42n);           // "bigint"
console.log(typeof {});            // "object"
console.log(typeof []);            // "object"  ← arrays are objects!
console.log(typeof function(){}); // "function"

// How to properly check for Array:
console.log(Array.isArray([]));    // true ✅
console.log(Array.isArray({}));    // false ✅`}
        />

        <NoteBox type="warning">
          <Code>typeof []</Code> returns <Code>"object"</Code>, not <Code>"array"</Code>.
          Always use <Code>Array.isArray()</Code> to check if something is an array.
        </NoteBox>

        {/* ── Dynamic Typing ── */}
        <SectionHeading>11. JavaScript is Dynamically Typed</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          In JavaScript, you don't declare the type of a variable — the type is determined
          automatically at runtime. A variable can even change its type!
        </p>

        <CodeBlock
          title="dynamic-typing.js"
          code={`let value = "Hello";    // type: string
console.log(typeof value); // "string"

value = 42;              // now it's a number
console.log(typeof value); // "number"

value = true;            // now it's a boolean
console.log(typeof value); // "boolean"

// This is why TypeScript was created —
// to add static type safety on top of JavaScript.`}
        />

        <NoteBox type="tip">
          This flexibility is powerful but dangerous. That's exactly why <strong>TypeScript</strong> exists —
          it adds <em>static typing</em> so you catch type errors at compile time, not runtime.
          In production apps, always prefer TypeScript over plain JavaScript.
        </NoteBox>

        {/* ── Interview Questions ── */}
        <SectionHeading>12. Interview Questions 🎯</SectionHeading>

        <div className="space-y-4 my-4">
          {[
            {
              q: "What is the difference between null and undefined?",
              a: "undefined means a variable was declared but never assigned a value — JavaScript sets it automatically. null means you intentionally set a variable to have no value. Both are falsy, but they represent different intentions.",
            },
            {
              q: "Why does typeof null return 'object'?",
              a: "It's a historical JavaScript bug from 1995 that was never fixed to avoid breaking existing code. In the original JS engine, null was represented as a null pointer (0x00), and the type tag for objects was also 0, so it returned 'object'. Always use === null to check for null.",
            },
            {
              q: "What is the difference between primitive and non-primitive types?",
              a: "Primitives (String, Number, Boolean, etc.) are copied by value — changing one copy doesn't affect the other. Non-primitives (Object, Array) are copied by reference — both variables point to the same memory location, so changing one affects both.",
            },
            {
              q: "How do you properly check if a value is an Array?",
              a: "Use Array.isArray(value). typeof [] returns 'object', which is misleading. Array.isArray() was introduced specifically to solve this problem and is the correct approach.",
            },
            {
              q: "What are falsy values in JavaScript?",
              a: "There are exactly 6 falsy values: false, 0, '' (empty string), null, undefined, and NaN. Everything else — including empty arrays [] and empty objects {} — is truthy.",
            },
          ].map((item, i) => (
            <details key={i} className="group rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm">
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