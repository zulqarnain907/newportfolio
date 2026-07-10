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
    title: "What are Arrays?",
    description:
      "Arrays are ordered collections of elements that can store multiple values in a single variable.",
    language: "JavaScript",
    code: `// Arrays: Ordered lists of values

// Creating arrays
const fruits = ["apple", "banana", "orange"];
const numbers = [1, 2, 3, 4, 5];
const mixed = ["Alice", 25, true, null, { name: "Bob" }];

console.log(fruits[0]); // Output: apple (first element)
console.log(fruits[1]); // Output: banana
console.log(fruits[2]); // Output: orange

// Array length
console.log(fruits.length); // Output: 3
console.log(numbers.length); // Output: 5

// Arrays are zero-indexed
console.log(fruits[0]); // First element
console.log(fruits[fruits.length - 1]); // Last element

// Empty array
const empty = [];
console.log(empty.length); // Output: 0

// Arrays can contain any type
const diverse = [
  42,
  "string",
  true,
  undefined,
  null,
  { obj: "value" },
  [1, 2, 3]
];

console.log(diverse[5].obj); // Output: value
console.log(diverse[6][0]); // Output: 1
`,
  },
  {
    title: "Creating and Modifying Arrays",
    description:
      "Different ways to create arrays and how to add, remove, and change elements.",
    language: "JavaScript",
    code: `// Creating arrays

// Method 1: Array literal (most common)
const arr1 = [1, 2, 3];

// Method 2: new Array()
const arr2 = new Array(1, 2, 3);
const arr3 = new Array(3); // Array with 3 empty slots

// Method 3: Array.of()
const arr4 = Array.of(1, 2, 3);

// Method 4: Array.from() - create from iterable
const arr5 = Array.from("hello"); // ["h", "e", "l", "l", "o"]
const arr6 = Array.from({ length: 5 }, (_, i) => i); // [0, 1, 2, 3, 4]

// Modifying arrays
const fruits = ["apple", "banana"];

// Add elements
fruits.push("orange"); // Add to end
fruits.unshift("mango"); // Add to beginning

console.log(fruits); // ["mango", "apple", "banana", "orange"]

// Remove elements
const last = fruits.pop(); // Remove from end
const first = fruits.shift(); // Remove from beginning

console.log(last); // Output: orange
console.log(first); // Output: mango
console.log(fruits); // ["apple", "banana"]

// Modify at specific index
fruits[0] = "grape";
console.log(fruits); // ["grape", "banana"]
`,
  },
  {
    title: "Array Methods for Adding/Removing",
    description:
      "Common methods to manipulate array elements.",
    language: "JavaScript",
    code: `const fruits = ["apple", "banana", "orange"];

// Adding elements
fruits.push("mango"); // Add to end
console.log(fruits); // ["apple", "banana", "orange", "mango"]

fruits.unshift("grape"); // Add to beginning
console.log(fruits); // ["grape", "apple", "banana", "orange", "mango"]

// Removing elements
const removedEnd = fruits.pop(); // Remove from end
console.log(removedEnd); // Output: mango
console.log(fruits); // ["grape", "apple", "banana", "orange"]

const removedStart = fruits.shift(); // Remove from beginning
console.log(removedStart); // Output: grape
console.log(fruits); // ["apple", "banana", "orange"]

// Adding/removing at specific position
fruits.splice(1, 0, "mango", "kiwi"); // Insert at index 1
console.log(fruits); // ["apple", "mango", "kiwi", "banana", "orange"]

fruits.splice(2, 1); // Remove 1 element at index 2
console.log(fruits); // ["apple", "mango", "banana", "orange"]

fruits.splice(1, 2, "grape"); // Remove 2, add 1 at index 1
console.log(fruits); // ["apple", "grape", "orange"]

// Combining arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = arr1.concat(arr2);
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Modern: Spread operator
const modernCombined = [...arr1, ...arr2];
console.log(modernCombined); // [1, 2, 3, 4, 5, 6]
`,
  },
  {
    title: "Array Searching and Slicing",
    description:
      "Find elements in arrays and extract portions of arrays.",
    language: "JavaScript",
    code: `const fruits = ["apple", "banana", "orange", "banana", "grape"];

// Finding index of element
console.log(fruits.indexOf("banana")); // Output: 1 (first occurrence)
console.log(fruits.indexOf("mango")); // Output: -1 (not found)

// Last index of
console.log(fruits.lastIndexOf("banana")); // Output: 3

// Check if element exists
console.log(fruits.includes("orange")); // Output: true
console.log(fruits.includes("mango")); // Output: false

// Find element (first match)
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];

const found = users.find(user => user.name === "Bob");
console.log(found); // Output: { id: 2, name: "Bob" }

const notFound = users.find(user => user.age > 30);
console.log(notFound); // Output: undefined

// Find index
const index = users.findIndex(user => user.name === "Bob");
console.log(index); // Output: 1

// Slicing arrays (doesn't modify original)
const nums = [0, 1, 2, 3, 4, 5];
const slice1 = nums.slice(1, 4); // From index 1 to 4 (exclusive)
console.log(slice1); // Output: [1, 2, 3]
console.log(nums); // Original unchanged: [0, 1, 2, 3, 4, 5]

const slice2 = nums.slice(2); // From index 2 to end
console.log(slice2); // Output: [2, 3, 4, 5]

const slice3 = nums.slice(-2); // Last 2 elements
console.log(slice3); // Output: [4, 5]
`,
  },
  {
    title: "Array Iteration Methods",
    description:
      "Loop through arrays using built-in iteration methods.",
    language: "JavaScript",
    code: `const numbers = [1, 2, 3, 4, 5];

// forEach - execute function for each element
numbers.forEach((num, index) => {
  console.log(\`Index \${index}: \${num}\`);
});
// Output:
// Index 0: 1
// Index 1: 2
// ...

// map - transform each element
const doubled = numbers.map(num => num * 2);
console.log(doubled); // Output: [2, 4, 6, 8, 10]

const squared = numbers.map(num => num ** 2);
console.log(squared); // Output: [1, 4, 9, 16, 25]

// filter - keep elements that pass test
const even = numbers.filter(num => num % 2 === 0);
console.log(even); // Output: [2, 4]

const greaterThan3 = numbers.filter(num => num > 3);
console.log(greaterThan3); // Output: [4, 5]

// reduce - accumulate values
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum); // Output: 15

const product = numbers.reduce((acc, num) => acc * num, 1);
console.log(product); // Output: 120

// Practical examples
const words = ["hello", "world", "javascript"];

// Get lengths
const lengths = words.map(word => word.length);
console.log(lengths); // Output: [5, 5, 10]

// Filter long words
const longWords = words.filter(word => word.length > 5);
console.log(longWords); // Output: ["javascript"]

// Combine: filter then map
const evenSquared = numbers
  .filter(num => num % 2 === 0)
  .map(num => num ** 2);
console.log(evenSquared); // Output: [4, 16]
`,
  },
  {
    title: "Array Sorting and Reversing",
    description:
      "Sort arrays and reverse their order.",
    language: "JavaScript",
    code: `const fruits = ["banana", "apple", "orange", "grape"];

// Sort alphabetically
fruits.sort();
console.log(fruits); // Output: ["apple", "banana", "grape", "orange"]

// Reverse array
fruits.reverse();
console.log(fruits); // Output: ["orange", "grape", "banana", "apple"]

// Sorting numbers (be careful!)
const nums = [10, 5, 8, 1, 20];
nums.sort();
console.log(nums); // Output: [1, 10, 20, 5, 8] (as strings!)

// Correct way to sort numbers
nums.sort((a, b) => a - b);
console.log(nums); // Output: [1, 5, 8, 10, 20]

// Descending order
nums.sort((a, b) => b - a);
console.log(nums); // Output: [20, 10, 8, 5, 1]

// Sorting objects
const users = [
  { name: "Charlie", age: 30 },
  { name: "Alice", age: 25 },
  { name: "Bob", age: 35 }
];

// Sort by name
users.sort((a, b) => a.name.localeCompare(b.name));
console.log(users);
// [{ name: "Alice", ... }, { name: "Bob", ... }, { name: "Charlie", ... }]

// Sort by age
users.sort((a, b) => a.age - b.age);
console.log(users);
// [{ name: "Alice", age: 25 }, { name: "Charlie", age: 30 }, { name: "Bob", age: 35 }]
`,
  },
  {
    title: "Multidimensional Arrays",
    description:
      "Arrays can contain other arrays, creating matrices or grids.",
    language: "JavaScript",
    code: `// 2D Array (Matrix)
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log(matrix[0]); // Output: [1, 2, 3]
console.log(matrix[1][2]); // Output: 6 (row 1, column 2)

// Iterate 2D array
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    console.log(\`matrix[\${i}][\${j}] = \${matrix[i][j]}\`);
  }
}

// 3D Array
const cube = [
  [[1, 2], [3, 4]],
  [[5, 6], [7, 8]]
];

console.log(cube[0][1][0]); // Output: 3

// Practical: Tic-tac-toe board
const board = [
  ["X", "O", "X"],
  ["O", "X", "O"],
  ["X", "O", "X"]
];

function printBoard(board) {
  board.forEach(row => {
    console.log(row.join(" | "));
  });
}

printBoard(board);
// Output:
// X | O | X
// O | X | O
// X | O | X

// Flattening arrays
const nested = [1, [2, 3], [4, [5, 6]]];

// flat() method
console.log(nested.flat()); // Output: [1, 2, 3, 4, [5, 6]]
console.log(nested.flat(2)); // Output: [1, 2, 3, 4, 5, 6]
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
    icon: "📚",
    title: "Arrays",
    body: "Ordered collections of elements. Zero-indexed. Can store any data type.",
  },
  {
    icon: "➕",
    title: "Add/Remove",
    body: "push(), pop(), unshift(), shift(), splice() for modifying arrays.",
    isCode: true,
    code: "arr.push(x) // end\narr.pop() // end\narr.unshift(x) // start\narr.shift() // start",
  },
  {
    icon: "🔍",
    title: "Search",
    body: "indexOf(), includes(), find(), findIndex() to locate elements.",
  },
  {
    icon: "✂️",
    title: "Slice & Splice",
    body: "slice() returns portion (non-destructive). splice() modifies array (destructive).",
  },
];

export default function ArraysBasicsPage() {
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
        <h1 className="text-4xl font-bold mb-3">Arrays Basics</h1>
        <p className="text-cyan-200 text-base max-w-xl mx-auto leading-relaxed">
          Learn about JavaScript arrays, their methods, and common operations.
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