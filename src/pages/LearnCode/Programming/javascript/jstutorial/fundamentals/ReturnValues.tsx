import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: "HTML + CSS + JS" | "JavaScript";
}

const examples: CodeExample[] = [
  {
    title: "Basic Return Statement",
    description:
      "The return statement sends a value back from the function. It immediately stops function execution.",
    language: "JavaScript",
    code: `// Function with return value
function add(a, b) {
  let sum = a + b;
  return sum; // Return the result
}

let result = add(5, 3);
console.log(result); // Output: 8

// Return different types
function getMessage() {
  return "Hello, World!"; // Return string
}

function getNumber() {
  return 42; // Return number
}

function getBoolean() {
  return true; // Return boolean
}

console.log(getMessage()); // Output: Hello, World!
console.log(getNumber()); // Output: 42
console.log(getBoolean()); // Output: true
`,
  },
  {
    title: "Return Stops Execution",
    description:
      "When JavaScript executes a return statement, it immediately exits the function. Code after return never runs.",
    language: "JavaScript",
    code: `// Return stops function execution
function checkAge(age) {
  if (age < 0) {
    return "Invalid age"; // Exit immediately
  }
  
  if (age < 18) {
    return "Minor"; // Exit immediately
  }
  
  return "Adult"; // Only reaches here if age >= 18
}

console.log(checkAge(-5)); // Output: Invalid age
console.log(checkAge(15)); // Output: Minor
console.log(checkAge(25)); // Output: Adult

// Multiple returns in different conditions
function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F"; // Default case
}

console.log(getGrade(85)); // Output: B
console.log(getGrade(72)); // Output: C
`,
  },
  {
    title: "Returning Multiple Values",
    description:
      "JavaScript functions can return only one value, but that value can be an array or object containing multiple values.",
    language: "JavaScript",
    code: `// Returning multiple values using array
function getUserInfo() {
  const name = "Alice";
  const age = 25;
  const city = "New York";
  
  return [name, age, city]; // Return as array
}

const [name, age, city] = getUserInfo();
console.log(name); // Output: Alice
console.log(age); // Output: 25
console.log(city); // Output: New York

// Returning multiple values using object
function getStats(numbers) {
  const sum = numbers.reduce((a, b) => a + b, 0);
  const avg = sum / numbers.length;
  const max = Math.max(...numbers);
  const min = Math.min(...numbers);
  
  return { sum, avg, max, min }; // Return as object
}

const stats = getStats([10, 20, 30, 40, 50]);
console.log("Sum:", stats.sum); // Output: 150
console.log("Average:", stats.avg); // Output: 30
console.log("Max:", stats.max); // Output: 50
console.log("Min:", stats.min); // Output: 10
`,
  },
  {
    title: "Returning Functions",
    description:
      "Functions can return other functions. This is a powerful pattern used in functional programming.",
    language: "JavaScript",
    code: `// Function that returns a function
function greet(greeting) {
  return function(name) {
    return \`\${greeting}, \${name}!\`;
  };
}

const sayHello = greet("Hello");
const sayHi = greet("Hi");

console.log(sayHello("Alice")); // Output: Hello, Alice!
console.log(sayHi("Bob")); // Output: Hi, Bob!

// Factory function
function createMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // Output: 10
console.log(triple(5)); // Output: 15

// Advanced: Closure example
function counter() {
  let count = 0;
  
  return {
    increment: function() {
      count++;
      return count;
    },
    decrement: function() {
      count--;
      return count;
    },
    getCount: function() {
      return count;
    }
  };
}

const myCounter = counter();
console.log(myCounter.increment()); // Output: 1
console.log(myCounter.increment()); // Output: 2
console.log(myCounter.decrement()); // Output: 1
console.log(myCounter.getCount()); // Output: 1
`,
  },
  {
    title: "Returning Objects and Arrays",
    description:
      "Learn how to return complex data structures like objects and arrays from functions.",
    language: "JavaScript",
    code: `// Returning objects
function createUser(name, email, age) {
  return {
    id: Date.now(),
    name: name,
    email: email,
    age: age,
    createdAt: new Date().toISOString(),
    isActive: true
  };
}

const user = createUser("John", "john@example.com", 30);
console.log(user);
// Output: { id: 1234567890, name: 'John', email: 'john@example.com', ... }

// Returning arrays
function generateRange(start, end, step = 1) {
  const range = [];
  for (let i = start; i <= end; i += step) {
    range.push(i);
  }
  return range;
}

const numbers = generateRange(1, 10, 2);
console.log(numbers); // Output: [1, 3, 5, 7, 9]

// Returning nested structures
function createMatrix(rows, cols, defaultValue = 0) {
  return Array(rows).fill().map(() => 
    Array(cols).fill(defaultValue)
  );
}

const matrix = createMatrix(3, 3, 1);
console.log(matrix);
// Output: [[1, 1, 1], [1, 1, 1], [1, 1, 1]]
`,
  },
  {
    title: "Early Return Pattern",
    description:
      "Use early returns to handle edge cases first, making the code cleaner and more readable.",
    language: "JavaScript",
    code: `// Without early returns (nested)
function processPayment(amount, balance) {
  if (amount > 0) {
    if (balance > 0) {
      if (amount <= balance) {
        return "Payment successful";
      } else {
        return "Insufficient balance";
      }
    } else {
      return "Invalid balance";
    }
  } else {
    return "Invalid amount";
  }
}

// With early returns (cleaner!)
function processPaymentClean(amount, balance) {
  if (amount <= 0) return "Invalid amount";
  if (balance <= 0) return "Invalid balance";
  if (amount > balance) return "Insufficient balance";
  
  return "Payment successful"; // Main logic at the end
}

console.log(processPaymentClean(100, 500)); // Payment successful
console.log(processPaymentClean(100, 50)); // Insufficient balance

// More practical example
function validateEmail(email) {
  if (!email) return "Email is required";
  if (email.length < 5) return "Email too short";
  if (!email.includes("@")) return "Email must contain @";
  if (!email.includes(".")) return "Email must contain .";
  
  return "Valid email"; // All checks passed
}
`,
  },
  {
    title: "Real-World Example: Shopping Cart",
    description:
      "Using return values in a shopping cart application.",
    language: "HTML + CSS + JS",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Shopping Cart</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', sans-serif;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #667eea, #764ba2);
      padding: 2rem;
    }
    .container {
      background: white;
      border-radius: 20px;
      padding: 2rem;
      width: 450px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    h1 {
      font-size: 1.5rem;
      color: #333;
      margin-bottom: 1rem;
    }
    .cart-items {
      max-height: 300px;
      overflow-y: auto;
      margin-bottom: 1rem;
    }
    .cart-item {
      padding: 0.8rem;
      border-bottom: 1px solid #e0e0e0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .item-name {
      font-weight: 500;
      color: #333;
    }
    .item-price {
      color: #667eea;
      font-weight: bold;
    }
    .summary {
      background: #f5f5f5;
      padding: 1rem;
      border-radius: 10px;
      margin-bottom: 1rem;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
    }
    .total {
      font-size: 1.2rem;
      font-weight: bold;
      color: #333;
      border-top: 2px solid #ddd;
      padding-top: 0.5rem;
      margin-top: 0.5rem;
    }
    button {
      width: 100%;
      padding: 12px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1rem;
      cursor: pointer;
    }
    button:hover {
      background: #5a6fd6;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🛒 Shopping Cart</h1>
    <div id="cartItems" class="cart-items"></div>
    <div id="summary" class="summary"></div>
    <button onclick="checkout()">Checkout</button>
  </div>

  <script>
    const products = [
      { id: 1, name: "Laptop", price: 1000 },
      { id: 2, name: "Mouse", price: 25 },
      { id: 3, name: "Keyboard", price: 50 },
      { id: 4, name: "Monitor", price: 300 },
      { id: 5, name: "Headphones", price: 80 }
    ];

    let cart = [];

    function addToCart(productId) {
      const product = products.find(p => p.id === productId);
      if (product) {
        cart.push(product);
        renderCart();
      }
    }

    function getCartTotal() {
      return cart.reduce((total, item) => total + item.price, 0);
    }

    function getCartCount() {
      return cart.length;
    }

    function getCartItems() {
      return [...cart]; // Return copy of cart
    }

    function calculateTax(subtotal) {
      const taxRate = 0.1;
      return subtotal * taxRate;
    }

    function calculateTotal() {
      const subtotal = getCartTotal();
      const tax = calculateTax(subtotal);
      return subtotal + tax;
    }

    function renderCart() {
      const cartItemsEl = document.getElementById('cartItems');
      const summaryEl = document.getElementById('summary');
      
      cartItemsEl.innerHTML = cart.map((item, index) => 
        \`<div class="cart-item">
          <span class="item-name">\${item.name}</span>
          <span class="item-price">$\${item.price}</span>
        </div>\`
      ).join('');
      
      const subtotal = getCartTotal();
      const tax = calculateTax(subtotal);
      const total = calculateTotal();
      
      summaryEl.innerHTML = \`
        <div class="summary-row">
          <span>Subtotal:</span>
          <span>$\${subtotal}</span>
        </div>
        <div class="summary-row">
          <span>Tax (10%):</span>
          <span>$\${tax.toFixed(2)}</span>
        </div>
        <div class="summary-row total">
          <span>Total:</span>
          <span>$\${total.toFixed(2)}</span>
        </div>
      \`;
    }

    function checkout() {
      if (cart.length === 0) {
        alert("Cart is empty!");
        return;
      }
      const total = calculateTotal();
      alert(\`Checkout successful! Total: $\${total.toFixed(2)}\`);
      cart = [];
      renderCart();
    }

    // Initialize cart with some items
    setTimeout(() => addToCart(1), 500);
    setTimeout(() => addToCart(3), 1000);
    setTimeout(() => addToCart(5), 1500);
  </script>
</body>
</html>`,
  },
];

const concepts = [
  {
    icon: "↩️",
    title: "Return Statement",
    body: "The return statement sends a value back to the caller and immediately exits the function. No code after return executes.",
  },
  {
    icon: "🛑",
    title: "Stops Execution",
    body: "When JavaScript encounters return, it stops executing the function and returns to where the function was called.",
    isCode: true,
    code: "function example() {\n  return 'value'; // Stops here\n  console.log('Never runs');\n}",
  },
  {
    icon: "📦",
    title: "Return Single Value",
    body: "Functions return one value, but it can be an array or object containing multiple values. Use array or object destructuring to extract them.",
  },
  {
    icon: "🎯",
    title: "Early Return Pattern",
    body: "Handle edge cases and errors first with return, then write the main logic at the end. This reduces nesting and improves readability.",
  },
];

export default function ReturnValuesPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "HTML + CSS + JS" | "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Functions
        </span>
        <h1 className="text-4xl font-bold mb-3">Return Values</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Send data back from functions using return statements.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5">
            Core Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {concepts.map((c) => (
              <div
                key={c.title}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
              >
                <div className="text-2xl mb-2">{c.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{c.title}</h3>
                {c.isCode ? (
                  <pre className="bg-gray-900 text-green-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed font-mono">
                    {c.code}
                  </pre>
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {c.body}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-xl font-bold text-gray-800">
            Examples — From Basic to Advanced
          </h2>

          {examples.map((ex, index) => (
            <div
              key={ex.title}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"
            >
              <div className="flex items-center gap-3 px-6 pt-6 pb-2">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-800 text-base">
                    {ex.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-0.5">
                    {ex.description}
                  </p>
                </div>
              </div>

              <div className="mx-6 mb-4 mt-3">
                <div className="flex items-center justify-between bg-gray-800 rounded-t-xl px-4 py-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-gray-400 text-xs font-mono">
                    {ex.language === "HTML + CSS + JS"
                      ? "HTML / CSS / JS"
                      : "JavaScript"}
                  </span>
                </div>
                <pre className="bg-gray-900 text-gray-100 rounded-b-xl p-5 text-sm overflow-x-auto leading-relaxed font-mono whitespace-pre">
                  {ex.code}
                </pre>
              </div>

              <div className="px-6 pb-5">
                <button
                  onClick={() =>
                    handleTryItYourself(ex.code, ex.language)
                  }
                  className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.752 11.168l-6.586-3.796A1 1 0 006.5 8.232v7.536a1 1 0 001.666.748l6.586-3.796a1 1 0 000-1.552z"
                    />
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