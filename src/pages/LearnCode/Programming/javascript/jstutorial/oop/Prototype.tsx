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
    title: "Understanding Prototypes",
    description:
      "Prototypes are the mechanism JavaScript uses to implement inheritance and share methods between objects.",
    language: "JavaScript",
    code: `// PROTOTYPES - JavaScript's inheritance mechanism
// Every object has a prototype - a blueprint for inheritance

// What is a prototype?
// - An object that contains shared properties/methods
// - Used for inheritance and method sharing
// - Accessed via __proto__ or Object.getPrototypeOf()

// Example 1: Prototype chain
const animal = {
  name: "Animal",
  eat() {
    console.log(this.name + " is eating");
  }
};

// Create dog with animal as prototype
const dog = Object.create(animal);
dog.name = "Rex";
dog.breed = "German Shepherd";

// Dog can access animal's methods
dog.eat(); // "Rex is eating" (via prototype chain)

// Check prototype
console.log(Object.getPrototypeOf(dog) === animal); // true

// Prototype chain: dog → animal → Object.prototype → null

// Example 2: Constructor function prototypes
function Person(name) {
  this.name = name;
}

// Add method to prototype (shared by ALL instances)
Person.prototype.greet = function() {
  console.log("Hello, I'm " + this.name);
};

const person1 = new Person("Alice");
const person2 = new Person("Bob");

// Both share the same greet method
person1.greet(); // "Hello, I'm Alice"
person2.greet(); // "Hello, I'm Bob"

// Check prototype
console.log(Person.prototype); // Contains greet method
console.log(Object.getPrototypeOf(person1) === Person.prototype); // true

// Example 3: Prototype properties
function User(name) {
  this.name = name;
  this.id = Math.random(); // Unique to each instance
}

// Add shared property to prototype
User.prototype.type = "User"; // Shared by all
User.prototype.count = 0; // Shared counter

const user1 = new User("Alice");
const user2 = new User("Bob");

console.log(user1.type); // "User" (from prototype)
console.log(user1.id); // Random (own property)
console.log(user2.type); // "User" (same prototype property)

// Modify prototype (affects all instances)
User.prototype.type = "Premium User";
console.log(user1.type); // "Premium User"
console.log(user2.type); // "Premium User"`,
  },
  {
    title: "Prototype Chain and Inheritance",
    description:
      "Understanding how the prototype chain works for inheritance.",
    language: "JavaScript",
    code: `// PROTOTYPE CHAIN - How inheritance works

// Example 1: Simple prototype chain
const animal = {
  eat() {
    console.log("Eating...");
  }
};

const mammal = Object.create(animal);
mammal.breathe = function() {
  console.log("Breathing...");
};

const dog = Object.create(mammal);
dog.bark = function() {
  console.log("Woof!");
};

// Prototype chain: dog → mammal → animal → Object.prototype → null

dog.bark(); // Own method
dog.breathe(); // From mammal
dog.eat(); // From animal (via mammal)

console.log(dog.__proto__ === mammal); // true
console.log(mammal.__proto__ === animal); // true
console.log(animal.__proto__ === Object.prototype); // true

// Example 2: Constructor function with prototype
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

Dog.prototype.bark = function() {
  console.log(this.name + " barks!");
};

const myDog = new Dog("Rex", "German Shepherd");

myDog.bark(); // Own method
myDog.speak(); // From Animal (inherited)

console.log(myDog instanceof Dog); // true
console.log(myDog instanceof Animal); // true

// Prototype chain: myDog → Dog.prototype → Animal.prototype → Object.prototype

// Example 3: Checking prototype chain
function checkPrototypeChain(obj) {
  let current = obj;
  let depth = 0;
  
  while (current) {
    console.log(\`Level \${depth}: \${current.constructor?.name || "Object"}\`);
    current = Object.getPrototypeOf(current);
    depth++;
  }
}

checkPrototypeChain(myDog);
// Level 0: Dog
// Level 1: Animal (via prototype)
// Level 2: Object (built-in)
// Level 3: null

// Example 4: Accessing prototype methods
console.log(Dog.prototype.bark); // Function
console.log(Dog.prototype.speak); // Inherited from Animal
console.log(Dog.prototype.toString); // From Object.prototype

// Check if method exists in prototype chain
console.log("bark" in myDog); // true
console.log(myDog.hasOwnProperty("bark")); // false (in prototype)
console.log(myDog.hasOwnProperty("breed")); // true (own property)

// Example 5: Iterating prototype chain
function getAllMethods(obj) {
  const methods = [];
  let current = Object.getPrototypeOf(obj);
  
  while (current) {
    const props = Object.getOwnPropertyNames(current);
    props.forEach(prop => {
      if (typeof current[prop] === "function") {
        methods.push(prop);
      }
    });
    current = Object.getPrototypeOf(current);
  }
  
  return methods;
}

console.log(getAllMethods(myDog));
// ['bark', 'speak', 'toString', 'valueOf', ...]`,
  },
  {
    title: "Prototype Methods",
    description:
      "Common methods for working with prototypes in JavaScript.",
    language: "JavaScript",
    code: `// PROTOTYPE METHODS

// Example 1: Object.create()
const personPrototype = {
  greet() {
    console.log("Hello from " + this.name);
  },
  
  getInfo() {
    return this.name + " is " + this.age + " years old";
  }
};

const person = Object.create(personPrototype);
person.name = "Alice";
person.age = 25;

person.greet(); // "Hello from Alice"

// Object.create() advantages:
// - Specify exact prototype
// - No constructor function needed
// - Clean inheritance

// Example 2: Object.getPrototypeOf()
function User(name) {
  this.name = name;
}

const user = new User("Alice");
const prototype = Object.getPrototypeOf(user);

console.log(prototype === User.prototype); // true
console.log(prototype.constructor === User); // true

// Example 3: Object.setPrototypeOf() (use sparingly!)
const obj1 = { name: "Object 1" };
const obj2 = { name: "Object 2" };

// Change prototype (not recommended for performance!)
Object.setPrototypeOf(obj2, obj1);

console.log(obj2.__proto__ === obj1); // true

// Better: Use Object.create() instead
const obj3 = Object.create(obj1);
console.log(Object.getPrototypeOf(obj3) === obj1); // true

// Example 4: isPrototypeOf()
const animal = {
  eat() {
    console.log("Eating...");
  }
};

const dog = Object.create(animal);

console.log(animal.isPrototypeOf(dog)); // true
console.log(Object.prototype.isPrototypeOf(dog)); // true
console.log(Object.prototype.isPrototypeOf(animal)); // true

// Example 5: Modifying prototypes
function Car(brand) {
  this.brand = brand;
}

const car1 = new Car("Toyota");
const car2 = new Car("Honda");

// Add method to prototype (affects all existing instances!)
Car.prototype.getInfo = function() {
  return this.brand;
};

console.log(car1.getInfo()); // "Toyota" (works even though added later!)
console.log(car2.getInfo()); // "Honda"

// Example 6: Prototype pollution (DON'T do this!)
Object.prototype.customMethod = function() {
  console.log("Custom method");
};

const obj = {};
obj.customMethod(); // Now EVERY object has this method!

// This pollutes all objects - very bad practice!

// Example 7: hasOwnProperty vs in operator
const user2 = {
  name: "Alice",
  greet() {
    console.log("Hello");
  }
};

console.log("name" in user2); // true (own property)
console.log("greet" in user2); // true (own property)
console.log("toString" in user2); // true (from prototype)

console.log(user2.hasOwnProperty("name")); // true
console.log(user2.hasOwnProperty("greet")); // true
console.log(user2.hasOwnProperty("toString")); // false (from prototype)

// Example 8: Property enumeration
function Person2(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  console.log("Hello");
};

const person2 = new Person2("Alice");

// for...in loop (includes inherited)
for (const prop in person2) {
  console.log(prop); // name, greet (from prototype)
}

// Object.keys() (only own properties)
console.log(Object.keys(person2)); // ["name"]

// Object.getOwnPropertyNames() (all own properties)
console.log(Object.getOwnPropertyNames(person2)); // ["name"]
console.log(Object.getOwnPropertyNames(Person2.prototype)); // ["constructor", "greet"]`,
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
    icon: "🔗",
    title: "Prototype",
    body: "Blueprint for inheritance. Objects delegate to prototype when property not found.",
  },
  {
    icon: "⛓️",
    title: "Prototype Chain",
    body: "Series of prototypes from object to null. Used for property lookup.",
    isCode: true,
    code: "obj.__proto__.__proto__\nObject.getPrototypeOf(obj)\nObject.create(prototype)",
  },
  {
    icon: "🔧",
    title: "Prototype Methods",
    body: "Object.create, getPrototypeOf, isPrototypeOf for working with prototypes.",
  },
  {
    icon: "💡",
    title: "Best Practice",
    body: "Share methods via prototype. Don't pollute Object.prototype.",
  },
];

export default function PrototypePage() {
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
        <h1 className="text-4xl font-bold mb-3">Prototype</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          JavaScript's inheritance mechanism and prototype chain.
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