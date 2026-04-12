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
  Worm,

} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#3776ab";   // Python blue
const ACCENT2 = "#ffd43b";  // Python yellow

// ─── Sidebar Data ─────────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Python Basics",
    items: [
      "Python HOME",
      "Python Introduction",
      "Why Learn Python?",
      "Install Python",
      "VS Code Setup",
      "Python First Program",
      "Python Syntax",
      "Comments",
      "Variables",
      "Data Types",
      "Type Casting",
      "User Input",
      "Operators"
    ],
  },

  {
    title: "Python Core Concepts",
    items: [
      "Strings",
      "String Methods",
      "Numbers",
      "Booleans",
      "If Else",
      "While Loop",
      "For Loop",
      "Break Continue",
      "Range Function"
    ],
  },

  {
    title: "Python Data Structures",
    items: [
      "Lists",
      "List Methods",
      "Tuples",
      "Sets",
      "Dictionaries",
      "Dictionary Methods",
      "List Comprehension"
    ],
  },

  {
    title: "Functions in Python",
    items: [
      "Functions Basics",
      "Parameters",
      "Return Statement",
      "Default Arguments",
      "Keyword Arguments",
      "Lambda Functions",
      "Recursion",
      "Scope"
    ],
  },

  {
    title: "OOP in Python",
    items: [
      "Classes and Objects",
      "Constructor (__init__)",
      "Methods",
      "Inheritance",
      "Polymorphism",
      "Encapsulation",
      "Abstraction"
    ],
  },

  {
    title: "File Handling",
    items: [
      "Open Files",
      "Read Files",
      "Write Files",
      "Append Files",
      "Delete Files",
      "with Statement"
    ],
  },

  {
    title: "Modules & Libraries",
    items: [
      "Modules",
      "PIP",
      "Math Module",
      "Datetime Module",
      "Random Module",
      "JSON",
      "RegEx"
    ],
  },

  {
    title: "Advanced Python",
    items: [
      "Iterators",
      "Generators",
      "Decorators",
      "Exception Handling",
      "Try Except",
      "Map Filter Reduce"
    ],
  },

  {
    title: "Popular Python Libraries",
    items: [
      "NumPy Tutorial",
      "Pandas Tutorial",
      "Matplotlib Tutorial",
      "SciPy Tutorial",
      "Requests Tutorial",
      "Django Tutorial",
      "Flask Tutorial"
    ],
  },

  {
    title: "Python Projects",
    items: [
      "Calculator",
      "Todo App",
      "Password Generator",
      "Weather App",
      "Quiz App",
      "Expense Tracker",
      "Web Scraper"
    ],
  },

  {
    title: "Python Interview Preparation",
    items: [
      "Python Interview Questions",
      "OOP Questions",
      "List vs Tuple",
      "Dictionary Questions",
      "Lambda Questions",
      "Exception Handling Questions",
      "Coding Challenges"
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeHello = `print("Hello, World!")`;

const codeVariables = `# Python infers the type automatically
name    = "Python"
version = 3.12
is_easy = True
year    = 1991

print(f"{name} {version} — easy: {is_easy}")
# Output: Python 3.12 — easy: True`;

const codeCollections = `# List  – ordered, mutable
fruits = ["apple", "banana", "cherry"]
fruits.append("mango")
print(fruits[0])   # apple

# Dictionary  – key-value pairs
person = {"name": "Alice", "age": 30}
print(person["name"])   # Alice

# Tuple  – ordered, immutable
coords = (10.5, 20.3)

# Set  – unordered, unique values
unique = {1, 2, 2, 3}   # {1, 2, 3}`;

const codeFunction = `# Regular function
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Bob"))           # Hello, Bob!
print(greet("Alice", "Hi"))   # Hi, Alice!

# Lambda (anonymous function)
square = lambda x: x ** 2
print(square(5))   # 25

# List comprehension
squares = [x ** 2 for x in range(1, 6)]
print(squares)   # [1, 4, 9, 16, 25]`;

const codeOOP = `class Animal:
    def __init__(self, name: str):
        self.name = name

    def speak(self) -> str:
        return "..."

class Dog(Animal):
    def speak(self) -> str:
        return f"{self.name} says: Woof!"

class Cat(Animal):
    def speak(self) -> str:
        return f"{self.name} says: Meow!"

# Polymorphism in action
animals = [Dog("Rex"), Cat("Whiskers")]
for animal in animals:
    print(animal.speak())`;

const codeException = `try:
    number = int(input("Enter a number: "))
    result = 100 / number
    print(f"Result: {result}")
except ValueError:
    print("That's not a valid number!")
except ZeroDivisionError:
    print("Cannot divide by zero!")
finally:
    print("Execution complete.")`;

// ─── Sub-components ───────────────────────────────────────────────────────────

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
      {/* Header */}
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

      {/* Code body */}
      <div
        className="bg-white p-6 overflow-x-auto"
        style={{ borderLeft: `4px solid ${ACCENT}` }}
      >
        <pre className="text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Footer */}
      {showTryIt && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-90"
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

// ─── Page ─────────────────────────────────────────────────────────────────────

const PythonIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Python Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const codeBlockProps = { copiedId, onCopy: handleCopy };

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={(item) => setActiveItem(item)}
          title="Python Tutorial"
          icon={<Worm className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#3776ab]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-14 lg:hidden z-50 p-3 text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          style={{ backgroundColor: ACCENT }}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        {/* ── Main Content ──────────────────────────────────────────────────── */}
      <main className="flex-1 w-full max-w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)] overflow-x-hidden">   <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-4 h-4 shrink-0" />
              <span>Python</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-90"
                style={{ backgroundColor: ACCENT }}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Python HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-90"
                style={{ backgroundColor: ACCENT }}
              >
                Next Topic
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">
                Python Introduction
              </h1>

              {/* Python logo pill */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                style={{ backgroundColor: ACCENT2, color: "#1a1a1a" }}
              >
                <Worm className="w-4 h-4" style={{ color: ACCENT }} />
                Python 3.12 · Latest Stable Release
              </div>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> This page gives an overview of
                  Python. Topics like file handling, modules, and OOP are
                  covered in later chapters.
                </p>
              </div>

              {/* ── What is Python ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Python?</SectionHeading>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Python is a{" "}
                    <strong className="text-gray-900">
                      high-level, interpreted, general-purpose
                    </strong>{" "}
                    programming language. Its design philosophy emphasises{" "}
                    <strong className="text-gray-900">
                      code readability
                    </strong>{" "}
                    with the use of significant indentation.
                  </p>
                  <p>
                    Python is{" "}
                    <strong className="text-gray-900">
                      dynamically typed
                    </strong>{" "}
                    and{" "}
                    <strong className="text-gray-900">
                      garbage-collected
                    </strong>
                    . It supports multiple programming paradigms — procedural,
                    object-oriented, and functional.
                  </p>
                  <p>
                    Python consistently ranks as the{" "}
                    <strong className="text-gray-900">
                      #1 most popular programming language
                    </strong>{" "}
                    in the world (TIOBE Index, Stack Overflow Survey) — making
                    it the best first language to learn.
                  </p>
                </div>
              </section>

              {/* ── Why Python ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Learn Python?</SectionHeading>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    {
                      emoji: "🤖",
                      title: "AI & Machine Learning",
                      desc: "TensorFlow, PyTorch, and scikit-learn are all Python-first.",
                      border: "border-purple-400",
                    },
                    {
                      emoji: "🌐",
                      title: "Web Development",
                      desc: "Django and FastAPI power production apps at Instagram and Netflix.",
                      border: "border-blue-400",
                    },
                    {
                      emoji: "📊",
                      title: "Data Science",
                      desc: "NumPy, Pandas, and Matplotlib make data analysis effortless.",
                      border: "border-yellow-400",
                    },
                    {
                      emoji: "⚙️",
                      title: "Automation",
                      desc: "Script anything — file management, web scraping, task scheduling.",
                      border: "border-green-500",
                    },
                    {
                      emoji: "🔰",
                      title: "Beginner Friendly",
                      desc: "Clean syntax that reads almost like plain English.",
                      border: "border-orange-400",
                    },
                    {
                      emoji: "📦",
                      title: "Huge Ecosystem",
                      desc: "Over 500,000 packages on PyPI for nearly every use case.",
                      border: "border-red-400",
                    },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-sm text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Hello World ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Your First Python Program</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Python needs no boilerplate — a single line is a complete,
                  runnable program:
                </p>
                <CodeBlock id="hello" code={codeHello} {...codeBlockProps} />
                <div
                  className="border-l-4 p-4 rounded my-6"
                  style={{ backgroundColor: "#eef4fb", borderColor: ACCENT }}
                >
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> Save the file as{" "}
                    <code className="bg-gray-200 px-1 rounded">hello.py</code>{" "}
                    and run it with{" "}
                    <code className="bg-gray-200 px-1 rounded">
                      python hello.py
                    </code>{" "}
                    in your terminal.
                  </p>
                </div>
              </section>

              {/* ── Variables ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Variables &amp; Data Types</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Python is{" "}
                  <strong className="text-gray-900">dynamically typed</strong> —
                  you never declare a type; Python infers it at runtime. The
                  main built-in types are:
                </p>

                {/* Types table */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-sm min-w-[420px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Type", "Example", "Description"].map((h) => (
                          <th
                            key={h}
                            className="text-left px-4 py-3 font-bold text-gray-900"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["int", "42", "Integer numbers"],
                        ["float", "3.14", "Decimal numbers"],
                        ["str", '"Hello"', "Text strings"],
                        ["bool", "True / False", "Boolean values"],
                        ["list", "[1, 2, 3]", "Ordered, mutable sequence"],
                        ["tuple", "(1, 2, 3)", "Ordered, immutable sequence"],
                        ["dict", '{"key": "val"}', "Key-value pairs"],
                        ["set", "{1, 2, 3}", "Unordered unique values"],
                        ["NoneType", "None", "Absence of a value"],
                      ].map(([type, ex, desc]) => (
                        <tr key={type} className="bg-white hover:bg-gray-50">
                          <td
                            className="px-4 py-3 font-mono font-semibold"
                            style={{ color: ACCENT }}
                          >
                            {type}
                          </td>
                          <td className="px-4 py-3 font-mono text-gray-700 text-xs">
                            {ex}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <CodeBlock
                  id="variables"
                  code={codeVariables}
                  {...codeBlockProps}
                />
              </section>

              {/* ── Collections ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Collections</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Python has four built-in collection types, each with distinct
                  properties:
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {[
                    {
                      name: "List",
                      syntax: "[ ]",
                      props: ["Ordered", "Mutable", "Allows duplicates"],
                      color: "bg-blue-50 border-blue-400",
                    },
                    {
                      name: "Tuple",
                      syntax: "( )",
                      props: ["Ordered", "Immutable", "Allows duplicates"],
                      color: "bg-yellow-50 border-yellow-400",
                    },
                    {
                      name: "Set",
                      syntax: "{ }",
                      props: ["Unordered", "Mutable", "No duplicates"],
                      color: "bg-green-50 border-green-400",
                    },
                    {
                      name: "Dictionary",
                      syntax: "{ key: val }",
                      props: ["Ordered*", "Mutable", "No duplicate keys"],
                      color: "bg-purple-50 border-purple-400",
                    },
                  ].map(({ name, syntax, props, color }) => (
                    <div
                      key={name}
                      className={`p-4 rounded-lg border-l-4 ${color}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-gray-900">{name}</span>
                        <code className="bg-white px-2 py-0.5 rounded text-xs border border-gray-200 text-gray-700">
                          {syntax}
                        </code>
                      </div>
                      <ul className="space-y-1">
                        {props.map((p) => (
                          <li
                            key={p}
                            className="text-xs text-gray-600 flex items-center gap-1"
                          >
                            <span
                              className="font-bold"
                              style={{ color: ACCENT }}
                            >
                              ✓
                            </span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <CodeBlock
                  id="collections"
                  code={codeCollections}
                  {...codeBlockProps}
                />
                <p className="text-xs text-gray-500 mt-2">
                  * Dictionaries maintain insertion order since Python 3.7+.
                </p>
              </section>

              {/* ── Functions ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Functions, Lambda &amp; Comprehensions
                </SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Functions are defined with the{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    def
                  </code>{" "}
                  keyword. Python also supports{" "}
                  <strong className="text-gray-900">lambda functions</strong>{" "}
                  (anonymous, one-line) and the powerful{" "}
                  <strong className="text-gray-900">
                    list comprehension
                  </strong>{" "}
                  syntax:
                </p>
                <CodeBlock
                  id="function"
                  code={codeFunction}
                  {...codeBlockProps}
                />
              </section>

              {/* ── OOP ─────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Classes &amp; Inheritance</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Python is fully object-oriented. Classes are defined with the{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    class
                  </code>{" "}
                  keyword, and inheritance is expressed by passing the parent
                  class in parentheses:
                </p>
                <CodeBlock id="oop" code={codeOOP} {...codeBlockProps} />
              </section>

              {/* ── Exception Handling ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Exception Handling</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Use{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    try / except / finally
                  </code>{" "}
                  to catch and handle runtime errors gracefully:
                </p>
                <CodeBlock
                  id="exception"
                  code={codeException}
                  {...codeBlockProps}
                />
                <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Note:</strong> You can catch multiple exception
                    types in separate{" "}
                    <code className="bg-gray-100 px-1 rounded">except</code>{" "}
                    blocks, or use a bare{" "}
                    <code className="bg-gray-100 px-1 rounded">except</code>{" "}
                    as a catch-all (not recommended).
                  </p>
                </div>
              </section>

              {/* ── Python vs Others ────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Python vs JavaScript vs Java
                </SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-sm min-w-[520px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Feature", "Python", "JavaScript", "Java"].map(
                          (h) => (
                            <th
                              key={h}
                              className="text-left px-4 py-3 font-bold text-gray-900"
                            >
                              {h}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Typing", "Dynamic", "Dynamic", "Static"],
                        ["Syntax", "🟢 Very simple", "🟡 Moderate", "🔴 Verbose"],
                        ["Speed", "🟡 Moderate", "⚡ Fast (V8)", "⚡ Fast (JIT)"],
                        ["Primary use", "AI / Data / Scripts", "Web front & back-end", "Enterprise / Android"],
                        ["Learning curve", "🟢 Easiest", "🟡 Moderate", "🔴 Steeper"],
                        ["Package manager", "pip / conda", "npm / yarn", "Maven / Gradle"],
                      ].map(([feature, py, js, java]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-900">
                            {feature}
                          </td>
                          <td
                            className="px-4 py-3 font-semibold"
                            style={{ color: ACCENT }}
                          >
                            {py}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{js}</td>
                          <td className="px-4 py-3 text-gray-600">{java}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Popular Frameworks ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Popular Python Frameworks &amp; Libraries</SectionHeading>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { name: "Django", tag: "Web", desc: "Batteries-included web framework — ORM, auth, admin panel." },
                    { name: "FastAPI", tag: "Web", desc: "Modern, high-performance API framework with auto docs." },
                    { name: "Flask", tag: "Web", desc: "Lightweight micro-framework, perfect for small apps & APIs." },
                    { name: "NumPy", tag: "Data", desc: "N-dimensional arrays and fast numerical computations." },
                    { name: "Pandas", tag: "Data", desc: "DataFrames for data manipulation and analysis." },
                    { name: "PyTorch", tag: "AI/ML", desc: "Deep learning framework used by researchers and Meta." },
                    { name: "TensorFlow", tag: "AI/ML", desc: "End-to-end ML platform from Google." },
                    { name: "Selenium", tag: "Automation", desc: "Browser automation and web scraping." },
                  ].map(({ name, tag, desc }) => (
                    <div
                      key={name}
                      className="flex items-start gap-3 p-4 rounded-lg border border-gray-200 bg-gray-50 hover:bg-white hover:shadow-sm transition-all"
                    >
                      <div className="shrink-0 mt-0.5">
                        <span
                          className="px-2 py-0.5 rounded text-xs font-bold text-white"
                          style={{ backgroundColor: ACCENT }}
                        >
                          {tag}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 mb-0.5 text-sm">
                          {name}
                        </p>
                        <p className="text-xs text-gray-600 m-0">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-6"
                  style={{ backgroundColor: "#eef4fb", borderColor: ACCENT }}
                >
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle
                      className="w-5 h-5 mr-2"
                      style={{ color: ACCENT }}
                    />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "Python was created by Guido van Rossum and first released in 1991.",
                      "It is named after the British comedy group Monty Python, not the snake.",
                      "Python is used by NASA, Google, Instagram, Spotify, and Dropbox in production.",
                      "Python's official package index (PyPI) hosts over 500,000 open-source packages.",
                      "Python 2 reached end-of-life on January 1, 2020 — always use Python 3.",
                      "The Zen of Python (PEP 20) can be read anytime by running: import this",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span
                          className="mr-2 font-bold shrink-0"
                          style={{ color: ACCENT }}
                        >
                          ✓
                        </span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ── Bottom Navigation ────────────────────────────────────────── */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button
                  className="font-mono text-white border-0 hover:opacity-90"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Python HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-90"
                  style={{ backgroundColor: ACCENT }}
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4 shrink-0">
                      <Play className="w-6 h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      Test Yourself With Python Compiler
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Practice what you've learned with interactive exercises and
                    real-time Python code execution.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-90"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Practice with Python Compiler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4 shrink-0">
                      <Book className="w-6 h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      Python Interview Preparation
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Prepare for your next Python interview with curated
                    questions and detailed explanations.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-90"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Interview Preparation
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </article>
          </div>
        </main>
      </div>

      {/* ── Scrollbar & font styles ─────────────────────────────────────────── */}
      <style>{`
        aside::-webkit-scrollbar { width: 6px; }
        aside::-webkit-scrollbar-track { background: transparent; }
        aside::-webkit-scrollbar-thumb { background: #3776ab; border-radius: 3px; }
        aside::-webkit-scrollbar-thumb:hover { background: #2a5a87; }
        code { font-family: 'Consolas', 'Monaco', 'Courier New', monospace; }
        pre  { margin: 0; }
      `}</style>
    </div>
  );
};

export default PythonIntroPage;