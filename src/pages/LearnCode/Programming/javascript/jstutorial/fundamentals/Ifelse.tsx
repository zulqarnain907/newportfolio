import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

// ─── Section Types ────────────────────────────────────────────────────────────

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: "HTML + CSS + JS" | "JavaScript";
}

// ─── Code Examples ────────────────────────────────────────────────────────────

const examples: CodeExample[] = [
  {
    title: "Basic if Statement",
    description:
      "The simplest form — runs a block of code only when a condition is true.",
    language: "JavaScript",
    code: `let age = 18;

if (age >= 18) {
  console.log("You are an adult.");
}

// age is 18, so the condition is true → output: "You are an adult."
`,
  },
  {
    title: "if...else Statement",
    description:
      "When the condition is false, the else block runs as a fallback.",
    language: "JavaScript",
    code: `let score = 45;

if (score >= 50) {
  console.log("You passed!");
} else {
  console.log("You failed. Try again.");
}

// score is 45 → condition is false → output: "You failed. Try again."
`,
  },
  {
    title: "if...else if...else (Multiple Conditions)",
    description:
      "Chain multiple conditions. JavaScript checks them top-to-bottom and stops at the first true one.",
    language: "JavaScript",
    code: `let marks = 72;

if (marks >= 90) {
  console.log("Grade: A");
} else if (marks >= 75) {
  console.log("Grade: B");
} else if (marks >= 60) {
  console.log("Grade: C");
} else {
  console.log("Grade: F");
}

// marks is 72 → first two fail → third is true → output: "Grade: C"
`,
  },
  {
    title: "Nested if Statement",
    description:
      "An if block can contain another if block. Useful when a second check depends on the first.",
    language: "JavaScript",
    code: `let isLoggedIn = true;
let isAdmin = false;

if (isLoggedIn) {
  console.log("Welcome back!");

  if (isAdmin) {
    console.log("Admin dashboard loaded.");
  } else {
    console.log("User dashboard loaded.");
  }
} else {
  console.log("Please log in.");
}

// isLoggedIn is true → enters outer block
// isAdmin is false → enters inner else → "User dashboard loaded."
`,
  },
  {
    title: "Ternary Operator",
    description:
      "A one-line shorthand for simple if...else. Best for assigning a value based on a condition.",
    language: "JavaScript",
    code: `let temperature = 35;

let weather = temperature > 30 ? "Hot day!" : "Pleasant day.";

console.log(weather);

// temperature is 35 → condition is true → weather = "Hot day!"
`,
  },
  {
    title: "Truthy & Falsy Values",
    description:
      "JavaScript automatically converts values to true or false inside an if condition. Know what counts as false.",
    language: "JavaScript",
    code: `// Falsy values: false, 0, "", null, undefined, NaN
// Everything else is truthy

let username = "";

if (username) {
  console.log("Hello,", username);
} else {
  console.log("No username provided.");
}

// "" is falsy → else runs → output: "No username provided."

let count = 5;

if (count) {
  console.log("Count is:", count);
}

// 5 is truthy → runs → output: "Count is: 5"
`,
  },
  {
    title: "Logical Operators in Conditions",
    description:
      "Combine multiple conditions using && (AND), || (OR), and ! (NOT) inside if statements.",
    language: "JavaScript",
    code: `let age = 20;
let hasID = true;

// AND (&&) — both must be true
if (age >= 18 && hasID) {
  console.log("Entry allowed.");
}

// OR (||) — at least one must be true
let isMember = false;
let hasInvite = true;

if (isMember || hasInvite) {
  console.log("Welcome to the event!");
}

// NOT (!) — flips the boolean
let isBanned = false;

if (!isBanned) {
  console.log("Access granted.");
}
`,
  },
  {
    title: "if...else with DOM — Interactive Demo",
    description:
      "In a real browser project, if...else drives UI decisions — like changing what's shown based on user input.",
    language: "HTML + CSS + JS",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Age Checker</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', sans-serif;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #667eea, #764ba2);
    }
    .card {
      background: white;
      border-radius: 20px;
      padding: 2.5rem 2rem;
      width: 340px;
      text-align: center;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
    }
    h1 { font-size: 1.4rem; color: #333; margin-bottom: 1.2rem; }
    input {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      font-size: 1rem;
      outline: none;
      transition: border-color 0.2s;
    }
    input:focus { border-color: #667eea; }
    button {
      width: 100%;
      margin-top: 1rem;
      padding: 12px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1rem;
      cursor: pointer;
      transition: background 0.2s;
    }
    button:hover { background: #5a6fd6; }
    .result {
      margin-top: 1.2rem;
      padding: 14px;
      border-radius: 10px;
      font-weight: 600;
      font-size: 1rem;
      display: none;
    }
    .result.show { display: block; }
    .result.pass { background: #e8f5e9; color: #2e7d32; }
    .result.fail { background: #fce4ec; color: #c62828; }
  </style>
</head>
<body>
  <div class="card">
    <h1>🎂 Age Eligibility Checker</h1>
    <input type="number" id="ageInput" placeholder="Enter your age" min="0" max="120" />
    <button onclick="checkAge()">Check</button>
    <div class="result" id="result"></div>
  </div>

  <script>
    function checkAge() {
      const age = parseInt(document.getElementById('ageInput').value);
      const result = document.getElementById('result');

      result.className = 'result show';

      if (isNaN(age) || age < 0) {
        result.className = 'result show fail';
        result.textContent = '⚠️ Please enter a valid age.';
      } else if (age >= 18) {
        result.className = 'result show pass';
        result.textContent = '✅ You are an adult. Access granted!';
      } else {
        result.className = 'result show fail';
        result.textContent = \`❌ You are \${age} years old. Must be 18+.\`;
      }
    }
  </script>
</body>
</html>`,
  },
];

// ─── Concept Sections ─────────────────────────────────────────────────────────

const concepts = [
  {
    icon: "🔀",
    title: "What is if...else?",
    body: "JavaScript makes decisions using if...else. When a condition is true, one block runs. When it's false, another block runs. This is how programs react differently based on different data — just like real life.",
  },
  {
    icon: "📋",
    title: "Syntax at a Glance",
    body: `if (condition) {
  // runs when condition is true
} else if (anotherCondition) {
  // runs when anotherCondition is true
} else {
  // runs when all conditions are false
}`,
    isCode: true,
  },
  {
    icon: "⚡",
    title: "Short-circuit Evaluation",
    body: "In && expressions, if the first condition is false, JavaScript skips the second entirely. In || expressions, if the first is true, the second is never checked. This is called short-circuit evaluation — a key performance and safety pattern.",
  },
  {
    icon: "🧠",
    title: "Common Mistake",
    body: `// Assignment (=) vs Comparison (==) vs Strict (===)
let x = 5;

if (x = 10) { // BUG: assigns 10, always true!
  console.log("This always runs.");
}

if (x === 10) { // CORRECT: compares value AND type
  console.log("x is exactly 10.");
}`,
    isCode: true,
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function IFElse() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "HTML + CSS + JS" | "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Hero ── */}
      <div className="bg-gradient-to-br from-violet-600 to-indigo-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Control Flow
        </span>
        <h1 className="text-4xl font-bold mb-3">if...else Statements</h1>
        <p className="text-violet-200 text-base max-w-xl mx-auto leading-relaxed">
          Make your code smart — teach it to take different actions based on
          different conditions.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        {/* ── Concept Cards ── */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5">
            Core Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {concepts.map((c) => (
              <div
                key={c.title}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
              >
                <div className="text-2xl mb-2">{c.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{c.title}</h3>
                {c.isCode ? (
                  <pre className="bg-gray-900 text-green-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed font-mono">
                    {c.body}
                  </pre>
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {c.body}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── Examples ── */}
        <section className="space-y-8">
          <h2 className="text-xl font-bold text-gray-800">
            Examples — From Basic to Advanced
          </h2>

          {examples.map((ex, index) => (
            <div
              key={ex.title}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"
            >
              {/* Card Header */}
              <div className="flex items-center gap-3 px-6 pt-6 pb-2">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-violet-100 text-violet-700 text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-800 text-base">
                    {ex.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-0.5">
                    {ex.description}
                  </p>
                </div>
              </div>

              {/* Code Block */}
              <div className="mx-6 mb-4 mt-3">
                <div className="flex items-center justify-between bg-gray-800 rounded-t-xl px-4 py-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-gray-400 text-xs font-mono">
                    {ex.language === "HTML + CSS + JS"
                      ? "HTML / CSS / JS"
                      : "JavaScript"}
                  </span>
                </div>
                <pre className="bg-gray-900 text-gray-100 rounded-b-xl p-5 text-sm overflow-x-auto leading-relaxed font-mono whitespace-pre">
                  {ex.code}
                </pre>
              </div>

              {/* Try It Yourself */}
              <div className="px-6 pb-5">
                <button
                  onClick={() =>
                    handleTryItYourself(ex.code, ex.language)
                  }
                  className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.752 11.168l-6.586-3.796A1 1 0 006.5 8.232v7.536a1 1 0 001.666.748l6.586-3.796a1 1 0 000-1.552z"
                    />
                  </svg>
                  Try it Yourself
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* ── Quick Reference ── */}
        <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Quick Reference
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-violet-50 text-violet-800 font-semibold">
                  <th className="px-4 py-3 rounded-tl-xl">Syntax</th>
                  <th className="px-4 py-3">When to use</th>
                  <th className="px-4 py-3 rounded-tr-xl">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  {
                    syntax: "if",
                    when: "One condition, no fallback",
                    ex: "if (age >= 18) {}",
                  },
                  {
                    syntax: "if...else",
                    when: "Two possible outcomes",
                    ex: "if (pass) {} else {}",
                  },
                  {
                    syntax: "else if",
                    when: "Three or more outcomes",
                    ex: "if (A) {} else if (B) {}",
                  },
                  {
                    syntax: "Ternary (?:)",
                    when: "Simple one-liner assignment",
                    ex: "let x = a > b ? a : b",
                  },
                  {
                    syntax: "Nested if",
                    when: "Second check depends on first",
                    ex: "if (user) { if (admin) {} }",
                  },
                ].map((row) => (
                  <tr key={row.syntax} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-violet-700 font-semibold text-xs">
                      {row.syntax}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{row.when}</td>
                    <td className="px-4 py-3 font-mono text-gray-500 text-xs">
                      {row.ex}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}