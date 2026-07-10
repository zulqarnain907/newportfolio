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
    title: "Arrow Function Basic Syntax",
    description:
      "Arrow functions provide a concise syntax for writing function expressions. They use the => arrow notation.",
    language: "JavaScript",
    code: `// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function equivalent
const addArrow = (a, b) => {
  return a + b;
};

// Even shorter with implicit return
const addShort = (a, b) => a + b;

console.log(add(5, 3)); // Output: 8
console.log(addArrow(5, 3)); // Output: 8
console.log(addShort(5, 3)); // Output: 8

// Single parameter - parentheses optional
const square = x => x * x;
console.log(square(5)); // Output: 25

// No parameters - need empty parentheses
const greet = () => "Hello!";
console.log(greet()); // Output: Hello!

// Multiple statements - need curly braces and return
const multiply = (a, b) => {
  const result = a * b;
  return result;
};
console.log(multiply(4, 5)); // Output: 20
`,
  },
  {
    title: "Arrow Functions with Parameters",
    description:
      "Arrow functions handle parameters differently based on the number of parameters.",
    language: "JavaScript",
    code: `// No parameters
const sayHello = () => "Hello!";

// One parameter - parentheses optional
const double = x => x * 2;
const triple = (x) => x * 3;

// Two or more parameters - parentheses required
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;

// Default parameters work the same
const greet = (name = "Guest") => \`Hello, \${name}!\`;
console.log(greet()); // Output: Hello, Guest!
console.log(greet("Alice")); // Output: Hello, Alice!

// Rest parameters
const sum = (...numbers) => numbers.reduce((a, b) => a + b, 0);
console.log(sum(1, 2, 3, 4, 5)); // Output: 15

// Destructuring in parameters
const createUser = ({ name, age }) => ({
  name,
  age,
  isAdult: age >= 18
});

console.log(createUser({ name: "John", age: 25 }));
// Output: { name: 'John', age: 25, isAdult: true }
`,
  },
  {
    title: "Implicit vs Explicit Return",
    description:
      "Arrow functions can return values implicitly (no return keyword) or explicitly (with return keyword).",
    language: "JavaScript",
    code: `// Implicit return - no curly braces
const double = x => x * 2;
const greet = name => \`Hello, \${name}!\`;
const getObject = () => ({ name: "Alice", age: 25 }); // Wrap object in parentheses

console.log(double(5)); // Output: 10
console.log(greet("Bob")); // Output: Hello, Bob!
console.log(getObject()); // Output: { name: 'Alice', age: 25 }

// Explicit return - with curly braces and return keyword
const triple = (x) => {
  return x * 3;
};

const createUser = (name, age) => {
  return {
    name: name,
    age: age,
    isAdult: age >= 18
  };
};

// When to use which?
// Implicit: Simple one-liners
const square = x => x * x;
const isEven = n => n % 2 === 0;

// Explicit: Complex logic
const processUser = user => {
  if (!user.name) {
    throw new Error("Name required");
  }
  return {
    ...user,
    createdAt: new Date().toISOString()
  };
};
`,
  },
  {
    title: "This Keyword in Arrow Functions",
    description:
      "Arrow functions don't have their own 'this' - they inherit it from the enclosing scope. This is different from regular functions.",
    language: "JavaScript",
    code: `// Regular function - has its own 'this'
const person1 = {
  name: "Alice",
  greet: function() {
    console.log("Hello, " + this.name);
  }
};
person1.greet(); // Output: Hello, Alice

// Arrow function - inherits 'this' from outer scope
const person2 = {
  name: "Bob",
  greet: () => {
    console.log("Hello, " + this.name);
  }
};
person2.greet(); // Output: Hello, undefined (this is window)

// Correct use case for arrow functions
const person3 = {
  name: "Charlie",
  hobbies: ["reading", "gaming", "coding"],
  showHobbies: function() {
    // 'this' here is person3
    this.hobbies.forEach(hobby => {
      // Arrow function inherits 'this' from showHobbies
      console.log(this.name + " likes " + hobby);
    });
  }
};
person3.showHobbies();
// Output:
// Charlie likes reading
// Charlie likes gaming
// Charlie likes coding

// setTimeout example
const timer = {
  name: "Timer",
  start: function() {
    setTimeout(() => {
      // Arrow function preserves 'this' from start()
      console.log(this.name + " finished!");
    }, 1000);
  }
};
timer.start(); // Output: Timer finished!
`,
  },
  {
    title: "When NOT to Use Arrow Functions",
    description:
      "Arrow functions are not suitable for all situations. Know when to use regular functions instead.",
    language: "JavaScript",
    code: `// ❌ DON'T use arrow functions as object methods
const calculator = {
  value: 10,
  // Arrow function - 'this' won't refer to calculator
  double: () => this.value * 2, // 'this' is window!
};

// ✅ Use regular function for object methods
const calculator2 = {
  value: 10,
  double: function() {
    return this.value * 2;
  }
};
console.log(calculator2.double()); // Output: 20

// ❌ DON'T use arrow functions for constructors
const Person = (name) => {
  this.name = name;
};
// new Person("Alice"); // Error: Cannot be constructed

// ✅ Use regular function or class
const Person2 = function(name) {
  this.name = name;
};
const alice = new Person2("Alice");
console.log(alice.name); // Output: Alice

// ❌ DON'T use arrow functions when you need 'arguments' object
const sum1 = () => {
  // arguments is not available in arrow functions
  // return Array.from(arguments).reduce(...); // Error
};

// ✅ Use regular function
const sum2 = function() {
  return Array.from(arguments).reduce((a, b) => a + b, 0);
};
console.log(sum2(1, 2, 3, 4)); // Output: 10

// ❌ DON'T use arrow functions for event handlers that need 'this'
const button = {
  clicked: false,
  // Arrow function - 'this' won't refer to button
  handleClick: () => {
    this.clicked = true; // 'this' is window
  }
};

// ✅ Use regular function
const button2 = {
  clicked: false,
  handleClick: function() {
    this.clicked = true; // 'this' is button2
  }
};
`,
  },
  {
    title: "Arrow Functions in Array Methods",
    description:
      "Arrow functions are commonly used with array methods like map, filter, and reduce for cleaner code.",
    language: "JavaScript",
    code: `const numbers = [1, 2, 3, 4, 5];

// Map - transform each element
const doubled = numbers.map(x => x * 2);
console.log(doubled); // Output: [2, 4, 6, 8, 10]

// Filter - keep elements that match condition
const evens = numbers.filter(x => x % 2 === 0);
console.log(evens); // Output: [2, 4]

// Reduce - accumulate values
const sum = numbers.reduce((acc, x) => acc + x, 0);
console.log(sum); // Output: 15

// Find - get first matching element
const found = numbers.find(x => x > 3);
console.log(found); // Output: 4

// Sort - sort elements
const sorted = [...numbers].sort((a, b) => b - a);
console.log(sorted); // Output: [5, 4, 3, 2, 1]

// Complex example: Process array of objects
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 }
];

const names = users
  .filter(user => user.age >= 30)
  .map(user => user.name.toUpperCase());

console.log(names); // Output: ['BOB', 'CHARLIE']

// Chaining multiple operations
const result = numbers
  .filter(x => x > 2)
  .map(x => x * 2)
  .reduce((acc, x) => acc + x, 0);
console.log(result); // Output: 24 (3*2 + 4*2 + 5*2 = 24)
`,
  },
  {
    title: "Arrow Function Best Practices",
    description:
      "Learn the best practices and common patterns for using arrow functions effectively.",
    language: "JavaScript",
    code: `// ✅ DO: Use for callbacks and short functions
[1, 2, 3].map(x => x * 2);
[1, 2, 3].filter(x => x > 1);
setTimeout(() => console.log("Hi"), 1000);

// ✅ DO: Use for concise one-liners
const isPositive = x => x > 0;
const square = x => x * x;
const greet = name => \`Hello, \${name}!\`;

// ✅ DO: Use when you need to preserve 'this'
document.addEventListener('click', () => {
  // 'this' refers to outer scope
  this.doSomething();
});

// ❌ DON'T: Use for object methods
const obj = {
  // Bad: 'this' won't work
  greet: () => this.name,
  // Good: use regular function
  greet2: function() {
    return this.name;
  }
};

// ❌ DON'T: Over-nest arrow functions
// Bad
const result = data.map(item => ({
  value: item.value,
  label: item.label,
  active: item.active
}));

// Good: Extract to separate function
const formatItem = (item) => ({
  value: item.value,
  label: item.label,
  active: item.active
});

const result2 = data.map(formatItem);

// ✅ DO: Use parentheses for implicit object return
const createUser = (name, age) => ({ name, age, isAdult: age >= 18 });
console.log(createUser("Alice", 25));
`,
  },
];

