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
    title: "Rest Parameters Basics",
    description:
      "Rest parameters collect all remaining arguments into an array. Use the spread operator (...) before the parameter name.",
    language: "JavaScript",
    code: `// Without rest parameters (old way using arguments)
function sumOld() {
  const args = Array.from(arguments);
  return args.reduce((sum, num) => sum + num, 0);
}

console.log(sumOld(1, 2, 3)); // Output: 6
console.log(sumOld(1, 2, 3, 4, 5)); // Output: 15

// With rest parameters (modern ES6+ way)
function sum(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

console.log(sum(1, 2, 3)); // Output: 6
console.log(sum(1, 2, 3, 4, 5)); // Output: 15

// Rest parameter must be the last parameter
function greet(greeting, ...names) {
  return \`\${greeting}, \${names.join(" and ")}!\`;
}

console.log(greet("Hello", "Alice")); // Output: Hello, Alice!
console.log(greet("Hi", "Alice", "Bob", "Charlie"));
// Output: Hi, Alice and Bob and Charlie!

// Only one rest parameter allowed
function example(a, ...rest, z) {
  // Error! Rest must be last
}

function example2(a, ...rest, ...more) {
  // Error! Only one rest allowed
}
`,
  },
  {
    title: "Rest Parameters with Regular Parameters",
    description:
      "Combine regular parameters with rest parameters for flexible function signatures.",
    language: "JavaScript",
    code: `// Mix regular and rest parameters
function filter(type, ...items) {
  return items.filter(item => item.type === type);
}

const products = [
  { name: "Laptop", type: "electronics" },
  { name: "Mouse", type: "electronics" },
  { name: "Shirt", type: "clothing" },
  { name: "Pants", type: "clothing" }
];

console.log(filter("electronics", ...products));
// Output: [{ name: "Laptop", type: "electronics" }, { name: "Mouse", type: "electronics" }]

// Real-world example: Multiple group chat recipients
function sendMessage(from, to, ...messageParts) {
  const message = messageParts.join(" ");
  return \`From: \${from} | To: \${to} | Message: \${message}\`;
}

console.log(sendMessage("Alice", "Bob", "Hey", "how", "are", "you?"));
// Output: From: Alice | To: Bob | Message: Hey how are you?

// Constructor function with rest
function Person(name, ...skills) {
  this.name = name;
  this.skills = skills;
}

const person1 = new Person("Alice", "JavaScript", "React", "Node.js");
console.log(person1);
// Output: { name: "Alice", skills: ["JavaScript", "React", "Node.js"] }

// Math operations with variable arguments
function multiply(...numbers) {
  if (numbers.length === 0) return 1;
  return numbers.reduce((product, num) => product * num, 1);
}

console.log(multiply(2, 3)); // Output: 6
console.log(multiply(2, 3, 4)); // Output: 24
console.log(multiply()); // Output: 1
`,
  },
  {
    title: "Rest Parameters in Arrow Functions",
    description:
      "Rest parameters work the same way in arrow functions as in regular functions.",
    language: "JavaScript",
    code: `// Rest parameters in arrow functions
const sum = (...numbers) => {
  return numbers.reduce((sum, num) => sum + num, 0);
};

console.log(sum(1, 2, 3, 4, 5)); // Output: 15

// With regular and rest parameters
const greet = (greeting, ...names) => {
  return \`\${greeting}, \${names.join(" and ")}!\`;
};

console.log(greet("Hello", "Alice", "Bob"));
// Output: Hello, Alice and Bob!

// Arrow function with single rest parameter
const multiply = (...numbers) => {
  return numbers.reduce((product, num) => product * num, 1);
};

console.log(multiply(2, 3, 4)); // Output: 24

// Arrow function returning object
const createUser = (...skills) => ({
  id: Date.now(),
  skills: skills,
  skillCount: skills.length
});

const user = createUser("JavaScript", "React", "Node.js");
console.log(user);
// Output: { id: 1234567890, skills: ["JavaScript", "React", "Node.js"], skillCount: 3 }

// Practical: Event handler with rest
const handleClick = (event, ...args) => {
  console.log("Event type:", event.type);
  console.log("Additional args:", args);
};

handleClick({ type: "click" }, "arg1", "arg2", "arg3");
`,
  },
  {
    title: "Rest vs Arguments Object",
    description:
      "Compare rest parameters with the older arguments object to understand the differences.",
    language: "JavaScript",
    code: `// Rest Parameters (Modern - Preferred)
function restExample(...args) {
  console.log(args); // Real array
  console.log(Array.isArray(args)); // true
  console.log(args.length); // Number of arguments
  console.log(args.map(x => x * 2)); // Can use array methods
  console.log(args.filter(x => x > 5)); // Can use filter
}

restExample(1, 2, 3, 4, 5, 6);

// Arguments Object (Old - Avoid)
function argumentsExample() {
  console.log(arguments); // Array-like object
  console.log(Array.isArray(arguments)); // false
  console.log(arguments.length); // Number of arguments
  // console.log(arguments.map(x => x * 2)); // Error! No map method
  console.log(Array.from(arguments).map(x => x * 2)); // Need to convert first
}

argumentsExample(1, 2, 3, 4, 5, 6);

// Key differences:
// 1. Rest parameters are real arrays
// 2. Rest parameters work with arrow functions (arguments doesn't)
// 3. Rest parameters work with other array methods
// 4. Rest parameters are more explicit and readable

// Arrow function and arguments
const arrowFunc = () => {
  // console.log(arguments); // Error! Not available
  // console.log(...args); // Works!
};

// Combining with regular function for comparison
function compare(...rest) {
  console.log("Rest:", rest); // Array
  // console.log(arguments); // Array-like
}

compare(1, 2, 3, 4, 5);

// Practical example with rest
function createProduct(name, price, ...tags) {
  return {
    name,
    price,
    tags: tags,
    tagCount: tags.length
  };
}

const product = createProduct("Laptop", 999, "electronics", "sale", "new");
console.log(product);
// Output: { name: "Laptop", price: 999, tags: ["electronics", "sale", "new"], tagCount: 3 }
`,
  },
  {
    title: "Rest Parameters with Destructuring",
    description:
      "Combine rest parameters with destructuring for powerful pattern matching.",
    language: "JavaScript",
    code: `// Destructure first, rest the rest
function processUser(name, ...rest) {
  const { age, email } = rest[0] || {};
  const hobbies = rest[1] || [];
  
  return {
    name,
    age,
    email,
    hobbies
  };
}

console.log(processUser("Alice", { age: 25, email: "alice@example.com" }, ["reading", "coding"]));

// Array destructuring with rest
const [first, second, ...remaining] = [1, 2, 3, 4, 5];
console.log(first); // Output: 1
console.log(second); // Output: 2
console.log(remaining); // Output: [3, 4, 5]

// Object with rest
function createConfig({ debug, ...settings }) {
  return {
    debug,
    settings,
    isDevelopment: debug
  };
}

const config = createConfig({
  debug: true,
  timeout: 5000,
  retries: 3,
  endpoint: "/api"
});

console.log(config);
// Output: { debug: true, settings: { timeout: 5000, retries: 3, endpoint: "/api" }, isDevelopment: true }

// Function with object rest
function formatContact({ name, email, ...rest }) {
  return {
    displayName: name.toUpperCase(),
    contactEmail: email.toLowerCase(),
    metadata: rest
  };
}

const contact = formatContact({
  name: "Alice",
  email: "ALICE@EXAMPLE.COM",
  phone: "123-456-7890",
  department: "Engineering"
});

console.log(contact);
// Output: { displayName: "ALICE", contactEmail: "alice@example.com", metadata: { phone: "123-456-7890", department: "Engineering" } }
`,
  },
  {
    title: "Real-World Example: Logging Function",
    description:
      "Create a flexible logging function using rest parameters.",
    language: "JavaScript",
    code: `// Flexible logging function with rest parameters
const Logger = {
  logs: [],
  
  log(level, ...messages) {
    const timestamp = new Date().toISOString();
    const message = messages.join(" ");
    const logEntry = { timestamp, level, message };
    
    this.logs.push(logEntry);
    this.display(level, timestamp, message);
  },
  
  info(...messages) {
    this.log("INFO", ...messages);
  },
  
  warn(...messages) {
    this.log("WARN", ...messages);
  },
  
  error(...messages) {
    this.log("ERROR", ...messages);
  },
  
  debug(...messages) {
    this.log("DEBUG", ...messages);
  },
  
  display(level, timestamp, message) {
    const colors = {
      INFO: "color: blue",
      WARN: "color: orange",
      ERROR: "color: red",
      DEBUG: "color: gray"
    };
    
    console.log(
      \`[\${timestamp}] [\${level}] \${message}\`,
      colors[level] || ""
    );
  },
  
  getLogs(level = null) {
    if (level) {
      return this.logs.filter(log => log.level === level);
    }
    return this.logs;
  }
};

// Usage
Logger.info("Application started");
Logger.debug("Loading configuration", { debug: true });
Logger.warn("High memory usage detected", "Memory:", "85%");
Logger.error("Failed to connect to database", "Error: Timeout");

console.log("\\nAll logs:", Logger.getLogs().length);
console.log("Error logs:", Logger.getLogs("ERROR").length);
`,
  },
];

const concepts = [
  {
    icon: "📦",
    title: "Rest Parameters",
    body: "Collect all remaining arguments into an array. Use ... before parameter name. Must be last parameter.",
  },
  {
    icon: "📋",
    title: "Syntax",
    body: "function sum(a, b, ...rest) {}. The ...rest collects all arguments after a and b into an array.",
    isCode: true,
    code: "function sum(a, b, ...rest) {\n  console.log(rest); // Array\n}",
  },
  {
    icon: "⚡",
    title: "Array Methods",
    body: "Rest parameters are real arrays, unlike the arguments object. Use map, filter, reduce directly.",
  },
  {
    icon: "🎯",
    title: "Best Practices",
    body: "Use rest parameters instead of arguments object. Works with arrow functions. Only one rest parameter allowed.",
  },
];

export default function RestParametersPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Functions
        </span>
        <h1 className="text-4xl font-bold mb-3">Rest Parameters</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Collect multiple arguments into an array using ... syntax.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center">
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
                  className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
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