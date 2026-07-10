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
    title: "Call Stack Basics",
    description:
      "The call stack is a LIFO (Last In, First Out) data structure that tracks function execution order.",
    language: "JavaScript",
    code: `// Call Stack: LIFO structure
// Last function called = first to finish

function first() {
  console.log("1. First started");
  second();
  console.log("4. First ended");
}

function second() {
  console.log("2. Second started");
  third();
  console.log("3. Second ended");
}

function third() {
  console.log("   → Third executing");
}

console.log("Starting program...");
first();
console.log("Program finished!");

// Stack trace:
// 1. push: Global Context
// 2. push: first()
// 3. push: second()
// 4. push: third()
// 5. pop: third() completes
// 6. pop: second() completes
// 7. pop: first() completes
// 8. Global continues

// Output shows the order:
// Starting program...
// 1. First started
// 2. Second started
//    → Third executing
// 3. Second ended
// 4. First ended
// Program finished!
`,
  },
  {
    title: "Stack Overflow Error",
    description:
      "When the call stack exceeds its maximum size, you get a 'Maximum call stack size exceeded' error.",
    language: "JavaScript",
    code: `// Stack Overflow: When stack runs out of space
// Happens with infinite recursion

// ❌ Bad: Infinite recursion
function infiniteRecursion() {
  infiniteRecursion(); // Calls itself forever
}

// infiniteRecursion(); // Error: Maximum call stack size exceeded

// ❌ Bad: Deep recursion without base case
function countDown(n) {
  console.log(n);
  countDown(n - 1); // When does this stop?
}

// countDown(10000); // Will cause stack overflow

// ✅ Good: Proper base case
function countDownSafe(n) {
  if (n <= 0) { // Base case
    console.log("Done!");
    return;
  }
  console.log(n);
  countDownSafe(n - 1);
}

countDownSafe(5);
// Output: 5, 4, 3, 2, 1, Done!

// ✅ Good: Tail call optimization (in supported engines)
function fibonacci(n, a = 0, b = 1) {
  if (n === 0) return a;
  return fibonacci(n - 1, b, a + b);
}

console.log(fibonacci(10)); // Output: 55

// Understanding stack limits
// Typical stack size: ~10,000-50,000 frames
// Each function call adds a frame to the stack
`,
  },
  {
    title: "Synchronous Code Execution",
    description:
      "JavaScript is single-threaded and synchronous. Code executes one at a time in the call stack.",
    language: "JavaScript",
    code: `// Synchronous execution: One at a time

console.log("Start");

function task1() {
  console.log("Task 1");
  task2();
  console.log("Task 1 done");
}

function task2() {
  console.log("Task 2");
  task3();
  console.log("Task 2 done");
}

function task3() {
  console.log("Task 3");
}

task1();

console.log("End");

// Execution order:
// 1. "Start" (global)
// 2. "Task 1" 
// 3. "Task 2"
// 4. "Task 3"
// 5. "Task 2 done"
// 6. "Task 1 done"
// 7. "End"

// Each line waits for the previous to finish
const start = Date.now();

function slowOperation() {
  let sum = 0;
  for (let i = 0; i < 1000000000; i++) {
    sum += i;
  }
  return sum;
}

console.log("Before slow operation");
slowOperation();
console.log("After slow operation");

const end = Date.now();
console.log(\`Took \${end - start}ms\`);
// The UI is blocked during slow operation!
`,
  },
  {
    title: "Visualizing the Stack",
    description:
      "Learn to visualize how functions are pushed and popped from the call stack.",
    language: "JavaScript",
    code: `// Visualizing the Call Stack

function A() {
  console.log("A");
  B();
  console.log("A after B");
}

function B() {
  console.log("B");
  C();
  console.log("B after C");
}

function C() {
  console.log("C");
}

A();

// Let's trace the stack frame by frame:
// 
// Frame 1: Global
//   ↓ A() called
// Frame 2: A
//   ↓ B() called
// Frame 3: B
//   ↓ C() called
// Frame 4: C
//   C completes → pop C
// Back to Frame 3: B
//   B continues → pop B
// Back to Frame 2: A
//   A continues → pop A
// Back to Frame 1: Global

// Multiple calls to same function
function greet(name) {
  console.log("Hello, " + name);
}

greet("Alice");
greet("Bob");
greet("Charlie");

// Each call creates a new frame:
// Frame: greet("Alice") → pop
// Frame: greet("Bob") → pop
// Frame: greet("Charlie") → pop

// Nested function calls
function outer() {
  let outerVar = "outer";
  
  function middle() {
    let middleVar = "middle";
    
    function inner() {
      let innerVar = "inner";
      console.log(innerVar, middleVar, outerVar);
    }
    
    inner();
  }
  
  middle();
}

outer();
// Stack: outer → middle → inner → pop inner → pop middle → pop outer
`,
  },
  {
    title: "Practical Stack Debugging",
    description:
      "Use stack traces to debug errors and understand execution flow.",
    language: "JavaScript",
    code: `// Reading stack traces in errors

function processData(data) {
  validate(data);
  transform(data);
  save(data);
}

function validate(data) {
  if (!data) {
    throw new Error("Data is required");
  }
}

function transform(data) {
  return data.map(x => x * 2);
}

function save(data) {
  console.log("Saved:", data);
}

// This will throw an error
try {
  processData(null);
} catch (error) {
  console.log("Error:", error.message);
  console.log("Stack trace:");
  console.log(error.stack);
  // Shows exactly where the error occurred
}

// Using console.trace() to manually trace
function level1() {
  level2();
}

function level2() {
  level3();
}

function level3() {
  console.trace("Stack trace at level 3:");
}

level1();
// Output shows the call stack

// Debugging recursive functions
function fibonacci(n) {
  console.trace("fibonacci called with n =", n);
  
  if (n <= 1) {
    return n;
  }
  
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log("Result:", fibonacci(4));
// Stack trace helps visualize the recursion

// Measuring stack depth
let maxDepth = 0;
let currentDepth = 0;

function measureDepth() {
  currentDepth++;
  maxDepth = Math.max(maxDepth, currentDepth);
  
  if (currentDepth < 5) {
    measureDepth();
  }
  
  currentDepth--;
}

measureDepth();
console.log("Max stack depth:", maxDepth);
`,
  },
];

const concepts = [
  {
    icon: "📚",
    title: "Call Stack",
    body: "LIFO (Last In, First Out) structure. Tracks function execution. Push on call, pop on return.",
  },
  {
    icon: "🔄",
    title: "Push/Pop",
    body: "Push new frame when function called. Pop when function completes. Stack only has one active frame at a time.",
    isCode: true,
    code: "Push: function called\nPop: function returns\nLIFO order",
  },
  {
    icon: "⚠️",
    title: "Stack Overflow",
    body: "When stack exceeds max size. Usually from infinite recursion or deeply nested calls without base case.",
  },
  {
    icon: "🎯",
    title: "Synchronous",
    body: "JavaScript executes one operation at a time. Next operation waits for current to finish. Single-threaded.",
  },
];

export default function CallStackPage() {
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
        <h1 className="text-4xl font-bold mb-3">Call Stack</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Track function execution with the JavaScript call stack.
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