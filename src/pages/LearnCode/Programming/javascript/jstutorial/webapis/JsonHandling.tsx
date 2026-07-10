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
    title: "What is JSON?",
    description:
      "JSON (JavaScript Object Notation) is a lightweight format for storing and exchanging data.",
    language: "JavaScript",
    code: `// JSON - JavaScript Object Notation
// Like a universal language for data that all programming languages understand

// JSON Syntax Rules:
// - Data in name/value pairs (like JavaScript objects)
// - Uses double quotes for names and string values
// - No trailing commas
// - No functions or undefined values

// JSON vs JavaScript Object:
const jsObject = {
  name: "Alice",        // No quotes needed
  age: 25,
  isActive: true,
  hobbies: ["reading", "coding"]
};

// Same data as JSON:
const jsonString = '{"name":"Alice","age":25,"isActive":true,"hobbies":["reading","coding"]}';

// Key difference:
// - JavaScript Object: Can have functions, undefined, dates
// - JSON: Only data (strings, numbers, booleans, arrays, null)

// Why JSON?
// - Easy for humans to read
// - Easy for machines to parse
// - Language independent (works with Python, Java, etc.)
// - Standard for APIs`,
  },
  {
    title: "Converting Between JSON and JavaScript",
    description:
      "Learn how to convert JSON strings to JavaScript objects and vice versa.",
    language: "JavaScript",
    code: `// Converting JSON and JavaScript Objects

// JSON String to JavaScript Object
const jsonString = '{"name":"Alice","age":25,"city":"New York"}';

// Parse JSON to JavaScript object
const user = JSON.parse(jsonString);
console.log(user.name); // "Alice"
console.log(user.age); // 25

// JavaScript Object to JSON String
const product = {
  id: 1,
  name: "Laptop",
  price: 999.99,
  inStock: true
};

// Convert to JSON
const jsonString = JSON.stringify(product);
console.log(jsonString);
// '{"id":1,"name":"Laptop","price":999.99,"inStock":true}'

// Example: Working with API data
async function loadUser(userId) {
  const response = await fetch(\`/api/users/\${userId}\`);
  const jsonString = await response.text();
  
  // Parse to JavaScript object
  const user = JSON.parse(jsonString);
  
  console.log(user.name);
  return user;
}

// Example: Send data to API
async function saveUser(user) {
  // Convert object to JSON
  const jsonString = JSON.stringify(user);
  
  // Send to server
  const response = await fetch("/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: jsonString
  });
  
  return await response.json();
}

// Common conversion patterns:
const data = {
  name: "Bob",
  age: 30,
  hobbies: ["gaming", "music"],
  address: {
    city: "London",
    country: "UK"
  }
};

// Object to JSON
const json = JSON.stringify(data);

// Pretty print JSON (with indentation)
const prettyJson = JSON.stringify(data, null, 2);

// JSON back to object
const parsed = JSON.parse(prettyJson);
`,
  },
  {
    title: "JSON Methods and Options",
    description:
      "Understanding JSON.stringify() and JSON.parse() methods.",
    language: "JavaScript",
    code: `// JSON Methods

// JSON.stringify() - Object to JSON string
const user = {
  name: "Alice",
  age: 25,
  email: "alice@example.com",
  joinDate: new Date()
};

// Basic stringify
const json = JSON.stringify(user);

// With formatting (pretty print)
const prettyJson = JSON.stringify(user, null, 2);

// Filter properties
const safeJson = JSON.stringify(user, (key, value) => {
  if (key === "password") {
    return undefined; // Exclude password
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  return value;
});

// JSON.parse() - JSON string to Object
const jsonString = '{"name":"Alice","age":25}';

// Basic parse
const userObj = JSON.parse(jsonString);

// Reviver function (modify during parsing)
const jsonWithDates = '{"name":"Alice","created":"2024-01-01"}';
const parsed = JSON.parse(jsonWithDates, (key, value) => {
  if (key === "created") {
    return new Date(value);
  }
  return value;
});

// Common pattern with fetch
async function getData() {
  const response = await fetch("/api/data");
  const json = await response.json(); // Auto-parses JSON!
  return json;
}

// Manual parse with error handling
function safeParse(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Invalid JSON:", error);
    return null;
  }
}`,
  },
  {
    title: "Working with Nested JSON",
    description:
      "Handle complex nested JSON structures effectively.",
    language: "JavaScript",
    code: `// Working with Nested JSON

// Complex nested structure
const apiResponse = {
  status: "success",
  data: {
    user: {
      id: 1,
      name: "Alice",
      profile: {
        age: 25,
        city: "New York"
      }
    },
    posts: [
      {
        id: 1,
        title: "First Post",
        comments: [
          {id: 1, text: "Great!"},
          {id: 2, text: "Thanks"}
        ]
      }
    ]
  }
};

// Access nested data
console.log(apiResponse.data.user.name); // "Alice"
console.log(apiResponse.data.user.profile.city); // "New York"
console.log(apiResponse.data.posts[0].comments[1].text); // "Thanks"

// Safe navigation with optional chaining
const city = apiResponse?.data?.user?.profile?.city;
const country = apiResponse?.data?.user?.profile?.country || "Unknown";

// Modify nested data
apiResponse.data.user.profile.age = 26;
apiResponse.data.posts.push({
  id: 2,
  title: "Second Post",
  comments: []
});

// Convert back to JSON
const updatedJson = JSON.stringify(apiResponse, null, 2);

// Flatten nested object
function flatten(obj, prefix = "") {
  return Object.keys(obj).reduce((acc, key) => {
    const pre = prefix.length ? prefix + "." : "";
    
    if (typeof obj[key] === "object" && obj[key] !== null && !Array.isArray(obj[key])) {
      Object.assign(acc, flatten(obj[key], pre + key));
    } else {
      acc[pre + key] = obj[key];
    }
    
    return acc;
  }, {});
}

const flat = flatten(apiResponse.data.user);
`,
  },
  {
    title: "JSON Best Practices",
    description:
      "Best practices for working with JSON in JavaScript.",
    language: "JavaScript",
    code: `// JSON Best Practices

// 1. Always handle parse errors
function safeParse(jsonString, fallback = null) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Invalid JSON:", error);
    return fallback;
  }
}

const data = safeParse(localStorage.getItem("user"));

// 2. Validate JSON structure
function isValidUser(data) {
  return data && 
    typeof data.name === "string" &&
    typeof data.email === "string" &&
    data.id > 0;
}

const userData = JSON.parse(jsonString);
if (isValidUser(userData)) {
  console.log("Valid user:", userData.name);
}

// 3. Use try/catch when parsing
try {
  const user = JSON.parse(jsonString);
  console.log(user.name);
} catch (error) {
  console.log("Invalid JSON data");
}

// 4. Don't store sensitive data
// BAD: Storing passwords in JSON
const badUser = {
  username: "alice",
  password: "secret123"  // Never do this!
};
localStorage.setItem("user", JSON.stringify(badUser));

// GOOD: Store only necessary data
const goodUser = {
  username: "alice",
  email: "alice@example.com"
};

// 5. Check data types after parsing
function processUserData(jsonString) {
  const data = JSON.parse(jsonString);
  
  // Verify types
  if (typeof data.name !== "string") {
    throw new Error("Invalid name");
  }
  
  if (typeof data.age !== "number") {
    throw new Error("Invalid age");
  }
  
  return data;
}

// 6. Use response.json() for fetch
async function loadData() {
  const response = await fetch("/api/data");
  // response.json() automatically parses JSON
  const data = await response.json();
  return data;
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
    icon: "📋",
    title: "JSON Format",
    body: "Lightweight data format. Uses key-value pairs. Language independent.",
  },
  {
    icon: "🔄",
    title: "Convert Methods",
    body: "JSON.parse() string to object. JSON.stringify() object to string.",
    isCode: true,
    code: "JSON.parse(jsonString)\nJSON.stringify(object)",
  },
  {
    icon: "✅",
    title: "Error Handling",
    body: "Always use try/catch when parsing. Validate data structure.",
  },
  {
    icon: "💡",
    title: "Best Practice",
    body: "Never store sensitive data. Check types after parsing. Use response.json() with fetch.",
  },
];

export default function JsonHandlingPage() {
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
          Web APIs
        </span>
        <h1 className="text-4xl font-bold mb-3">JSON Handling</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Work with JSON data format for storing and exchanging information.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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