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

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-2">{children}</h3>;
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="bg-gray-100 text-indigo-600 text-sm font-mono px-1.5 py-0.5 rounded">{children}</code>;
}

function PageNav() {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-between mt-12 pt-6 border-t border-gray-200">
      <button
        onClick={() => navigate("/tutorials/js/data-types")}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-sm transition-colors cursor-pointer"
      >
        ← Previous: Data Types
      </button>
      <button
        onClick={() => navigate("/tutorials/js/operators")}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors cursor-pointer"
      >
        Next: Operators →
      </button>
    </div>
  );
}

// ─── Coercion Rules Table ─────────────────────────────────────────────────────

function CoercionTable() {
  const rows = [
    { value: 'Number("42")', result: "42", type: "number" },
    { value: 'Number("")', result: "0", type: "number" },
    { value: 'Number(" ")', result: "0", type: "number" },
    { value: 'Number("abc")', result: "NaN", type: "number" },
    { value: "Number(true)", result: "1", type: "number" },
    { value: "Number(false)", result: "0", type: "number" },
    { value: "Number(null)", result: "0", type: "number" },
    { value: "Number(undefined)", result: "NaN", type: "number" },
    { value: 'String(42)', result: '"42"', type: "string" },
    { value: "String(true)", result: '"true"', type: "string" },
    { value: "String(null)", result: '"null"', type: "string" },
    { value: "String(undefined)", result: '"undefined"', type: "string" },
    { value: 'Boolean(0)', result: "false", type: "boolean" },
    { value: 'Boolean("")', result: "false", type: "boolean" },
    { value: 'Boolean("hello")', result: "true", type: "boolean" },
    { value: 'Boolean([])', result: "true", type: "boolean" },
  ];

  const typeColor: Record<string, string> = {
    number: "bg-blue-100 text-blue-700",
    string: "bg-green-100 text-green-700",
    boolean: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="bg-indigo-600 text-white">
            <th className="px-4 py-3 font-semibold">Expression</th>
            <th className="px-4 py-3 font-semibold">Result</th>
            <th className="px-4 py-3 font-semibold">Type</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <td className="px-4 py-2.5 font-mono text-indigo-600 text-xs">{row.value}</td>
              <td className="px-4 py-2.5 font-mono text-gray-700 text-xs font-semibold">{row.result}</td>
              <td className="px-4 py-2.5">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeColor[row.type]}`}>
                  {row.type}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function TypeConversionPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6 font-mono">
          <span className="hover:text-indigo-500 cursor-pointer">JS Tutorial</span>
          <span>›</span>
          <span className="text-indigo-600 font-medium">Type Conversion</span>
        </nav>

        {/* Title */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-indigo-100">
            <span>⚡</span> JavaScript Fundamentals
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
            JavaScript <span className="text-indigo-600">Type Conversion</span>
          </h1>
          <p className="mt-3 text-gray-500 text-base leading-relaxed max-w-2xl">
            Type conversion is how JavaScript changes one data type into another.
            It happens in two ways — <strong>explicitly</strong> (you do it) and <strong>implicitly</strong> (JavaScript does it automatically).
            Understanding this is critical for writing bug-free code.
          </p>
        </div>

        {/* ── Overview ── */}
        <SectionHeading>1. Two Types of Conversion</SectionHeading>

        <div className="grid sm:grid-cols-2 gap-4 my-4">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-5">
            <h4 className="font-bold text-indigo-700 mb-2 text-base">🔧 Explicit Conversion</h4>
            <p className="text-sm text-indigo-700 leading-relaxed">
              Also called <strong>Type Casting</strong>. You manually convert a value using built-in functions
              like <Code>Number()</Code>, <Code>String()</Code>, <Code>Boolean()</Code>.
            </p>
          </div>
          <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
            <h4 className="font-bold text-orange-700 mb-2 text-base">⚡ Implicit Conversion</h4>
            <p className="text-sm text-orange-700 leading-relaxed">
              Also called <strong>Type Coercion</strong>. JavaScript automatically converts types
              behind the scenes — especially with operators like <Code>+</Code>, <Code>==</Code>, <Code>!</Code>.
            </p>
          </div>
        </div>

        {/* ── Explicit: To Number ── */}
        <SectionHeading>2. Explicit Conversion</SectionHeading>

        <SubHeading>Converting to Number</SubHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          Use <Code>Number()</Code>, <Code>parseInt()</Code>, or <Code>parseFloat()</Code> to convert values to a number.
        </p>

        <CodeBlock
          title="to-number.js"
          code={`// Using Number()
console.log(Number("42"));       // 42
console.log(Number("3.14"));     // 3.14
console.log(Number(""));         // 0
console.log(Number("abc"));      // NaN
console.log(Number(true));       // 1
console.log(Number(false));      // 0
console.log(Number(null));       // 0
console.log(Number(undefined));  // NaN

// Using parseInt() — parses integers from strings
console.log(parseInt("42px"));   // 42 ← stops at first non-digit
console.log(parseInt("3.99"));   // 3  ← drops decimal
console.log(parseInt("abc"));    // NaN

// Using parseFloat() — parses decimals from strings
console.log(parseFloat("3.14px")); // 3.14
console.log(parseFloat("3.99"));   // 3.99

// Shorthand: unary + operator
console.log(+"42");   // 42
console.log(+"");     // 0
console.log(+"abc");  // NaN`}
        />

        <NoteBox type="tip">
          Use <Code>parseInt()</Code> when you need a whole number from a string like <Code>"16px"</Code>
          (common when reading CSS values). Use <Code>Number()</Code> for clean numeric strings.
        </NoteBox>

        <SubHeading>Converting to String</SubHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          Use <Code>String()</Code> or <Code>.toString()</Code> to convert any value to a string.
        </p>

        <CodeBlock
          title="to-string.js"
          code={`// Using String()
console.log(String(42));        // "42"
console.log(String(3.14));      // "3.14"
console.log(String(true));      // "true"
console.log(String(false));     // "false"
console.log(String(null));      // "null"
console.log(String(undefined)); // "undefined"

// Using .toString()
console.log((42).toString());      // "42"
console.log((255).toString(16));   // "ff"  ← base 16 (hex)
console.log((8).toString(2));      // "1000" ← base 2 (binary)

// Using template literals (most readable)
const age = 25;
console.log(\`\${age}\`); // "25"`}
        />

        <SubHeading>Converting to Boolean</SubHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          Use <Code>Boolean()</Code> to convert any value to <Code>true</Code> or <Code>false</Code>.
          Remember: only 6 values are falsy. Everything else is truthy.
        </p>

        <CodeBlock
          title="to-boolean.js"
          code={`// Falsy values — these become false
console.log(Boolean(0));          // false
console.log(Boolean(-0));         // false
console.log(Boolean(0n));         // false (BigInt zero)
console.log(Boolean(""));         // false
console.log(Boolean(null));       // false
console.log(Boolean(undefined));  // false
console.log(Boolean(NaN));        // false

// Everything else is truthy
console.log(Boolean(1));          // true
console.log(Boolean(-1));         // true
console.log(Boolean("0"));        // true ← string "0", not number!
console.log(Boolean("false"));    // true ← non-empty string!
console.log(Boolean([]));         // true ← empty array!
console.log(Boolean({}));         // true ← empty object!

// Shorthand: double NOT operator (!!)
console.log(!!"hello"); // true
console.log(!!0);       // false
console.log(!!null);    // false`}
        />

        <NoteBox type="warning">
          <Code>Boolean("0")</Code> is <Code>true</Code> — because <Code>"0"</Code> is a non-empty string!
          Only an empty string <Code>""</Code> is falsy. This trips up a lot of developers.
        </NoteBox>

        {/* ── Quick Reference Table ── */}
        <SectionHeading>3. Conversion Quick Reference</SectionHeading>
        <CoercionTable />

        {/* ── Implicit Coercion ── */}
        <SectionHeading>4. Implicit Type Coercion</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          JavaScript automatically converts types when using certain operators.
          This is called <strong>type coercion</strong>. It can cause surprising results if you don't understand it.
        </p>

        <SubHeading>The + Operator — String Wins 🏆</SubHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          When <Code>+</Code> is used with a string and a number, JavaScript converts the number to a
          string and <strong>concatenates</strong> them — it does not add!
        </p>

        <CodeBlock
          title="coercion-plus.js"
          code={`// Number + Number = addition (normal)
console.log(1 + 2);       // 3

// String + Number = concatenation (string wins!)
console.log("5" + 3);     // "53" ← NOT 8!
console.log(3 + "5");     // "35" ← NOT 8!
console.log("" + 42);     // "42"

// Multiple operands — evaluated left to right
console.log(1 + 2 + "3"); // "33" ← (1+2)=3, then 3+"3"="33"
console.log("3" + 1 + 2); // "312" ← "3"+1="31", then "31"+2="312"

// Fix: use Number() explicitly
console.log(Number("5") + 3); // 8 ✅`}
        />

        <NoteBox type="warning">
          This is one of the most common JavaScript bugs. When you get data from a form input or an API,
          values are often strings. Always convert explicitly before doing math!
        </NoteBox>

        <SubHeading>Other Math Operators — Number Wins 🔢</SubHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          Unlike <Code>+</Code>, other operators (<Code>-</Code>, <Code>*</Code>, <Code>/</Code>, <Code>%</Code>)
          convert strings to numbers automatically.
        </p>

        <CodeBlock
          title="coercion-math.js"
          code={`console.log("10" - 3);   // 7  ← string converted to number
console.log("10" * 2);   // 20
console.log("10" / 2);   // 5
console.log("10" % 3);   // 1

console.log("10" - "3"); // 7
console.log("abc" - 3);  // NaN ← can't convert "abc" to number`}
        />

        {/* ── Loose vs Strict Equality ── */}
        <SectionHeading>5. Loose (==) vs Strict (===) Equality</SectionHeading>
        <p className="text-gray-600 leading-relaxed">
          This is where type coercion causes the most confusion. The <Code>==</Code> operator
          converts types before comparing. The <Code>===</Code> operator <strong>never</strong> converts — it checks type AND value.
        </p>

        <CodeBlock
          title="equality.js"
          code={`// == (loose equality) — performs type coercion
console.log(1 == "1");    // true  ← "1" is converted to 1
console.log(0 == false);  // true  ← false is converted to 0
console.log(0 == "");     // true  ← "" is converted to 0
console.log(null == undefined); // true ← special JS rule
console.log(null == 0);   // false ← null only equals undefined (loosely)

// === (strict equality) — NO type coercion
console.log(1 === "1");   // false ← different types
console.log(0 === false); // false ← different types
console.log(null === undefined); // false ← different types

// The safe way to compare
console.log(1 === 1);     // true ✅
console.log("1" === "1"); // true ✅`}
        />

        <NoteBox type="tip">
          <strong>Always use ===</strong> (strict equality) in your code. The only exception is
          checking for both <Code>null</Code> and <Code>undefined</Code> at once: <Code>value == null</Code>.
          This is actually an accepted practice since it catches both in one check.
        </NoteBox>

        {/* ── Tricky Coercions ── */}
        <SectionHeading>6. Tricky Coercion Examples 🤯</SectionHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          These are classic JavaScript interview "gotcha" questions. Understand the <em>why</em>, not just the answer.
        </p>

        <CodeBlock
          title="tricky-coercions.js"
          code={`// Arrays in arithmetic
console.log([] + []);    // "" ← both arrays convert to empty string
console.log([] + {});    // "[object Object]"
console.log({} + []);    // "[object Object]" (or 0 in some contexts)

// Why? Because:
console.log([].toString());  // ""
console.log({}.toString());  // "[object Object]"

// Comparing arrays/objects (always by reference)
console.log([] == []);   // false ← different objects in memory
console.log([] === []);  // false ← same reason

// NaN is never equal to itself
console.log(NaN == NaN);  // false ← only value not equal to itself!
console.log(NaN === NaN); // false
// Correct way to check for NaN:
console.log(Number.isNaN(NaN)); // true ✅

// null and undefined in math
console.log(null + 1);       // 1  ← null becomes 0
console.log(undefined + 1);  // NaN ← undefined becomes NaN`}
        />

        {/* ── Real World Bugs ── */}
        <SectionHeading>7. Real-World Bugs & Fixes</SectionHeading>

        <SubHeading>Bug 1 — Form Input Math</SubHeading>
        <CodeBlock
          title="form-bug.js"
          code={`// ❌ Common bug: input values are always strings
const priceInput = "25";  // value from a form input
const taxRate = 5;

const total = priceInput + taxRate;
console.log(total); // "255" ← WRONG! String concatenation!

// ✅ Fix: convert explicitly
const totalFixed = Number(priceInput) + taxRate;
console.log(totalFixed); // 30 ✅`}
        />

        <SubHeading>Bug 2 — Loose Comparison in Conditions</SubHeading>
        <CodeBlock
          title="loose-bug.js"
          code={`// ❌ Bug: 0 is falsy, but it's a valid value!
function printScore(score) {
  if (score) {
    console.log("Score is:", score);
  } else {
    console.log("No score provided"); // ← runs when score = 0!
  }
}

printScore(0);   // "No score provided" ← WRONG!
printScore(100); // "Score is: 100"

// ✅ Fix: check for null/undefined explicitly
function printScoreFixed(score) {
  if (score !== null && score !== undefined) {
    console.log("Score is:", score);
  } else {
    console.log("No score provided");
  }
}

printScoreFixed(0);   // "Score is: 0" ✅
printScoreFixed(100); // "Score is: 100" ✅`}
        />

        <SubHeading>Bug 3 — API Response Numbers</SubHeading>
        <CodeBlock
          title="api-bug.js"
          code={`// ❌ Bug: API might return numbers as strings
const apiResponse = { quantity: "3", price: "99" };

const subtotal = apiResponse.quantity * apiResponse.price;
// * forces coercion → works here
console.log(subtotal); // 297 ← happens to work for *

const label = "Items: " + apiResponse.quantity;
console.log(label); // "Items: 3" ← fine here (string concat intended)

// But this breaks:
const discounted = apiResponse.price - 10;
console.log(discounted); // 89 ← * works, but be explicit!

// ✅ Best practice: always parse at the boundary
const quantity = Number(apiResponse.quantity); // 3
const price    = Number(apiResponse.price);    // 99
const total    = quantity * price;             // 297 ✅`}
        />

        <NoteBox type="tip">
          A good rule of thumb: <strong>parse early, convert at the boundary</strong>.
          When you receive data from an API, form, or URL, convert it to the right type immediately.
          The rest of your code can then work with clean, predictable values.
        </NoteBox>

        {/* ── TypeScript Connection ── */}
        <SectionHeading>8. How TypeScript Solves This</SectionHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          TypeScript catches type errors at <strong>compile time</strong> — before your code even runs.
          This eliminates most coercion-related bugs.
        </p>

        <CodeBlock
          title="typescript-safety.ts"
          code={`// TypeScript prevents type mixing
function add(a: number, b: number): number {
  return a + b;
}

add(5, 3);     // ✅ 8
add("5", 3);   // ❌ TypeScript Error: Argument of type 'string'
               //    is not assignable to parameter of type 'number'

// TypeScript forces you to convert explicitly
const input: string = "42";
const result = add(Number(input), 10); // ✅ 52`}
        />

        {/* ── Interview Questions ── */}
        <SectionHeading>9. Interview Questions 🎯</SectionHeading>

        <div className="space-y-4 my-4">
          {[
            {
              q: 'What is the output of "5" + 3 and "5" - 3 in JavaScript?',
              a: '"5" + 3 gives "53" because the + operator triggers string concatenation when one operand is a string. "5" - 3 gives 2 because the - operator always tries to convert operands to numbers. This is the key difference between + and other math operators.',
            },
            {
              q: "What is the difference between == and ===?",
              a: "== (loose equality) performs type coercion before comparing — it converts types to make them match. === (strict equality) never converts types — it checks both value and type. Always prefer === to avoid unpredictable behavior.",
            },
            {
              q: "Why is NaN !== NaN?",
              a: "NaN (Not a Number) represents the result of an invalid math operation, and by IEEE 754 specification, NaN is not equal to anything — including itself. Use Number.isNaN() to check for NaN correctly. isNaN() also works but it first converts the value, so isNaN('abc') is true, while Number.isNaN('abc') is false.",
            },
            {
              q: "What is the difference between Number() and parseInt()?",
              a: "Number() converts the entire value — if it can't be fully converted, it returns NaN. parseInt() reads characters left to right and stops at the first non-numeric character — useful for strings like '42px'. parseInt('42px') returns 42, but Number('42px') returns NaN.",
            },
            {
              q: "What does null == undefined evaluate to and why?",
              a: "It evaluates to true. This is a special JavaScript rule — null and undefined are considered loosely equal to each other, and nothing else. This means you can use value == null as a quick check for both null and undefined at once, which is an accepted practice.",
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