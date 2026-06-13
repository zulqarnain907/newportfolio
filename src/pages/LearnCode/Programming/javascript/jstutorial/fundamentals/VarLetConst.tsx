import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

// ─── Types ────────────────────────────────────────────────────────────────────

type Language = "HTML + CSS + JS" | "JavaScript";

interface CodeBlockProps {
  code: string;
  language?: Language;
  title?: string;
}

// ─── Reusable CodeBlock ───────────────────────────────────────────────────────

function CodeBlock({ code, language = "JavaScript", title }: CodeBlockProps) {
  const navigate = useNavigate();

  const handleTryIt = useCallback(() => {
    navigate("/all-compilers", { state: { code, language } });
  }, [navigate, code, language]);

  return (
    <div className="my-5 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
          </div>
          {title && (
            <span className="text-xs font-mono text-gray-400">{title}</span>
          )}
        </div>
        <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded-full border border-indigo-800/60">
          {language}
        </span>
      </div>

      {/* Code */}
      <div className="bg-gray-950 overflow-x-auto">
        <pre className="p-5 text-sm font-mono text-gray-200 leading-relaxed whitespace-pre">
          <code>{code}</code>
        </pre>
      </div>

      {/* Footer */}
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

// ─── InfoBox ──────────────────────────────────────────────────────────────────

function NoteBox({
  type,
  children,
}: {
  type: "note" | "warning" | "tip";
  children: React.ReactNode;
}) {
  const styles = {
    note: {
      wrapper: "bg-blue-50 border-l-4 border-blue-500",
      label: "text-blue-700 font-bold",
      text: "text-blue-800",
      icon: "ℹ️",
    },
    warning: {
      wrapper: "bg-yellow-50 border-l-4 border-yellow-500",
      label: "text-yellow-700 font-bold",
      text: "text-yellow-800",
      icon: "⚠️",
    },
    tip: {
      wrapper: "bg-green-50 border-l-4 border-green-500",
      label: "text-green-700 font-bold",
      text: "text-green-800",
      icon: "💡",
    },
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

// ─── Section Heading ──────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-3 pb-2 border-b-2 border-indigo-100">
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-2">
      {children}
    </h3>
  );
}

// ─── Inline Code ─────────────────────────────────────────────────────────────

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="bg-gray-100 text-indigo-600 text-sm font-mono px-1.5 py-0.5 rounded">
      {children}
    </code>
  );
}

// ─── Comparison Table ─────────────────────────────────────────────────────────

