import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: "JavaScript";
}

const examples: CodeExample[] = [
  {
    title: "Browser Developer Tools",
    description:
      "Learn how to use browser DevTools to debug JavaScript code effectively.",
    language: "JavaScript",
    code: `// DEBUGGING IN BROWSER - Use DevTools to find and fix bugs

// Opening DevTools:
// - Chrome/Edge: F12 or Ctrl+Shift+I (Cmd+Opt+I on Mac)
// - Firefox: F12 or Ctrl+Shift+I (Cmd+Opt+I on Mac)
// - Safari: Cmd+Opt+I

// DevTools Tabs:
// 1. Elements - Inspect HTML/CSS
// 2. Console - View logs and errors
// 3. Sources - Debug code (breakpoints)
// 4. Network - Monitor HTTP requests
// 5. Application - Storage, cache, etc.
// 6. Performance - Speed analysis

// Example: Finding bugs with console
console.log("Debug message");      // Basic log
console.info("Info message");      // Info (blue)
console.warn("Warning message");   // Warning (yellow)
console.error("Error message");    // Error (red)

// Console methods:
console.log("String", variable);
console.log({ object });           // Inspect object
console.log([1, 2, 3]);            // Inspect array
console.table([{a:1}, {a:2}]);     // Table view
console.time("timer");
console.timeLog("timer");
console.timeEnd("timer");

// Example: Using console.assert
function testAssertion(x) {
  console.assert(x > 0, "x must be positive");
  console.assert(typeof x === "number", "x must be a number");
}

testAssertion(-5);  // Console shows assertion error
testAssertion("5"); // Console shows assertion error
testAssertion(5);   // No error

// Example: Conditional logging
const DEBUG = true;
function debugLog(message, data) {
  if (DEBUG) {
    console.log("[DEBUG]", message, data);
  }
}

debugLog("User clicked", { userId: 123 });

// Example: Inspecting objects
const user = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  preferences: {
    theme: "dark",
    notifications: true
  }
};

console.dir(user);  // Shows object structure
console.log(user);  // Expands object

// Example: Formatting output
const name = "Alice";
const age = 25;
console.log("Name: %s, Age: %d", name, age);

// Template strings
console.log(\`Name: \${name}, Age: \${age}\`);

// Grouping logs
console.group("User Info");
console.log("Name:", name);
console.log("Age:", age);
console.log("Email:", user.email);
console.groupEnd();

// Collapsed by default
console.groupCollapsed("Detailed logs");
console.log("Detail 1");
console.log("Detail 2");
console.groupEnd();`,
  },
  {
    title: "Breakpoints and Debugger",
    description:
      "Using breakpoints to pause code execution and inspect variables.",
    language: "JavaScript",
    code: `// BREAKPOINTS - Pause code execution to debug

// Method 1: Using debugger statement
function calculateTotal(items) {
  let total = 0;
  
  for (let i = 0; i < items.length; i++) {
    debugger;  // Execution pauses here
    
    const item = items[i];
    const subtotal = item.price * item.quantity;
    total += subtotal;
    
    console.log(\`Item \${i}: \${subtotal}\`);
  }
  
  return total;
}

const items = [
  { name: "Laptop", price: 1000, quantity: 1 },
  { name: "Mouse", price: 25, quantity: 2 },
  { name: "Keyboard", price: 50, quantity: 1 }
];

calculateTotal(items);

// Method 2: Setting breakpoints in DevTools
// 1. Open Sources tab
// 2. Find your JS file
// 3. Click line number to set breakpoint
// 4. Run code - it pauses at breakpoint

// Method 3: Conditional breakpoints
// Right-click line number → Add conditional breakpoint
// Only pauses when condition is true

// Example: Debug user data processing
function processUsers(users) {
  const validUsers = [];
  
  for (const user of users) {
    // Conditional breakpoint: user.age < 18
    debugger;
    
    if (user.age >= 18) {
      user.isAdult = true;
      validUsers.push(user);
    }
  }
  
  return validUsers;
}

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 16 },
  { name: "Charlie", age: 30 }
];

processUsers(users);

// When paused at breakpoint, you can:
// - Inspect variables (Scope panel)
// - Execute code in Console
// - Step through code (F10, F11)
// - Resume (F8)

// Stepping controls:
// F8 - Resume/Continue
// F10 - Step over (execute current line)
// F11 - Step into (enter function call)
// Shift+F11 - Step out (exit current function)

// Example: Debugging async code
async function fetchAndProcess() {
  console.log("Starting fetch...");
  debugger;
  
  const response = await fetch("/api/data");
  const data = await response.json();
  
  console.log("Data received:", data);
  debugger;
  
  return data;
}

fetchAndProcess();

// Method 4: Logpoints (Chrome)
// Add console.log without modifying code
// Right-click line → Add logpoint
// Enter: console.log('Value:', value)

// Example: Debugging event handlers
button.addEventListener("click", (e) => {
  debugger;
  
  const target = e.target;
  const value = target.value;
  
  console.log("Clicked:", target.textContent);
  console.log("Value:", value);
});

// Example: Call stack
function outer() {
  middle();
}

function middle() {
  inner();
}

function inner() {
  console.log("Before error");
  
  try {
    throw new Error("Something went wrong");
  } catch (error) {
    debugger;  // Check call stack
    console.error(error);
  }
}

outer();

// When at breakpoint, Call Stack panel shows:
// - Current function (inner)
// - Middle
// - Outer
// - Global code`,
  },
  {
    title: "Common Debugging Techniques",
    description:
      "Practical techniques for finding and fixing bugs efficiently.",
    language: "JavaScript",
    code: `// DEBUGGING TECHNIQUES

// Technique 1: Rubber Duck Debugging
// Explain your code line by line to someone else
// Often reveals the bug yourself

// Example: Step through code mentally
function calculateDiscount(price, discount) {
  // 1. price = 100, discount = 20
  // 2. Calculate: 100 * 20 / 100 = 20
  // 3. Return: 100 - 20 = 80
  return price - (price * discount / 100);
}

// Technique 2: Binary Search Debugging
// Narrow down where the bug is

function processData(data) {
  // If bug appears, check middle
  const mid = Math.floor(data.length / 2);
  const firstHalf = data.slice(0, mid);
  const secondHalf = data.slice(mid);
  
  console.log("First half:", firstHalf);
  console.log("Second half:", secondHalf);
  
  // If bug in first half, search there
  // If bug in second half, search there
}

// Technique 3: Console Logging (old but effective)
function findBug(items) {
  console.log("Input:", items);
  
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    console.log(\`Processing item \${i}\`, item);
    
    const processed = processItem(item);
    console.log(\`Processed: \${processed}\`);
    
    if (processed < 0) {
      console.error(\`Bug found at index \${i}\`);
      break;
    }
  }
}

// Technique 4: Comment Out Code
// Isolate the problematic code

// function setup() {
//   initDatabase();
//   loadUsers();
//   setupEventListeners();
  
//   if (ENABLE_ANALYTICS) {
//     initAnalytics();  // Bug here
//   }
  
//   startApp();
// }

// Technique 5: Check Variable Values
function buggyFunction(x, y) {
  console.log("x:", x, "type:", typeof x);
  console.log("y:", y, "type:", typeof y);
  
  const result = x + y;
  console.log("result:", result);
  
  return result;
}

// Technique 6: Check Array/Object State
function processArray(arr) {
  console.log("Array before:", arr);
  console.log("Array length:", arr.length);
  
  const first = arr[0];
  console.log("First element:", first);
  
  arr.push(first);
  console.log("Array after push:", arr);
}

// Technique 7: Trace Function Calls
function trace(func) {
  return function(...args) {
    console.log(\`Calling \${func.name} with:\`, args);
    const result = func.apply(this, args);
    console.log(\`\${func.name} returned:\`, result);
    return result;
  };
}

function add(a, b) {
  return a + b;
}

const tracedAdd = trace(add);
tracedAdd(5, 3);
// Logs: Calling add with: [5, 3]
// Logs: add returned: 8

// Technique 8: Check Event Flow
let clickCount = 0;

button.addEventListener("click", (e) => {
  clickCount++;
  console.log(\`Click #\${clickCount}\`, {
    target: e.target,
    currentTarget: e.currentTarget,
    time: new Date().toISOString()
  });
});

// Technique 9: Monitor Network Requests
// Use Network tab in DevTools
// Check:
// - Request URL
// - Request method (GET, POST)
// - Request headers
// - Response status
// - Response body

// Technique 10: Check Memory
// Use Memory tab to find memory leaks

const memoryLeak = [];
setInterval(() => {
  memoryLeak.push(new Array(1000000).fill("leak"));
}, 1000);

// Technique 11: Performance Profiling
// Use Performance tab
const start = performance.now();

// Your code
for (let i = 0; i < 1000000; i++) {
  Math.random();
}

const end = performance.now();
console.log(\`Took \${end - start}ms\`);

// Technique 12: Check Scope
function checkScope() {
  const local = "local";
  
  if (true) {
    const blockScoped = "block";
    console.log("Block scoped:", blockScoped);
  }
  
  console.log("Local:", local);
  // console.log(blockScoped); // ReferenceError!
}

// Technique 13: Validate Assumptions
function divide(a, b) {
  // Validate inputs
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Arguments must be numbers");
  }
  
  if (!isFinite(a) || !isFinite(b)) {
    throw new Error("Arguments must be finite");
  }
  
  if (b === 0) {
    throw new Error("Division by zero");
  }
  
  return a / b;
}

// Technique 14: Use Type Checking
function checkType(value, expectedType) {
  const actualType = typeof value;
  
  if (actualType !== expectedType) {
    console.error(\`Type mismatch: expected \${expectedType}, got \${actualType}\`);
    console.log("Value:", value);
  }
}

checkType("5", "number"); // Error!

// Technique 15: Monitor Errors
window.addEventListener("error", (event) => {
  console.error("Error caught:", {
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
    error: event.error
  });
});

window.addEventListener("unhandledrejection", (event) => {
  console.error("Unhandled rejection:", event.reason);
});

// Technique 16: Check this Context
class BuggyClass {
  constructor(name) {
    this.name = name;
  }
  
  greet() {
    console.log("this:", this);
    console.log("this.name:", this.name);
    return this.name;
  }
  
  // Common bug: losing this context
  broken() {
    setTimeout(function() {
      console.log("this.name:", this.name); // undefined!
    }, 100);
  }
  
  // Fix 1: Arrow function
  fixed1() {
    setTimeout(() => {
      console.log("this.name:", this.name); // Works!
    }, 100);
  }
  
  // Fix 2: Bind
  fixed2() {
    setTimeout(function() {
      console.log("this.name:", this.name); // Works!
    }.bind(this), 100);
  }
  
  // Fix 3: Save reference
  fixed3() {
    const self = this;
    setTimeout(function() {
      console.log("self.name:", self.name); // Works!
    }, 100);
  }
}

const obj = new BuggyClass("Alice");
obj.greet();
obj.broken();
obj.fixed1();
obj.fixed2();
obj.fixed3();`,
  },
];

