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
    title: "ES6 Classes Introduction",
    description:
      "Classes are syntactic sugar over constructor functions, making OOP code cleaner and easier to read.",
    language: "JavaScript",
    code: `// CLASSES - Modern way to work with OOP in JavaScript
// Introduced in ES6 (2015)
// Syntactic sugar over constructor functions

// Basic class syntax
class User {
  // Constructor (called when creating new instance)
  constructor(name, email, age) {
    this.name = name;
    this.email = email;
    this.age = age;
    this.isActive = true;
  }
  
  // Methods
  greet() {
    console.log("Hello, I'm " + this.name);
  }
  
  getBirthYear() {
    return new Date().getFullYear() - this.age;
  }
  
  deactivate() {
    this.isActive = false;
  }
}

// Create instances
const user1 = new User("Alice", "alice@example.com", 25);
const user2 = new User("Bob", "bob@example.com", 30);

user1.greet(); // "Hello, I'm Alice"
console.log(user1.getBirthYear()); // Current year - 25

// Class vs Constructor Function (same thing!)
// Class is just cleaner syntax

// Constructor function (old way)
function UserOld(name, email) {
  this.name = name;
  this.email = email;
}

UserOld.prototype.greet = function() {
  console.log("Hello from " + this.name);
};

// Class (new way - same result!)
class UserNew(name, email) {
  this.name = name;
  this.email = email;
  
  greet() {
    console.log("Hello from " + this.name);
  }
}`,
  },
  {
    title: "Class Methods and Properties",
    description:
      "Understanding different types of methods and properties in classes.",
    language: "JavaScript",
    code: `// Class Methods and Properties

class Car {
  // Constructor
  constructor(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.mileage = 0;
  }
  
  // Instance method (available on each instance)
  drive(miles) {
    this.mileage += miles;
    console.log(\`Drove \${miles} miles\`);
  }
  
  // Instance method
  getInfo() {
    return \`\${this.year} \${this.brand} \${this.model}\`;
  }
  
  // Getter (called like a property)
  get age() {
    return new Date().getFullYear() - this.year;
  }
  
  // Setter (called like assignment)
  set mileage(miles) {
    if (miles < 0) {
      throw new Error("Mileage can't be negative");
    }
    this._mileage = miles;
  }
  
  // Static method (called on class, not instance)
  static compare(car1, car2) {
    return car1.year - car2.year;
  }
  
  // Static property
  static type = "Vehicle";
}

// Create instances
const car1 = new Car("Toyota", "Camry", 2023);
const car2 = new Car("Honda", "Civic", 2022);

// Use instance methods
car1.drive(100);
console.log(car1.getInfo()); // "2023 Toyota Camry"

// Use getter (like property)
console.log(car1.age); // 2 (years old)

// Use static method
const newer = Car.compare(car1, car2);
console.log(newer > 0 ? "car1 is newer" : "car2 is newer");

// Can't call instance methods on class
// Car.drive(100); // Error!
// Car.mileage; // undefined

// Example: Bank account with getters/setters
class BankAccount {
  constructor(accountNumber, owner) {
    this.accountNumber = accountNumber;
    this.owner = owner;
    this._balance = 0;
  }
  
  // Getter
  get balance() {
    return this._balance;
  }
  
  // Setter with validation
  set balance(amount) {
    if (amount < 0) {
      throw new Error("Balance can't be negative");
    }
    this._balance = amount;
  }
  
  // Methods
  deposit(amount) {
    this._balance += amount;
    console.log(\`Deposited $\${amount}\`);
  }
  
  withdraw(amount) {
    if (amount > this._balance) {
      console.log("Insufficient funds");
      return;
    }
    this._balance -= amount;
    console.log(\`Withdrew $\${amount}\`);
  }
}

const account = new BankAccount("123", "Alice");
account.deposit(1000);
console.log(account.balance); // 1000
account.balance = 1500; // Use setter
console.log(account.balance); // 1500`,
  },
  {
    title: "Class Inheritance",
    description:
      "Extend classes to create parent-child relationships.",
    language: "JavaScript",
    code: `// CLASS INHERITANCE - One class inherits from another

// Parent class (base class)
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(this.name + " makes a sound");
  }
  
  eat() {
    console.log(this.name + " is eating");
  }
}

// Child class (extends Animal)
class Dog extends Animal {
  constructor(name, breed) {
    // Call parent constructor
    super(name);
    this.breed = breed;
  }
  
  // Override parent method
  speak() {
    console.log(this.name + " barks!");
  }
  
  // New method (only in Dog)
  fetch() {
    console.log(this.name + " is fetching the ball");
  }
}

// Create instances
const animal = new Animal("Generic Animal");
const dog = new Dog("Rex", "German Shepherd");

animal.speak(); // "Generic Animal makes a sound"
dog.speak(); // "Rex barks!" (overridden)
dog.fetch(); // "Rex is fetching the ball" (new method)

// Example: Vehicle hierarchy
class Vehicle {
  constructor(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
  }
  
  start() {
    console.log("Vehicle started");
  }
  
  stop() {
    console.log("Vehicle stopped");
  }
}

class Car extends Vehicle {
  constructor(brand, model, year, doors) {
    super(brand, model, year); // Call parent
    this.doors = doors;
  }
  
  start() {
    console.log("Car engine started");
  }
  
  honk() {
    console.log("Beep beep!");
  }
}

class Motorcycle extends Vehicle {
  constructor(brand, model, year) {
    super(brand, model, year);
  }
  
  start() {
    console.log("Motorcycle engine roar!");
  }
  
  wheelie() {
    console.log("Doing a wheelie!");
  }
}

const car = new Car("Toyota", "Camry", 2023, 4);
const motorcycle = new Motorcycle("Harley", "Sportster", 2022);

car.start(); // "Car engine started"
car.honk(); // "Beep beep!"
motorcycle.start(); // "Motorcycle engine roar!"
motorcycle.wheelie(); // "Doing a wheelie!"

// Example: Multi-level inheritance
class LivingThing {
  constructor(name) {
    this.name = name;
  }
  
  breathe() {
    console.log(this.name + " is breathing");
  }
}

class Animal2 extends LivingThing {
  constructor(name, species) {
    super(name);
    this.species = species;
  }
  
  makeSound() {
    console.log(this.name + " makes a sound");
  }
}

class Dog2 extends Animal2 {
  constructor(name, breed) {
    super(name, "Canis lupus familiaris");
    this.breed = breed;
  }
  
  makeSound() {
    console.log(this.name + " barks!");
  }
  
  wagTail() {
    console.log(this.name + " is wagging tail");
  }
}

const dog2 = new Dog2("Rex", "German Shepherd");
dog2.breathe(); // Inherited from LivingThing
dog2.makeSound(); // Overridden in Dog2
dog2.wagTail(); // Dog2 specific`,
  },
  {
    title: "Super Keyword and Method Overriding",
    description:
      "Using super to call parent class methods and override behavior.",
    language: "JavaScript",
    code: `// SUPER KEYWORD - Access parent class

class Parent {
  constructor(name) {
    this.name = name;
  }
  
  greet() {
    console.log("Hello from " + this.name);
  }
  
  static info() {
    console.log("Parent class");
  }
}

class Child extends Parent {
  constructor(name, age) {
    // Call parent constructor FIRST
    super(name);
    this.age = age;
  }
  
  // Override parent method
  greet() {
    // Call parent method
    super.greet();
    console.log("I'm " + this.age + " years old");
  }
  
  // New method
  play() {
    console.log(this.name + " is playing");
  }
  
  // Override static method
  static info() {
    super.info(); // Call parent static
    console.log("Child class");
  }
}

const child = new Child("Alice", 10);
child.greet();
// "Hello from Alice"
// "I'm 10 years old"

Child.info();
// "Parent class"
// "Child class"

// Example: Shape hierarchy
class Shape {
  constructor(color) {
    this.color = color;
  }
  
  getArea() {
    return 0;
  }
  
  describe() {
    console.log(\`I'm a \${this.color} shape\`);
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color); // Call parent
    this.radius = radius;
  }
  
  // Override getArea
  getArea() {
    return Math.PI * this.radius * this.radius;
  }
  
  // Override describe (call parent first)
  describe() {
    super.describe();
    console.log(\`I'm a circle with radius \${this.radius}\`);
  }
}

class Rectangle2 extends Shape {
  constructor(color, width, height) {
    super(color);
    this.width = width;
    this.height = height;
  }
  
  getArea() {
    return this.width * this.height;
  }
  
  describe() {
    console.log(\`I'm a \${this.color} rectangle\`);
  }
}

const circle = new Circle("red", 5);
const rectangle = new Rectangle2("blue", 10, 20);

circle.describe();
// "I'm a red shape"
// "I'm a circle with radius 5"
console.log(circle.getArea()); // 78.54

rectangle.describe();
// "I'm a blue rectangle"
console.log(rectangle.getArea()); // 200

// Example: Employee hierarchy
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
  
  getInfo() {
    return \`\${this.name}: $\${this.salary}\`;
  }
  
  work() {
    console.log(this.name + " is working");
  }
}

class Manager extends Employee {
  constructor(name, salary, department) {
    super(name, salary);
    this.department = department;
    this.team = [];
  }
  
  // Override
  getInfo() {
    return \`\${super.getInfo()} (Manager of \${this.department})\`;
  }
  
  // New method
  hire(person) {
    this.team.push(person);
    console.log(\`Hired \${person.name}\`);
  }
  
  // Override
  work() {
    console.log(this.name + " is managing the team");
    this.team.forEach(member => member.work());
  }
}

class Developer extends Employee {
  constructor(name, salary, language) {
    super(name, salary);
    this.language = language;
  }
  
  // Override
  work() {
    console.log(\`\${this.name} is coding in \${this.language}\`);
  }
  
  // New method
  code() {
    console.log(\`Writing \${this.language} code...\`);
  }
}

const manager = new Manager("Alice", 150000, "Engineering");
const dev1 = new Developer("Bob", 100000, "JavaScript");
const dev2 = new Developer("Charlie", 110000, "Python");

manager.hire(dev1);
manager.hire(dev2);
manager.work();
// "Alice is managing the team"
// "Bob is coding in JavaScript"
// "Charlie is coding in Python"`,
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
    title: "Classes",
    body: "Syntactic sugar over constructors. Cleaner OOP syntax introduced in ES6.",
  },
  {
    icon: "🔧",
    title: "Methods",
    body: "Instance methods, static methods, getters, and setters.",
    isCode: true,
    code: "class MyClass {\n  constructor() {}\n  method() {}\n  static staticMethod() {}\n}",
  },
  {
    icon: "🔄",
    title: "Inheritance",
    body: "Use 'extends' to inherit. Use 'super()' to call parent constructor.",
  },
  {
    icon: "✨",
    title: "Benefits",
    body: "Cleaner syntax, easier to understand, better organization.",
  },
];

export default function ClassesPage() {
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
        <h1 className="text-4xl font-bold mb-3">Classes</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Modern ES6 syntax for object-oriented programming.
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