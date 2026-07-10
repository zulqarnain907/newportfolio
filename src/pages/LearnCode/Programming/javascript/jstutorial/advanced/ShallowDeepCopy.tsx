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
    title: "Shallow Copy vs Deep Copy",
    description:
      "Understand the difference between shallow and deep copies of objects and arrays.",
    language: "JavaScript",
    code: `// Shallow Copy vs Deep Copy

const original = {
  name: "Alice",
  age: 25,
  address: {
    city: "NYC",
    country: "USA"
  },
  hobbies: ["reading", "coding"]
};

// SHALLOW COPY - only top-level properties copied
const shallow = { ...original };
const shallow2 = Object.assign({}, original);
const shallow3 = Object.create(Object.getPrototypeOf(original), Object.getOwnPropertyDescriptors(original));

// Modify top-level property
shallow.name = "Bob";
console.log(original.name); // Output: Alice (unchanged)
console.log(shallow.name); // Output: Bob

// Modify nested property - affects BOTH!
shallow.address.city = "LA";
console.log(original.address.city); // Output: LA (changed!)
console.log(shallow.address.city); // Output: LA

// DEEP COPY - recursively copy all nested objects
const deep = JSON.parse(JSON.stringify(original));

// Modify nested property - only deep copy affected
deep.address.city = "SF";
console.log(original.address.city); // Output: LA (unchanged)
console.log(deep.address.city); // Output: SF

// Problem with JSON method:
// - Loses functions
// - Loses undefined values
// - Loses Date objects (becomes string)
// - Loses circular references
`,
  },
  {
    title: "Shallow Copy Methods",
    description:
      "Different ways to create shallow copies of objects and arrays.",
    language: "JavaScript",
    code: `// Shallow copy methods for OBJECTS

const original = { a: 1, b: 2, c: 3 };

// Method 1: Spread operator (modern)
const copy1 = { ...original };

// Method 2: Object.assign()
const copy2 = Object.assign({}, original);

// Method 3: Object.create() with descriptors
const copy3 = Object.create(
  Object.getPrototypeOf(original),
  Object.getOwnPropertyDescriptors(original)
);

// Shallow copy methods for ARRAYS
const originalArr = [1, 2, 3, [4, 5]];

// Method 1: Spread operator
const arrCopy1 = [...originalArr];

// Method 2: Array.from()
const arrCopy2 = Array.from(originalArr);

// Method 3: Array.slice()
const arrCopy3 = originalArr.slice();

// Method 4: Array.concat()
const arrCopy4 = [].concat(originalArr);

// All create shallow copies
arrCopy1[3][0] = 999;
console.log(originalArr[3][0]); // Output: 999 (nested array shared!)

// Demonstration of shallow copy behavior
const user = {
  name: "Alice",
  scores: [90, 85, 88],
  address: { city: "NYC" }
};

const userCopy = { ...user };
userCopy.scores[0] = 100;
userCopy.address.city = "LA";

console.log(user.scores[0]); // Output: 100 (shared array!)
console.log(user.address.city); // Output: LA (shared object!)
`,
  },
  {
    title: "Deep Copy Methods",
    description:
      "Techniques for creating complete deep copies of complex objects.",
    language: "JavaScript",
    code: `// Method 1: JSON.parse(JSON.stringify())
const original = {
  name: "Alice",
  age: 25,
  address: { city: "NYC" },
  hobbies: ["reading", "coding"]
};

const deepCopy1 = JSON.parse(JSON.stringify(original));
deepCopy1.address.city = "LA";
console.log(original.address.city); // Output: NYC (safe!)

// Limitations of JSON method:
// - Functions are lost
const originalWithFunc = {
  name: "Bob",
  greet() { return "Hello"; }
};
const copyFail = JSON.parse(JSON.stringify(originalWithFunc));
console.log(copyFail.greet); // Output: undefined

// Method 2: Structured Clone (modern browsers)
const original2 = {
  date: new Date(),
  map: new Map([["key", "value"]]),
  set: new Set([1, 2, 3]),
  regex: /pattern/g,
  arrayBuffer: new ArrayBuffer(8)
};

const deepCopy2 = structuredClone(original2);
console.log(deepCopy2.date instanceof Date); // true
console.log(deepCopy2.map instanceof Map); // true

// Method 3: Custom recursive function
function deepClone(obj, visited = new WeakMap()) {
  // Handle null and primitives
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  
  // Handle circular references
  if (visited.has(obj)) {
    return visited.get(obj);
  }
  
  // Handle Date
  if (obj instanceof Date) {
    return new Date(obj);
  }
  
  // Handle RegExp
  if (obj instanceof RegExp) {
    return new RegExp(obj);
  }
  
  // Handle Array
  if (Array.isArray(obj)) {
    const copy = [];
    visited.set(obj, copy);
    copy.push(...obj.map(item => deepClone(item, visited)));
    return copy;
  }
  
  // Handle Object
  const copy = {};
  visited.set(obj, copy);
  
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      copy[key] = deepClone(obj[key], visited);
    }
  }
  
  return copy;
}

const original3 = { a: 1, b: { c: 2 } };
const deepCopy3 = deepClone(original3);
deepCopy3.b.c = 999;
console.log(original3.b.c); // Output: 2 (safe!)
`,
  },
  {
    title: "Pass by Value vs Pass by Reference",
    description:
      "Understanding how JavaScript passes data to functions.",
    language: "JavaScript",
    code: `// PASS BY VALUE - primitives
let num1 = 10;
let num2 = num1; // Copy of value

num2 = 20;
console.log(num1); // Output: 10 (unchanged)
console.log(num2); // Output: 20

// Primitives: number, string, boolean, null, undefined, symbol, bigInt

// PASS BY REFERENCE - objects
const obj1 = { name: "Alice" };
const obj2 = obj1; // Copy of reference

obj2.name = "Bob";
console.log(obj1.name); // Output: Bob (changed!)
console.log(obj2.name); // Output: Bob

// Both point to SAME object in memory

// Example with arrays
const arr1 = [1, 2, 3];
const arr2 = arr1;

arr2.push(4);
console.log(arr1); // Output: [1, 2, 3, 4] (changed!)
console.log(arr2); // Output: [1, 2, 3, 4]

// Function parameters
function modifyPrimitive(x) {
  x = 100; // Changes local copy
  console.log("Inside:", x); // 100
}

let originalNum = 10;
modifyPrimitive(originalNum);
console.log("Outside:", originalNum); // Output: 10 (unchanged)

function modifyObject(obj) {
  obj.name = "Changed"; // Changes original object!
  console.log("Inside:", obj.name); // Changed
}

const originalObj = { name: "Alice" };
modifyObject(originalObj);
console.log("Outside:", originalObj.name); // Output: Changed

// Key insight: Functions receive copies of references
// Not copies of the objects themselves!
`,
  },
  {
    title: "Practical Examples and Best Practices",
    description:
      "When to copy and when not to copy, with practical examples.",
    language: "JavaScript",
    code: `// Example 1: React State Updates (shallow copy)
const [state, setState] = React.useState({
  user: { name: "Alice" },
  items: [1, 2, 3]
});

// ✅ Correct: Create new object
setState(prev => ({ ...prev, user: { ...prev.user, name: "Bob" } }));

// ❌ Wrong: Mutate state
// state.user.name = "Bob"; // Don't do this!

// Example 2: Immutable Array Operations
const numbers = [1, 2, 3, 4, 5];

// ✅ Create new arrays (immutable)
const doubled = numbers.map(x => x * 2);
const filtered = numbers.filter(x => x > 2);
const newArray = [...numbers, 6]; // Add element

// ❌ Mutate original
// numbers.push(6); // Don't do this!

// Example 3: When to deep copy
const config = {
  theme: "dark",
  settings: {
    fontSize: 14,
    notifications: true
  }
};

// When you need to preserve original
const originalConfig = config;
const workingCopy = JSON.parse(JSON.stringify(config));

workingCopy.settings.fontSize = 16;
console.log(originalConfig.settings.fontSize); // 14 (safe)
console.log(workingCopy.settings.fontSize); // 16

// Example 4: Performance consideration
const largeArray = Array(10000).fill({ value: 0 });

// ❌ Bad: Deep copy every time
// const copy = JSON.parse(JSON.stringify(largeArray));

// ✅ Good: Shallow copy if nested objects don't change
const shallowCopy = [...largeArray];

// Example 5: Circular references
const a = { name: "A" };
const b = { name: "B" };
a.ref = b;
b.ref = a; // Circular reference!

// JSON.stringify fails
// JSON.stringify(a); // TypeError: Converting circular structure to JSON

// structuredClone handles it
const copy = structuredClone(a);
console.log(copy.name); // A
console.log(copy.ref.name); // B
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
    icon: "📋",
    title: "Shallow Copy",
    body: "Copies only top-level properties. Nested objects/arrays are still shared. Use spread operator or Object.assign().",
  },
  {
    icon: "📚",
    title: "Deep Copy",
    body: "Recursively copies all nested objects. Completely independent. Use JSON methods or structuredClone().",
    isCode: true,
    code: "Shallow: {...obj}\nDeep: structuredClone(obj)",
  },
  {
    icon: "🔗",
    title: "Pass by Reference",
    body: "Objects are passed by reference. Functions can modify original objects. Primitives are passed by value.",
  },
  {
    icon: "⚠️",
    title: "Gotchas",
    body: "JSON.stringify loses functions, Dates, undefined. Use structuredClone() or custom recursive clone for complex objects.",
  },
];

export default function ShallowDeepCopyPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-orange-600 to-red-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Advanced Concepts
        </span>
        <h1 className="text-4xl font-bold mb-3">Shallow vs Deep Copy</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Understanding object copying and data passing in JavaScript.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-100 text-orange-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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