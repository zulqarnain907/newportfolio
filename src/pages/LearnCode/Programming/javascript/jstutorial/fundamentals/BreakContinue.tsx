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
    title: "Break Statement - Exit Loop Early",
    description:
      "The break statement immediately terminates the loop and exits to the code after it.",
    language: "JavaScript",
    code: `// Using break to exit a loop early
console.log("Searching for target number...");
const numbers = [1, 3, 5, 7, 9, 11, 13, 15];
const target = 9;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === target) {
    console.log(\`Found \${target} at index \${i}\`);
    break; // Exit the loop immediately
  }
  console.log(\`Checking index \${i}: \${numbers[i]}\`);
}

console.log("Search completed!");

// Output:
// Checking index 0: 1
// Checking index 1: 3
// Checking index 2: 5
// Checking index 3: 7
// Found 9 at index 4
// Search completed!
`,
  },
  {
    title: "Break in Nested Loops",
    description:
      "Break only exits the innermost loop. To exit multiple loops, use a function or a labeled break.",
    language: "JavaScript",
    code: `// Break only exits the innermost loop
console.log("Nested loop with break:");
for (let i = 1; i <= 3; i++) {
  console.log(\`Outer loop: \${i}\`);
  
  for (let j = 1; j <= 5; j++) {
    if (j === 3) {
      console.log("  Breaking inner loop");
      break; // Only exits inner loop
    }
    console.log(\`  Inner loop: \${j}\`);
  }
}

// Using a function to break out of nested loops
function findInMatrix(matrix, target) {
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] === target) {
        return { row: i, col: j, value: target };
      }
    }
  }
  return null;
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

const result = findInMatrix(matrix, 5);
console.log("Found:", result);
// Output: { row: 1, col: 1, value: 5 }
`,
  },
  {
    title: "Continue Statement - Skip Iteration",
    description:
      "The continue statement skips the current iteration and moves to the next one.",
    language: "JavaScript",
    code: `// Using continue to skip certain iterations
console.log("Odd numbers only (skipping evens):");
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    continue; // Skip even numbers
  }
  console.log(i);
}

// Output:
// 1
// 3
// 5
// 7
// 9

// Filter array with continue
const scores = [45, 89, 72, 60, 95, 33, 78];
console.log("\\nPassing scores (60+):");
for (let score of scores) {
  if (score < 60) {
    continue; // Skip failing scores
  }
  console.log(\`Score: \${score} - Passed ✅\`);
}
`,
  },
  {
    title: "Break vs Continue Comparison",
    description:
      "Understanding the key difference between break and continue statements.",
    language: "JavaScript",
    code: `// BREAK: Exits the loop completely
console.log("Using BREAK - stops at 3:");
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    break;
  }
  console.log(i);
}
// Output: 1, 2

console.log("\\nUsing CONTINUE - skips 3:");
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }
  console.log(i);
}
// Output: 1, 2, 4, 5

// Practical example: Processing payments
const payments = [
  { id: 1, amount: 100, status: 'success' },
  { id: 2, amount: 200, status: 'failed' },
  { id: 3, amount: 300, status: 'success' },
  { id: 4, amount: 400, status: 'pending' }
];

console.log("\\nProcessing payments:");
for (const payment of payments) {
  if (payment.status === 'failed') {
    console.log(\`Payment \${payment.id}: Failed - skipping\`);
    continue; // Skip to next payment
  }
  
  if (payment.status === 'pending') {
    console.log(\`Payment \${payment.id}: Pending - stopping\`);
    break; // Stop processing
  }
  
  console.log(\`Payment \${payment.id}: Processing $\${payment.amount}\`);
}
`,
  },
  {
    title: "Break in Switch Statements",
    description:
      "Break is crucial in switch statements to prevent fall-through to the next case.",
    language: "JavaScript",
    code: `// Break prevents fall-through in switch
function getDayType(day) {
  switch (day) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
      return "Weekday";
      // break; // Not needed here because we use return
    
    case 6:
    case 7:
      return "Weekend";
    
    default:
      return "Invalid day";
  }
}

console.log("Monday is a", getDayType(1)); // Weekday
console.log("Saturday is a", getDayType(6)); // Weekend

// Without break, execution falls through
function badExample(day) {
  let result = "";
  switch (day) {
    case 1:
      result = "One";
      // Missing break!
    case 2:
      result = "Two";
      break;
  }
  return result;
}

console.log("\\nbadExample(1):", badExample(1));
// Output: "Two" (fell through from case 1 to case 2)
`,
  },
  {
    title: "Real-World Example: Menu Navigation",
    description:
      "Using break and continue for interactive menu systems.",
    language: "HTML + CSS + JS",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Menu System</title>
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
    .menu-container {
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
    .menu-item {
      padding: 1rem;
      margin-bottom: 0.5rem;
      background: #f5f5f5;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.2s;
      border: 2px solid transparent;
    }
    .menu-item:hover {
      background: #e8e8e8;
      border-color: #667eea;
    }
    .menu-item.active {
      background: #667eea;
      color: white;
    }
    .log {
      margin-top: 1.5rem;
      padding: 1rem;
      background: #2d2d2d;
      color: #00ff00;
      border-radius: 10px;
      font-family: monospace;
      font-size: 0.85rem;
      max-height: 200px;
      overflow-y: auto;
    }
    .log-title {
      color: #ffff00;
      margin-bottom: 0.5rem;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="menu-container">
    <h1>📋 Menu Navigation System</h1>
    <div id="menu"></div>
    <div class="log">
      <div class="log-title">Processing Log:</div>
      <div id="logContent"></div>
    </div>
  </div>

  <script>
    const menuItems = [
      { id: 1, name: "Home", icon: "🏠", action: "navigate" },
      { id: 2, name: "Profile", icon: "👤", action: "navigate" },
      { id: 3, name: "Settings", icon: "⚙️", action: "navigate" },
      { id: 4, name: "Admin Panel", icon: "🔒", requiresAuth: true, action: "navigate" },
      { id: 5, name: "Debug Mode", icon: "🐛", isDebug: true, action: "navigate" }
    ];

    let isAuthenticated = false;
    let isDebugMode = false;
    const logContent = document.getElementById('logContent');

    function addLog(message) {
      const div = document.createElement('div');
      div.textContent = \`> \${message}\`;
      logContent.appendChild(div);
      logContent.scrollTop = logContent.scrollHeight;
    }

    function processMenu() {
      addLog("Processing menu items...");
      
      for (const item of menuItems) {
        addLog(\`Checking: \${item.name}\`);
        
        // Skip if requires auth and not authenticated
        if (item.requiresAuth && !isAuthenticated) {
          addLog(\`  ⚠️ Skipping \${item.name} (requires auth)\`);
          continue;
        }
        
        // Skip debug items if debug mode is off
        if (item.isDebug && !isDebugMode) {
          addLog(\`  ⚠️ Skipping \${item.name} (debug mode off)\`);
          continue;
        }
        
        addLog(\`  ✅ Processing \${item.name}\`);
        
        // Stop at first error
        if (item.name === "Settings" && !isAuthenticated) {
          addLog(\`  ❌ Error: Cannot access settings\`);
          break;
        }
        
        addLog(\`  ✓ Completed: \${item.name}\`);
      }
      
      addLog("Menu processing complete!");
    }

    function renderMenu() {
      const menuEl = document.getElementById('menu');
      menuEl.innerHTML = '';
      
      menuItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.textContent = \`\${item.icon} \${item.name}\`;
        div.onclick = () => {
          addLog(\`Clicked: \${item.name}\`);
        };
        menuEl.appendChild(div);
      });
    }

    // Initial render
    renderMenu();
    
    // Demo with controls
    setTimeout(() => {
      addLog("\\n=== Demo 1: Not authenticated ===");
      processMenu();
    }, 500);
    
    setTimeout(() => {
      addLog("\\n=== Demo 2: Authenticated ===");
      isAuthenticated = true;
      processMenu();
    }, 1500);
    
    setTimeout(() => {
      addLog("\\n=== Demo 3: Debug mode on ===");
      isDebugMode = true;
      processMenu();
    }, 2500);
  </script>
</body>
</html>`,
  },
];

const concepts = [
  {
    icon: "🛑",
    title: "Break Statement",
    body: "The break statement immediately exits a loop. No further iterations occur. Use it when you've found what you're looking for or when an error occurs.",
  },
  {
    icon: "⏭️",
    title: "Continue Statement",
    body: "The continue statement skips the current iteration and moves to the next one. The loop doesn't exit, it just skips one round.",
  },
  {
    icon: "📋",
    body: "BREAK: Exits loop completely. CONTINUE: Skips current iteration only.",
    title: "Syntax Comparison",
    isCode: true,
    code: "break;     // Exit loop\ncontinue;  // Skip to next iteration",
  },
  {
    icon: "⚠️",
    title: "Common Mistake",
    body: "Forgetting break in switch cases causes fall-through. Using break when you meant continue (or vice versa) leads to logic errors.",
  },
  {
    icon: "🎯",
    title: "When to Use",
    body: "BREAK: When you've found a match, hit an error, or met a stopping condition. CONTINUE: When you want to filter items and skip those that don't match criteria.",
  },
];

export default function BreakContinuePage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "HTML + CSS + JS" | "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-red-600 to-pink-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Control Flow
        </span>
        <h1 className="text-4xl font-bold mb-3">Break & Continue</h1>
        <p className="text-red-200 text-base max-w-xl mx-auto leading-relaxed">
          Control loop execution by exiting early or skipping iterations.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-red-100 text-red-700 text-xs font-bold flex items-center justify-center">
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
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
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
                <tr className="bg-red-50 text-red-800 font-semibold">
                  <th className="px-4 py-3 rounded-tl-xl">Statement</th>
                  <th className="px-4 py-3">Purpose</th>
                  <th className="px-4 py-3 rounded-tr-xl">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  {
                    statement: "break",
                    purpose: "Exits the loop immediately",
                    example: "if (found) break;",
                  },
                  {
                    statement: "continue",
                    purpose: "Skips current iteration",
                    example: "if (invalid) continue;",
                  },
                ].map((row) => (
                  <tr key={row.statement} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-red-700 font-semibold text-xs">
                      {row.statement}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{row.purpose}</td>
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