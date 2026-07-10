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
    title: "What is Memoization?",
    description:
      "Memoization is an optimization technique that stores function results to avoid redundant calculations.",
    language: "JavaScript",
    code: `// Memoization: Cache function results

// Without memoization - expensive calculation runs every time
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // Slow - many repeated calculations

// With memoization - store results in cache
function memoizedFibonacci(n, memo = {}) {
  // Check if result already cached
  if (n in memo) {
    console.log("From cache:", n);
    return memo[n];
  }
  
  // Calculate result
  console.log("Calculating:", n);
  if (n <= 1) return n;
  
  const result = memoizedFibonacci(n - 1, memo) + memoizedFibonacci(n - 2, memo);
  
  // Store in cache
  memo[n] = result;
  return result;
}

console.log(memoizedFibonacci(10));
// First call: calculates and caches
// Subsequent calls: returns from cache instantly

// Performance comparison
console.time("Without memo");
fibonacci(35);
console.timeEnd("Without memo");
// ~1 second

console.time("With memo");
memoizedFibonacci(35);
console.timeEnd("With memo");
// ~10ms
`,
  },
  {
    title: "Implementing a Memoize Function",
    description:
      "Create a generic memoize function that works with any function.",
    language: "JavaScript",
    code: `// Generic memoize function

function memoize(fn) {
  // Cache object to store results
  const cache = {};
  
  return function(...args) {
    // Create cache key from arguments
    const key = JSON.stringify(args);
    
    // Check if result is cached
    if (key in cache) {
      console.log("Returning cached result for:", args);
      return cache[key];
    }
    
    // Calculate result
    console.log("Calculating result for:", args);
    const result = fn.apply(this, args);
    
    // Store in cache
    cache[key] = result;
    return result;
  };
}

// Usage example
const add = (a, b) => {
  console.log("Adding...");
  return a + b;
};

const memoizedAdd = memoize(add);

console.log(memoizedAdd(1, 2)); // Calculating...
console.log(memoizedAdd(1, 2)); // Returning cached...
console.log(memoizedAdd(2, 3)); // Calculating...
console.log(memoizedAdd(1, 2)); // Returning cached...

// Works with multiple arguments
const multiply = (a, b, c) => a * b * c;
const memoizedMultiply = memoize(multiply);

console.log(memoizedMultiply(2, 3, 4)); // Calculating
console.log(memoizedMultiply(2, 3, 4)); // Cached
console.log(memoizedMultiply(2, 3, 5)); // Calculating (different args)
`,
  },
  {
    title: "Memoization with Different Keys",
    description:
      "Handle different types of arguments and cache key generation.",
    language: "JavaScript",
    code: `// Memoization with custom key generation

// Method 1: JSON.stringify (simple, but has limitations)
function memoizeSimple(fn) {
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

// Method 2: Custom key generator (more flexible)
function memoizeWithKey(fn, keyGenerator = JSON.stringify) {
  const cache = new Map();
  
  return function(...args) {
    const key = keyGenerator(...args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// Usage with custom key generator
const findUser = (id, users) => {
  console.log("Finding user:", id);
  return users.find(u => u.id === id);
};

const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

const memoizedFindUser = memoizeWithKey(
  findUser,
  (id) => id // Only use first argument as key
);

console.log(memoizedFindUser(1, users)); // Calculating
console.log(memoizedFindUser(1, users)); // Cached (ignores users array)

// Method 3: Using Map with object keys
function memoizeObjects(fn) {
  const cache = new WeakMap();
  
  return function(obj, ...args) {
    // Use WeakMap for object keys
    if (cache.has(obj)) {
      const innerCache = cache.get(obj);
      const key = JSON.stringify(args);
      
      if (innerCache.has(key)) {
        return innerCache.get(key);
      }
      
      const result = fn.apply(this, [obj, ...args]);
      innerCache.set(key, result);
      return result;
    }
    
    const result = fn.apply(this, [obj, ...args]);
    cache.set(obj, new Map([[JSON.stringify(args), result]]));
    return result;
  };
}
`,
  },
  {
    title: "Practical Memoization Examples",
    description:
      "Real-world examples of memoization for performance optimization.",
    language: "JavaScript",
    code: `// Example 1: Expensive mathematical calculation
function calculateFactorial(n) {
  if (n <= 1) return 1;
  return n * calculateFactorial(n - 1);
}

const memoizedFactorial = memoize(calculateFactorial);

console.log(memoizedFactorial(5)); // 120 (calculated)
console.log(memoizedFactorial(5)); // 120 (cached)
console.log(memoizedFactorial(10)); // 3628800 (calculated)

// Example 2: API response caching
async function fetchUserData(userId) {
  console.log("Fetching from API:", userId);
  const response = await fetch(\`/api/users/\${userId}\`);
  return response.json();
}

const memoizedFetchUser = memoize(fetchUserData);

// First call - fetches from API
const user1 = await memoizedFetchUser(1);
// Second call with same ID - returns cached
const user2 = await memoizedFetchUser(1);

// Example 3: DOM query caching
function memoizedQuerySelector(selector) {
  const cache = new Map();
  
  return function() {
    const key = selector;
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const element = document.querySelector(selector);
    cache.set(key, element);
    return element;
  };
}

const getHeader = memoizedQuerySelector("header");
const header1 = getHeader(); // Queries DOM
const header2 = getHeader(); // Returns cached

// Example 4: Expensive array operations
function processLargeArray(arr) {
  console.log("Processing array...");
  return arr.map(x => x * 2).filter(x => x > 10);
}

const memoizedProcess = memoize(processLargeArray);
const largeArray = Array(1000).fill(0).map((_, i) => i);

memoizedProcess(largeArray); // Processes
memoizedProcess(largeArray); // Cached
`,
  },
  {
    title: "Memoization Best Practices",
    description:
      "When and when not to use memoization, with guidelines.",
    language: "JavaScript",
    code: `// ✅ WHEN TO USE MEMOIZATION:

// 1. Pure functions (same input = same output)
const pureFunction = (a, b) => a + b;
const memoizedPure = memoize(pureFunction);

// 2. Expensive calculations
function expensiveOperation(data) {
  // Complex calculations
  return result;
}
const memoizedExpensive = memoize(expensiveOperation);

// 3. Recursive functions
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
const memoizedFib = memoize(fibonacci);

// 4. API calls with same parameters
async function fetchData(id) {
  return api.get(\`/data/\${id}\`);
}
const memoizedFetch = memoize(fetchData);

// ❌ WHEN NOT TO USE MEMOIZATION:

// 1. Functions with side effects
function logMessage(msg) {
  console.log(msg); // Side effect
}
// Don't memoize - side effects should always run

// 2. Functions with random results
function getRandom() {
  return Math.random();
}
// Don't memoize - result changes every time

// 3. Functions depending on external state
let counter = 0;
function increment() {
  return ++counter;
}
// Don't memoize - result depends on state

// 4. Functions with large return values
function getLargeArray() {
  return Array(1000000).fill(0);
}
// Don't memoize - memory consumption

// Memoization with cache limit
function memoizeWithLimit(fn, limit = 100) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn.apply(this, args);
    
    // Limit cache size
    if (cache.size >= limit) {
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }
    
    cache.set(key, result);
    return result;
  };
}

// Memoization with TTL (time to live)
function memoizeWithTTL(fn, ttl = 60000) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      const { result, timestamp } = cache.get(key);
      
      // Check if expired
      if (Date.now() - timestamp < ttl) {
        return result;
      }
      
      cache.delete(key);
    }
    
    const result = fn.apply(this, args);
    cache.set(key, { result, timestamp: Date.now() });
    return result;
  };
}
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
    icon: "💾",
    title: "Memoization",
    body: "Cache function results based on input parameters. Return cached result on repeated calls.",
  },
  {
    icon: "⚡",
    title: "Performance",
    body: "Dramatically speeds up expensive functions. Trade memory for speed.",
    isCode: true,
    code: "if (key in cache) {\n  return cache[key];\n}\nconst result = fn(args);\ncache[key] = result;",
  },
  {
    icon: "🎯",
    title: "Use Cases",
    body: "Perfect for pure functions, recursive algorithms, API calls, and expensive calculations.",
  },
  {
    icon: "⚠️",
    title: "Limitations",
    body: "Only for pure functions. Watch memory usage. Consider cache expiration for dynamic data.",
  },
];

export default function MemoizationPage() {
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
        <h1 className="text-4xl font-bold mb-3">Memoization</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Cache function results to optimize performance.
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