const concepts = [
  {
    icon: "➡️",
    title: "Arrow Syntax",
    body: "Arrow functions use => syntax. Shorter than regular functions: (params) => expression. Implicit return for single expressions.",
  },
  {
    icon: "📝",
    title: "Concise Syntax",
    body: "Remove 'function' keyword, add =>. Single param: no parentheses needed. Single expression: implicit return without return keyword.",
    isCode: true,
    code: "const add = (a, b) => a + b;\nconst square = x => x * x;",
  },
  {
    icon: "🔗",
    title: "Lexical 'this'",
    body: "Arrow functions don't have their own 'this'. They inherit it from the enclosing scope. Perfect for callbacks where you need to preserve context.",
  },
  {
    icon: "⚠️",
    title: "When Not to Use",
    body: "Avoid for object methods (wrong 'this'), constructors (can't use new), or when you need arguments object.",
  },
];

export default function ArrowFunctionsPage() {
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
          Functions
        </span>
        <h1 className="text-4xl font-bold mb-3">Arrow Functions</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Modern, concise syntax for writing functions introduced in ES6.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center">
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
                  className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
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

        <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Quick Reference
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-purple-50 text-purple-800 font-semibold">
                  <th className="px-4 py-3 rounded-tl-xl">Feature</th>
                  <th className="px-4 py-3">Arrow Function</th>
                  <th className="px-4 py-3 rounded-tr-xl">Regular Function</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  {
                    feature: "Syntax",
                    arrow: "const fn = () => {}",
                    regular: "function fn() {}",
                  },
                  {
                    feature: "Hoisting",
                    arrow: "Not hoisted",
                    regular: "Hoisted",
                  },
                  {
                    feature: "this binding",
                    arrow: "Inherits from scope",
                    regular: "Own this",
                  },
                  {
                    feature: "arguments",
                    arrow: "Not available",
                    regular: "Available",
                  },
                  {
                    feature: "new keyword",
                    arrow: "Cannot use",
                    regular: "Can use",
                  },
                ].map((row) => (
                  <tr key={row.feature} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-semibold text-gray-700 text-xs">
                      {row.feature}
                    </td>
                    <td className="px-4 py-3 font-mono text-purple-700 text-xs">
                      {row.arrow}
                    </td>
                    <td className="px-4 py-3 font-mono text-gray-500 text-xs">
                      {row.regular}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}