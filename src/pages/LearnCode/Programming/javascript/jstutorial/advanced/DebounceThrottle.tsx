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
    title: "What is Debounce?",
    description:
      "Debounce delays execution until after a specified wait time has passed since the last invocation.",
    language: "JavaScript",
    code: `// Debounce: Execute only after waiting for a pause in events

// Example: Search input - only search after user stops typing

function debounce(func, delay) {
  let timeoutId;
  
  return function(...args) {
    // Clear previous timeout if exists
    clearTimeout(timeoutId);
    
    // Set new timeout
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Usage example
const searchAPI = (query) => {
  console.log("Searching for:", query);
};

const debouncedSearch = debounce(searchAPI, 500);

// User typing fast
debouncedSearch("h");
debouncedSearch("he");
debouncedSearch("hel");
debouncedSearch("hell");
debouncedSearch("hello"); // Only this executes!

// Output: "Searching for: hello" (after 500ms pause)

// Practical: Window resize handler
const handleResize = debounce(() => {
  console.log("Window resized to:", window.innerWidth, "x", window.innerHeight);
}, 250);

window.addEventListener("resize", handleResize);

// Practical: Form validation
const validateEmail = debounce((email) => {
  console.log("Validating:", email);
}, 300);
`,
  },
  {
    title: "Implementing Debounce",
    description:
      "Create a debounce function step by step.",
    language: "JavaScript",
    code: `// Debounce Implementation

function debounce(func, delay) {
  // Store timeout ID
  let timeoutId = null;
  
  // Return debounced function
  return function(...args) {
    // Store 'this' context
    const context = this;
    
    // Clear previous timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    // Set new timeout
    timeoutId = setTimeout(() => {
      // Execute function with original context and arguments
      func.apply(context, args);
    }, delay);
  };
}

// Advanced: Leading edge debounce
function debounceLeading(func, delay) {
  let timeoutId = null;
  
  return function(...args) {
    const context = this;
    
    // Call immediately if no pending timeout
    if (!timeoutId) {
      func.apply(context, args);
    }
    
    // Clear existing timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    // Set timeout to reset
    timeoutId = setTimeout(() => {
      timeoutId = null;
    }, delay);
  };
}

// Usage
const logInput = debounceLeading((value) => {
  console.log("Input:", value);
}, 1000);

logInput("h"); // Executes immediately
logInput("hi"); // Blocked
logInput("hi!"); // Blocked
setTimeout(() => logInput("hello"), 1100); // Executes immediately
`,
  },
  {
    title: "What is Throttle?",
    description:
      "Throttle ensures a function is executed at most once in a specified time period.",
    language: "JavaScript",
    code: `// Throttle: Execute at most once per time period

// Example: Scroll event - limit to once every 100ms

function throttle(func, delay) {
  let lastTime = 0;
  let timeoutId = null;
  
  return function(...args) {
    const context = this;
    const currentTime = Date.now();
    
    // Calculate remaining time
    const remainingTime = delay - (currentTime - lastTime);
    
    // Execute if enough time passed
    if (remainingTime <= 0) {
      // Clear any pending timeout
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      
      // Execute function
      lastTime = currentTime;
      func.apply(context, args);
    } 
    // Set timeout for trailing edge
    else if (!timeoutId) {
      timeoutId = setTimeout(() => {
        lastTime = Date.now();
        timeoutId = null;
        func.apply(context, args);
      }, remainingTime);
    }
  };
}

// Usage example
const logScroll = throttle(() => {
  console.log("Scrolled:", window.scrollY);
}, 100);

// Rapid scroll events
window.addEventListener("scroll", logScroll);

// Only executes max once per 100ms
`,
  },
  {
    title: "Implementing Throttle",
    description:
      "Create a throttle function to limit execution frequency.",
    language: "JavaScript",
    code: `// Throttle Implementation

function throttle(func, delay) {
  let lastTime = 0;
  let timeoutId = null;
  
  return function(...args) {
    const context = this;
    const currentTime = Date.now();
    
    // Reset timeout if called again
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    
    const timeSinceLastCall = currentTime - lastTime;
    
    if (timeSinceLastCall >= delay) {
      // Enough time passed, execute immediately
      lastTime = currentTime;
      func.apply(context, args);
    } else if (!timeoutId) {
      // Schedule trailing edge execution
      timeoutId = setTimeout(() => {
        lastTime = Date.now();
        timeoutId = null;
        func.apply(context, args);
      }, delay - timeSinceLastCall);
    }
  };
}

// Simple throttle (leading edge only)
function throttleSimple(func, delay) {
  let lastCall = 0;
  
  return function(...args) {
    const now = Date.now();
    
    if (now - lastCall >= delay) {
      lastCall = now;
      func.apply(this, args);
    }
  };
}

// Usage
const updatePosition = throttleSimple(() => {
  console.log("Position:", window.scrollY);
}, 100);

window.addEventListener("scroll", updatePosition);

// Practical: Button click prevention
const handleClick = throttle(() => {
  console.log("Button clicked");
}, 2000);

button.addEventListener("click", handleClick);
`,
  },
  {
    title: "Debounce vs Throttle",
    description:
      "Understand the key differences between debounce and throttle.",
    language: "JavaScript",
    code: `// DEBOUNCE: Waits for a pause
// - Executes AFTER delay of inactivity
// - Only executes once at the end
// - Use for: Search inputs, form validation

// Example timeline:
// t=0ms: type "h" → wait starts
// t=100ms: type "he" → reset wait
// t=200ms: type "hel" → reset wait  
// t=500ms: stop typing → execute after 300ms delay
// Total: Only 1 execution at t=800ms

// THROTTLE: Limits frequency
// - Executes AT MOST once per delay
// - Can execute multiple times (at intervals)
// - Use for: Scroll, resize, mouse move

// Example timeline:
// t=0ms: scroll → execute
// t=50ms: scroll → blocked
// t=100ms: scroll → execute
// t=150ms: scroll → blocked
// t=200ms: scroll → execute
// Total: 3 executions (every 100ms)

// Side-by-side comparison
function debounce(func, wait) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// When to use which:
// DEBOUNCE: 
//   - Search inputs (wait for user to finish typing)
//   - Auto-save (save after user stops typing)
//   - Window resize (wait for resize to finish)

// THROTTLE:
//   - Scroll events (update position periodically)
//   - Mouse move (limit update rate)
//   - Button clicks (prevent double-clicks)
`,
  },
  {
    title: "Practical Use Cases",
    description:
      "Real-world examples of debounce and throttle in action.",
    language: "JavaScript",
    code: `// Use Case 1: Search Autocomplete (Debounce)
const searchInput = document.getElementById("search");

const searchAPI = debounce(async (query) => {
  const response = await fetch(\`/api/search?q=\${query}\`);
  const results = await response.json();
  displayResults(results);
}, 300);

searchInput.addEventListener("input", (e) => {
  searchAPI(e.target.value);
});

// Use Case 2: Infinite Scroll (Throttle)
let page = 1;
let loading = false;

const loadMoreContent = throttle(async () => {
  if (loading) return;
  
  loading = true;
  const response = await fetch(\`/api/posts?page=\${page}\`);
  const posts = await response.json();
  
  displayPosts(posts);
  page++;
  loading = false;
}, 1000);

window.addEventListener("scroll", () => {
  if (isNearBottom()) {
    loadMoreContent();
  }
});

// Use Case 3: Save Draft (Debounce)
const editor = document.getElementById("editor");

const saveDraft = debounce(async (content) => {
  await fetch("/api/drafts", {
    method: "POST",
    body: JSON.stringify({ content })
  });
  console.log("Draft saved");
}, 2000);

editor.addEventListener("input", (e) => {
  saveDraft(e.target.value);
});

// Use Case 4: Prevent Button Spam (Throttle)
const submitButton = document.getElementById("submit");

const handleSubmit = throttle(async (formData) => {
  await submitForm(formData);
  console.log("Form submitted");
}, 3000);

submitButton.addEventListener("click", () => {
  handleSubmit(getFormData());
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
    icon: "⏱️",
    title: "Debounce",
    body: "Delays execution until after a pause. Groups rapid events into one. Use for search inputs.",
  },
  {
    icon: "🚦",
    title: "Throttle",
    body: "Limits execution to once per time period. Spreads events over time. Use for scroll/resize.",
    isCode: true,
    code: "Debounce: Wait for silence\nThrottle: Limit rate",
  },
  {
    icon: "⚡",
    title: "Performance",
    body: "Both prevent expensive operations from running too frequently. Improve app performance.",
  },
  {
    title: "Use Cases",
    body: "Debounce: search, autosave. Throttle: scroll, resize, mousemove. Choose based on UX needs.",
    icon: "🎯",
  },
];

export default function DebounceThrottlePage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-orange-600 to-red-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Advanced Concepts
        </span>
        <h1 className="text-4xl font-bold mb-3">Debounce & Throttle</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Control function execution frequency for better performance.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-100 text-orange-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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