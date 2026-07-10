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
    title: "What is Strict Mode?",
    description:
      "Strict mode is a way to opt into a restricted variant of JavaScript that eliminates some silent errors.",
    language: "JavaScript",
    code: `// STRICT MODE - Safer JavaScript with better error checking
// Use 'use strict'; to enable

// Without strict mode:
// - Silent errors that fail without warning
// - Allows syntax that's prone to mistakes
// - Legacy features that might cause issues

// With strict mode:
// - Converts silent errors to visible errors
// - Prevents unsafe actions
// - Disables confusing features
// - Better performance in some browsers

// How to enable:
// 1. For entire file (top of file)
'use strict';

// 2. For specific function
function myFunction() {
  'use strict';
  // Code here is in strict mode
}

// Note: ES6 modules and classes automatically use strict mode
// You don't need 'use strict' in modules

// What strict mode prevents:
// 1. Using undeclared variables
// 2. Assigning to read-only properties
// 3. Deleting variables, functions, arguments
// 4. Duplicate parameter names
// 5. Octal literals (like 0755)
// 6. With statement
// 7. this in functions pointing to global object`,
  },
  {
    title: "Strict Mode Rules",
    description:
      "Understanding the rules and restrictions of strict mode.",
    language: "JavaScript",
    code: `// STRICT MODE RULES

// ❌ WITHOUT STRICT MODE (silent errors)
// Accidentally create global variable
function createUser() {
  name = "Alice"; // Creates global variable!
}

createUser();
console.log(name); // "Alice" (bad!)

// ✅ WITH STRICT MODE (visible error)
'use strict';

function createUser() {
  name = "Alice"; // ReferenceError: name is not defined
}

// ❌ Assign to read-only property
'use strict';
const obj = {};
Object.defineProperty(obj, 'x', { value: 1, writable: false });
obj.x = 2; // TypeError: Cannot assign to read only property

// ❌ Delete variables, functions, or arguments
'use strict';
var x = 1;
delete x; // SyntaxError: Delete of an unqualified identifier

function greet() {}
delete greet; // SyntaxError

// ❌ Duplicate parameter names
// 'use strict';
// function add(a, a) { // SyntaxError: Duplicate parameter name
//   return a + a;
// }

// ❌ Octal literals
'use strict';
var num = 0755; // SyntaxError: Octal literals are not allowed
// Use 0o755 instead for octal

// ❌ With statement
'use strict';
// with (document) { // SyntaxError: Strict mode code may not include a with statement
//   write("Hello");
// }

// ❌ this in functions
'use strict';
function showThis() {
  console.log(this); // undefined (not window)
}

showThis(); // undefined

// Without strict mode, this would be window object

// ✅ Assignment to non-writable global variable
'use strict';
var undefined = 5; // TypeError: Assignment to constant variable
var Infinity = 10; // TypeError
var NaN = 0; // TypeError

// ✅ eval creates separate scope
'use strict';
eval('var x = 1');
console.log(x); // ReferenceError: x is not defined

// Without strict mode, x would be accessible

// ✅ Arguments object improvements
'use strict';
function add(a, b) {
  arguments[0] = 10; // Changes a
  arguments[1] = 20; // Changes b
  
  console.log(a); // 10
  console.log(b); // 20
}

// In strict mode, arguments object is linked to parameters`,
  },
  {
    title: "Strict Mode Best Practices",
    description:
      "Best practices for using strict mode in your code.",
    language: "JavaScript",
    code: `// STRICT MODE BEST PRACTICES

// Practice 1: Always use strict mode in new code
// Modern JavaScript (ES6+) automatically uses strict mode in:
// - Classes
// - ES6 Modules
// - Arrow functions in modules

// If using regular scripts, add at top:
'use strict';

// Practice 2: Use strict mode in functions (when needed)
function legacyFunction() {
  // If this function needs to work with old code
  // don't use strict mode here
  
  // Or use it only in specific parts
}

// Better: Separate strict and non-strict code
// File: modern-code.js
'use strict';

// All modern code here

// File: legacy-code.js
// Legacy code without strict mode

// Practice 3: What strict mode enables
'use strict';

// 1. Prevents accidental globals
function bad() {
  missingVariable = 5; // ReferenceError
}

// 2. Prevents duplicate keys in objects
const obj = {
  name: 'Alice',
  name: 'Bob' // SyntaxError: Duplicate data property in object literal
};

// 3. Prevents duplicate property names
const obj2 = {
  name: 'Alice',
  age: 25,
  age: 30 // SyntaxError
};

// 4. Safer eval()
eval('var x = 1');
console.log(typeof x); // undefined (not accessible)

// 5. Removes with statement
// with (obj) { ... } // SyntaxError

// Practice 4: Strict mode catches common mistakes

// Forgetting var/let/const
function test() {
  x = 10; // ReferenceError instead of creating global
}

// Typo in variable name
let username = 'Alice';
console.log(usrename); // ReferenceError instead of undefined

// Readonly properties
const num = 1;
num = 2; // TypeError

// Practice 5: Strict mode with functions

// 'this' in functions is undefined
function regularFunc() {
  console.log(this); // undefined in strict mode
}

regularFunc();

// 'this' in functions called with call/apply
function greet() {
  console.log(this.name);
}

const user = { name: 'Alice' };
greet.call(user); // "Alice" (works)

// Practice 6: Strict mode in classes
class Person {
  constructor(name) {
    'use strict'; // Already in strict mode
    this.name = name;
  }
  
  greet() {
    console.log(this.name);
  }
}

// Practice 7: Converting old code to strict mode
// Step 1: Add 'use strict'; at top
// Step 2: Run code and fix errors
// Step 3: Test thoroughly

// Before:
function oldCode() {
  variable = 1; // Created global
  with (document) { write("test"); }
}

// After:
'use strict';

function newCode() {
  let variable = 1; // Local variable
  document.write("test"); // Clear
}

// Practice 8: Strict mode compatibility
// Strict mode is supported in:
// - All modern browsers (IE9+)
// - All modern Node.js versions
// - All modern JavaScript environments

// Safe to use!

// Practice 9: Common strict mode errors and fixes

// Error 1: Undeclared variable
'use strict';
// x = 5; // ReferenceError
// Fix:
let x = 5;

// Error 2: Readonly property
// const obj = {};
// Object.defineProperty(obj, 'x', { value: 1, writable: false });
// obj.x = 2; // TypeError
// Fix: Don't modify readonly properties

// Error 3: Duplicate parameter
// function add(a, a) {} // SyntaxError
// Fix:
function add(a, b) {
  return a + b;
}

// Error 4: Octal literal
// var num = 0755; // SyntaxError
// Fix:
var num = 0o755; // Octal
var num2 = 755; // Decimal`,
  },
  {
    title: "Debugging in Strict Mode",
    description:
      "Using strict mode to catch bugs and improve code quality.",
    language: "JavaScript",
    code: `// DEBUGGING WITH STRICT MODE

'use strict';

// Strict mode helps catch bugs early

// Example 1: Catching typos
function getUserData() {
  let username = 'Alice';
  let email = 'alice@example.com';
  
  // Typo: usrename instead of username
  console.log(usrename); // ReferenceError: usrename is not defined
  // Without strict mode, this would just log undefined
}

// Example 2: Catching assignment errors
const config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000
};

// Try to add new property without declaration
config.newProperty = 'value'; // Works fine

// But can't modify readonly properties
const settings = {};
Object.defineProperty(settings, 'apiUrl', {
  value: 'https://api.example.com',
  writable: false,
  configurable: false
});

settings.apiUrl = 'https://hacked.com'; // TypeError: Cannot assign
// Caught immediately!

// Example 3: Catching duplicate parameters
function calculateTotal(price, tax, price) { // SyntaxError: Duplicate
  return price + tax;
}

// Example 4: Better error messages
function processData(data) {
  'use strict';
  
  // Try to delete variable
  delete data; // SyntaxError in strict mode
  
  // Try to use eval improperly
  eval('var x = 1');
  console.log(x); // ReferenceError: x is not defined
}

// Example 5: Preventing this-related bugs
class UserManager {
  constructor() {
    this.users = [];
  }
  
  addUser(name) {
    // Arrow function preserves this
    setTimeout(() => {
      console.log(this); // UserManager instance
      this.users.push(name);
    }, 100);
  }
  
  // Regular function - this is undefined in strict mode
  badMethod() {
    setTimeout(function() {
      console.log(this); // undefined (not window!)
      // this.users.push('test'); // TypeError: Cannot read property
    }, 100);
  }
}

const manager = new UserManager();
manager.addUser('Alice');
manager.badMethod(); // This will error immediately!

// Example 6: Safer argument handling
function sum(a, b) {
  'use strict';
  
  // Can't modify arguments directly in some cases
  arguments[0] = 10;
  arguments[1] = 20;
  
  // But in strict mode, arguments are linked to parameters
  console.log(a); // 10
  console.log(b); // 20
  
  return a + b;
}

console.log(sum(5, 3)); // 30

// Example 7: No duplicate keys in objects
const user = {
  name: 'Alice',
  age: 25,
  // name: 'Bob', // SyntaxError: Duplicate data property
};

// Example 8: Reserved words cannot be used as variables
// 'use strict';
// var class = 'test'; // SyntaxError
// var import = 'test'; // SyntaxError
// var enum = 'test'; // SyntaxError

// Correct way:
let className = 'test';
let importValue = 'test';

// Example 9: Strict mode debugging tips

// 1. Check for ReferenceError
function test1() {
  undeclaredVar = 1; // ReferenceError
}

// 2. Check for TypeError on readonly properties
const obj = { value: 1 };
Object.defineProperty(obj, 'value', { writable: false });
// obj.value = 2; // TypeError

// 3. Check for SyntaxError on duplicate params
// function test3(a, a) {} // SyntaxError

// 4. Enable strict mode in development
if (process.env.NODE_ENV === 'development') {
  'use strict';
}

// 5. Use linting tools
// ESLint can catch strict mode violations

// Example 10: Migration strategy
// File: app.js

'use strict';

// Wrap legacy code in functions
(function() {
  // Legacy code here without strict mode
})();

// Modern code uses strict mode automatically
class ModernClass {
  constructor() {
    // Already in strict mode
  }
}

// Modern functions
const modernFunc = () => {
  // Already in strict mode
};

// Example 11: Testing in strict mode
function testStrictMode() {
  'use strict';
  
  try {
    // Test for common mistakes
    x = 1; // Should fail
  } catch (error) {
    console.log('Caught error:', error.name);
  }
}

testStrictMode();

// Example 12: Performance benefits
// Strict mode can improve performance:
// 1. Engines can optimize better
// 2. Some operations are faster
// 3. Better scope resolution

// Always use strict mode for production code!`,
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
    icon: "🔒",
    title: "Strict Mode",
    body: "Restricted JavaScript variant. Catches errors, prevents mistakes.",
  },
  {
    icon: "'use strict'",
    title: "Activation",
    body: "Add 'use strict'; at top of file or function. Modules/classes use it automatically.",
    isCode: true,
    code: "'use strict';\n\nfunction example() {\n  'use strict';\n  // Strict mode here\n}",
  },
  {
    icon: "✅",
    title: "Benefits",
    body: "Prevents globals, catches typos, better errors, safer code.",
  },
  {
    icon: "🚫",
    title: "Restrictions",
    body: "No undeclared vars, no duplicate params, no readonly modifications, no eval pollution.",
  },
];

export default function StrictModePage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Modules & Tooling
        </span>
        <h1 className="text-4xl font-bold mb-3">Strict Mode</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Write safer JavaScript with better error checking.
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