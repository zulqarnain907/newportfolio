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
    title: "Try/Catch Basics",
    description:
      "Learn how to handle errors in asynchronous code using try/catch blocks.",
    language: "JavaScript",
    code: `// Error Handling with Try/Catch

// Basic try/catch structure:
// - try: Code that might throw error
// - catch: Handle the error if it happens
// - finally: Always runs (optional)

// Example 1: Basic try/catch
async function fetchData() {
  try {
    const response = await fetch("/api/data");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Example 2: Multiple error sources
async function loadUser(userId) {
  try {
    // Error 1: Network error
    const response = await fetch(\`/api/users/\${userId}\`);
    
    // Error 2: JSON parsing error
    const user = await response.json();
    
    // Error 3: accessing non-existent property
    console.log(user.name);
    
  } catch (error) {
    console.log("Something went wrong:", error);
  }
}

// Example 3: Different error types
async function validateData() {
  try {
    const data = await fetchData();
    
    if (!data.email) {
      throw new Error("Email is required");
    }
    
    if (!data.email.includes("@")) {
      throw new Error("Invalid email format");
    }
    
    console.log("Data valid!");
    
  } catch (error) {
    console.log(error.message);
  }
}

// Example 4: Finally block (always runs)
async function withCleanup() {
  try {
    showLoading();
    const data = await fetchData();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  } finally {
    hideLoading(); // Always runs!
  }
}

// Example 5: Return value from try/catch
async function getUser(userId) {
  try {
    const response = await fetch(\`/api/users/\${userId}\`);
    const user = await response.json();
    return user; // Return success
    
  } catch (error) {
    console.log("Error:", error);
    return null; // Return fallback
  }
}

const user = await getUser(123);
if (user) {
  console.log("User:", user.name);
} else {
  console.log("Failed to load user");
}
`,
  },
  {
    title: "Error Types",
    description:
      "Understanding different types of errors in JavaScript.",
    language: "JavaScript",
    code: `// Error Types in JavaScript

// 1. ReferenceError - Using undefined variable
try {
  console.log(undefinedVariable);
} catch (error) {
  console.log(error.name);    // "ReferenceError"
  console.log(error.message); // "undefinedVariable is not defined"
}

// 2. TypeError - Wrong type of operation
try {
  const num = 10;
  num(); // Trying to call number as function
} catch (error) {
  console.log(error.name);    // "TypeError"
  console.log(error.message); // "num is not a function"
}

// 3. SyntaxError - Invalid JavaScript syntax
// This would fail before runtime (parse error)
// const eval('invalid syntax');

// 4. RangeError - Number outside allowed range
try {
  const arr = [];
  arr.length = -1; // Length can't be negative
} catch (error) {
  console.log(error.name); // "RangeError"
}

// 5. URIError - Invalid URI encoding
try {
  decodeURIComponent("%");
} catch (error) {
  console.log(error.name); // "URIError"
}

// 6. Fetch Error - Network errors
try {
  const response = await fetch("https://invalid-url.com");
} catch (error) {
  console.log(error.name); // "TypeError"
  console.log("Network error:", error.message);
}

// 7. Custom Errors
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

try {
  throw new ValidationError("Invalid email format");
} catch (error) {
  console.log(error.name); // "ValidationError"
  console.log(error.message);
}

// Checking error types
function handleError(error) {
  if (error instanceof TypeError) {
    console.log("Type error:", error.message);
  } else if (error instanceof ReferenceError) {
    console.log("Reference error:", error.message);
  } else if (error instanceof ValidationError) {
    console.log("Validation error:", error.message);
  } else {
    console.log("Unknown error:", error);
  }
}
`,
  },
  {
    title: "Throwing Errors",
    description:
      "Learn how to create and throw custom errors.",
    language: "JavaScript",
    code: `// Throwing Errors

// Method 1: Throw a string (old way - not recommended)
function validateAge(age) {
  if (age < 18) {
    throw "Too young";
  }
  return true;
}

// Method 2: Throw an Error object (better)
function validateAge2(age) {
  if (age < 18) {
    throw new Error("User must be at least 18 years old");
  }
  return true;
}

// Method 3: Custom error class (best)
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.field = field;
    this.name = "ValidationError";
  }
}

class NetworkError extends Error {
  constructor(url, message) {
    super(message);
    this.url = url;
    this.name = "NetworkError";
  }
}

// Use custom errors
function validateUser(user) {
  if (!user.name) {
    throw new ValidationError("name", "Name is required");
  }
  if (!user.email) {
    throw new ValidationError("email", "Email is required");
  }
}

// Example: Form validation
async function submitForm(formData) {
  try {
    validateUser(formData);
    
    const response = await fetch("/api/users", {
      method: "POST",
      body: JSON.stringify(formData)
    });
    
    if (!response.ok) {
      throw new NetworkError("/api/users", "Server error");
    }
    
    return await response.json();
    
  } catch (error) {
    if (error instanceof ValidationError) {
      showFieldError(error.field, error.message);
    } else if (error instanceof NetworkError) {
      showError("Network problem. Please try again.");
    } else {
      showError("An unexpected error occurred.");
    }
  }
}

// Example: API with custom errors
async function fetchWithValidation(url, options = {}) {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const error = new Error(\`HTTP \${response.status}: \${response.statusText}\`);
      error.status = response.status;
      throw error;
    }
    
    return await response.json();
    
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("Invalid JSON response");
    }
    throw error; // Re-throw original error
  }
}
`,
  },
  {
    title: "Error Handling Best Practices",
    description:
      "Learn best practices for handling errors effectively.",
    language: "JavaScript",
    code: `// Error Handling Best Practices

// ✅ DO: Always handle errors
async function good() {
  try {
    const data = await fetchData();
    return data;
  } catch (error) {
    console.log("Error:", error);
    return fallbackData;
  }
}

// ❌ DON'T: Silently ignore errors
async function bad() {
  try {
    const data = await fetchData();
    return data;
  } catch (error) {
    // Nothing here - error is ignored!
  }
}

// ✅ DO: Log errors properly
async function withLogging() {
  try {
    const data = await fetchData();
    return data;
  } catch (error) {
    console.error("Failed to fetch data:", error);
    // Send to error tracking service
    reportError(error);
  }
}

// ✅ DO: Provide user-friendly messages
function showUserFriendlyError(error) {
  let message = "An error occurred";
  
  if (error instanceof NetworkError) {
    message = "Network connection failed. Please check your internet.";
  } else if (error instanceof ValidationError) {
    message = "Please check your input.";
  }
  
  alert(message);
}

// ✅ DO: Recover when possible
async function withRetry() {
  try {
    return await fetchData();
  } catch (error) {
    console.log("First attempt failed, retrying...");
    try {
      return await fetchData();
    } catch (error2) {
      console.log("Second attempt failed");
      return defaultData;
    }
  }
}

// ❌ DON'T: Catch and re-throw without adding value
async function pointless() {
  try {
    return await fetchData();
  } catch (error) {
    console.log(error);
    throw error; // Why catch if you re-throw?
  }
}

// ✅ DO: Only catch what you can handle
async function proper() {
  try {
    const data = await fetchData();
    return process(data);
  } catch (error) {
    if (canHandle(error)) {
      return handleError(error);
    }
    throw error; // Re-throw if can't handle
  }
}

// ✅ DO: Use error boundaries (React concept)
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    logError(error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <FallbackComponent />;
    }
    return this.props.children;
  }
}

// ✅ DO: Provide fallback/retry options
async function withUserOptions() {
  try {
    const data = await fetchData();
    return data;
  } catch (error) {
    return {
      error: true,
      message: "Failed to load",
      retry: () => fetchData()
    };
  }
}

const result = await withUserOptions();
if (result.error) {
  showError(result.message);
  // Show retry button
  retryButton.onclick = result.retry;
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
    icon: "🛡️",
    title: "Try/Catch",
    body: "Try code that might fail. Catch errors if they happen. Finally always runs.",
  },
  {
    icon: "⚠️",
    title: "Error Types",
    body: "ReferenceError, TypeError, SyntaxError, RangeError, URIError, Fetch errors.",
    isCode: true,
    code: "try {\n  await risky();\n} catch (error) {\n  console.log(error);\n}",
  },
  {
    icon: "🎯",
    title: "Throw",
    body: "Create errors with 'throw new Error()'. Use custom error classes for specific cases.",
  },
  {
    icon: "✅",
    title: "Best Practice",
    body: "Always catch async errors. Provide fallbacks. Log properly. Show user-friendly messages.",
  },
];

export default function ErrorHandlingPage() {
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
        <h1 className="text-4xl font-bold mb-3">Error Handling</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Handle errors gracefully in async code with try/catch.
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