function ComparisonTable() {
  const rows = [
    {
      feature: "Can be Re-declared?",
      var: "✅ Yes",
      let: "❌ No",
      const: "❌ No",
    },
    {
      feature: "Can be Re-assigned?",
      var: "✅ Yes",
      let: "✅ Yes",
      const: "❌ No",
    },
    {
      feature: "Scope",
      var: "Function",
      let: "Block {}",
      const: "Block {}",
    },
    {
      feature: "Hoisted?",
      var: "✅ Yes (undefined)",
      let: "⚠️ Yes (TDZ)",
      const: "⚠️ Yes (TDZ)",
    },
    {
      feature: "Use in 2024?",
      var: "❌ Avoid",
      let: "✅ Yes",
      const: "✅ Prefer",
    },
  ];

  return (
    <div className="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="bg-indigo-600 text-white">
            <th className="px-4 py-3 font-semibold">Feature</th>
            <th className="px-4 py-3 font-semibold">var</th>
            <th className="px-4 py-3 font-semibold">let</th>
            <th className="px-4 py-3 font-semibold">const</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.feature}
              className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
            >
              <td className="px-4 py-3 font-medium text-gray-700">
                {row.feature}
              </td>
              <td className="px-4 py-3 text-gray-600">{row.var}</td>
              <td className="px-4 py-3 text-gray-600">{row.let}</td>
              <td className="px-4 py-3 text-gray-600">{row.const}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Nav Buttons ─────────────────────────────────────────────────────────────

function PageNav() {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-between mt-12 pt-6 border-t border-gray-200">
      <button
        onClick={() => navigate("/tutorials/js/variables")}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-sm transition-colors cursor-pointer"
      >
        ← Previous: Variables
      </button>
      <button
        onClick={() => navigate("/tutorials/js/data-types")}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors cursor-pointer"
      >
        Next: Data Types →
      </button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function VarLetConstPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

        {/* ── Breadcrumb ── */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6 font-mono">
          <span className="hover:text-indigo-500 cursor-pointer">JS Tutorial</span>
          <span>›</span>
          <span className="text-indigo-600 font-medium">var, let & const</span>
        </nav>

        {/* ── Page Title ── */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-indigo-100">
            <span>⚡</span> JavaScript Fundamentals
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
            JavaScript <span className="text-indigo-600">var</span>,{" "}
            <span className="text-green-600">let</span> &{" "}
            <span className="text-orange-500">const</span>
          </h1>
          <p className="mt-3 text-gray-500 text-base leading-relaxed max-w-2xl">
            JavaScript mein variables declare karne ke 3 tarike hain. Yahan aap
            teeno ka difference clearly samjhenge — beginners se lekar interview
            tak ke level pe.
          </p>
        </div>

        {/* ════════════════════════════════════════
            SECTION 1 — var
        ════════════════════════════════════════ */}
        <SectionHeading>1. The var Keyword</SectionHeading>

        <p className="text-gray-600 leading-relaxed">
          <Code>var</Code> JavaScript ka purana (ES5) tarika hai variable declare
          karne ka. Aaj kal modern code mein <Code>var</Code> avoid kiya jaata
          hai kyunki iske kuch ajeeb behaviors hain.
        </p>

        <SubHeading>Basic Example</SubHeading>
        <CodeBlock
          title="var-basic.js"
          code={`var name = "Alice";
var age = 25;

console.log(name); // Alice
console.log(age);  // 25`}
        />

        <SubHeading>var can be Re-declared ⚠️</SubHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          <Code>var</Code> se aap same variable ko dobara declare kar sakte hain
          — yeh ek bug ka source ban sakta hai.
        </p>
        <CodeBlock
          title="var-redeclare.js"
          code={`var city = "Delhi";
var city = "Mumbai"; // No error! Re-declaration allowed

console.log(city); // Mumbai`}
        />

        <NoteBox type="warning">
          Real apps mein <Code>var</Code> se dobara declare karne par koi error
          nahi aata, isliye bugs dhundna mushkil ho jaata hai. Isliye{" "}
          <Code>let</Code> / <Code>const</Code> prefer karein.
        </NoteBox>

        <SubHeading>var is Function Scoped</SubHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          <Code>var</Code> sirf function ke andar band hota hai, block (if,
          for, while) ke andar nahi.
        </p>
        <CodeBlock
          title="var-scope.js"
          code={`function example() {
  if (true) {
    var x = 10; // declared inside if-block
  }
  console.log(x); // 10 — accessible outside the if block!
}

example();`}
        />

        <SubHeading>var is Hoisted</SubHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          <Code>var</Code> declarations JavaScript engine upar le jaata hai
          (hoist karta hai), lekin value nahi. Isliye declare karne se pehle use
          karo toh <Code>undefined</Code> milta hai, error nahi.
        </p>
        <CodeBlock
          title="var-hoisting.js"
          code={`console.log(score); // undefined (not an error!)

var score = 100;

console.log(score); // 100`}
        />

        <NoteBox type="note">
          Hoisting ka matlab hai JS engine pehle silently{" "}
          <Code>var score;</Code> upar le jaata hai, phir value assign hoti hai
          jab line execute hoti hai.
        </NoteBox>

        {/* ════════════════════════════════════════
            SECTION 2 — let
        ════════════════════════════════════════ */}
        <SectionHeading>2. The let Keyword</SectionHeading>

        <p className="text-gray-600 leading-relaxed">
          <Code>let</Code> ES6 (2015) mein aaya. Yeh <Code>var</Code> ki
          problems fix karta hai. Jab bhi aapko value change karni ho, use{" "}
          <Code>let</Code>.
        </p>

        <SubHeading>Basic Example</SubHeading>
        <CodeBlock
          title="let-basic.js"
          code={`let count = 0;

count = 1; // re-assignment allowed ✅
count = 2;

console.log(count); // 2`}
        />

        <SubHeading>let cannot be Re-declared ✅</SubHeading>
        <CodeBlock
          title="let-redeclare.js"
          code={`let user = "Alice";
let user = "Bob"; // ❌ SyntaxError: Identifier 'user' has already been declared

console.log(user);`}
        />

        <NoteBox type="tip">
          Yeh ek feature hai, bug nahi! Aap accidentally same naam se variable
          dobara nahi bana sakte — yeh code safe rehta hai.
        </NoteBox>

        <SubHeading>let is Block Scoped</SubHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          <Code>let</Code> sirf us <Code>{"{}"}</Code> block ke andar accessible
          hota hai jahan declare kiya gaya.
        </p>
        <CodeBlock
          title="let-scope.js"
          code={`function example() {
  if (true) {
    let x = 10; // only lives inside this if-block
    console.log(x); // 10 ✅
  }
  console.log(x); // ❌ ReferenceError: x is not defined
}

example();`}
        />

        <SubHeading>let in Loops — Perfect Use Case</SubHeading>
        <CodeBlock
          title="let-loop.js"
          code={`for (let i = 0; i < 3; i++) {
  console.log(i); // 0, 1, 2
}

console.log(i); // ❌ ReferenceError — i exists only inside the loop`}
        />

        <NoteBox type="note">
          Agar aap <Code>var i</Code> use karte toh loop ke baad bhi{" "}
          <Code>i</Code> accessible hota — jo unwanted behavior hai. isliye{" "}
          <Code>let</Code> loops ke liye best hai.
        </NoteBox>

        {/* ════════════════════════════════════════
            SECTION 3 — const
        ════════════════════════════════════════ */}
        <SectionHeading>3. The const Keyword</SectionHeading>

        <p className="text-gray-600 leading-relaxed">
          <Code>const</Code> bhi ES6 ka part hai. Iska naam "constant" se aaya
          hai. Jab value change nahi karni, hamesha <Code>const</Code> use
          karein. Yeh aapka default choice hona chahiye.
        </p>

        <SubHeading>Basic Example</SubHeading>
        <CodeBlock
          title="const-basic.js"
          code={`const PI = 3.14159;
const COMPANY_NAME = "OpenAI";

console.log(PI);           // 3.14159
console.log(COMPANY_NAME); // OpenAI`}
        />

        <SubHeading>const cannot be Re-assigned ❌</SubHeading>
        <CodeBlock
          title="const-reassign.js"
          code={`const score = 100;

score = 200; // ❌ TypeError: Assignment to constant variable

console.log(score);`}
        />

        <SubHeading>const with Objects — Important! 🔥</SubHeading>
        <p className="text-gray-600 leading-relaxed mb-2">
          <Code>const</Code> ka matlab sirf yeh hai ki aap variable ko{" "}
          <strong>dobara assign</strong> nahi kar sakte. Lekin agar value ek{" "}
          <strong>object ya array</strong> hai, toh uske andar ke values change
          ho sakti hain!
        </p>
        <CodeBlock
          title="const-object.js"
          code={`const person = {
  name: "Alice",
  age: 25,
};

// ✅ Changing properties is allowed
person.name = "Bob";
person.age = 30;

console.log(person); // { name: "Bob", age: 30 }

// ❌ But re-assigning the variable is NOT allowed
person = { name: "Charlie" }; // TypeError!`}
        />

        <NoteBox type="tip">
          Sochiye <Code>const</Code> ko ek sealed box ki tarah — box change
          nahi ho sakta, lekin box ke andar cheezein rearrange ho sakti hain.
        </NoteBox>

        <SubHeading>const with Arrays</SubHeading>
        <CodeBlock
          title="const-array.js"
          code={`const fruits = ["Apple", "Banana"];

fruits.push("Mango"); // ✅ Allowed — modifying the array
fruits[0] = "Grapes"; // ✅ Allowed — changing element

console.log(fruits); // ["Grapes", "Banana", "Mango"]

fruits = ["Kiwi"]; // ❌ TypeError — can't re-assign`}
        />

        {/* ════════════════════════════════════════
            SECTION 4 — Comparison Table
        ════════════════════════════════════════ */}
        <SectionHeading>4. Quick Comparison Table</SectionHeading>
        <ComparisonTable />

        {/* ════════════════════════════════════════
            SECTION 5 — When to Use What
        ════════════════════════════════════════ */}
        <SectionHeading>5. When to Use What?</SectionHeading>

        <div className="grid sm:grid-cols-3 gap-4 my-4">
          {/* var */}
          <div className="rounded-xl border border-red-200 bg-red-50 p-4">
            <div className="text-2xl mb-1">🚫</div>
            <h4 className="font-bold text-red-700 mb-1 font-mono">var</h4>
            <p className="text-sm text-red-600 leading-relaxed">
              Avoid karo. Old legacy code mein milega. Modern apps mein use mat
              karo.
            </p>
          </div>

          {/* let */}
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <div className="text-2xl mb-1">✅</div>
            <h4 className="font-bold text-blue-700 mb-1 font-mono">let</h4>
            <p className="text-sm text-blue-600 leading-relaxed">
              Use karo jab value future mein change hogi. Example: counters,
              loop variables, form state.
            </p>
          </div>

          {/* const */}
          <div className="rounded-xl border border-green-200 bg-green-50 p-4">
            <div className="text-2xl mb-1">⭐</div>
            <h4 className="font-bold text-green-700 mb-1 font-mono">const</h4>
            <p className="text-sm text-green-600 leading-relaxed">
              Default choice! Use karo jab value change nahi hogi. APIs, configs,
              objects, arrays.
            </p>
          </div>
        </div>

        <SubHeading>Real-world Example — Sab ek saath</SubHeading>
        <CodeBlock
          title="real-world.js"
          code={`// ✅ const — API URL never changes
const API_URL = "https://api.example.com";

// ✅ const — object (properties can change, variable can't be re-assigned)
const user = {
  name: "Alice",
  isLoggedIn: false,
};

// ✅ let — this value will change
let cartItemCount = 0;

function addToCart() {
  cartItemCount++;         // ✅ re-assigning let
  user.isLoggedIn = true;  // ✅ modifying const object property
}

addToCart();
console.log(cartItemCount);    // 1
console.log(user.isLoggedIn);  // true`}
        />

        {/* ════════════════════════════════════════
            SECTION 6 — Temporal Dead Zone
        ════════════════════════════════════════ */}
        <SectionHeading>6. Temporal Dead Zone (TDZ) 🧠</SectionHeading>

        <p className="text-gray-600 leading-relaxed">
          <Code>let</Code> aur <Code>const</Code> bhi technically hoist hote
          hain, lekin unhe declare karne se pehle access karo toh{" "}
          <strong>ReferenceError</strong> aata hai. Declare hone se pehle ka yeh
          time "Temporal Dead Zone" kehlaata hai.
        </p>

        <CodeBlock
          title="tdz.js"
          code={`// ✅ var — hoisted as undefined, no error
console.log(a); // undefined
var a = 5;

// ❌ let — in Temporal Dead Zone, throws ReferenceError
console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 10;

// ❌ const — same as let
console.log(c); // ReferenceError: Cannot access 'c' before initialization
const c = 15;`}
        />

        <NoteBox type="note">
          TDZ ek safety feature hai — yeh aapko galat code likhne se bachata
          hai. Hamesha variables declare karne ke baad use karein.
        </NoteBox>

        {/* ════════════════════════════════════════
            SECTION 7 — Interview Questions
        ════════════════════════════════════════ */}
        <SectionHeading>7. Interview Questions 🎯</SectionHeading>

        <div className="space-y-4 my-4">
          {[
            {
              q: "var aur let mein kya difference hai?",
              a: "var function-scoped hota hai aur re-declare ho sakta hai. let block-scoped hota hai aur re-declare nahi ho sakta. var use karne se bugs aate hain, isliye let prefer karte hain.",
            },
            {
              q: "const object ke properties kyun change ho sakti hain?",
              a: "const sirf variable binding ko lock karta hai — matlab aap us variable ko kisi aur value se re-assign nahi kar sakte. Object khud memory mein same jagah rehta hai, isliye uske properties change ho sakti hain.",
            },
            {
              q: "Temporal Dead Zone kya hota hai?",
              a: "let aur const variables hoist hote hain, lekin unhe declare hone se pehle access karo toh ReferenceError aata hai. Declare hone se pehle ka yeh time TDZ kehlata hai.",
            },
            {
              q: "Aaj kal var use karna chahiye ya nahi?",
              a: "Nahi. Modern JavaScript mein hamesha const (default) ya let use karein. var avoid karein kyunki scope aur hoisting ke ajeeb behaviors bugs create karte hain.",
            },
          ].map((item, i) => (
            <details
              key={i}
              className="group rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm"
            >
              <summary className="flex items-center justify-between px-5 py-4 cursor-pointer select-none font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                <span>
                  Q{i + 1}. {item.q}
                </span>
                <span className="text-indigo-500 group-open:rotate-180 transition-transform duration-200 text-xl leading-none">
                  ↓
                </span>
              </summary>
              <div className="px-5 py-4 border-t border-gray-100 bg-indigo-50">
                <p className="text-sm text-gray-700 leading-relaxed">
                  ✅ {item.a}
                </p>
              </div>
            </details>
          ))}
        </div>

        {/* ════════════════════════════════════════
            Nav Buttons
        ════════════════════════════════════════ */}
        <PageNav />
      </div>
    </div>
  );
}