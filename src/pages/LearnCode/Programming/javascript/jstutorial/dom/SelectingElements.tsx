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
    title: "Simple Element Selection",
    description:
      "Learn the most common ways to select HTML elements using JavaScript.",
    language: "JavaScript",
    code: `// Selecting HTML Elements - Think of it like finding items in a list

// HTML Example:
// <div id="header">Header</div>
// <p class="highlight">Important text</p>
// <button>Click me</button>

// 1. By ID - Like finding by name tag
const header = document.getElementById("header");
console.log(header); // Returns the header div

// 2. By Class - Like finding all red items
const highlighted = document.getElementsByClassName("highlight");
console.log(highlighted[0]); // Returns first element with this class

// 3. By Tag - Like finding all buttons
const allButtons = document.getElementsByTagName("button");
console.log(allButtons.length); // How many buttons?

// 4. By CSS Selector - Most flexible!
const firstHighlight = document.querySelector(".highlight");
const allHighlights = document.querySelectorAll(".highlight");

// 5. By ID with querySelector
const header2 = document.querySelector("#header");

// Practical Example:
const button = document.querySelector("button");
const paragraphs = document.querySelectorAll("p");

// button is a single element
// paragraphs is a list (like an array)
`,
  },
  {
    title: "Understanding Selection Methods",
    description:
      "Compare different selection methods and when to use each one.",
    language: "JavaScript",
    code: `// Comparison of Selection Methods

// FASTEST: getElementById
const fast = document.getElementById("uniqueId");
// Use when: You know the exact ID

// FLEXIBLE: querySelector (single)
const flexible = document.querySelector(".my-class");
const flexible2 = document.querySelector("div > p:first-child");
// Use when: You need CSS selector power

// MULTIPLE: querySelectorAll (modern, returns NodeList)
const multiple = document.querySelectorAll(".item");
multiple.forEach(item => console.log(item));
// Use when: You want modern methods like forEach

// LIVE: getElementsByClassName/TagName (returns HTMLCollection)
const live = document.getElementsByClassName("item");
// This updates automatically when DOM changes!

// Key Differences:
// NodeList (querySelectorAll): Static snapshot
// HTMLCollection (getElementsBy*): Live, updates automatically

// Example: Watch the difference
const static = document.querySelectorAll("div");
const live2 = document.getElementsByTagName("div");

// Add new div
document.body.insertAdjacentHTML("beforeend", "<div>New</div>");

console.log(static.length); // Same as before (static)
console.log(live2.length); // Increased by 1 (live!)

// Recommendation: Use querySelector/querySelectorAll
// More flexible, familiar CSS syntax
`,
  },
  {
    title: "Navigating the DOM Tree",
    description:
      "Move between parent, child, and sibling elements.",
    language: "JavaScript",
    code: `// DOM Navigation - Like a family tree!

// HTML:
// <div id="parent">
//   <p id="first">First</p>
//   <p id="second">Second</p>
//   <p id="third">Third</p>
// </div>

const parent = document.getElementById("parent");
const first = document.getElementById("first");
const second = document.getElementById("second");

// Going DOWN (to children)
parent.children; // All child elements (HTMLCollection)
parent.firstElementChild; // First child element
parent.lastElementChild; // Last child element
first.children; // Empty (no children)

// Going UP (to parent)
first.parentElement; // The parent div
first.parentNode; // Same as parentElement (includes text nodes)

// Going SIDEWAYS (to siblings)
second.previousElementSibling; // First paragraph
second.nextElementSibling; // Third paragraph

// Walking the DOM tree
let current = parent;
while (current) {
  console.log(current.id || current.tagName);
  current = current.nextElementSibling;
}

// Practical Example: Find all children
function getAllChildren(element) {
  const children = [];
  for (const child of element.children) {
    children.push(child);
  }
  return children;
}

const allKids = getAllChildren(parent);
console.log(allKids); // [first, second, third]
`,
  },
  {
    title: "Practical Selection Examples",
    description:
      "Common real-world scenarios for selecting elements.",
    language: "JavaScript",
    code: `// Real-World Selection Examples

// Example 1: Get all form inputs
const formInputs = document.querySelectorAll("input");
// Returns all <input> elements

// Example 2: Get specific element
const submitBtn = document.querySelector("form button[type='submit']");
// Find submit button in form

// Example 3: Get elements by multiple selectors
const buttons = document.querySelectorAll("button.primary, button.secondary");
// All primary OR secondary buttons

// Example 4: Get elements inside a container
const container = document.getElementById("container");
const containerItems = container.querySelectorAll(".item");
// Only .item inside this container

// Example 5: Get first/last of a type
const firstItem = document.querySelector(".item");
const lastItem = document.querySelector(".item:last-child");
const allItems = document.querySelectorAll(".item");
const lastItem2 = allItems[allItems.length - 1];

// Example 6: Complex selector (like a GPS for elements!)
const navLinks = document.querySelectorAll("nav ul li a");
// Find all links inside nav > ul > li

// Example 7: Get by data attribute
const userId = document.querySelector("[data-user-id]");
const userId2 = document.querySelector('[data-user-id="123"]');

// Example 8: Get table elements
const tableRows = document.querySelectorAll("table tr");
const firstRow = document.querySelector("table tr:first-child");
const headerRow = document.querySelector("table thead tr");
`,
  },
  {
    title: "Common Selection Mistakes",
    description:
      "Avoid these common pitfalls when selecting elements.",
    language: "JavaScript",
    code: `// Common Mistakes and How to Fix Them

// ❌ MISTAKE 1: Using # for class or . for id
const wrong = document.querySelector("#myClass"); // Wrong!
const right = document.querySelector(".myClass"); // Correct
const right2 = document.getElementById("myId"); // Also correct

// ❌ MISTAKE 2: Not checking if element exists
const elementSome might not exist

// BAD: element.textContent = "Hello"; // Error if null!

// GOOD: Check first
const element = document.querySelector("#maybeNotExists");
if (element) {
  element.textContent = "Hello";
}

// BETTER: Use optional chaining
document.querySelector("#maybeNotExists")?.textContent = "Hello";

// ❌ MISTAKE 3: Confusing HTMLCollection with Array
const elements = document.getElementsByClassName("item");

// BAD:
// elements.forEach(item => console.log(item)); // Error!

// GOOD: Convert to array
const itemsArray = Array.from(elements);
const itemsArray2 = [...elements];

// BETTER: Use querySelectorAll instead
const better = document.querySelectorAll(".item");
better.forEach(item => console.log(item)); // Works!

// ❌ MISTAKE 4: Selecting before DOM loads
// BAD: Runs before page is ready
const element = document.querySelector("#app");

// GOOD: Wait for DOM
document.addEventListener("DOMContentLoaded", () => {
  const element = document.querySelector("#app");
});

// OR: Place script at end of body
// <script src="app.js" defer></script>

// ❌ MISTAKE 5: Overly complex selectors
// BAD: Hard to read and slow
const bad = document.querySelector("body > div.container > div.row > div.col-md-6 > h1.main-title");

// GOOD: Use ID or class
const good = document.querySelector(".main-title");
const good2 = document.getElementById("mainTitle");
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
    icon: "🎯",
    title: "getElementById",
    body: "Fastest method. Returns single element. Use for unique IDs.",
  },
  {
    icon: "🔍",
    title: "querySelector",
    body: "Most flexible. Uses CSS selectors. Returns first match.",
    isCode: true,
    code: "querySelector('.class')\nquerySelector('#id')\nquerySelector('div > p')",
  },
  {
    icon: "📋",
    title: "querySelectorAll",
    body: "Returns all matching elements as NodeList. Supports forEach.",
  },
  {
    icon: "🌳",
    title: "Navigation",
    body: ".children, .parent, .nextSibling, .previousSibling to move around DOM tree.",
  },
];

export default function SelectingElementsPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-green-600 to-teal-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          DOM Manipulation
        </span>
        <h1 className="text-4xl font-bold mb-3">Selecting Elements</h1>
        <p className="text-green-200 text-base max-w-xl mx-auto leading-relaxed">
          Learn different methods to find and select HTML elements.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-green-100 text-green-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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