import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Book,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Code,

  Terminal,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#00599C"; // C++ blue
// const ACCENT_SECONDARY = "#004482"; // Darker C++ blue

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "C++ Tutorial",
    items: [
      "C++ HOME",
      "C++ Introduction",
      "C++ Getting Started",
      "C++ Syntax",
      "C++ Output",
      "C++ Comments",
      "C++ Variables",
      "C++ Data Types",
      "C++ Operators",
      "C++ Strings",
      "C++ Math",
      "C++ Booleans",
      "C++ Conditions",
      "C++ Switch",
      "C++ Loops",
      "C++ Arrays",
      "C++ Functions",
      "C++ Function Parameters",
      "C++ Function Overloading",
      "C++ Recursion",
    ],
  },
  {
    title: "Object-Oriented",
    items: [
      "C++ OOP",
      "C++ Classes/Objects",
      "C++ Class Methods",
      "C++ Constructors",
      "C++ Access Specifiers",
      "C++ Encapsulation",
      "C++ Inheritance",
      "C++ Polymorphism",
      "C++ Files",
      "C++ Exceptions",
    ],
  },
  {
    title: "Advanced Topics",
    items: [
      "C++ Pointers",
      "C++ References",
      "C++ Dynamic Memory",
      "C++ Arrays & Pointers",
      "C++ Data Structures",
      "C++ Date & Time",
      "C++ Templates",
      "C++ Preprocessor",
      "C++ Signal Handling",
      "C++ Multithreading",
    ],
  },
  {
    title: "STL Library",
    items: [
      "STL Introduction",
      "STL Vectors",
      "STL Lists",
      "STL Maps",
      "STL Sets",
      "STL Algorithms",
      "STL Iterators",
      "STL Strings",
    ],
  },
  {
    title: "Resources",
    items: [
      "C++ Examples",
      "C++ Compiler",
      "C++ Quiz",
      "C++ Exercises",
      "C++ Reference",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeHelloWorld = `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World! 👋" << endl;
    return 0;
}`;

const codeVariables = `#include <iostream>
using namespace std;

int main() {
    // Variable declaration and initialization
    int age = 25;
    double price = 19.99;
    char grade = 'A';
    string name = "Alice";
    bool isStudent = true;
    
    // Output variables
    cout << "Name: " << name << endl;
    cout << "Age: " << age << endl;
    cout << "Price: $" << price << endl;
    cout << "Grade: " << grade << endl;
    cout << "Is Student: " << isStudent << endl;
    
    return 0;
}`;

const codeConditionals = `#include <iostream>
using namespace std;

int main() {
    int score = 85;
    
    // If-else statement
    if (score >= 90) {
        cout << "Grade: A" << endl;
    } else if (score >= 80) {
        cout << "Grade: B" << endl;
    } else if (score >= 70) {
        cout << "Grade: C" << endl;
    } else {
        cout << "Grade: F" << endl;
    }
    
    // Switch statement
    char grade = 'B';
    switch(grade) {
        case 'A':
            cout << "Excellent!" << endl;
            break;
        case 'B':
            cout << "Good job!" << endl;
            break;
        case 'C':
            cout << "Fair" << endl;
            break;
        default:
            cout << "Try harder!" << endl;
    }
    
    return 0;
}`;

const codeLoops = `#include <iostream>
using namespace std;

int main() {
    // For loop
    cout << "For loop: ";
    for (int i = 0; i < 5; i++) {
        cout << i << " ";
    }
    cout << endl;
    
    // While loop
    cout << "While loop: ";
    int j = 0;
    while (j < 5) {
        cout << j << " ";
        j++;
    }
    cout << endl;
    
    // Do-while loop
    cout << "Do-while loop: ";
    int k = 0;
    do {
        cout << k << " ";
        k++;
    } while (k < 5);
    cout << endl;
    
    // For-each loop (C++11)
    int arr[] = {10, 20, 30, 40, 50};
    cout << "Array elements: ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
    
    return 0;
}`;

const codeFunctions = `#include <iostream>
using namespace std;

// Function declaration
int add(int a, int b);
void greet(string name);
int factorial(int n);

int main() {
    // Function calls
    int sum = add(5, 3);
    cout << "Sum: " << sum << endl;
    
    greet("Alice");
    
    int fact = factorial(5);
    cout << "Factorial of 5: " << fact << endl;
    
    return 0;
}

// Function definition
int add(int a, int b) {
    return a + b;
}

void greet(string name) {
    cout << "Hello, " << name << "!" << endl;
}

// Recursive function
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`;

const codeClasses = `#include <iostream>
using namespace std;

// Class definition
class Student {
private:
    string name;
    int age;
    double gpa;
    
public:
    // Constructor
    Student(string n, int a, double g) {
        name = n;
        age = a;
        gpa = g;
    }
    
    // Getter methods
    string getName() { return name; }
    int getAge() { return age; }
    double getGPA() { return gpa; }
    
    // Setter methods
    void setName(string n) { name = n; }
    void setAge(int a) { 
        if (a > 0) age = a;
    }
    
    // Method
    void display() {
        cout << "Name: " << name << endl;
        cout << "Age: " << age << endl;
        cout << "GPA: " << gpa << endl;
    }
};

int main() {
    // Create object
    Student student1("Alice", 20, 3.8);
    
    // Call methods
    student1.display();
    
    // Modify using setter
    student1.setAge(21);
    cout << "Updated age: " << student1.getAge() << endl;
    
    return 0;
}`;

const codeInheritance = `#include <iostream>
using namespace std;

// Base class
class Animal {
protected:
    string name;
    
public:
    Animal(string n) : name(n) {}
    
    void eat() {
        cout << name << " is eating..." << endl;
    }
    
    void sleep() {
        cout << name << " is sleeping..." << endl;
    }
};

// Derived class
class Dog : public Animal {
private:
    string breed;
    
public:
    Dog(string n, string b) : Animal(n), breed(b) {}
    
    void bark() {
        cout << name << " says: Woof! Woof!" << endl;
    }
    
    void display() {
        cout << "Name: " << name << ", Breed: " << breed << endl;
    }
};

// Another derived class
class Cat : public Animal {
public:
    Cat(string n) : Animal(n) {}
    
    void meow() {
        cout << name << " says: Meow!" << endl;
    }
};

int main() {
    Dog myDog("Buddy", "Golden Retriever");
    Cat myCat("Whiskers");
    
    myDog.display();
    myDog.eat();
    myDog.bark();
    
    myCat.eat();
    myCat.meow();
    
    return 0;
}`;

const codePointers = `#include <iostream>
using namespace std;

int main() {
    // Basic pointers
    int number = 42;
    int* ptr = &number;  // ptr stores address of number
    
    cout << "Value of number: " << number << endl;
    cout << "Address of number: " << &number << endl;
    cout << "Value of ptr (address): " << ptr << endl;
    cout << "Value pointed by ptr: " << *ptr << endl;
    
    // Changing value through pointer
    *ptr = 100;
    cout << "New value of number: " << number << endl;
    
    // Dynamic memory allocation
    int* arr = new int[5];
    for (int i = 0; i < 5; i++) {
        arr[i] = i * 10;
    }
    
    cout << "Array values: ";
    for (int i = 0; i < 5; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
    
    // Don't forget to free memory!
    delete[] arr;
    
    return 0;
}`;

const codeVectors = `#include <iostream>
#include <vector>
using namespace std;

int main() {
    // Creating vectors
    vector<int> numbers;
    vector<string> names = {"Alice", "Bob", "Charlie"};
    
    // Adding elements
    numbers.push_back(10);
    numbers.push_back(20);
    numbers.push_back(30);
    
    // Accessing elements
    cout << "First element: " << numbers[0] << endl;
    cout << "Second element: " << numbers.at(1) << endl;
    
    // Iterating
    cout << "Numbers: ";
    for (int num : numbers) {
        cout << num << " ";
    }
    cout << endl;
    
    cout << "Names: ";
    for (const string& name : names) {
        cout << name << " ";
    }
    cout << endl;
    
    // Vector methods
    cout << "Vector size: " << numbers.size() << endl;
    cout << "Vector capacity: " << numbers.capacity() << endl;
    
    // Remove last element
    numbers.pop_back();
    cout << "After pop_back, size: " << numbers.size() << endl;
    
    // Check if empty
    if (numbers.empty()) {
        cout << "Vector is empty" << endl;
    } else {
        cout << "Vector is not empty" << endl;
    }
    
    return 0;
}`;

const codeException = `#include <iostream>
using namespace std;

double divide(double a, double b) {
    if (b == 0) {
        throw runtime_error("Division by zero error!");
    }
    return a / b;
}

int main() {
    double num1, num2;
    
    cout << "Enter two numbers: ";
    cin >> num1 >> num2;
    
    try {
        double result = divide(num1, num2);
        cout << "Result: " << result << endl;
    }
    catch (const exception& e) {
        cout << "Error: " << e.what() << endl;
    }
    
    // Multiple catch blocks
    try {
        int* arr = new int[1000000000000];  // May throw bad_alloc
        delete[] arr;
    }
    catch (const bad_alloc& e) {
        cout << "Memory allocation failed: " << e.what() << endl;
    }
    catch (const exception& e) {
        cout << "General exception: " << e.what() << endl;
    }
    
    return 0;
}`;

// ─── Reusable Sub-components ──────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span
        className="w-2 h-8 mr-3 rounded shrink-0"
        style={{ backgroundColor: ACCENT }}
      />
      {children}
    </h2>
  );
}

