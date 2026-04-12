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
const ACCENT = "#00599C"; // C Language blue
// const ACCENT_LIGHT = "#659AD2";

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "C Basics",
    items: [
      "C HOME",
      "C Introduction",
      "Why Learn C?",
      "Install Compiler",
      "VS Code Setup",
      "First C Program",
      "C Syntax",
      "Output",
      "Comments",
      "Variables",
      "Data Types",
      "Constants",
      "Operators"
    ],
  },

  {
    title: "Control Flow in C",
    items: [
      "If Else",
      "Nested If Else",
      "Switch",
      "While Loop",
      "Do While Loop",
      "For Loop",
      "Break",
      "Continue",
      "Goto Statement"
    ],
  },

  {
    title: "Functions in C",
    items: [
      "Functions Basics",
      "Function Parameters",
      "Return Statement",
      "Function Declaration",
      "Call by Value",
      "Call by Reference",
      "Recursion",
      "Scope"
    ],
  },

  {
    title: "Arrays & Strings",
    items: [
      "1D Arrays",
      "2D Arrays",
      "Multidimensional Arrays",
      "Strings",
      "String Functions",
      "Array Programs"
    ],
  },

  {
    title: "Pointers",
    items: [
      "Memory Address",
      "Pointers Introduction",
      "Pointers and Arrays",
      "Pointers and Functions",
      "Double Pointer",
      "Pointer Arithmetic"
    ],
  },

  {
    title: "Structures & Unions",
    items: [
      "Structures",
      "Nested Structures",
      "Array of Structures",
      "Unions",
      "Enums",
      "typedef"
    ],
  },

  {
    title: "Memory Management",
    items: [
      "malloc()",
      "calloc()",
      "realloc()",
      "free()",
      "Dynamic Arrays"
    ],
  },

  {
    title: "File Handling",
    items: [
      "Open File",
      "Read File",
      "Write File",
      "Append File",
      "Close File",
      "File Programs"
    ],
  },

  {
    title: "Advanced C",
    items: [
      "Preprocessors",
      "Macros",
      "Header Files",
      "Command Line Arguments",
      "Error Handling",
      "Bitwise Operators"
    ],
  },

  {
    title: "C Projects",
    items: [
      "Calculator",
      "Student Management System",
      "Bank Management System",
      "Library Management",
      "Quiz Game",
      "Tic Tac Toe"
    ],
  },

  {
    title: "C Interview Preparation",
    items: [
      "C Interview Questions",
      "Pointers Questions",
      "Structures Questions",
      "Memory Questions",
      "Output Based Questions",
      "Coding Challenges"
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeHelloWorld = `#include <stdio.h>

int main() {
    printf("Hello, World!");
    return 0;
}`;

const codeVariables = `#include <stdio.h>

int main() {
    // Integer variable
    int age = 25;
    
    // Floating point variable
    float price = 19.99;
    
    // Character variable
    char grade = 'A';
    
    // String (array of characters)
    char name[] = "Alice";
    
    printf("Name: %s\\n", name);
    printf("Age: %d\\n", age);
    printf("Price: $%.2f\\n", price);
    printf("Grade: %c\\n", grade);
    
    return 0;
}`;

const codeDataTypes = `#include <stdio.h>

int main() {
    // Basic data types
    int myInt = 42;              // 4 bytes
    float myFloat = 3.14;        // 4 bytes
    double myDouble = 3.14159;   // 8 bytes
    char myChar = 'A';           // 1 byte
    
    // Size of each data type
    printf("Size of int: %zu bytes\\n", sizeof(int));
    printf("Size of float: %zu bytes\\n", sizeof(float));
    printf("Size of double: %zu bytes\\n", sizeof(double));
    printf("Size of char: %zu bytes\\n", sizeof(char));
    
    return 0;
}`;

const codeIfElse = `#include <stdio.h>

int main() {
    int age = 18;
    
    if (age >= 18) {
        printf("You are eligible to vote!\\n");
    } else {
        printf("Sorry, you are too young to vote.\\n");
    }
    
    // Multiple conditions
    int score = 85;
    
    if (score >= 90) {
        printf("Grade: A\\n");
    } else if (score >= 80) {
        printf("Grade: B\\n");
    } else if (score >= 70) {
        printf("Grade: C\\n");
    } else {
        printf("Grade: F\\n");
    }
    
    return 0;
}`;

const codeLoops = `#include <stdio.h>

int main() {
    // For loop
    printf("For loop:\\n");
    for (int i = 0; i < 5; i++) {
        printf("i = %d\\n", i);
    }
    
    // While loop
    printf("\\nWhile loop:\\n");
    int j = 0;
    while (j < 5) {
        printf("j = %d\\n", j);
        j++;
    }
    
    // Do-while loop (executes at least once)
    printf("\\nDo-while loop:\\n");
    int k = 0;
    do {
        printf("k = %d\\n", k);
        k++;
    } while (k < 5);
    
    return 0;
}`;

const codeArrays = `#include <stdio.h>

int main() {
    // Declare and initialize an array
    int numbers[5] = {10, 20, 30, 40, 50};
    
    // Access array elements
    printf("First element: %d\\n", numbers[0]);
    printf("Third element: %d\\n", numbers[2]);
    
    // Loop through array
    printf("All elements: ");
    for (int i = 0; i < 5; i++) {
        printf("%d ", numbers[i]);
    }
    printf("\\n");
    
    // Modify array element
    numbers[2] = 99;
    printf("Modified third element: %d\\n", numbers[2]);
    
    // 2D array
    int matrix[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    
    printf("\\n2D Array:\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}`;

const codeStrings = `#include <stdio.h>
#include <string.h>

int main() {
    // String declaration
    char greeting[] = "Hello";
    char name[20] = "Alice";
    
    // Print string
    printf("%s, %s!\\n", greeting, name);
    
    // String length
    printf("Length of greeting: %zu\\n", strlen(greeting));
    
    // String concatenation
    char fullName[50] = "John ";
    strcat(fullName, "Doe");
    printf("Full name: %s\\n", fullName);
    
    // String copy
    char copy[20];
    strcpy(copy, name);
    printf("Copy: %s\\n", copy);
    
    // String comparison
    char str1[] = "Apple";
    char str2[] = "Apple";
    
    if (strcmp(str1, str2) == 0) {
        printf("Strings are equal!\\n");
    }
    
    return 0;
}`;

const codePointers = `#include <stdio.h>

int main() {
    int age = 25;
    int *ptr = &age;  // ptr stores the address of age
    
    printf("Value of age: %d\\n", age);
    printf("Address of age: %p\\n", &age);
    printf("Value of ptr: %p\\n", ptr);
    printf("Value pointed by ptr: %d\\n", *ptr);
    
    // Modify value through pointer
    *ptr = 30;
    printf("New value of age: %d\\n", age);
    
    // Pointer arithmetic
    int numbers[5] = {10, 20, 30, 40, 50};
    int *arrPtr = numbers;  // Points to first element
    
    printf("\\nArray traversal with pointer:");
    for (int i = 0; i < 5; i++) {
        printf(" %d", *(arrPtr + i));
    }
    printf("\\n");
    
    return 0;
}`;

const codeFunctions = `#include <stdio.h>

// Function declaration
int add(int a, int b);
void printMessage();
int factorial(int n);

int main() {
    // Function call
    int result = add(5, 3);
    printf("5 + 3 = %d\\n", result);
    
    printMessage();
    
    printf("Factorial of 5: %d\\n", factorial(5));
    
    return 0;
}

// Function definition
int add(int a, int b) {
    return a + b;
}

void printMessage() {
    printf("Welcome to C programming!\\n");
}

// Recursive function
int factorial(int n) {
    if (n == 0 || n == 1) {
        return 1;
    }
    return n * factorial(n - 1);
}`;

const codeStructures = `#include <stdio.h>
#include <string.h>

// Define a structure
struct Student {
    char name[50];
    int age;
    float gpa;
    int studentId;
};

int main() {
    // Create structure variable
    struct Student student1;
    
    // Access structure members
    strcpy(student1.name, "Alice Johnson");
    student1.age = 20;
    student1.gpa = 3.8;
    student1.studentId = 12345;
    
    // Print student info
    printf("Student Information:\\n");
    printf("Name: %s\\n", student1.name);
    printf("Age: %d\\n", student1.age);
    printf("GPA: %.2f\\n", student1.gpa);
    printf("ID: %d\\n", student1.studentId);
    
    // Array of structures
    struct Student students[3] = {
        {"Bob Smith", 19, 3.5, 12346},
        {"Charlie Brown", 21, 3.9, 12347},
        {"Diana Prince", 20, 4.0, 12348}
    };
    
    printf("\\nAll students:\\n");
    for (int i = 0; i < 3; i++) {
        printf("%s (ID: %d) - GPA: %.2f\\n", 
               students[i].name, students[i].studentId, students[i].gpa);
    }
    
    return 0;
}`;

const codeFileHandling = `#include <stdio.h>

int main() {
    FILE *file;
    
    // Write to file
    file = fopen("example.txt", "w");
    if (file != NULL) {
        fprintf(file, "Hello, this is a test file!\\n");
        fprintf(file, "Writing multiple lines.\\n");
        fclose(file);
        printf("File written successfully!\\n");
    } else {
        printf("Error opening file for writing!\\n");
    }
    
    // Read from file
    file = fopen("example.txt", "r");
    if (file != NULL) {
        char buffer[100];
        printf("\\nFile contents:\\n");
        while (fgets(buffer, 100, file) != NULL) {
            printf("%s", buffer);
        }
        fclose(file);
    } else {
        printf("Error opening file for reading!\\n");
    }
    
    return 0;
}`;

const codeDynamicMemory = `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *ptr;
    int n = 5;
    
    // Allocate memory
    ptr = (int*)malloc(n * sizeof(int));
    
    if (ptr == NULL) {
        printf("Memory allocation failed!\\n");
        return 1;
    }
    
    // Store values
    for (int i = 0; i < n; i++) {
        ptr[i] = (i + 1) * 10;
    }
    
    // Print values
    printf("Dynamic array values: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", ptr[i]);
    }
    printf("\\n");
    
    // Reallocate memory
    n = 8;
    ptr = (int*)realloc(ptr, n * sizeof(int));
    
    // Add more values
    for (int i = 5; i < n; i++) {
        ptr[i] = (i + 1) * 10;
    }
    
    printf("After reallocation: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", ptr[i]);
    }
    printf("\\n");
    
    // Free memory
    free(ptr);
    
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
  rows: { keyword: string; meaning: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        🔍 What this code means
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ keyword, meaning }) => (
          <div
            key={keyword}
            className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start">
              {keyword}
            </code>
            <span className="text-sm text-gray-600">→ {meaning}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const CLanguageIntroPage = () => {
  const [activeItem, setActiveItem] = useState("C Introduction");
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
          title="C Tutorial"
          icon={<Code className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#00599C]"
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
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>C Language</span>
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
                C HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Getting Started
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                C Programming Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                The mother of all programming languages — powerful, efficient, and timeless!
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    C is the perfect language to start your programming journey! It teaches you fundamental concepts that apply to almost every other programming language. Master C, and learning Java, C++, Python, or JavaScript becomes much easier!
                  </p>
                </div>
              </div>

              {/* ── What is C ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is C Programming Language? 💻</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">C</strong> is a general-purpose, procedural programming language developed by Dennis Ritchie at Bell Labs between 1969 and 1973.
                  </p>
                  <p>
                    It is one of the most influential programming languages in history. Many modern languages like C++, Java, C#, Python, and JavaScript borrowed syntax and concepts from C.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏗️</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Think of C as the "Latin" of programming languages. Just as many modern languages (French, Spanish, Italian) evolved from Latin, many programming languages evolved from C. Learning C gives you deep insight into how computers actually work!
                  </p>
                </div>
              </section>

              {/* ── Why Learn C ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Learn C? 🎯</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "⚡", title: "Performance", desc: "C produces fast, efficient code — perfect for system programming and game engines.", border: "border-blue-400" },
                    { emoji: "🎓", title: "Foundation", desc: "Learn how memory, pointers, and low-level operations work under the hood.", border: "border-green-500" },
                    { emoji: "🔧", title: "Control", desc: "Direct memory access and minimal runtime overhead gives you complete control.", border: "border-yellow-400" },
                    { emoji: "🏢", title: "Industry Standard", desc: "Used in operating systems, embedded systems, and critical infrastructure.", border: "border-red-400" },
                    { emoji: "🔄", title: "Portability", desc: "C code can run on almost any platform with minimal changes.", border: "border-purple-400" },
                    { emoji: "📈", title: "Career Value", desc: "Highly sought-after skill for embedded systems, IoT, and game development.", border: "border-orange-400" },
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

              {/* ── C Applications ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Where is C Used? 🏗️</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {[
                    { app: "Operating Systems", examples: "Windows, Linux, macOS kernels" },
                    { app: "Embedded Systems", examples: "Microcontrollers, IoT devices, medical equipment" },
                    { app: "Game Development", examples: "Game engines (Unreal Engine), graphics libraries" },
                    { app: "Compilers", examples: "Other programming language compilers" },
                    { app: "Database Systems", examples: "MySQL, PostgreSQL (early versions)" },
                    { app: "Network Drivers", examples: "Router firmware, network protocols" },
                  ].map(({ app, examples }) => (
                    <div key={app} className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-bold text-gray-900 text-sm mb-1">{app}</h3>
                      <p className="text-xs text-gray-600">{examples}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="🌍" title="Did you know?" color="blue">
                  Most of the world's critical infrastructure — from space shuttles to medical devices — runs on C code because of its reliability and performance!
                </TipBox>
              </section>

              {/* ── C vs Other Languages ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>C vs Other Languages 🆚</SectionHeading>
                
                <div className="overflow-x-auto rounded-lg border border-gray-200 mb-6">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Language</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Type</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["C", "Procedural", "System programming, embedded systems"],
                        ["C++", "Object-Oriented", "Game development, performance apps"],
                        ["Python", "Interpreted", "Data science, web development, automation"],
                        ["Java", "JVM-based", "Enterprise apps, Android development"],
                        ["JavaScript", "Interpreted", "Web development, full-stack apps"],
                      ].map(([lang, type, bestFor]) => (
                        <tr key={lang} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-bold" style={{ color: lang === "C" ? ACCENT : "inherit" }}>
                            {lang}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{type}</td>
                          <td className="px-4 py-3 text-gray-600">{bestFor}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Hello World ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Your First C Program — Hello World! 👋</SectionHeading>
                
                <CodeBlock id="helloWorld" code={codeHelloWorld} label="Hello World Program" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "#include <stdio.h>", meaning: "Include the standard input/output library" },
                    { keyword: "int main()", meaning: "The main function — program execution starts here" },
                    { keyword: "printf()", meaning: "Function to print output to the console" },
                    { keyword: "return 0;", meaning: "Return 0 to indicate successful program execution" },
                  ]}
                />

                <TipBox emoji="💡" title="Important" color="yellow">
                  The <code className="bg-gray-200 px-1 rounded">main()</code> function is <strong>required</strong> in every C program. It's where your program starts running!
                </TipBox>
              </section>

              {/* ── Variables ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Variables — Storing Data 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Variables are containers for storing data values. In C, you must declare the type of a variable before using it.
                </p>

                <CodeBlock id="variables" code={codeVariables} label="Variables Example" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    📊 Format Specifiers for printf()
                  </div>
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-2">Specifier</th>
                        <th className="text-left px-4 py-2">Data Type</th>
                        <th className="text-left px-4 py-2">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["%d", "int", "printf(\"%d\", 42)"],
                        ["%f", "float", "printf(\"%f\", 3.14)"],
                        ["%lf", "double", "printf(\"%lf\", 3.14159)"],
                        ["%c", "char", "printf(\"%c\", 'A')"],
                        ["%s", "string", "printf(\"%s\", \"Hello\")"],
                        ["%p", "pointer", "printf(\"%p\", ptr)"],
                      ].map(([spec, type, ex]) => (
                        <tr key={spec} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{spec}</td>
                          <td className="px-4 py-2 text-gray-700">{type}</td>
                          <td className="px-4 py-2 font-mono text-xs text-gray-500">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Data Types ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Data Types in C 📊</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C has several built-in data types. Each type determines how much memory a variable uses and what kind of data it can store.
                </p>

                <CodeBlock id="dataTypes" code={codeDataTypes} label="Data Types Example" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    📏 C Data Types & Memory Usage
                  </div>
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-2">Data Type</th>
                        <th className="text-left px-4 py-2">Size (bytes)</th>
                        <th className="text-left px-4 py-2">Range</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["char", "1", "-128 to 127 or 0 to 255"],
                        ["int", "4", "-2,147,483,648 to 2,147,483,647"],
                        ["float", "4", "1.2E-38 to 3.4E+38"],
                        ["double", "8", "2.3E-308 to 1.7E+308"],
                        ["void", "0", "No value"],
                      ].map(([type, size, range]) => (
                        <tr key={type} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{type}</td>
                          <td className="px-4 py-2 text-gray-700">{size}</td>
                          <td className="px-4 py-2 text-gray-600 text-xs">{range}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Control Flow ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Control Flow — Making Decisions 🔀</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Control flow statements let your program make decisions and repeat actions.
                </p>

                <CodeBlock id="ifElse" code={codeIfElse} label="If-Else Statements" {...cbp} />
                <CodeBlock id="loops" code={codeLoops} label="Loops in C" {...cbp} />

                <TipBox emoji="🔄" title="Loop choice" color="blue">
                  Use <code className="bg-gray-200 px-1 rounded">for</code> loop when you know how many iterations you need. Use <code className="bg-gray-200 px-1 rounded">while</code> loop when the number of iterations is unknown!
                </TipBox>
              </section>

              {/* ── Arrays ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Arrays — Storing Multiple Values 📚</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Arrays let you store multiple values of the same type in a single variable.
                </p>

                <CodeBlock id="arrays" code={codeArrays} label="Arrays Example" {...cbp} />
              </section>

              {/* ── Strings ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Strings — Working with Text 📝</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  In C, strings are arrays of characters terminated by a null character <code className="bg-gray-200 px-1 rounded">\0</code>.
                </p>

                <CodeBlock id="strings" code={codeStrings} label="Strings Example" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                 <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
  📝 Common String Functions (&lt;string.h&gt;)
</div>
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-2">Function</th>
                        <th className="text-left px-4 py-2">Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["strlen(str)", "Returns the length of string"],
                        ["strcpy(dest, src)", "Copies src string to dest"],
                        ["strcat(dest, src)", "Appends src to the end of dest"],
                        ["strcmp(str1, str2)", "Compares two strings"],
                        ["strchr(str, char)", "Finds first occurrence of character"],
                      ].map(([func, purpose]) => (
                        <tr key={func} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{func}</td>
                          <td className="px-4 py-2 text-gray-700">{purpose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Pointers ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Pointers — The Power of C 🔗</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Pointers are variables that store memory addresses. They give you direct access to memory — one of C's most powerful features!
                </p>

                <CodeBlock id="pointers" code={codePointers} label="Pointers Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "int *ptr", meaning: "Declares a pointer to an integer" },
                    { keyword: "&age", meaning: "Address-of operator — gets the memory address of age" },
                    { keyword: "*ptr", meaning: "Dereference operator — accesses the value at the address stored in ptr" },
                    { keyword: "ptr = &age", meaning: "Store the address of age in ptr" },
                  ]}
                />

                <TipBox emoji="⚠️" title="Pointer Warning" color="red">
                  Always initialize pointers before using them! Uninitialized pointers point to random memory locations and can crash your program!
                </TipBox>
              </section>

              {/* ── Functions ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Functions — Reusable Code 🏗️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Functions help you organize code into reusable blocks. They can take parameters and return values.
                </p>

                <CodeBlock id="functions" code={codeFunctions} label="Functions Example" {...cbp} />
              </section>

              {/* ── Structures ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Structures — Grouping Data Together 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Structures allow you to combine different data types into a single custom type — like creating your own blueprint for data.
                </p>

                <CodeBlock id="structures" code={codeStructures} label="Structures Example" {...cbp} />
              </section>

              {/* ── File Handling ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>File Handling — Saving Data 💾</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C provides functions to create, read, update, and delete files.
                </p>

                <CodeBlock id="fileHandling" code={codeFileHandling} label="File I/O Example" {...cbp} />
              </section>

              {/* ── Dynamic Memory ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Dynamic Memory Allocation 🧠</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Dynamic memory allocation lets you allocate memory at runtime using functions like <code className="bg-gray-200 px-1 rounded">malloc()</code>, <code className="bg-gray-200 px-1 rounded">calloc()</code>, and <code className="bg-gray-200 px-1 rounded">realloc()</code>.
                </p>

                <CodeBlock id="dynamicMemory" code={codeDynamicMemory} label="Dynamic Memory Example" {...cbp} />

                <TipBox emoji="🧹" title="Memory Management" color="red">
                  Always free dynamically allocated memory using <code className="bg-gray-200 px-1 rounded">free()</code> when you're done with it! Failure to do so causes memory leaks.
                </TipBox>
              </section>

              {/* ── C Compilers ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>C Compilers 🔧</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  To run C code, you need a compiler. Here are popular options:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "GCC", desc: "GNU Compiler Collection — most popular, free, open-source", link: "gcc.gnu.org" },
                    { name: "Clang", desc: "LLVM-based compiler — faster compilation, great error messages", link: "clang.llvm.org" },
                    { name: "MSVC", desc: "Microsoft Visual C++ — for Windows development", link: "visualstudio.microsoft.com" },
                    { name: "Turbo C", desc: "Classic compiler for learning (older systems)", link: "Legacy compiler" },
                  ].map(({ name, desc, link }) => (
                    <div key={name} className="bg-gray-50 p-3 rounded-lg border-l-4 border-blue-400">
                      <p className="font-bold text-gray-900 text-sm">{name}</p>
                      <p className="text-xs text-gray-600">{desc}</p>
                      <p className="text-xs text-blue-600 mt-1">{link}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="💻" title="Get started" color="green">
                  On Linux/Mac, GCC is usually pre-installed. On Windows, you can use MinGW or install Visual Studio with C++ support!
                </TipBox>
              </section>

              {/* ── C Cheatsheet ─────────────────────────────────────────────── */}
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
                        ["Print", "printf()", 'printf("Hello %s", name);'],
                        ["Variable", "type name = value;", "int age = 25;"],
                        ["If statement", "if (condition) {}", "if (age >= 18) {}"],
                        ["For loop", "for (init; cond; inc)", "for (int i=0; i<5; i++)"],
                        ["While loop", "while (condition) {}", "while (x < 10) {}"],
                        ["Function", "returnType name(params)", "int add(int a, int b) {}"],
                        ["Array", "type name[size];", "int nums[5] = {1,2,3};"],
                        ["Pointer", "type *name;", "int *ptr = &age;"],
                        ["Struct", "struct name {}", "struct Student {};"],
                        ["malloc", "malloc(size)", "malloc(10 * sizeof(int));"],
                      ].map(([concept, syntax, ex]) => (
                        <tr key={concept} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 font-bold text-gray-900 text-xs">{concept}</td>
                          <td className="px-3 sm:px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{syntax}</td>
                          <td className="px-3 sm:px-4 py-2 font-mono text-xs text-gray-500">{ex}</td>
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
                  style={{ backgroundColor: "#e3f2fd", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "The C programming language was created to write the UNIX operating system!",
                      "C is the most widely used language for embedded systems — from microwave ovens to Mars rovers.",
                      "The first C compiler was written in assembly language. Later compilers were written in C itself!",
                      "C has influenced over 30+ programming languages, including C++, Java, C#, Python, and JavaScript.",
                      "The Linux kernel (which powers most servers and Android phones) is written almost entirely in C.",
                      "C doesn't have built-in garbage collection — you control memory manually.",
                      "The name 'C' came after 'B' (which was based on BCPL). Ken Thompson created B for UNIX.",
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
                  C HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Getting Started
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
                      Try C Online Compiler
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Write, compile, and run C code in your browser — no installation needed. Perfect for practicing!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open C Compiler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      C Interview Preparation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your next technical interview with common C questions and detailed explanations.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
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
    </div>
  );
};

export default CLanguageIntroPage;