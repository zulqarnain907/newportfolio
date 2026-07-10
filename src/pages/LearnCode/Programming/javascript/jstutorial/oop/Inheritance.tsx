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
    title: "Understanding Inheritance",
    description:
      "Inheritance allows one class to inherit properties and methods from another class.",
    language: "JavaScript",
    code: `// INHERITANCE - Reuse code from parent classes
// Parent class properties/methods are inherited by child

// Why inheritance?
// - Code reuse (don't repeat yourself)
// - Logical hierarchy (is-a relationship)
// - Easy to maintain and extend

// Example 1: Simple inheritance
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  eat() {
    console.log(this.name + " is eating");
  }
  
  sleep() {
    console.log(this.name + " is sleeping");
  }
}

class Dog extends Animal {
  bark() {
    console.log(this.name + " says woof!");
  }
}

const dog = new Dog("Rex");
dog.eat(); // Inherited: "Rex is eating"
dog.sleep(); // Inherited: "Rex is sleeping"
dog.bark(); // Own method: "Rex says woof!"

// Example 2: Multi-level inheritance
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

const rex = new Dog2("Rex", "German Shepherd");
rex.breathe(); // From LivingThing
rex.makeSound(); // Overridden in Dog2
rex.wagTail(); // Dog2 specific

// Example 3: Hierarchical inheritance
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
    super(brand, model, year);
    this.doors = doors;
  }
  
  honk() {
    console.log("Beep beep!");
  }
}

class Motorcycle extends Vehicle {
  constructor(brand, model, year) {
    super(brand, model, year);
  }
  
  wheelie() {
    console.log("Doing a wheelie!");
  }
}

class Truck extends Vehicle {
  constructor(brand, model, year, capacity) {
    super(brand, model, year);
    this.capacity = capacity;
  }
  
  loadCargo() {
    console.log("Loading cargo...");
  }
}

// All inherit from Vehicle
const car = new Car("Toyota", "Camry", 2023, 4);
const motorcycle = new Motorcycle("Harley", "Sportster", 2022);
const truck = new Truck("Ford", "F-150", 2022, 5000);

car.start(); // From Vehicle
motorcycle.start(); // From Vehicle
truck.start(); // From Vehicle`,
  },
  {
    title: "Method Overriding and super()",
    description:
      "Override parent methods and use super() to access parent functionality.",
    language: "JavaScript",
    code: `// METHOD OVERRIDING - Replace parent method with child version

class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(this.name + " makes a sound");
  }
  
  move() {
    console.log(this.name + " is moving");
  }
}

class Cat extends Animal {
  // Override speak method
  speak() {
    console.log(this.name + " says meow!");
  }
  
  // Override and extend using super
  move() {
    console.log(this.name + " is sneaking...");
    // Call parent move as well
    super.move();
  }
  
  // New method
  purr() {
    console.log(this.name + " is purring");
  }
}

const cat = new Cat("Whiskers");
cat.speak(); // "Whiskers says meow!" (overridden)
cat.move(); // "Whiskers is sneaking..."
           // "Whiskers is moving" (called super)
cat.purr(); // "Whiskers is purring" (new)

// Example: Employee hierarchy with overriding
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
  
  work() {
    console.log(this.name + " is working");
  }
  
  getInfo() {
    return \`\${this.name}: $\${this.salary}\`;
  }
}

class Developer extends Employee {
  constructor(name, salary, language) {
    super(name, salary);
    this.language = language;
  }
  
  // Override work
  work() {
    console.log(\`\${this.name} is coding in \${this.language}\`);
  }
  
  // Override getInfo and extend
  getInfo() {
    return \`\${super.getInfo()} (Developer - \${this.language})\`;
  }
  
  // New method
  code() {
    console.log(\`Writing \${this.language} code...\`);
  }
}

class Manager extends Employee {
  constructor(name, salary, department) {
    super(name, salary);
    this.department = department;
  }
  
  // Override work
  work() {
    console.log(\`\${this.name} is managing \${this.department}\`);
    // Call parent
    super.work();
  }
  
  // New method
  hire() {
    console.log(\`\${this.name} is hiring\`);
  }
}

const dev = new Developer("Alice", 100000, "JavaScript");
const manager = new Manager("Bob", 150000, "Engineering");

dev.work(); // "Alice is coding in JavaScript"
console.log(dev.getInfo()); // "Alice: $100000 (Developer - JavaScript)"

manager.work(); // "Bob is managing Engineering"
               // "Bob is working"
console.log(manager.getInfo()); // "Bob: $150000"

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
    super(color);
    this.radius = radius;
  }
  
  getArea() {
    return Math.PI * this.radius * this.radius;
  }
  
  describe() {
    super.describe();
    console.log(\`Circle with radius \${this.radius}\`);
  }
}

class Rectangle extends Shape {
  constructor(color, width, height) {
    super(color);
    this.width = width;
    this.height = height;
  }
  
  getArea() {
    return this.width * this.height;
  }
  
  describe() {
    console.log(\`\${this.color} rectangle\`);
  }
}

const circle = new Circle("red", 5);
const rect = new Rectangle("blue", 10, 20);

circle.describe();
// "I'm a red shape"
// "Circle with radius 5"

rect.describe();
// "blue rectangle"

console.log(circle.getArea()); // 78.54
console.log(rect.getArea()); // 200`,
  },
  {
    title: "Inheritance Patterns",
    description:
      "Common inheritance patterns and best practices.",
    language: "JavaScript",
    code: `// INHERITANCE PATTERNS

// Pattern 1: Chain of inheritance
class Person {
  constructor(name) {
    this.name = name;
  }
  
  greet() {
    console.log("Hi, I'm " + this.name);
  }
}

class Student extends Person {
  constructor(name, grade) {
    super(name);
    this.grade = grade;
  }
  
  study() {
    console.log(this.name + " is studying");
  }
}

class Graduate extends Student {
  constructor(name, grade, degree) {
    super(name, grade);
    this.degree = degree;
  }
  
  graduate() {
    console.log(\`\${this.name} graduated with \${this.degree}\`);
  }
}

const grad = new Graduate("Alice", "A+", "Computer Science");
grad.greet(); // From Person
grad.study(); // From Student
grad.graduate(); // Graduate specific

// Pattern 2: Mixins (multiple inheritance simulation)
class CanEat {
  eat() {
    console.log("Eating...");
  }
}

class CanSleep {
  sleep() {
    console.log("Sleeping...");
  }
}

class Human extends CanEat, CanSleep { // Not valid JS!
  // Instead, use mixins
}

// Mixin pattern
function applyMixins(derivedCtor, baseCtors) {
  baseCtors.forEach(baseCtor => {
    Object.getOwnPropertyNames(baseCtor.prototype).forEach(name => {
      derivedCtor.prototype[name] = baseCtor.prototype[name];
    });
  });
}

applyMixins(Human, [CanEat, CanSleep]);

const human = new Human();
human.eat(); // From CanEat
human.sleep(); // From CanSleep

// Pattern 3: Composition over inheritance
// Instead of: class Dog extends Animal
// Use: class Dog { constructor(animal) { this.animal = animal; } }

class Flyable {
  fly() {
    console.log("Flying...");
  }
}

class Swimmable {
  swim() {
    console.log("Swimming...");
  }
}

class Duck {
  constructor(name) {
    this.name = name;
  }
  
  // Composition - has-a relationship
  fly() {
    console.log(this.name + " is flying");
  }
  
  swim() {
    console.log(this.name + " is swimming");
  }
}

const duck = new Duck("Donald");
duck.fly();
duck.swim();

// Pattern 4: Abstract base class
class Shape {
  constructor(color) {
    this.color = color;
  }
  
  // Abstract method (should be overridden)
  getArea() {
    throw new Error("getArea() must be implemented");
  }
  
  describe() {
    console.log(\`\${this.color} shape, area: \${this.getArea()}\`);
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color);
    this.radius = radius;
  }
  
  getArea() {
    return Math.PI * this.radius * this.radius;
  }
}

class Square extends Shape {
  constructor(color, side) {
    super(color);
    this.side = side;
  }
  
  getArea() {
    return this.side * this.side;
  }
}

const circle2 = new Circle("red", 5);
const square = new Square("blue", 4);

circle.describe(); // "red shape, area: 78.54"
square.describe(); // "blue shape, area: 16"

// Pattern 5: instanceof and constructor property
function Animal3(name) {
  this.name = name;
}

function Dog3(name, breed) {
  Animal3.call(this, name);
  this.breed = breed;
}

Dog3.prototype = Object.create(Animal3.prototype);
Dog3.prototype.constructor = Dog3;

const dog3 = new Dog3("Rex", "German Shepherd");

console.log(dog3 instanceof Dog3); // true
console.log(dog3 instanceof Animal3); // true
console.log(dog3.constructor === Dog3); // true
console.log(dog3.constructor === Animal3); // false`,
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
    icon: "🔄",
    title: "Inheritance",
    body: "Child class inherits from parent. Reuses code, extends functionality.",
  },
  {
    icon: "✨",
    title: "Overriding",
    body: "Replace parent methods with child versions. Use super to call parent.",
    isCode: true,
    code: "class Child extends Parent {\n  method() {\n    super.method(); // Call parent\n  }\n}",
  },
  {
    icon: "🏗️",
    title: "Hierarchy",
    body: "Can have multiple levels. Grandchild can inherit from grandparent.",
  },
  {
    icon: "💡",
    title: "Best Practice",
    body: "Favor composition over inheritance. Single responsibility principle.",
  },
];

export default function InheritancePage() {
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
        <h1 className="text-4xl font-bold mb-3">Inheritance</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Share properties and methods between classes.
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