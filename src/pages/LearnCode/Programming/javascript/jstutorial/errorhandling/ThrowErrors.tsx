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
    title: "Throwing Errors",
    description:
      "Use throw to create and raise errors when something goes wrong.",
    language: "JavaScript",
    code: `// THROW KEYWORD - Raise errors manually
// Signal that something went wrong

// throw statement:
// - Creates an error
// - Stops normal execution
// - Transfers control to catch block

// Basic syntax:
throw new Error("Something went wrong");

// Example 1: Basic throw
function withdraw(amount) {
  const balance = 1000;
  
  if (amount > balance) {
    throw new Error("Insufficient funds");
  }
  
  if (amount <= 0) {
    throw new Error("Amount must be positive");
  }
  
  return balance - amount;
}

try {
  withdraw(1500);  // Throws: Insufficient funds
} catch (error) {
  console.error(error.message);
}

// Example 2: Throw different types
function processInput(input) {
  if (typeof input !== "string") {
    throw new TypeError("Input must be a string");
  }
  
  if (input.length < 3) {
    throw new RangeError("Input must be at least 3 characters");
  }
  
  if (!input.includes("@")) {
    throw new Error("Invalid email format");
  }
  
  return true;
}

// Example 3: Throw custom objects
function validateUser(user) {
  const errors = [];
  
  if (!user.name) {
    errors.push({ field: "name", message: "Name is required" });
  }
  
  if (!user.email) {
    errors.push({ field: "email", message: "Email is required" });
  }
  
  if (errors.length > 0) {
    throw {
      type: "ValidationError",
      errors: errors,
      timestamp: new Date().toISOString()
    };
  }
  
  return true;
}

try {
  validateUser({ name: "Alice" });  // Missing email
} catch (error) {
  console.log("Validation failed:", error.errors);
}

// Example 4: Re-throwing errors
function processData(data) {
  try {
    const parsed = JSON.parse(data);
    return parsed;
  } catch (error) {
    // Log original error
    console.error("Parse error:", error);
    
    // Re-throw with more context
    throw new Error("Failed to process data: " + error.message);
  }
}

try {
  processData("invalid json");
} catch (error) {
  console.error(error.message);
  // "Failed to process data: Unexpected token..."
}

// Example 5: Throw without new (not recommended)
throw "String error";  // Works but not best practice
throw 42;               // Number error
throw true;             // Boolean error

// Better to always use Error object:
throw new Error("Message");

// Example 6: Error propagation
// Error bubbles up the call stack until caught

function level1() {
  level2();
}

function level2() {
  level3();
}

function level3() {
  throw new Error("Error at level 3");
}

try {
  level1();
} catch (error) {
  console.log("Caught at top level:", error.message);
  // "Error at level 3"
}

// Example 7: Conditional throws
function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero");
  }
  
  return a / b;
}

function safeDivide(a, b) {
  try {
    return divide(a, b);
  } catch (error) {
    console.warn(error.message);
    return 0; // Default value
  }
}

// Example 8: Assertions
function assert(condition, message) {
  if (!condition) {
    throw new Error("Assertion failed: " + message);
  }
}

function setAge(age) {
  assert(typeof age === "number", "Age must be a number");
  assert(age > 0, "Age must be positive");
  assert(age < 150, "Age must be realistic");
  
  return age;
}

try {
  setAge(-5);
} catch (error) {
  console.error(error.message);
  // "Assertion failed: Age must be positive"
}`,
  },
  {
    title: "Error Types and When to Throw",
    description:
      "Understanding different error types and when to use them.",
    language: "JavaScript",
    code: `// ERROR TYPES - Built-in JavaScript errors

// Built-in error types:
// 1. Error - Generic error
// 2. SyntaxError - Syntax mistakes
// 3. ReferenceError - Undefined variable
// 4. TypeError - Wrong type
// 5. RangeError - Number out of range
// 6. URIError - Invalid URI
// 7. EvalError - eval() error (rarely used)
// 8. AggregateError - Multiple errors (ES2021)

// Example 1: Error (generic)
throw new Error("Something went wrong");

// Use for: General errors without specific type

// Example 2: SyntaxError
// Usually thrown by JavaScript engine
// Can throw manually:
function parseConfig(config) {
  try {
    JSON.parse(config);
  } catch (error) {
    throw new SyntaxError("Invalid configuration format");
  }
}

// Example 3: ReferenceError
function getProperty(obj, prop) {
  if (!obj.hasOwnProperty(prop)) {
    throw new ReferenceError(\`Property '\${prop}' does not exist\`);
  }
  
  return obj[prop];
}

// Example 4: TypeError
function setAge(age) {
  if (typeof age !== "number") {
    throw new TypeError(\`Age must be a number, got \${typeof age}\`);
  }
  
  return age;
}

function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Arguments must be numbers");
  }
  
  return a / b;
}

// Example 5: RangeError
function factorial(n) {
  if (n < 0) {
    throw new RangeError("Factorial not defined for negative numbers");
  }
  
  if (n > 170) {
    throw new RangeError("Result would be too large");
  }
  
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  
  return result;
}

// Example 6: URIError
function decodeURI(uri) {
  try {
    return decodeURIComponent(uri);
  } catch (error) {
    throw new URIError("Invalid URI: " + uri);
  }
}

// Example 7: AggregateError
async function validateAll(inputs) {
  const errors = [];
  
  if (!inputs.name) {
    errors.push(new Error("Name is required"));
  }
  
  if (!inputs.email) {
    errors.push(new Error("Email is required"));
  }
  
  if (!inputs.password) {
    errors.push(new Error("Password is required"));
  }
  
  if (errors.length > 0) {
    throw new AggregateError(errors, "Validation failed");
  }
  
  return true;
}

try {
  await validateAll({});
} catch (error) {
  if (error instanceof AggregateError) {
    console.log("Multiple errors:");
    error.errors.forEach((e, i) => {
      console.log(\`  \${i + 1}. \${e.message}\`);
    });
  }
}

// Example 8: Custom error types
class ValidationError3 extends Error {
  constructor(field, message) {
    super(message);
    this.field = field;
    this.name = "ValidationError";
  }
}

class NotFoundError extends Error {
  constructor(resource, id) {
    super(\`\${resource} not found: \${id}\`);
    this.resource = resource;
    this.id = id;
    this.name = "NotFoundError";
  }
}

class AuthError extends Error {
  constructor(message) {
    super(message);
    this.name = "AuthError";
    this.statusCode = 401;
  }
}

class APIError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "APIError";
    this.statusCode = statusCode;
  }
}

// Using custom errors
function fetchUser(id) {
  if (!id) {
    throw new ValidationError3("id", "ID is required");
  }
  
  const user = database.find(id);
  
  if (!user) {
    throw new NotFoundError("User", id);
  }
  
  return user;
}

// Example 9: Error handling best practices
// DO:
// ✅ Throw specific error types
// ✅ Include helpful messages
// ✅ Add context to errors
// ✅ Log errors for debugging

// DON'T:
// ❌ Catch and ignore errors silently
// ❌ Throw strings or numbers
// ❌ Lose error context
// ❌ Swallow errors without logging

// Good example:
try {
  await api.getUser(id);
} catch (error) {
  if (error instanceof NotFoundError) {
    showNotFoundMessage();
  } else if (error instanceof AuthError) {
    redirectToLogin();
  } else {
    logError(error);
    showGenericError();
  }
}

// Bad example:
try {
  await api.getUser(id);
} catch (error) {
  // Ignoring errors!
}`,
  },
  {
    title: "Error Handling Patterns",
    description:
      "Common patterns and best practices for handling errors.",
    language: "JavaScript",
    code: `// ERROR HANDLING PATTERNS

// Pattern 1: Result object pattern
function parseJSON(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

const result = parseJSON('{"name":"Alice"}');
if (result.success) {
  console.log(result.data);
} else {
  console.error("Parse failed:", result.error);
}

// Pattern 2: Callback with error
function fetchData(url, callback) {
  fetch(url)
    .then(response => response.json())
    .then(data => callback(null, data))
    .catch(error => callback(error, null));
}

// Usage
fetchData("/api/users", (error, users) => {
  if (error) {
    console.error("Failed:", error);
    return;
  }
  
  console.log("Users:", users);
});

// Pattern 3: Railway oriented programming
// Chain operations that can fail
function validateInput(input) {
  if (!input) {
    throw new Error("Input required");
  }
  return input;
}

function processData(data) {
  return data.toUpperCase();
}

function saveData(processed) {
  return { saved: true, data: processed };
}

// Chain them
try {
  const result = saveData(
    processData(
      validateInput("hello")
    )
  );
  console.log(result);
} catch (error) {
  console.error("Pipeline failed:", error.message);
}

// Pattern 4: Retry with exponential backoff
async function fetchWithRetry(url, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url);
      return response;
    } catch (error) {
      console.log(\`Attempt \${i + 1} failed\`);
      
      if (i === maxRetries - 1) {
        throw error; // Last attempt failed
      }
      
      // Wait: 1s, 2s, 4s, 8s...
      const delay = Math.pow(2, i) * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

// Pattern 5: Circuit breaker
class CircuitBreaker {
  constructor(fn, threshold = 3, timeout = 5000) {
    this.fn = fn;
    this.threshold = threshold;
    this.timeout = timeout;
    this.failures = 0;
    this.lastFailure = null;
    this.state = "closed"; // closed, open, half-open
  }
  
  async call(...args) {
    if (this.state === "open") {
      // Check if timeout has passed
      if (Date.now() - this.lastFailure > this.timeout) {
        this.state = "half-open";
      } else {
        throw new Error("Circuit breaker is open");
      }
    }
    
    try {
      const result = await this.fn(...args);
      
      // Success - reset
      if (this.state === "half-open") {
        this.state = "closed";
        this.failures = 0;
      }
      
      return result;
    } catch (error) {
      this.failures++;
      this.lastFailure = Date.now();
      
      if (this.failures >= this.threshold) {
        this.state = "open";
      }
      
      throw error;
    }
  }
}

// Usage
const apiCall = new CircuitBreaker(
  () => fetch("/api/data").then(r => r.json()),
  3, // 3 failures
  5000 // 5 second timeout
);

// Pattern 6: Error boundaries (conceptual)
// Can't use in plain JS, but concept applies
const sections = {
  async loadUser() {
    try {
      return await api.getUser();
    } catch (error) {
      return { error: "Failed to load user" };
    }
  },
  
  async loadPosts() {
    try {
      return await api.getPosts();
    } catch (error) {
      return { error: "Failed to load posts" };
    }
  },
  
  async loadComments() {
    try {
      return await api.getComments();
    } catch (error) {
      return { error: "Failed to load comments" };
    }
  }
};

// Pattern 7: Global error handler
window.addEventListener("error", (event) => {
  console.error("Global error:", event.error);
  // Send to error tracking service
  sendToSentry(event.error);
});

window.addEventListener("unhandledrejection", (event) => {
  console.error("Unhandled promise rejection:", event.reason);
  sendToSentry(event.reason);
});

// Pattern 8: Safe wrappers
const safeJSONParse = (str, defaultValue) => {
  try {
    return JSON.parse(str);
  } catch {
    return defaultValue;
  }
};

const safeAsync = (fn) => {
  return async (...args) => {
    try {
      return [null, await fn(...args)];
    } catch (error) {
      return [error, null];
    }
  };
};

// Usage
const [error, user] = await safeAsync(fetchUser)(id);
if (error) {
  console.error(error);
}

// Pattern 9: Error middleware
class ErrorHandler {
  constructor() {
    this.middlewares = [];
  }
  
  use(middleware) {
    this.middlewares.push(middleware);
  }
  
  handle(error) {
    for (const middleware of this.middlewares) {
      const result = middleware(error);
      if (result) return result;
    }
    
    console.error("Unhandled error:", error);
  }
}

const handler = new ErrorHandler();

handler.use((error) => {
  if (error instanceof ValidationError) {
    return { message: "Please check your input" };
  }
});

handler.use((error) => {
  if (error instanceof NotFoundError) {
    return { message: "Resource not found" };
  }
});

// Pattern 10: Finally cleanup
function withCleanup(operation, cleanup) {
  return async (...args) => {
    let result;
    
    try {
      result = await operation(...args);
      return result;
    } finally {
      await cleanup(result);
    }
  };
}

// Usage
const readFile = withCleanup(
  async (filename) => {
    const file = await open(filename);
    return await file.read();
  },
  async (result, file) => {
    if (file) await file.close();
  }
);`,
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
    icon: "🎯",
    title: "Throw",
    body: "Raise errors with throw. Stops execution, transfers to catch.",
  },
  {
    icon: "⚠️",
    title: "Error Types",
    body: "Error, TypeError, ReferenceError, RangeError, URIError, AggregateError.",
    isCode: true,
    code: "throw new Error('message');\nthrow new TypeError('wrong type');\nthrow new RangeError('out of range');",
  },
  {
    icon: "🔧",
    title: "Custom Errors",
    body: "Create custom error classes by extending Error. Add custom properties.",
  },
  {
    icon: "💡",
    title: "Best Practice",
    body: "Throw specific errors, include context, handle appropriately.",
  },
];

export default function ThrowErrorsPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-red-600 to-pink-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Error Handling & Debugging
        </span>
        <h1 className="text-4xl font-bold mb-3">Throw Errors</h1>
        <p className="text-red-200 text-base max-w-xl mx-auto leading-relaxed">
          Create and throw errors when something goes wrong.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-red-100 text-red-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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