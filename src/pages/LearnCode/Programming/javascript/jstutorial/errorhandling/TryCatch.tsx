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
    title: "What is Error Handling?",
    description:
      "Error handling allows you to gracefully handle runtime errors and prevent your program from crashing.",
    language: "JavaScript",
    code: `// ERROR HANDLING - Deal with errors gracefully
// Prevent crashes and provide better user experience

// What is an error?
// - Something went wrong during execution
// - Program can't continue normally
// - Need to handle or report it

// Types of errors:
// 1. SyntaxError - Code syntax is wrong
// 2. ReferenceError - Variable doesn't exist
// 3. TypeError - Wrong type of value
// 4. RangeError - Number out of range
// 5. URIError - Invalid URI
// 6. EvalError - eval() function error
// 7. AggregateError - Multiple errors

// Why handle errors?
// - Prevent crashes
// - Provide meaningful messages
// - Log errors for debugging
// - Allow program to continue
// - Better user experience

// Without error handling:
// Program crashes
// User sees scary error message
// Data might be lost

// With error handling:
// Graceful error messages
// Program continues or exits safely
// Errors logged for debugging`,
  },
  {
    title: "Try/Catch Blocks",
    description:
      "Use try/catch to handle errors gracefully.",
    language: "JavaScript",
    code: `// TRY/CATCH - Handle errors gracefully

// Basic syntax:
try {
  // Code that might throw an error
} catch (error) {
  // Handle the error
} finally {
  // Always runs (optional)
}

// Example 1: Basic try/catch
function divide(a, b) {
  try {
    if (b === 0) {
      throw new Error("Can't divide by zero");
    }
    
    const result = a / b;
    console.log("Result:", result);
    return result;
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
}

divide(10, 2);  // Result: 5
divide(10, 0);  // Error: Can't divide by zero

// Example 2: Different error types
try {
  // This will throw a ReferenceError
  console.log(undeclaredVariable);
} catch (error) {
  console.log("Error type:", error.name);
  console.log("Error message:", error.message);
  console.log("Error stack:", error.stack);
}

// Example 3: Multiple catch blocks (ES2022)
try {
  // Some code
} catch (error) {
  if (error instanceof TypeError) {
    console.log("Type error:", error.message);
  } else if (error instanceof ReferenceError) {
    console.log("Reference error:", error.message);
  } else {
    console.log("Unknown error:", error);
  }
}

// Example 4: Finally block
function processFile(filename) {
  let file;
  
  try {
    file = openFile(filename);
    console.log("Processing:", file.name);
    // Process file...
  } catch (error) {
    console.error("Failed to process:", error.message);
  } finally {
    // Always runs (success or failure)
    if (file) {
      closeFile(file);
      console.log("File closed");
    }
  }
}

// Example 5: Nested try/catch
function complexOperation() {
  try {
    try {
      // Inner operation
      const data = JSON.parse(invalidJson);
    } catch (innerError) {
      console.log("Inner error:", innerError.message);
      // Handle or re-throw
      throw new Error("Failed to parse JSON");
    }
    
    // Outer operation
  } catch (outerError) {
    console.log("Outer error:", outerError.message);
  }
}

// Example 6: Return values in try/catch
function safeParse(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

const result1 = safeParse('{"name":"Alice"}');
console.log(result1); // { success: true, data: {...} }

const result2 = safeParse('invalid json');
console.log(result2); // { success: false, error: "..." }

// Example 7: Throwing custom errors
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function validateAge(age) {
  if (typeof age !== "number") {
    throw new ValidationError("Age must be a number");
  }
  
  if (age < 0 || age > 150) {
    throw new ValidationError("Age must be between 0 and 150");
  }
  
  return true;
}

try {
  validateAge("25");  // ValidationError
} catch (error) {
  if (error instanceof ValidationError) {
    console.log("Validation failed:", error.message);
  }
}

// Example 8: Error handling in async code
async function fetchData(url) {
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch failed:", error.message);
    return null;
  }
}`,
  },
  {
    title: "Throw and Custom Errors",
    description:
      "Creating and throwing custom errors for better error handling.",
    language: "JavaScript",
    code: `// THROW AND CUSTOM ERRORS

// Throwing errors
function calculateArea(width, height) {
  if (width <= 0) {
    throw new Error("Width must be positive");
  }
  
  if (height <= 0) {
    throw new Error("Height must be positive");
  }
  
  return width * height;
}

try {
  const area = calculateArea(-5, 10);
} catch (error) {
  console.error(error.message); // "Width must be positive"
}

// Custom error classes
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.name = this.constructor.name;
    
    // Capture stack trace (V8)
    Error.captureStackTrace(this, this.constructor);
  }
}

class NotFoundError extends AppError {
  constructor(message) {
    super(message, 404);
  }
}

class ValidationError2 extends AppError {
  constructor(message, field) {
    super(message, 400);
    this.field = field;
  }
}

class AuthError extends AppError {
  constructor(message) {
    super(message, 401);
  }
}

// Using custom errors
function getUser(id) {
  if (!id) {
    throw new ValidationError2("ID is required", "id");
  }
  
  const user = database.findUser(id);
  
  if (!user) {
    throw new NotFoundError(\`User \${id} not found\`);
  }
  
  if (!user.isActive) {
    throw new AuthError("User is not active");
  }
  
  return user;
}

// Error handling with custom errors
try {
  const user = getUser("123");
  console.log("User:", user);
} catch (error) {
  if (error instanceof ValidationError2) {
    console.log(\`Validation error in \${error.field}: \${error.message}\`);
  } else if (error instanceof NotFoundError) {
    console.log("Not found:", error.message);
  } else if (error instanceof AuthError) {
    console.log("Auth error:", error.message);
  } else {
    console.log("Unknown error:", error.message);
  }
  
  // Log error
  logError(error);
  
  // Show user-friendly message
  showError("Something went wrong. Please try again.");
}

// Error handling utilities
function logError(error) {
  console.error("Error:", {
    name: error.name,
    message: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString()
  });
}

function showError(message) {
  const errorDiv = document.querySelector("#error");
  errorDiv.textContent = message;
  errorDiv.style.display = "block";
}

// Example: API error handling
class APIError extends AppError {
  constructor(message, statusCode, response) {
    super(message, statusCode);
    this.response = response;
  }
}

async function apiCall(endpoint) {
  try {
    const response = await fetch(endpoint);
    
    if (!response.ok) {
      let errorMessage;
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.message;
      } catch {
        errorMessage = response.statusText;
      }
      
      throw new APIError(
        errorMessage,
        response.status,
        response
      );
    }
    
    return await response.json();
  } catch (error) {
    if (error instanceof APIError) {
      console.log(\`API error \${error.statusCode}: \${error.message}\`);
    } else {
      console.log("Network error:", error.message);
    }
    
    throw error; // Re-throw for caller to handle
  }
}

// Example: Input validation
function validateEmail(email) {
  const errors = [];
  
  if (!email) {
    errors.push(new ValidationError2("Email is required", "email"));
  }
  
  if (email && !email.includes("@")) {
    errors.push(new ValidationError2("Email must contain @", "email"));
  }
  
  if (errors.length > 0) {
    throw new AggregateError(errors, "Validation failed");
  }
  
  return true;
}

// Example: Safe JSON parsing
function safeJSONParse(jsonString, defaultValue = null) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.warn("Invalid JSON:", error.message);
    return defaultValue;
  }
}

const data = safeJSONParse('{"name":"Alice"}', {});
const badData = safeJSONParse('invalid', { name: "Default" });

// Example: Retry logic
async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fetch(url);
    } catch (error) {
      console.log(\`Attempt \${i + 1} failed\`);
      
      if (i === retries - 1) {
        throw new Error(\`Failed after \${retries} attempts\`);
      }
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}`,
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
    title: "Error Handling",
    body: "Catch and handle errors gracefully. Prevent crashes.",
  },
  {
    icon: "🎯",
    title: "Try/Catch",
    body: "Wrap risky code in try, handle errors in catch, cleanup in finally.",
    isCode: true,
    code: "try {\n  // risky code\n} catch (error) {\n  // handle error\n} finally {\n  // cleanup\n}",
  },
  {
    icon: "⚠️",
    title: "Throw",
    body: "Create and throw custom errors. Use instanceof to check types.",
  },
  {
    icon: "💡",
    title: "Best Practice",
    body: "Always handle errors, log them, show user-friendly messages.",
  },
];

export default function TryCatchPage() {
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
        <h1 className="text-4xl font-bold mb-3">try/catch</h1>
        <p className="text-red-200 text-base max-w-xl mx-auto leading-relaxed">
          Handle errors gracefully and prevent crashes.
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