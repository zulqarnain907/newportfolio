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
    title: "Understanding Pass by Value",
    description:
      "Primitive data types are passed by value - a copy of the value is created.",
    language: "JavaScript",
    code: `// PASS BY VALUE - Primitives
// When you assign a primitive, you copy the VALUE

let a = 10;
let b = a; // Copy of value 10

b = 20;
console.log(a); // Output: 10 (unchanged)
console.log(b); // Output: 20

// Works for all primitives: string, number, boolean, null, undefined, symbol, bigInt

// String example
let str1 = "Hello";
let str2 = str1;

str2 = "World";
console.log(str1); // Output: Hello
console.log(str2); // Output: World

// Boolean example
let flag1 = true;
let flag2 = flag1;

flag2 = false;
console.log(flag1); // Output: true
console.log(flag2); // Output: false

// In functions - primitives
function changeValue(x) {
  x = 100; // Changes local copy only
  console.log("Inside function:", x); // 100
}

let original = 50;
changeValue(original);
console.log("Outside function:", original); // Output: 50 (unchanged!)
`,
  },
  {
    title: "Understanding Pass by Reference",
    description:
      "Objects and arrays are passed by reference - the reference/memory address is copied.",
    language: "JavaScript",
    code: `// PASS BY REFERENCE - Objects and Arrays
// When you assign an object, you copy the REFERENCE, not the object itself

const obj1 = { name: "Alice", age: 25 };
const obj2 = obj1; // Copy of reference

obj2.name = "Bob";
console.log(obj1.name); // Output: Bob (changed!)
console.log(obj2.name); // Output: Bob

// Both variables point to the SAME object in memory

// Array example
const arr1 = [1, 2, 3];
const arr2 = arr1; // Copy of reference

arr2.push(4);
console.log(arr1); // Output: [1, 2, 3, 4] (changed!)
console.log(arr2); // Output: [1, 2, 3, 4]

// In functions - objects
function modifyObject(person) {
  person.name = "Changed"; // Modifies original object!
  console.log("Inside:", person.name); // Changed
}

const originalPerson = { name: "Alice" };
modifyObject(originalPerson);
console.log("Outside:", originalPerson.name); // Output: Changed

// Key concept: The reference is passed by value
// Both variables contain a copy of the same reference
`,
  },
  {
    title: "Comparison and Equality",
    description:
      "Understanding how to compare primitives vs objects in JavaScript.",
    language: "JavaScript",
    code: `// Primitive comparison - compares VALUES
let x = 10;
let y = 10;
console.log(x === y); // Output: true (same value)

let str1 = "hello";
let str2 = "hello";
console.log(str1 === str2); // Output: true

// Object comparison - compares REFERENCES
const obj1 = { name: "Alice" };
const obj2 = { name: "Alice" };
console.log(obj1 === obj2); // Output: false (different objects)

const obj3 = obj1;
console.log(obj1 === obj3); // Output: true (same reference!)

// Array comparison
const arr1 = [1, 2, 3];
const arr2 = [1, 2, 3];
const arr3 = arr1;

console.log(arr1 === arr2); // Output: false
console.log(arr1 === arr3); // Output: true

// Comparing object content - must compare properties
function isEqual(obj1, obj2) {
  if (obj1 === obj2) return true;
  
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') {
    return false;
  }
  
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);
  
  if (keys1.length !== keys2.length) return false;
  
  return keys1.every(key => obj1[key] === obj2[key]);
}

console.log(isEqual({ a: 1, b: 2 }, { a: 1, b: 2 })); // true
console.log(isEqual(obj1, obj2)); // false

// Deep equality check
function isDeepEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

console.log(isDeepEqual({ name: "Alice" }, { name: "Alice" })); // true
`,
  },
  {
    title: "Practical Implications",
    description:
      "Real-world scenarios where understanding pass by value/reference matters.",
    language: "JavaScript",
    code: `// Scenario 1: Function side effects
const user = { name: "Alice", age: 25 };

// BAD: Function modifies original
function incrementAge(person) {
  person.age++;
}
incrementAge(user);
console.log(user.age); // Output: 26 (modified!)

// GOOD: Create new object
function incrementAgePure(person) {
  return { ...person, age: person.age + 1 };
}
const newUser = incrementAgePure(user);
console.log(user.age); // Output: 26 (unchanged)
console.log(newUser.age); // Output: 27

// Scenario 2: Caching and memoization
const cache = {};

function getData(key) {
  if (cache[key]) {
    return cache[key]; // Return cached reference
  }
  
  const data = { key, value: Math.random() };
  cache[key] = data; // Store reference
  return data;
}

const data1 = getData("A");
const data2 = getData("A");
console.log(data1 === data2); // Output: true (same reference!)

// Scenario 3: Array methods
const numbers = [1, 2, 3, 4, 5];

// Methods that mutate (avoid in functional programming)
// numbers.push(6);
// numbers.pop();
// numbers.shift();
// numbers.unshift(0);
// numbers.splice(1, 1);

// Methods that return new arrays (safe)
const doubled = numbers.map(x => x * 2);
const filtered = numbers.filter(x => x > 2);
const combined = [...numbers, 6];

console.log(numbers); // Output: [1, 2, 3, 4, 5] (unchanged)
`,
  },
  {
    title: "Common Pitfalls and Solutions",
    description:
      "Avoid common mistakes related to pass by value and reference.",
    language: "JavaScript",
    code: `// PITFALL 1: Accidental mutation
const config = {
  theme: "dark",
  settings: {
    fontSize: 14
  }
};

const configCopy = { ...config };
configCopy.theme = "light"; // OK
configCopy.settings.fontSize = 16; // Also changes original!

console.log(config.settings.fontSize); // Output: 16

// SOLUTION: Deep copy when needed
const configDeepCopy = JSON.parse(JSON.stringify(config));
configDeepCopy.settings.fontSize = 18;
console.log(config.settings.fontSize); // Output: 16 (safe)

// PITFALL 2: Comparing objects
const a = { value: 1 };
const b = { value: 1 };

if (a === b) {
  console.log("Equal"); // Won't execute
}

// SOLUTION: Compare values or references
console.log(a.value === b.value); // Output: true (same value)

// PITFALL 3: Function parameters
const originalArray = [1, 2, 3];

function addItem(arr) {
  arr = [...arr, 4]; // Creates new array, but doesn't modify original reference
  return arr;
}

const newArr = addItem(originalArray);
console.log(originalArray); // Output: [1, 2, 3] (safe!)
console.log(newArr); // Output: [1, 2, 3, 4]

// PITFALL 4: Losing reference
let person = { name: "Alice" };
let anotherPerson = person;

person = { name: "Bob" }; // Creates new object
console.log(anotherPerson.name); // Output: Alice (unchanged)

// MEMORY: 
// - Primitives stored in stack (fast access)
// - Objects stored in heap, references in stack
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
    icon: "📦",
    title: "Pass by Value",
    body: "Primitives (string, number, boolean, null, undefined) are copied. Changes don't affect original.",
  },
  {
    icon: "🔗",
    title: "Pass by Reference",
    body: "Objects and arrays pass a reference pointer. Changes affect the original object.",
    isCode: true,
    code: "Primitive: let b = a → copies value\nObject: let b = a → copies reference",
  },
  {
    icon: "⚖️",
    title: "Equality",
    body: "Primitives: compares values. Objects: compares references (memory addresses).",
  },
  {
    icon: "⚠️",
    title: "Gotchas",
    body: "Be careful with mutations. Use spread operator or Object.assign() to avoid accidental changes.",
  },
];

export default function PassByValueReferencePage() {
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
        <h1 className="text-4xl font-bold mb-3">Pass by Value vs Reference</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Understanding how JavaScript handles data passing and mutations.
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