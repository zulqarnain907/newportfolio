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
    title: "Function Parameters Basics",
    description:
      "Parameters are variables listed in the function definition. Arguments are the actual values passed when calling the function.",
    language: "JavaScript",
    code: `// Parameters vs Arguments
function greet(name, age, city) {
  // name, age, city are PARAMETERS
  console.log(\`\${name} is \${age} years old from \${city}\`);
}

// "Alice", 25, "New York" are ARGUMENTS
greet("Alice", 25, "New York");

// Function with two parameters
function add(a, b) {
  return a + b;
}

let sum = add(5, 3); // 5 and 3 are arguments
console.log(sum); // Output: 8

// Parameters act as local variables inside the function
function multiply(x, y) {
  console.log(x, y); // Can use parameters like variables
  return x * y;
}
`,
  },
  {
    title: "Passing Different Data Types",
    description:
      "JavaScript functions can accept parameters of any data type: numbers, strings, booleans, objects, arrays, etc.",
    language: "JavaScript",
    code: `// Passing different types of arguments

// 1. Numbers
function calculateArea(length, width) {
  return length * width;
}
console.log(calculateArea(10, 5)); // Output: 50

// 2. Strings
function concatenate(firstName, lastName) {
  return firstName + " " + lastName;
}
console.log(concatenate("John", "Doe")); // Output: John Doe

// 3. Booleans
function checkAccess(isLoggedIn, isAdmin) {
  if (isLoggedIn && isAdmin) {
    return "Full access";
  } else if (isLoggedIn) {
    return "Limited access";
  }
  return "No access";
}
console.log(checkAccess(true, false));

// 4. Arrays
function sumArray(numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sumArray([1, 2, 3, 4, 5])); // Output: 15

// 5. Objects
function greetUser(user) {
  return \`Hello, \${user.name}!\`;
}
console.log(greetUser({ name: "Alice", age: 25 }));
`,
  },
  {
    title: "Parameter Default Values",
    description:
      "You can set default values for parameters that are used when no argument is provided or when undefined is passed.",
    language: "JavaScript",
    code: `// Default parameter values (ES6+)
function greet(name = "Guest") {
  return "Hello, " + name;
}

console.log(greet()); // Output: Hello, Guest
console.log(greet("Alice")); // Output: Hello, Alice
console.log(greet(undefined)); // Output: Hello, Guest
console.log(greet(null)); // Output: Hello, null

// Multiple default parameters
function createUser(name, age = 18, role = "user") {
  return {
    name,
    age,
    role
  };
}

console.log(createUser("John"));
// Output: { name: "John", age: 18, role: "user" }

console.log(createUser("Jane", 25, "admin"));
// Output: { name: "Jane", age: 25, role: "admin" }

// Default with expressions
function getPrice(price, tax = price * 0.1) {
  return price + tax;
}
console.log(getPrice(100)); // Output: 110
`,
  },
  {
    title: "Arguments Object (Older Way)",
    description:
      "JavaScript provides an 'arguments' object inside functions that contains all passed arguments. Note: Arrow functions don't have this.",
    language: "JavaScript",
    code: `// The arguments object (function declaration only)
function sumAll() {
  let total = 0;
  
  // arguments is an array-like object
  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i];
  }
  
  return total;
}

console.log(sumAll(1, 2, 3)); // Output: 6
console.log(sumAll(1, 2, 3, 4, 5)); // Output: 15
console.log(sumAll(10, 20)); // Output: 30

// Converting arguments to real array
function multiplyAll() {
  const args = Array.from(arguments);
  return args.reduce((a, b) => a * b, 1);
}

console.log(multiplyAll(2, 3, 4)); // Output: 24

// Modern alternative: Rest parameters (preferred)
function sumModern(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}

console.log(sumModern(1, 2, 3, 4, 5)); // Output: 15
`,
  },
  {
    title: "Pass by Value vs Pass by Reference",
    description:
      "Understanding how JavaScript handles primitive values (pass by value) and objects (pass by reference).",
    language: "JavaScript",
    code: `// Primitive values are PASS BY VALUE
function changeValue(x) {
  x = 100;
  return x;
}

let num = 10;
console.log("Before:", num); // Output: 10
changeValue(num);
console.log("After:", num); // Output: 10 (unchanged!)

// Objects are PASS BY REFERENCE
function changeObject(obj) {
  obj.name = "Jane"; // Modifies original object
  obj = { name: "Bob" }; // Creates new reference
  return obj;
}

let person = { name: "Alice", age: 25 };
console.log("Before:", person); // { name: "Alice", age: 25 }

let newPerson = changeObject(person);
console.log("After person:", person); // { name: "Jane", age: 25 } - MODIFIED!
console.log("newPerson:", newPerson); // { name: "Bob" } - new reference

// Arrays behave like objects
function addToArray(arr) {
  arr.push(4);
  return arr;
}

let numbers = [1, 2, 3];
console.log("Before:", numbers); // [1, 2, 3]
addToArray(numbers);
console.log("After:", numbers); // [1, 2, 3, 4] - MODIFIED!
`,
  },
  {
    title: "Parameter Destructuring",
    description:
      "Destructure object properties or array elements directly in the function parameters for cleaner code.",
    language: "JavaScript",
    code: `// Object destructuring in parameters
function greetUser({ name, age, city = "Unknown" }) {
  return \`\${name} is \${age} years old from \${city}\`;
}

const user = { name: "Alice", age: 25, city: "New York" };
console.log(greetUser(user));

// With default values
function createPerson({ name, age = 18, role = "user" } = {}) {
  return { name, age, role };
}

console.log(createPerson({ name: "John" }));
// Output: { name: "John", age: 18, role: "user" }

// Array destructuring in parameters
function getFirstAndLast([first, ...rest]) {
  const last = rest.pop();
  return { first, last };
}

console.log(getFirstAndLast([1, 2, 3, 4, 5]));
// Output: { first: 1, last: 5 }

// Renaming destructured properties
function displayCoordinates({ x: horizontal, y: vertical }) {
  return \`X: \${horizontal}, Y: \${vertical}\`;
}

const point = { x: 10, y: 20 };
console.log(displayCoordinates(point));
// Output: X: 10, Y: 20
`,
  },
  {
    title: "Real-World Example: Calculator Functions",
    description:
      "Building a calculator with multiple functions that accept parameters.",
    language: "HTML + CSS + JS",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Calculator</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', sans-serif;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #667eea, #764ba2);
    }
    .calculator {
      background: white;
      border-radius: 20px;
      padding: 2rem;
      width: 350px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    h1 {
      font-size: 1.5rem;
      color: #333;
      margin-bottom: 1rem;
      text-align: center;
    }
    .display {
      background: #f5f5f5;
      padding: 1rem;
      border-radius: 10px;
      margin-bottom: 1rem;
      font-family: monospace;
      font-size: 1.5rem;
      text-align: right;
      min-height: 60px;
    }
    .buttons {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.5rem;
    }
    button {
      padding: 1rem;
      font-size: 1.1rem;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.2s;
      font-weight: bold;
    }
    button:hover {
      transform: scale(1.05);
    }
    .number {
      background: #e0e0e0;
      color: #333;
    }
    .operator {
      background: #667eea;
      color: white;
    }
    .equals {
      background: #4CAF50;
      color: white;
      grid-column: span 2;
    }
    .clear {
      background: #f44336;
      color: white;
    }
  </style>
</head>
<body>
  <div class="calculator">
    <h1>🧮 Calculator</h1>
    <div id="display" class="display">0</div>
    <div class="buttons">
      <button class="clear" onclick="clearAll()">C</button>
      <button class="operator" onclick="appendToDisplay('/')">/</button>
      <button class="operator" onclick="appendToDisplay('*')">×</button>
      <button class="operator" onclick="backspace()">←</button>
      
      <button class="number" onclick="appendToDisplay('7')">7</button>
      <button class="number" onclick="appendToDisplay('8')">8</button>
      <button class="number" onclick="appendToDisplay('9')">9</button>
      <button class="operator" onclick="appendToDisplay('-')">-</button>
      
      <button class="number" onclick="appendToDisplay('4')">4</button>
      <button class="number" onclick="appendToDisplay('5')">5</button>
      <button class="number" onclick="appendToDisplay('6')">6</button>
      <button class="operator" onclick="appendToDisplay('+')">+</button>
      
      <button class="number" onclick="appendToDisplay('1')">1</button>
      <button class="number" onclick="appendToDisplay('2')">2</button>
      <button class="number" onclick="appendToDisplay('3')">3</button>
      <button class="equals" onclick="calculate()">=</button>
      
      <button class="number" onclick="appendToDisplay('0')">0</button>
      <button class="number" onclick="appendToDisplay('.')">.</button>
    </div>
  </div>

  <script>
    let displayValue = "0";

    function updateDisplay() {
      document.getElementById('display').textContent = displayValue;
    }

    function appendToDisplay(value) {
      if (displayValue === "0" && value !== ".") {
        displayValue = value;
      } else {
        displayValue += value;
      }
      updateDisplay();
    }

    function clearAll() {
      displayValue = "0";
      updateDisplay();
    }

    function backspace() {
      if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
      } else {
        displayValue = "0";
      }
      updateDisplay();
    }

    function calculate() {
      try {
        // Using eval for simplicity (in production, use a parser)
        let result = eval(displayValue);
        displayValue = result.toString();
        updateDisplay();
      } catch (error) {
        displayValue = "Error";
        updateDisplay();
        setTimeout(clearAll, 1500);
      }
    }
  </script>
</body>
</html>`,
  },
];

const concepts = [
  {
    icon: "📥",
    title: "Parameters",
    body: "Parameters are variables defined in the function declaration. They act as placeholders for the values that will be passed to the function.",
  },
  {
    icon: "📤",
    title: "Arguments",
    body: "Arguments are the actual values passed to the function when it's called. They get assigned to the corresponding parameters.",
  },
  {
    icon: "🔧",
    title: "Default Parameters",
    body: "Set default values for parameters in case no argument is provided. Syntax: function name(param = defaultValue).",
    isCode: true,
    code: "function greet(name = 'Guest') {\n  return 'Hello, ' + name;\n}",
  },
  {
    icon: "🎯",
    title: "Rest Parameters",
    body: "Use ...rest to collect all remaining arguments into an array. Modern replacement for the arguments object.",
  },
];

export default function ParametersArgumentsPage() {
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
        <h1 className="text-4xl font-bold mb-3">Parameters & Arguments</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Pass data to functions using parameters and arguments.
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