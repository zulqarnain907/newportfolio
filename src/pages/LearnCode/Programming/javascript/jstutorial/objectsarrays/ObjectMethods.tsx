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
    title: "Adding Methods to Objects",
    description:
      "Methods are functions stored as object properties that can operate on the object's data.",
    language: "JavaScript",
    code: `const person = {
  name: "Alice",
  age: 25,
  
  // Method using function keyword
  greet: function() {
    console.log("Hello, I'm " + this.name);
  },
  
  // Method using shorthand syntax (ES6)
  introduce() {
    console.log("I'm " + this.name + ", " + this.age + " years old");
  },
  
  // Arrow function method (be careful with 'this')
  sayHi: () => {
    console.log("Hi!"); // this is not person
  }
};

person.greet(); // Output: Hello, I'm Alice
person.introduce(); // Output: I'm Alice, 25 years old
person.sayHi(); // Output: Hi!

// Methods can return values
const calculator = {
  num1: 10,
  num2: 5,
  
  add() {
    return this.num1 + this.num2;
  },
  
  subtract() {
    return this.num1 - this.num2;
  },
  
  multiply() {
    return this.num1 * this.num2;
  },
  
  divide() {
    return this.num1 / this.num2;
  }
};

console.log(calculator.add()); // Output: 15
console.log(calculator.subtract()); // Output: 5
console.log(calculator.multiply()); // Output: 50
`,
  },
  {
    title: "Method Chaining",
    description:
      "Return 'this' from methods to enable chaining multiple method calls.",
    language: "JavaScript",
    code: `// Method chaining - call multiple methods in sequence
const chainExample = {
  value: 0,
  
  add(num) {
    this.value += num;
    return this; // Return object for chaining
  },
  
  subtract(num) {
    this.value -= num;
    return this; // Return object for chaining
  },
  
  multiply(num) {
    this.value *= num;
    return this; // Return object for chaining
  },
  
  getValue() {
    return this.value;
  }
};

// Chain multiple methods
const result = chainExample
  .add(10)
  .subtract(3)
  .multiply(2)
  .getValue();

console.log(result); // Output: 14

// Utility builder pattern
const httpRequest = {
  url: "",
  method: "GET",
  headers: {},
  body: null,
  
  setUrl(url) {
    this.url = url;
    return this;
  },
  
  setMethod(method) {
    this.method = method;
    return this;
  },
  
  setHeaders(headers) {
    this.headers = { ...this.headers, ...headers };
    return this;
  },
  
  setBody(body) {
    this.body = JSON.stringify(body);
    return this;
  },
  
  build() {
    return {
      url: this.url,
      method: this.method,
      headers: this.headers,
      body: this.body
    };
  }
};

// Build request with chaining
const request = httpRequest
  .setUrl("https://api.example.com/users")
  .setMethod("POST")
  .setHeaders({ "Content-Type": "application/json" })
  .setBody({ name: "Alice" })
  .build();

console.log(request);
`,
  },
  {
    title: "Object.create() and Prototype Methods",
    description:
      "Methods can be shared across objects using prototypes.",
    language: "JavaScript",
    code: `// Using Object.create() to share methods
const personMethods = {
  greet() {
    console.log("Hello, I'm " + this.name);
  },
  
  introduce() {
    console.log("I'm " + this.name + ", age " + this.age);
  },
  
  celebrateBirthday() {
    this.age++;
    console.log("Happy birthday! Now " + this.age);
  }
};

// Create objects that share the same methods
const alice = Object.create(personMethods);
alice.name = "Alice";
alice.age = 25;

const bob = Object.create(personMethods);
bob.name = "Bob";
bob.age = 30;

alice.greet(); // Output: Hello, I'm Alice
bob.greet(); // Output: Hello, I'm Bob
alice.celebrateBirthday(); // age becomes 26
console.log(alice.age); // Output: 26

// Memory efficient: methods stored once, not per object

// Constructor function with prototype
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Add methods to prototype (shared by all instances)
Person.prototype.greet = function() {
  console.log("Hello from " + this.name);
};

Person.prototype.introduce = function() {
  console.log(this.name + ", " + this.age);
};

const charlie = new Person("Charlie", 35);
const david = new Person("David", 40);

charlie.greet(); // Output: Hello from Charlie
david.greet(); // Output: Hello from David
`,
  },
  {
    title: "Common Built-in Object Methods",
    description:
      "JavaScript provides many built-in methods for working with objects.",
    language: "JavaScript",
    code: `const user = {
  name: "Alice",
  age: 25,
  email: "alice@example.com",
  city: "New York"
};

// Object.keys() - get array of keys
console.log(Object.keys(user)); // ["name", "age", "email", "city"]

// Object.values() - get array of values
console.log(Object.values(user)); // ["Alice", 25, "alice@example.com", "NYC"]

// Object.entries() - get array of [key, value] pairs
console.log(Object.entries(user));
// [["name", "Alice"], ["age", 25], ...]

// Use with Map
const userMap = new Map(Object.entries(user));
console.log(userMap.get("name")); // Alice

// Object.assign() - copy properties
const defaults = { theme: "light", notifications: true };
const prefs = { theme: "dark" };
const settings = Object.assign({}, defaults, prefs);
console.log(settings); // { theme: "dark", notifications: true }

// Object.freeze() - prevent modifications
const frozen = Object.freeze({ name: "Bob" });
frozen.name = "Alice"; // Silently fails
console.log(frozen.name); // Bob

// Object.seal() - prevent adding/removing, allow modification
const sealed = Object.seal({ name: "Charlie" });
sealed.name = "David"; // Works
sealed.age = 30; // Fails
delete sealed.name; // Fails
console.log(sealed.name); // David

// Object.is() - strict equality check
const obj1 = { name: "test" };
const obj2 = { name: "test" };
console.log(Object.is(obj1, obj2)); // false (different objects)
console.log(obj1 === obj2); // false
`,
  },
  {
    title: "Practical Example: Shopping Cart",
    description:
      "Build a shopping cart using objects and methods.",
    language: "JavaScript",
    code: `const shoppingCart = {
  items: [],
  
  addItem(product, quantity = 1) {
    const existingItem = this.items.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        ...product,
        quantity
      });
    }
    
    return this;
  },
  
  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    return this;
  },
  
  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      item.quantity = quantity;
    }
    return this;
  },
  
  getTotal() {
    return this.items.reduce((total, item) => 
      total + (item.price * item.quantity), 0
    );
  },
  
  getCount() {
    return this.items.reduce((count, item) => 
      count + item.quantity, 0
    );
  },
  
  clear() {
    this.items = [];
    return this;
  },
  
  display() {
    console.log("Shopping Cart:");
    console.log("Items:", this.items);
    console.log("Total: $" + this.getTotal().toFixed(2));
    console.log("Count:", this.getCount());
  }
};

// Use the cart
shoppingCart
  .addItem({ id: 1, name: "Laptop", price: 999 }, 1)
  .addItem({ id: 2, name: "Mouse", price: 25 }, 2)
  .addItem({ id: 3, name: "Keyboard", price: 50 }, 1)
  .display();

shoppingCart.removeItem(2).display();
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
    icon: "⚙️",
    title: "Methods",
    body: "Functions stored as object properties. Use 'this' to access object data.",
  },
  {
    icon: "🔗",
    title: "Method Chaining",
    body: "Return 'this' from methods to chain multiple calls. Makes code fluent and readable.",
  },
  {
    icon: "📦",
    title: "Prototype Methods",
    body: "Methods defined on prototype are shared across all instances. Memory efficient.",
  },
  {
    icon: "🛠️",
    title: "Built-in Methods",
    body: "Object.keys(), values(), entries(), assign(), freeze(), seal() for common operations.",
  },
];

export default function ObjectMethodsPage() {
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
        <h1 className="text-4xl font-bold mb-3">Object Methods</h1>
        <p className="text-cyan-200 text-base max-w-xl mx-auto leading-relaxed">
          Add behavior to objects using methods and function properties.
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