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
    title: "What are ES Modules?",
    description:
      "ES Modules allow you to split your code into separate files and import/export functionality between them.",
    language: "JavaScript",
    code: `// ES MODULES - Import/Export system
// Split code into multiple files for better organization

// Why modules?
// - Better organization (separate concerns)
// - Reusability (use same code in multiple places)
// - Maintainability (easier to update)
// - Avoid global namespace pollution

// Module types:
// 1. ES Modules (ES6+) - Modern standard
// 2. CommonJS (Node.js) - Older, uses require()
// 3. AMD/UMD - Legacy formats

// ES Module syntax:
// export - Make something available to other files
// import - Use something from another file

// Example file structure:
// project/
//   src/
//     utils.js
//     math.js
//     app.js
//     index.html

// In math.js:
// export function add(a, b) {
//   return a + b;
// }
// export const PI = 3.14159;`,
  },
  {
    title: "Exporting from Modules",
    description:
      "Learn different ways to export code from modules.",
    language: "JavaScript",
    code: `// EXPORTING - Make code available to other modules

// File: math.js

// Method 1: Named exports (multiple exports)
// Use for: Functions, constants, classes you want to export

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function multiply(a, b) {
  return a * b;
}

export function divide(a, b) {
  if (b === 0) {
    throw new Error("Can't divide by zero");
  }
  return a / b;
}

// Export constants
export const PI = 3.14159;
export const E = 2.71828;
export const MAX_VALUE = 100;

// Export classes
export class Calculator {
  constructor() {
    this.result = 0;
  }
  
  add(value) {
    this.result += value;
    return this;
  }
  
  subtract(value) {
    this.result -= value;
    return this;
  }
  
  getResult() {
    return this.result;
  }
}

// Method 2: Default export (one per file)
// Use for: Main functionality of the file

export default class Calculator {
  // Main calculator implementation
}

// Method 3: Mixed exports
// Combine named and default exports

// Named exports
export const config = {
  apiUrl: "https://api.example.com",
  timeout: 5000
};

export function init() {
  console.log("Initializing...");
}

// Default export
export default class App {
  constructor() {
    this.config = config;
    init();
  }
}

// Method 4: Export on same line
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;
export { multiply, divide };

// Method 5: Export with alias
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
export { add as addition, subtract as subtraction };

// Method 6: Re-export (barrel export)
// File: index.js
export { add, subtract, multiply, divide } from './math.js';
export { default as Calculator } from './calculator.js';

// Now you can import everything from index.js
// import { add, Calculator } from './index.js';`,
  },
  {
    title: "Importing Modules",
    description:
      "Learn how to import exported code into other files.",
    language: "JavaScript",
    code: `// IMPORTING - Use code from other modules

// File: app.js

// Method 1: Import named exports
import { add, subtract, multiply, PI } from './math.js';

console.log(add(5, 3)); // 8
console.log(subtract(10, 4)); // 6
console.log(multiply(3, 7)); // 21
console.log(PI); // 3.14159

// Method 2: Import with alias
import { add as addition, subtract as subtraction } from './math.js';

console.log(addition(5, 3)); // 8

// Method 3: Import all exports as object
import * as MathUtils from './math.js';

console.log(MathUtils.add(5, 3)); // 8
console.log(MathUtils.PI); // 3.14159

// Method 4: Import default export
import Calculator from './calculator.js';

const calc = new Calculator();
console.log(calc.add(5).getResult()); // 5

// Method 5: Import default and named together
import Calculator, { add, PI } from './math.js';

// Method 6: Import without saving to variable
import './styles.css'; // Just run the module

// Method 7: Dynamic import (returns promise)
async function loadModule() {
  const module = await import('./math.js');
  console.log(module.add(5, 3)); // 8
}

loadModule();

// Real-world example:
// File: utils.js
export function formatDate(date) {
  return date.toLocaleDateString();
}

export function formatCurrency(amount) {
  return '\$' + amount.toFixed(2);
}

export function validateEmail(email) {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
}

// File: app.js
import { formatDate, formatCurrency, validateEmail } from './utils.js';

const date = new Date();
console.log(formatDate(date)); // "1/1/2024"
console.log(formatCurrency(99.99)); // "$99.99"
console.log(validateEmail("test@example.com")); // true

// Import everything
import * as Utils from './utils.js';
console.log(Utils.formatDate(date));

// File: main.js - Complete example
import { add, subtract, multiply, divide } from './math.js';
import { formatDate, formatCurrency } from './utils.js';
import Calculator from './calculator.js';

// Use imported functions
const result = add(10, 5);
console.log(formatCurrency(result));

const calc = new Calculator();
calc.add(100).multiply(2);
console.log(calc.getResult()); // 210`,
  },
  {
    title: "Module Patterns",
    description:
      "Common patterns and best practices for using modules.",
    language: "JavaScript",
    code: `// MODULE PATTERNS

// Pattern 1: Separation of concerns
// Split code by functionality

// File: api.js
const API_URL = "https://api.example.com";

export async function fetchUsers() {
  const response = await fetch(\`\${API_URL}/users\`);
  return response.json();
}

export async function fetchPosts() {
  const response = await fetch(\`\${API_URL}/posts\`);
  return response.json();
}

// File: ui.js
export function showLoading() {
  document.querySelector("#loading").classList.add("active");
}

export function hideLoading() {
  document.querySelector("#loading").classList.remove("active");
}

export function displayUsers(users) {
  const container = document.querySelector("#users");
  container.innerHTML = users.map(user => \`
    <div class="user">\${user.name}</div>
  \`).join("");
}

// File: app.js
import { fetchUsers } from './api.js';
import { showLoading, hideLoading, displayUsers } from './ui.js';

async function init() {
  showLoading();
  
  try {
    const users = await fetchUsers();
    displayUsers(users);
  } catch (error) {
    console.error("Failed to load users:", error);
  } finally {
    hideLoading();
  }
}

init();

// Pattern 2: Barrel exports (index.js)
// File: components/index.js
export { default as Button } from './Button.js';
export { default as Modal } from './Modal.js';
export { default as Input } from './Input.js';

// File: app.js
import { Button, Modal, Input } from './components/index.js';

// Pattern 3: Service layer
// File: services/userService.js
export class UserService {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }
  
  async getUser(id) {
    const response = await fetch(\`\${this.apiUrl}/users/\${id}\`);
    return response.json();
  }
  
  async createUser(data) {
    const response = await fetch(\`\${this.apiUrl}/users\`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.json();
  }
}

// File: services/postService.js
export class PostService {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }
  
  async getPosts(userId) {
    const response = await fetch(\`\${this.apiUrl}/users/\${userId}/posts\`);
    return response.json();
  }
}

// File: app.js
import { UserService } from './services/userService.js';
import { PostService } from './services/postService.js';

const userService = new UserService(API_URL);
const postService = new PostService(API_URL);

// Pattern 4: Configuration
// File: config.js
export const config = {
  apiUrl: process.env.API_URL || "https://api.example.com",
  debug: process.env.DEBUG || false,
  version: "1.0.0"
};

export default config;

// Pattern 5: Side-effect imports
// File: analytics.js
console.log("Analytics initialized");

// File: app.js
import './analytics.js'; // Runs the code, no imports

// Pattern 6: Conditional imports
async function loadFeature(feature) {
  if (feature === 'premium') {
    const module = await import('./premiumFeatures.js');
    module.init();
  } else {
    const module = await import('./basicFeatures.js');
    module.init();
  }
}

// Pattern 7: Circular dependency handling
// File: a.js
import { b } from './b.js';
export const a = { b, value: 'a' };

// File: b.js
import { a } from './a.js';
export const b = { a, value: 'b' };

// Note: Avoid circular dependencies!`,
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
    icon: "📦",
    title: "ES Modules",
    body: "Modern way to organize code into separate files. Import/export functionality.",
  },
  {
    icon: "📤",
    title: "Export",
    body: "Make functions, variables, classes available to other files.",
    isCode: true,
    code: "export function name() {}\nexport const variable = value;\nexport default class Name {}",
  },
  {
    icon: "📥",
    title: "Import",
    body: "Use exported code from other files in your current file.",
    isCode: true,
    code: "import { name } from './file.js';\nimport * as utils from './utils.js';\nimport defaultExport from './file.js';",
  },
  {
    icon: "🎯",
    title: "Benefits",
    body: "Better organization, reusability, maintainability, avoid global pollution.",
  },
];

export default function ESModulesPage() {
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
        <h1 className="text-4xl font-bold mb-3">ES Modules</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Organize code into separate files with import/export.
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