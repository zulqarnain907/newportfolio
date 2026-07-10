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
    title: "What is Encapsulation?",
    description:
      "Encapsulation is bundling data and methods together, hiding internal details from outside access.",
    language: "JavaScript",
    code: `// ENCAPSULATION - Bundle data and methods, hide internals
// Like a capsule that protects its contents

// What is encapsulation?
// - Bundling data (properties) and methods together
// - Hiding internal implementation details
// - Exposing only what's necessary (public interface)
// - Protecting data from unwanted access

// Real-world analogy:
// Car: You use steering wheel, pedals (public interface)
//      Engine internals are hidden (encapsulated)

// Benefits:
// 1. Data protection (prevent unwanted changes)
// 2. Code organization (related code together)
// 3. Easy maintenance (change internals without breaking external code)
// 4. Better control (validate data before changing)

// JavaScript implements encapsulation using:
// - Private fields (#private)
// - Closures (private variables)
// - Getters and setters (controlled access)
// - Module pattern`,
  },
  {
    title: "Private Variables with Closures",
    description:
      "Use closures to create private variables that can't be accessed from outside.",
    language: "JavaScript",
    code: `// PRIVATE VARIABLES with Closures

// Example 1: Simple encapsulation with closure
function createUser(name, email) {
  // Private variables (not accessible outside)
  let _name = name;
  let _email = email;
  let _loginCount = 0;
  
  // Public API (return object with methods)
  return {
    // Getter methods
    getName() {
      return _name;
    },
    
    getEmail() {
      return _email;
    },
    
    // Methods that modify private variables
    login() {
      _loginCount++;
      console.log(\`\${_name} logged in (count: \${_loginCount})\`);
    },
    
    changeEmail(newEmail) {
      // Validation before changing
      if (!newEmail.includes("@")) {
        console.log("Invalid email");
        return false;
      }
      _email = newEmail;
      console.log("Email changed to:", _email);
      return true;
    },
    
    getLoginCount() {
      return _loginCount;
    }
  };
}

const user = createUser("Alice", "alice@example.com");

// Public methods work
console.log(user.getName()); // "Alice"
user.login(); // "Alice logged in (count: 1)"
user.changeEmail("new@example.com");

// Private variables NOT accessible
console.log(user._name); // undefined
user._loginCount = 100; // Doesn't affect real count
console.log(user.getLoginCount()); // Still 1

// Example 2: Bank account with encapsulation
function createBankAccount(accountNumber, initialBalance) {
  let balance = initialBalance; // Private
  const accountNumber = accountNumber; // Private
  let transactions = []; // Private
  
  return {
    // Public methods with controlled access
    deposit(amount) {
      if (amount <= 0) {
        console.log("Invalid deposit amount");
        return false;
      }
      
      balance += amount;
      transactions.push({ type: "deposit", amount, date: new Date() });
      console.log(\`Deposited $\${amount}. Balance: $\${balance}\`);
      return true;
    },
    
    withdraw(amount) {
      if (amount <= 0) {
        console.log("Invalid withdrawal amount");
        return false;
      }
      
      if (amount > balance) {
        console.log("Insufficient funds");
        return false;
      }
      
      balance -= amount;
      transactions.push({ type: "withdrawal", amount, date: new Date() });
      console.log(\`Withdrew $\${amount}. Balance: $\${balance}\`);
      return true;
    },
    
    getBalance() {
      return balance;
    },
    
    getAccountNumber() {
      return accountNumber;
    },
    
    getTransactionHistory() {
      // Return copy, not original
      return [...transactions];
    }
  };
}

const account = createBankAccount("12345", 1000);
account.deposit(500); // "Deposited $500. Balance: $1500"
account.withdraw(200); // "Withdrew $200. Balance: $1300"

console.log(account.balance); // undefined (private!)
console.log(account.getBalance()); // 1300 (via public method)

// Can't manipulate transactions directly
// account.transactions = []; // Doesn't work!

// Example 3: Counter with private variable
function createCounter() {
  let count = 0; // Private
  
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
    },
    
    reset() {
      count = 0;
      console.log("Counter reset");
    }
  };
}

const counter = createCounter();
counter.increment(); // "Count: 1"
counter.increment(); // "Count: 2"
counter.decrement(); // "Count: 1"
console.log(counter.count); // undefined (private!)
console.log(counter.getCount()); // 1 (public method)
`,
  },
  {
    title: "ES6 Private Fields",
    description:
      "Modern way to create private fields using the # prefix.",
    language: "JavaScript",
    code: `// ES6 PRIVATE FIELDS (#prefix)

// Private fields start with # and can't be accessed outside

class BankAccount {
  // Private fields (start with #)
  #accountNumber;
  #balance;
  #transactions = [];
  
  constructor(accountNumber, initialBalance) {
    this.#accountNumber = accountNumber;
    this.#balance = initialBalance;
  }
  
  // Public methods can access private fields
  deposit(amount) {
    if (amount <= 0) {
      throw new Error("Invalid amount");
    }
    
    this.#balance += amount;
    this.#transactions.push({ type: "deposit", amount });
    console.log(\`Deposited $\${amount}\`);
  }
  
  withdraw(amount) {
    if (amount > this.#balance) {
      throw new Error("Insufficient funds");
    }
    
    this.#balance -= amount;
    this.#transactions.push({ type: "withdrawal", amount });
    console.log(\`Withdrew $\${amount}\`);
  }
  
  // Public getter
  get balance() {
    return this.#balance;
  }
  
  get accountNumber() {
    return this.#accountNumber;
  }
  
  // Public method returns copy of private array
  getTransactionHistory() {
    return [...this.#transactions];
  }
}

const account = new BankAccount("12345", 1000);

// Public methods work
account.deposit(500);
account.withdraw(200);
console.log(account.balance); // 1300
console.log(account.accountNumber); // "12345"

// Can't access private fields outside
console.log(account.#balance); // SyntaxError: Private field
account.#balance = 0; // Error!
account.#transactions = []; // Error!

// Example 2: User with private fields
class User {
  #password; // Private
  
  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.#password = this.#hashPassword(password);
  }
  
  // Private method
  #hashPassword(password) {
    // Simple hash (in real app, use proper hashing)
    return btoa(password + "salt");
  }
  
  // Public methods
  verifyPassword(password) {
    return this.#hashPassword(password) === this.#password;
  }
  
  changePassword(oldPassword, newPassword) {
    if (!this.verifyPassword(oldPassword)) {
      console.log("Incorrect password");
      return false;
    }
    
    this.#password = this.#hashPassword(newPassword);
    console.log("Password changed successfully");
    return true;
  }
}

const user = new User("Alice", "alice@example.com", "secret123");

console.log(user.password); // undefined (private)
console.log(user.verifyPassword("secret123")); // true
user.changePassword("secret123", "newpassword"); // Works

// Example 3: Counter with private fields
class Counter {
  #count = 0;
  
  increment() {
    this.#count++;
  }
  
  decrement() {
    this.#count--;
  }
  
  get count() {
    return this.#count;
  }
}

const counter = new Counter();
counter.increment();
counter.increment();
console.log(counter.count); // 2
console.log(counter.#count); // SyntaxError: Private field`,
  },
  {
    title: "Getters and Setters",
    description:
      "Control access to properties using getters and setters for validation.",
    language: "JavaScript",
    code: `// GETTERS AND SETTERS - Controlled property access

// Example 1: Basic getters and setters
class Person {
  constructor(name, age) {
    this._name = name; // Convention: _ means private
    this._age = age;
  }
  
  // Getter
  get name() {
    return this._name;
  }
  
  // Setter with validation
  set name(value) {
    if (!value || value.length < 2) {
      throw new Error("Name must be at least 2 characters");
    }
    this._name = value;
  }
  
  // Getter
  get age() {
    return this._age;
  }
  
  // Setter with validation
  set age(value) {
    if (value < 0 || value > 150) {
      throw new Error("Invalid age");
    }
    this._age = value;
  }
  
  // Computed property (getter only)
  get birthYear() {
    return new Date().getFullYear() - this._age;
  }
}

const person = new Person("Alice", 25);

// Use getters like properties
console.log(person.name); // "Alice"
console.log(person.age); // 25
console.log(person.birthYear); // Computed

// Use setters for validation
person.name = "Bob"; // OK
person.age = 30; // OK

try {
  person.age = -5; // Error: Invalid age
} catch (e) {
  console.log(e.message);
}

// Example 2: Temperature converter with validation
class Temperature {
  constructor(celsius) {
    this._celsius = celsius;
  }
  
  // Getter
  get celsius() {
    return this._celsius;
  }
  
  // Setter with validation
  set celsius(value) {
    if (value < -273.15) {
      throw new Error("Temperature can't be below absolute zero");
    }
    this._celsius = value;
  }
  
  // Computed properties
  get fahrenheit() {
    return (this._celsius * 9/5) + 32;
  }
  
  set fahrenheit(value) {
    this._celsius = (value - 32) * 5/9;
  }
  
  get kelvin() {
    return this._celsius + 273.15;
  }
  
  set kelvin(value) {
    this._celsius = value - 273.15;
  }
}

const temp = new Temperature(25);

console.log(temp.celsius); // 25
console.log(temp.fahrenheit); // 77
console.log(temp.kelvin); // 298.15

// Change using different units
temp.fahrenheit = 86;
console.log(temp.celsius); // 30

// Example 3: Circle with validation
class Circle {
  #radius; // Private field
  
  constructor(radius) {
    this.radius = radius; // Use setter for validation
  }
  
  get radius() {
    return this.#radius;
  }
  
  set radius(value) {
    if (value <= 0) {
      throw new Error("Radius must be positive");
    }
    this.#radius = value;
  }
  
  // Computed properties
  get diameter() {
    return this.#radius * 2;
  }
  
  get area() {
    return Math.PI * this.#radius ** 2;
  }
  
  get circumference() {
    return 2 * Math.PI * this.#radius;
  }
}

const circle = new Circle(5);
console.log(circle.radius); // 5
console.log(circle.diameter); // 10
console.log(circle.area); // 78.54

try {
  circle.radius = -1; // Error
} catch (e) {
  console.log(e.message); // "Radius must be positive"
}

// Example 4: Person with controlled access
class Employee {
  #salary; // Private
  
  constructor(name, salary) {
    this.name = name;
    this.#salary = salary;
  }
  
  get salary() {
    return this.#salary;
  }
  
  set salary(value) {
    if (value < 0) {
      throw new Error("Salary can't be negative");
    }
    this.#salary = value;
  }
  
  // Method to give raise
  giveRaise(percentage) {
    if (percentage < 0 || percentage > 100) {
      throw new Error("Invalid raise percentage");
    }
    this.#salary *= (1 + percentage / 100);
    console.log(\`\${this.name} got a \${percentage}% raise\`);
  }
  
  getInfo() {
    return \`\${this.name}: $\${this.#salary}\`;
  }
}

const emp = new Employee("Alice", 100000);
console.log(emp.salary); // 100000

emp.giveRaise(10); // 10% raise
console.log(emp.salary); // 110000

try {
  emp.salary = -1000; // Error
} catch (e) {
  console.log(e.message);
}`,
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
    icon: "🔒",
    title: "Encapsulation",
    body: "Bundle data and methods together. Hide internal details.",
  },
  {
    icon: "#️⃣",
    title: "Private Fields",
    body: "Use # prefix for truly private fields. Can't be accessed outside.",
    isCode: true,
    code: "class MyClass {\n  #privateField;\n  getField() { return this.#privateField; }\n}",
  },
  {
    icon: "🔑",
    title: "Getters/Setters",
    body: "Control property access with validation and computed properties.",
  },
  {
    icon: "🛡️",
    title: "Data Protection",
    body: "Prevent invalid data. Only expose necessary methods (public API).",
  },
];

export default function EncapsulationPage() {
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
        <h1 className="text-4xl font-bold mb-3">Encapsulation</h1>
        <p className="text-orange-200 text-base max-w-xl mx-auto leading-relaxed">
          Hide internal details and protect data from unwanted access.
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