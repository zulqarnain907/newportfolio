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
    title: "Top JavaScript Interview Questions",
    description:
      "Most frequently asked JavaScript questions in interviews.",
    language: "JavaScript",
    code: `// TOP JAVASCRIPT INTERVIEW QUESTIONS

// Question 1: What is JavaScript?
// Answer: JavaScript is a high-level, interpreted programming language
//         Used for web development, can run in browser and Node.js

// Question 2: Difference between let, const, var?
// Answer:
// var - function scoped, can be redeclared, hoisted
// let - block scoped, can be reassigned, not hoisted
// const - block scoped, cannot be reassigned, not hoisted

// Question 3: What is closure?
// Answer: Function that has access to outer function's scope
//         even after outer function has returned

// Question 4: What is hoisting?
// Answer: JavaScript moves declarations to top of scope
//         Variables and functions are hoisted

// Question 5: What is the difference between == and ===?
// Answer:
// == - loose equality (type coercion)
// === - strict equality (no coercion)

console.log(5 == "5");   // true (coerced)
console.log(5 === "5");  // false (different types)

// Question 6: What is the event loop?
// Answer: Mechanism that handles async operations
//         Manages call stack, callback queue, and microtask queue

// Question 7: What are promises?
// Answer: Object representing eventual completion/failure
//         Used for async operations

// Question 8: What is async/await?
// Answer: Syntactic sugar over promises
//         Makes async code look synchronous

// Question 9: What is the this keyword?
// Answer: Refers to the object that called the function
//         Value depends on how function is called

// Question 10: Difference between call, apply, bind?
// Answer:
// call() - calls function with given this and arguments
// apply() - same as call but arguments as array
// bind() - returns new function with bound this

const obj = { name: "Alice" };
function greet() {
  console.log(this.name);
}

greet.call(obj);     // "Alice"
greet.apply(obj);    // "Alice"
const bound = greet.bind(obj);
bound();             // "Alice"

// Question 11: What is prototype?
// Answer: Object that provides inherited properties
//         Every object has a prototype

// Question 12: What is the difference between null and undefined?
// Answer:
// null - intentional absence of value
// undefined - variable declared but not assigned

// Question 13: What are arrow functions?
// Answer: Shorter syntax for function expressions
//         Lexically binds this (no own this)

const add = (a, b) => a + b;

// Question 14: What is destructuring?
// Answer: Extract values from arrays/objects

const [x, y] = [1, 2];
const { name } = { name: "Alice" };

// Question 15: What is spread operator?
// Answer: Spreads array/object into individual elements

const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
const obj1 = { a: 1 };
const obj2 = { ...obj1, b: 2 };

// Question 16: What is map, filter, reduce?
// Answer:
// map - transform array
// filter - select elements
// reduce - accumulate values

const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(n => n * 2);
const evens = nums.filter(n => n % 2 === 0);
const sum = nums.reduce((acc, n) => acc + n, 0);

// Question 17: What is the DOM?
// Answer: Document Object Model
//         Tree structure of HTML elements
//         JavaScript can manipulate it

// Question 18: What is event delegation?
// Answer: Handle events at parent level
//         Takes advantage of event bubbling

// Question 19: What is the difference between event bubbling and capturing?
// Answer:
// Bubbling - event goes from target to root
// Capturing - event goes from root to target

// Question 20: What is localStorage, sessionStorage, cookies?
// Answer:
// localStorage - persistent, 5-10MB
// sessionStorage - cleared on tab close, 5-10MB
// cookies - 4KB, sent with requests

// Question 21: What is CORS?
// Answer: Cross-Origin Resource Sharing
//         Allows web pages to request resources from other domains

// Question 22: What is a callback function?
// Answer: Function passed as argument
//         Called when operation completes

// Question 23: What are higher-order functions?
// Answer: Functions that take/return functions

const numbers = [1, 2, 3];
numbers.map(n => n * 2);

// Question 24: What is currying?
// Answer: Transform function with multiple args
//         into sequence of functions with one arg

const multiply = a => b => c => a * b * c;
multiply(2)(3)(4); // 24

// Question 25: What is memoization?
// Answer: Cache function results
//         Improve performance for expensive operations`,
  },
  {
    title: "Coding Challenges",
    description:
      "Practice common coding problems asked in interviews.",
    language: "JavaScript",
    code: `// CODING CHALLENGES

// Challenge 1: Reverse a string
function reverseString(str) {
  // Method 1: Using built-in
  return str.split("").reverse().join("");
  
  // Method 2: Using loop
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
  
  // Method 3: Using reduce
  return str.split("").reduce((rev, char) => char + rev, "");
}

console.log(reverseString("hello")); // "olleh"

// Challenge 2: Check if palindrome
function isPalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello")); // false

// Challenge 3: FizzBuzz
function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

fizzBuzz(15);

// Challenge 4: Find largest number in array
function findLargest(arr) {
  // Method 1: Using loop
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
  
  // Method 2: Using Math.max
  return Math.max(...arr);
  
  // Method 3: Using reduce
  return arr.reduce((max, num) => Math.max(max, num));
}

console.log(findLargest([1, 5, 3, 9, 2])); // 9

// Challenge 5: Remove duplicates from array
function removeDuplicates(arr) {
  // Method 1: Using Set
  return [...new Set(arr)];
  
  // Method 2: Using filter
  return arr.filter((item, index) => arr.indexOf(item) === index);
  
  // Method 3: Using reduce
  return arr.reduce((unique, item) => {
    if (!unique.includes(item)) {
      unique.push(item);
    }
    return unique;
  }, []);
}

console.log(removeDuplicates([1, 2, 2, 3, 3, 4])); // [1, 2, 3, 4]

// Challenge 6: Anagrams
function isAnagram(str1, str2) {
  const normalize = str => str.toLowerCase().split("").sort().join("");
  return normalize(str1) === normalize(str2);
}

console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("hello", "world")); // false

// Challenge 7: Count occurrences
function countOccurrences(arr) {
  return arr.reduce((count, item) => {
    count[item] = (count[item] || 0) + 1;
    return count;
  }, {});
}

console.log(countOccurrences(["a", "b", "a", "c", "b", "a"]));
// { a: 3, b: 2, c: 1 }

// Challenge 8: Flatten nested array
function flattenArray(arr) {
  // Method 1: Using flat()
  return arr.flat(Infinity);
  
  // Method 2: Using recursion
  return arr.reduce((flat, item) => {
    if (Array.isArray(item)) {
      return flat.concat(flattenArray(item));
    }
    return flat.concat(item);
  }, []);
  
  // Method 3: Using toString/split (only for primitives)
  return arr.toString().split(",").map(Number);
}

console.log(flattenArray([1, [2, [3, 4]], 5])); // [1, 2, 3, 4, 5]

// Challenge 9: Debounce function
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Challenge 10: Throttle function
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Challenge 11: Deep clone object
function deepClone(obj) {
  // Method 1: Using JSON (limitation: no functions, dates)
  return JSON.parse(JSON.stringify(obj));
  
  // Method 2: Using recursion
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  
  if (obj instanceof Date) {
    return new Date(obj);
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item));
  }
  
  const cloned = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}

const obj1 = { a: 1, b: { c: 2 } };
const obj2 = deepClone(obj1);
obj2.b.c = 3;
console.log(obj1.b.c); // 2 (original unchanged)

// Challenge 12: Implement Promise.all
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(result => {
          results[index] = result;
          completed++;
          
          if (completed === promises.length) {
            resolve(results);
          }
        })
        .catch(reject);
    });
    
    if (promises.length === 0) {
      resolve([]);
    }
  });
}

// Challenge 13: Group by property
function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const value = item[key];
    if (!groups[value]) {
      groups[value] = [];
    }
    groups[value].push(item);
    return groups;
  }, {});
}

const people = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 25 }
];

console.log(groupBy(people, "age"));
// { 25: [...], 30: [...] }

// Challenge 14: Find missing number
function findMissing(arr) {
  const n = arr.length + 1;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = arr.reduce((sum, num) => sum + num, 0);
  return expectedSum - actualSum;
}

console.log(findMissing([1, 2, 3, 5])); // 4

// Challenge 15: Two sum
function twoSum(arr, target) {
  const map = new Map();
  
  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];
    
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    
    map.set(arr[i], i);
  }
  
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]

// Challenge 16: Implement bind
Function.prototype.myBind = function(context) {
  const fn = this;
  const args = Array.from(arguments).slice(1);
  
  return function(...newArgs) {
    return fn.apply(context, [...args, ...newArgs]);
  };
};

// Challenge 17: Debounce vs Throttle
function searchSuggestions() {
  console.log("Fetching suggestions...");
}

const debouncedSearch = debounce(searchSuggestions, 300);
const throttledScroll = throttle(() => {}, 100);

// Challenge 18: Memoization
function memoize(fn) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

const fibonacci = (n) => {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
};

const memoizedFib = memoize(fibonacci);
console.log(memoizedFib(40)); // Fast!`,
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
    icon: "💼",
    title: "Interview Prep",
    body: "Practice common questions, coding challenges, and core concepts.",
  },
  {
    icon: "❓",
    title: "Common Questions",
    body: "Closures, hoisting, this, promises, event loop, prototypes.",
    isCode: true,
    code: "Explain: closures, hoisting,\nthis keyword, event loop,\nprototypes, promises",
  },
  {
    icon: "💻",
    title: "Coding Challenges",
    body: "Array methods, algorithms, data structures, problem-solving.",
  },
  {
    icon: "✅",
    title: "Success Tips",
    body: "Practice daily, understand concepts deeply, code out loud, ask questions.",
  },
];

export default function TopInterviewQuestionsPage() {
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
        <h1 className="text-4xl font-bold mb-3">Top Interview Questions</h1>
        <p className="text-yellow-200 text-base max-w-xl mx-auto leading-relaxed">
          Practice common JavaScript interview questions and coding challenges.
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