interface Concept {
  icon: string;
  title: string;
  body: string;
  isCode?: boolean;
  code?: string;
}

const concepts: Concept[] = [
  {
    icon: "🔍",
    title: "DevTools",
    body: "Browser developer tools for debugging JS, inspecting elements, monitoring network.",
  },
  {
    icon: "⏸️",
    title: "Breakpoints",
    body: "Pause code execution to inspect variables and flow.",
    isCode: true,
    code: "debugger;\n// Or set breakpoint in DevTools Sources tab",
  },
  {
    icon: "📋",
    title: "Console Methods",
    body: "log, warn, error, table, group, time, assert for debugging.",
  },
  {
    icon: "💡",
    title: "Techniques",
    body: "Console logging, breakpoints, step-through, check scope, monitor events.",
  },
];

export default function DebuggingBrowserPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-red-600 to-pink-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Error Handling & Debugging
        </span>
        <h1 className="text-4xl font-bold mb-3">Debugging in Browser</h1>
        <p className="text-red-200 text-base max-w-xl mx-auto leading-relaxed">
          Use browser DevTools to find and fix bugs efficiently.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5">Core Concepts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {concepts.map((c) => (
              <div key={c.title} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <div className="text-2xl mb-2">{c.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{c.title}</h3>
                {c.isCode ? (
                  <pre className="bg-gray-900 text-green-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed font-mono">{c.code}</pre>
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed">{c.body}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-xl font-bold text-gray-800">Examples</h2>
          {examples.map((ex, index) => (
            <div key={ex.title} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="flex items-center gap-3 px-6 pt-6 pb-2">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-red-100 text-red-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
                <div>
                  <h3 className="font-semibold text-gray-800 text-base">{ex.title}</h3>
                  <p className="text-gray-500 text-sm mt-0.5">{ex.description}</p>
                </div>
              </div>
              <div className="mx-6 mb-4 mt-3">
                <div className="flex items-center justify-between bg-gray-800 rounded-t-xl px-4 py-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-gray-400 text-xs font-mono">{ex.language}</span>
                </div>
                <pre className="bg-gray-900 text-gray-100 rounded-b-xl p-5 text-sm overflow-x-auto leading-relaxed font-mono whitespace-pre">{ex.code}</pre>
              </div>
              <div className="px-6 pb-5">
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-6.586-3.796A1 1 0 006.5 8.232v7.536a1 1 0 001.666.748l6.586-3.796a1 1 0 000-1.552z" />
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