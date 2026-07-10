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
    title: "Common JavaScript Errors",
    description:
      "Learn about the most common JavaScript errors and how to fix them.",
    language: "JavaScript",
    code: `// COMMON JAVASCRIPT ERRORS

// Error 1: ReferenceError - Variable not defined
// ❌ WRONG:
console.log(undeclaredVariable);

// ✅ CORRECT:
let variable = "value";
console.log(variable);

// Error 2: TypeError - Wrong type
// ❌ WRONG:
null.property;           // Cannot read property of null
undefined.property;      // Cannot read property of undefined
"string".push("item");   // push is not a function
123.toFixed(2);          // Assignment to constant variable

// ✅ CORRECT:
const obj = { property: "value" };
console.log(obj.property);

const arr = [1, 2, 3];
arr.push(4);

// Error 3: SyntaxError - Invalid syntax
// ❌ WRONG:
const x = ;               // Missing value
function test( {          // Missing bracket
const obj = { name: "Alice", name: "Bob" };  // Duplicate key

// ✅ CORRECT:
const x = 5;
function test() {
  // code
}
const obj = { name: "Alice" };

// Error 4: RangeError - Number out of range
// ❌ WRONG:
const arr = [];
arr.length = -1;          // Invalid array length
new Array(-1);            // Invalid array size
Number.toFixed(100);      // Invalid precision

// ✅ CORRECT:
const arr2 = [];
arr2.length = 5;
new Array(10);
(123.456).toFixed(2);

// Error 5: URIError - Invalid URI
// ❌ WRONG:
decodeURIComponent("%");           // Invalid URI
encodeURIComponent("");            // Empty string

// ✅ CORRECT:
decodeURIComponent("%20");         // Space
encodeURIComponent("hello world"); // hello%20world

// Error 6: Common mistakes

// Mistake 1: Forgetting await
// ❌ WRONG:
async function getData() {
  const response = fetch("/api/data");  // Missing await!
  const data = response.json();         // response is Promise, not Response!
  return data;
}

// ✅ CORRECT:
async function getData() {
  const response = await fetch("/api/data");
  const data = await response.json();
  return data;
}

// Mistake 2: Wrong 'this' context
// ❌ WRONG:
const obj = {
  name: "Alice",
  greet() {
    setTimeout(function() {
      console.log(this.name);  // undefined!
    }, 100);
  }
};

// ✅ CORRECT:
const obj2 = {
  name: "Alice",
  greet() {
    setTimeout(() => {
      console.log(this.name);  // "Alice"
    }, 100);
  }
};

// Mistake 3: Mutating array while iterating
// ❌ WRONG:
const items = [1, 2, 3, 4, 5];
for (let i = 0; i < items.length; i++) {
  if (items[i] % 2 === 0) {
    items.splice(i, 1);  // Skips next element!
  }
}

// ✅ CORRECT:
const items2 = [1, 2, 3, 4, 5];
const filtered = items2.filter(item => item % 2 !== 0);

// Mistake 4: Comparing with assignment
// ❌ WRONG:
if (x = 5) {  // Assignment, not comparison!
  console.log("x is 5");
}

// ✅ CORRECT:
if (x === 5) {  // Comparison
  console.log("x is 5");
}

// Mistake 5: Floating point precision
// ❌ WRONG:
console.log(0.1 + 0.2 === 0.3);  // false!

// ✅ CORRECT:
console.log((0.1 + 0.2).toFixed(1) === "0.3");  // true
console.log(Math.abs(0.1 + 0.2 - 0.3) < 0.001);  // true

// Mistake 6: Async in loops
// ❌ WRONG:
for (let i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 100);  // Logs 5, 5, 5, 5, 5
}

// ✅ CORRECT:
for (let i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 100);  // Logs 0, 1, 2, 3, 4
  // let creates block scope in each iteration
}

// Mistake 7: Event loop misunderstanding
// ❌ WRONG:
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// Expected: 1, 2, 3, 4
// Actual: 1, 4, 3, 2

// Mistake 8: Closures in loops
// ❌ WRONG:
for (var i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 100);  // Logs 5, 5, 5, 5, 5
}

// ✅ CORRECT:
for (let i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 100);  // Logs 0, 1, 2, 3, 4
}

// Mistake 9: Object comparison
// ❌ WRONG:
const obj1 = { name: "Alice" };
const obj2 = { name: "Alice" };
console.log(obj1 === obj2);  // false (different references)

// ✅ CORRECT:
console.log(JSON.stringify(obj1) === JSON.stringify(obj2));  // true
console.log(obj1.name === obj2.name);  // true

// Mistake 10: Async error handling
// ❌ WRONG:
async function bad() {
  try {
    const data = await fetch("/api/data");
    const json = data.json();  // Missing await!
    return json;
  } catch (error) {
    console.error(error);
  }
}

// ✅ CORRECT:
async function good() {
  try {
    const response = await fetch("/api/data");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}`,
  },
  {
    title: "Understanding Error Messages",
    description:
      "How to read and understand JavaScript error messages.",
    language: "JavaScript",
    code: `// UNDERSTANDING ERROR MESSAGES

// Error message format:
// ErrorName: Error message
// at functionName (file.js:line:column)

// Example 1: ReferenceError
console.log(undeclared);
// ReferenceError: undeclared is not defined
// at <anonymous> (script.js:1:1)
// Meaning: Variable 'undeclared' doesn't exist

// Example 2: TypeError
null.property;
// TypeError: Cannot read properties of null (reading 'property')
// at <anonymous> (script.js:1:1)
// Meaning: Trying to access property on null value

// Example 3: SyntaxError
const x = ;
// SyntaxError: Unexpected token ';'
// at <anonymous> (script.js:1:10)
// Meaning: Invalid syntax at position 1:10

// Example 4: RangeError
const arr = [];
arr.length = -1;
// RangeError: Invalid array length
// at <anonymous> (script.js:2:1)
// Meaning: Array length must be >= 0

// Example 5: URIError
decodeURIComponent("%");
// URIError: URI malformed
// at decodeURIComponent (<anonymous>)
// Meaning: Invalid URI format

// Reading stack traces:
function level3() {
  throw new Error("Error here");
}

function level2() {
  level3();
}

function level1() {
  level2();
}

level1();
// Error: Error here
//   at level3 (script.js:2:3)
//   at level2 (script.js:6:3)
//   at level1 (script.js:10:3)
//   at <anonymous> (script.js:13:1)

// Stack trace shows call stack: Who called whom

// Example 6: Async errors
async function asyncError() {
  await Promise.resolve();
  throw new Error("Async error");
}

asyncError();
// UnhandledPromiseRejection: Error: Async error
//   at asyncError (script.js:3:3)
//   at <anonymous> (script.js:7:1)

// Example 7: Common error patterns

// Pattern 1: "undefined is not a function"
function process() {
  callback();  // callback is undefined
}

// Pattern 2: "Cannot read property of undefined"
const user = {};
console.log(user.name.first);  // user.name is undefined

// Pattern 3: "Maximum call stack exceeded"
function recursive() {
  recursive();  // Infinite recursion
}

// Pattern 4: "Unexpected token"
const json = '{name: "Alice"}';  // Missing quotes around name
JSON.parse(json);

// Pattern 5: "Invalid or unexpected token"
const x = 0xG;  // Invalid hex

// Pattern 6: "Promise rejection"
async function bad() {
  throw new Error("Error");
}
bad();  // Unhandled promise rejection

// Reading stack traces:
// at functionName (file:line:column)
// - functionName: Where error occurred
// - file: Which file
// - line: Line number
// - column: Column number

// Debugging steps:
// 1. Read error type (ReferenceError, TypeError, etc.)
// 2. Read error message (what went wrong)
// 3. Check line number (where it happened)
// 4. Trace back through stack (why it happened)
// 5. Fix the root cause`,
  },
  {
    title: "Error Prevention and Best Practices",
    description:
      "Best practices to prevent errors and write more robust code.",
    language: "JavaScript",
    code: `// ERROR PREVENTION AND BEST PRACTICES

// Practice 1: Use TypeScript or JSDoc
// Add type annotations to catch errors early

/**
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) {
  return a + b;
}

add("5", 3);  // Type error (with TypeScript)

// Practice 2: Validate inputs
function divide(a, b) {
  // Validate types
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Arguments must be numbers");
  }
  
  // Validate values
  if (!isFinite(a) || !isFinite(b)) {
    throw new Error("Arguments must be finite");
  }
  
  // Validate business logic
  if (b === 0) {
    throw new Error("Division by zero");
  }
  
  return a / b;
}

// Practice 3: Use optional chaining
const user = {
  name: "Alice",
  address: {
    city: "New York"
  }
};

// Safely access nested properties
const city = user?.address?.city;        // "New York"
const country = user?.address?.country;  // undefined (no error!)

// Practice 4: Use nullish coalescing
const value = null ?? "default";     // "default"
const value2 = undefined ?? "default"; // "default"
const value3 = 0 ?? "default";       // 0 (not "default")
const value4 = "" ?? "default";      // "" (not "default")

// Practice 5: Use default parameters
function greet(name = "Guest") {
  console.log("Hello, " + name);
}

greet();         // "Hello, Guest"
greet("Alice");  // "Hello, Alice"

// Practice 6: Use destructuring with defaults
const user2 = { name: "Alice" };
const { name, age = 25 } = user2;  // age defaults to 25

// Practice 7: Check before accessing
function getProperty(obj, path) {
  // Check if object and path exist
  if (!obj || !path) {
    return undefined;
  }
  
  return obj[path];
}

// Practice 8: Use array methods safely
const items = [1, 2, 3];

// Safe array access
const first = items[0];           // 1
const tenth = items[9];           // undefined
const second = items.at(1);       // 2
const last = items.at(-1);        // 3

// Practice 9: Avoid global variables
// ❌ WRONG:
name = "Alice";  // Creates global variable

// ✅ CORRECT:
let name2 = "Alice";  // Local variable

// Practice 10: Use strict mode
"use strict";

// Prevents common mistakes:
// - Undeclared variables
// - Duplicate parameter names
// - Octal literals
// - etc.

// Practice 11: Use linting tools
// ESLint catches common errors:
// - Undefined variables
// - Unused variables
// - Missing semicolons
// - etc.

// .eslintrc.json
{
  "rules": {
    "no-undef": "error",
    "no-unused-vars": "warn",
    "no-console": "off"
  }
}

// Practice 12: Use try/catch for risky operations
function safeJSONParse(str, fallback = null) {
  try {
    return JSON.parse(str);
  } catch (error) {
    console.warn("Invalid JSON:", error.message);
    return fallback;
  }
}

const data = safeJSONParse('{"name":"Alice"}', {});
const badData = safeJSONParse('invalid', {});

// Practice 13: Don't swallow errors
// ❌ WRONG:
try {
  doSomething();
} catch (error) {
  // Ignoring error!
}

// ✅ CORRECT:
try {
  doSomething();
} catch (error) {
  console.error("Failed:", error);
  throw error;  // Re-throw or handle properly
}

// Practice 14: Use error boundaries (React concept)
// Wrap risky code to prevent crashes

function ErrorBoundary({ children }) {
  try {
    return children();
  } catch (error) {
    return <ErrorFallback error={error} />;
  }
}

// Practice 15: Log errors properly
function logError(error) {
  console.error("Error:", {
    message: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString(),
    url: window.location.href,
    userAgent: navigator.userAgent
  });
}

// Practice 16: Use assertions
function assert(condition, message) {
  if (!condition) {
    throw new Error("Assertion failed: " + message);
  }
}

function setAge(age) {
  assert(typeof age === "number", "Age must be a number");
  assert(age > 0, "Age must be positive");
  assert(age < 150, "Age must be realistic");
  
  return age;
}

// Practice 17: Defensive programming
function processUser(user) {
  // Guard clauses
  if (!user) {
    throw new Error("User is required");
  }
  
  if (!user.name) {
    throw new Error("User name is required");
  }
  
  if (!user.email) {
    throw new Error("User email is required");
  }
  
  // Process user
  return {
    ...user,
    createdAt: new Date()
  };
}

// Practice 18: Use constants for magic values
const MIN_AGE = 0;
const MAX_AGE = 150;
const DEFAULT_TIMEOUT = 5000;

function validateAge(age) {
  if (age < MIN_AGE || age > MAX_AGE) {
    throw new Error(\`Age must be between \${MIN_AGE} and \${MAX_AGE}\`);
  }
  return age;
}

// Practice 19: Handle edge cases
function divide2(a, b) {
  // Edge case: zero
  if (b === 0) {
    throw new Error("Division by zero");
  }
  
  // Edge case: very small number
  if (Math.abs(b) < Number.EPSILON) {
    throw new Error("Division by very small number");
  }
  
  return a / b;
}

// Practice 20: Test error cases
function testDivide() {
  // Test normal case
  console.assert(divide(10, 2) === 5, "Normal case failed");
  
  // Test error case
  try {
    divide(10, 0);
    console.assert(false, "Should have thrown error");
  } catch (error) {
    console.assert(error.message === "Division by zero", "Wrong error message");
  }
}

testDivide();`,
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
    icon: "❌",
    title: "Common Errors",
    body: "ReferenceError, TypeError, SyntaxError, RangeError, URIError.",
  },
  {
    icon: "🔍",
    title: "Reading Errors",
    body: "Error type, message, line number, stack trace help identify issues.",
    isCode: true,
    code: "TypeError: Cannot read property 'x' of undefined\n  at script.js:10:5",
  },
  {
    icon: "🛡️",
    title: "Prevention",
    body: "Validate inputs, use optional chaining, default values, strict mode.",
  },
  {
    icon: "✅",
    title: "Best Practices",
    body: "Don't swallow errors, log properly, validate inputs, test edge cases.",
  },
];

export default function CommonJSErrorsPage() {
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
        <h1 className="text-4xl font-bold mb-3">Common JS Errors</h1>
        <p className="text-red-200 text-base max-w-xl mx-auto leading-relaxed">
          Learn about common errors and how to prevent them.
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