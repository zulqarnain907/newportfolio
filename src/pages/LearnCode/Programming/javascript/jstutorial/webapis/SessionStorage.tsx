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
    title: "What is Session Storage?",
    description:
      "Session Storage is similar to Local Storage but data is cleared when the browser tab is closed.",
    language: "JavaScript",
    code: `// SESSION STORAGE - Temporary browser storage
// Like Local Storage, but deleted when tab closes

// Comparison with Local Storage:
// localStorage: Permanent (until manually cleared)
// sessionStorage: Temporary (cleared when tab closes)

// Both share these features:
// - Stores strings only (key-value pairs)
// - 5-10 MB storage limit
// - Domain-specific
// - Synchronous API

// When to use sessionStorage:
// - Temporary data (form drafts, wizard steps)
// - Data that shouldn't persist after closing tab
// - Single-page application state

// When to use localStorage:
// - User preferences
// - Persistent login tokens (not sensitive ones!)
// - Shopping cart data`,
  },
  {
    title: "Using Session Storage",
    description:
      "Learn how to use Session Storage for temporary data.",
    language: "JavaScript",
    code: `// Using Session Storage

// API is identical to Local Storage!

// Store data
sessionStorage.setItem("username", "Alice");
sessionStorage.setItem("tempData", "some value");

// Retrieve data
const username = sessionStorage.getItem("username");
console.log(username); // "Alice"

// Store objects (convert to JSON)
const user = {
  id: 1,
  name: "Alice",
  email: "alice@example.com"
};

sessionStorage.setItem("user", JSON.stringify(user));

// Retrieve and parse
const userJson = sessionStorage.getItem("user");
const userData = JSON.parse(userJson);
console.log(userData.name); // "Alice"

// Remove data
sessionStorage.removeItem("username");

// Clear all data for this tab
sessionStorage.clear();

// Example: Multi-step form
let currentStep = 1;
const totalSteps = 5;

function saveFormData() {
  const formData = {
    step1: document.querySelector("#step1").value,
    step2: document.querySelector("#step2").value,
    step3: document.querySelector("#step3").value,
    currentStep: currentStep
  };
  
  sessionStorage.setItem("formDraft", JSON.stringify(formData));
}

function loadFormData() {
  const saved = sessionStorage.getItem("formDraft");
  if (saved) {
    const formData = JSON.parse(saved);
    
    document.querySelector("#step1").value = formData.step1;
    document.querySelector("#step2").value = formData.step2;
    document.querySelector("#step3").value = formData.step3;
    
    currentStep = formData.currentStep;
    showStep(currentStep);
  }
}

// Load saved data on page load
loadFormData();

// Clear when form is submitted
function submitForm() {
  // Submit the form...
  
  // Clear the draft
  sessionStorage.removeItem("formDraft");
}`,
  },
  {
    title: "Practical Session Storage Examples",
    description:
      "Real-world examples of using Session Storage.",
    language: "JavaScript",
    code: `// Practical Session Storage Examples

// Example 1: Remember active tab
const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

// Save active tab
function setActiveTab(tabId) {
  sessionStorage.setItem("activeTab", tabId);
  
  // Update UI
  tabs.forEach(tab => tab.classList.remove("active"));
  tabContents.forEach(content => content.classList.remove("active"));
  
  document.querySelector(tabId).classList.add("active");
  document.querySelector(tabId + "-content").classList.add("active");
}

// Restore active tab on page load
const savedTab = sessionStorage.getItem("activeTab");
if (savedTab) {
  setActiveTab(savedTab);
}

// Example 2: Search filters
function saveSearchFilters(filters) {
  sessionStorage.setItem("searchFilters", JSON.stringify(filters));
}

function loadSearchFilters() {
  const saved = sessionStorage.getItem("searchFilters");
  return saved ? JSON.parse(saved) : {
    category: "all",
    priceRange: "any",
    sortBy: "recent"
  };
}

// Apply filters
const filters = loadSearchFilters();
applyFilters(filters);

// Save when filters change
document.querySelector("#category").addEventListener("change", (e) => {
  filters.category = e.target.value;
  saveSearchFilters(filters);
});

// Example 3: Pagination state
let currentPage = 1;

function savePagination() {
  sessionStorage.setItem("currentPage", currentPage);
}

function goToPage(page) {
  currentPage = page;
  loadPage(page);
  savePagination();
}

// Restore page on reload
const savedPage = sessionStorage.getItem("currentPage");
if (savedPage) {
  goToPage(parseInt(savedPage));
}

// Example 4: Modal state
const modal = document.querySelector(".modal");

// Remember if modal was open
function openModal() {
  modal.classList.add("open");
  sessionStorage.setItem("modalOpen", "true");
}

function closeModal() {
  modal.classList.remove("open");
  sessionStorage.removeItem("modalOpen");
}

// Restore modal state
if (sessionStorage.getItem("modalOpen") === "true") {
  openModal();
}

// Example 5: Temporary shopping cart
const tempCart = {
  items: [],
  
  addItem(product) {
    this.items.push(product);
    this.save();
  },
  
  save() {
    sessionStorage.setItem("tempCart", JSON.stringify(this.items));
  },
  
  load() {
    const saved = sessionStorage.getItem("tempCart");
    this.items = saved ? JSON.parse(saved) : [];
  },
  
  clear() {
    this.items = [];
    sessionStorage.removeItem("tempCart");
  }
};

// Load cart
tempCart.load();

// Checkout clears cart
function checkout() {
  // Process payment...
  
  // Clear temp cart
  tempCart.clear();
}`,
  },
  {
    title: "Session Storage vs Local Storage",
    description:
      "Understanding when to use Session Storage vs Local Storage.",
    language: "JavaScript",
    code: `// Session Storage vs Local Storage

// Feature Comparison:

// 1. Persistence
// Local Storage: Permanent
localStorage.setItem("data", "value");
// Data remains until manually removed

// Session Storage: Temporary
sessionStorage.setItem("data", "value");
// Data cleared when tab closes

// 2. Use Cases

// Local Storage - Use for:
const userPreferences = {
  theme: "dark",
  language: "en"
};
localStorage.setItem("preferences", JSON.stringify(userPreferences));

const bookmarks = ["post1", "post2"];
localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

// Session Storage - Use for:
const formDraft = {
  step1: "value1",
  step2: "value2"
};
sessionStorage.setItem("draft", JSON.stringify(formDraft));

// 3. When to choose which:

// CHOOSE LOCAL STORAGE for:
// - User settings that should persist
// - Cached data
// - Non-sensitive user data
// - Data you want to keep between sessions

// CHOOSE SESSION STORAGE for:
// - Temporary form data
// - One-time use data
// - Sensitive information (better security)
// - Data that shouldn't survive tab close

// 4. Security consideration
// Session Storage is slightly more secure
// because it's cleared when tab closes

// Storing temporary auth token
sessionStorage.setItem("tempToken", "abc123");

// When tab closes, token is gone
// (though still vulnerable to XSS attacks!)

// 5. Example: When to use which
function saveData(data, persistent = false) {
  if (persistent) {
    localStorage.setItem("data", JSON.stringify(data));
  } else {
    sessionStorage.setItem("data", JSON.stringify(data));
  }
}

// Save user preferences (persistent)
saveData({theme: "dark"}, true);

// Save form draft (temporary)
saveData({field1: "value"}, false);

// 6. Clearing data
// Clear specific item
localStorage.removeItem("key");
sessionStorage.removeItem("key");

// Clear all
localStorage.clear();
sessionStorage.clear();

// Note: Can't selectively clear sessionStorage
// All data in tab is cleared`,
  },
  {
    title: "Session Storage Limitations",
    description:
      "Understanding limitations of Session Storage.",
    language: "JavaScript",
    code: `// Session Storage Limitations

// 1. Cleared when tab closes
// This is usually a feature, but be aware!
sessionStorage.setItem("temp", "value");

// User closes tab and reopens
// Data is gone!

// 2. Not shared between tabs
// Tab 1
sessionStorage.setItem("data", "from-tab-1");

// Tab 2 (different tab)
console.log(sessionStorage.getItem("data")); // null
// Each tab has its own sessionStorage!

// 3. Only stores strings
const obj = {name: "Alice"};
sessionStorage.setItem("user", obj); // "[object Object]"

// Must convert to JSON
sessionStorage.setItem("user", JSON.stringify(obj));

// 4. Storage limit (5-10 MB)
const data = "x".repeat(10 * 1024 * 1024);
try {
  sessionStorage.setItem("large", data);
} catch (e) {
  console.log("Storage full");
}

// 5. Synchronous API
// Can block execution
for (let i = 0; i < 10000; i++) {
  sessionStorage.setItem("key" + i, "value" + i);
}
// This is slow!

// 6. No expiration control
// Data lasts until tab closes
// Can't set custom expiration

// Solution: Manual expiry check
function setWithSessionExpiry(key, value, expiryMs) {
  const item = {
    value: value,
    expiry: Date.now() + expiryMs
  };
  sessionStorage.setItem(key, JSON.stringify(item));
}

function getWithSessionExpiry(key) {
  const itemStr = sessionStorage.getItem(key);
  if (!itemStr) return null;
  
  const item = JSON.parse(itemStr);
  
  if (Date.now() > item.expiry) {
    sessionStorage.removeItem(key);
    return null;
  }
  
  return item.value;
}

// Use with 5 minute expiry
setWithSessionExpiry("temp", "data", 5 * 60 * 1000);

// 7. Not secure for sensitive data
// Vulnerable to XSS attacks
// Don't store passwords, credit cards, etc.

// 8. No query API
// Can't search or filter stored data
// Must iterate through keys
for (let i = 0; i < sessionStorage.length; i++) {
  const key = sessionStorage.key(i);
  console.log(key, sessionStorage.getItem(key));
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
    icon: "⏱️",
    title: "Temporary",
    body: "Data cleared when tab closes. Perfect for temporary data.",
  },
  {
    icon: "🔄",
    title: "Same API",
    body: "Identical to Local Storage. setItem, getItem, removeItem.",
    isCode: true,
    code: "sessionStorage.setItem()\nsessionStorage.getItem()\nsessionStorage.removeItem()",
  },
  {
    icon: "📌",
    title: "Use Cases",
    body: "Form drafts, temporary state, wizard steps. Data that shouldn't persist.",
  },
  {
    icon: "🔒",
    title: "Security",
    body: "Slightly more secure than localStorage. Cleared when tab closes.",
  },
];

export default function SessionStoragePage() {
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
        <h1 className="text-4xl font-bold mb-3">Session Storage</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Store temporary data that clears when the tab closes.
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