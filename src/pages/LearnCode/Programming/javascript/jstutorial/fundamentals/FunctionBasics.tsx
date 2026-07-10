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
    title: "What is a Function?",
    description:
      "A function is a reusable block of code that performs a specific task. It helps organize code and avoid repetition.",
    language: "JavaScript",
    code: `// Function definition
function greet() {
  console.log("Hello, World!");
}

// Calling the function
greet(); // Output: Hello, World!
greet(); // Output: Hello, World! (can call multiple times)

// Why use functions?
// 1. Reusability: Write once, use many times
// 2. Organization: Break complex problems into smaller pieces
// 3. Maintainability: Easy to update and debug
`,
  },
  {
    title: "Function Declaration",
    description:
      "The most common way to define a function. It's hoisted, meaning you can call it before its definition.",
    language: "JavaScript",
    code: `// Function Declaration Syntax
function functionName(parameters) {
  // Code to execute
  return value; // optional
}

// Examples
function sayHello(name) {
  return "Hello, " + name;
}

// Can be called before definition (hoisting)
console.log(sayHello("Alice")); // Output: Hello, Alice
console.log(sayHello("Bob")); // Output: Hello, Bob

// Function with no parameters
function getCurrentYear() {
  return new Date().getFullYear();
}

console.log("Current year:", getCurrentYear());
`,
  },
  {
    title: "Function with Multiple Parameters",
    description:
      "Functions can accept multiple parameters to make them more flexible and reusable.",
    language: "JavaScript",
    code: `// Function with multiple parameters
function add(a, b) {
  return a + b;
}

console.log(add(5, 3)); // Output: 8
console.log(add(10, 20)); // Output: 30

// Three parameters
function introduce(name, age, city) {
  return \`\${name} is \${age} years old and lives in \${city}\`;
}

console.log(introduce("Alice", 25, "New York"));
// Output: Alice is 25 years old and lives in New York

// Function with no return value
function greet(name) {
  console.log("Hello, " + name);
  // No return statement
}

let result = greet("Bob");
console.log(result); // Output: undefined
`,
  },
  {
    title: "Return Values",
    description:
      "The return statement sends a value back from the function. Execution stops when return is encountered.",
    language: "JavaScript",
    code: `// Function with return value
function multiply(x, y) {
  return x * y;
}

let product = multiply(4, 5);
console.log(product); // Output: 20

// Return stops function execution
function checkAge(age) {
  if (age >= 18) {
    return "Adult";
  }
  return "Minor"; // Only runs if age < 18
}

console.log(checkAge(20)); // Output: Adult
console.log(checkAge(15)); // Output: Minor

// Returning multiple values (using array or object)
function getStats(numbers) {
  const sum = numbers.reduce((a, b) => a + b, 0);
  const avg = sum / numbers.length;
  return [sum, avg];
}

const [total, average] = getStats([1, 2, 3, 4, 5]);
console.log("Total:", total); // Output: 15
console.log("Average:", average); // Output: 3
`,
  },
  {
    title: "Function Invocation Patterns",
    description:
      "Functions can be called in different ways, each with different behavior.",
    language: "JavaScript",
    code: `// 1. Direct invocation
function greet(name) {
  return "Hello, " + name;
}
console.log(greet("Alice"));

// 2. Storing function reference
const myGreet = greet;
console.log(myGreet("Bob"));

// 3. Passing as callback
function processUser(name, callback) {
  return callback(name);
}
console.log(processUser("Charlie", greet));

// 4. IIFE (Immediately Invoked Function Expression)
(function() {
  console.log("This runs immediately!");
})();

// 5. Method invocation
const person = {
  name: "David",
  greet: function() {
    return "Hello, " + this.name;
  }
};
console.log(person.greet());
`,
  },
  {
    title: "Benefits of Using Functions",
    description:
      "Understanding why functions are essential in programming.",
    language: "JavaScript",
    code: `// ❌ WITHOUT FUNCTIONS: Repetitive code
console.log("Hello, Alice!");
console.log("Hello, Bob!");
console.log("Hello, Charlie!");
console.log("Hello, David!");

// ✅ WITH FUNCTIONS: Clean and reusable
function greet(name) {
  console.log("Hello, " + name + "!");
}

greet("Alice");
greet("Bob");
greet("Charlie");
greet("David");

// More complex example
// ❌ BAD: Repetitive calculations
let area1 = 5 * 5 * 3.14;
let area2 = 10 * 10 * 3.14;
let area3 = 7 * 7 * 3.14;

// ✅ GOOD: Use a function
function calculateCircleArea(radius) {
  return radius * radius * Math.PI;
}

let area1 = calculateCircleArea(5);
let area2 = calculateCircleArea(10);
let area3 = calculateCircleArea(7);

// Easy to update: Change formula in one place
`,
  },
  {
    title: "Common Function Patterns",
    description:
      "Common patterns and best practices when working with functions.",
    language: "JavaScript",
    code: `// 1. Pure Function (no side effects)
function add(a, b) {
  return a + b;
}

// 2. Function with default logic
function greet(name = "Guest") {
  return "Hello, " + name;
}

console.log(greet()); // Hello, Guest
console.log(greet("Alice")); // Hello, Alice

// 3. Early return pattern
function divide(a, b) {
  if (b === 0) {
    return "Error: Division by zero";
  }
  return a / b;
}

// 4. Guard clauses
function getDiscount(price, isMember) {
  if (!isMember) return 0;
  if (price <= 0) return 0;
  if (price > 1000) return 0.2;
  return 0.1;
}

// 5. Function composition
function toUpper(str) {
  return str.toUpperCase();
}

function exclaim(str) {
  return str + "!";
}

function shout(message) {
  return exclaim(toUpper(message));
}

console.log(shout("hello")); // HELLO!
`,
  },
  {
    title: "Real-World Example: User Registration",
    description:
      "Using functions to structure a user registration system.",
    language: "HTML + CSS + JS",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>User Registration</title>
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
    .container {
      background: white;
      border-radius: 20px;
      padding: 2.5rem 2rem;
      width: 400px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
    }
    h1 {
      font-size: 1.5rem;
      color: #333;
      margin-bottom: 1.5rem;
      text-align: center;
    }
    .input-group {
      margin-bottom: 1rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      color: #555;
      font-size: 0.9rem;
      font-weight: 500;
    }
    input {
      width: 100%;
      padding: 12px;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      font-size: 1rem;
      outline: none;
    }
    input:focus {
      border-color: #667eea;
    }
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
    button:hover {
      background: #5a6fd6;
    }
    .result {
      margin-top: 1.5rem;
      padding: 1rem;
      border-radius: 10px;
      font-size: 0.9rem;
      display: none;
    }
    .result.success {
      background: #e8f5e9;
      color: #2e7d32;
      display: block;
    }
    .result.error {
      background: #fce4ec;
      color: #c62828;
      display: block;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📝 User Registration</h1>
    <div class="input-group">
      <label>Username:</label>
      <input type="text" id="username" placeholder="Enter username" />
    </div>
    <div class="input-group">
      <label>Email:</label>
      <input type="email" id="email" placeholder="Enter email" />
    </div>
    <div class="input-group">
      <label>Password:</label>
      <input type="password" id="password" placeholder="Enter password" />
    </div>
    <button onclick="register()">Register</button>
    <div id="result" class="result"></div>
  </div>

  <script>
    // Validation functions
    function validateUsername(username) {
      if (!username) return "Username is required";
      if (username.length < 3) return "Username must be at least 3 characters";
      if (username.length > 20) return "Username must be less than 20 characters";
      return null;
    }

    function validateEmail(email) {
      if (!email) return "Email is required";
      const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      if (!regex.test(email)) return "Invalid email format";
      return null;
    }

    function validatePassword(password) {
      if (!password) return "Password is required";
      if (password.length < 6) return "Password must be at least 6 characters";
      return null;
    }

    function createUser(username, email, password) {
      return {
        id: Date.now(),
        username,
        email,
        createdAt: new Date().toISOString()
      };
    }

    function register() {
      const username = document.getElementById('username').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const resultEl = document.getElementById('result');

      // Validate using functions
      const usernameError = validateUsername(username);
      const emailError = validateEmail(email);
      const passwordError = validatePassword(password);

      if (usernameError || emailError || passwordError) {
        resultEl.className = 'result error';
        resultEl.textContent = usernameError || emailError || passwordError;
        return;
      }

      // Create user
      const user = createUser(username, email, password);
      
      resultEl.className = 'result success';
      resultEl.innerHTML = \`✅ Registration successful!<br>
        Welcome, \${user.username}!<br>
        User ID: \${user.id}\`;
    }
  </script>
</body>
</html>`,
  },
];

const concepts = [
  {
    icon: "📦",
    title: "What is a Function?",
    body: "A function is a reusable block of code that performs a specific task. It takes input (parameters), processes it, and returns an output (return value).",
  },
  {
    icon: "📝",
    title: "Function Declaration",
    body: "function name(params) { /* code */ } - The standard way to define functions. Hoisted by JavaScript, so you can call them before their definition.",
    isCode: true,
    code: "function greet(name) {\n  return 'Hello, ' + name;\n}",
  },
  {
    icon: "🔄",
    title: "Function Reusability",
    body: "Write once, use many times. Functions eliminate code duplication and make your programs easier to maintain and update.",
  },
  {
    icon: "↩️",
    title: "Return Values",
    body: "The return statement sends a value back to the caller. Function execution stops immediately when return is encountered.",
  },
];

export default function FunctionBasicsPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "HTML + CSS + JS" | "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Functions
        </span>
        <h1 className="text-4xl font-bold mb-3">Function Basics</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Learn how to create reusable blocks of code with functions.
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
                    {c.code}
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center">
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
                  className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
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
                <tr className="bg-purple-50 text-purple-800 font-semibold">
                  <th className="px-4 py-3 rounded-tl-xl">Concept</th>
                  <th className="px-4 py-3">Description</th>
                  <th className="px-4 py-3 rounded-tr-xl">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  {
                    concept: "Declaration",
                    description: "Define a function with function keyword",
                    example: "function name() {}",
                  },
                  {
                    concept: "Parameters",
                    description: "Input values the function accepts",
                    example: "function add(a, b) {}",
                  },
                  {
                    concept: "Return",
                    description: "Send value back to caller",
                    example: "return value;",
                  },
                  {
                    concept: "Call/Invoke",
                    description: "Execute the function",
                    example: "name();",
                  },
                  {
                    concept: "Hoisting",
                    description: "Functions can be called before definition",
                    example: "greet(); // Works!",
                  },
                ].map((row) => (
                  <tr key={row.concept} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-purple-700 font-semibold text-xs">
                      {row.concept}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{row.description}</td>
                    <td className="px-4 py-3 font-mono text-gray-500 text-xs">
                      {row.example}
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