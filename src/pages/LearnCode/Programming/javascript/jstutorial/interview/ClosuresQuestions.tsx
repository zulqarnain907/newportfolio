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
    title: "Closures Interview Questions",
    description:
      "Master closures - one of the most important JavaScript concepts for interviews.",
    language: "JavaScript",
    code: `// CLOSURES - Functions that remember their lexical scope

// What is a closure?
// - Function that has access to outer function's scope
// - Even after outer function has returned
// - Created every time a function is defined

// Question 1: Explain closures with example

function outer() {
  let count = 0;  // Private variable
  
  return function inner() {
    count++;
    console.log(count);
  };
}

const counter = outer();
counter();  // 1
counter();  // 2
counter();  // 3

// count is preserved through closure
// Can't access count directly
// console.log(count);  // ReferenceError

// Question 2: What are practical uses of closures?
// Answer:
// 1. Data privacy/encapsulation
// 2. Function factories
// 3. Partial application/currying
// 4. Event handlers with state
// 5. Module pattern

// Example 1: Private variables
function createUser(name) {
  let _name = name;  // Private
  
  return {
    getName() {
      return _name;
    },
    setName(newName) {
      _name = newName;
    }
  };
}

const user = createUser("Alice");
console.log(user.getName());  // "Alice"
// console.log(user._name);  // undefined

// Example 2: Function factory
function multiply(a) {
  return function(b) {
    return a * b;
  };
}

const double = multiply(2);
const triple = multiply(3);

console.log(double(5));   // 10
console.log(triple(5));   // 15

// Example 3: Partial application
function add(a, b, c) {
  return a + b + c;
}

function partialAdd(a) {
  return function(b, c) {
    return add(a, b, c);
  };
}

const add5 = partialAdd(5);
console.log(add5(3, 2));  // 10

// Question 3: Closure in loops (common interview question)

// ❌ PROBLEM:
for (var i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 100);
}
// Logs: 5, 5, 5, 5, 5
// All closures share same i

// ✅ SOLUTION 1: IIFE
for (var i = 0; i < 5; i++) {
  (function(j) {
    setTimeout(() => console.log(j), 100);
  })(i);
}
// Logs: 0, 1, 2, 3, 4

// ✅ SOLUTION 2: let (block scoped)
for (let i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 100);
}
// Logs: 0, 1, 2, 3, 4

// Question 4: Closure memory leak concern
function createClosure() {
  let largeData = new Array(1000000).fill("data");
  
  return function() {
    console.log(largeData.length);
  };
}

const fn = createClosure();
fn();  // 1000000

// Memory leak? largeData stays in memory
// Because closure keeps reference to it

// Solution: Clean up when done
function createClosure2() {
  let largeData = new Array(1000000).fill("data");
  
  return {
    getLength() {
      console.log(largeData.length);
    },
    cleanup() {
      largeData = null;  // Release memory
    }
  };
}

const closure2 = createClosure2();
closure2.getLength();
closure2.cleanup();  // Free memory

// Question 5: Multiple closures sharing scope
function createCounter() {
  let count = 0;
  
  return {
    increment() {
      count++;
      console.log(count);
    },
    decrement() {
      count--;
      console.log(count);
    },
    getCount() {
      return count;
    }
  };
}

const counter2 = createCounter();
counter2.increment();  // 1
counter2.increment();  // 2
counter2.decrement();  // 1
console.log(counter2.getCount());  // 1

// All methods share same count variable

// Question 6: Closures with async operations
function fetchWithCache(url) {
  const cache = new Map();
  
  return async function() {
    if (cache.has(url)) {
      console.log("From cache");
      return cache.get(url);
    }
    
    console.log("Fetching...");
    const response = await fetch(url);
    const data = await response.json();
    
    cache.set(url, data);
    return data;
  };
}

const fetchUser = fetchWithCache("/api/user");
fetchUser();  // "Fetching..."
fetchUser();  // "From cache"

// Question 7: Closures in event listeners
function setupButton() {
  let clickCount = 0;
  
  const button = document.querySelector("#button");
  
  button.addEventListener("click", function() {
    clickCount++;
    console.log(\`Clicked \${clickCount} times\`);
  });
  
  return {
    getCount() {
      return clickCount;
    }
  };
}

const buttonInfo = setupButton();
// Click button 3 times: "Clicked 1 times", "Clicked 2 times", "Clicked 3 times"
console.log(buttonInfo.getCount());  // 3

// Question 8: Closures and this binding
const obj = {
  name: "Alice",
  greet() {
    setTimeout(function() {
      console.log(this.name);  // undefined (wrong this)
    }, 100);
  }
};

obj.greet();

// Fix 1: Arrow function
const obj2 = {
  name: "Alice",
  greet() {
    setTimeout(() => {
      console.log(this.name);  // "Alice"
    }, 100);
  }
};

// Fix 2: bind
const obj3 = {
  name: "Alice",
  greet() {
    setTimeout(function() {
      console.log(this.name);  // "Alice"
    }.bind(this), 100);
  }
};

// Fix 3: Store reference
const obj4 = {
  name: "Alice",
  greet() {
    const self = this;
    setTimeout(function() {
      console.log(self.name);  // "Alice"
    }, 100);
  }
};

// Question 9: Closures in map, forEach
var functions = [];

for (var i = 0; i < 5; i++) {
  functions.push(function() {
    console.log(i);
  });
}

functions[0]();  // 5
functions[1]();  // 5

// All functions log 5 because they share same i

// Solution with IIFE:
var functions2 = [];

for (var i2 = 0; i2 < 5; i2++) {
  (function(j) {
    functions2.push(function() {
      console.log(j);
    });
  })(i2);
}

functions2[0]();  // 0
functions2[1]();  // 1

// Question 10: Closures vs classes
// Class approach
class Counter {
  constructor() {
    this.count = 0;
  }
  
  increment() {
    this.count++;
    console.log(this.count);
  }
}

const counter3 = new Counter();
counter3.increment();  // 1
counter3.increment();  // 2

// Closure approach (more private)
function createCounter2() {
  let count = 0;
  
  return {
    increment() {
      count++;
      console.log(count);
    },
    getCount() {
      return count;
    }
  };
}

const counter4 = createCounter2();
counter4.increment();  // 1
counter4.increment();  // 2

// Closure benefit: count is truly private
// Class drawback: this.count is accessible`,
  },
  {
    title: "Closure Patterns and Use Cases",
    description:
      "Common patterns and practical use cases for closures.",
    language: "JavaScript",
    code: `// CLOSURE PATTERNS

// Pattern 1: Memoization (caching)
function memoize(fn) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      console.log("From cache");
      return cache.get(key);
    }
    
    const result = fn.apply(this, args);
    cache.set(key, result);
    
    console.log("Calculated");
    return result;
  };
}

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const memoizedFib = memoize(fibonacci);
console.log(memoizedFib(40));  // Calculated
console.log(memoizedFib(40));  // From cache (fast!)

// Pattern 2: Once (execute only once)
function once(fn) {
  let called = false;
  let result;
  
  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

const initialize = once(function() {
  console.log("Initializing...");
  return { config: "loaded" };
});

initialize();  // "Initializing..."
initialize();  // No output (only runs once)

// Pattern 3: Rate limiting
function throttle(fn, delay) {
  let lastCall = 0;
  
  return function(...args) {
    const now = Date.now();
    
    if (now - lastCall >= delay) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

const throttledLog = throttle(() => console.log("Throttled"), 1000);
throttledLog();  // Logs
throttledLog();  // Ignored (too soon)

// Pattern 4: Debounce
function debounce(fn, delay) {
  let timeoutId;
  
  return function(...args) {
    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

const debouncedSearch = debounce((query) => {
  console.log("Searching:", query);
}, 500);

// Only executes after 500ms of no calls

// Pattern 5: Currying
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function(...nextArgs) {
        return curried.apply(this, [...args, ...nextArgs]);
      };
    }
  };
}

function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);
console.log(curriedAdd(1)(2)(3));  // 6
console.log(curriedAdd(1, 2)(3)); // 6
console.log(curriedAdd(1)(2, 3)); // 6
console.log(curriedAdd(1, 2, 3)); // 6

// Pattern 6: Stateful functions
function createStateMachine(initialState) {
  let state = initialState;
  
  return {
    getState() {
      return state;
    },
    transition(newState) {
      state = newState;
      console.log("State changed to:", state);
    },
    reset() {
      state = initialState;
      console.log("State reset to:", state);
    }
  };
}

const machine = createStateMachine("idle");
machine.getState();        // "idle"
machine.transition("loading");  // "State changed to: loading"
machine.getState();        // "loading"

// Pattern 7: Private state
function createGame() {
  let score = 0;
  let lives = 3;
  
  return {
    addScore(points) {
      score += points;
      console.log(\`Score: \${score}\`);
    },
    loseLife() {
      lives--;
      console.log(\`Lives: \${lives}\`);
      
      if (lives === 0) {
        console.log("Game Over!");
      }
    },
    getStatus() {
      return {
        score,
        lives,
        isAlive: lives > 0
      };
    }
  };
}

const game = createGame();
game.addScore(100);   // Score: 100
game.loseLife();      // Lives: 2
console.log(game.getStatus());  // { score: 100, lives: 2, isAlive: true }

// Can't manipulate score/lives directly!
// game.score = 9999;  // Doesn't affect real score

// Pattern 8: Event emitter with closure
function createEmitter() {
  const listeners = [];
  
  return {
    on(event, callback) {
      listeners.push({ event, callback });
      console.log(\`Listener added for \${event}\`);
    },
    emit(event, data) {
      listeners.forEach(listener => {
        if (listener.event === event) {
          listener.callback(data);
        }
      });
    },
    removeListener(event, callback) {
      const index = listeners.findIndex(
        l => l.event === event && l.callback === callback
      );
      
      if (index !== -1) {
        listeners.splice(index, 1);
      }
    }
  };
}

const emitter = createEmitter();

const handler = (data) => console.log("Received:", data);
emitter.on("message", handler);
emitter.emit("message", "Hello");  // "Received: Hello"

// Pattern 9: Lazy evaluation
function lazyLoad(getData) {
  let data = null;
  let loaded = false;
  
  return {
    get() {
      if (!loaded) {
        console.log("Loading data...");
        data = getData();
        loaded = true;
      } else {
        console.log("Returning cached data");
      }
      
      return data;
    },
    reset() {
      data = null;
      loaded = false;
    }
  };
}

const loadUser = lazyLoad(() => {
  return { name: "Alice", age: 25 };
});

console.log(loadUser.get());  // Loading data...
console.log(loadUser.get());  // Returning cached data

// Pattern 10: Module pattern
const Module = (function() {
  // Private
  let privateVar = 0;
  let privateMethod = () => console.log("private");
  
  // Public
  return {
    publicVar: 1,
    publicMethod() {
      privateVar++;
      console.log("public", privateVar);
    },
    getPrivate() {
      return privateMethod();
    }
  };
})();

Module.publicMethod();  // "public"
// Module.privateVar;  // undefined
// Module.privateMethod();  // Error!

// Question: How to test closures?
// Answer: Test through public interface
console.log(Module.publicVar);  // 1
Module.publicMethod();`,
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
    title: "Closures",
    body: "Functions that remember their lexical scope even after outer function returns.",
  },
  {
    icon: "💡",
    title: "Use Cases",
    body: "Data privacy, function factories, memoization, partial application.",
    isCode: true,
    code: "function outer() {\n  let count = 0;\n  return () => count++;\n}",
  },
  {
    icon: "🏭",
    title: "Patterns",
    body: "Memoize, throttle, debounce, curry, once, state machines.",
  },
  {
    icon: "⚠️",
    title: "Common Pitfalls",
    body: "Loops with var, memory leaks, this binding issues.",
  },
];

export default function ClosuresQuestionsPage() {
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
        <h1 className="text-4xl font-bold mb-3">Closures Questions</h1>
        <p className="text-yellow-200 text-base max-w-xl mx-auto leading-relaxed">
          Master closures - essential for JavaScript interviews.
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