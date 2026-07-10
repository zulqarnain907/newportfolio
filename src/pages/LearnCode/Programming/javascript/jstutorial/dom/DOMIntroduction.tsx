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
    title: "What is the DOM?",
    description:
      "The Document Object Model (DOM) is a programming interface for web documents. It represents the page as a tree of nodes.",
    language: "JavaScript",
    code: `// DOM: Document Object Model
// Tree structure representing HTML document

// HTML Structure:
// <html>
//   └── <head>
//   └── <body>
//       ├── <h1>Title</h1>
//       ├── <p>Paragraph</p>
//       └── <div id="app">
//           └── <button>Click me</button>

// DOM Tree Representation:
// Document
//  └── Element: <html>
//      ├── Element: <head>
//      └── Element: <body>
//          ├── Element: <h1>
//          │   └── Text: "Title"
//          ├── Element: <p>
//          │   └── Text: "Paragraph"
//          └── Element: <div>
//              └── Element: <button>
//                  └── Text: "Click me"

// Accessing DOM
console.log(document); // The entire document
console.log(document.body); // The <body> element
console.log(document.head); // The <head> element
console.log(document.documentElement); // The <html> element
`,
  },
  {
    title: "DOM Tree Structure",
    description:
      "Understanding the hierarchical structure of the DOM tree.",
    language: "JavaScript",
    code: `// DOM Tree Structure

// Parent and Child relationships
const parent = document.getElementById("parent");
const child = document.getElementById("child");

console.log(parent.children); // HTMLCollection of children
console.log(parent.firstChild); // First child node (including text)
console.log(parent.lastChild); // Last child node
console.log(parent.firstElementChild); // First child element
console.log(parent.lastElementChild); // Last child element

// Sibling relationships
const element = document.getElementById("middle");
console.log(element.parentNode); // Parent element
console.log(element.previousSibling); // Previous sibling (includes text)
console.log(element.nextSibling); // Next sibling (includes text)
console.log(element.previousElementSibling); // Previous element sibling
console.log(element.nextElementSibling); // Next element sibling

// Navigating the tree
let current = document.body;
while (current) {
  console.log(current.tagName);
  current = current.firstChild; // Go to first child
}

// Example: Get all descendants
function getAllDescendants(element) {
  const descendants = [];
  
  function traverse(node) {
    for (const child of node.children) {
      descendants.push(child);
      traverse(child);
    }
  }
  
  traverse(element);
  return descendants;
}

const all = getAllDescendants(document.body);
console.log(all);
`,
  },
  {
    title: "DOM Nodes and Elements",
    description:
      "Understanding different types of DOM nodes.",
    language: "JavaScript",
    code: `// DOM Node Types

const element = document.getElementById("myElement");

// Node types (constants)
console.log(Node.ELEMENT_NODE); // 1 - HTML elements
console.log(Node.TEXT_NODE); // 3 - Text content
console.log(Node.COMMENT_NODE); // 8 - HTML comments
console.log(Node.DOCUMENT_NODE); // 9 - The document itself

// Check node type
console.log(element.nodeType); // 1 (ELEMENT_NODE)
console.log(element.nodeName); // "DIV" (uppercase)
console.log(element.tagName); // "div" (usually lowercase)

// Text nodes
const textNode = document.createTextNode("Hello World");
console.log(textNode.nodeType); // 3 (TEXT_NODE)
console.log(textNode.textContent); // "Hello World"

// Comment nodes
const comment = document.createComment("This is a comment");
console.log(comment.nodeType); // 8 (COMMENT_NODE)

// Node properties
const div = document.createElement("div");
div.id = "myDiv";
div.className = "container";
div.textContent = "Hello";

console.log(div.id); // "myDiv"
console.log(div.className); // "container"
console.log(div.textContent); // "Hello"

// Creating elements
const newElement = document.createElement("div");
newElement.textContent = "New element";
document.body.appendChild(newElement);
`,
  },
  {
    title: "Accessing DOM Elements",
    description:
      "Different methods to select and access DOM elements.",
    language: "JavaScript",
    code: `// Methods to access DOM elements

// 1. getElementById - Fastest
const byId = document.getElementById("myId");

// 2. getElementsByClassName - Returns HTMLCollection
const byClass = document.getElementsByClassName("myClass");
console.log(byClass[0]); // Access like array

// 3. getElementsByTagName - Returns HTMLCollection
const byTag = document.getElementsByTagName("div");
console.log(byTag.length); // Number of divs

// 4. querySelector - CSS selector, returns first match
const byQuery = document.querySelector(".my-class");
const byId2 = document.querySelector("#myId");
const byTag2 = document.querySelector("div");

// 5. querySelectorAll - CSS selector, returns NodeList
const allByQuery = document.querySelectorAll(".my-class");
console.log(allByQuery.length);
allByQuery.forEach(el => console.log(el));

// Differences:
// - getElementById: Fastest, only one element
// - getElementsByClassName/TagName: Live collections (update automatically)
// - querySelector: CSS selectors, more flexible
// - querySelectorAll: Returns static NodeList (doesn't auto-update)

// Live vs Static collections
const liveCollection = document.getElementsByClassName("item");
const staticList = document.querySelectorAll(".item");

// Add new element
document.body.insertAdjacentHTML("beforeend", '<div class="item">New</div>');

console.log(liveCollection.length); // Updated automatically
console.log(staticList.length); // Unchanged (static)

// Practical examples
const buttons = document.querySelectorAll("button.primary");
buttons.forEach(btn => {
  btn.addEventListener("click", handleClick);
});

const firstParagraph = document.querySelector("p");
const allParagraphs = document.querySelectorAll("p");
`,
  },
  {
    title: "Modifying DOM Elements",
    description:
      "How to change content, attributes, and styles of DOM elements.",
    language: "JavaScript",
    code: `// Modifying DOM Elements

const element = document.getElementById("myElement");

// 1. Changing Content
element.textContent = "New text content"; // Plain text
element.innerText = "New inner text"; // Rendered text
element.innerHTML = "<strong>Bold text</strong>"; // HTML content

// Difference between textContent, innerText, innerHTML:
// textContent: All text, including hidden
// innerText: Only visible text (causes reflow)
// innerHTML: HTML content (use carefully - XSS risk!)

// 2. Changing Attributes
element.setAttribute("href", "https://example.com");
element.getAttribute("href"); // Get attribute
element.hasAttribute("href"); // Check if exists
element.removeAttribute("href"); // Remove attribute

// 3. Changing Properties
element.href = "https://example.com"; // Direct property
element.id = "newId";
element.className = "class1 class2";

// 4. Changing Styles
element.style.color = "red";
element.style.fontSize = "20px";
element.style.backgroundColor = "#f0f0f0";

// Multiple styles
Object.assign(element.style, {
  color: "blue",
  fontSize: "16px",
  padding: "10px"
});

// 5. Changing Classes
element.classList.add("new-class");
element.classList.remove("old-class");
element.classList.toggle("active");
element.classList.contains("active"); // Check

// 6. Changing Data
element.dataset.userId = "123"; // data-user-id
console.log(element.dataset.userId); // "123"

// Practical example
function highlightElement(element) {
  element.classList.add("highlight");
  element.style.backgroundColor = "yellow";
  element.textContent = "Highlighted!";
}

const box = document.getElementById("box");
highlightElement(box);
`,
  },
  {
    title: "Creating and Removing Elements",
    description:
      "Learn to dynamically create and remove DOM elements.",
    language: "JavaScript",
    code: `// Creating DOM Elements

// Method 1: createElement
const div = document.createElement("div");
div.textContent = "New element";
div.className = "my-class";

// Method 2: insertAdjacentHTML (fast, but string-based)
document.body.insertAdjacentHTML("beforebegin", "<div>Before body</div>");
document.body.insertAdjacentHTML("afterbegin", "<div>Start of body</div>");
document.body.insertAdjacentHTML("beforeend", "<div>End of body</div>");
document.body.insertAdjacentHTML("afterend", "<div>After body</div>");

// Positions:
// beforebegin - before the element itself
// afterbegin - inside the element, before first child
// beforeend - inside the element, after last child
// afterend - after the element itself

// Method 3: cloneNode (copy existing element)
const original = document.getElementById("template");
const clone = original.cloneNode(true); // true = deep clone
document.body.appendChild(clone);

// Removing Elements
const elementToRemove = document.getElementById("removeMe");

// Method 1: remove()
elementToRemove.remove();

// Method 2: removeChild (older)
const parent = document.getElementById("parent");
const child = document.getElementById("child");
parent.removeChild(child);

// Method 3: replaceWith
const oldElement = document.getElementById("old");
const newElement = document.createElement("div");
newElement.textContent = "New";
oldElement.replaceWith(newElement);

// Practical: Create list items
function createListItem(text) {
  const li = document.createElement("li");
  li.textContent = text;
  li.className = "list-item";
  return li;
}

const ul = document.getElementById("myList");
ul.appendChild(createListItem("Item 1"));
ul.appendChild(createListItem("Item 2"));

// Insert at specific position
const newItem = createListItem("Inserted");
ul.insertBefore(newItem, ul.children[1]); // Insert at index 1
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
    icon: "🌳",
    title: "DOM Tree",
    body: "HTML document represented as a tree of nodes. Parent, child, and sibling relationships.",
  },
  {
    icon: "🔍",
    title: "Selecting Elements",
    body: "getElementById, querySelector, getElementsByClassName. Choose based on performance needs.",
    isCode: true,
    code: "getElementById('id')\nquerySelector('.class')\ngetElementsByTagName('div')",
  },
  {
    icon: "✏️",
    title: "Modifying Elements",
    body: "Change content with textContent/innerHTML, attributes with setAttribute, styles with style property.",
  },
  {
    icon: "➕",
    title: "Create/Remove",
    body: "createElement, appendChild, remove, cloneNode for dynamic DOM manipulation.",
  },
];

export default function DOMIntroductionPage() {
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
        <h1 className="text-4xl font-bold mb-3">DOM Introduction</h1>
        <p className="text-green-200 text-base max-w-xl mx-auto leading-relaxed">
          Learn to interact with web pages using the Document Object Model.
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