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
    title: "What are Callbacks?",
    description:
      "A callback is a function passed to another function to be executed later.",
    language: "JavaScript",
    code: `// CALLBACKS - Functions passed to other functions
// Like giving someone your number - they'll call you back later

// Simple callback example
function sayHello(name) {
  console.log("Hello, " + name);
}

function greetUser(callback, userName) {
  console.log("Getting user...");
  callback(userName); // Execute the callback
}

greetUser(sayHello, "Alice");
// Output:
// Getting user...
// Hello, Alice

// Why callbacks?
// - Execute code AFTER something happens
// - Don't block the main program
// - Handle async operations

// Real-world analogy:
// You order food (callback = your order)
// Restaurant calls you when ready (executes callback)

// Common use cases:
// - Event handlers
// - setTimeout/setInterval
// - Array methods (map, filter, forEach)
// - API calls
`,
  },
  {
    title: "Using Callbacks",
    description:
      "Learn different ways to use callbacks in JavaScript.",
    language: "JavaScript",
    code: `// Using Callbacks - Different patterns

// Pattern 1: Named function callback
function processData(data) {
  console.log("Processing:", data);
}

fetch("/api/data")
  .then(response => response.json())
  .then(processData); // Pass function reference

// Pattern 2: Anonymous function callback
fetch("/api/data")
  .then(response => response.json())
  .then(function(data) {
    console.log("Processing:", data);
  });

// Pattern 3: Arrow function callback (most common)
fetch("/api/data")
  .then(response => response.json())
  .then(data => console.log("Processing:", data));

// Pattern 4: Multiple callbacks
function performOperation(a, b, callback) {
  const result = a + b;
  callback(result);
}

performOperation(5, 3, function(result) {
  console.log("Result:", result); // 8
});

// Pattern 5: Callback with error handling
function fetchData(url, successCallback, errorCallback) {
  fetch(url)
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      throw new Error("Not OK");
    })
    .then(successCallback)
    .catch(errorCallback);
}

fetchData(
  "/api/user",
  function(data) {
    console.log("Success:", data);
  },
  function(error) {
    console.log("Error:", error);
  }
);

// Pattern 6: Synchronous callback example
const numbers = [1, 2, 3, 4, 5];

// forEach takes a callback
numbers.forEach(function(number) {
  console.log(number);
});

// map takes a callback
const doubled = numbers.map(function(num) {
  return num * 2;
});
console.log(doubled); // [2, 4, 6, 8, 10]
`,
  },
  {
    title: "Callback Hell Problem",
    description:
      "Understanding the callback hell problem and why it's problematic.",
    language: "JavaScript",
    code: `// CALLBACK HELL - Nested callbacks that are hard to read
// Also called "Pyramid of Doom"

// Problem: Multiple async operations in sequence
getUser(userId, function(user) {
  // Get user's posts
  getPosts(user.id, function(posts) {
    // Get first post's comments
    getComments(posts[0].id, function(comments) {
      // Get comment author
      getAuthor(comments[0].authorId, function(author) {
        // Get author's followers
        getFollowers(author.id, function(followers) {
          // And it goes deeper...
          console.log("Followers:", followers);
        });
      });
    });
  });
});

// Problems:
// 1. Hard to read (pyramid shape)
// 2. Hard to handle errors at each level
// 3. Hard to debug
// 4. Code duplication
// 5. Can't use return statements easily

// Visual representation:
// getUser
//   └─ getPosts
//       └─ getComments
//           └─ getAuthor
//               └─ getFollowers
//                   └─ getMore...

// This gets messy fast!

// Solution 1: Named functions (better but still callback-based)
function getUserSuccess(user) {
  getPosts(user.id, getPostsSuccess);
}

function getPostsSuccess(posts) {
  getComments(posts[0].id, getCommentsSuccess);
}

function getCommentsSuccess(comments) {
  getAuthor(comments[0].authorId, getAuthorSuccess);
}

function getAuthorSuccess(author) {
  getFollowers(author.id, function(followers) {
    console.log("Followers:", followers);
  });
}

getUser(userId, getUserSuccess);
`,
  },
  {
    title: "Modern Solutions",
    description:
      "Modern alternatives to callback hell: Promises and Async/Await.",
    language: "JavaScript",
    code: `// SOLUTION 1: Promises
// Cleaner, chainable

getUser(userId)
  .then(user => getPosts(user.id))
  .then(posts => getComments(posts[0].id))
  .then(comments => getAuthor(comments[0].authorId))
  .then(author => getFollowers(author.id))
  .then(followers => console.log("Followers:", followers))
  .catch(error => console.log("Error:", error));

// Benefits:
// - Flat structure (no nesting)
// - Single error handler
// - Easy to read

// SOLUTION 2: Async/Await (BEST!)
// Looks like synchronous code, works asynchronously

async function loadFollowers(userId) {
  try {
    const user = await getUser(userId);
    const posts = await getPosts(user.id);
    const comments = await getComments(posts[0].id);
    const author = await getAuthor(comments[0].authorId);
    const followers = await getFollowers(author.id);
    
    console.log("Followers:", followers);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Benefits:
// - Looks like sync code (easy to understand)
// - Easy error handling with try/catch
// - Can use loops, conditions, etc.
// - No callback hell!

// Run the function
loadFollowers(123);

// Comparison:
// Callbacks: Nested, hard to read
// Promises: Chained, better but still complex
// Async/Await: Clean, easy, BEST CHOICE!
`,
  },
  {
    title: "Practical Callback Examples",
    description:
      "Real-world examples of using callbacks effectively.",
    language: "JavaScript",
    code: `// Practical Callback Examples

// Example 1: Event-driven callback
button.addEventListener("click", function(event) {
  console.log("Button clicked!", event);
});

// Example 2: Array methods (all use callbacks)
const fruits = ["apple", "banana", "orange"];

// forEach - do something with each item
fruits.forEach(function(fruit) {
  console.log(fruit);
});

// map - transform each item
const upperFruits = fruits.map(function(fruit) {
  return fruit.toUpperCase();
});
console.log(upperFruits); // ["APPLE", "BANANA", "ORANGE"]

// filter - keep items that match condition
const longFruits = fruits.filter(function(fruit) {
  return fruit.length > 5;
});
console.log(longFruits); // ["banana", "orange"]

// find - get first item that matches
const found = fruits.find(function(fruit) {
  return fruit === "banana";
});
console.log(found); // "banana"

// Example 3: setTimeout callback
setTimeout(function() {
  console.log("Runs after 2 seconds");
}, 2000);

// Example 4: Custom callback function
function calculate(a, b, operation) {
  // operation is a callback function
  return operation(a, b);
}

// Use it
const sum = calculate(5, 3, function(x, y) {
  return x + y;
});
console.log(sum); // 8

const product = calculate(5, 3, function(x, y) {
  return x * y;
});
console.log(product); // 15

// Example 5: Higher-order function
function multiplyBy(factor) {
  // Returns a function (callback)
  return function(number) {
    return number * factor;
  };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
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
    icon: "📞",
    title: "Callback",
    body: "Function passed to another function. Executes when the operation completes.",
  },
  {
    icon: "🔗",
    title: "Usage",
    body: "Event handlers, setTimeout, array methods. Keep code running after async operations.",
    isCode: true,
    code: "function doSomething(callback) {\n  callback();\n}\ndoSomething(() => {});",
  },
  {
    icon: "⚠️",
    title: "Callback Hell",
    body: "Deeply nested callbacks. Hard to read and maintain. Use Promises/Async-Await instead.",
  },
  {
    icon: "✅",
    title: "Best Practice",
    body: "Use callbacks for simple cases. Use Promises/Await for complex async flows.",
  },
];

export default function CallbacksPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-purple-600 to-pink-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Asynchronous JavaScript
        </span>
        <h1 className="text-4xl font-bold mb-3">Callbacks</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Functions that execute after async operations complete.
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