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
    title: "Changing Element Styles",
    description:
      "Learn how to modify CSS styles of HTML elements using JavaScript.",
    language: "JavaScript",
    code: `// Changing Styles - Like painting with code!

const box = document.querySelector(".box");

// Method 1: Direct style property (one at a time)
box.style.color = "red";
box.style.fontSize = "20px";
box.style.backgroundColor = "blue";
box.style.padding = "10px";
box.style.margin = "5px";
box.style.border = "1px solid black";

// Important: Use camelCase for CSS properties
// backgroundColor (not background-color)
// fontSize (not font-size)
// borderWidth (not border-width)

// Method 2: Multiple styles at once using Object.assign
Object.assign(box.style, {
  color: "white",
  fontSize: "16px",
  backgroundColor: "#333",
  padding: "15px",
  borderRadius: "8px"
});

// Method 3: Using CSS variables
box.style.setProperty("--main-color", "purple");
box.style.setProperty("--font-size", "18px");

// Reading styles
const currentColor = box.style.color;
console.log(currentColor);

// Note: style property only shows INLINE styles
// To get computed styles:
const computed = window.getComputedStyle(box);
console.log(computed.color); // Actual computed color
console.log(computed.fontSize); // Actual computed size

// Practical Example: Highlight element on click
function highlight(element) {
  element.style.backgroundColor = "yellow";
  element.style.color = "black";
  element.style.padding = "10px";
}

const button = document.querySelector("button");
button.addEventListener("click", () => {
  highlight(button);
});
`,
  },
  {
    title: "Working with CSS Classes",
    description:
      "Add, remove, and toggle CSS classes on elements.",
    language: "JavaScript",
    code: `// CSS Classes - The better way to style!

// HTML: <div class="box">Content</div>

const box = document.querySelector(".box");

// Check current classes
console.log(box.className); // "box"
console.log(box.classList); // ClassList object

// Method 1: className (replace all classes)
box.className = "box active highlighted";
// Replaces ALL existing classes

// Method 2: classList (recommended - modify specific classes)
box.classList.add("active"); // Add one class
box.classList.add("active", "highlighted"); // Add multiple
box.classList.remove("hidden"); // Remove class
box.classList.toggle("active"); // Toggle on/off
box.classList.toggle("active", true); // Force add
box.classList.toggle("active", false); // Force remove

// Check if class exists
if (box.classList.contains("active")) {
  console.log("Box is active!");
}

// Method 3: Using replace()
box.classList.replace("old-class", "new-class");

// Practical Examples:

// 1. Toggle dark mode
const toggleBtn = document.querySelector("#darkModeToggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  
  if (body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "Light Mode";
  } else {
    toggleBtn.textContent = "Dark Mode";
  }
});

// 2. Show/hide with classes
const modal = document.querySelector(".modal");
const openBtn = document.querySelector("#openModal");
const closeBtn = document.querySelector("#closeModal");

openBtn.addEventListener("click", () => {
  modal.classList.add("show");
  modal.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("show");
  modal.classList.add("hidden");
});

// 3. Active navigation link
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    // Remove active from all
    navLinks.forEach(l => l.classList.remove("active"));
    // Add active to clicked
    e.target.classList.add("active");
  });
});
`,
  },
  {
    title: "Creating and Applying CSS",
    description:
      "Dynamically create and apply CSS styles to elements.",
    language: "JavaScript",
    code: `// Creating CSS with JavaScript

// Method 1: Inline styles (already covered)
element.style.color = "red";

// Method 2: Create style element (for multiple rules)
const styleElement = document.createElement("style");
styleElement.textContent = \`
  .highlight {
    background-color: yellow;
    color: black;
    padding: 10px;
  }
  .error {
    color: red;
    font-weight: bold;
  }
  .success {
    color: green;
  }
\`;

document.head.appendChild(styleElement);

// Method 3: Modify existing stylesheet
const stylesheet = document.styleSheets[0];
stylesheet.insertRule(".new-class { color: blue; }", stylesheet.cssRules.length);

// Method 4: Toggle stylesheets
const darkModeSheet = document.querySelector("#darkModeStyles");
if (darkModeSheet) {
  darkModeSheet.disabled = !darkModeSheet.disabled;
}

// Practical: Dynamic styling based on conditions

function setStatusColor(element, status) {
  // Remove all status classes
  element.classList.remove("status-pending", "status-active", "status-error");
  
  // Add appropriate class
  switch(status) {
    case "active":
      element.classList.add("status-active");
      element.style.backgroundColor = "green";
      break;
    case "error":
      element.classList.add("status-error");
      element.style.backgroundColor = "red";
      break;
    default:
      element.classList.add("status-pending");
      element.style.backgroundColor = "orange";
  }
}

const statusDiv = document.querySelector("#status");
setStatusColor(statusDiv, "active");

// Responsive styling
function adjustLayout() {
  const width = window.innerWidth;
  const container = document.querySelector(".container");
  
  if (width < 768) {
    container.classList.add("mobile");
    container.classList.remove("desktop");
  } else {
    container.classList.add("desktop");
    container.classList.remove("mobile");
  }
}

window.addEventListener("resize", adjustLayout);
adjustLayout(); // Initial call
`,
  },
  {
    title: "Animating Elements",
    description:
      "Create simple animations using JavaScript and CSS.",
    language: "JavaScript",
    code: `// Simple Animations with JavaScript

// Method 1: CSS Transitions (smooth)
const box = document.querySelector(".box");

// Add transition in CSS first
// .box { transition: all 0.3s ease; }

box.style.transform = "translateX(100px)";
box.style.opacity = "0.5";
box.style.backgroundColor = "blue";

// Method 2: CSS Animations
const animatedBox = document.querySelector(".animated-box");
animatedBox.style.animation = "slideIn 1s ease";

// Create animation in CSS
// @keyframes slideIn {
//   from { transform: translateX(-100%); }
//   to { transform: translateX(0); }
// }

// Method 3: JavaScript animation loop
function animate(element, property, from, to, duration) {
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function (ease-in-out)
    const eased = progress < 0.5
      ? 2 * progress * progress
      : -1 + (4 - 2 * progress) * progress;
    
    const current = from + (to - from) * eased;
    element.style[property] = current;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}

// Usage
const box2 = document.querySelector(".box2");
animate(box2, "left", 0, 500, 2000); // Animate to 500px over 2s

// Practical: Fade in element
function fadeIn(element, duration = 1000) {
  element.style.opacity = "0";
  element.style.transition = \`opacity \${duration}ms ease\`;
  
  requestAnimationFrame(() => {
    element.style.opacity = "1";
  });
}

// Practical: Slide down
function slideDown(element, duration = 300) {
  const height = element.scrollHeight;
  element.style.height = "0";
  element.style.overflow = "hidden";
  element.style.transition = \`height \${duration}ms ease\`;
  
  requestAnimationFrame(() => {
    element.style.height = height + "px";
  });
  
  setTimeout(() => {
    element.style.height = "auto";
    element.style.overflow = "visible";
  }, duration);
}

// Practical: Pulse effect
function pulse(element) {
  element.classList.add("pulse");
  setTimeout(() => {
    element.classList.remove("pulse");
  }, 1000);
}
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
    icon: "🎨",
    title: "Inline Styles",
    body: "element.style.property = value. Use camelCase. Good for dynamic styles.",
  },
  {
    icon: "📋",
    title: "CSS Classes",
    body: "classList.add/remove/toggle. Better for multiple styles. Reusable.",
    isCode: true,
    code: "classList.add('active')\nclassList.remove('hidden')\nclassList.toggle('show')",
  },
  {
    icon: "✨",
    title: "Animations",
    body: "Use CSS transitions for smooth changes. Use requestAnimationFrame for JS animations.",
  },
  {
    icon: "🎯",
    title: "Best Practice",
    body: "Use classes for styling, not inline styles. Keeps CSS and JS separate.",
  },
];

export default function StylesClassesPage() {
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
        <h1 className="text-4xl font-bold mb-3">Styles & Classes</h1>
        <p className="text-green-200 text-base max-w-xl mx-auto leading-relaxed">
          Change element appearance with CSS styles and classes.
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