function CodeBlock({
  id,
  code,
  label = "Example",
  showTryIt = true,
  copiedId,
  onCopy,
}: {
  id: string;
  code: string;
  label?: string;
  showTryIt?: boolean;
  copiedId: string | null;
  onCopy: (code: string, id: string) => void;
}) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onCopy(code, id)}
          className="h-8 text-gray-700 hover:text-gray-900"
        >
          {copiedId === id ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
      <div
        className="bg-white p-4 sm:p-6 overflow-x-auto"
        style={{ borderLeft: `4px solid ${ACCENT}` }}
      >
        <pre className="text-xs sm:text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>
      {showTryIt && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80"
            style={{ backgroundColor: ACCENT }}
          >
            <Play className="w-4 h-4 mr-2" />
            Try it Yourself »
          </Button>
        </div>
      )}
    </div>
  );
}

function TipBox({
  emoji = "💡",
  title = "Tip",
  color = "yellow",
  children,
}: {
  emoji?: string;
  title?: string;
  color?: "yellow" | "blue" | "green" | "red";
  children: React.ReactNode;
}) {
  const map = {
    yellow: { bg: "bg-[#ffffcc]", border: "border-[#ffeb3b]" },
    blue:   { bg: "bg-[#eef4fb]", border: "border-[#3776ab]" },
    green:  { bg: "bg-[#f0f9eb]", border: "border-[#6db33f]" },
    red:    { bg: "bg-[#fff0f0]", border: "border-[#e53e3e]" },
  };
  const s = map[color];
  return (
    <div className={`${s.bg} border-l-4 ${s.border} p-4 rounded my-6`}>
      <p className="text-sm m-0 text-gray-800">
        <strong>
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

function ExplainTable({
  rows,
}: {
  rows: { concept: string; explanation: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        📚 Key Concepts Explained
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ concept, explanation }) => (
          <div
            key={concept}
            className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start">
              {concept}
            </code>
            <span className="text-sm text-gray-600">→ {explanation}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const CppIntroPage = () => {
  const [activeItem, setActiveItem] = useState("C++ Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cbp = { copiedId, onCopy: handleCopy };

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">

        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ───────────────────────────────────────────────────────── */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={(item) => setActiveItem(item)}
          title="C++ Tutorial"
          icon={<Code className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#00599C]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed bottom-6 right-6 lg:hidden z-50 p-3 text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          style={{ backgroundColor: ACCENT }}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        {/* ── Main Content ──────────────────────────────────────────────────── */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>C++</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                C++ HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Next Topic
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                C++ Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                A powerful, high-performance language for systems programming, game development, and more
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Power, Performance, and Control — All in One Language!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    C++ is a cross-platform language that gives programmers fine-grained control over
                    system resources and memory. It's used to build operating systems, game engines,
                    database systems, and performance-critical applications. If you want to understand
                    how computers really work, C++ is the perfect language to learn!
                  </p>
                </div>
              </div>

              {/* ── What is C++ ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is C++? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">C++</strong> is a cross-platform, high-performance
                    programming language created by Bjarne Stroustrup as an extension of the C language.
                    It gives programmers a high level of control over system resources and memory.
                  </p>
                  <p>
                    C++ is widely used for developing <strong className="text-gray-900">operating systems</strong>,
                    <strong className="text-gray-900"> game engines</strong>,{" "}
                    <strong className="text-gray-900">database systems</strong>,{" "}
                    <strong className="text-gray-900">web browsers</strong>, and{" "}
                    <strong className="text-gray-900">financial trading systems</strong> where performance
                    is critical.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏎️</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    If programming languages were vehicles: Python is like an automatic transmission car
                    (easy to drive, handles details for you). C++ is like a manual transmission race car
                    (more control, better performance, but requires more skill to operate efficiently).
                    Both get you where you need to go, but C++ gives you ultimate control!
                  </p>
                </div>
              </section>

              {/* ── Why C++ ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Learn C++? 🚀</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "⚡", title: "High Performance", desc: "Compiled language with zero-cost abstractions. Perfect for performance-critical applications.", border: "border-blue-400" },
                    { emoji: "🎮", title: "Game Development", desc: "Industry standard for game engines (Unreal Engine, Unity C++ backend).", border: "border-green-500" },
                    { emoji: "🔧", title: "System Programming", desc: "Used to build operating systems, drivers, and embedded systems.", border: "border-yellow-400" },
                    { emoji: "📊", title: "High-Frequency Trading", desc: "Millions of transactions per second require C++ speed.", border: "border-red-400" },
                    { emoji: "🎯", title: "Fine-Grained Control", desc: "Direct memory management with pointers and manual allocation.", border: "border-purple-400" },
                    { emoji: "💼", title: "High Salaries", desc: "C++ developers are in high demand and well-compensated.", border: "border-orange-400" },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-4 sm:p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-2xl sm:text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-sm sm:text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── C++ vs Other Languages ────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>C++ vs Other Languages 🔍</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Language", "Speed", "Memory Control", "Use Case", "Learning Curve"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["C++", "⚡⚡⚡⚡⚡", "Manual", "Systems, Games, Trading", "Steep"],
                        ["Python", "⚡⚡", "Automatic", "Data Science, Web, Scripts", "Easy"],
                        ["Java", "⚡⚡⚡", "Automatic (GC)", "Enterprise, Android", "Moderate"],
                        ["Rust", "⚡⚡⚡⚡", "Manual (Safe)", "Systems, WebAssembly", "Steep"],
                        ["Go", "⚡⚡⚡", "Automatic (GC)", "Cloud, Microservices", "Easy"],
                      ].map(([lang, speed, memory, use, curve]) => (
                        <tr key={lang} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900">{lang}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{speed}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{memory}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{use}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{curve}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Getting Started ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Getting Started with C++ 🚀</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  A simple C++ program consists of:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {[
                    { item: "#include <iostream>", desc: "Include the input/output stream library" },
                    { item: "using namespace std;", desc: "Use the standard namespace (optional but convenient)" },
                    { item: "int main()", desc: "The main function — program execution starts here" },
                    { item: "cout << ...", desc: "Output text to the console" },
                    { item: "return 0;", desc: "Return 0 to indicate successful execution" },
                  ].map(({ item, desc }) => (
                    <div
                      key={item}
                      className="p-3 rounded-lg bg-gray-50 border border-gray-200"
                    >
                      <code className="text-xs font-mono font-bold text-gray-900 block mb-1">{item}</code>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>

                <CodeBlock id="helloworld" code={codeHelloWorld} label="Hello World Program" {...cbp} />

                <ExplainTable
                  rows={[
                    { concept: "#include", explanation: "Preprocessor directive that includes header files" },
                    { concept: "iostream", explanation: "Header file for input/output operations (cin, cout)" },
                    { concept: "main()", explanation: "Entry point of every C++ program" },
                    { concept: "cout", explanation: "Character output stream (console output)" },
                    { concept: "endl", explanation: "End line — inserts newline and flushes stream" },
                    { concept: "return 0;", explanation: "Indicates successful program termination" },
                  ]}
                />
              </section>

              {/* ── Variables and Data Types ──────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Variables and Data Types 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C++ is a <strong className="text-gray-900">statically-typed</strong> language, meaning
                  you must declare the type of each variable before using it.
                </p>

                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Data Type", "Size", "Range", "Example"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["int", "4 bytes", "-2B to 2B", "int age = 25;"],
                        ["double", "8 bytes", "±1.7e±308", "double price = 19.99;"],
                        ["float", "4 bytes", "±3.4e±38", "float temp = 98.6f;"],
                        ["char", "1 byte", "ASCII 0-255", "char grade = 'A';"],
                        ["bool", "1 byte", "true/false", "bool isValid = true;"],
                        ["string", "Variable", "Any text", 'string name = "Alice";'],
                      ].map(([type, size, range, example]) => (
                        <tr key={type} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs" style={{ color: ACCENT }}>{type}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{size}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs">{range}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-600">{example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <CodeBlock id="variables" code={codeVariables} label="Variables Example" {...cbp} />
              </section>

              {/* ── Control Flow ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Control Flow (if, else, switch) 🔀</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C++ provides standard control flow statements to make decisions and repeat actions.
                </p>

                <CodeBlock id="conditionals" code={codeConditionals} label="Conditional Statements" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                  {[
                    { op: "if", use: "Execute code if condition is true" },
                    { op: "else", use: "Execute code if condition is false" },
                    { op: "else if", use: "Check multiple conditions" },
                    { op: "switch", use: "Select one of many code blocks to execute" },
                    { op: "break", use: "Exit a switch or loop" },
                    { op: "default", use: "Default case in switch (like else)" },
                  ].map(({ op, use }) => (
                    <div key={op} className="flex items-start gap-2 p-2">
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900">{op}</code>
                      <span className="text-xs text-gray-600">→ {use}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Loops ─────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Loops in C++ 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Loops allow you to execute a block of code multiple times. C++ supports several
                  types of loops:
                </p>

                <CodeBlock id="loops" code={codeLoops} label="Loop Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                  {[
                    { loop: "for", best: "When you know how many iterations" },
                    { loop: "while", best: "When condition determines loop, may not run" },
                    { loop: "do-while", best: "When loop must run at least once" },
                    { loop: "for-each", best: "Iterating over arrays/collections (C++11+)" },
                  ].map(({ loop, best }) => (
                    <div
                      key={loop}
                      className="p-3 rounded-lg bg-gray-50 border border-gray-200"
                    >
                      <code className="text-xs font-mono font-bold text-gray-900 block mb-1">{loop}</code>
                      <p className="text-xs text-gray-600 m-0">Best for: {best}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="💡" title="Pro Tip" color="blue">
                  The <strong>for-each loop</strong> (C++11 and later) is the safest and most readable
                  way to iterate through arrays and containers when you don't need the index.
                </TipBox>
              </section>

              {/* ── Functions ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Functions — Reusable Code 🔧</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Functions help you organize code into reusable blocks. C++ requires you to either
                  define functions before using them or use <strong className="text-gray-900">function prototypes</strong>.
                </p>

                <CodeBlock id="functions" code={codeFunctions} label="Functions Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { concept: "Function Declaration", explanation: "Tells compiler about function's name, return type, and parameters" },
                    { concept: "Function Definition", explanation: "Contains the actual code of the function" },
                    { concept: "Parameters", explanation: "Values passed to the function" },
                    { concept: "Return Type", explanation: "Type of value the function returns (void if nothing)" },
                    { concept: "Recursion", explanation: "When a function calls itself" },
                  ]}
                />
              </section>

              {/* ── Object-Oriented Programming ───────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Object-Oriented Programming (OOP) 🏗️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C++ is a multi-paradigm language that fully supports Object-Oriented Programming
                  with classes, inheritance, polymorphism, and encapsulation.
                </p>

                <CodeBlock id="classes" code={codeClasses} label="Classes and Objects" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                  {[
                    { concept: "Encapsulation", desc: "Bundling data and methods that operate on that data" },
                    { concept: "Inheritance", desc: "Creating new classes from existing ones" },
                    { concept: "Polymorphism", desc: "Same interface, different implementations" },
                    { concept: "Abstraction", desc: "Hiding complex implementation details" },
                  ].map(({ concept, desc }) => (
                    <div
                      key={concept}
                      className="p-3 rounded-lg bg-gray-50 border border-gray-200"
                    >
                      <p className="font-bold text-gray-900 text-sm mb-1">{concept}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>

                <CodeBlock id="inheritance" code={codeInheritance} label="Inheritance Example" {...cbp} />
              </section>

              {/* ── Pointers and Memory ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Pointers and Memory Management 📍</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  One of C++'s most powerful features is direct memory access through pointers.
                  However, with great power comes great responsibility — always manage memory carefully!
                </p>

                <CodeBlock id="pointers" code={codePointers} label="Pointers Example" {...cbp} />

                <TipBox emoji="⚠️" title="Memory Management Warning" color="red">
                  Every <code className="bg-gray-200 px-1 rounded">new</code> must be matched with a{" "}
                  <code className="bg-gray-200 px-1 rounded">delete</code>. Every{" "}
                  <code className="bg-gray-200 px-1 rounded">new[]</code> must be matched with{" "}
                  <code className="bg-gray-200 px-1 rounded">delete[]</code>. Unmatched allocations
                  cause <strong>memory leaks</strong> — a common C++ pitfall!
                </TipBox>
              </section>

              {/* ── STL (Standard Template Library) ───────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>STL — Standard Template Library 📚</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  The STL provides powerful, reusable, and efficient data structures and algorithms.
                  Using STL can dramatically improve your productivity and code quality.
                </p>

                <CodeBlock id="vectors" code={codeVectors} label="Vector Example" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                  {[
                    { container: "vector", desc: "Dynamic array (most commonly used)" },
                    { container: "list", desc: "Doubly-linked list" },
                    { container: "map", desc: "Key-value pairs (ordered)" },
                    { container: "unordered_map", desc: "Hash table (faster lookups)" },
                    { container: "set", desc: "Unique, sorted elements" },
                    { container: "stack", desc: "LIFO (Last-In-First-Out)" },
                    { container: "queue", desc: "FIFO (First-In-First-Out)" },
                    { container: "priority_queue", desc: "Largest element on top" },
                  ].map(({ container, desc }) => (
                    <div
                      key={container}
                      className="flex items-start gap-2 p-2 border-b border-gray-100"
                    >
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900">{container}</code>
                      <span className="text-xs text-gray-600">→ {desc}</span>
                    </div>
                  ))}
                </div>

                <TipBox emoji="📖" title="STL Best Practices" color="green">
                  <strong>Prefer STL containers over raw arrays</strong> — they're safer, more flexible,
                  and come with built-in bounds checking (if you use .at() instead of []).
                  Modern C++ code should rarely use raw pointers or arrays!
                </TipBox>
              </section>

              {/* ── Exception Handling ────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Exception Handling ❌</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C++ provides exception handling to manage runtime errors gracefully,
                  preventing crashes and allowing clean error recovery.
                </p>

                <CodeBlock id="exception" code={codeException} label="Exception Handling" {...cbp} />
              </section>

              {/* ── C++ Versions Evolution ────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>C++ Evolution: C++11, C++14, C++17, C++20 📅</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Modern C++ has evolved significantly. If you're learning C++, focus on
                  <strong className="text-gray-900"> C++11 and later</strong> — they introduced features
                  that make C++ safer and more expressive.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { version: "C++11", features: "auto keyword, range-based for, smart pointers, lambda expressions, move semantics", color: "border-blue-400" },
                    { version: "C++14", features: "Generic lambdas, variable templates, digit separators", color: "border-green-400" },
                    { version: "C++17", features: "Structured bindings, if/switch initializers, filesystem library, std::optional", color: "border-yellow-400" },
                    { version: "C++20", features: "Concepts, ranges, coroutines, modules, std::span, three-way comparison", color: "border-red-400" },
                  ].map(({ version, features, color }) => (
                    <div
                      key={version}
                      className={`p-3 sm:p-4 rounded-lg border-l-4 ${color} bg-gray-50`}
                    >
                      <p className="font-bold text-gray-900 text-sm mb-2">{version}</p>
                      <p className="text-xs text-gray-600 m-0">{features}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Popular Compilers ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Popular C++ Compilers 🛠️</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "GCC/G++", platform: "Linux, macOS, Windows (MinGW)", desc: "GNU Compiler Collection — open-source, widely used", color: "border-blue-400" },
                    { name: "Clang", platform: "macOS, Linux, Windows", desc: "LLVM-based compiler — fast compilation, great error messages", color: "border-green-400" },
                    { name: "MSVC", platform: "Windows", desc: "Microsoft Visual C++ — integrates with Visual Studio", color: "border-yellow-400" },
                    { name: "Intel C++", platform: "Cross-platform", desc: "Optimized for Intel processors", color: "border-red-400" },
                  ].map(({ name, platform, desc, color }) => (
                    <div
                      key={name}
                      className={`p-3 sm:p-4 rounded-lg border-l-4 ${color} bg-gray-50`}
                    >
                      <p className="font-bold text-gray-900 text-sm mb-1">{name}</p>
                      <p className="text-xs text-gray-600 mb-1">{platform}</p>
                      <p className="text-xs text-gray-500">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Quick Reference Cheat Sheet ───────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Concept", "Syntax", "Example"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["If Statement", "if (condition) { }", "if (x > 0) { cout << x; }"],
                        ["For Loop", "for (init; cond; inc) { }", "for (int i = 0; i < 10; i++) { }"],
                        ["While Loop", "while (condition) { }", "while (x < 10) { x++; }"],
                        ["Function", "returnType name(params) { }", "int add(int a, int b) { return a+b; }"],
                        ["Class", "class Name { public: ... };", "class Dog { public: void bark(); };"],
                        ["Vector", "#include <vector>", "vector<int> v = {1, 2, 3};"],
                        ["Pointer", "type* ptr = &var;", "int* ptr = &num; *ptr = 42;"],
                        ["Dynamic Memory", "new / delete", "int* arr = new int[10]; delete[] arr;"],
                      ].map(([concept, syntax, example]) => (
                        <tr key={concept} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{concept}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-700">{syntax}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-500">{example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-4 sm:p-6"
                  style={{ backgroundColor: "#fff8ee", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "C++ was originally called 'C with Classes' before being renamed in 1983.",
                      "Most operating systems (Windows, macOS, Linux) are written largely in C++.",
                      "Adobe Photoshop, Illustrator, and InDesign are all written in C++.",
                      "The Google Chrome and Firefox browsers are built with C++.",
                      "C++ is the 4th most popular programming language according to the TIOBE index.",
                      "C++ has influenced many languages including Java, C#, and Rust.",
                      "The C++ standard committee meets regularly to add new features every 3 years.",
                      "C++ templates are Turing-complete — they can perform computation at compile-time!",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span className="mr-2 font-bold shrink-0" style={{ color: ACCENT }}>✓</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ── Bottom Navigation ────────────────────────────────────────── */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  C++ HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Terminal className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Try C++ Online (Compiler Explorer)
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Use online compilers like Compiler Explorer or Replit to experiment with
                    C++ code instantly — no installation required. Perfect for learning!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Online Compiler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Learn Modern C++
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Focus on C++11 and newer features — they make C++ safer and more productive.
                    Check out cppreference.com for the definitive C++ reference.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Read C++ Reference
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

            </article>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CppIntroPage;