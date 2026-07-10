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
    title: "Basic Default Parameters",
    description:
      "Default parameters allow you to set default values for function parameters that are used when no argument is provided.",
    language: "JavaScript",
    code: `// Without default parameters (old way)
function greetOld(name) {
  if (name === undefined) {
    name = "Guest";
  }
  return "Hello, " + name;
}

console.log(greetOld()); // Output: Hello, Guest
console.log(greetOld("Alice")); // Output: Hello, Alice

// With default parameters (ES6+ - cleaner!)
function greet(name = "Guest") {
  return "Hello, " + name;
}

console.log(greet()); // Output: Hello, Guest
console.log(greet("Alice")); // Output: Hello, Alice
console.log(greet(undefined)); // Output: Hello, Guest
console.log(greet(null)); // Output: Hello, null

// Multiple default parameters
function createUser(name, age = 18, role = "user") {
  return { name, age, role };
}

console.log(createUser("John"));
// Output: { name: "John", age: 18, role: "user" }

console.log(createUser("Jane", 25));
// Output: { name: "Jane", age: 25, role: "user" }

console.log(createUser("Bob", 30, "admin"));
// Output: { name: "Bob", age: 30, role: "admin" }
`,
  },
  {
    title: "Default Parameters with Expressions",
    description:
      "Default parameters can be any expression including function calls, calculations, or other variables.",
    language: "JavaScript",
    code: `// Default parameter as expression
function getPrice(price, tax = price * 0.1) {
  return price + tax;
}

console.log(getPrice(100)); // Output: 110
console.log(getPrice(200)); // Output: 220

// Default parameter as function call
function getTime() {
  return new Date().toISOString();
}

function logMessage(message, timestamp = getTime()) {
  console.log(\`[\${timestamp}] \${message}\`);
}

logMessage("System started");
// Output: [2024-01-01T12:00:00.000Z] System started

// Default parameter as object
function createConfig(options = { debug: false, verbose: true }) {
  return {
    debug: options.debug,
    verbose: options.verbose
  };
}

console.log(createConfig());
// Output: { debug: false, verbose: true }

console.log(createConfig({ debug: true }));
// Output: { debug: true, verbose: true }

// Default with array
function multiplyArray(arr = [1, 2, 3]) {
  return arr.reduce((a, b) => a * b, 1);
}

console.log(multiplyArray()); // Output: 6
console.log(multiplyArray([2, 3, 4])); // Output: 24
`,
  },
  {
    title: "Default Parameters with Previous Parameters",
    description:
      "You can use earlier parameters in the default value expression of later parameters.",
    language: "JavaScript",
    code: `// Using previous parameters in defaults
function calculateTotal(price, tax = price * 0.1, discount = price * 0.05) {
  const subtotal = price + tax - discount;
  return subtotal;
}

console.log(calculateTotal(100));
// Output: 105 (100 + 10 - 5)

console.log(calculateTotal(200));
// Output: 210 (200 + 20 - 10)

// Function with dependent defaults
function createUser(name, age, city = "Unknown") {
  return {
    name,
    age,
    city,
    canVote: age >= 18,
    profile: \`\${name}, \${age} from \${city}\`
  };
}

console.log(createUser("Alice", 25));
// Output: { name: "Alice", age: 25, city: "Unknown", canVote: true, profile: "Alice, 25 from Unknown" }

// Complex default expressions
function calculateShipping(weight, destination = "local", cost = destination === "international" ? 20 : 5) {
  return weight * cost;
}

console.log(calculateShipping(10)); // Output: 50 (local)
console.log(calculateShipping(10, "international")); // Output: 200

// Using functions in defaults
function getDefaultRole(age) {
  return age >= 18 ? "adult" : "minor";
}

function registerUser(name, age, role = getDefaultRole(age)) {
  return { name, age, role };
}

console.log(registerUser("John", 25));
// Output: { name: "John", age: 25, role: "adult" }

console.log(registerUser("Jane", 15));
// Output: { name: "Jane", age: 15, role: "minor" }
`,
  },
  {
    title: "Common Patterns and Best Practices",
    description:
      "Learn common patterns for using default parameters effectively in your code.",
    language: "JavaScript",
    code: `// Pattern 1: Configuration objects
function apiCall(endpoint, config = {}) {
  const {
    method = "GET",
    headers = {},
    body = null,
    timeout = 5000
  } = config;
  
  console.log(\`Calling \${method} \${endpoint}\`);
  console.log(\`Timeout: \${timeout}ms\`);
}

apiCall("/users");
apiCall("/users", { method: "POST", body: { name: "Alice" } });

// Pattern 2: Event handlers
function handleEvent(event, callback = () => {}) {
  console.log("Event type:", event.type);
  callback(event);
}

handleEvent({ type: "click" });
handleEvent({ type: "submit" }, (e) => console.log("Submitted!"));

// Pattern 3: Factory functions
function createButton(text = "Click me", onClick = () => {}) {
  return {
    text,
    onClick,
    render: function() {
      return \`<button>\${this.text}</button>\`;
    }
  };
}

const button = createButton("Submit", () => console.log("Clicked!"));
console.log(button.render());

// Pattern 4: Optional callbacks
function processData(data, onSuccess, onError = (err) => console.error(err)) {
  try {
    if (!data) throw new Error("No data");
    onSuccess(data);
  } catch (error) {
    onError(error);
  }
}

processData({ id: 1 }, (result) => console.log("Success:", result));
processData(null, null, (err) => console.log("Custom error:", err.message));

// Pattern 5: Fallback values
function formatValue(value, formatter = (v) => String(v)) {
  return formatter(value);
}

console.log(formatValue(42)); // Output: "42"
console.log(formatValue(42, (v) => \`#\${v}\`)); // Output: "#42"
`,
  },
  {
    title: "Edge Cases and Gotchas",
    description:
      "Understanding common pitfalls and edge cases when working with default parameters.",
    language: "JavaScript",
    code: `// ⚠️ Edge Case 1: null and undefined
function test(a = "default") {
  return a;
}

console.log(test()); // Output: default
console.log(test(undefined)); // Output: default
console.log(test(null)); // Output: null (null is a value!)
console.log(test(0)); // Output: 0 (0 is a value!)
console.log(test("")); // Output: "" (empty string is a value!)

// ⚠️ Edge Case 2: Default parameters are evaluated at call time
let count = 0;
function getNextId() {
  return ++count;
}

function createItem(name, id = getNextId()) {
  return { name, id };
}

console.log(createItem("Item1")); // Output: { name: "Item1", id: 1 }
console.log(createItem("Item2")); // Output: { name: "Item2", id: 2 }
console.log(createItem("Item3", 999)); // Output: { name: "Item3", id: 999 }

// ⚠️ Edge Case 3: Function declarations vs expressions
// Function declaration - parameters evaluated at definition time
let x = 10;
function demo1(a = x) {
  return a;
}
x = 20;
console.log(demo1()); // Output: 10 (captured at definition)

// Function expression - careful with closures
const demo2 = (a = x) => a;
x = 20;
console.log(demo2()); // Output: 20 (evaluated at call time)

// ⚠️ Edge Case 4: Defaults with rest parameters
function filter(arr = [], ...rest) {
  console.log("Array:", arr);
  console.log("Rest:", rest);
}

filter(); // Array: [] Rest: []
filter([1, 2, 3], 4, 5); // Array: [1,2,3] Rest: [4,5]

// Good practice: Combine with destructuring
function createUser({ name, age = 18, email = "no-email@example.com" } = {}) {
  return { name, age, email };
}

console.log(createUser({ name: "Alice" }));
// Output: { name: "Alice", age: 18, email: "no-email@example.com" }
`,
  },
  {
    title: "Real-World Example: API Configuration",
    description:
      "Using default parameters for flexible API client configuration.",
    language: "JavaScript",
    code: `// API Client with default configuration
class ApiClient {
  constructor(baseURL = "https://api.example.com", config = {}) {
    this.baseURL = baseURL;
    this.timeout = config.timeout || 5000;
    this.headers = config.headers || {};
    this.retries = config.retries || 3;
  }

  async request(endpoint, options = {}) {
    const {
      method = "GET",
      body = null,
      headers = {},
      timeout = this.timeout
    } = options;

    const url = \`\${this.baseURL}\${endpoint}\`;
    console.log(\`[\${method}] \${url}\`);
    console.log(\`Timeout: \${timeout}ms, Retries: \${this.retries}\`);

    // Simulated API call
    return { success: true, data: {} };
  }

  get(endpoint, config = {}) {
    return this.request(endpoint, { method: "GET", ...config });
  }

  post(endpoint, data, config = {}) {
    return this.request(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json", ...config.headers },
      ...config
    });
  }
}

// Usage
const client = new ApiClient("https://api.mysite.com", {
  timeout: 3000,
  retries: 5
});

client.get("/users");
client.post("/users", { name: "Alice" }, { timeout: 10000 });
`,
  },
];

const concepts = [
  {
    icon: "🔧",
    title: "Default Values",
    body: "Set fallback values for parameters that are undefined. Syntax: function name(param = defaultValue). Makes functions more flexible.",
  },
  {
    icon: "📋",
    title: "Syntax",
    body: "function greet(name = 'Guest') { return 'Hello, ' + name; }. Simple and clean way to provide fallback values.",
    isCode: true,
    code: "function greet(name = 'Guest') {\n  return 'Hello, ' + name;\n}",
  },
  {
    icon: "⚠️",
    title: "Only for undefined",
    body: "Default values are ONLY used when argument is undefined. null, 0, '' are valid values and won't trigger the default.",
  },
  {
    icon: "🎯",
    title: "Best Practices",
    body: "Use for optional parameters, configuration objects, callbacks. Combine with destructuring for cleaner API design.",
  },
];

export default function DefaultParametersPage() {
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
        <h1 className="text-4xl font-bold mb-3">Default Parameters</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Set fallback values for function parameters in ES6.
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