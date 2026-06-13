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

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-2">{children}</h3>;
}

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
        onClick={() => navigate("/tutorials/js/type-conversion")}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-sm transition-colors cursor-pointer"
      >
        ← Previous: Type Conversion
      </button>
      <button
        onClick={() => navigate("/tutorials/js/expressions-statements")}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors cursor-pointer"
      >
        Next: Expressions & Statements →
      </button>
    </div>
  );
}

// ─── Operator Precedence Table ────────────────────────────────────────────────

function PrecedenceTable() {
  const rows = [
    { precedence: "19", operator: "( )", description: "Grouping", example: "(2 + 3) * 4 → 20" },
    { precedence: "18", operator: ".", description: "Member Access", example: "obj.name" },
    { precedence: "17", operator: "++ / --", description: "Postfix Increment/Decrement", example: "x++, x--" },
    { precedence: "16", operator: "++ / -- / !", description: "Prefix / Logical NOT", example: "++x, !true" },
    { precedence: "15", operator: "**", description: "Exponentiation", example: "2 ** 3 → 8" },
    { precedence: "14", operator: "* / % ", description: "Multiplication, Division, Modulo", example: "10 % 3 → 1" },
    { precedence: "13", operator: "+ -", description: "Addition, Subtraction", example: "5 + 3 → 8" },
    { precedence: "12", operator: "< > <= >=", description: "Comparison", example: "5 > 3 → true" },
    { precedence: "11", operator: "== != === !==", description: "Equality", example: "5 === 5 → true" },
    { precedence: "6",  operator: "&&", description: "Logical AND", example: "true && false → false" },
    { precedence: "5",  operator: "||", description: "Logical OR", example: "false || true → true" },
    { precedence: "4",  operator: "??", description: "Nullish Coalescing", example: "null ?? 'hi' → 'hi'" },
    { precedence: "3",  operator: "? :", description: "Ternary", example: "x > 0 ? 'pos' : 'neg'" },
    { precedence: "2",  operator: "= += -= etc.", description: "Assignment", example: "x = 5" },
  ];

  return (
    <div className="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="bg-indigo-600 text-white">
            <th className="px-4 py-3 font-semibold">Precedence</th>
            <th className="px-4 py-3 font-semibold">Operator</th>
            <th className="px-4 py-3 font-semibold">Description</th>
            <th className="px-4 py-3 font-semibold">Example</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <td className="px-4 py-2.5 font-mono font-bold text-indigo-600">{row.precedence}</td>
              <td className="px-4 py-2.5 font-mono text-gray-700 font-semibold">{row.operator}</td>
              <td className="px-4 py-2.5 text-gray-600">{row.description}</td>
              <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{row.example}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function OperatorsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6 font-mono">
          <span className="hover:text-indigo-500 cursor-pointer">JS Tutorial</span>
          <span>›</span>
          <span className="text-indigo-600 font-medium">Operators</span>
        </nav>

        {/* Title */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-indigo-100">
            <span>⚡</span> JavaScript Fundamentals
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
            JavaScript <span className="text-indigo-600">Operators</span>
          </h1>
          <p className="mt-3 text-gray-500 text-base leading-relaxed max-w-2xl">
            Operators are symbols that perform operations on values. From simple math to
            advanced logical shortcuts — operators are used in every line of JavaScript you write.
          </p>
        </div>

        {/* ════════════ SECTION 1 — Arithmetic ════════════ */}
        <SectionHeading>1. Arithmetic Operators</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          Used to perform basic math operations between numbers.
        </p>

        <CodeBlock
          title="arithmetic.js"
          code={`let a = 10;
let b = 3;

console.log(a + b);  // 13  — Addition
console.log(a - b);  // 7   — Subtraction
console.log(a * b);  // 30  — Multiplication
console.log(a / b);  // 3.333... — Division
console.log(a % b);  // 1   — Modulo (remainder)
console.log(a ** b); // 1000 — Exponentiation (10³)

// Modulo use case: check even or odd
console.log(10 % 2 === 0); // true  → even
console.log(7  % 2 === 0); // false → odd`}
        />

        <NoteBox type="tip">
          <Code>%</Code> (modulo) is very commonly used in interviews and DSA — for checking even/odd,
          cycling through arrays, and implementing pagination logic.
        </NoteBox>

        {/* ════════════ SECTION 2 — Assignment ════════════ */}
        <SectionHeading>2. Assignment Operators</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          Used to assign values to variables. Compound assignment operators combine math with assignment.
        </p>

        <CodeBlock
          title="assignment.js"
          code={`let x = 10;

x += 5;  console.log(x); // 15  — same as x = x + 5
x -= 3;  console.log(x); // 12  — same as x = x - 3
x *= 2;  console.log(x); // 24  — same as x = x * 2
x /= 4;  console.log(x); // 6   — same as x = x / 4
x %= 4;  console.log(x); // 2   — same as x = x % 4
x **= 3; console.log(x); // 8   — same as x = x ** 3

// Logical assignment (ES2021)
let name = null;
name ??= "Guest";   // assign only if null or undefined
console.log(name);  // "Guest"

let score = 0;
score ||= 100;      // assign if falsy
console.log(score); // 100

let count = 5;
count &&= count * 2; // assign if truthy
console.log(count);  // 10`}
        />

        {/* ════════════ SECTION 3 — Comparison ════════════ */}
        <SectionHeading>3. Comparison Operators</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          Comparison operators compare two values and always return a <Code>boolean</Code> — either <Code>true</Code> or <Code>false</Code>.
        </p>

        <CodeBlock
          title="comparison.js"
          code={`console.log(5 > 3);    // true  — greater than
console.log(5 < 3);    // false — less than
console.log(5 >= 5);   // true  — greater than or equal
console.log(5 <= 4);   // false — less than or equal

// Equality
console.log(5 == "5");  // true  — loose (type coercion)
console.log(5 === "5"); // false — strict (no coercion)
console.log(5 != "5");  // false — loose not equal
console.log(5 !== "5"); // true  — strict not equal

// Comparing strings (alphabetical order via Unicode)
console.log("apple" > "banana"); // false — 'a' < 'b'
console.log("B" > "a");          // false — uppercase < lowercase in Unicode`}
        />

        <NoteBox type="warning">
          Always use <Code>===</Code> and <Code>!==</Code> in your code. Loose equality (<Code>==</Code>)
          causes subtle bugs through type coercion. This is one of the top things interviewers look for.
        </NoteBox>

        {/* ════════════ SECTION 4 — Logical ════════════ */}
        <SectionHeading>4. Logical Operators</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          Logical operators work with boolean values and are used in conditions.
          They also have a powerful behavior called <strong>short-circuit evaluation</strong>.
        </p>

        <SubHeading>&& — Logical AND</SubHeading>
        <CodeBlock
          title="logical-and.js"
          code={`// Returns the FIRST falsy value, or the LAST value if all are truthy
console.log(true && true);   // true
console.log(true && false);  // false
console.log(false && true);  // false

// Short-circuit: stops at the first falsy value
console.log(0 && "hello");   // 0       ← stops here (0 is falsy)
console.log(1 && "hello");   // "hello" ← returns last value

// Real-world use: conditional rendering (React pattern)
const isLoggedIn = true;
const message = isLoggedIn && "Welcome back!";
console.log(message); // "Welcome back!"`}
        />

        <SubHeading>|| — Logical OR</SubHeading>
        <CodeBlock
          title="logical-or.js"
          code={`// Returns the FIRST truthy value, or the LAST value if all are falsy
console.log(false || true);   // true
console.log(false || false);  // false

// Short-circuit: stops at the first truthy value
console.log(0 || "default");   // "default" ← 0 is falsy, moves on
console.log("Alice" || "Bob"); // "Alice"   ← first truthy

// Real-world use: default values
function greet(name) {
  const displayName = name || "Guest";
  console.log("Hello, " + displayName);
}

greet("Alice"); // "Hello, Alice"
greet("");      // "Hello, Guest"   ← "" is falsy
greet(null);    // "Hello, Guest"`}
        />

        <SubHeading>?? — Nullish Coalescing (ES2020)</SubHeading>
        <CodeBlock
          title="nullish-coalescing.js"
          code={`// Like ||, but ONLY treats null and undefined as falsy
// 0, "", false are NOT treated as empty

const score1 = null ?? 100;
console.log(score1); // 100 ← null triggers fallback

const score2 = 0 ?? 100;
console.log(score2); // 0 ← 0 is a valid value, NOT replaced!

const score3 = "" ?? "default";
console.log(score3); // "" ← empty string is valid, NOT replaced!

// Contrast with ||
console.log(0 || 100);  // 100 ← || replaces 0 (falsy)
console.log(0 ?? 100);  // 0   ← ?? keeps 0 (not null/undefined)`}
        />

        <NoteBox type="tip">
          Use <Code>??</Code> instead of <Code>||</Code> for default values when <Code>0</Code>, <Code>false</Code>,
          or <Code>""</Code> are valid values. This is extremely common in React, APIs, and form handling.
        </NoteBox>

        <SubHeading>! — Logical NOT</SubHeading>
        <CodeBlock
          title="logical-not.js"
          code={`console.log(!true);  // false
console.log(!false); // true
console.log(!0);     // true  ← 0 is falsy, NOT makes it true
console.log(!"");    // true  ← "" is falsy
console.log(!"hi");  // false ← "hi" is truthy

// Double NOT (!!) — convert any value to boolean
console.log(!!0);       // false
console.log(!!"hello"); // true
console.log(!!null);    // false
console.log(!!1);       // true`}
        />

        {/* ════════════ SECTION 5 — Increment/Decrement ════════════ */}
        <SectionHeading>5. Increment & Decrement Operators</SectionHeading>

        <CodeBlock
          title="increment-decrement.js"
          code={`let a = 5;

// Postfix — use THEN increment
console.log(a++); // 5  ← returns current value, then increments
console.log(a);   // 6

let b = 5;

// Prefix — increment THEN use
console.log(++b); // 6  ← increments first, then returns
console.log(b);   // 6

// Decrement works the same way
let c = 10;
console.log(c--); // 10 ← postfix: returns first, then decrements
console.log(c);   // 9

let d = 10;
console.log(--d); // 9  ← prefix: decrements first, then returns
console.log(d);   // 9`}
        />

        <NoteBox type="note">
          Postfix vs Prefix is a classic interview question. Remember: <strong>postfix returns first, then changes</strong>.
          <strong>Prefix changes first, then returns</strong>.
        </NoteBox>

        {/* ════════════ SECTION 6 — Ternary ════════════ */}
        <SectionHeading>6. Ternary Operator</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          The ternary operator is a <strong>one-line if-else</strong>. It takes three operands — hence the name "ternary."
        </p>

        <CodeBlock
          title="ternary.js"
          code={`// Syntax: condition ? valueIfTrue : valueIfFalse

const age = 20;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status); // "Adult"

// Nested ternary (use sparingly — hurts readability)
const score = 75;
const grade = score >= 90 ? "A"
            : score >= 75 ? "B"
            : score >= 60 ? "C"
            : "F";
console.log(grade); // "B"

// React use case: conditional rendering
const isLoggedIn = true;
const buttonText = isLoggedIn ? "Log Out" : "Log In";
console.log(buttonText); // "Log Out"`}
        />

        <NoteBox type="tip">
          Ternary is extremely common in React JSX for conditional rendering.
          But avoid deeply nested ternaries — use <Code>if-else</Code> or early returns for readability.
        </NoteBox>

        {/* ════════════ SECTION 7 — Optional Chaining ════════════ */}
        <SectionHeading>7. Optional Chaining (?.) — ES2020</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          Optional chaining lets you safely access deeply nested object properties
          without throwing an error if a parent is <Code>null</Code> or <Code>undefined</Code>.
        </p>

        <CodeBlock
          title="optional-chaining.js"
          code={`const user = {
  name: "Alice",
  address: {
    city: "Delhi",
  },
};

// ❌ Without optional chaining — crashes if address is missing
// console.log(user.phone.number); // TypeError!

// ✅ With optional chaining — returns undefined safely
console.log(user?.address?.city);    // "Delhi"
console.log(user?.phone?.number);    // undefined (no crash!)

// Works with methods too
const arr = null;
console.log(arr?.map(x => x * 2));  // undefined (no crash!)

// Works with function calls
const obj = {
  greet: () => "Hello!"
};
console.log(obj.greet?.());     // "Hello!"
console.log(obj.goodbye?.());   // undefined — method doesn't exist`}
        />

        <NoteBox type="tip">
          Optional chaining (<Code>?.</Code>) combined with nullish coalescing (<Code>??</Code>) is
          a powerful combo used in every production React and Node.js app:
          <Code>user?.profile?.avatar ?? "/default-avatar.png"</Code>
        </NoteBox>

        {/* ════════════ SECTION 8 — Spread & Rest ════════════ */}
        <SectionHeading>8. Spread (...) & Rest (...) Operators</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          The <Code>...</Code> syntax looks the same but does two different things depending on context.
        </p>

        <SubHeading>Spread — Expand values outward</SubHeading>
        <CodeBlock
          title="spread.js"
          code={`// Spread arrays
const nums1 = [1, 2, 3];
const nums2 = [4, 5, 6];
const combined = [...nums1, ...nums2];
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Clone an array (no reference sharing)
const original = [1, 2, 3];
const copy = [...original];
copy.push(4);
console.log(original); // [1, 2, 3] — unchanged!
console.log(copy);     // [1, 2, 3, 4]

// Spread objects
const defaults = { theme: "light", lang: "en" };
const userPrefs = { lang: "fr" };
const settings = { ...defaults, ...userPrefs };
console.log(settings); // { theme: "light", lang: "fr" }
// Later keys override earlier ones ↑`}
        />

        <SubHeading>Rest — Collect values inward</SubHeading>
        <CodeBlock
          title="rest.js"
          code={`// Rest in function parameters — collects remaining args into array
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3, 4, 5)); // 15

// Rest in destructuring
const [first, second, ...remaining] = [10, 20, 30, 40, 50];
console.log(first);     // 10
console.log(second);    // 20
console.log(remaining); // [30, 40, 50]

// Rest in object destructuring
const { name, age, ...rest } = { name: "Alice", age: 25, city: "Delhi", role: "dev" };
console.log(name); // "Alice"
console.log(rest); // { city: "Delhi", role: "dev" }`}
        />

        {/* ════════════ SECTION 9 — typeof & instanceof ════════════ */}
        <SectionHeading>9. typeof & instanceof</SectionHeading>

        <CodeBlock
          title="typeof-instanceof.js"
          code={`// typeof — returns a string of the type
console.log(typeof "hello");     // "string"
console.log(typeof 42);          // "number"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object" ← JS bug!
console.log(typeof []);          // "object" ← use Array.isArray()
console.log(typeof {});          // "object"
console.log(typeof function(){}); // "function"

// instanceof — checks if an object was created by a constructor
const arr = [1, 2, 3];
console.log(arr instanceof Array);   // true
console.log(arr instanceof Object);  // true (arrays are objects!)

class Dog {
  constructor(name) { this.name = name; }
}
const rex = new Dog("Rex");
console.log(rex instanceof Dog);    // true
console.log(rex instanceof Object); // true`}
        />

        {/* ════════════ SECTION 10 — Bitwise (Brief) ════════════ */}
        <SectionHeading>10. Bitwise Operators (Brief Overview)</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          Bitwise operators work on binary representations of numbers. They are rarely used in
          web development but appear in DSA problems and performance-critical code.
        </p>

        <CodeBlock
          title="bitwise.js"
          code={`// & (AND), | (OR), ^ (XOR), ~ (NOT), << (left shift), >> (right shift)

console.log(5 & 3);   // 1   — 0101 & 0011 = 0001
console.log(5 | 3);   // 7   — 0101 | 0011 = 0111
console.log(5 ^ 3);   // 6   — 0101 ^ 0011 = 0110 (XOR)
console.log(~5);       // -6  — flips all bits
console.log(5 << 1);  // 10  — shift left = multiply by 2
console.log(5 >> 1);  // 2   — shift right = divide by 2 (floor)

// Practical: fast even/odd check using bitwise AND
console.log(4 & 1); // 0 → even
console.log(7 & 1); // 1 → odd`}
        />

        {/* ════════════ SECTION 11 — Precedence ════════════ */}
        <SectionHeading>11. Operator Precedence</SectionHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          When multiple operators appear in one expression, JavaScript follows <strong>precedence rules</strong> —
          higher precedence operators run first. Use parentheses <Code>()</Code> to control the order explicitly.
        </p>

        <CodeBlock
          title="precedence.js"
          code={`// Without parentheses — follows precedence rules
console.log(2 + 3 * 4);   // 14 — * runs before +
console.log(10 - 2 ** 3); // 2  — ** runs before -

// With parentheses — you control the order
console.log((2 + 3) * 4);   // 20
console.log((10 - 2) ** 3); // 512

// Mixing logical operators
// && has higher precedence than ||
console.log(true || false && false); // true  — (false && false) runs first → false, then true || false → true
console.log((true || false) && false); // false — left to right with parentheses`}
        />

        <PrecedenceTable />

        {/* ════════════ SECTION 12 — Interview Questions ════════════ */}
        <SectionHeading>12. Interview Questions 🎯</SectionHeading>

        <div className="space-y-4 my-4">
          {[
            {
              q: "What is the difference between || and ?? operators?",
              a: "|| (OR) returns the first truthy value — it treats 0, '', false as falsy and replaces them. ?? (Nullish Coalescing) only treats null and undefined as empty — 0, '', false are considered valid values and are NOT replaced. Use ?? when 0 or empty string are meaningful values.",
            },
            {
              q: "What is short-circuit evaluation?",
              a: "JavaScript evaluates logical operators lazily — it stops as soon as the result is determined. With &&, if the left side is falsy, it returns it immediately without evaluating the right side. With ||, if the left side is truthy, it returns it immediately. This is used in React for conditional rendering: isLoggedIn && <Dashboard />.",
            },
            {
              q: "What is the difference between postfix (x++) and prefix (++x)?",
              a: "Postfix (x++) returns the current value first, then increments. Prefix (++x) increments first, then returns the new value. Example: let x = 5; console.log(x++) prints 5, but x is now 6. console.log(++x) prints 7 (if x was 6).",
            },
            {
              q: "What is optional chaining and why is it useful?",
              a: "Optional chaining (?.) safely accesses nested object properties. If any part of the chain is null or undefined, it returns undefined instead of throwing a TypeError. It's essential when working with API responses where some fields may be missing. Example: user?.address?.city returns undefined instead of crashing.",
            },
            {
              q: "What is the difference between spread and rest operators?",
              a: "They both use ... but in opposite directions. Spread expands an array or object into individual elements — used when passing to functions or merging objects. Rest collects multiple values into an array — used in function parameters or destructuring. Context determines which one it is.",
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