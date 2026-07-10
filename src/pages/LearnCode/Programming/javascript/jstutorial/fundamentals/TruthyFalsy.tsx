import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: "HTML + CSS + JS" | "JavaScript";
}

const examples: CodeExample[] = [
  {
    title: "Understanding Falsy Values",
    description:
      "In JavaScript, certain values are considered 'falsy' when evaluated in a boolean context.",
    language: "JavaScript",
    code: `// There are exactly 7 falsy values in JavaScript

// 1. false
let bool = false;
if (bool) {
  console.log("This won't run");
}

// 2. 0 (zero)
let num = 0;
if (num) {
  console.log("This won't run");
}

// 3. -0 (negative zero)
let negZero = -0;
if (negZero) {
  console.log("This won't run");
}

// 4. "" (empty string)
let str = "";
if (str) {
  console.log("This won't run");
}

// 5. null
let empty = null;
if (empty) {
  console.log("This won't run");
}

// 6. undefined
let nothing;
if (nothing) {
  console.log("This won't run");
}

// 7. NaN (Not a Number)
let invalid = NaN;
if (invalid) {
  console.log("This won't run");
}

console.log("All falsy values tested!");
`,
  },
  {
    title: "Truthy Values",
    description:
      "Any value that is not in the falsy list is considered truthy.",
    language: "JavaScript",
    code: `// Everything else is truthy!

// Strings (including empty strings are falsy)
let name = "John";
if (name) {
  console.log("Hello, " + name); // runs
}

// Numbers (except 0, -0, and NaN)
let age = 25;
if (age) {
  console.log("Age is:", age); // runs
}

let negative = -5;
if (negative) {
  console.log("Negative numbers are truthy:", negative); // runs
}

// Objects (including empty objects)
let user = {};
if (user) {
  console.log("Object is truthy"); // runs
}

// Arrays (including empty arrays)
let arr = [];
if (arr) {
  console.log("Array is truthy"); // runs
}

// Functions
let func = function() {};
if (func) {
  console.log("Functions are truthy"); // runs
}

// Special values
console.log("Boolean conversion:");
console.log(Boolean("hello")); // true
console.log(Boolean(42)); // true
console.log(Boolean([])); // true
console.log(Boolean({})); // true
`,
  },
  {
    title: "Practical Use: Form Validation",
    description:
      "Truthy/falsy values are commonly used for form validation and checking user input.",
    language: "JavaScript",
    code: `function validateForm(username, email, password) {
  let errors = [];
  
  // Check if username is provided
  if (!username) {
    errors.push("Username is required");
  }
  
  // Check if email is provided
  if (!email) {
    errors.push("Email is required");
  }
  
  // Check if password meets minimum length
  if (password && password.length < 6) {
    errors.push("Password must be at least 6 characters");
  }
  
  // Using double negation to convert to boolean
  let isValid = !errors.length;
  
  if (isValid) {
    console.log("Form is valid! Submitting...");
    return { success: true, errors: [] };
  } else {
    console.log("Form has errors:", errors);
    return { success: false, errors };
  }
}

// Test cases
validateForm("", "test@example.com", "pass123");
validateForm("john", "", "pass123");
validateForm("john", "test@example.com", "123");
validateForm("john", "test@example.com", "password123");
`,
  },
  {
    title: "Common Pitfalls",
    description:
      "Be careful with these common mistakes involving truthy/falsy values.",
    language: "JavaScript",
    code: `// ⚠️ Pitfall 1: Empty array is truthy!
let items = [];
if (items) {
  console.log("Array exists but is empty");
}

// To check if array has items:
if (items.length) {
  console.log("Array has items");
}

// ⚠️ Pitfall 2: Empty object is truthy!
let user = {};
if (user) {
  console.log("Object exists but is empty");
}

// ⚠️ Pitfall 3: "0" string is truthy!
let numStr = "0";
if (numStr) {
  console.log("String '0' is truthy:", numStr); // This runs!
}

// ⚠️ Pitfall 4: null vs undefined
let a = null;
let b;
console.log(a == b); // true (both falsy)
console.log(a === b); // false (different types)

// ✅ Good practice: Use strict equality
if (value === null) {
  console.log("Value is explicitly null");
}

if (value === undefined) {
  console.log("Value is explicitly undefined");
}

// ✅ Or use nullish coalescing
let name = user?.name ?? "Guest";
`,
  },
  {
    title: "Real-World Example: Conditional Rendering",
    description:
      "Using truthy/falsy checks for conditional UI rendering.",
    language: "HTML + CSS + JS",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Login Status</title>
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
      width: 380px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
    }
    h1 {
      font-size: 1.5rem;
      color: #333;
      margin-bottom: 1.5rem;
      text-align: center;
    }
    .message {
      padding: 1rem;
      border-radius: 10px;
      margin-bottom: 1rem;
      font-weight: 500;
      text-align: center;
    }
    .welcome {
      background: #e8f5e9;
      color: #2e7d32;
    }
    .guest {
      background: #fff3e0;
      color: #e65100;
    }
    button {
      width: 100%;
      padding: 12px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1rem;
      cursor: pointer;
      transition: background 0.2s;
    }
    button:hover {
      background: #5a6fd6;
    }
    .user-info {
      background: #f5f5f5;
      padding: 1rem;
      border-radius: 10px;
      margin-top: 1rem;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>👤 User Status</h1>
    <div id="statusMessage"></div>
    <button onclick="toggleLogin()">Toggle Login</button>
    <div id="userInfo"></div>
  </div>

  <script>
    let isLoggedIn = false;
    let user = {
      name: "John Doe",
      email: "john@example.com"
    };

    function renderStatus() {
      const statusEl = document.getElementById('statusMessage');
      const infoEl = document.getElementById('userInfo');
      
      // Using truthy/falsy check
      if (isLoggedIn) {
        statusEl.className = 'message welcome';
        statusEl.textContent = '✅ Welcome back!';
        
        infoEl.innerHTML = \`
          <strong>Name:</strong> \${user.name}<br>
          <strong>Email:</strong> \${user.email}
        \`;
        infoEl.style.display = 'block';
      } else {
        statusEl.className = 'message guest';
        statusEl.textContent = '👋 Please log in';
        infoEl.style.display = 'none';
      }
    }

    function toggleLogin() {
      isLoggedIn = !isLoggedIn;
      renderStatus();
    }

    // Initial render
    renderStatus();
  </script>
</body>
</html>`,
  },
];

const concepts = [
  {
    icon: "✅",
    title: "What are Truthy Values?",
    body: "Any value that evaluates to true in a boolean context is truthy. Examples: non-empty strings, numbers (except 0, -0, NaN), objects, arrays, and functions.",
  },
  {
    icon: "❌",
    title: "What are Falsy Values?",
    body: "There are exactly 7 falsy values: false, 0, -0, \"\", null, undefined, and NaN. In a boolean context, these evaluate to false.",
  },
  {
    icon: "🔄",
    title: "Double Negation (!!)",
    body: "Use !! to explicitly convert any value to a boolean: !!\"hello\" → true, !!0 → false. This is a quick way to see if a value is truthy or falsy.",
  },
  {
    icon: "⚠️",
    title: "Common Pitfalls",
    body: "Empty arrays [] and empty objects {} are truthy! Only check .length for arrays and Object.keys() for objects to see if they're empty.",
    isCode: false,
  },
];

export default function TruthyFalsyPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "HTML + CSS + JS" | "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-orange-600 to-red-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Control Flow
        </span>
        <h1 className="text-4xl font-bold mb-3">Truthy & Falsy Values</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Understand how JavaScript automatically converts values to true or false in conditional contexts.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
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

        <section className="space-y-8">
          <h2 className="text-xl font-bold text-gray-800">
            Examples — From Basic to Advanced
          </h2>

          {examples.map((ex, index) => (
            <div
              key={ex.title}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"
            >
              <div className="flex items-center gap-3 px-6 pt-6 pb-2">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-100 text-orange-700 text-xs font-bold flex items-center justify-center">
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

              <div className="px-6 pb-5">
                <button
                  onClick={() =>
                    handleTryItYourself(ex.code, ex.language)
                  }
                  className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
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

        <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Quick Reference
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-orange-50 text-orange-800 font-semibold">
                  <th className="px-4 py-3 rounded-tl-xl">Value</th>
                  <th className="px-4 py-3">Truthy/Falsy</th>
                  <th className="px-4 py-3 rounded-tr-xl">Boolean Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { value: "false", result: "Falsy", bool: "false" },
                  { value: "0, -0", result: "Falsy", bool: "false" },
                  { value: "\"\" (empty string)", result: "Falsy", bool: "false" },
                  { value: "null", result: "Falsy", bool: "false" },
                  { value: "undefined", result: "Falsy", bool: "false" },
                  { value: "NaN", result: "Falsy", bool: "false" },
                  { value: "\"hello\", 42, [], {}", result: "Truthy", bool: "true" },
                ].map((row) => (
                  <tr key={row.value} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs">{row.value}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${row.result === "Falsy" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                        {row.result}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{row.bool}</td>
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