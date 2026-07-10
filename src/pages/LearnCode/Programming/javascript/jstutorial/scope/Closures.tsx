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
    title: "What is a Closure?",
    description:
      "A closure is a function that has access to variables from its outer scope, even after the outer function has returned.",
    language: "JavaScript",
    code: `// Closure: Function + its surrounding scope

function outer() {
  let outerVar = "I'm from outer";
  
  function inner() {
    // inner can access outerVar even after outer returns!
    console.log(outerVar);
  }
  
  return inner;
}

const myClosure = outer();
myClosure(); // Output: I'm from outer

// outer has finished executing, but inner still has access!

// Simple closure example
function createCounter() {
  let count = 0;
  
  return function() {
    count++;
    return count;
  };
}

const counter1 = createCounter();
console.log(counter1()); // Output: 1
console.log(counter1()); // Output: 2
console.log(counter1()); // Output: 3

// count is private and preserved between calls!
`,
  },
  {
    title: "How Closures Work",
    description:
      "Closures preserve the scope chain of the outer function even after it returns.",
    language: "JavaScript",
    code: `// Understanding closures step by step

// Step 1: Function creates scope
function makeGreeter(greeting) {
  // greeting is in makeGreeter's scope
  
  function greet(name) {
    // Can access greeting from outer scope
    console.log(greeting + ", " + name + "!");
  }
  
  return greet;
}

// Step 2: Create closure
const sayHello = makeGreeter("Hello");
const sayHi = makeGreeter("Hi");

// Each closure has its own greeting
sayHello("Alice"); // Output: Hello, Alice!
sayHi("Bob"); // Output: Hi, Bob!

// Step 3: Multiple closures with different state
function createMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // Output: 10
console.log(triple(5)); // Output: 15

// Each closure remembers its own factor!
`,
  },
  {
    title: "Practical Closure Patterns",
    description:
      "Closures are used for data privacy, function factories, and maintaining state.",
    language: "JavaScript",
    code: `// Pattern 1: Data Privacy
function createUser(name, password) {
  // Private variables
  let _name = name;
  let _password = password;
  
  return {
    getName: function() {
      return _name;
    },
    setName: function(newName) {
      _name = newName;
    },
    checkPassword: function(input) {
      return input === _password;
    }
  };
}

const user = createUser("Alice", "secret123");
console.log(user.getName()); // Output: Alice
user.setName("Bob");
console.log(user.getName()); // Output: Bob
console.log(user.checkPassword("secret123")); // true
// Cannot access _name or _password directly!

// Pattern 2: Function Factory
function createValidator(min, max) {
  return function(value) {
    return value >= min && value <= max;
  };
}

const isValidAge = createValidator(0, 150);
const isValidScore = createValidator(0, 100);

console.log(isValidAge(25)); // true
console.log(isValidScore(85)); // true
console.log(isValidAge(200)); // false

// Pattern 3: Memoization
function memoize(fn) {
  const cache = {};
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (key in cache) {
      console.log("From cache:", key);
      return cache[key];
    }
    
    console.log("Computing:", key);
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const factorial = memoize(function(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
});

console.log(factorial(5)); // Computing
console.log(factorial(5)); // From cache
`,
  },
  {
    title: "Common Closure Use Cases",
    description:
      "Real-world examples of how closures are used in JavaScript programming.",
    language: "JavaScript",
    code: `// Use Case 1: Event Handlers
function setupButton() {
  let clickCount = 0;
  
  const button = {
    onClick: function() {
      clickCount++;
      console.log("Clicked " + clickCount + " times");
    }
  };
  
  return button;
}

const btn = setupButton();
btn.onClick(); // Output: Clicked 1 times
btn.onClick(); // Output: Clicked 2 times

// Use Case 2: Iterator
function createIterator(arr) {
  let index = 0;
  
  return {
    next: function() {
      return index < arr.length 
        ? { value: arr[index++], done: false }
        : { done: true };
    }
  };
}

const iterator = createIterator([1, 2, 3]);
console.log(iterator.next()); // { value: 1, done: false }
console.log(iterator.next()); // { value: 2, done: false }
console.log(iterator.next()); // { value: 3, done: false }
console.log(iterator.next()); // { done: true }

// Use Case 3: Rate Limiting
function throttle(fn, delay) {
  let lastTime = 0;
  
  return function(...args) {
    const now = Date.now();
    if (now - lastTime >= delay) {
      lastTime = now;
      return fn(...args);
    }
  };
}

const handleScroll = throttle(function() {
  console.log("Scroll handled");
}, 1000);

handleScroll();
handleScroll(); // Ignored (within 1 second)
setTimeout(handleScroll, 1100); // Works

// Use Case 4: Partial Application
function partial(fn, ...presetArgs) {
  return function(...laterArgs) {
    return fn(...presetArgs, ...laterArgs);
  };
}

function greet(greeting, name, punctuation) {
  return greeting + " " + name + punctuation;
}

const sayHello = partial(greet, "Hello");
console.log(sayHello("Alice", "!")); // Hello Alice!
`,
  },
  {
    title: "Closure Gotchas and Pitfalls",
    description:
      "Common mistakes and issues when working with closures.",
    language: "JavaScript",
    code: `// Pitfall 1: Loop with var
function createFunctions() {
  const functions = [];
  
  for (var i = 0; i < 5; i++) {
    functions.push(function() {
      console.log(i); // What will this print?
    });
  }
  
  return functions;
}

const funcs = createFunctions();
funcs[0](); // Output: 5 (not 0!)
funcs[1](); // Output: 5
funcs[2](); // Output: 5

// Why? var is function-scoped, all closures share same i

// Fix 1: Use IIFE
function createFunctionsFixed() {
  const functions = [];
  
  for (var i = 0; i < 5; i++) {
    (function(current) {
      functions.push(function() {
        console.log(current); // Captures current value
      });
    })(i);
  }
  
  return functions;
}

// Fix 2: Use let
function createFunctionsFixed2() {
  const functions = [];
  
  for (let i = 0; i < 5; i++) {
    functions.push(function() {
      console.log(i); // Each i is block-scoped
    });
  }
  
  return functions;
}

// Pitfall 2: Memory leaks
function createLeak() {
  const largeArray = new Array(1000000).fill("data");
  
  return function() {
    return largeArray[0];
  };
}

const leaky = createLeak();
// largeArray is kept in memory by the closure!

// Fix: Set to null when done
function createNoLeak() {
  let largeArray = new Array(1000000).fill("data");
  
  return function() {
    return largeArray[0];
  };
}

// Pitfall 3: Unintentional closure
let count = 0;

function increment() {
  count++;
  console.log(count);
}

increment();
increment();
// Is this a closure? Yes, but not obvious!
`,
  },
  {
    title: "Closures in Real-World Applications",
    description:
      "Practical examples of closures in modern JavaScript development.",
    language: "JavaScript",
    code: `// Example 1: State Management
const store = (function() {
  let state = {
    count: 0,
    user: null
  };
  
  const listeners = [];
  
  return {
    getState: function() {
      return { ...state };
    },
    setState: function(newState) {
      state = { ...state, ...newState };
      listeners.forEach(fn => fn(state));
    },
    subscribe: function(fn) {
      listeners.push(fn);
      return function() {
        const index = listeners.indexOf(fn);
        if (index > -1) listeners.splice(index, 1);
      };
    }
  };
})();

store.subscribe(state => console.log("State changed:", state));
store.setState({ count: 1 });
store.setState({ user: "Alice" });

// Example 2: Module Pattern
const Auth = (function() {
  let currentUser = null;
  
  function login(username, password) {
    // Simulate login
    currentUser = { username, token: "abc123" };
    return true;
  }
  
  function logout() {
    currentUser = null;
  }
  
  function isAuthenticated() {
    return currentUser !== null;
  }
  
  return {
    login,
    logout,
    isAuthenticated
  };
})();

console.log(Auth.isAuthenticated()); // false
Auth.login("alice", "pass");
console.log(Auth.isAuthenticated()); // true
Auth.logout();

// Example 3: Currying
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return function(...nextArgs) {
      return curried(...args, ...nextArgs);
    };
  };
}

function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);
console.log(curriedAdd(1)(2)(3)); // 6
console.log(curriedAdd(1, 2)(3)); // 6
console.log(curriedAdd(1)(2, 3)); // 6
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
    icon: "🔒",
    title: "Closure",
    body: "A function that retains access to its outer scope variables even after the outer function has returned.",
  },
  {
    icon: "💾",
    title: "Memory Preservation",
    body: "Closures preserve the scope chain. Variables from outer functions stay in memory as long as the closure exists.",
  },
  {
    icon: "🎯",
    title: "Data Privacy",
    body: "Closures enable private variables that can't be accessed directly from outside the function.",
  },
  {
    icon: "⚠️",
    title: "Memory Leaks",
    body: "Be careful with closures that hold large objects. They stay in memory until the closure is garbage collected.",
  },
];

export default function ClosuresPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Execution & Scope
        </span>
        <h1 className="text-4xl font-bold mb-3">Closures</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Functions that remember their outer scope variables.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">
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
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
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