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
    title: "Array Destructuring",
    description:
      "Extract values from arrays and assign them to variables in a single statement.",
    language: "JavaScript",
    code: `// Array Destructuring Basics

const colors = ["red", "green", "blue"];

// Old way
const first = colors[0];
const second = colors[1];
const third = colors[2];

// New way - Array destructuring
const [a, b, c] = colors;
console.log(a); // Output: red
console.log(b); // Output: green
console.log(c); // Output: blue

// Skip elements
const [x, , z] = colors;
console.log(x); // Output: red
console.log(z); // Output: blue

// Rest operator with destructuring
const [firstColor, ...otherColors] = colors;
console.log(firstColor); // Output: red
console.log(otherColors); // Output: ["green", "blue"]

// Default values
const [p = "default", q = "default", r = "default"] = ["red"];
console.log(p); // Output: red
console.log(q); // Output: default
console.log(r); // Output: default

// Swap variables
let num1 = 10;
let num2 = 20;

[num1, num2] = [num2, num1];
console.log(num1); // Output: 20
console.log(num2); // Output: 10
`,
  },
  {
    title: "Object Destructuring",
    description:
      "Extract properties from objects into variables with a concise syntax.",
    language: "JavaScript",
    code: `// Object Destructuring Basics

const user = {
  name: "Alice",
  age: 25,
  email: "alice@example.com",
  city: "New York"
};

// Old way
const name = user.name;
const age = user.age;
const email = user.email;

// New way - Object destructuring
const { name, age, email } = user;
console.log(name); // Output: Alice
console.log(age); // Output: 25
console.log(email); // Output: alice@example.com

// Different variable names
const { name: userName, age: userAge } = user;
console.log(userName); // Output: Alice
console.log(userAge); // Output: 25

// Default values
const { name: n, country = "USA" } = user;
console.log(n); // Output: Alice
console.log(country); // Output: USA

// Nested destructuring
const person = {
  name: "Bob",
  address: {
    city: "NYC",
    country: "USA"
  }
};

const { 
  name: personName, 
  address: { city, country } 
} = person;
console.log(personName); // Output: Bob
console.log(city); // Output: NYC
console.log(country); // Output: USA

// Rest operator
const { name: personName2, ...rest } = person;
console.log(personName2); // Output: Bob
console.log(rest); // Output: { address: { city: "NYC", country: "USA" } }
`,
  },
  {
    title: "Destructuring in Function Parameters",
    description:
      "Use destructuring to extract object/array properties directly in function parameters.",
    language: "JavaScript",
    code: `// Destructuring in function parameters

// Object destructuring in parameters
function greet({ name, age, city = "Unknown" }) {
  console.log(\`\${name}, \${age}, from \${city}\`);
}

greet({ name: "Alice", age: 25, city: "NYC" });
// Output: Alice, 25, from NYC

greet({ name: "Bob", age: 30 });
// Output: Bob, 30, from Unknown

// Array destructuring in parameters
function processCoordinates([x, y, z = 0]) {
  console.log(\`X: \${x}, Y: \${y}, Z: \${z}\`);
}

processCoordinates([10, 20]);
// Output: X: 10, Y: 20, Z: 0

processCoordinates([5, 15, 25]);
// Output: X: 5, Y: 15, Z: 25

// Complex example
function createUser({
  name,
  email,
  address: { city, country }
}) {
  return {
    name,
    email,
    location: \`\${city}, \${country}\`
  };
}

const user = createUser({
  name: "Alice",
  email: "alice@example.com",
  address: {
    city: "NYC",
    country: "USA"
  }
});

console.log(user);
// Output: { name: "Alice", email: "alice@example.com", location: "NYC, USA" }

// Practical: React props destructuring
function UserCard({ name, age, avatar, showAge = true }) {
  return (
    <div>
      <img src={avatar} />
      <h2>{name}</h2>
      {showAge && <p>Age: {age}</p>}
    </div>
  );
}
`,
  },
  {
    title: "Practical Destructuring Patterns",
    description:
      "Common patterns and use cases for destructuring in real code.",
    language: "JavaScript",
    code: `// Pattern 1: API Response handling
const response = {
  data: {
    users: [
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" }
    ],
    total: 2,
    page: 1
  },
  status: 200,
  message: "Success"
};

const { 
  data: { users, total }, 
  status 
} = response;

console.log(users); // [{ id: 1, name: "Alice" }, ...]
console.log(total); // 2
console.log(status); // 200

// Pattern 2: Function return values
function getCoordinates() {
  return [10, 20, 30];
}

const [x, y, z] = getCoordinates();
console.log(x, y, z); // 10 20 30

// Pattern 3: Swapping and renaming
const config = {
  width: 100,
  height: 200,
  backgroundColor: "blue"
};

let { width, height } = config;
[width, height] = [height, width]; // Swap
console.log(width, height); // 200 100

// Pattern 4: Nested data access
const company = {
  name: "TechCorp",
  employees: [
    {
      name: "Alice",
      department: {
        name: "Engineering",
        location: {
          city: "NYC",
          building: "A"
        }
      }
    }
  ]
};

const {
  employees: [{
    department: {
      name: deptName,
      location: { city }
    }
  }]
} = company;

console.log(deptName); // Engineering
console.log(city); // NYC

// Pattern 5: Function arguments with defaults
function createProduct(
  { name, price = 0, discount = 0, category = "uncategorized" }
) {
  const finalPrice = price * (1 - discount);
  return { name, price: finalPrice, category };
}

const product = createProduct({ name: "Laptop", price: 999, discount: 0.1 });
console.log(product);
`,
  },
  {
    title: "Destructuring Best Practices",
    description:
      "Learn when and how to use destructuring effectively.",
    language: "JavaScript",
    code: `// ✅ DO: Use for function parameters
function greet({ name, age }) {
  console.log(\`Hello \${name}, you are \${age}\`);
}
greet({ name: "Alice", age: 25 });

// ✅ DO: Use for array elements
const [first, second, ...rest] = [1, 2, 3, 4, 5];

// ✅ DO: Use for object properties
const { name, email } = user;

// ✅ DO: Use default values
const { name: n = "Anonymous" } = {};

// ✅ DO: Use for swapping
[a, b] = [b, a];

// ❌ DON'T: Over-destructure nested objects
// Bad: Too deeply nested, hard to read
const { 
  a: { 
    b: { 
      c: { d } 
    } 
  } 
} = obj;

// Better: Break into steps
const { a } = obj;
const { b } = a;
const { c } = b;
const { d } = c;

// ❌ DON'T: Destructure without need
// Bad: Only using one property but destructuring all
const { name, age, email, city, country } = complexObj;

// Better: Only destructure what you need
const { name } = complexObj;

// Practical example: API call
async function fetchUser() {
  const response = await fetch("/api/user");
  const { data: { user, profile } } = await response.json();
  
  // Nested destructuring for clean access
  const { 
    name, 
    email,
    profile: { avatar, bio }
  } = user;
  
  return { name, email, avatar, bio };
}

// Performance: Destructuring creates variables
// It's fast and optimized in modern JS engines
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
    icon: "📦",
    title: "Array Destructuring",
    body: "Extract array elements by position: const [a, b, c] = array. Skip with commas.",
  },
  {
    icon: "🎯",
    title: "Object Destructuring",
    body: "Extract object properties by name: const { name, age } = obj. Rename with : operator.",
    isCode: true,
    code: "const { name, age } = obj;\nconst { name: n } = obj;",
  },
  {
    icon: "⚡",
    title: "Use Cases",
    body: "Function parameters, return values, swapping variables, nested data access.",
  },
  {
    icon: "✅",
    title: "Best Practices",
    body: "Use defaults, avoid over-destructuring, only extract what you need."
  },
];

export default function DestructuringPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-cyan-600 to-blue-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Objects & Arrays
        </span>
        <h1 className="text-4xl font-bold mb-3">Destructuring</h1>
        <p className="text-cyan-200 text-base max-w-xl mx-auto leading-relaxed">
          Extract values from arrays and objects with elegant syntax.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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