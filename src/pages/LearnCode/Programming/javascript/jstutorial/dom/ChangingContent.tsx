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
    title: "Changing Text Content",
    description:
      "Learn how to change the text inside HTML elements.",
    language: "JavaScript",
    code: `// Changing Text Content - Easy as editing a text message!

const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const div = document.querySelector("div");

// Method 1: textContent - Plain text (safest)
heading.textContent = "New Heading Text";
paragraph.textContent = "New paragraph text";

// Method 2: innerText - Visible text only
div.innerText = "Visible text";

// Method 3: innerHTML - HTML content (be careful!)
paragraph.innerHTML = "<strong>Bold text</strong>";
div.innerHTML = "<p>New paragraph with <em>italic</em> text</div>";

// When to use which:
// textContent: Best for plain text, fast and safe
// innerText: When you need only visible text
// innerHTML: When you need HTML (watch for XSS attacks!)

// Practical Examples:

// 1. Update greeting based on time
const greeting = document.querySelector("#greeting");
const hour = new Date().getHours();
if (hour < 12) {
  greeting.textContent = "Good morning!";
} else if (hour < 18) {
  greeting.textContent = "Good afternoon!";
} else {
  greeting.textContent = "Good evening!";
}

// 2. Show user name
const userName = "Alice";
document.querySelector("#userName").textContent = userName;

// 3. Update counter
let count = 0;
const counterDisplay = document.querySelector("#counter");
counterDisplay.textContent = count;

function increment() {
  count++;
  counterDisplay.textContent = count;
}
`,
  },
  {
    title: "Getting Element Content",
    description:
      "Read the current content from HTML elements.",
    language: "JavaScript",
    code: `// Reading Content from Elements

const element = document.querySelector("#info");

// Get text content
const text = element.textContent;
console.log(text); // Plain text content

// Get inner text (visible only)
const visible = element.innerText;
console.log(visible); // Only what you see

// Get HTML content
const html = element.innerHTML;
console.log(html); // HTML tags included

// Get attribute value
const link = document.querySelector("a");
const href = link.getAttribute("href");
console.log(href); // "https://example.com"

// Get element properties
const img = document.querySelector("img");
console.log(img.src); // Image URL
console.log(img.alt); // Alt text
console.log(img.width); // Image width

// Practical Examples:

// 1. Get form values
const nameInput = document.querySelector("#name");
const name = nameInput.value;
console.log("Name:", name);

const emailInput = document.querySelector("#email");
const email = emailInput.value;
console.log("Email:", email);

// 2. Get selected option
const select = document.querySelector("#country");
const selectedOption = select.value;
console.log("Selected:", selectedOption);

// 3. Get checkbox state
const checkbox = document.querySelector("#agree");
const isChecked = checkbox.checked;
console.log("Checked:", isChecked);

// 4. Get input value on button click
const submitBtn = document.querySelector("#submit");
submitBtn.addEventListener("click", () => {
  const input = document.querySelector("#message");
  console.log("Message:", input.value);
});
`,
  },
  {
    title: "Working with Attributes",
    description:
      "Get, set, and remove HTML attributes.",
    language: "JavaScript",
    code: `// HTML Attributes - Extra information about elements

// HTML: <img src="photo.jpg" alt="My Photo" width="500">

const image = document.querySelector("img");

// Get attributes
const src = image.getAttribute("src");
const alt = image.getAttribute("alt");
const width = image.getAttribute("width");

console.log(src); // "photo.jpg"
console.log(alt); // "My Photo"
console.log(width); // "500"

// Set attributes
image.setAttribute("src", "new-photo.jpg");
image.setAttribute("alt", "New Photo");
image.setAttribute("width", "600");

// Remove attributes
image.removeAttribute("width");

// Check if attribute exists
if (image.hasAttribute("alt")) {
  console.log("Image has alt text");
}

// Direct property access (easier!)
image.src = "another-photo.jpg";
image.alt = "Another Photo";
image.width = 700;

// Common attributes:
// - src (images, scripts)
// - href (links)
// - id, class
// - value (inputs)
// - placeholder
// - disabled, readonly

// Practical Examples:

// 1. Change link destination
const link = document.querySelector("a");
link.setAttribute("href", "https://new-website.com");

// 2. Open link in new tab
link.setAttribute("target", "_blank");
link.setAttribute("rel", "noopener");

// 3. Disable button
const button = document.querySelector("button");
button.setAttribute("disabled", "true");
button.disabled = true; // Same thing

// 4. Change image source
const productImage = document.querySelector(".product-img");
const newImageUrl = "product-2.jpg";
productImage.setAttribute("src", newImageUrl);
`,
  },
  {
    title: "Working with Data Attributes",
    description:
      "Use data-* attributes to store custom data in elements.",
    language: "JavaScript",
    code: `// Data Attributes - Your own custom data in HTML

// HTML: <div data-user-id="123" data-role="admin">User</div>

const userDiv = document.querySelector("[data-user-id]");

// Get data attributes
const userId = userDiv.dataset.userId;
const role = userDiv.dataset.role;

console.log(userId); // "123"
console.log(role); // "admin"

// Set data attributes
userDiv.dataset.userId = "456";
userDiv.dataset.lastLogin = "2024-01-01";

// Remove data attribute
delete userDiv.dataset.role;

// HTML: <div data-product-price="999" data-product-name="Laptop"></div>

const product = document.querySelector(".product");

// Get product data
const price = product.dataset.productPrice;
const name = product.dataset.productName;
console.log(\`\${name}: $\${price}\`);

// Update product price
product.dataset.productPrice = "899";

// Practical Example: Product Cards

function getProductData(productCard) {
  return {
    id: productCard.dataset.productId,
    name: productCard.dataset.productName,
    price: parseFloat(productCard.dataset.productPrice),
    inStock: productCard.dataset.inStock === "true"
  };
}

const product1 = document.querySelector(".product-card");
const productData = getProductData(product1);
console.log(productData);

// Use case: Filter products by category
const products = document.querySelectorAll(".product");
const electronics = Array.from(products).filter(product => 
  product.dataset.category === "electronics"
);
`,
  },
  {
    title: "Practical Content Manipulation",
    description:
      "Real-world examples of changing element content.",
    language: "JavaScript",
    code: `// Practical Examples of Content Manipulation

// Example 1: Live Character Counter
const textarea = document.querySelector("#message");
const counter = document.querySelector("#charCount");
const maxLength = textarea.getAttribute("maxlength");

textarea.addEventListener("input", () => {
  const remaining = maxLength - textarea.value.length;
  counter.textContent = remaining;
  
  if (remaining < 10) {
    counter.style.color = "red";
  } else {
    counter.style.color = "green";
  }
});

// Example 2: Dynamic List
const todoList = document.querySelector("#todoList");
const todoInput = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");

function addTodo() {
  const text = todoInput.value;
  if (!text) return;
  
  const li = document.createElement("li");
  li.textContent = text;
  li.className = "todo-item";
  
  todoList.appendChild(li);
  todoInput.value = "";
}

addBtn.addEventListener("click", addTodo);

// Example 3: Show/Hide Content
const toggleBtn = document.querySelector("#toggle");
const content = document.querySelector("#content");

toggleBtn.addEventListener("click", () => {
  if (content.style.display === "none") {
    content.style.display = "block";
    toggleBtn.textContent = "Hide";
  } else {
    content.style.display = "none";
    toggleBtn.textContent = "Show";
  }
});

// Example 4: Update Total Price
const items = document.querySelectorAll(".cart-item");
const totalElement = document.querySelector("#total");

let total = 0;
items.forEach(item => {
  const price = parseFloat(item.dataset.price);
  const quantity = parseInt(item.querySelector(".quantity").value);
  total += price * quantity;
});

totalElement.textContent = \`Total: $\${total.toFixed(2)}\`;

// Example 5: Search Filter
const searchInput = document.querySelector("#search");
const allItems = document.querySelectorAll(".item");

searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  
  allItems.forEach(item => {
    const text = item.textContent.toLowerCase();
    if (text.includes(searchTerm)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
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
    icon: "📝",
    title: "textContent",
    body: "Set/get plain text. Fast and safe. No HTML interpretation.",
  },
  {
    icon: "🎨",
    title: "innerHTML",
    body: "Set/get HTML content. Powerful but watch for XSS attacks.",
    isCode: true,
    code: "textContent: Plain text\ninnerHTML: HTML content\ninnerText: Visible text",
  },
  {
    icon: "🏷️",
    title: "Attributes",
    body: "getAttribute(), setAttribute(), removeAttribute() for HTML attributes.",
  },
  {
    icon: "📊",
    title: "Data Attributes",
    body: "data-* attributes store custom data. Access with element.dataset.",
  },
];

export default function ChangingContentPage() {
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
        <h1 className="text-4xl font-bold mb-3">Changing Content</h1>
        <p className="text-green-200 text-base max-w-xl mx-auto leading-relaxed">
          Modify text and content of HTML elements dynamically.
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