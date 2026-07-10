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
    title: "What is Local Storage?",
    description:
      "Local Storage is like a small database in the browser that persists even after closing the browser.",
    language: "JavaScript",
    code: `// LOCAL STORAGE - Browser's built-in storage system
// Like a notebook that remembers everything you write in it

// Features:
// - Stores data as strings (key-value pairs)
// - Data persists even after closing browser
// - No expiration date
// - Can store 5-10 MB of data
// - Only accessible by JavaScript in the same domain

// Storage limit comparison:
// localStorage: 5-10 MB (permanent)
// sessionStorage: 5-10 MB (cleared when tab closes)
// Cookies: 4 KB (sent with every request)

// Basic operations:
// 1. Save data: localStorage.setItem("key", "value")
// 2. Get data: localStorage.getItem("key")
// 3. Remove data: localStorage.removeItem("key")
// 4. Clear all: localStorage.clear()`,
  },
  {
    title: "Using Local Storage",
    description:
      "Learn how to store and retrieve data from Local Storage.",
    language: "JavaScript",
    code: `// Using Local Storage

// Example 1: Store simple values
// Save data
localStorage.setItem("username", "Alice");
localStorage.setItem("age", "25");
localStorage.setItem("isLoggedIn", "true");

// Retrieve data
const username = localStorage.getItem("username");
console.log(username); // "Alice"

const age = localStorage.getItem("age");
console.log(age); // "25"

// Check if value exists
const isLoggedIn = localStorage.getItem("isLoggedIn");
if (isLoggedIn === "true") {
  console.log("User is logged in");
}

// Example 2: Store objects (convert to JSON)
const user = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  preferences: {
    theme: "dark",
    notifications: true
  }
};

// Convert object to JSON string before storing
localStorage.setItem("user", JSON.stringify(user));

// Retrieve and parse back to object
const userJson = localStorage.getItem("user");
const userData = JSON.parse(userJson);
console.log(userData.name); // "Alice"
console.log(userData.preferences.theme); // "dark"

// Example 3: Store arrays
const favorites = ["post1", "post2", "post3"];
localStorage.setItem("favorites", JSON.stringify(favorites));

// Retrieve array
const favoritesJson = localStorage.getItem("favorites");
const favoritePosts = JSON.parse(favoritesJson);
console.log(favoritePosts[0]); // "post1"

// Example 4: Remove data
localStorage.removeItem("username"); // Remove specific item
localStorage.clear(); // Remove ALL items`,
  },
  {
    title: "Practical Local Storage Examples",
    description:
      "Real-world examples of using Local Storage.",
    language: "JavaScript",
    code: `// Practical Local Storage Examples

// Example 1: Remember user preferences
function saveThemePreference(theme) {
  localStorage.setItem("theme", theme);
}

function loadThemePreference() {
  const theme = localStorage.getItem("theme");
  return theme || "light"; // Default to light
}

// Use it
const savedTheme = loadThemePreference();
document.body.className = savedTheme + "-mode";

// Example 2: Simple shopping cart
const cart = {
  items: [],
  addItem(product) {
    this.items.push(product);
    this.save();
  },
  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.save();
  },
  save() {
    localStorage.setItem("cart", JSON.stringify(this.items));
  },
  load() {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  }
};

// Load cart on page load
cart.items = cart.load();

// Example 3: Remember form data (auto-save)
const form = document.querySelector("#contactForm");

form.addEventListener("input", (e) => {
  const formData = {
    name: form.querySelector("#name").value,
    email: form.querySelector("#email").value,
    message: form.querySelector("#message").value
  };
  
  localStorage.setItem("draft", JSON.stringify(formData));
});

// Load draft on page load
const draft = localStorage.getItem("draft");
if (draft) {
  const formData = JSON.parse(draft);
  form.querySelector("#name").value = formData.name;
  form.querySelector("#email").value = formData.email;
  form.querySelector("#message").value = formData.message;
}

// Example 4: Remember login state
function login(username) {
  localStorage.setItem("username", username);
  localStorage.setItem("loginTime", Date.now());
}

function logout() {
  localStorage.removeItem("username");
  localStorage.removeItem("loginTime");
}

function isLoggedIn() {
  return !!localStorage.getItem("username");
}

// Check on page load
if (isLoggedIn()) {
  console.log("Welcome back, " + localStorage.getItem("username"));
}

// Example 5: Dark mode toggle
const toggleBtn = document.querySelector("#darkModeToggle");

// Load saved preference
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

// Toggle and save
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});`,
  },
  {
    title: "Local Storage Limitations",
    description:
      "Understanding the limitations and edge cases of Local Storage.",
    language: "JavaScript",
    code: `// Local Storage Limitations

// 1. Storage limit (5-10 MB)
try {
  const largeData = "x".repeat(10 * 1024 * 1024); // 10 MB
  localStorage.setItem("data", largeData);
} catch (error) {
  console.log("Storage quota exceeded");
}

// Check available storage
if (navigator.storage && navigator.storage.estimate) {
  const estimate = await navigator.storage.estimate();
  console.log("Used:", estimate.usage);
  console.log("Quota:", estimate.quota);
}

// 2. Only stores strings
// BAD: Trying to store object directly
localStorage.setItem("user", {name: "Alice"}); // Stores as "[object Object]"

// GOOD: Convert to JSON
localStorage.setItem("user", JSON.stringify({name: "Alice"}));

// 3. Synchronous (blocks code)
// BAD: Storing large data
for (let i = 0; i < 1000; i++) {
  localStorage.setItem("key" + i, "value" + i); // Slow!
}

// 4. No expiration
// Data stays forever unless manually removed
localStorage.setItem("old", "value");
// Still here after months!

// Solution: Add timestamp
function setWithExpiry(key, value, expiryMs) {
  const now = new Date();
  const item = {
    value: value,
    expiry: now.getTime() + expiryMs
  };
  localStorage.setItem(key, JSON.stringify(item));
}

function getWithExpiry(key) {
  const itemStr = localStorage.getItem(key);
  if (!itemStr) return null;
  
  const item = JSON.parse(itemStr);
  const now = new Date();
  
  if (now.getTime() > item.expiry) {
    localStorage.removeItem(key);
    return null;
  }
  
  return item.value;
}

// Use with expiry (1 hour)
setWithExpiry("temp", "data", 60 * 60 * 1000);
const data = getWithExpiry("temp");

// 5. Not secure for sensitive data
// BAD: Storing password
localStorage.setItem("password", "secret123");

// GOOD: Don't store sensitive data
// Use HttpOnly cookies for sensitive information

// 6. Same-origin policy
// Data is domain-specific
// example.com can't access data from test.com`,
  },
  {
    title: "Local Storage Best Practices",
    description:
      "Best practices for using Local Storage effectively.",
    language: "JavaScript",
    code: `// Local Storage Best Practices

// 1. Wrap localStorage in helper functions
const storage = {
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error("Storage error:", error);
      return false;
    }
  },
  
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error("Parse error:", error);
      return defaultValue;
    }
  },
  
  remove(key) {
    localStorage.removeItem(key);
  },
  
  clear() {
    localStorage.clear();
  }
};

// Usage
storage.set("user", {name: "Alice"});
const user = storage.get("user");

// 2. Use namespace to avoid conflicts
const appStorage = {
  setUser: (user) => localStorage.setItem("app_user", JSON.stringify(user)),
  getUser: () => JSON.parse(localStorage.getItem("app_user") || "null"),
  setTheme: (theme) => localStorage.setItem("app_theme", theme),
  getTheme: () => localStorage.getItem("app_theme") || "light"
};

// 3. Handle errors gracefully
function safeGet(key) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

// 4. Don't store sensitive data
// DON'T: Store passwords, tokens, credit cards
// DO: Store preferences, non-sensitive user data

// 5. Validate data
function getValidUser() {
  const user = storage.get("user");
  
  if (!user || typeof user.name !== "string" || !user.id) {
    return null;
  }
  
  return user;
}

// 6. Clear on logout
function logout() {
  storage.clear();
  // Or selectively:
  // storage.remove("token");
  // storage.remove("user");
}

// 7. Migrate data when structure changes
function migrateData() {
  const oldUser = localStorage.getItem("user_v1");
  if (oldUser) {
    const newUser = {
      ...JSON.parse(oldUser),
      version: 2,
      migratedAt: new Date().toISOString()
    };
    storage.set("user", newUser);
    storage.remove("user_v1");
  }
}`,
  },
];

interface Concept {
  icon: any;
  title: "Local Storage" | string;
  body: "Persistent key-value storage in browser. Survives browser restart. Stores strings only." | string;
  isCode?: boolean;
  code?: string;
}

const concepts: Concept[] = [
  {
    icon: "💾",
    title: "Storage",
    body: "Persistent key-value storage. Stores strings. Survives browser restart.",
    isCode: true,
    code: "localStorage.setItem('key', 'value')\nlocalStorage.getItem('key')\nlocalStorage.removeItem('key')",
  },
  {
    icon: "📦",
    title: "Objects & Arrays",
    body: "Convert objects/arrays to JSON strings before storing. Parse when retrieving.",
  },
  {
    icon: "⚠️",
    title: "Limitations",
    body: "5-10 MB limit. No expiration. Synchronous. Not for sensitive data.",
  },
  {
    icon: "✅",
    title: "Best Practice",
    body: "Wrap in helper functions. Handle errors. Use namespaces. Don't store sensitive data.",
  },
];

export default function LocalStoragePage() {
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
        <h1 className="text-4xl font-bold mb-3">Local Storage</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Store data in browser that persists between sessions.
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