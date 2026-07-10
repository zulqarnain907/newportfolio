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
    title: "Objects in JavaScript",
    description:
      "Objects are collections of related data and functions (properties and methods).",
    language: "JavaScript",
    code: `// OBJECTS - The foundation of OOP in JavaScript
// Objects package data and behavior together

// Creating an object (literal syntax)
const user = {
  // Properties (data)
  name: "Alice",
  age: 25,
  email: "alice@example.com",
  isActive: true,
  
  // Methods (functions)
  greet() {
    console.log("Hello, I'm " + this.name);
  },
  
  getBirthYear() {
    const currentYear = new Date().getFullYear();
    return currentYear - this.age;
  },
  
  updateEmail(newEmail) {
    this.email = newEmail;
    console.log("Email updated to:", this.email);
  }
};

// Using the object
console.log(user.name); // "Alice"
user.greet(); // "Hello, I'm Alice"
console.log(user.getBirthYear()); // Current year - 25
user.updateEmail("newemail@example.com");

// Another example: Car object
const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2023,
  color: "blue",
  
  start() {
    console.log("Engine started!");
  },
  
  drive(speed) {
    console.log(\`Driving at \${speed} mph\`);
  },
  
  stop() {
    console.log("Car stopped");
  }
};

car.start();
car.drive(60);
car.stop();

// Object with nested objects
const company = {
  name: "Tech Corp",
  address: {
    street: "123 Main St",
    city: "New York",
    country: "USA"
  },
  employees: [
    { name: "Alice", role: "Developer" },
    { name: "Bob", role: "Designer" }
  ]
};

console.log(company.address.city); // "New York"
console.log(company.employees[0].name); // "Alice"

// Dynamic properties
user.city = "London";
user["phone"] = "123-456-7890";
`,
  },
  {
    title: "Object Methods and this Keyword",
    description:
      "Understanding methods and the 'this' keyword in objects.",
    language: "JavaScript",
    code: `// OBJECT METHODS and 'this' keyword

// 'this' refers to the current object
const user = {
  name: "Alice",
  score: 100,
  
  // Method using 'this'
  showScore() {
    console.log(this.name + "'s score:", this.score);
  },
  
  // Method that modifies properties
  incrementScore(points) {
    this.score += points;
    console.log("New score:", this.score);
  },
  
  // Multiple methods can use 'this'
  getInfo() {
    return {
      name: this.name,
      score: this.score,
      level: this.getLevel()
    };
  },
  
  getLevel() {
    if (this.score < 500) return "Beginner";
    if (this.score < 1000) return "Intermediate";
    return "Expert";
  }
};

user.showScore(); // "Alice's score: 100"
user.incrementScore(50); // "New score: 150"
console.log(user.getInfo()); // { name: "Alice", score: 150, level: "Beginner" }

// Arrow functions and 'this' - BE CAREFUL!
const badObject = {
  name: "Bob",
  
  // Arrow function won't work as expected
  greet: () => {
    console.log(this.name); // undefined! Arrow functions don't bind 'this'
  }
};

// Use regular functions in objects
const goodObject = {
  name: "Bob",
  
  greet() {
    console.log(this.name); // "Bob" ✓
  }
};

// Example: Shopping cart
const cart = {
  items: [],
  
  addItem(product) {
    this.items.push(product);
    this.updateTotal();
  },
  
  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.updateTotal();
  },
  
  updateTotal() {
    const total = this.items.reduce((sum, item) => sum + item.price, 0);
    console.log("Total: $" + total);
  },
  
  checkout() {
    if (this.items.length === 0) {
      console.log("Cart is empty!");
      return;
    }
    
    console.log("Processing checkout for", this.items.length, "items");
    this.items = [];
    this.updateTotal();
  }
};

cart.addItem({ id: 1, name: "Laptop", price: 999 });
cart.addItem({ id: 2, name: "Mouse", price: 25 });
cart.checkout();`,
  },
  {
    title: "Prototypes and Inheritance",
    description:
      "JavaScript uses prototypes for inheritance, not classes (though classes exist).",
    language: "JavaScript",
    code: `// PROTOTYPES - JavaScript's inheritance mechanism

// Every object has a prototype
// Prototype is an object that contains shared properties/methods

// Example 1: Prototype chain
const animal = {
  name: "Animal",
  
  speak() {
    console.log("Some sound");
  },
  
  eat() {
    console.log("Eating...");
  }
};

const dog = Object.create(animal);
dog.name = "Rex";
dog.breed = "German Shepherd";

dog.speak(); // "Some sound" (inherited from prototype)
dog.eat(); // "Eating..." (inherited)
console.log(dog.name); // "Rex" (own property)
console.log(dog.breed); // "German Shepherd" (own property)

// Prototype chain: dog → animal → Object.prototype → null

// Example 2: Adding to prototype
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Add method to prototype (shared by all instances)
Person.prototype.greet = function() {
  console.log("Hi, I'm " + this.name);
};

Person.prototype.getAge = function() {
  return this.age;
};

// Create instances
const person1 = new Person("Alice", 25);
const person2 = new Person("Bob", 30);

person1.greet(); // "Hi, I'm Alice"
person2.greet(); // "Hi, I'm Bob"

// Both share the same greet method (memory efficient!)

// Example 3: Checking prototype
console.log(Person.prototype); // Contains all methods
console.log(Object.getPrototypeOf(person1)); // Person.prototype
console.log(person1.__proto__); // Same as above (but don't use in production!)

// Check if property is own or inherited
console.log(person1.hasOwnProperty("name")); // true
console.log(person1.hasOwnProperty("greet")); // false (from prototype)

// Example 4: Inheritance with prototypes
function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  console.log(this.name + " makes a sound");
};

function Dog(name, breed) {
  Animal.call(this, name); // Call parent constructor
  this.breed = breed;
}

// Inherit from Animal
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog; // Fix constructor reference

// Add Dog-specific methods
Dog.prototype.bark = function() {
  console.log(this.name + " barks!");
};

const myDog = new Dog("Rex", "German Shepherd");
myDog.speak(); // "Rex makes a sound" (inherited)
myDog.bark(); // "Rex barks!" (own method)
console.log(myDog.breed); // "German Shepherd"`,
  },
  {
    title: "Object.create() and Factory Functions",
    description:
      "Alternative ways to create objects in JavaScript.",
    language: "JavaScript",
    code: `// Object.create() - Create object with specific prototype

// Example 1: Simple Object.create()
const personPrototype = {
  greet() {
    console.log("Hello from " + this.name);
  },
  
  getInfo() {
    return this.name + " is " + this.age + " years old";
  }
};

const person1 = Object.create(personPrototype);
person1.name = "Alice";
person1.age = 25;

person1.greet(); // "Hello from Alice"
console.log(person1.getInfo()); // "Alice is 25 years old"

// Example 2: Object.create() with properties
const carPrototype = {
  start() {
    console.log(this.brand + " engine started");
  },
  
  drive(speed) {
    console.log(\`Driving at \${speed} mph\`);
  }
};

const myCar = Object.create(carPrototype, {
  brand: { value: "Toyota", writable: true },
  model: { value: "Camry", writable: true },
  year: { value: 2023, writable: true }
});

myCar.start(); // "Toyota engine started"

// Example 3: Factory Functions
// Functions that create and return objects
function createUser(name, email, age) {
  return {
    name: name,
    email: email,
    age: age,
    
    greet() {
      console.log("Hello, I'm " + this.name);
    },
    
    getEmail() {
      return this.email;
    },
    
    setEmail(newEmail) {
      this.email = newEmail;
    }
  };
}

const user1 = createUser("Alice", "alice@example.com", 25);
const user2 = createUser("Bob", "bob@example.com", 30);

user1.greet(); // "Hello, I'm Alice"
user2.greet(); // "Hello, I'm Bob"

// Each instance has its own methods (unlike prototype)

// Example 4: Factory with private variables
function createCounter() {
  let count = 0; // Private variable
  
  return {
    increment() {
      count++;
      console.log("Count:", count);
    },
    
    decrement() {
      count--;
      console.log("Count:", count);
    },
    
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();
counter.increment(); // "Count: 1"
counter.increment(); // "Count: 2"
counter.decrement(); // "Count: 1"
console.log(counter.getCount()); // 1
console.log(counter.count); // undefined (private!)

// Example 5: Module pattern
const userManager = (() => {
  const users = []; // Private array
  
  return {
    addUser(user) {
      users.push(user);
      console.log("User added:", user.name);
    },
    
    getUser(id) {
      return users.find(user => user.id === id);
    },
    
    getAllUsers() {
      return [...users]; // Return copy
    },
    
    removeUser(id) {
      const index = users.findIndex(user => user.id === id);
      if (index !== -1) {
        users.splice(index, 1);
        console.log("User removed");
      }
    }
  };
})();

userManager.addUser({ id: 1, name: "Alice" });
userManager.addUser({ id: 2, name: "Bob" });
console.log(userManager.getAllUsers());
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
    body: "Collections of properties and methods. Unit of data and behavior.",
  },
  {
    icon: "🔗",
    title: "Prototypes",
    body: "Objects inherit from other objects. Prototype chain enables inheritance.",
    isCode: true,
    code: "const obj = Object.create(prototype);\nobj.__proto__ === prototype;",
  },
  {
    icon: "🏭",
    title: "Factories",
    body: "Functions that create objects. Can have private variables with closures.",
  },
  {
    icon: "🎯",
    title: "Core Concept",
    body: "Everything in JS is an object (mostly). Objects are mutable and dynamic.",
  },
];

export default function ObjectsVsClassesPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          OOP in JavaScript
        </span>
        <h1 className="text-4xl font-bold mb-3">Objects vs Classes</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Understanding objects, prototypes, and creating objects in JavaScript.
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