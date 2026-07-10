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
    title: "Array Transformation Methods",
    description:
      "map(), filter(), and reduce() are the most powerful array methods for transforming data.",
    language: "JavaScript",
    code: `const numbers = [1, 2, 3, 4, 5];

// map() - Transform each element
const doubled = numbers.map(num => num * 2);
console.log(doubled); // Output: [2, 4, 6, 8, 10]

// Complex transformation
const users = [
  { firstName: "Alice", lastName: "Smith" },
  { firstName: "Bob", lastName: "Johnson" }
];

const fullNames = users.map(user => ({
  fullName: user.firstName + " " + user.lastName,
  initials: user.firstName[0] + user.lastName[0]
}));

console.log(fullNames);
// [{ fullName: "Alice Smith", initials: "AS" }, ...]

// filter() - Keep elements that pass test
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // Output: [2, 4]

const adults = users.filter(user => user.age >= 18);
console.log(adults); // Only users 18+

// reduce() - Accumulate into single value
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum); // Output: 15

const product = numbers.reduce((acc, num) => acc * num, 1);
console.log(product); // Output: 120

// Chaining methods
const result = numbers
  .filter(num => num > 2)
  .map(num => num * 2)
  .reduce((acc, num) => acc + num, 0);

console.log(result); // Output: 18 (filter: [3,4,5], map: [6,8,10], sum: 24)
`,
  },
  {
    title: "map() in Detail",
    description:
      "The map() method creates a new array by transforming each element.",
    language: "JavaScript",
    code: `const products = [
  { name: "Laptop", price: 999 },
  { name: "Mouse", price: 25 },
  { name: "Keyboard", price: 50 }
];

// Basic map - transform prices
const prices = products.map(product => product.price);
console.log(prices); // [999, 25, 50]

// Map with index
products.map((product, index) => {
  console.log(\`\${index}: \${product.name}\`);
});

// Map to new objects
const withTax = products.map(product => ({
  ...product,
  priceWithTax: product.price * 1.1
}));

console.log(withTax);
// [{ name: "Laptop", price: 999, priceWithTax: 1098.9 }, ...]

// Map with condition
const discounted = products.map(product => 
  product.price > 100
    ? { ...product, price: product.price * 0.8 }
    : product
);

console.log(discounted);
// Laptop: 799.2 (20% off), others unchanged

// Practical: Extract unique values
const users = [
  { id: 1, role: "admin" },
  { id: 2, role: "user" },
  { id: 3, role: "admin" }
];

const roles = users.map(user => user.role);
const uniqueRoles = [...new Set(roles)];
console.log(uniqueRoles); // ["admin", "user"]
`,
  },
  {
    title: "filter() and find()",
    description:
      "filter() creates a new array with elements that pass a test. find() returns the first matching element.",
    language: "JavaScript",
    code: `const users = [
  { id: 1, name: "Alice", age: 25, active: true },
  { id: 2, name: "Bob", age: 30, active: false },
  { id: 3, name: "Charlie", age: 35, active: true },
  { id: 4, name: "David", age: 28, active: true }
];

// filter() - returns ALL matches
const activeUsers = users.filter(user => user.active);
console.log(activeUsers);
// [{ id: 1, name: "Alice", ... }, { id: 3, ... }, { id: 4, ... }]

const adults = users.filter(user => user.age >= 30);
console.log(adults); // Bob (30) and Charlie (35)

// find() - returns FIRST match
const firstActive = users.find(user => user.active);
console.log(firstActive); // Alice (id: 1)

const bob = users.find(user => user.name === "Bob");
console.log(bob); // { id: 2, name: "Bob", age: 30, active: false }

const notFound = users.find(user => user.age > 100);
console.log(notFound); // undefined

// Practical examples
// Filter inactive users
const inactive = users.filter(user => !user.active);
console.log(inactive); // [Bob]

// Filter with multiple conditions
const youngActive = users.filter(user => user.active && user.age < 30);
console.log(youngActive); // Alice (25) and David (28)

// Find and then use
const userToUpdate = users.find(user => user.id === 3);
if (userToUpdate) {
  userToUpdate.age = 36;
  console.log("Updated:", userToUpdate);
}
`,
  },
  {
    title: "reduce() Method",
    description:
      "reduce() executes a reducer function on each element, resulting in a single output value.",
    language: "JavaScript",
    code: `const numbers = [1, 2, 3, 4, 5];

// Basic syntax
const sum = numbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0); // 0 is initial value

console.log(sum); // Output: 15

// Without initial value (uses first element)
const sum2 = numbers.reduce((acc, num) => acc + num);
console.log(sum2); // Output: 15

// Practical examples
const cart = [
  { item: "Laptop", price: 999, qty: 1 },
  { item: "Mouse", price: 25, qty: 2 },
  { item: "Keyboard", price: 50, qty: 1 }
];

// Calculate total
const total = cart.reduce((acc, product) => 
  acc + (product.price * product.qty), 0
);
console.log(total); // Output: 1099

// Group by property
const users = [
  { name: "Alice", role: "admin" },
  { name: "Bob", role: "user" },
  { name: "Charlie", role: "admin" }
];

const grouped = users.reduce((acc, user) => {
  if (!acc[user.role]) {
    acc[user.role] = [];
  }
  acc[user.role].push(user.name);
  return acc;
}, {});

console.log(grouped);
// { admin: ["Alice", "Charlie"], user: ["Bob"] }

// Flatten array
const nested = [[1, 2], [3, 4], [5, 6]];
const flat = nested.reduce((acc, arr) => acc.concat(arr), []);
console.log(flat); // [1, 2, 3, 4, 5, 6]

// Count occurrences
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
const counts = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(counts); // { apple: 3, banana: 2, orange: 1 }
`,
  },
  {
    title: "Other Useful Array Methods",
    description:
      "Explore more array methods: every(), some(), includes(), flat(), flatMap().",
    language: "JavaScript",
    code: `const numbers = [1, 2, 3, 4, 5];
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 }
];

// every() - all elements pass test?
const allEven = numbers.every(num => num % 2 === 0);
console.log(allEven); // false

const allPositive = numbers.every(num => num > 0);
console.log(allPositive); // true

// some() - at least one element passes?
const hasEven = numbers.some(num => num % 2 === 0);
console.log(hasEven); // true

const hasNegative = numbers.some(num => num < 0);
console.log(hasNegative); // false

// includes() - check if value exists
console.log(numbers.includes(3)); // true
console.log(numbers.includes(6)); // false

// indexOf vs includes
console.log(numbers.indexOf(3)); // 2
console.log(numbers.indexOf(6)); // -1

// flat() - flatten nested arrays
const nested = [1, [2, 3], [4, [5, 6]]];
console.log(nested.flat()); // [1, 2, 3, 4, [5, 6]]
console.log(nested.flat(2)); // [1, 2, 3, 4, 5, 6]

// flatMap() - map then flat
const sentences = ["Hello world", "Good morning"];
const words = sentences.flatMap(sentence => sentence.split(" "));
console.log(words); // ["Hello", "world", "Good", "morning"]

// join() - array to string
console.log(numbers.join(", ")); // "1, 2, 3, 4, 5"
console.log(numbers.join("")); // "12345"

// at() - negative indexing
console.log(numbers.at(0)); // 1 (first)
console.log(numbers.at(-1)); // 5 (last)
console.log(numbers.at(-2)); // 4 (second last)
`,
  },
  {
    title: "Array Method Performance",
    description:
      "Understanding performance implications of different array methods.",
    language: "JavaScript",
    code: `const largeArray = Array.from({ length: 1000000 }, (_, i) => i);

// for vs forEach vs for...of vs map
// Performance ranking (fastest to slowest):
// 1. for loop
// 2. for...of
// 3. forEach
// 4. map/filter/reduce

// Traditional for loop (fastest)
console.time("for loop");
let sum1 = 0;
for (let i = 0; i < largeArray.length; i++) {
  sum1 += largeArray[i];
}
console.timeEnd("for loop");

// for...of (cleaner, still fast)
console.time("for...of");
let sum2 = 0;
for (const num of largeArray) {
  sum2 += num;
}
console.timeEnd("for...of");

// forEach (slower)
console.time("forEach");
let sum3 = 0;
largeArray.forEach(num => sum3 += num);
console.timeEnd("forEach");

// When to use what:
// - for loop: Performance-critical code, need index
// - for...of: Clean code, need values
// - forEach: Side effects (logging, etc.)
// - map/filter/reduce: Transform data

// Optimizing with early return
const users = Array.from({ length: 100000 }, (_, i) => ({
  id: i,
  active: i === 50000
}));

// find() stops at first match (efficient!)
const target = users.find(user => user.active);
console.log(target.id); // 50000

// filter() checks ALL (necessary for all matches)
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
    icon: "🔄",
    title: "map()",
    body: "Transform each element. Returns new array of same length.",
  },
  {
    icon: "🔍",
    title: "filter()",
    body: "Keep elements that pass test. Returns new array with subset.",
    isCode: true,
    code: "arr.map(x => x * 2) // transform\narr.filter(x => x > 5) // subset",
  },
  {
    icon: "📉",
    title: "reduce()",
    body: "Reduce array to single value. Powerful for calculations and transformations.",
  },
  {
    icon: "⚡",
    title: "Performance",
    body: "for loops are fastest. Use map/filter/reduce for readability. Use find() for early exit.",
  },
];

export default function ArrayMethodsPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-cyan-600 to-blue-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Objects & Arrays
        </span>
        <h1 className="text-4xl font-bold mb-3">Array Methods (map, filter, reduce)</h1>
        <p className="text-cyan-200 text-base max-w-xl mx-auto leading-relaxed">
          Master powerful array transformation methods.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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