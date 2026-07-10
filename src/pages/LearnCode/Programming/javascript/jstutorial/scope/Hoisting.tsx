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
    title: "What is Hoisting?",
    description:
      "Hoisting is JavaScript's behavior of moving declarations to the top of their scope during the creation phase.",
    language: "JavaScript",
    code: `// Hoisting: Declarations moved to top of scope

// You CAN use a function before it's declared
hoistedFunction(); // Works!
function hoistedFunction() {
  console.log("I'm hoisted!");
}

// What happens behind the scenes:
// Creation phase:
//   function hoistedFunction() { ... } is stored in memory

// Execution phase:
//   hoistedFunction() can be called immediately

// With variables (var only):
console.log(hoistedVar); // Output: undefined
var hoistedVar = "value";

// Behind the scenes:
// Creation phase: var hoistedVar = undefined;
// Execution phase: 
//   console.log(hoistedVar) → undefined
//   hoistedVar = "value"

// This is why you get undefined instead of ReferenceError
`,
  },
  {
    title: "Function Declarations vs Expressions",
    description:
      "Function declarations are fully hoisted, but function expressions are NOT hoisted.",
    language: "JavaScript",
    code: `// Function Declaration: FULLY hoisted
console.log(declarationFunc()); // Works!
function declarationFunc() {
  return "I'm a declaration";
}

// Function Expression: NOT hoisted
// console.log(expressionFunc()); // Error!
const expressionFunc = function() {
  return "I'm an expression";
};

// Declaration can be called anywhere
declarationFunc();

// Expression can only be called after assignment
expressionFunc();

// Arrow functions (also expressions): NOT hoisted
// console.log(arrowFunc()); // Error!
const arrowFunc = () => "I'm an arrow";

arrowFunc(); // Works now

// Named function expressions
const namedFunc = function myName() {
  console.log(myName); // Can reference itself
};

namedFunc();
// myName(); // Error! Only accessible inside the function

// Practical example
// Declarations: Use for public API
function publicAPI() {
  return "Can be called anywhere";
}

// Expressions: Use for callbacks
setTimeout(function() {
  console.log("I'm an expression");
}, 1000);
`,
  },
  {
    title: "Variable Hoisting: var vs let vs const",
    description:
      "var is hoisted and initialized as undefined, while let and const are hoisted but not initialized (Temporal Dead Zone).",
    language: "JavaScript",
    code: `// VAR: Hoisted and initialized to undefined
console.log(varExample); // Output: undefined
var varExample = "value";

// LET: Hoisted but NOT initialized (Temporal Dead Zone)
// console.log(letExample); // ReferenceError!
let letExample = "value";

// CONST: Hoisted but NOT initialized (Temporal Dead Zone)
// console.log(constExample); // ReferenceError!
const constExample = "value";

// Temporal Dead Zone (TDZ):
// The period between variable declaration and initialization
// where the variable exists but cannot be accessed

function demonstrateTDZ() {
  console.log(a); // undefined (var is hoisted)
  console.log(b); // ReferenceError! (let is in TDZ)
  console.log(c); // ReferenceError! (const is in TDZ)
  
  var a = "var";
  let b = "let";
  const c = "const";
}

// Technical explanation:
// Creation phase:
//   varExample = undefined (stored)
//   letExample and constExample exist in TDZ (cannot access)

// Execution phase:
//   varExample is undefined until assigned
//   letExample and constExample only accessible after initialization

// Best practice: Always declare variables at the top!
`,
  },
  {
    title: "Function Hoisting with Parameters",
    description:
      "Function parameters are also hoisted and act as local variables.",
    language: "JavaScript",
    code: `// Parameters are hoisted in function context

function example(a, b, c) {
  console.log(a, b, c);
}

example(1, 2, 3); // Output: 1 2 3

// Default parameters
function withDefaults(a, b = 10, c = 20) {
  console.log(a, b, c);
}

withDefaults(1); // Output: 1 10 20
withDefaults(1, 5); // Output: 1 5 20

// Rest parameters
function restParams(a, ...rest) {
  console.log(a, rest);
}

restParams(1, 2, 3, 4); // Output: 1 [2, 3, 4]

// Function with variable declarations
function complex() {
  console.log(x); // undefined (hoisted)
  var x = 10;
  
  console.log(y); // ReferenceError! (TDZ)
  let y = 20;
  
  function inner() {
    console.log(z); // undefined (hoisted)
    var z = 30;
  }
  
  inner();
}

complex();

// Order of hoisting in function:
// 1. Parameters (and their default values)
// 2. Variable declarations (var)
// 3. Function declarations
// 4. Variable assignments (in execution phase)
`,
  },
  {
    title: "Practical Implications of Hoisting",
    description:
      "Understanding hoisting helps avoid common bugs and write better code.",
    language: "JavaScript",
    code: `// ❌ BUG: Using var before declaration
console.log(name); // undefined (not an error!)
var name = "Alice";

// ✅ FIX: Declaration at top
var name;
name = "Alice";

// ❌ BUG: Function called before expression
// myFunc(); // ReferenceError
const myFunc = function() {
  console.log("Hello");
};

// ✅ FIX: Use declaration for functions that need hoisting
function myFunc() {
  console.log("Hello");
}
myFunc();

// ❌ BUG: let/const accessed in TDZ
// console.log(x); // ReferenceError!
let x = 5;

// ✅ FIX: Declare at top of block
let x;
// ... use x ...
x = 5;

// Common interview question
var x = 1;

function test() {
  console.log(x); // undefined (not 1!)
  var x = 2;
}

test();
console.log(x); // 1 (global x unchanged)

// Why? Function has its own 'var x' that's hoisted
// Local x shadows global x

// Best practices:
// 1. Declare variables at top of scope
// 2. Use const by default, let when needed
// 3. Avoid var in modern JavaScript
// 4. Use function declarations for public APIs
// 5. Keep functions close to where they're used

// Modern pattern: Block scope
{
  let blockScoped = "I only exist here";
  const alsoBlockScoped = "Me too";
  console.log(blockScoped); // Works
}
// console.log(blockScoped); // ReferenceError
`,
  },
  {
    title: "Real-World Example: Debugging Hoisting Issues",
    description:
      "Learn to identify and fix common hoisting-related bugs in real code.",
    language: "JavaScript",
    code: `// Bug scenario: Unexpected behavior

var name = "Global";

function showName() {
  console.log(name); // undefined
  var name = "Local";
}

showName();

// Debugging steps:
// 1. Check if var is used (hoisted)
// 2. Look for function scope vs block scope
// 3. Check declaration order

// Example: Loop with var
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 3, 3, 3 (not 0, 1, 2!)

// Why? var is function-scoped, not block-scoped
// All timeouts share the same 'i'

// Fix with let
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 100);
}
// Output: 0, 1, 2

// Why? let is block-scoped
// Each iteration creates a new 'j'

// More complex example
var functions = [];

for (var k = 1; k <= 3; k++) {
  functions.push(function() {
    return k;
  });
}

console.log(functions[0]()); // 3
console.log(functions[1]()); // 3
console.log(functions[2]()); // 3

// Fix: Use IIFE to capture current value
var functionsFixed = [];

for (var m = 1; m <= 3; m++) {
  (function(current) {
    functionsFixed.push(function() {
      return current;
    });
  })(m);
}

console.log(functionsFixed[0]()); // 1
console.log(functionsFixed[1]()); // 2
console.log(functionsFixed[2]()); // 3

// Even better: Use let in modern JavaScript
for (let n = 1; n <= 3; n++) {
  // n is block-scoped, works as expected
}
`,
  },
];

const concepts = [
  {
    icon: "⬆️",
    title: "Hoisting",
    body: "JavaScript moves declarations to the top of their scope during creation phase. Variables and functions are accessible before their declaration.",
  },
  {
    icon: "📋",
    title: "How It Works",
    body: "Creation phase: JavaScript scans for declarations. Execution phase: Code runs normally. Declarations available throughout the scope.",
    isCode: true,
    code: "Creation → Scan & Store\nExecution → Run Code\nResult: Declarations available everywhere",
  },
  {
    icon: "⚠️",
    title: "Temporal Dead Zone",
    body: "Period where let/const are declared but not initialized. Accessing them in TDZ causes ReferenceError.",
  },
  {
    icon: "✅",
    title: "Best Practices",
    body: "Declare at top, use const/let over var, understand function vs block scope to avoid bugs.",
  },
];

export default function HoistingPage() {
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
        <h1 className="text-4xl font-bold mb-3">Hoisting</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Understand how JavaScript moves declarations to the top of their scope.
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