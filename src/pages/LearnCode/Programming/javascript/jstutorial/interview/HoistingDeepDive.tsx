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
    title: "Hoisting Deep Dive",
    description:
      "Understand how JavaScript hoists variables and functions during compilation.",
    language: "JavaScript",
    code: `// HOISTING - JavaScript moves declarations to top of scope
// Happens during compilation phase

// What is hoisting?
// - JavaScript engine scans code before execution
// - Moves declarations to top of scope
// - Only declarations, not initializations

// Two types:
// 1. Variable hoisting (var)
// 2. Function hoisting

// Example 1: Variable hoisting
console.log(name);  // undefined (not error!)
var name = "Alice";
console.log(name);  // "Alice"

// What happens:
// JavaScript interprets as:
// var name;        // Declaration hoisted
// console.log(name);  // undefined
// name = "Alice";   // Assignment stays here
// console.log(name);  // "Alice"

// Example 2: Function hoisting
greet();  // Works! Function hoisted

function greet() {
  console.log("Hello!");
}

// What happens:
// JavaScript interprets as:
// function greet() {  // Entire function hoisted!
//   console.log("Hello!");
// }
// greet();  // Works!

// Example 3: let and const (not hoisted the same way)
console.log(age);  // ReferenceError!
let age = 25;

// Temporal Dead Zone (TDZ):
// - let/const declarations are hoisted
// - But not initialized
// - Accessing before declaration = ReferenceError

// What happens:
// let age;        // Hoisted but in TDZ
// console.log(age);  // Error! Can't access in TDZ
// age = 25;       // Assignment
// console.log(age);  // 25

// Example 4: Function expressions
sayHello();  // TypeError: sayHello is not a function

var sayHello = function() {
  console.log("Hello!");
};

// What happens:
// var sayHello;    // Declaration hoisted (undefined)
// sayHello();      // TypeError (undefined is not function)
// sayHello = function() { ... };  // Assignment

// Example 5: const variables
console.log PI);  // ReferenceError
const PI = 3.14159;

// Same TDZ behavior as let

// Example 6: Function declarations vs expressions

// Declaration - hoisted
add(5, 3);  // Works!

function add(a, b) {
  return a + b;
}

// Expression - not fully hoisted
multiply(5, 3);  // TypeError

var multiply = function(a, b) {
  return a * b;
};

// Example 7: Function declaration order
// Order doesn't matter for function declarations!
cat();  // Works
dog();  // Works

function cat() {
  console.log("Meow!");
}

function dog() {
  console.log("Woof!");
}

// Example 8: Hoisting in different scopes
var global = "global";

function test() {
  var local = "local";
  console.log(global);  // "global" (hoisted from global scope)
  console.log(local);   // "local"
}

// What happens:
// var global;      // Hoisted to global scope
// global = "global";
// function test() {
//   var local;     // Hoisted to function scope
//   console.log(global);
//   local = "local";
//   console.log(local);
// }

// Example 9: Block scope hoisting
if (true) {
  let blockScoped = "block";
  console.log(blockScoped);  // "block"
}

// console.log(blockScoped);  // ReferenceError

// Example 10: Multiple declarations
var x = 1;
var x = 2;  // OK (var can be redeclared)

let y = 1;
// let y = 2;  // SyntaxError (let can't be redeclared)

// Example 11: Function hoisting priority
// Function declarations are hoisted before variables

var greet2 = "Hello";

function greet2() {
  console.log("Greet function");
}

console.log(typeof greet2);  // "function"
// Function declaration takes precedence!

// Example 12: Hoisting with classes
// Classes are NOT hoisted like functions!

// try {
//   const person = new Person("Alice");  // ReferenceError
//   
//   class Person {
//     constructor(name) {
//       this.name = name;
//     }
//   }
// }

// Correct way:
class Person {
  constructor(name) {
    this.name = name;
  }
}

const person = new Person("Alice");  // Works

// Example 13: Understanding the mechanics
// JavaScript execution phases:

// Phase 1: Creation (compilation)
// - Create scope chain
// - Find declarations
// - Hoist declarations to top of scope
// - Initialize variables (undefined for var, TDZ for let/const)

// Phase 2: Execution (runtime)
// - Execute code line by line
// - Assign values to variables
// - Call functions

// Example 14: Practical implications
function example() {
  // Declaration hoisted
  console.log(a);  // undefined
  var a = 5;
  
  // Declaration hoisted but in TDZ
  // console.log(b);  // ReferenceError
  let b = 10;
  
  // Function hoisted
  console.log(typeof fn);  // "function"
  fn();
  
  function fn() {
    console.log("Function works!");
  }
  
  // Function expression not hoisted
  // console.log(fn2);  // undefined
  // fn2();  // TypeError
  var fn2 = function() {
    console.log("Function expression");
  };
}

// Example 15: Common mistakes
// Mistake 1: Using var before declaration
console.log(x);  // undefined
var x = 10;

// Mistake 2: Using let/const before declaration
// console.log(y);  // ReferenceError
// let y = 20;

// Mistake 3: Calling function expression early
// greet3();  // TypeError
// var greet3 = () => console.log("Hi");

// Mistake 4: Assuming class hoisting works like functions
// new MyClass();  // ReferenceError
// class MyClass {}
`,
  },
  {
    title: "Hoisting Examples and Edge Cases",
    description:
      "Explore edge cases and common misconceptions about hoisting.",
    language: "JavaScript",
    code: `// HOISTING EXAMPLES AND EDGE CASES

// Example 1: Function declaration overwriting variable
var test = "variable";

function test() {
  console.log("function");
}

test();  // TypeError: test is not a function
// Function declaration hoisted first, then overwritten by "variable"

// Example 2: Conditional function declarations
if (true) {
  function example() {
    return "conditional";
  }
}

// Be careful: Different browsers may handle this differently!

// Example 3: Nested function hoisting
function outer() {
  inner();
  
  function inner() {
    console.log("Inner function");
    
    nested();
    
    function nested() {
      console.log("Nested function");
    }
  }
}

outer();
// All functions hoisted within their respective scopes

// Example 4: Arrow functions (not hoisted)
// console.log(arrow);  // ReferenceError
// const arrow = () => console.log("Arrow");

// Example 5: Function in arrow
const arrowFunc = function() {
  console.log("Function expression");
};

// Example 6: Multiple function declarations
function double(x) {
  return x * 2;
}

function double(x) {
  return x * 3;  // This one wins!
}

console.log(double(5));  // 15

// Last declaration overwrites previous ones

// Example 7: Hoisting in loops
for (var i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 100);
}
// Logs: 5, 5, 5, 5, 5
// Because var is function-scoped, not block-scoped

// With let (block-scoped):
for (let j = 0; j < 5; j++) {
  setTimeout(() => console.log(j), 100);
}
// Logs: 0, 1, 2, 3, 4
// Each iteration has its own j

// Example 8: Hoisting with parameters
function hoistParams(a, b) {
  console.log(x);  // undefined
  var x = 10;
  
  console.log(a);  // 1
  console.log(b);  // undefined
}

hoistParams(1, 2);

// Parameters are like variables, they're initialized with arguments

// Example 9: The typeof trick
// Safe way to check if function exists:
if (typeof sayIt === "function") {
  sayIt();
}

function sayIt() {
  console.log("Safe call!");
}

// Example 10: Function hoisting in different environments

// Browser:
greeting();

function greeting() {
  console.log("Hello");
}

// Node.js (module):
// greeting();  // ReferenceError in module scope
// const greeting = () => console.log("Hello");

// Modules have different scoping rules

// Example 11: IIFE (Immediately Invoked Function Expression)
// Common pattern to avoid hoisting issues

const result = (function() {
  var privateVar = "private";
  
  return {
    getPrivate() {
      return privateVar;
    }
  };
})();

console.log(result.getPrivate());  // "private"
// console.log(privateVar);  // ReferenceError

// Example 12: Hoisting demonstration
function demonstrateHoisting() {
  // Step 1: During compilation
  // - var num is hoisted (undefined)
  // - Function multiply is hoisted
  
  // Step 2: During execution
  console.log(num);  // undefined (hoisted but not initialized)
  
  var num = 5;
  
  console.log(multiply(2, 3));  // 6 (fully hoisted)
  
  function multiply(x, y) {
    return x * y;
  }
}

// Example 13: Practical best practice
// 1. Always declare variables at top of function
function bestPractice() {
  var declaredFirst = 1;
  let alsoFirst = 2;
  const first3 = 3;
  
  // Use variables here
  console.log(declaredFirst + alsoFirst + first3);
}

// 2. Use let/const instead of var
// 3. Declare functions before calling them
// 4. Use strict mode

"use strict";

// Example 14: How to avoid TDZ issues
// Declare and initialize at same time

function avoidTDZ() {
  // Good:
  let value = initializeValue();
  
  // Bad:
  // console.log(value);  // TDZ!
  // let value = initializeValue();
  
  // Good:
  const PI2 = 3.14159;
  
  // Bad:
  // console.log(PI2);  // TDZ!
  // const PI2 = 3.14159;
}

// Example 15: Hoisting summary

// Hoisted:
// ✓ var declarations
// ✓ function declarations
// ✓ function parameters
// ✓ function names

// NOT hoisted:
// ✗ let declarations (in TDZ)
// ✗ const declarations (in TDZ)
// ✗ function expressions
// ✗ arrow functions
// ✗ class declarations
// ✗ Import/export statements

// Memory tip:
// "var gets undefined, let/const get angry"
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
    icon: "⬆️",
    title: "Hoisting",
    body: "JavaScript moves declarations to top of scope during compilation.",
  },
  {
    icon: "📦",
    title: "Variable Hoisting",
    body: "var gets undefined, let/const stay in TDZ until declaration.",
    isCode: true,
    code: "console.log(x);  // undefined (var)\nconsole.log(y);  // TDZ error (let)\nvar x = 1;\nlet y = 2;",
  },
  {
    icon: "⚡",
    title: "Function Hoisting",
    body: "Function declarations fully hoisted. Expressions not hoisted.",
  },
  {
    icon: "⏱️",
    title: "TDZ",
    body: "Temporal Dead Zone - Period between scope start and declaration.",
  },
];

export default function HoistingDeepDivePage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-yellow-600 to-orange-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Interview Preparation
        </span>
        <h1 className="text-4xl font-bold mb-3">Hoisting Deep Dive</h1>
        <p className="text-yellow-200 text-base max-w-xl mx-auto leading-relaxed">
          Understand how JavaScript hoists variables and functions.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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