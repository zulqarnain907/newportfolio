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
    title: "What is the Event Loop?",
    description:
      "The Event Loop is JavaScript's secret sauce that makes async programming possible.",
    language: "JavaScript",
    code: `// EVENT LOOP - The heart of JavaScript async
// Monitors Call Stack and Callback Queue

// JavaScript has:
// 1. Call Stack - Where code runs (synchronous)
// 2. Web APIs - Browser features (async operations)
// 3. Callback Queue - Where callbacks wait (macrotasks)
// 4. Microtask Queue - Where promise callbacks wait (higher priority)

// How it works:
console.log("1. Start");

setTimeout(() => {
  console.log("2. Timeout (macrotask)");
}, 0);

Promise.resolve()
  .then(() => {
    console.log("3. Promise (microtask)");
  });

console.log("4. End");

// Output:
// 1. Start
// 4. End
// 3. Promise (microtask)  ← Microtasks run first!
// 2. Timeout (macrotask)

// Why? Microtasks have higher priority!

// Visual Flow:
// Call Stack: [1. Start] → [4. End]
// Microtask Queue: [Promise callback]
// Macrotask Queue: [Timeout callback]

// Event Loop priority:
// 1. Execute all microtasks
// 2. Execute one macrotask
// 3. Repeat`,
  },
  {
    title: "Call Stack, Web APIs, and Queues",
    description:
      "Understanding the components that make up JavaScript's runtime.",
    language: "JavaScript",
    code: `// JavaScript Runtime Components

// 1. CALL STACK
// Where synchronous code executes
// LIFO (Last In, First Out)

function first() {
  console.log("First");
  second();
}

function second() {
  console.log("Second");
  third();
}

function third() {
  console.log("Third");
}

first();
// Call Stack: first → second → third → empty

// 2. WEB APIs
// Browser features that run outside JS
// - setTimeout, setInterval
// - fetch, XMLHttpRequest
// - DOM events
// - localStorage

console.log("Start");
setTimeout(() => {
  console.log("Timeout");
}, 1000);
console.log("End");

// Execution:
// 1. "Start" → Call Stack → Output
// 2. setTimeout → Call Stack → Web API (starts timer)
// 3. "End" → Call Stack → Output
// 4. After 1s: callback → Callback Queue
// 5. Event Loop moves it to Call Stack
// 6. "Timeout" → Output

// 3. CALLBACK QUEUES
// Macrotasks: setTimeout, setInterval, DOM events
// Microtasks: Promises, queueMicrotask, MutationObserver

// Microtasks run BEFORE next macrotask!
`,
  },
  {
    title: "Execution Order Deep Dive",
    description:
      "Understanding the exact order of code execution in JavaScript.",
    language: "JavaScript",
    code: `// Execution Order - Very Important!

console.log("1. Script start");

// Synchronous code
console.log("2. Sync code");

// setTimeout (macrotask)
setTimeout(() => {
  console.log("3. Timeout 1");
}, 0);

// Promise (microtask)
Promise.resolve()
  .then(() => {
    console.log("4. Promise 1");
  })
  .then(() => {
    console.log("5. Promise 2");
  });

// Another setTimeout
setTimeout(() => {
  console.log("6. Timeout 2");
}, 0);

// More promises
Promise.resolve()
  .then(() => {
    console.log("7. Promise 3");
  });

console.log("8. Script end");

// Output order:
// 1. Script start
// 2. Sync code
// 8. Script end
// (All sync code runs first)
// 4. Promise 1  (microtasks)
// 5. Promise 2
// 7. Promise 3
// 3. Timeout 1  (macrotasks)
// 6. Timeout 2

// Rule: All microtasks complete before next macrotask!

// Complex example:
async function async1() {
  console.log("1. Async1 start");
  await async2();
  console.log("2. Async1 end");
}

async function async2() {
  console.log("3. Async2");
}

setTimeout(() => {
  console.log("4. Timeout");
}, 0);

Promise.resolve()
  .then(() => {
    console.log("5. Promise 1");
  });

async1();

console.log("6. Sync end");

// Output:
// 1. Async1 start
// 3. Async2
// 6. Sync end
// 5. Promise 1
// 2. Async1 end
// 4. Timeout`,
  },
  {
    title: "Common Event Loop Patterns",
    description:
      "Recognize common patterns and avoid common pitfalls.",
    language: "JavaScript",
    code: `// Common Event Loop Patterns

// Pattern 1: Using queueMicrotask
console.log("Start");

queueMicrotask(() => {
  console.log("Microtask 1");
});

setTimeout(() => {
  console.log("Macrotask 1");
}, 0);

queueMicrotask(() => {
  console.log("Microtask 2");
});

console.log("End");

// Output:
// Start
// End
// Microtask 1
// Microtask 2
// Macrotask 1

// Pattern 2: Nested promises
Promise.resolve()
  .then(() => {
    console.log("1");
    return Promise.resolve().then(() => {
      console.log("2");
    });
  })
  .then(() => {
    console.log("3");
  });

// Output:
// 1
// 2 (nested promise = microtask)
// 3

// Pattern 3: Async/await and microtasks
async function test() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}

console.log("Start");
test();
console.log("End");

// Output:
// Start
// A
// End
// B

// Pattern 4: Infinite loop blocks event loop
function block() {
  while (true) {} // Infinite loop
}

console.log("Before block");
// block(); // Never reaches here!
console.log("After block");

// Pattern 5: requestAnimationFrame
function animate() {
  console.log("Frame");
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
console.log("Animation started");

// Output:
// Animation started
// Frame (60 times per second)
`,
  },
  {
    title: "Event Loop Best Practices",
    description:
      "Best practices for working with the event loop.",
    language: "JavaScript",
    code: `// Event Loop Best Practices

// 1. Don't block the event loop
// BAD: Long-running synchronous code
function bad() {
  const start = Date.now();
  while (Date.now() - start < 5000) {
    // Blocking for 5 seconds!
  }
}

// GOOD: Break into chunks
async function good() {
  for (let i = 0; i < 1000000; i++) {
    processChunk(i);
    
    if (i % 10000 === 0) {
      await new Promise(resolve => setTimeout(resolve, 0));
    }
  }
}

// 2. Use promise.all for parallel operations
async function parallel() {
  const [users, posts] = await Promise.all([
    fetchUsers(),
    fetchPosts()
  ]);
  // Faster than sequential awaits!
}

// 3. Understand microtask vs macrotask
// Use queueMicrotask for priority tasks
function importantTask() {
  queueMicrotask(() => {
    console.log("Runs before setTimeout");
  });
}

// 4. Be careful with nested async
// BAD: Too nested
async function badNested() {
  const a = await fetchA();
  const b = await fetchB(a.id);
  const c = await fetchC(b.id);
  const d = await fetchD(c.id);
  // Too sequential!
}

// GOOD: Parallel when possible
async function goodParallel() {
  const [a, b, c] = await Promise.all([
    fetchA(),
    fetchB(),
    fetchC()
  ]);
}

// 5. Use performance.now() for timing
console.log("Start");
const start = performance.now();

await Promise.all([
  fetch("/api/1"),
  fetch("/api/2"),
  fetch("/api/3")
]);

const end = performance.now();
console.log(\`Took \${end - start}ms\`);

// 6. Handle unhandled rejections
window.addEventListener("unhandledrejection", (event) => {
  console.log("Unhandled rejection:", event.reason);
});

// 7. Debug with async hooks
const async_hooks = require("async_hooks");

// Common Pitfall: Console.log timing
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));

// Remember: Microtasks (promises) run before macrotasks (setTimeout)
`,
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
    icon: "🔄",
    title: "Event Loop",
    body: "Monitors Call Stack and queues. Moves tasks to Call Stack when empty.",
  },
  {
    icon: "📚",
    title: "Queues",
    body: "Microtasks (promises) have priority over macrotasks (setTimeout).",
    isCode: true,
    code: "Priority:\n1. Microtasks\n2. Macrotasks\n\nPromise > setTimeout",
  },
  {
    icon: "⏱️",
    title: "Execution",
    body: "Sync code runs first. Then microtasks. Then one macrotask. Repeat.",
  },
  {
    icon: "⚠️",
    title: "Don't Block",
    body: "Avoid infinite loops and long sync operations. Keep event loop moving.",
  },
];

export default function EventLoopPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-purple-600 to-pink-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Asynchronous JavaScript
        </span>
        <h1 className="text-4xl font-bold mb-3">Event Loop (Deep Dive)</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Deep understanding of how JavaScript handles async operations.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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