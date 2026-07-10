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
    title: "What are Constructor Functions?",
    description:
      "Constructor functions are used to create multiple objects with the same structure and methods.",
    language: "JavaScript",
    code: `// CONSTRUCTOR FUNCTIONS - Blueprints for creating objects
// Like a factory that produces similar objects

// Constructor function (capital letter by convention)
function User(name, email, age) {
  // Properties (each instance gets its own)
  this.name = name;
  this.email = email;
  this.age = age;
  this.isActive = true;
}

// Methods (added to prototype for sharing)
User.prototype.greet = function() {
  console.log("Hello, I'm " + this.name);
};

User.prototype.getBirthYear = function() {
  return new Date().getFullYear() - this.age;
};

User.prototype.deactivate = function() {
  this.isActive = false;
  console.log("User deactivated");
};

// Create instances
const user1 = new User("Alice", "alice@example.com", 25);
const user2 = new User("Bob", "bob@example.com", 30);
const user3 = new User("Charlie", "charlie@example.com", 35);

// Use the instances
user1.greet(); // "Hello, I'm Alice"
user2.greet(); // "Hello, I'm Bob"

console.log(user1.getBirthYear()); // Current year - 25
console.log(user3.isActive); // true
user3.deactivate(); // "User deactivated"

// Why 'new' keyword?
// 1. Creates empty object
// 2. Sets 'this' to the new object
// 3. Links prototype
// 4. Returns the object

// Without 'new' keyword (BAD!)
const badUser = User("Alice", "alice@example.com", 25); // Missing 'new'
// 'this' refers to global object, not what we want!`,
  },
  {
    title: "Creating and Using Constructor Functions",
    description:
      "Learn how to create multiple objects using constructor functions.",
    language: "JavaScript",
    code: `// Creating and Using Constructor Functions

// Example 1: Basic constructor
function Car(brand, model, year) {
  this.brand = brand;
  this.model = model;
  this.year = year;
  this.mileage = 0;
}

// Add methods to prototype
Car.prototype.drive = function(miles) {
  this.mileage += miles;
  console.log(\`Drove \${miles} miles. Total: \${this.mileage}\`);
};

Car.prototype.getInfo = function() {
  return \`\${this.year} \${this.brand} \${this.model}\`;
};

// Create instances
const car1 = new Car("Toyota", "Camry", 2023);
const car2 = new Car("Honda", "Civic", 2022);

car1.drive(100); // "Drove 100 miles. Total: 100"
car2.drive(50); // "Drove 50 miles. Total: 50"

console.log(car1.getInfo()); // "2023 Toyota Camry"
console.log(car2.getInfo()); // "2022 Honda Civic"

// Example 2: Constructor with validation
function Person(name, age) {
  if (!name) {
    throw new Error("Name is required");
  }
  
  if (age < 0 || age > 150) {
    throw new Error("Invalid age");
  }
  
  this.name = name;
  this.age = age;
  this.id = Math.random().toString(36).substr(2, 9); // Random ID
}

Person.prototype.sayHello = function() {
  console.log(\`Hi, I'm \${this.name}\`);
};

// Create people
const person1 = new Person("Alice", 25);
const person2 = new Person("Bob", 30);

console.log(person1.id); // Random ID
console.log(person2.id); // Different random ID

// Example 3: Multiple constructors
function Rectangle(width, height) {
  this.width = width;
  this.height = height;
}

Rectangle.prototype.getArea = function() {
  return this.width * this.height;
};

Rectangle.prototype.getPerimeter = function() {
  return 2 * (this.width + this.height);
};

const rect1 = new Rectangle(10, 5);
const rect2 = new Rectangle(7, 3);

console.log(rect1.getArea()); // 50
console.log(rect1.getPerimeter()); // 30
console.log(rect2.getArea()); // 21`,
  },
  {
    title: "Constructor Patterns",
    description:
      "Common patterns and best practices with constructor functions.",
    language: "JavaScript",
    code: `// Constructor Patterns

// Example 1: Private variables with closures
function BankAccount(accountNumber, initialBalance) {
  // Private variables (not accessible outside)
  let balance = initialBalance;
  const accountNum = accountNumber;
  
  // Public properties
  this.owner = "John Doe";
  
  // Public methods with access to private variables
  this.deposit = function(amount) {
    balance += amount;
    console.log(\`Deposited $\${amount}. Balance: $\${balance}\`);
  };
  
  this.withdraw = function(amount) {
    if (amount > balance) {
      console.log("Insufficient funds");
      return;
    }
    balance -= amount;
    console.log(\`Withdrew $\${amount}. Balance: $\${balance}\`);
  };
  
  this.getBalance = function() {
    return balance;
  };
  
  this.getAccountNumber = function() {
    return accountNum;
  };
}

const account = new BankAccount("12345", 1000);
account.deposit(500); // "Deposited $500. Balance: $1500"
account.withdraw(200); // "Withdrew $200. Balance: $1300"

console.log(account.getBalance()); // 1300
console.log(account.balance); // undefined (private!)
console.log(account.accountNum); // undefined (private!)

// Example 2: Static methods and properties
function MathHelper() {}
// Constructor doesn't do anything special

// Static method (called on class, not instance)
MathHelper.add = function(a, b) {
  return a + b;
};

// Static property
MathHelper.PI = 3.14159;

// Use static methods
console.log(MathHelper.add(5, 3)); // 8
console.log(MathHelper.PI); // 3.14159

// Can't call on instance
const math = new MathHelper();
console.log(math.add(5, 3)); // undefined (not on prototype!)

// Example 3: Checking instance
function Animal(name) {
  this.name = name;
}

function Dog(name, breed) {
  Animal.call(this, name); // Call parent constructor
  this.breed = breed;
}

Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

const animal = new Animal("Generic");
const dog = new Dog("Rex", "German Shepherd");

console.log(animal instanceof Animal); // true
console.log(dog instanceof Animal); // true
console.log(dog instanceof Dog); // true
console.log(animal instanceof Dog); // false

// Example 4: Copying properties
function mixins(target, ...sources) {
  sources.forEach(source => {
    Object.getOwnPropertyNames(source.prototype).forEach(name => {
      target.prototype[name] = source.prototype[name];
    });
  });
}

function CanFly() {}
CanFly.prototype.fly = function() {
  console.log("Flying...");
};

function CanSwim() {}
CanSwim.prototype.swim = function() {
  console.log("Swimming...");
};

function Duck(name) {
  this.name = name;
}

// Add capabilities
mixins(Duck, CanFly, CanSwim);

const duck = new Duck("Donald");
duck.fly(); // "Flying..."
duck.swim(); // "Swimming..."

// Example 5: Method chaining
function QueryBuilder() {
  this.query = "";
}

QueryBuilder.prototype.select = function(columns) {
  this.query += "SELECT " + columns + " ";
  return this; // Return this for chaining
};

QueryBuilder.prototype.from = function(table) {
  this.query += "FROM " + table + " ";
  return this;
};

QueryBuilder.prototype.where = function(condition) {
  this.query += "WHERE " + condition + " ";
  return this;
};

QueryBuilder.prototype.build = function() {
  return this.query.trim();
};

// Chain methods
const query = new QueryBuilder()
  .select("id, name, email")
  .from("users")
  .where("age > 18")
  .build();

console.log(query); // "SELECT id, name, email FROM users WHERE age > 18"`,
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
    icon: "🏗️",
    title: "Constructor Function",
    body: "Function used with 'new' keyword to create multiple similar objects.",
  },
  {
    icon: "📋",
    title: "Prototype Methods",
    body: "Methods added to prototype are shared by all instances (memory efficient).",
    isCode: true,
    code: "Constructor.prototype.method = function() {};\nconst obj = new Constructor();",
  },
  {
    icon: "🔐",
    title: "Private Variables",
    body: "Use closures to create private variables that can't be accessed directly.",
  },
  {
    icon: "🔗",
    title: "Inheritance",
    body: "Use Object.create() or class extends for inheritance between constructors.",
  },
];

export default function ConstructorFunctionsPage() {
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
        <h1 className="text-4xl font-bold mb-3">Constructor Functions</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Create multiple objects with the same structure using constructors.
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