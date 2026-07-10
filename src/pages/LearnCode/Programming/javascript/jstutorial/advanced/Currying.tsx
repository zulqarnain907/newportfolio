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
    title: "What is Currying?",
    description:
      "Currying transforms a function with multiple arguments into a sequence of functions, each taking one argument.",
    language: "JavaScript",
    code: `// Currying: Convert multi-argument function to single-argument functions

// Regular function
function add(a, b, c) {
  return a + b + c;
}

console.log(add(1, 2, 3)); // Output: 6

// Curried version
function curriedAdd(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

console.log(curriedAdd(1)(2)(3)); // Output: 6

// Breakdown:
// Step 1: curriedAdd(1) returns function(b)
// Step 2: function(b)(2) returns function(c)
// Step 3: function(c)(3) returns 1 + 2 + 3 = 6

// Benefits:
// - Specialize functions
// - Reuse partially applied functions
// - Create flexible function compositions
`,
  },
  {
    title: "Implementing Currying",
    description:
      "Create a curry function that transforms any function into curried version.",
    language: "JavaScript",
    code: `// Generic curry implementation

function curry(func) {
  return function curried(...args) {
    // If all arguments provided, call original function
    if (args.length >= func.length) {
      return func.apply(this, args);
    }
    
    // Otherwise, return function that takes more arguments
    return function(...nextArgs) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  };
}

// Usage
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

console.log(curriedAdd(1)(2)(3)); // Output: 6
console.log(curriedAdd(1, 2)(3)); // Output: 6
console.log(curriedAdd(1)(2, 3)); // Output: 6
console.log(curriedAdd(1, 2, 3)); // Output: 6

// Works with any function
function multiply(a, b) {
  return a * b;
}

const curriedMultiply = curry(multiply);
const double = curriedMultiply(2);
console.log(double(5)); // Output: 10

const tripple = curriedMultiply(3);
console.log(tripple(5)); // Output: 15

// Arrow function version
const curryArrow = (fn) => {
  return (...args) => {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return (...nextArgs) => curryArrow(fn)(...args, ...nextArgs);
  };
};
`,
  },
  {
    title: "Practical Currying Patterns",
    description:
      "Real-world examples of using currying for function composition and reusability.",
    language: "JavaScript",
    code: `// Pattern 1: Creating specialized functions

function greet(greeting, name, punctuation) {
  return \`\${greeting} \${name}\${punctuation}\`;
}

const curriedGreet = curry(greet);

// Create specialized greeters
const sayHello = curriedGreet("Hello");
const sayHi = curriedGreet("Hi");
const sayGoodMorning = curriedGreet("Good morning");

console.log(sayHello("Alice")("!")); // Hello Alice!
console.log(sayHi("Bob")(".")); // Hi Bob.
console.log(sayGoodMorning("Charlie")("!")); // Good morning Charlie!

// Pattern 2: Configuration presets
function createConfig(baseURL, timeout, retries) {
  return { baseURL, timeout, retries };
}

const curriedConfig = curry(createConfig);

// Create config builders
const devConfig = curriedConfig("http://localhost:3000");
const prodConfig = curriedConfig("https://api.example.com");

console.log(devConfig(5000)(3)); // { baseURL: "http://localhost:3000", timeout: 5000, retries: 3 }
console.log(prodConfig(10000)(5)); // { baseURL: "https://api.example.com", timeout: 10000, retries: 5 }

// Pattern 3: Event handlers with preset data
function logEvent(type, message, timestamp) {
  console.log(\`[\${timestamp}] \${type}: \${message}\`);
}

const curriedLogEvent = curry(logEvent);

const logError = curriedLogEvent("ERROR");
const logWarning = curriedLogEvent("WARNING");

console.log(logError("Something failed")("2024-01-01"));
console.log(logWarning("Check this")("2024-01-02"));

// Pattern 4: Composable functions
function compose(...fns) {
  return (x) => fns.reduceRight((v, f) => f(v), x);
}

function pipe(...fns) {
  return (x) => fns.reduce((v, f) => f(v), x);
}

const add1 = x => x + 1;
const double = x => x * 2;
const square = x => x * x;

// Compose: square(double(add1(3))) = square(8) = 64
const composed = compose(square, double, add1);
console.log(composed(3)); // Output: 64

// Pipe: square(double(add1(3))) = square(8) = 64
const piped = pipe(add1, double, square);
console.log(piped(3)); // Output: 64
`,
  },
  {
    title: "Currying vs Partial Application",
    description:
      "Understand the difference between currying and partial application.",
    language: "JavaScript",
    code: `// CURRYING: Transform f(a, b, c) → f(a)(b)(c)
// Always returns unary functions (one argument at a time)

function curry(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    }
    return function(...nextArgs) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  };
}

function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);
console.log(curriedAdd(1)(2)(3)); // One arg at a time
console.log(curriedAdd(1, 2)(3)); // Also works
console.log(curriedAdd(1)(2, 3)); // Also works

// PARTIAL APPLICATION: Fix some arguments, leave rest
// Returns function with preset arguments

function partial(fn, ...presetArgs) {
  return function(...laterArgs) {
    return fn(...presetArgs, ...laterArgs);
  };
}

function multiply(a, b, c) {
  return a * b * c;
}

const double = partial(multiply, 2);
const triple = partial(multiply, 3);

console.log(double(5, 10)); // 2 * 5 * 10 = 100
console.log(triple(5, 10)); // 3 * 5 * 10 = 150

// Comparison:
// Currying: f(a)(b)(c) - nested unary functions
// Partial: f(a, ...)(b, c) - preset some args, provide rest

// When to use which:
// CURRYING:
//   - Function composition
//   - Creating specialized functions
//   - Reusable function builders

// PARTIAL APPLICATION:
//   - Pre-fill common arguments
//   - Create function variants
//   - Dependency injection
`,
  },
  {
    title: "Advanced Currying Techniques",
    description:
      "Advanced patterns and techniques using currying.",
    language: "JavaScript",
    code: `// Technique 1: Currying with placeholder
function curryWithPlaceholder(func) {
  return function curried(...args) {
    // Check if all non-placeholder args are provided
    const hasPlaceholder = args.includes('_');
    const allProvided = !hasPlaceholder && args.length >= func.length;
    
    if (allProvided) {
      return func.apply(this, args);
    }
    
    return function(...nextArgs) {
      // Replace placeholders with next args
      const combinedArgs = args.map(arg => 
        arg === '_' ? nextArgs.shift() : arg
      ).concat(nextArgs);
      
      return curried.apply(this, combinedArgs);
    };
  };
}

function greet(greeting, name, punctuation) {
  return \`\${greeting} \${name}\${punctuation}\`;
}

const curriedGreet = curryWithPlaceholder(greet);
const sayHello = curriedGreet("Hello");
console.log(sayHello("_")("!")); // Hello !
console.log(sayHello("Alice")("!")); // Hello Alice!

// Technique 2: Auto-currying (Ramda style)
function autoCurry(func, arity = func.length) {
  return function curried(...args) {
    if (args.length >= arity) {
      return func.apply(this, args);
    }
    return function(...nextArgs) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  };
}

// Technique 3: Currying with Object parameters
function curryObject(func) {
  return function curried(obj) {
    // Get required parameter names
    const keys = Object.keys(obj);
    const requiredKeys = getRequiredKeys(func);
    
    // Check if all required params provided
    const hasAllRequired = requiredKeys.every(key => key in obj);
    
    if (hasAllRequired) {
      return func(obj);
    }
    
    return function(nextObj) {
      return curried({ ...obj, ...nextObj });
    };
  };
}

// Technique 4: Practical - Validation chain
function validate(schema) {
  return function(value) {
    if (schema.required && !value) {
      return { valid: false, error: "Required" };
    }
    if (schema.min && value < schema.min) {
      return { valid: false, error: \`Min: \${schema.min}\` };
    }
    if (schema.max && value > schema.max) {
      return { valid: false, error: \`Max: \${schema.max}\` };
    }
    return { valid: true, value };
  };
}

const curriedValidate = curry(validate);
const validateRequired = curriedValidate({ required: true });
const validateAge = curriedValidate({ min: 0, max: 150 });

console.log(validateRequired("")); // { valid: false, error: "Required" }
console.log(validateAge(25)); // { valid: true, value: 25 }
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
    title: "Currying",
    body: "Transform f(a, b, c) into f(a)(b)(c). Each call returns a function until all arguments provided.",
  },
  {
    icon: "⚡",
    title: "Benefits",
    body: "Create specialized functions, enable function composition, improve reusability.",
    isCode: true,
    code: "add(1, 2, 3)\ncurriedAdd(1)(2)(3)\nBoth give 6",
  },
  {
    icon: "🎯",
    title: "Use Cases",
    body: "Function composition, configuration builders, event handlers with preset data.",
  },
  {
    icon: "📦",
    title: "Partial vs Currying",
    body: "Currying: nested unary functions. Partial: preset some arguments. Both enable function specialization.",
  },
];

export default function CurryingPage() {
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
        <h1 className="text-4xl font-bold mb-3">Currying</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Transform functions for better composition and reusability.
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