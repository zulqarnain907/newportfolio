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
    title: "Optional Chaining (?.)",
    description:
      "Safely access nested object properties without worrying about null or undefined values.",
    language: "JavaScript",
    code: `// Without optional chaining - verbose and error-prone
const user = {
  name: "Alice",
  address: {
    city: "NYC"
  }
};

// Old way - need to check each level
const city = user && user.address && user.address.city;
console.log(city); // Output: NYC

const country = user && user.address && user.address.country;
console.log(country); // Output: undefined (doesn't throw error)

// With optional chaining - clean and safe
const city2 = user?.address?.city;
console.log(city2); // Output: NYC

const country2 = user?.address?.country;
console.log(country2); // Output: undefined (no error!)

const zip = user?.address?.zipCode;
console.log(zip); // Output: undefined (safe access)

// Works with arrays too
const data = {
  users: [
    { name: "Alice" },
    { name: "Bob" }
  ]
};

const firstName = data.users?.[0]?.name;
console.log(firstName); // Output: Alice

const secondName = data.users?.[1]?.name;
console.log(secondName); // Output: Bob

const thirdName = data.users?.[2]?.name;
console.log(thirdName); // Output: undefined (no error!)
`,
  },
  {
    title: "Optional Chaining with Functions",
    description:
      "Safely call methods that may not exist on an object.",
    language: "JavaScript",
    code: `// Optional chaining with method calls

const user = {
  name: "Alice",
  greet() {
    return "Hello, " + this.name;
  }
};

// Call method if it exists
const greeting = user.greet?.();
console.log(greeting); // Output: Hello, Alice

// Method doesn't exist - returns undefined instead of error
const farewell = user.farewell?.();
console.log(farewell); // Output: undefined

// Practical example: API response
const response = {
  data: {
    user: {
      name: "Bob",
      getProfile() {
        return { age: 30, city: "LA" };
      }
    }
  }
};

// Safely call nested methods
const profile = response.data?.user?.getProfile?.();
console.log(profile); // Output: { age: 30, city: "LA" }

// If any level is missing
const profile2 = response.data?.admin?.getProfile?.();
console.log(profile2); // Output: undefined (no error!)

// Common pattern: Event handlers
const button = {
  onClick: () => console.log("Clicked!")
};

// Only call if handler exists
button.onClick?.(); // Output: Clicked!

const button2 = {
  // No onClick handler
};

button2.onClick?.(); // No error, just undefined
`,
  },
  {
    title: "Nullish Coalescing (??)",
    description:
      "The ?? operator provides default values only for null or undefined, not for other falsy values.",
    language: "JavaScript",
    code: `// Nullish Coalescing Operator (??)

// Traditional OR operator (||) - uses default for ALL falsy values
const count = 0;
const result1 = count || 10;
console.log(result1); // Output: 10 (0 is falsy!)

const name = "";
const result2 = name || "Anonymous";
console.log(result2); // Output: Anonymous (empty string is falsy!)

const flag = false;
const result3 = flag || true;
console.log(result3); // Output: true (false is falsy!)

// Nullish coalescing (??) - only uses default for null/undefined
const count2 = 0;
const result4 = count2 ?? 10;
console.log(result4); // Output: 0 (0 is not null/undefined)

const name2 = "";
const result5 = name2 ?? "Anonymous";
console.log(name5); // Output: "" (empty string is not null/undefined)

const flag2 = false;
const result6 = flag2 ?? true;
console.log(result6); // Output: false (false is not null/undefined)

// Practical examples
const config = {
  timeout: 0,
  retries: null,
  debug: undefined,
  enabled: false
};

// With ?? - only catches null/undefined
const timeout = config.timeout ?? 5000;
console.log(timeout); // Output: 0 (respects 0)

const retries = config.retries ?? 3;
console.log(retries); // Output: 3 (catches null)

const debug = config.debug ?? false;
console.log(debug); // Output: false (catches undefined)

const enabled = config.enabled ?? true;
console.log(enabled); // Output: false (respects false)
`,
  },
  {
    title: "Combining Optional Chaining and Nullish Coalescing",
    description:
      "Use ?. and ?? together for safe property access with fallback values.",
    language: "JavaScript",
    code: `// Combining ?. and ??

const user = {
  name: "Alice",
  address: {
    city: "NYC"
    // country is missing
  }
};

// Get city with fallback
const city = user?.address?.city ?? "Unknown";
console.log(city); // Output: NYC

// Get country with fallback (missing property)
const country = user?.address?.country ?? "USA";
console.log(country); // Output: USA

// Practical: Configuration object
const appConfig = {
  server: {
    port: 3000,
    host: "localhost"
  }
};

const port = appConfig?.server?.port ?? 8080;
console.log(port); // Output: 3000

const host = appConfig?.server?.host ?? "0.0.0.0";
console.log(host); // Output: localhost

const ssl = appConfig?.server?.ssl ?? false;
console.log(ssl); // Output: false

// API response handling
async function fetchUser() {
  const response = await fetch("/api/user");
  const json = await response.json();
  
  // Safely extract nested data with fallbacks
  const userName = json?.data?.user?.name ?? "Guest";
  const userEmail = json?.data?.user?.email ?? "no-email@example.com";
  const userAge = json?.data?.user?.age ?? 0;
  
  return { userName, userEmail, userAge };
}

// Form handling
const formData = {
  user: {
    preferences: {
      theme: null
    }
  }
};

const theme = formData?.user?.preferences?.theme ?? "light";
console.log(theme); // Output: light (null uses default)

const fontSize = formData?.user?.preferences?.fontSize ?? 14;
console.log(fontSize); // Output: 14 (undefined uses default)
`,
  },
  {
    title: "Practical Use Cases",
    description:
      "Common patterns where optional chaining and nullish coalescing shine.",
    language: "JavaScript",
    code: `// Use Case 1: API Response Handling
async function getUsername() {
  const response = await fetch("/api/user");
  const json = await response.json();
  
  // Safe navigation through potentially missing data
  return json?.user?.profile?.name ?? "Anonymous";
}

// Use Case 2: Nested Configuration
const config1 = { database: { connection: { port: 5432 } } };
const config2 = {};

const dbPort1 = config1.database?.connection?.port ?? 3306;
console.log(dbPort1); // Output: 5432

const dbPort2 = config2.database?.connection?.port ?? 3306;
console.log(dbPort2); // Output: 3306

// Use Case 3: Dynamic Property Access
const getProperty = (obj, path) => {
  return path.split('.').reduce((acc, part) => acc?.[part], obj) ?? null;
};

const user = { address: { city: { name: "NYC" } } };
console.log(getProperty(user, "address.city.name")); // NYC
console.log(getProperty(user, "address.country.name")); // null

// Use Case 4: Array Access with Fallback
const users = [
  { name: "Alice", posts: [{ title: "Hello" }] }
];

const firstPost = users?.[0]?.posts?.[0]?.title ?? "No posts";
console.log(firstPost); // Output: Hello

const secondPost = users?.[1]?.posts?.[0]?.title ?? "No posts";
console.log(secondPost); // Output: No posts

// Use Case 5: Event Handlers
const components = [
  { onClick: () => console.log("Clicked 1") },
  { onClick: () => console.log("Clicked 2") },
  {} // No onClick
];

components.forEach(comp => comp.onClick?.());

// Use Case 6: DOM Manipulation
function getElementText(selector) {
  return document.querySelector(selector)?.textContent?.trim() ?? "";
}

console.log(getElementText(".title")); // Safe access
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
    icon: "🔗",
    title: "Optional Chaining ?.",
    body: "Access nested properties safely. Returns undefined if any level is null/undefined.",
  },
  {
    icon: "🔄",
    title: "Nullish Coalescing ??",
    body: "Provide default values only for null/undefined. Unlike || which catches all falsy values.",
    isCode: true,
    code: "value ?? defaultValue\n0 ?? 10 // 0\nnull ?? 10 // 10\n'' ?? 10 // ''",
  },
  {
    icon: "⚡",
    title: "Combined Usage",
    body: "Use ?. to access properties and ?? to provide fallbacks. Clean and safe code.",
  },
  {
    icon: "✅",
    title: "Benefits",
    body: "Prevents 'Cannot read property of undefined' errors. Makes code more readable and maintainable.",
  },
];

export default function OptionalChainingPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-cyan-600 to-blue-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Objects & Arrays
        </span>
        <h1 className="text-4xl font-bold mb-3">Optional Chaining</h1>
        <p className="text-cyan-200 text-base max-w-xl mx-auto leading-relaxed">
          Safely navigate nested objects and provide fallback values.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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