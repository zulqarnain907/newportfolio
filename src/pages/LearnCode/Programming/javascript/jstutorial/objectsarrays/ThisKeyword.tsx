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
    title: "Understanding 'this' Keyword",
    description:
      "The 'this' keyword refers to the object that is currently executing the function.",
    language: "JavaScript",
    code: `// 'this' refers to the current execution context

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

person.greet(); // this = person
person.celebrateBirthday(); // this = person

// Key Points:
// 1. 'this' is determined at CALL TIME, not definition time
// 2. 'this' depends on HOW the function is called
// 3. Arrow functions DON'T have their own 'this'
`,
  },
  {
    title: "'this' in Different Contexts",
    description:
      "The value of 'this' changes based on how and where the function is called.",
    language: "JavaScript",
    code: `// 1. Global context
console.log(this === window); // true in browser
console.log(this === globalThis); // true

// 2. Object method
const obj = {
  name: "Alice",
  greet() {
    console.log(this.name); // this = obj
  }
};
obj.greet(); // Output: Alice

// 3. Regular function call
function regularFunc() {
  console.log(this === window); // true in browser
  console.log(this === globalThis); // true
}
regularFunc(); // Output: true

// 4. Arrow function (lexical 'this')
const obj2 = {
  name: "Bob",
  greet: () => {
    console.log(this.name); // this = window (not obj2!)
  }
};
obj2.greet(); // Output: undefined

// 5. Event handler
const button = document.createElement("button");
button.addEventListener("click", function() {
  console.log(this === button); // this = button (DOM element)
});

// 6. Constructor function
function Person(name) {
  this.name = name;
  this.greet = function() {
    console.log(this.name); // this = new Person instance
  };
}
const alice = new Person("Alice");
alice.greet(); // Output: Alice
`,
  },
  {
    title: "'this' in Methods and Arrow Functions",
    description:
      "Understand the difference between regular functions and arrow functions for 'this'.",
    language: "JavaScript",
    code: `// PROBLEM: Regular function loses 'this'
const person = {
  name: "Alice",
  
  greet() {
    console.log("Hello, " + this.name);
  },
  
  delayedGreet() {
    setTimeout(function() {
      console.log("Hello, " + this.name); // this = window!
    }, 1000);
  }
};

person.greet(); // Output: Hello, Alice
// person.delayedGreet(); // Output: Hello, undefined

// SOLUTION 1: Arrow function (lexical scoping)
const person2 = {
  name: "Bob",
  
  delayedGreetFixed() {
    setTimeout(() => {
      console.log("Hello, " + this.name); // this = person2
    }, 1000);
  }
};

person2.delayedGreetFixed(); // Output: Hello, Bob

// SOLUTION 2: bind() method
const person3 = {
  name: "Charlie",
  
  delayedGreetBind() {
    setTimeout(function() {
      console.log("Hello, " + this.name);
    }.bind(this), 1000); // Explicitly bind 'this'
  }
};

person3.delayedGreetBind(); // Output: Hello, Charlie

// SOLUTION 3: Store 'this' in variable (old way)
const person4 = {
  name: "David",
  
  delayedGreetOld() {
    const self = this; // Store reference
    setTimeout(function() {
      console.log("Hello, " + self.name); // Use stored reference
    }, 1000);
  }
};

person4.delayedGreetOld(); // Output: Hello, David
`,
  },
  {
    title: "Binding 'this' with call, apply, and bind",
    description:
      "JavaScript provides methods to explicitly set the value of 'this'.",
    language: "JavaScript",
    code: `// Using call() - calls function with specific 'this'
const person1 = { name: "Alice" };
const person2 = { name: "Bob" };

function greet(greeting, punctuation) {
  console.log(greeting + ", I'm " + this.name + punctuation);
}

greet.call(person1, "Hello", "!"); // Output: Hello, I'm Alice!
greet.call(person2, "Hi", "."); // Output: Hi, I'm Bob.

// Using apply() - same as call but with array arguments
greet.apply(person1, ["Hey", "!!!"]); // Output: Hey, I'm Alice!!!
greet.apply(person2, ["Hello", "!!"]); // Output: Hello, I'm Bob!!

// Using bind() - returns new function with bound 'this'
const aliceGreet = greet.bind(person1);
const bobGreet = greet.bind(person2);

aliceGreet("Hi", "!"); // Output: Hi, I'm Alice!
bobGreet("Hey", "."); // Output: Hey, I'm Bob.

// Practical use: Borrowing methods
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];

// Use Array.push() on array-like object
const arrayLike = { 0: "a", 1: "b", length: 2 };
Array.prototype.push.call(arrayLike, "c");
console.log(arrayLike); // { 0: "a", 1: "b", 2: "c", length: 3 }

// Convert array-like to array
const args = { 0: "arg1", 1: "arg2", length: 2 };
const realArray = Array.prototype.slice.call(args);
console.log(realArray); // ["arg1", "arg2"]

// Partial application with bind
function add(a, b, c) {
  return a + b + c;
}

const add5 = add.bind(null, 5); // Pre-set first argument
console.log(add5(3, 2)); // Output: 10 (5 + 3 + 2)

const add5and10 = add.bind(null, 5, 10);
console.log(add5and10(3)); // Output: 18 (5 + 10 + 3)
`,
  },
  {
    title: "'this' in Classes",
    description:
      "How 'this' works in ES6 classes and common pitfalls.",
    language: "JavaScript",
    code: `// Class with 'this'
class Person {
  constructor(name) {
    this.name = name;
  }
  
  greet() {
    console.log("Hello, I'm " + this.name);
  }
  
  celebrateBirthday() {
    this.age = (this.age || 0) + 1;
    console.log(this.name + " is now " + this.age);
  }
}

const alice = new Person("Alice");
alice.greet(); // Output: Hello, I'm Alice
alice.celebrateBirthday(); // Output: Alice is now 1

// PROBLEM: Passing methods as callbacks
class Timer {
  constructor(name) {
    this.name = name;
    this.count = 0;
  }
  
  tick() {
    this.count++;
    console.log(this.name + ": " + this.count);
  }
}

const timer = new Timer("MyTimer");
setInterval(timer.tick, 1000);
// ERROR! 'this' is undefined or window

// SOLUTION 1: Bind in constructor
class TimerFixed {
  constructor(name) {
    this.name = name;
    this.count = 0;
    this.tick = this.tick.bind(this);
  }
  
  tick() {
    this.count++;
    console.log(this.name + ": " + this.count);
  }
}

const timerFixed = new TimerFixed("MyTimer");
setInterval(timerFixed.tick, 1000);
// Works! this is the Timer instance

// SOLUTION 2: Arrow function property
class TimerArrow {
  name = "MyTimer";
  count = 0;
  
  tick = () => {
    this.count++;
    console.log(this.name + ": " + this.count);
  }
}

const timerArrow = new TimerArrow();
setInterval(timerArrow.tick, 1000);
// Works! Arrow function inherits 'this'
`,
  },
  {
    title: "Common 'this' Pitfalls",
    description:
      "Learn to avoid common mistakes with the 'this' keyword.",
    language: "JavaScript",
    code: `// PITFALL 1: Nested functions
const obj = {
  name: "Alice",
  
publicMethod() {
    function privateFunc() {
      console.log(this.name); // this = window!
    }
    privateFunc();
  }
};

obj.publicMethod(); // Output: undefined

// Fix: Use arrow function for private methods
const objFixed = {
  name: "Bob",
  
  publicMethod() {
    const privateFunc = () => {
      console.log(this.name); // this = objFixed
    };
    privateFunc();
  }
};

objFixed.publicMethod(); // Output: Bob

// PITFALL 2: Object aliasing
const person = {
  name: "Charlie",
  greet() {
    console.log(this.name);
  }
};

person.greet(); // Output: Charlie
const alias = person.greet;
alias(); // Output: undefined (this = window)

// Fix: Preserve 'this' with bind
const boundGreet = person.greet.bind(person);
boundGreet(); // Output: Charlie

// PITFALL 3: Array methods with callbacks
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 }
];

// PROBLEM: Regular function
users.forEach(function(user) {
  console.log(this === window); // true for function
});

// FIX: Use arrow function
users.forEach(user => {
  console.log(this === window); // inherits from outer scope
});

// PITFALL 4: Event handlers
const button = {
  text: "Click me",
  
  setup() {
    // Loses 'this'
    document.getElementById("btn").addEventListener("click", function() {
      console.log(this.text); // this = DOM element, not button
    });
  }
};

// Fix: Arrow function preserves 'this'
const buttonFixed = {
  text: "Click me",
  
  setup() {
    document.getElementById("btn").addEventListener("click", () => {
      console.log(this.text); // this = buttonFixed
    });
  }
};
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
    icon: "🎯",
    title: "What is 'this'?",
    body: "Refers to the object currently executing the function. Value determined at call time.",
  },
  {
    icon: "📋",
    title: "Lexical vs Dynamic",
    body: "Arrow functions: lexical 'this' (from enclosing scope). Regular functions: dynamic 'this' (from call).",
    isCode: true,
    code: "Regular: this = how called\nArrow: this = where defined",
  },
  {
    icon: "🔧",
    title: "Binding Methods",
    body: "Use call(), apply(), or bind() to explicitly set 'this' value for functions.",
  },
  {
    icon: "⚠️",
    title: "Common Pitfalls",
    body: "Be careful with callbacks, nested functions, and method references. Use arrow functions or bind() to fix."
  },
];

export default function ThisKeywordPage() {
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
        <h1 className="text-4xl font-bold mb-3">This Keyword</h1>
        <p className="text-cyan-200 text-base max-w-xl mx-auto leading-relaxed">
          Master the 'this' keyword and understand its binding behavior.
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