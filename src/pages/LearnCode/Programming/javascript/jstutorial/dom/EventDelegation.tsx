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
    title: "What is Event Delegation?",
    description:
      "Event delegation uses a single event listener on a parent element to handle events for all its children.",
    language: "JavaScript",
    code: `// Event Delegation - One listener for many elements!
// Like having one security guard for an entire building

// Problem: Too many event listeners
const listItems = document.querySelectorAll("li");

// Bad approach - adds listener to EACH li
listItems.forEach(item => {
  item.addEventListener("click", () => {
    console.log(item.textContent);
  });
});

// If we add new items later, they won't have the listener!
list.insertAdjacentHTML("beforeend", "<li>New Item</li>");
// New item won't respond to clicks!

// Solution: Event Delegation
const list = document.querySelector("ul");

// Add ONE listener to parent (ul)
list.addEventListener("click", (e) => {
  // Check what was actually clicked
  if (e.target.tagName === "LI") {
    console.log("Clicked:", e.target.textContent);
  }
});

// Now NEW items also work!
list.insertAdjacentHTML("beforeend", "<li>New Item</li>");
// New item responds to clicks!

// How it works:
// 1. Event happens on child (li)
// 2. Event "bubbles up" to parent (ul)
// 3. Parent listener catches it
// 4. We check e.target to see what was actually clicked
`,
  },
  {
    title: "Understanding Event Bubbling",
    description:
      "Learn how events bubble up through the DOM tree.",
    language: "JavaScript",
    code: `// Event Bubbling - Events travel up the DOM tree!

// HTML:
// <div id="parent">
//   <div id="child">
//     <button>Click me</button>
//   </div>
// </div>

const parent = document.getElementById("parent");
const child = document.getElementById("child");
const button = document.querySelector("button");

// Add listeners to all three
button.addEventListener("click", () => {
  console.log("Button clicked!");
});

child.addEventListener("click", (e) => {
  console.log("Child clicked!");
  // e.stopPropagation(); // Stop bubbling here
});

parent.addEventListener("click", () => {
  console.log("Parent clicked!");
});

// When you click the button:
// 1. Button listener runs first
// 2. Event bubbles to child - child listener runs
// 3. Event bubbles to parent - parent listener runs

// Output order:
// "Button clicked!"
// "Child clicked!"
// "Parent clicked!"

// Event Capturing (opposite direction)
// Use third parameter: true
parent.addEventListener("click", () => {
  console.log("Parent (capturing)");
}, true); // Capturing phase

// Event Phases:
// 1. Capturing: Top to bottom (parent → child)
// 2. Target: At the actual element
// 3. Bubbling: Bottom to top (child → parent)

// Most of the time, we use Bubbling (default)
`,
  },
  {
    title: "Practical Event Delegation",
    description:
      "Real-world examples of event delegation in action.",
    language: "JavaScript",
    code: `// Practical Event Delegation Examples

// Example 1: Todo List
const todoList = document.querySelector("#todoList");

// Add ONE listener to the list
todoList.addEventListener("click", (e) => {
  const item = e.target;
  
  // Delete button clicked
  if (item.classList.contains("delete-btn")) {
    const li = item.closest("li");
    li.remove();
  }
  
  // Toggle complete
  if (item.classList.contains("todo-item") || 
      item.closest(".todo-item")) {
    const todoItem = item.classList.contains("todo-item") 
      ? item 
      : item.closest(".todo-item");
    todoItem.classList.toggle("completed");
  }
});

// Add items dynamically - they all work!
function addTodo(text) {
  const li = document.createElement("li");
  li.className = "todo-item";
  li.innerHTML = \`
    \${text}
    <button class="delete-btn">Delete</button>
  \`;
  todoList.appendChild(li);
}

addTodo("Learn JavaScript");
addTodo("Build a project");
// Both items have click handlers automatically!

// Example 2: Navigation Menu
const nav = document.querySelector("nav");

nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    e.preventDefault();
    
    // Remove active from all links
    nav.querySelectorAll("a").forEach(link => {
      link.classList.remove("active");
    });
    
    // Add active to clicked link
    e.target.classList.add("active");
    
    // Load page content
    const page = e.target.dataset.page;
    loadPage(page);
  }
});

// New menu items work automatically!
// Example 3: Table Actions
const table = document.querySelector("table");

table.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  
  const row = button.closest("tr");
  const userId = row.dataset.userId;
  
  if (button.classList.contains("edit-btn")) {
    editUser(userId);
  } else if (button.classList.contains("delete-btn")) {
    deleteUser(userId);
  } else if (button.classList.contains("view-btn")) {
    viewUser(userId);
  }
});
`,
  },
  {
    title: "Event Delegation Best Practices",
    description:
      "Learn when and how to use event delegation effectively.",
    language: "JavaScript",
    code: `// Event Delegation Best Practices

// ✅ DO: Use for lists, tables, menus
const menu = document.querySelector("#menu");
menu.addEventListener("click", (e) => {
  if (e.target.matches("a.menu-item")) {
    navigateTo(e.target.href);
  }
});

// ✅ DO: Use closest() for nested elements
const card = document.querySelector(".card");
card.addEventListener("click", (e) => {
  // Find closest button even if you clicked an icon inside it
  const button = e.target.closest("button");
  if (button) {
    console.log("Button clicked");
  }
});

// HTML:
// <button class="action-btn">
//   <span class="icon">⚙️</span>
//   Settings
// </button>

// ✅ DO: Check event.target correctly
document.querySelector(".list").addEventListener("click", (e) => {
  // Use matches() to check if target matches selector
  if (e.target.matches(".item")) {
    console.log("Item clicked");
  }
});

// ✅ DO: Use data attributes
// <button data-action="delete">Delete</button>
document.querySelector(".container").addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  if (action === "delete") {
    deleteItem(e.target);
  }
});

// ❌ DON'T: Use for everything
// Bad for:
// - Scroll events (only on window/document)
// - Resize events (only on window)
// - Hover effects (use CSS instead)
// - When you NEED separate listeners

// ❌ DON'T: Forget to handle dynamic elements
// Make sure your selector checks will work for new elements

// ❌ DON'T: Over-delegate
// If you only have 2-3 elements, individual listeners are fine

// Performance Tip:
// - 10 elements: Individual listeners OK
// - 50+ elements: Use delegation
// - Lists/tables that change: Always use delegation
`,
  },
  {
    title: "Common Event Delegation Patterns",
    description:
      "Reusable patterns for common event delegation scenarios.",
    language: "JavaScript",
    code: `// Event Delegation Patterns

// Pattern 1: Confirm before action
document.querySelector(".admin-panel").addEventListener("click", (e) => {
  const deleteBtn = e.target.closest("[data-confirm]");
  if (!deleteBtn) return;
  
  const confirmed = confirm(\`Delete \${deleteBtn.dataset.confirm}?\`);
  if (confirmed) {
    const id = deleteBtn.dataset.id;
    deleteItem(id);
  }
});

// Pattern 2: Dynamic form validation
document.querySelector("form").addEventListener("input", (e) => {
  if (e.target.matches("[data-validate]")) {
    const isValid = validateField(e.target);
    e.target.classList.toggle("invalid", !isValid);
  }
});

// Pattern 3: Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + K for search
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    openSearch();
  }
  
  // Escape to close modals
  if (e.key === "Escape") {
    closeAllModals();
  }
});

// Pattern 4: Lazy loading images
document.querySelector("main").addEventListener("scroll", debounce(() => {
  const images = document.querySelectorAll("img[data-src]");
  
  images.forEach(img => {
    const rect = img.getBoundingClientRect();
    
    if (rect.top < window.innerHeight) {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    }
  });
}, 100));

// Pattern 5: Click outside to close
document.addEventListener("click", (e) => {
  const modal = document.querySelector(".modal");
  if (!modal) return;
  
  // Click was outside modal
  if (!modal.contains(e.target)) {
    modal.close();
  }
});

// Pattern 6: Toggle switches
document.querySelector(".settings").addEventListener("click", (e) => {
  const toggle = e.target.closest(".toggle");
  if (!toggle) return;
  
  const isActive = toggle.classList.toggle("active");
  const setting = toggle.dataset.setting;
  saveSetting(setting, isActive);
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
    icon: "🎯",
    title: "Event Delegation",
    body: "Single parent listener handles all children. Perfect for dynamic content.",
  },
  {
    icon: "🔄",
    title: "Event Bubbling",
    body: "Events travel up from child to parent. This is how delegation works.",
    isCode: true,
    code: "parent.addEventListener('click', (e) => {\n  if (e.target.matches('.item')) {\n    // Handle click\n  }\n});",
  },
  {
    icon: "✅",
    title: "When to Use",
    body: "Lists, tables, menus, dynamic content. Saves memory and works with new elements.",
  },
  {
    icon: "⭐",
    title: "Best Practice",
    body: "Use closest() to find clicked element. Check e.target with matches().",
  },
];

export default function EventDelegationPage() {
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
        <h1 className="text-4xl font-bold mb-3">Event Delegation</h1>
        <p className="text-green-200 text-base max-w-xl mx-auto leading-relaxed">
          Handle events efficiently with a single parent listener.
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