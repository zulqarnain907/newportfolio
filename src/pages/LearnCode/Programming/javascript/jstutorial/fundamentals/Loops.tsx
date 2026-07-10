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
    title: "For Loop - Basic",
    description:
      "The for loop is used when you know how many times you want to iterate.",
    language: "JavaScript",
    code: `// Basic for loop syntax
for (let i = 0; i < 5; i++) {
  console.log("Iteration:", i);
}

// Output:
// Iteration: 0
// Iteration: 1
// Iteration: 2
// Iteration: 3
// Iteration: 4

// Parts of for loop:
// 1. Initialization: let i = 0
// 2. Condition: i < 5
// 3. Increment: i++
// 4. Body: code to execute
`,
  },
  {
    title: "For Loop - Counting Down",
    description:
      "For loops can count backwards by modifying the initialization, condition, and increment.",
    language: "JavaScript",
    code: `// Countdown from 5 to 1
for (let i = 5; i > 0; i--) {
  console.log("Count:", i);
}

console.log("Blastoff! 🚀");

// Output:
// Count: 5
// Count: 4
// Count: 3
// Count: 2
// Count: 1
// Blastoff! 🚀

// Counting by 2s
for (let i = 0; i <= 10; i += 2) {
  console.log("Even number:", i);
}
`,
  },
  {
    title: "While Loop",
    description:
      "The while loop runs as long as a condition is true. Use it when you don't know how many iterations you need.",
    language: "JavaScript",
    code: `// While loop - repeats while condition is true
let count = 0;

while (count < 5) {
  console.log("Count is:", count);
  count++; // Don't forget to increment!
}

// Output:
// Count is: 0
// Count is: 1
// Count is: 2
// Count is: 3
// Count is: 4

// ⚠️ WARNING: Infinite loop if you forget to increment!
// let x = 0;
// while (x < 5) {
//   console.log(x);
//   // Missing x++ - this will loop forever!
// }
`,
  },
  {
    title: "Do-While Loop",
    description:
      "Similar to while loop, but ensures the body runs at least once before checking the condition.",
    language: "JavaScript",
    code: `// Do-while loop - runs at least once
let i = 0;

do {
  console.log("Iteration:", i);
  i++;
} while (i < 5);

// Output:
// Iteration: 0
// Iteration: 1
// Iteration: 2
// Iteration: 3
// Iteration: 4

// Example: Menu that shows at least once
let choice;
do {
  choice = prompt("Enter 'quit' to exit:");
  console.log("You entered:", choice);
} while (choice !== "quit");
`,
  },
  {
    title: "Looping Through Arrays",
    description:
      "Loops are commonly used to iterate through array elements.",
    language: "JavaScript",
    code: `const fruits = ["Apple", "Banana", "Orange", "Mango"];

// Using for loop
console.log("Using for loop:");
for (let i = 0; i < fruits.length; i++) {
  console.log(\`\${i + 1}. \${fruits[i]}\`);
}

// Using while loop
console.log("\\nUsing while loop:");
let j = 0;
while (j < fruits.length) {
  console.log(\`\${j + 1}. \${fruits[j]}\`);
  j++;
}

// Using for...of (modern way)
console.log("\\nUsing for...of:");
let index = 1;
for (const fruit of fruits) {
  console.log(\`\${index}. \${fruit}\`);
  index++;
}

// Output for all:
// 1. Apple
// 2. Banana
// 3. Orange
// 4. Mango
`,
  },
  {
    title: "Nested Loops",
    description:
      "You can put loops inside other loops. Useful for working with 2D arrays or generating patterns.",
    language: "JavaScript",
    code: `// Nested loops example
console.log("Pattern printing:");
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "* ";
  }
  console.log(row);
}

// Output:
// *
// * *
// * * *
// * * * *
// * * * * *

// Multiplication table
console.log("\\nMultiplication Table (1-5):");
for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= 5; j++) {
    process.stdout.write(\`\${i * j}\\t\`);
  }
  console.log();
}
`,
  },
  {
    title: "Loop Control: Break Example",
    description:
      "Use break to exit a loop early when a condition is met.",
    language: "JavaScript",
    code: `// Finding a number in an array
const numbers = [1, 3, 5, 7, 9, 11, 13];
const target = 7;
let found = false;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === target) {
    console.log(\`Found \${target} at index \${i}\`);
    found = true;
    break; // Exit loop immediately
  }
}

if (!found) {
  console.log(\`\${target} not found\`);
}

// Search with early exit
const users = ["Alice", "Bob", "Charlie", "David"];
const searchUser = "Charlie";

for (const user of users) {
  if (user === searchUser) {
    console.log(\`Found user: \${user}\`);
    break;
  }
}
`,
  },
  {
    title: "Loop Control: Continue Example",
    description:
      "Use continue to skip the current iteration and move to the next one.",
    language: "JavaScript",
    code: `// Skip even numbers
console.log("Odd numbers only:");
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    continue; // Skip even numbers
  }
  console.log(i);
}

// Filter invalid data
const ages = [12, 18, 25, 15, 30, 10];
console.log("\\nAdult ages (18+):");
for (const age of ages) {
  if (age < 18) {
    continue; // Skip minors
  }
  console.log(\`\${age} years old\`);
}

// Skip processing for certain conditions
const products = [
  { name: "Laptop", price: 1000, inStock: true },
  { name: "Mouse", price: 25, inStock: false },
  { name: "Keyboard", price: 50, inStock: true }
];

console.log("\\nAvailable products:");
for (const product of products) {
  if (!product.inStock) {
    continue; // Skip out of stock items
  }
  console.log(\`\${product.name}: $\${product.price}\`);
}
`,
  },
  {
    title: "Real-World Example: Calculator",
    description:
      "Using loops in a practical calculator application.",
    language: "HTML + CSS + JS",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Sum Calculator</title>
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
    input, select {
      width: 100%;
      padding: 12px;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      font-size: 1rem;
      outline: none;
    }
    input:focus, select:focus {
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
      background: #f5f5f5;
      border-radius: 10px;
      font-family: monospace;
      font-size: 0.9rem;
      white-space: pre-wrap;
      display: none;
    }
    .result.show {
      display: block;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>🔢 Multiplication Table Generator</h1>
    <div class="input-group">
      <label>Enter a number:</label>
      <input type="number" id="numInput" placeholder="e.g., 7" min="1" max="20" />
    </div>
    <div class="input-group">
      <label>Table up to:</label>
      <input type="number" id="limitInput" placeholder="e.g., 10" min="1" max="50" value="10" />
    </div>
    <button onclick="generateTable()">Generate Table</button>
    <div id="result" class="result"></div>
  </div>

  <script>
    function generateTable() {
      const num = parseInt(document.getElementById('numInput').value);
      const limit = parseInt(document.getElementById('limitInput').value);
      const resultEl = document.getElementById('result');
      
      if (isNaN(num) || isNaN(limit)) {
        resultEl.textContent = "Please enter valid numbers!";
        resultEl.classList.add('show');
        return;
      }
      
      let output = \`Multiplication Table of \${num}\\n\`;
      output += "=".repeat(30) + "\\n\\n";
      
      // Using for loop
      for (let i = 1; i <= limit; i++) {
        output += \`\${num} × \${i} = \${num * i}\\n\`;
      }
      
      resultEl.textContent = output;
      resultEl.classList.add('show');
    }
  </script>
</body>
</html>`,
  },
];

const concepts = [
  {
    icon: "🔄",
    title: "What are Loops?",
    body: "Loops repeat a block of code multiple times. They save you from writing the same code over and over and make it easy to work with collections of data.",
  },
  {
    icon: "📊",
    title: "For Loop",
    body: "Best when you know how many times to iterate. Use it for counting and iterating through arrays with an index.",
    isCode: true,
    code: "for (let i = 0; i < 5; i++) {\n  // code\n}",
  },
  {
    icon: "🔁",
    title: "While Loop",
    body: "Best when you don't know how many iterations you need. The loop continues while a condition remains true.",
  },
  {
    icon: "✅",
    title: "Do-While Loop",
    body: "Like while, but guaranteed to run at least once. The condition is checked after the loop body executes.",
  },
  {
    icon: "🎯",
    title: "Loop Control Keywords",
    body: "break: exits the loop immediately. continue: skips current iteration and moves to next. Use them to control loop flow.",
  },
  {
    icon: "⚠️",
    title: "Common Mistake: Infinite Loops",
    body: "Always ensure your loop has a way to exit. In while/do-while, update the condition variable inside the loop to avoid infinite loops.",
  },
];

export default function LoopsPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "HTML + CSS + JS" | "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-600 to-cyan-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Control Flow
        </span>
        <h1 className="text-4xl font-bold mb-3">Loops in JavaScript</h1>
        <p className="text-blue-200 text-base max-w-xl mx-auto leading-relaxed">
          Repeat actions efficiently using for, while, and do-while loops.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">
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
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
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
                <tr className="bg-blue-50 text-blue-800 font-semibold">
                  <th className="px-4 py-3 rounded-tl-xl">Loop Type</th>
                  <th className="px-4 py-3">Use Case</th>
                  <th className="px-4 py-3 rounded-tr-xl">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  {
                    loop: "for",
                    useCase: "Known number of iterations",
                    example: "for (let i = 0; i < 5; i++)",
                  },
                  {
                    loop: "while",
                    useCase: "Unknown iterations, check first",
                    example: "while (condition) {}",
                  },
                  {
                    loop: "do-while",
                    useCase: "Run at least once",
                    example: "do {} while (condition);",
                  },
                  {
                    loop: "for...of",
                    useCase: "Iterate arrays/strings",
                    example: "for (const item of array)",
                  },
                  {
                    loop: "for...in",
                    useCase: "Iterate object keys",
                    example: "for (const key in object)",
                  },
                ].map((row) => (
                  <tr key={row.loop} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-blue-700 font-semibold text-xs">
                      {row.loop}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{row.useCase}</td>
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