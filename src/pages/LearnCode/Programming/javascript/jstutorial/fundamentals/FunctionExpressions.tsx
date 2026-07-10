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
    title: "Function Expression Basics",
    description:
      "Function expressions assign a function to a variable. Unlike declarations, they are NOT hoisted.",
    language: "JavaScript",
    code: `// Function Expression
const greet = function(name) {
  return "Hello, " + name;
};

console.log(greet("Alice")); // Output: Hello, Alice

// NOT hoisted - can't call before definition
// greet("Bob"); // Error: Cannot access before initialization

// Function Declaration (for comparison)
function sayHello(name) {
  return "Hello, " + name;
}

// This works because declarations are hoisted
console.log(sayHello("Charlie"));

// Key difference:
// Declaration: function name() {}
// Expression: const name = function() {}
`,
  },
  {
    title: "Named vs Anonymous Functions",
    description:
      "Function expressions can be anonymous or named. Named functions help with debugging and recursion.",
    language: "JavaScript",
    code: `// Anonymous Function Expression
const multiply = function(a, b) {
  return a * b;
};

console.log(multiply(5, 3)); // Output: 15

// Named Function Expression
const divide = function divide(a, b) {
  return a / b;
};

console.log(divide(10, 2)); // Output: 5

// The name helps in debugging
console.log(divide.name); // Output: "divide"

// Anonymous name would be empty
console.log(multiply.name); // Output: ""

// Recursive example with named function
const factorial = function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1); // Can call itself
};

console.log(factorial(5)); // Output: 120
`,
  },
  {
    title: "Functions as Arguments (Callbacks)",
    description:
      "Functions can be passed as arguments to other functions. This is the foundation of functional programming.",
    language: "JavaScript",
    code: `// Function that accepts another function
function processUser(name, callback) {
  const user = {
    name: name,
    processedAt: new Date().toISOString()
  };
  
  // Call the callback with the user
  callback(user);
}

// Define a callback function
function displayUser(user) {
  console.log(\`User: \${user.name}\`);
  console.log(\`Processed: \${user.processedAt}\`);
}

processUser("Alice", displayUser);

// Inline anonymous function
processUser("Bob", function(user) {
  console.log(\`Saved user: \${user.name}\`);
});

// Arrow function as callback (modern syntax)
processUser("Charlie", (user) => {
  console.log(\`Logged user: \${user.name}\`);
});

// Multiple callbacks
function handleUser(name, onSuccess, onError) {
  if (name) {
    onSuccess(name);
  } else {
    onError("Name is required");
  }
}

handleUser("Alice", 
  (name) => console.log(\`Welcome, \${name}!\`),
  (error) => console.log(\`Error: \${error}\`)
);
`,
  },
  {
    title: "IIFE (Immediately Invoked Function Expression)",
    description:
      "An IIFE is a function that runs immediately after it's defined. Used for creating private scope.",
    language: "JavaScript",
    code: `// Basic IIFE
(function() {
  console.log("This runs immediately!");
})();

// IIFE with parameters
(function(name) {
  console.log(\`Hello, \${name}!\`);
})("Alice");

// Arrow function IIFE
(() => {
  console.log("Arrow IIFE");
})();

// IIFE with return value
const result = (function() {
  return 42;
})();

console.log(result); // Output: 42

// Why use IIFE?
// Creates private scope - variables don't pollute global scope
var counter = (function() {
  let count = 0; // Private variable
  
  return {
    increment: function() {
      count++;
      return count;
    },
    decrement: function() {
      count--;
      return count;
    },
    getCount: function() {
      return count;
    }
  };
})();

console.log(counter.increment()); // Output: 1
console.log(counter.increment()); // Output: 2
console.log(counter.decrement()); // Output: 1
console.log(counter.getCount()); // Output: 1
`,
  },
  {
    title: "Functions Stored in Data Structures",
    description:
      "Functions can be stored in arrays, objects, and passed around like any other value.",
    language: "JavaScript",
    code: `// Functions in an array
const operations = [
  function(a, b) { return a + b; },
  function(a, b) { return a - b; },
  function(a, b) { return a * b; },
  function(a, b) { return a / b; }
];

console.log(operations[0](10, 5)); // Output: 15 (add)
console.log(operations[1](10, 5)); // Output: 5 (subtract)
console.log(operations[2](10, 5)); // Output: 50 (multiply)
console.log(operations[3](10, 5)); // Output: 2 (divide)

// Functions as object properties (methods)
const calculator = {
  add: function(a, b) {
    return a + b;
  },
  subtract: function(a, b) {
    return a - b;
  },
  multiply: function(a, b) {
    return a * b;
  }
};

console.log(calculator.add(5, 3)); // Output: 8
console.log(calculator.multiply(4, 2)); // Output: 8

// Passing functions around
function applyOperation(a, b, operation) {
  return operation(a, b);
}

console.log(applyOperation(10, 5, operations[0])); // Output: 15
console.log(applyOperation(10, 5, calculator.multiply)); // Output: 50
`,
  },
  {
    title: "Real-World Example: Event Handlers",
    description:
      "Using function expressions for event handlers and interactive components.",
    language: "HTML + CSS + JS",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Event Handlers</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', sans-serif;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #667eea, #764ba2);
      padding: 2rem;
    }
    .container {
      background: white;
      border-radius: 20px;
      padding: 2rem;
      width: 450px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    h1 {
      font-size: 1.5rem;
      color: #333;
      margin-bottom: 1rem;
      text-align: center;
    }
    .counter {
      background: #f5f5f5;
      padding: 2rem;
      border-radius: 15px;
      text-align: center;
      margin-bottom: 1rem;
    }
    .count {
      font-size: 3rem;
      font-weight: bold;
      color: #667eea;
      margin-bottom: 1rem;
    }
    .buttons {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    button {
      flex: 1;
      padding: 1rem;
      border: none;
      border-radius: 10px;
      font-size: 1.2rem;
      cursor: pointer;
      transition: all 0.2s;
      font-weight: bold;
    }
    button:hover {
      transform: scale(1.05);
    }
    .decrement {
      background: #f44336;
      color: white;
    }
    .increment {
      background: #4CAF50;
      color: white;
    }
    .reset {
      background: #ff9800;
      color: white;
    }
    .log {
      background: #2d2d2d;
      color: #00ff00;
      padding: 1rem;
      border-radius: 10px;
      font-family: monospace;
      font-size: 0.85rem;
      max-height: 150px;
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
  <div class="container">
    <h1>🔢 Interactive Counter</h1>
    <div class="counter">
      <div id="count" class="count">0</div>
      <div class="buttons">
        <button class="decrement" id="decrementBtn">-</button>
        <button class="reset" id="resetBtn">Reset</button>
        <button class="increment" id="incrementBtn">+</button>
      </div>
    </div>
    <div class="log">
      <div class="log-title">Event Log:</div>
      <div id="logContent"></div>
    </div>
  </div>

  <script>
    let count = 0;
    const countEl = document.getElementById('count');
    const logContent = document.getElementById('logContent');

    // Function to add log
    function addLog(message) {
      const div = document.createElement('div');
      div.textContent = \`> \${message}\`;
      logContent.appendChild(div);
      logContent.scrollTop = logContent.scrollHeight;
    }

    // Event handler functions (function expressions)
    const handleDecrement = function() {
      count--;
      countEl.textContent = count;
      addLog(\`Decremented to \${count}\`);
    };

    const handleIncrement = function() {
      count++;
      countEl.textContent = count;
      addLog(\`Incremented to \${count}\`);
    };

    const handleReset = function() {
      count = 0;
      countEl.textContent = count;
      addLog('Reset to 0');
    };

    // Attach event listeners
    document.getElementById('decrementBtn')
      .addEventListener('click', handleDecrement);

    document.getElementById('incrementBtn')
      .addEventListener('click', handleIncrement);

    document.getElementById('resetBtn')
      .addEventListener('click', handleReset);

    addLog('Counter initialized!');
  </script>
</body>
</html>`,
  },
];

const concepts = [
  {
    icon: "📝",
    title: "Function Expression",
    body: "Assign a function to a variable: const func = function() {}. Unlike declarations, NOT hoisted.",
  },
  {
    icon: "🏷️",
    title: "Named vs Anonymous",
    body: "Anonymous: const func = function() {}. Named: const func = function name() {}. Named functions help with debugging.",
    isCode: true,
    code: "const func = function name() {\n  // body\n};",
  },
  {
    icon: "🔄",
    title: "Callbacks",
    body: "Pass functions as arguments to other functions. Foundation of functional programming and event handling.",
  },
  {
    icon: "⚡",
    title: "IIFE Pattern",
    body: "Immediately Invoked Function Expression runs right away. Creates private scope. (function() {})()",
  },
];

export default function FunctionExpressionsPage() {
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
        <h1 className="text-4xl font-bold mb-3">Function Expressions</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Store functions in variables and pass them as arguments.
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
      </div>
    </div>
  );
}