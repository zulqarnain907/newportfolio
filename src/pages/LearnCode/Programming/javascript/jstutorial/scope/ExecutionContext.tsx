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
    title: "What is Execution Context?",
    description:
      "Execution context is the environment where JavaScript code is executed. It contains variables, functions, and scope chain.",
    language: "JavaScript",
    code: `// Execution Context: The environment where code runs
// Think of it as a "container" that holds variables and functions

// Global Execution Context
let globalVar = "I'm global";

function first() {
  let firstVar = "I'm in first";
  
  function second() {
    let secondVar = "I'm in second";
    console.log(globalVar); // Can access global
    console.log(firstVar); // Can access first's variables
    console.log(secondVar); // Can access own variables
  }
  
  second();
  // console.log(secondVar); // Error! Can't access second's variables
}

first();

// Execution Context has two phases:
// 1. Creation Phase: Memory allocated for variables and functions
// 2. Execution Phase: Code runs line by line

console.log("Global context executing...");
`,
  },
  {
    title: "Creation Phase vs Execution Phase",
    description:
      "JavaScript goes through two phases: creation (memory allocation) and execution (code runs).",
    language: "JavaScript",
    code: `// CREATION PHASE (before code runs):
// JavaScript scans the code and allocates memory

// Global variables are stored as 'undefined'
var a = 10; // Stored as: var a = undefined;

// Function declarations are fully stored
function greet(name) { // Entire function stored in memory
  return "Hello " + name;
}

// EXECUTION PHASE (code runs line by line):
console.log(a); // Output: undefined (creation phase value)
var a = 20; // Now assigned 20
console.log(a); // Output: 20

greet("Alice"); // Function retrieved from memory
// Output: Hello Alice

// Hoisting happens during creation phase
console.log(hoistedVar); // Output: undefined (declared, not assigned)
var hoistedVar = "value";

hoistedFunc(); // Works! Function was fully stored
function hoistedFunc() {
  console.log("I'm hoisted!");
}

// Let and const are NOT initialized during creation
// console.log(letVar); // ReferenceError!
let letVar = "value";
`,
  },
  {
    title: "Call Stack and Execution Context",
    description:
      "The call stack tracks execution contexts. When a function is called, a new context is pushed to the stack.",
    language: "JavaScript",
    code: `// Call Stack: LIFO (Last In, First Out) structure
// Tracks where we are in code execution

function first() {
  console.log("First started");
  second();
  console.log("First ended");
}

function second() {
  console.log("Second started");
  third();
  console.log("Second ended");
}

function third() {
  console.log("Third executing");
}

console.log("Start");
first();
console.log("End");

// Call Stack visualization:
// 1. Global Context pushed
// 2. first() called → first's context pushed
// 3. second() called → second's context pushed
// 4. third() called → third's context pushed
// 5. third() finishes → third's context popped
// 6. second() finishes → second's context popped
// 7. first() finishes → first's context popped
// 8. Global continues

// Example: Stack overflow
function infinite() {
  infinite(); // Calls itself forever
}
// infinite(); // Maximum call stack size exceeded!
`,
  },
  {
    title: "Global Execution Context",
    description:
      "The global execution context is created when the script first loads. There's only one global context.",
    language: "JavaScript",
    code: `// Global Execution Context (GEC)
// Created when script loads
// One per program

// Variables in global scope are attached to global object
var globalVar = "global";
let globalLet = "global let";
const globalConst = "global const";

// In browser: global object is 'window'
console.log(window.globalVar); // Output: global
console.log(globalThis.globalLet); // Output: global let

// 'this' in global context
console.log(this === window); // Output: true (browser)
console.log(this === globalThis); // Output: true

// Difference between var, let, const in global scope
var x = 1; // Attached to window object
let y = 2; // Not attached to window
const z = 3; // Not attached to window

console.log(window.x); // Output: 1
console.log(window.y); // Output: undefined
console.log(window.z); // Output: undefined

// Best practice: Avoid creating global variables
// Use modules, IIFE, or block scope
`,
  },
  {
    title: "Function Execution Context",
    description:
      "Each function call creates a new execution context with its own variables and scope.",
    language: "JavaScript",
    code: `// Function Execution Context
// Created every time a function is called

function outer(param1) {
  let outerVar = "I'm outer";
  
  function inner(param2) {
    let innerVar = "I'm inner";
    console.log("param1:", param1);
    console.log("outerVar:", outerVar);
    console.log("param2:", param2);
    console.log("innerVar:", innerVar);
  }
  
  inner("value2");
}

outer("value1");

// Each function call creates separate context
function counter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

const c1 = counter(); // First execution context
const c2 = counter(); // Second execution context (separate!)

console.log(c1()); // Output: 1
console.log(c1()); // Output: 2
console.log(c2()); // Output: 1 (separate context!)
console.log(c2()); // Output: 2

// Context contains:
// 1. Variable environment (variables & functions)
// 2. Scope chain (access to outer variables)
// 3. 'this' keyword binding
`,
  },
  {
    title: "Execution Context Lifecycle",
    description:
      "Understanding the complete lifecycle of execution contexts from creation to deletion.",
    language: "JavaScript",
    code: `// Lifecycle of Execution Context

// Step 1: Creation Phase
// - Create Variable Environment (VE)
// - Create Scope Chain
// - Determine 'this' value

// Step 2: Execution Phase
// - Run code line by line
// - Assign values to variables
// - Execute function calls

// Example showing lifecycle:
var a = 10;

function example() {
  var b = 20;
  console.log(a + b);
}

example();

// During creation:
// - Global context: a = undefined, example = function
// - example context: b = undefined

// During execution:
// - a = 10 assigned
// - example() called
// - example context: b = 20 assigned
// - console.log(a + b) executes → 30
// - example context destroyed

// Memory management
function heavyComputation() {
  const largeArray = new Array(1000000).fill("data");
  // Do something with largeArray
  return largeArray.length;
}

const result = heavyComputation();
// heavyComputation's context is now eligible for garbage collection
// largeArray can be freed from memory

console.log(result); // Output: 1000000
`,
  },
  {
    title: "Real-World Example: Debugging Context",
    description:
      "Understanding execution context helps debug scope issues and variable access.",
    language: "JavaScript",
    code: `// Debugging with execution context knowledge

var name = "Global Alice";

function greet() {
  console.log(name); // What will this log?
}

greet(); // Output: Global Alice

// Because during creation:
// - Global: name = "Global Alice"
// - greet: can access global scope

// Common bug: Unexpected undefined
var x = 1;

function test() {
  console.log(x); // What is x?
  var x = 2;
  console.log(x); // What is x now?
}

test();
// First log: undefined (hoisted in function context)
// Second log: 2 (assigned)

// Fix: Understand hoisting
function test2() {
  var x; // Hoisted during creation
  console.log(x); // undefined
  x = 2; // Assigned during execution
  console.log(x); // 2
}

// Tracing execution context
function multiply(a, b) {
  const result = a * b;
  return result;
}

function calculateTotal(price, quantity) {
  const subtotal = multiply(price, quantity);
  const tax = subtotal * 0.1;
  return subtotal + tax;
}

const total = calculateTotal(100, 2);
console.log("Total:", total); // Output: Total: 220

// Call stack during execution:
// 1. Global Context
// 2. calculateTotal Context (price=100, quantity=2)
// 3. multiply Context (a=100, b=2)
`,
  },
];

const concepts = [
  {
    icon: "🌍",
    title: "Execution Context",
    body: "The environment where JavaScript code executes. Contains variables, functions, scope chain, and 'this' binding.",
  },
  {
    icon: "📚",
    title: "Two Phases",
    body: "Creation phase (memory allocation, hoisting) then Execution phase (code runs line by line).",
    isCode: true,
    code: "Creation → Execution\n1. Allocate memory\n2. Run code",
  },
  {
    icon: "📦",
    title: "Call Stack",
    body: "LIFO structure that tracks execution contexts. Push when function called, pop when function returns.",
  },
  {
    icon: "🔍",
    title: "Global Context",
    body: "Created when script loads. One per program. Global variables attached to window object in browser.",
  },
];

export default function ExecutionContextPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Execution & Scope
        </span>
        <h1 className="text-4xl font-bold mb-3">Execution Context</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Understand how JavaScript executes code and manages memory.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">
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
                    {ex.language}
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
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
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