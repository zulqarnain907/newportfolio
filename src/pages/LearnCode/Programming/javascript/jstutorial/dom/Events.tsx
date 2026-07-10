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
    title: "What are Events?",
    description:
      "Events are actions that happen on a webpage, like clicks, typing, or scrolling.",
    language: "JavaScript",
    code: `// Events - Things that happen on a webpage!
// Like: clicks, typing, mouse movement, key presses

// Common Events:
// - click: User clicks an element
// - dblclick: Double click
// - mouseover: Mouse enters element
// - mouseout: Mouse leaves element
// - keydown: Key is pressed
// - keyup: Key is released
// - input: Text input changes
// - submit: Form is submitted
// - scroll: User scrolls page
// - resize: Window is resized
// - load: Page/element finishes loading

// Basic Event Setup - Three ways:

// Method 1: HTML attribute (old way - not recommended)
// <button onclick="handleClick()">Click me</button>

// Method 2: element.onclick (simple but limited)
const button = document.querySelector("button");
button.onclick = function() {
  console.log("Button clicked!");
};
// Problem: Only one handler allowed!

// Method 3: addEventListener (BEST - recommended)
const button2 = document.querySelector("button");
button2.addEventListener("click", function(event) {
  console.log("Button clicked!");
  console.log("Event object:", event);
});

// Benefits of addEventListener:
// - Multiple handlers for same event
// - Can remove handler later
// - More control over event
`,
  },
  {
    title: "Common Event Types",
    description:
      "Learn about the most commonly used events in JavaScript.",
    language: "JavaScript",
    code: `// Common Events Explained

// 1. Click Events
const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Button was clicked!");
});

button.addEventListener("dblclick", () => {
  console.log("Button was double-clicked!");
});

// 2. Mouse Events
const box = document.querySelector(".box");

box.addEventListener("mouseenter", () => {
  console.log("Mouse entered the box");
});

box.addEventListener("mouseleave", () => {
  console.log("Mouse left the box");
});

box.addEventListener("mousemove", (e) => {
  console.log("Mouse position:", e.clientX, e.clientY);
});

// 3. Keyboard Events
const input = document.querySelector("input");

input.addEventListener("keydown", (e) => {
  console.log("Key pressed:", e.key);
  if (e.key === "Enter") {
    console.log("Enter key pressed!");
  }
});

input.addEventListener("keyup", (e) => {
  console.log("Key released:", e.key);
});

// 4. Form Events
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent page reload
  console.log("Form submitted!");
});

// 5. Focus Events
const usernameInput = document.querySelector("#username");

usernameInput.addEventListener("focus", () => {
  console.log("Input focused");
});

usernameInput.addEventListener("blur", () => {
  console.log("Input blurred");
});

// 6. Scroll Event
window.addEventListener("scroll", () => {
  console.log("Scrolled to:", window.scrollY);
});
`,
  },
  {
    title: "The Event Object",
    description:
      "Understanding the event object that's passed to event handlers.",
    language: "JavaScript",
    code: `// Event Object - Contains information about the event

button.addEventListener("click", (event) => {
  // event is like a package with event information
  
  // Common properties:
  console.log(event.type); // "click"
  console.log(event.target); // The element that was clicked
  console.log(event.currentTarget); // Element with the listener
  console.log(event.clientX); // Mouse X position
  console.log(event.clientY); // Mouse Y position
  
  // For keyboard events:
  console.log(event.key); // "a", "Enter", etc.
  console.log(event.keyCode); // Numeric code (deprecated)
  console.log(event.key === "Enter"); // Check specific key
  
  // For form events:
  console.log(event.target.value); // Input value
});

// Practical Example: Mouse tracking
const tracker = document.querySelector("#tracker");

tracker.addEventListener("mousemove", (e) => {
  // Get mouse position relative to element
  const rect = tracker.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  tracker.textContent = \`Mouse: \${x}, \${y}\`;
});

// Practical Example: Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl + S to save
  if (e.ctrlKey && e.key === "s") {
    e.preventDefault();
    console.log("Save shortcut pressed!");
    saveData();
  }
  
  // Escape to close modal
  if (e.key === "Escape") {
    closeModal();
  }
});

// Practical Example: Prevent form submission
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Stop form from reloading page
  
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  
  console.log("Form data:", data);
  processForm(data);
});
`,
  },
  {
    title: "Event Handling Best Practices",
    description:
      "Learn best practices for working with events in JavaScript.",
    language: "JavaScript",
    code: `// Event Best Practices

// 1. Remove event listeners when not needed
const handler = () => {
  console.log("Clicked!");
};

button.addEventListener("click", handler);
// Later when you don't need it:
button.removeEventListener("click", handler);

// 2. Use event delegation for dynamic elements
const list = document.querySelector("#list");

// Instead of adding listener to each li:
list.addEventListener("click", (e) => {
  // Check if clicked element is an li
  if (e.target.tagName === "LI") {
    console.log("List item clicked:", e.target.textContent);
  }
});

// Now works for dynamically added items too!
list.insertAdjacentHTML("beforeend", "<li>New Item</li>");

// 3. Stop event bubbling when needed
const parent = document.querySelector(".parent");
const child = document.querySelector(".child");

parent.addEventListener("click", () => {
  console.log("Parent clicked");
});

child.addEventListener("click", (e) => {
  e.stopPropagation(); // Don't bubble to parent
  console.log("Child clicked");
});

// 4. Prevent default behavior
const link = document.querySelector("a");

link.addEventListener("click", (e) => {
  e.preventDefault(); // Don't navigate
  console.log("Link clicked but not navigated");
});

// 5. Use passive event listeners for performance
// For scroll/touch events
window.addEventListener("scroll", handler, { passive: true });
// Tells browser we won't call preventDefault

// 6. Debounce scroll events
const debouncedScroll = debounce(() => {
  console.log("Scrolled");
}, 100);

window.addEventListener("scroll", debouncedScroll);
`,
  },
  {
    title: "Practical Event Examples",
    description:
      "Real-world examples of using events in web applications.",
    language: "JavaScript",
    code: `// Practical Event Examples

// Example 1: Like Button
const likeButton = document.querySelector("#likeButton");
const likeCount = document.querySelector("#likeCount");
let likes = 0;

likeButton.addEventListener("click", () => {
  likes++;
  likeCount.textContent = likes;
  
  if (likes === 1) {
    likeButton.classList.add("liked");
    likeButton.textContent = "Unlike";
  } else {
    likeButton.classList.remove("liked");
    likeButton.textContent = "Like";
    likes = 0;
  }
});

// Example 2: Character Counter
const textarea = document.querySelector("#message");
const counter = document.querySelector("#charCount");
const maxChars = 200;

textarea.addEventListener("input", () => {
  const remaining = maxChars - textarea.value.length;
  counter.textContent = remaining;
  
  if (remaining < 20) {
    counter.style.color = "red";
  } else {
    counter.style.color = "green";
  }
});

// Example 3: Tab Switcher
const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    // Remove active from all tabs
    tabs.forEach(t => t.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));
    
    // Add active to clicked tab
    tab.classList.add("active");
    
    // Show corresponding content
    const target = tab.dataset.tab;
    document.querySelector(\`#\${target}\`).classList.add("active");
  });
});

// Example 4: Infinite Scroll
let loading = false;
let page = 1;

window.addEventListener("scroll", () => {
  if (loading) return;
  
  const scrollBottom = window.innerHeight + window.scrollY;
  const threshold = document.body.offsetHeight - 500;
  
  if (scrollBottom >= threshold) {
    loading = true;
    loadMorePosts(page++).then(() => {
      loading = false;
    });
  }
});

// Example 5: Drag and Drop
const draggable = document.querySelector(".draggable");
const dropZone = document.querySelector(".drop-zone");

draggable.addEventListener("dragstart", (e) => {
  e.dataTransfer.setData("text/plain", draggable.id);
  draggable.classList.add("dragging");
});

draggable.addEventListener("dragend", () => {
  draggable.classList.remove("dragging");
});

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("drag-over");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("drag-over");
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  const id = e.dataTransfer.getData("text/plain");
  const draggedElement = document.getElementById(id);
  dropZone.appendChild(draggedElement);
  dropZone.classList.remove("drag-over");
});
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
    icon: "⚡",
    title: "Events",
    body: "Actions that happen: clicks, typing, scrolling. Use addEventListener to respond.",
  },
  {
    icon: "📦",
    title: "Event Object",
    body: "Contains event info: type, target, position. Passed to handler function.",
    isCode: true,
    code: "button.addEventListener('click', (e) => {\n  console.log(e.target);\n});",
  },
  {
    icon: "🎯",
    title: "Common Events",
    body: "click, submit, input, keydown, scroll, mouseover. Many more available.",
  },
  {
    icon: "✅",
    title: "Best Practices",
    body: "Use addEventListener, preventDefault when needed, delegate events for dynamic content.",
  },
];

export default function EventsPage() {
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
        <h1 className="text-4xl font-bold mb-3">Events</h1>
        <p className="text-green-200 text-base max-w-xl mx-auto leading-relaxed">
          Respond to user interactions with event handling.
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