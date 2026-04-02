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
  Coffee,
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";


// ─── Sidebar Data ─────────────────────────────────────────────────────────────

const sidebarSections: SidebarSection[] = [
  {
    title: "Java Tutorial",
    items: [
      "Java HOME",
      "Java Introduction",
      "Java Get Started",
      "Java Syntax",
      "Java Output",
      "Java Comments",
      "Java Variables",
      "Java Data Types",
      "Java Type Casting",
      "Java Operators",
      "Java Strings",
      "Java Math",
      "Java Booleans",
      "Java If...Else",
      "Java Switch",
      "Java While Loop",
      "Java For Loop",
      "Java Break/Continue",
      "Java Arrays",
    ],
  },
  {
    title: "Java Methods",
    items: [
      "Java Methods",
      "Java Method Parameters",
      "Java Method Overloading",
      "Java Scope",
      "Java Recursion",
    ],
  },
  {
    title: "Java Classes",
    items: [
      "Java OOP",
      "Java Classes & Objects",
      "Java Class Attributes",
      "Java Class Methods",
      "Java Constructors",
      "Java Modifiers",
      "Java Encapsulation",
      "Java Packages",
      "Java Inheritance",
      "Java Polymorphism",
      "Java Abstraction",
      "Java Interface",
      "Java Enums",
      "Java User Input",
      "Java Date",
      "Java ArrayList",
      "Java LinkedList",
      "Java HashMap",
      "Java HashSet",
      "Java Iterator",
      "Java Wrapper Classes",
      "Java Exceptions",
      "Java RegEx",
      "Java Threads",
      "Java Lambda",
    ],
  },
  {
    title: "Java File Handling",
    items: [
      "Java Files",
      "Java Create/Write Files",
      "Java Read Files",
      "Java Delete Files",
    ],
  },
  {
    title: "Java How To",
    items: [
      "Add Two Numbers",
      "Count Words",
      "Reverse a String",
      "Sum of Array Elements",
      "Convert String to Array",
      "Sort an Array",
      "Find Array Average",
      "Find Smallest Element",
      "Find Largest Element",
      "Java Examples",
    ],
  },
  {
    title: "Java Reference",
    items: [
      "Java Reference",
      "Java Keywords",
      "Java String Methods",
      "Java Math Methods",
      "Java Output Methods",
      "Java Arrays Methods",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeHelloWorld = `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello, World!");
  }
}`;

const codeVariables = `public class Main {
  public static void main(String[] args) {
    String name   = "Java";
    int    year   = 1995;
    double version = 21.0;
    boolean isPopular = true;

    System.out.println(name + " released in " + year);
  }
}`;

const codeOOP = `public class Animal {
  // Field
  String sound = "...";

  // Method
  public void makeSound() {
    System.out.println("The animal says: " + sound);
  }
}

public class Dog extends Animal {
  public Dog() {
    sound = "Woof";
  }
}

// Usage
Dog dog = new Dog();
dog.makeSound(); // The animal says: Woof`;

const codeException = `public class Main {
  public static void main(String[] args) {
    try {
      int result = 10 / 0;
    } catch (ArithmeticException e) {
      System.out.println("Caught: " + e.getMessage());
    } finally {
      System.out.println("This always runs.");
    }
  }
}`;

// ─── Sub-components ───────────────────────────────────────────────────────────

const ACCENT = "#f89820"; // Java's iconic orange

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span
        className="w-2 h-8 mr-3 rounded"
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

      {/* Code */}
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
            className="w-full sm:w-auto font-mono text-white border-0"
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

const JavaIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Java Introduction");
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
          title="Java Tutorial"
          icon={<Coffee className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#f89820]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed bottom-6 right-6 lg:hidden z-50 p-3 text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          style={{ backgroundColor: ACCENT }}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? (
            <X className="size-4" />
          ) : (
            <Menu className="size-4" />
          )}
        </button>

        {/* ── Main Content ──────────────────────────────────────────────────── */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-4 h-4 shrink-0" />
              <span>Java</span>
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
                Java HOME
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
                Java Introduction
              </h1>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> This page gives an overview of
                  Java. Detailed topics like OOP, threads, and file handling are
                  covered in later chapters.
                </p>
              </div>

              {/* ── What is Java ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Java?</SectionHeading>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Java is a high-level,{" "}
                    <strong className="text-gray-900">
                      class-based, object-oriented
                    </strong>{" "}
                    programming language designed to have as few implementation
                    dependencies as possible.
                  </p>
                  <p>
                    Java follows the{" "}
                    <strong className="text-gray-900">
                      "Write Once, Run Anywhere"
                    </strong>{" "}
                    (WORA) principle — compiled Java code runs on any platform
                    that supports the{" "}
                    <strong className="text-gray-900">
                      Java Virtual Machine (JVM)
                    </strong>
                    .
                  </p>
                  <p>
                    Java is one of the{" "}
                    <strong className="text-gray-900">
                      most popular programming languages
                    </strong>{" "}
                    in the world, widely used for web applications, Android
                    development, enterprise software, and more.
                  </p>
                </div>
              </section>

              {/* ── Why Learn Java ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Learn Java?</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Java is everywhere. Here are the top reasons to learn it:
                </p>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    {
                      emoji: "📱",
                      title: "Android Apps",
                      desc: "Java is the original language for Android development.",
                      border: "border-green-500",
                    },
                    {
                      emoji: "🏢",
                      title: "Enterprise",
                      desc: "Powering large-scale backend systems at companies worldwide.",
                      border: "border-blue-500",
                    },
                    {
                      emoji: "☕",
                      title: "Mature Ecosystem",
                      desc: "Decades of libraries, frameworks (Spring, Hibernate), and tools.",
                      border: "border-orange-400",
                    },
                    {
                      emoji: "🔒",
                      title: "Type Safety",
                      desc: "Strong static typing catches bugs at compile time, not runtime.",
                      border: "border-red-500",
                    },
                    {
                      emoji: "⚡",
                      title: "Performance",
                      desc: "JIT compilation makes Java fast for long-running applications.",
                      border: "border-yellow-500",
                    },
                    {
                      emoji: "🌍",
                      title: "Cross-Platform",
                      desc: "Run the same .class file on Windows, Linux, or macOS.",
                      border: "border-purple-500",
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
                <SectionHeading>Your First Java Program</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Every Java program must have a{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    main
                  </code>{" "}
                  method — it is the entry point where execution begins. Here is
                  the classic "Hello, World!" program:
                </p>
                <CodeBlock
                  id="hello"
                  code={codeHelloWorld}
                  {...codeBlockProps}
                />
                <div
                  className="border-l-4 p-4 rounded my-6"
                  style={{
                    backgroundColor: "#fff8f0",
                    borderColor: ACCENT,
                  }}
                >
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong>{" "}
                    <code className="bg-gray-200 px-1 rounded">
                      System.out.println()
                    </code>{" "}
                    prints a line to the console.{" "}
                    <code className="bg-gray-200 px-1 rounded">
                      System.out.print()
                    </code>{" "}
                    prints without a newline.
                  </p>
                </div>
              </section>

              {/* ── Variables & Data Types ──────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Variables &amp; Data Types</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Java is <strong className="text-gray-900">statically typed</strong> — you
                  must declare a variable's type before using it. Common
                  primitive types are shown in the table below:
                </p>

                {/* Data types table */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-sm min-w-[460px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Data Type", "Size", "Example Value", "Description"].map(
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
                        ["int", "4 bytes", "42", "Whole numbers"],
                        ["double", "8 bytes", "3.14", "Decimal numbers"],
                        ["char", "2 bytes", "'A'", "Single character"],
                        ["boolean", "1 bit", "true / false", "True or false"],
                        ["long", "8 bytes", "9999999999L", "Large whole numbers"],
                        ["String", "varies", '"Hello"', "Text (not primitive)"],
                      ].map(([type, size, ex, desc]) => (
                        <tr key={type} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-mono font-semibold text-gray-900">
                            {type}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{size}</td>
                          <td className="px-4 py-3 font-mono text-gray-700">
                            {ex}
                          </td>
                          <td className="px-4 py-3 text-gray-700">{desc}</td>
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

              {/* ── OOP ─────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Object-Oriented Programming (OOP)
                </SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Java is built around four OOP principles:
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {[
                    {
                      title: "Encapsulation",
                      desc: "Bundle data and methods inside a class; hide internal state.",
                    },
                    {
                      title: "Inheritance",
                      desc: "A class can inherit fields and methods from another class.",
                    },
                    {
                      title: "Polymorphism",
                      desc: "One interface, many implementations via overriding/overloading.",
                    },
                    {
                      title: "Abstraction",
                      desc: "Expose only essential features; hide implementation details.",
                    },
                  ].map(({ title, desc }) => (
                    <div
                      key={title}
                      className="bg-[#E7E9EB] p-4 rounded-lg flex items-start gap-3"
                    >
                      <span
                        className="mt-1 w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: ACCENT }}
                      />
                      <div>
                        <p className="font-bold text-gray-900 mb-1">{title}</p>
                        <p className="text-sm text-gray-700 m-0">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <CodeBlock id="oop" code={codeOOP} {...codeBlockProps} />
              </section>

              {/* ── Exception Handling ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Exception Handling</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Java uses{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    try / catch / finally
                  </code>{" "}
                  blocks to handle runtime errors gracefully without crashing
                  the program:
                </p>
                <CodeBlock
                  id="exception"
                  code={codeException}
                  {...codeBlockProps}
                />
                <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Note:</strong> The{" "}
                    <code className="bg-gray-100 px-1 rounded">finally</code>{" "}
                    block always executes — even if an exception was thrown or
                    caught — making it ideal for cleanup code.
                  </p>
                </div>
              </section>

              {/* ── Java vs Other Languages ─────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Java vs Other Languages</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-sm min-w-[520px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Feature", "Java", "Python", "JavaScript"].map(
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
                        ["Typing", "Static", "Dynamic", "Dynamic"],
                        ["Platform", "JVM (cross-platform)", "Interpreter", "Browser / Node"],
                        ["Performance", "⚡ Fast (JIT)", "🐢 Slower", "⚡ Fast (V8)"],
                        ["Primary Use", "Enterprise / Android", "Data science / Scripting", "Web front-end & back-end"],
                        ["OOP", "✅ Pure OOP", "✅ Multi-paradigm", "✅ Prototype-based"],
                        ["Compiled/Interpreted", "Compiled → bytecode", "Interpreted", "JIT compiled"],
                      ].map(([feature, java, python, js]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-900">
                            {feature}
                          </td>
                          <td className="px-4 py-3 text-gray-700 font-semibold">
                            {java}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{python}</td>
                          <td className="px-4 py-3 text-gray-600">{js}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-6"
                  style={{
                    backgroundColor: "#fff8f0",
                    borderColor: ACCENT,
                  }}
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
                      "Java was created by James Gosling at Sun Microsystems and released in 1995.",
                      "The name 'Java' was inspired by Java coffee — hence the ☕ logo.",
                      "There are over 9 million Java developers worldwide, making it one of the largest developer communities.",
                      "Android apps were originally written exclusively in Java before Kotlin was added as an official language in 2017.",
                      "Java SE 21 (released September 2023) is the latest Long-Term Support (LTS) version.",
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
                  Java HOME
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
                      Test Yourself With Java Compiler
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Practice what you've learned with interactive exercises and
                    real-time Java code execution.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-90"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Practice with Java Compiler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4 shrink-0">
                      <Book className="w-6 h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      Java Interview Preparation
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Prepare for your next Java interview with curated questions
                    and detailed explanations.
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
        aside::-webkit-scrollbar-thumb { background: #f89820; border-radius: 3px; }
        aside::-webkit-scrollbar-thumb:hover { background: #d97706; }
        code { font-family: 'Consolas', 'Monaco', 'Courier New', monospace; }
        pre  { margin: 0; }
      `}</style>
    </div>
  );
};

export default JavaIntroPage;