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
    title: "Spread Operator with Arrays",
    description:
      "Spread operator (...) expands an array into individual elements. Useful for copying and merging arrays.",
    language: "JavaScript",
    code: `// Copy an array
const original = [1, 2, 3];
const copy = [...original];

console.log(copy); // Output: [1, 2, 3]
console.log(copy === original); // Output: false (different arrays)

// Merge arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];

console.log(merged); // Output: [1, 2, 3, 4, 5, 6]

// Add elements while merging
const withExtra = [0, ...arr1, 3.5, ...arr2, 7];

console.log(withExtra); // Output: [0, 1, 2, 3, 3.5, 4, 5, 6, 7]

// Spread in function calls
const numbers = [1, 2, 3];
console.log(Math.max(...numbers)); // Output: 3

// Without spread, you'd need apply:
// console.log(Math.max.apply(null, numbers));

// Array literal expansion
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first); // Output: 1
console.log(second); // Output: 2
console.log(rest); // Output: [3, 4, 5]

// Create array from iterable
const str = "Hello";
const chars = [...str];
console.log(chars); // Output: ['H', 'e', 'l', 'l', 'o']
`,
  },
  {
    title: "Spread Operator with Objects",
    description:
      "Spread operator can clone and merge objects. It's commonly used for immutable updates.",
    language: "JavaScript",
    code: `// Clone an object
const original = { name: "Alice", age: 25 };
const clone = { ...original };

console.log(clone); // Output: { name: "Alice", age: 25 }
console.log(clone === original); // Output: false

// Merge objects
const defaults = { theme: "light", lang: "en", notifications: true };
const userPrefs = { theme: "dark", fontSize: 14 };
const config = { ...defaults, ...userPrefs };

console.log(config);
// Output: { theme: "dark", lang: "en", notifications: true, fontSize: 14 }

// Add/override properties
const base = { name: "Bob", age: 30 };
const updated = { ...base, age: 31, city: "NYC" };

console.log(updated); // Output: { name: "Bob", age: 31, city: "NYC" }

// Remove properties (use destructuring)
const { city, ...withoutCity } = updated;
console.log(withoutCity); // Output: { name: "Bob", age: 31 }

// Nested object spread
const user = {
  name: "Alice",
  details: { age: 25, city: "NYC" }
};

const updatedUser = {
  ...user,
  details: { ...user.details, city: "LA" }
};

console.log(updatedUser);
// Output: { name: "Alice", details: { age: 25, city: "LA" } }

// Shallow copy warning - nested objects are still references
const obj = { nested: { value: 1 } };
const shallowCopy = { ...obj };
shallowCopy.nested.value = 2;
console.log(obj.nested.value); // Output: 2 (modified!)
`,
  },
  {
    title: "Spread Operator in Function Calls",
    description:
      "Use spread to pass array elements as individual arguments to functions.",
    language: "JavaScript",
    code: `// Function with multiple parameters
function add(a, b, c) {
  return a + b + c;
}

const numbers = [1, 2, 3];

// Old way
console.log(add.apply(null, numbers)); // Output: 6

// Modern way with spread
console.log(add(...numbers)); // Output: 6

// Spread with additional arguments
console.log(add(0, ...numbers, 4)); // Output: 7 (0 + 1 + 2 + 3 + 4)

// Math functions
const arr = [5, 10, 3, 8, 2];
console.log(Math.max(...arr)); // Output: 10
console.log(Math.min(...arr)); // Output: 2
console.log(Math.min(0, ...arr, 100)); // Output: 0

// Array constructor
const newArray = new Array(...[1, 2, 3]);
console.log(newArray); // Output: [1, 2, 3]

// Combining arrays in function
function concat(arr1, arr2, arr3) {
  return [...arr1, ...arr2, ...arr3];
}

console.log(concat([1, 2], [3, 4], [5, 6]));
// Output: [1, 2, 3, 4, 5, 6]

// Push multiple items
const items = [1, 2];
items.push(...[3, 4, 5]);
console.log(items); // Output: [1, 2, 3, 4, 5]
`,
  },
  {
    title: "Rest vs Spread - The Difference",
    description:
      "Rest and spread use the same syntax (...) but serve opposite purposes. Context determines which one it is.",
    language: "JavaScript",
    code: `// SPREAD: Expand array into individual elements
const arr1 = [1, 2, 3];
const arr2 = [...arr1]; // Spread arr1 into new array
console.log(arr2); // Output: [1, 2, 3]

function sum(a, b, c) {
  return a + b + c;
}
const numbers = [1, 2, 3];
console.log(sum(...numbers)); // Spread numbers as arguments

// REST: Collect elements into array
function multiply(...numbers) {
  // Rest: collect all args into numbers array
  return numbers.reduce((a, b) => a * b, 1);
}

console.log(multiply(2, 3, 4)); // Output: 24

// Side by side comparison
// SPREAD: Used on the RIGHT side (in arrays/objects)
const combined = [...arr1, ...arr2];
const merged = { ...obj1, ...obj2 };

// REST: Used on the LEFT side (in function params)
function example(...args) {
  // args is an array
  console.log(args);
}

// Practical comparison
// SPREAD: Copy array
const original = [1, 2, 3];
const copy = [...original];

// REST: Accept multiple arguments
function anyArgs(...args) {
  return args;
}
console.log(anyArgs(1, 2, 3, 4, 5)); // Output: [1, 2, 3, 4, 5]

// Both in one function
function mergeAndSum(arr1, ...arr2) {
  const merged = [...arr1, ...arr2];
  return merged.reduce((sum, num) => sum + num, 0);
}

console.log(mergeAndSum([1, 2], 3, 4, 5)); // Output: 15
`,
  },
  {
    title: "Common Use Cases for Spread",
    description:
      "Practical patterns and use cases where the spread operator shines.",
    language: "JavaScript",
    code: `// 1. Immutable array updates (React/Redux pattern)
const state = {
  items: [1, 2, 3],
  filter: "all"
};

// Add item
const newState1 = {
  ...state,
  items: [...state.items, 4]
};

// Remove item
const newState2 = {
  ...state,
  items: state.items.filter(item => item !== 2)
};

// Update item
const newState3 = {
  ...state,
  items: state.items.map(item => 
    item === 2 ? 20 : item
  )
};

// 2. Function composition
const pipe = (...fns) => x => 
  fns.reduce((v, f) => f(v), x);

const add1 = x => x + 1;
const double = x => x * 2;
const square = x => x * x;

const composed = pipe(add1, double, square);
console.log(composed(3)); // ((3 + 1) * 2)^2 = 64

// 3. Conditional properties
const createUser = (name, isAdmin = false) => ({
  id: Date.now(),
  name,
  ...(isAdmin && { role: "admin", permissions: ["read", "write", "delete"] })
});

console.log(createUser("Alice"));
// Output: { id: 123, name: "Alice" }

console.log(createUser("Bob", true));
// Output: { id: 456, name: "Bob", role: "admin", permissions: ["read", "write", "delete"] }

// 4. Convert iterables to arrays
const set = new Set([1, 2, 3, 2, 1]);
console.log([...set]); // Output: [1, 2, 3]

const map = new Map([["a", 1], ["b", 2]]);
console.log([...map.keys()]); // Output: ["a", "b"]
console.log([...map.values()]); // Output: [1, 2]

// 5. Array destructuring with rest
const [first, ...rest] = [1, 2, 3, 4, 5];
console.log(first); // Output: 1
console.log(rest); // Output: [2, 3, 4, 5]
`,
  },
  {
    title: "Spread Operator Best Practices",
    description:
      "Learn when and how to use spread operator effectively in your code.",
    language: "JavaScript",
    code: `// ✅ DO: Use for shallow cloning
const original = { a: 1, b: 2 };
const clone = { ...original };

// ✅ DO: Use for merging objects
const defaults = { theme: "light" };
const userPrefs = { fontSize: 14 };
const config = { ...defaults, ...userPrefs };

// ✅ DO: Use for immutable updates
const state = { count: 0, items: [1, 2, 3] };
const newState = {
  ...state,
  count: state.count + 1,
  items: [...state.items, 4]
};

// ✅ DO: Use for function arguments
const nums = [5, 10, 15];
console.log(Math.max(...nums));

// ✅ DO: Use for array concatenation
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2];

// ❌ DON'T: Spread huge arrays (performance)
// Bad: Creates copy of massive array
const huge = [...massiveArray];

// ❌ DON'T: Spread in hot loops
// Bad: Creates new array every iteration
for (let i = 0; i < 1000; i++) {
  const arr = [...originalArray];
}

// ❌ DON'T: Forget about shallow copy
const obj = { nested: { value: 1 } };
const copy = { ...obj };
copy.nested.value = 2; // Modifies original!

// ✅ DO: Deep clone when needed
const deepClone = JSON.parse(JSON.stringify(obj));

// Performance tip: Spread is faster than concat/slice for small arrays
// But for very large arrays, consider the cost of creating copies
`,
  },
];

const concepts = [
  {
    icon: "✨",
    title: "Spread Syntax",
    body: "Spread operator (...) expands iterables into individual elements. Used in arrays, objects, and function calls.",
  },
  {
    icon: "📋",
    title: "Array Spread",
    body: "Copy or merge arrays: const copy = [...arr]. Add elements: [0, ...arr]. Pass as arguments: fn(...arr).",
    isCode: true,
    code: "const copy = [...original];\nconst merged = [...arr1, ...arr2];",
  },
  {
    icon: "🎯",
    title: "Object Spread",
    body: "Clone or merge objects: const copy = {...obj}. Override properties: {...obj, key: newValue}.",
  },
  {
    icon: "⚡",
    title: "Rest vs Spread",
    body: "Same syntax, different context. Rest: collect params (...args). Spread: expand values (...arr).",
  },
];

export default function SpreadOperatorPage() {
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
        <h1 className="text-4xl font-bold mb-3">Spread Operator</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Expand and iterate with the powerful spread syntax in ES6.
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
      </div>
    </div>
  );
}