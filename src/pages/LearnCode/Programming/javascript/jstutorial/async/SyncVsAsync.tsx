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
    title: "Synchronous Code",
    description:
      "Understanding synchronous (blocking) code execution - one thing at a time.",
    language: "JavaScript",
    code: `// SYNCHRONOUS CODE - One line at a time, in order
// Like waiting in line at a store - each person must finish before the next

console.log("Step 1");
console.log("Step 2");
console.log("Step 3");

// Output:
// Step 1
// Step 2
// Step 3

// Example: Cooking breakfast synchronously
console.log("1. Start toasting bread");
console.log("2. Wait for toast to finish...");
console.log("3. Toast is done!");
console.log("4. Start cooking eggs");
console.log("5. Wait for eggs to finish...");
console.log("6. Eggs are done!");

// Each step must wait for the previous one
// This is BLOCKING - nothing else can happen

// More example:
const add = (a, b) => {
  return a + b;
};

const multiply = (a, b) => {
  return a * b;
};

// These run one after another
const sum = add(2, 3);
const product = multiply(4, 5);

console.log(sum); // 5
console.log(product); // 20

// JavaScript is single-threaded
// It can only do ONE thing at a time
`,
  },
  {
    title: "Asynchronous Code",
    description:
      "Learn how asynchronous (non-blocking) code works in JavaScript.",
    language: "JavaScript",
    code: `// ASYNCHRONOUS CODE - Don't wait, continue with other tasks
// Like ordering food at a restaurant - you wait, but can do other things

console.log("1. Order food");
console.log("2. Wait for food...");
console.log("3. While waiting, use phone");
console.log("4. Food arrives!");
console.log("5. Eat food");

// Step 2 doesn't block step 3 and 4!
// The order might be: 1, 2, 3, 4, 5 or 1, 2, 4, 3, 5

// Why we need async:
// - Network requests (fetching data from server)
// - File operations (reading/writing files)
// - Timers (setTimeout, setInterval)
// - Database queries

// Example: setTimeout (async)
console.log("Start");

setTimeout(() => {
  console.log("This runs after 2 seconds");
}, 2000);

console.log("End");

// Output:
// Start
// End
// This runs after 2 seconds

// Notice: "End" printed BEFORE the timeout!
// That's async in action!

// Real-world example:
function cookToast() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Toast is ready!");
      resolve("toast");
    }, 3000);
  });
}

function cookEggs() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Eggs are ready!");
      resolve("eggs");
    }, 2000);
  });
}

// Start both simultaneously
console.log("Cooking started...");
cookToast();
cookEggs();

console.log("While cooking, set the table...");

// Toast takes 3s, eggs take 2s
// Both run simultaneously!
// Total time: 3s (not 5s!)
`,
  },
  {
    title: "The JavaScript Event Loop",
    description:
      "Understanding how JavaScript handles async operations with the event loop.",
    language: "JavaScript",
    code: `// EVENT LOOP - How JavaScript handles async code

// JavaScript has THREE main parts:
// 1. Call Stack - Where code executes (synchronous)
// 2. Web APIs - Browser features (async operations)
// 3. Callback Queue - Where callbacks wait (async results)

// Visual example:
console.log("1. Start");

setTimeout(() => {
  console.log("2. Timeout (after 2s)");
}, 2000);

console.log("3. End");

// Execution flow:
// 1. "1. Start" → Call Stack → Console
// 2. setTimeout → Call Stack → Web API (starts timer)
// 3. setTimeout callback → Callback Queue (waits 2s)
// 4. "3. End" → Call Stack → Console
// 5. After 2s, callback moves to Call Stack
// 6. "2. Timeout (after 2s)" → Console

// More example with fetch:
console.log("1. Request started");

fetch("https://api.example.com/data")
  .then(response => response.json())
  .then(data => console.log("2. Data received", data))
  .catch(error => console.log("Error", error));

console.log("3. Request sent (but not complete)");

// Output:
// 1. Request started
// 3. Request sent (but not complete)
// 2. Data received {...}

// The Event Loop monitors:
// - Call Stack (is it empty?)
// - Callback Queue (are there callbacks waiting?)

// When Call Stack is empty AND Callback Queue has callbacks:
// Event Loop moves callbacks to Call Stack for execution

// Summary:
// - Sync code runs first (in Call Stack)
// - Async code goes to Web APIs
// - When done, callbacks go to Callback Queue
// - Event Loop moves them to Call Stack when ready
`,
  },
  {
    title: "Why Async is Important",
    description:
      "Understanding why asynchronous programming is crucial for web development.",
    language: "JavaScript",
    code: `// Why Async Matters

// PROBLEM: Synchronous network request (blocks everything!)
function getDataSync() {
  console.log("Starting request...");
  
  // This blocks the entire page for 3 seconds!
  const start = Date.now();
  while (Date.now() - start < 3000) {
    // Do nothing, just wait
  }
  
  console.log("Data received");
  return { name: "Alice" };
}

// BAD: Page freezes for 3 seconds
console.log("Before");
const data = getDataSync();
console.log(data);
console.log("After");
// User can't click, type, or scroll for 3 seconds!

// SOLUTION: Asynchronous request
function getDataAsync() {
  console.log("Starting request...");
  
  // Return promise (doesn't block)
  return fetch("https://api.example.com/user")
    .then(response => response.json());
}

// GOOD: Page stays responsive
console.log("Before");
getDataAsync().then(data => {
  console.log(data);
});
console.log("After");

// User can interact with page while waiting!

// Real-World Scenarios:

// 1. Loading data from server
async function loadUserProfile() {
  const user = await fetch("/api/user");
  const posts = await fetch("/api/posts");
  const comments = await fetch("/api/comments");
  
  // All three requests run simultaneously!
  // Total time: ~3s (not 9s)
}

// 2. Processing large files
function processLargeFile(file) {
  // Process in chunks to not block UI
  const chunkSize = 1024 * 1024; // 1MB
  let offset = 0;
  
  function processChunk() {
    const chunk = file.slice(offset, offset + chunkSize);
    // Process chunk
    offset += chunkSize;
    
    if (offset < file.size) {
      // Continue with next chunk (async)
      setTimeout(processChunk, 0);
    }
  }
  
  processChunk();
}

// 3. Multiple independent operations
function loadDashboard() {
  // All load simultaneously instead of one by one
  const userPromise = fetchUser();
  const statsPromise = fetchStats();
  const notificationsPromise = fetchNotifications();
  
  // Wait for all to complete
  Promise.all([userPromise, statsPromise, notificationsPromise])
    .then(([user, stats, notifications]) => {
      displayDashboard(user, stats, notifications);
    });
}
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
    icon: "⏱️",
    title: "Synchronous",
    body: "One line at a time. Blocks everything else. Used for simple calculations.",
  },
  {
    icon: "🚀",
    title: "Asynchronous",
    body: "Multiple tasks at once. Doesn't block. Used for I/O operations.",
    isCode: true,
    code: "Sync: Line 1 → Line 2 → Line 3\nAsync: Start A, Start B, Finish A, Finish B",
  },
  {
    icon: "🔄",
    title: "Event Loop",
    body: "Manages async operations. Monitors Call Stack and Callback Queue.",
  },
  {
    icon: "💡",
    title: "Why Async?",
    body: "Keep UI responsive. Don't block user interactions. Load data in background.",
  },
];

export default function SyncVsAsyncPage() {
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
        <h1 className="text-4xl font-bold mb-3">Sync vs Async</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Understanding synchronous and asynchronous code execution.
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