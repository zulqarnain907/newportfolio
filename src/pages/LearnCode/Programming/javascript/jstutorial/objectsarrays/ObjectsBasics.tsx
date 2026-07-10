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
    title: "What are Objects?",
    description:
      "Objects are collections of key-value pairs. They are the foundation of JavaScript's object-oriented nature.",
    language: "JavaScript",
    code: `// Object: Collection of key-value pairs
const person = {
  name: "Alice",
  age: 25,
  city: "New York"
};

console.log(person.name); // Output: Alice
console.log(person.age); // Output: 25
console.log(person.city); // Output: New York

// Objects can contain any data type
const user = {
  username: "alice123",
  isActive: true,
  score: 95.5,
  hobbies: ["reading", "coding", "gaming"],
  address: {
    street: "123 Main St",
    city: "NYC"
  }
};

console.log(user.hobbies[0]); // Output: reading
console.log(user.address.city); // Output: NYC

// Empty object
const empty = {};
console.log(empty); // Output: {}
`,
  },
  {
    title: "Creating Objects",
    description:
      "Multiple ways to create objects in JavaScript.",
    language: "JavaScript",
    code: `// Method 1: Object Literal (most common)
const person1 = {
  name: "Alice",
  age: 25,
  greet: function() {
    console.log("Hello!");
  }
};

// Method 2: new Object() (rarely used)
const person2 = new Object();
person2.name = "Bob";
person2.age = 30;

// Method 3: Object.create() (for inheritance)
const person3 = Object.create({
  name: "Charlie",
  age: 35
});
person3.name = "Charlie";

// Method 4: Constructor function
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const person4 = new Person("David", 40);

// Method 5: Object.assign() (merge objects)
const defaults = { theme: "light" };
const userPrefs = { theme: "dark", fontSize: 14 };
const config = Object.assign({}, defaults, userPrefs);

console.log(config); // { theme: "dark", fontSize: 14 }
`,
  },
  {
    title: "Accessing and Modifying Objects",
    description:
      "Different ways to read, add, update, and delete object properties.",
    language: "JavaScript",
    code: `const user = {
  name: "Alice",
  age: 25,
  email: "alice@example.com"
};

// Accessing properties
console.log(user.name); // Dot notation
console.log(user["email"]); // Bracket notation
console.log(user.address); // undefined (doesn't exist)

// Adding properties
user.city = "New York";
user["country"] = "USA";
console.log(user);

// Updating properties
user.age = 26;
user["email"] = "alice.new@example.com";
console.log(user.age); // Output: 26

// Deleting properties
delete user.country;
console.log("country" in user); // false

// Checking if property exists
console.log("name" in user); // true
console.log("phone" in user); // false

// Nested access
const product = {
  id: 1,
  name: "Laptop",
  details: {
    price: 999,
    inStock: true
  }
};

console.log(product.details.price); // 999
// Safe navigation with optional chaining
console.log(product.details?.price); // 999
console.log(product.shipping?.cost); // undefined (no shipping)
`,
  },
  {
    title: "Object Methods",
    description:
      "Objects can contain functions called methods that operate on the object's data.",
    language: "JavaScript",
    code: `// Object with methods
const calculator = {
  currentValue: 0,
  
  add: function(num) {
    this.currentValue += num;
    return this;
  },
  
  subtract: function(num) {
    this.currentValue -= num;
    return this;
  },
  
  multiply: function(num) {
    this.currentValue *= num;
    return this;
  },
  
  getValue: function() {
    return this.currentValue;
  },
  
  reset: function() {
    this.currentValue = 0;
    return this;
  }
};

// Method chaining
console.log(calculator.add(10).subtract(3).multiply(2).getValue());
// Output: 14

calculator.reset();
console.log(calculator.getValue()); // Output: 0

// Shorthand method syntax (ES6+)
const user = {
  name: "Alice",
  
  greet() {
    console.log("Hello, " + this.name);
  },
  
  farewell() {
    console.log("Goodbye, " + this.name);
  }
};

user.greet(); // Output: Hello, Alice
`,
  },
  {
    title: "This Keyword in Objects",
    description:
      "The 'this' keyword refers to the object that the method is called on.",
    language: "JavaScript",
    code: `// 'this' refers to the object calling the method
const person = {
  name: "Alice",
  age: 25,
  
  greet() {
    console.log("Hello, I'm " + this.name);
  },
  
  celebrateBirthday() {
    this.age++;
    console.log("I'm now " + this.age);
  }
};

person.greet(); // Output: Hello, I'm Alice
person.celebrateBirthday(); // Output: I'm now 26

// 'this' can be tricky
const person2 = {
  name: "Bob",
  
  greet: function() {
    console.log("Hello from " + this.name);
  },
  
  delayedGreet: function() {
    setTimeout(function() {
      console.log("Hello from " + this.name); // this is window!
    }, 1000);
  }
};

person2.greet(); // Output: Hello from Bob
// person2.delayedGreet(); // Output: Hello from undefined

// Fix 1: Arrow function
delayedGreetArrow: function() {
  setTimeout(() => {
    console.log("Hello from " + this.name); // this is person2
  }, 1000);
}

// Fix 2: Bind
delayedGreetBind: function() {
  setTimeout(function() {
    console.log("Hello from " + this.name);
  }.bind(this), 1000);
}
`,
  },
  {
    title: "Object Property Descriptors",
    description:
      "Objects have property descriptors that control how properties behave.",
    language: "JavaScript",
    code: `// Property descriptors
const user = {
  username: "alice",
  password: "secret123"
};

// Get property descriptor
const desc = Object.getOwnPropertyDescriptor(user, "username");
console.log(desc);
// Output: { value: 'alice', writable: true, enumerable: true, configurable: true }

// Define property with specific descriptor
Object.defineProperty(user, "username", {
  value: "alice",
  writable: false, // Can't be changed
  enumerable: true, // Shows in for...in
  configurable: false // Can't be deleted
});

user.username = "bob"; // Silently fails (not writable)
console.log(user.username); // Output: alice

// Get all property descriptors
const allDesc = Object.getOwnPropertyDescriptors(user);
console.log(allDesc);

// Make property non-enumerable
Object.defineProperty(user, "password", {
  enumerable: false // Won't show in for...in
});

for (let key in user) {
  console.log(key); // Only username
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
    icon: "📦",
    title: "Objects",
    body: "Collections of key-value pairs. Properties can be any data type including functions (methods).",
    isCode: true,
    code: "const obj = {\n  key: value,\n  method: function() {}\n};",
  },
  {
    icon: "🔑",
    title: "Properties",
    body: "Keys are strings (or symbols). Values can be any type. Access with dot notation or bracket notation.",
  },
  {
    icon: "⚙️",
    title: "Methods",
    body: "Functions stored as object properties. Use 'this' to access other properties of the object.",
  },
  {
    icon: "🔍",
    title: "Property Descriptors",
    body: "Control writable, enumerable, and configurable attributes. Use Object.defineProperty().",
  },
];

export default function ObjectsBasicsPage() {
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
        <h1 className="text-4xl font-bold mb-3">Objects Basics</h1>
        <p className="text-cyan-200 text-base max-w-xl mx-auto leading-relaxed">
          Learn about JavaScript objects, properties, and methods.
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
                  <pre className="bg-gray-900 text-green-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed font-mono">
                    {c.code}
                  </pre>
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </span>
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
                <pre className="bg-gray-900 text-gray-100 rounded-b-xl p-5 text-sm overflow-x-auto leading-relaxed font-mono whitespace-pre">
                  {ex.code}
                </pre>
              </div>
              <div className="px-6 pb-5">
                <button
                  onClick={() => handleTryItYourself(ex.code, ex.language)}
                  className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
                >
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