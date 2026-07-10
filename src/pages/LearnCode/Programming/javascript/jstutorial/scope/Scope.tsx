import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: "JavaScript";
}

interface Concept {
  icon: string;
  title: string;
  body: string;
  isCode?: boolean;
  code?: string;
}

const examples: CodeExample[] = [
  {
    title: "What is Scope?",
    description:
      "Scope determines where variables are accessible in your code. It's the context in which variables are declared and can be accessed.",
    language: "JavaScript",
    code: `// Scope: Where variables are accessible

// Global Scope
let global = "I'm global";

function myFunction() {
  // Function Scope
  let functionScoped = "I'm function-scoped";
  
  if (true) {
    // Block Scope (let/const only)
    let blockScoped = "I'm block-scoped";
    const alsoBlock = "Me too";
    var notBlock = "I'm still function-scoped!";
    
    console.log(global); // Accessible
    console.log(functionScoped); // Accessible
    console.log(blockScoped); // Accessible
  }
  
  console.log(global); // Accessible
  console.log(functionScoped); // Accessible
  console.log(notBlock); // Accessible (var is function-scoped)
  // console.log(blockScoped); // Error! Not accessible here
}

myFunction();

console.log(global); // Accessible
// console.log(functionScoped); // Error! Not accessible here

// Types of scope:
// 1. Global: Variables declared outside functions
// 2. Function: Variables declared inside functions (var)
// 3. Block: Variables declared in blocks with let/const
`,
  },
  {
    title: "Global Scope",
    description:
      "Variables declared outside any function have global scope and are accessible everywhere.",
    language: "JavaScript",
    code: `// Global Scope
// Variables declared outside functions

var globalVar = "global";
let globalLet = "global let";
const globalConst = "global const";

function test() {
  console.log(globalVar); // Accessible everywhere
  console.log(globalLet); // Accessible everywhere
  console.log(globalConst); // Accessible everywhere
}

test();

// Global variables are attached to window object (browser)
console.log(window.globalVar); // Output: global
console.log(globalThis.globalLet); // Output: global let

// Problem: Global namespace pollution
var name = "Alice";
var age = 25;

// If another script also uses 'name' and 'age', they conflict!
// This is why we use modules and avoid globals

// Good practice: Wrap in IIFE or use modules
(function() {
  let privateVar = "Not global";
  console.log(privateVar);
})();

// console.log(privateVar); // Error! Not global

// Modern JavaScript: Use ES6 modules
// Each file is its own module scope
// export/import for sharing between files
`,
  },
  {
    title: "Function Scope vs Block Scope",
    description:
      "Understand the difference between function scope (var) and block scope (let/const).",
    language: "JavaScript",
    code: `// Function Scope (var)
// var is scoped to the nearest function

function functionScopeExample() {
  var x = 1;
  
  if (true) {
    var x = 2; // Same variable!
    console.log(x); // Output: 2
  }
  
  console.log(x); // Output: 2 (same variable modified)
}

functionScopeExample();

// Block Scope (let/const)
// let/const are scoped to the nearest block {}

function blockScopeExample() {
  let y = 1;
  
  if (true) {
    let y = 2; // Different variable!
    console.log(y); // Output: 2
  }
  
  console.log(y); // Output: 1 (different variable)
}

blockScopeExample();

// Practical example: Loop
for (var i = 0; i < 3; i++) {
  // var is function-scoped
}
console.log(i); // Output: 3 (accessible outside loop!)

for (let j = 0; j < 3; j++) {
  // let is block-scoped
}
// console.log(j); // ReferenceError! Not accessible outside

// Best practice: Use let/const instead of var
// Prevents accidental variable leaks

// Block scope with const
{
  const blockConst = "Only in this block";
  let blockLet = "Also only in this block";
}
// console.log(blockConst); // Error
// console.log(blockLet); // Error
`,
  },
  {
    title: "Scope Chain",
    description:
      "When JavaScript looks for a variable, it searches the current scope, then outer scopes, creating a chain.",
    language: "JavaScript",
    code: `// Scope Chain: Searching for variables

let global = "global variable";

function outer() {
  let outerVar = "outer variable";
  
  function middle() {
    let middleVar = "middle variable";
    
    function inner() {
      let innerVar = "inner variable";
      
      // JavaScript searches in this order:
      // 1. Current scope (inner)
      console.log(innerVar); // Found!
      
      // 2. Outer scope (middle)
      console.log(middleVar); // Found!
      
      // 3. Outer scope (outer)
      console.log(outerVar); // Found!
      
      // 4. Global scope
      console.log(global); // Found!
    }
    
    inner();
  }
  
  middle();
}

outer();

// If not found in any scope: ReferenceError
function test() {
  // console.log(doesNotExist); // ReferenceError!
}

// Scope chain is created during creation phase
// Each context gets a reference to its outer environment

// Lexical Scoping:
// Scope is determined by where functions are written (not called)
function outer2() {
  let x = 10;
  
  function inner2() {
    console.log(x); // Can access x from outer2
  }
  
  return inner2;
}

const fn = outer2();
fn(); // Output: 10

// Even though outer2 has finished, inner2 still has access
`,
  },
  {
    title: "Variable Shadowing",
    description:
      "When a variable in an inner scope has the same name as a variable in an outer scope, it 'shadows' the outer one.",
    language: "JavaScript",
    code: `// Variable Shadowing

let name = "Global Alice";

function greet() {
  let name = "Local Bob";
  console.log(name); // Uses local 'name'
}

greet(); // Output: Local Bob
console.log(name); // Output: Global Alice (unchanged)

// Shadowing in nested functions
function outer() {
  let x = 10;
  
  function middle() {
    let x = 20; // Shadows outer x
    
    function inner() {
      let x = 30; // Shadows middle x
      console.log(x); // Output: 30
    }
    
    inner();
    console.log(x); // Output: 20 (middle's x)
  }
  
  middle();
  console.log(x); // Output: 10 (outer's x)
}

outer();

// Function parameters also create scope
function example(param) {
  let param = 10; // Shadows the parameter!
  console.log(param); // Output: 10
}

example(20);

// Avoiding shadowing
let user = "Alice";

function showUser() {
  const userName = "Bob"; // Use different name
  console.log(userName);
}

// Shadowing is not always bad
// It's useful for temporary calculations
function calculate() {
  let result = 0;
  
  // Shadow with different types
  {
    let result = "processing"; // Different purpose
    console.log(result); // "processing"
  }
  
  console.log(result); // 0 (original unchanged)
  return result;
}

// Best practice: Use descriptive names to avoid accidental shadowing
`,
  },
  {
    title: "Practical Scope Examples",
    description:
      "Real-world examples demonstrating scope concepts and best practices.",
    language: "JavaScript",
    code: `// Example 1: Module pattern
const Counter = (function() {
  let count = 0; // Private variable
  
  return {
    increment: function() {
      count++;
      console.log(count);
    },
    decrement: function() {
      count--;
      console.log(count);
    },
    getCount: function() {
      return count;
    }
  };
})();

// count is not accessible directly
// console.log(count); // ReferenceError
Counter.increment(); // Output: 1
Counter.increment(); // Output: 2

// Example 2: Closures with scope
function createCounter() {
  let count = 0; // Each call gets own count
  
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
}

const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1.increment()); // 1
console.log(counter1.increment()); // 2
console.log(counter2.increment()); // 1 (separate scope!)
console.log(counter2.increment()); // 2

// Example 3: Event listeners and scope
for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 4, 4, 4 (var is function-scoped!)

for (let j = 1; j <= 3; j++) {
  setTimeout(() => console.log(j), 100);
}
// Output: 1, 2, 3 (let is block-scoped!)

// Example 4: Garbage collection
function heavyComputation() {
  const largeData = new Array(1000000).fill("data");
  // Use largeData
  return largeData.length;
}

const result = heavyComputation();
// largeData is eligible for garbage collection
// It's not in global scope

// Example 5: IIFE for private scope
const privateModule = (function() {
  const privateVar = "secret";
  
  return {
    publicMethod: function() {
      return privateVar; // Can access private
    }
  };
})();

console.log(privateModule.publicMethod()); // Output: secret
// console.log(privateModule.privateVar); // undefined
`,
  },
];

const concepts: Concept[] = [
  {
    icon: "🌐",
    title: "Global Scope",
    body: "Variables declared outside functions. Accessible everywhere. Attached to window object in browser.",
    isCode: false,
  },
  {
    icon: "🔧",
    title: "Function Scope",
    body: "Variables declared inside functions with var. Only accessible within that function.",
    isCode: false,
  },
  {
    icon: "📦",
    title: "Block Scope",
    body: "Variables declared in blocks {} with let/const. Only accessible within that block.",
    isCode: false,
  },
  {
    icon: "⛓️",
    title: "Scope Chain",
    body: "JavaScript searches for variables in current scope, then outer scopes. Creates a chain of environments.",
    isCode: false,
  },
];

export default function ScopePage() {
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
        <h1 className="text-4xl font-bold mb-3">Scope</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Understand where variables are accessible in your code.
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