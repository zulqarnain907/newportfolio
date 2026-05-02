// ArrayIntroPage.tsx
import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Book,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "../../../../../components/ui/button";

const ArrayIntroPage = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  type Token = { text: string; color: string };

  const CodeLine = ({ tokens }: { tokens: Token[] }) => (
    <div>
      {tokens.map((t, i) => (
        <span key={i} className={t.color}>{t.text}</span>
      ))}
    </div>
  );

  const CopyButton = ({ code, id }: { code: string; id: string }) => (
    <Button
      size="sm"
      variant="ghost"
      onClick={() => copyCode(code, id)}
      className="h-8 text-gray-700 hover:text-gray-900"
    >
      {copied === id ? (
        <Check className="w-4 h-4 text-green-500" />
      ) : (
        <Copy className="w-4 h-4" />
      )}
    </Button>
  );

  const ExampleShell = ({
    id,
    code,
    children,
    showTry = true,
    label = "Example",
    accentColor = "border-blue-500",
  }: {
    id: string;
    code: string;
    children: React.ReactNode;
    showTry?: boolean;
    label?: string;
    accentColor?: string;
  }) => (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <CopyButton code={code} id={id} />
      </div>
      <div className={`bg-white p-6 border-l-4 ${accentColor} overflow-x-auto`}>
        <pre className="text-sm font-mono leading-6">{children}</pre>
      </div>
      {showTry && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0"
          >
            <Play className="w-4 h-4 mr-2" />
            Try it Yourself »
          </Button>
        </div>
      )}
    </div>
  );

  const kw    = "text-blue-600 font-medium";
  const type  = "text-blue-500";
  const fn    = "text-red-500";
  const num   = "text-orange-500";
  const cm    = "text-gray-400 italic";
  const str   = "text-green-700";
  const plain = "text-gray-900";

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">
        <main className="flex-1 w-full bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-4 h-4" />
              <span>DSA with Java</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Arrays — Introduction</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Best/Worst/Average
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                Memory Representation
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">

              {/* Hero Banner */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 mb-8 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-white bg-opacity-20 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    DSA Series — Data Structures
                  </span>
                </div>
                <h1 className="text-4xl font-extrabold mb-3 text-white">Arrays in Java</h1>
                <p className="text-blue-100 text-lg leading-relaxed m-0">
                  The simplest, most powerful data structure in programming.
                  Master arrays and you unlock the foundation of every other data structure.
                </p>
              </div>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> Arrays are the <strong>first data structure</strong> every
                  programmer learns. Every other structure — stacks, queues, trees, graphs — is built
                  on top of array concepts.
                </p>
              </div>

              {/* What is an Array */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  What is an Array?
                </h2>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p>
                    An <strong className="text-gray-900">array</strong> is a collection of elements
                    stored at <strong className="text-gray-900">contiguous memory locations</strong>.
                    All elements are of the <strong className="text-gray-900">same data type</strong>
                    and each element is accessed using an <strong className="text-gray-900">index</strong>.
                  </p>
                  <p>
                    Think of an array like a <strong className="text-gray-900">row of lockers</strong> at
                    school. Each locker has a number (index), they are side by side (contiguous),
                    and each holds the same type of thing.
                  </p>
                </div>

                {/* Visual Array Representation */}
                <div className="my-8">
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">
                    Visual — int[] arr = {"{10, 20, 30, 40, 50}"}
                  </p>
                  <div className="overflow-x-auto">
                    <div className="inline-flex flex-col gap-1 min-w-max">
                      {/* Index row */}
                      <div className="flex gap-1">
                        <div className="w-12 h-8 flex items-center justify-center">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Index</span>
                        </div>
                        {[0,1,2,3,4].map((i) => (
                          <div key={i} className="w-16 h-8 flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-500">[{i}]</span>
                          </div>
                        ))}
                      </div>
                      {/* Value row */}
                      <div className="flex gap-1">
                        <div className="w-12 h-14 flex items-center justify-center">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Value</span>
                        </div>
                        {[10,20,30,40,50].map((v, i) => (
                          <div
                            key={i}
                            className={`w-16 h-14 rounded-xl border-2 flex items-center justify-center font-bold text-lg
                              ${i === 0 ? "bg-blue-100 border-blue-400 text-blue-700" :
                                i === 4 ? "bg-purple-100 border-purple-400 text-purple-700" :
                                "bg-white border-blue-200 text-gray-800"}`}
                          >
                            {v}
                          </div>
                        ))}
                      </div>
                      {/* Memory address row */}
                      <div className="flex gap-1 mt-1">
                        <div className="w-12 h-8 flex items-center justify-center">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Addr</span>
                        </div>
                        {["100","104","108","112","116"].map((a, i) => (
                          <div key={i} className="w-16 h-8 flex items-center justify-center">
                            <span className="text-xs text-gray-400 font-mono">0x{a}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-4 h-4 rounded bg-blue-100 border-2 border-blue-400" />
                      <span>First element (index 0)</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-4 h-4 rounded bg-purple-100 border-2 border-purple-400" />
                      <span>Last element (index n-1)</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>🔵 Key Point:</strong> Array indices always start at{" "}
                    <code className="bg-white px-1 rounded font-mono">0</code> in Java — not 1.
                    An array of size 5 has indices 0, 1, 2, 3, 4.
                  </p>
                </div>
              </section>

              {/* Why Use Arrays */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  Why Use Arrays?
                </h2>
                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    { emoji: "⚡", title: "O(1) Access", desc: "Access any element instantly using its index. arr[3] is always 1 step no matter the size.", color: "border-blue-400 bg-blue-50" },
                    { emoji: "📦", title: "Store Multiple Values", desc: "Instead of declaring 100 variables, declare one array of size 100.", color: "border-green-400 bg-green-50" },
                    { emoji: "🔄", title: "Easy to Loop", desc: "A simple for-loop visits every element — perfect for searching, sorting, and transforming data.", color: "border-purple-400 bg-purple-50" },
                    { emoji: "💾", title: "Memory Efficient", desc: "Contiguous memory layout means no wasted space for pointers — pure data.", color: "border-orange-400 bg-orange-50" },
                  ].map((c) => (
                    <div key={c.title} className={`p-5 rounded-xl border-2 ${c.color} flex gap-4`}>
                      <span className="text-3xl">{c.emoji}</span>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{c.title}</h3>
                        <p className="text-sm text-gray-700 m-0">{c.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Declaring an Array */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  Declaring an Array in Java
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  In Java, there are <strong className="text-gray-900">two ways</strong> to declare
                  an array — declare first and fill later, or declare and fill at once:
                </p>

                <ExampleShell
                  id="declare"
                  label="Declaring Arrays"
                  code={`public class ArrayDeclare {\n    public static void main(String[] args) {\n\n        // Way 1: Declare size, fill later\n        int[] scores = new int[5];\n        scores[0] = 90;\n        scores[1] = 85;\n        scores[2] = 78;\n        scores[3] = 92;\n        scores[4] = 88;\n\n        // Way 2: Declare and fill at once\n        String[] fruits = {"Apple", "Banana", "Mango"};\n\n        // Accessing elements\n        System.out.println(scores[0]);   // 90\n        System.out.println(fruits[1]);   // Banana\n        System.out.println(scores.length); // 5\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "ArrayDeclare {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Way 1: Declare size, fill later", color: cm }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] scores = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[", color: plain }, { text: "5", color: num }, { text: "];", color: plain }]} />
                  <CodeLine tokens={[{ text: "        scores[", color: plain }, { text: "0", color: num }, { text: "] = ", color: plain }, { text: "90", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        scores[", color: plain }, { text: "1", color: num }, { text: "] = ", color: plain }, { text: "85", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        scores[", color: plain }, { text: "2", color: num }, { text: "] = ", color: plain }, { text: "78", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        scores[", color: plain }, { text: "3", color: num }, { text: "] = ", color: plain }, { text: "92", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        scores[", color: plain }, { text: "4", color: num }, { text: "] = ", color: plain }, { text: "88", color: num }, { text: ";", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Way 2: Declare and fill at once", color: cm }]} />
                  <CodeLine tokens={[{ text: "        String[] fruits = {", color: plain }, { text: '"Apple"', color: str }, { text: ", ", color: plain }, { text: '"Banana"', color: str }, { text: ", ", color: plain }, { text: '"Mango"', color: str }, { text: "};", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Accessing elements", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(scores[", color: plain }, { text: "0", color: num }, { text: "]);   ", color: plain }, { text: "// 90", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(fruits[", color: plain }, { text: "1", color: num }, { text: "]);   ", color: plain }, { text: '// Banana', color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(scores.length); ", color: plain }, { text: "// 5", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Traversing an Array */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  Traversing an Array
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong className="text-gray-900">Traversal</strong> means visiting every element
                  one by one. Java gives you two ways — a classic{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm font-mono text-blue-600">for</code>{" "}
                  loop and the cleaner{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm font-mono text-blue-600">for-each</code>{" "}
                  loop:
                </p>

                <ExampleShell
                  id="traverse"
                  label="Traversing Arrays — Two Ways"
                  code={`public class ArrayTraversal {\n    public static void main(String[] args) {\n        int[] arr = {10, 20, 30, 40, 50};\n\n        // Way 1: Classic for loop (use when you need index)\n        System.out.println("Using for loop:");\n        for (int i = 0; i < arr.length; i++) {\n            System.out.println("arr[" + i + "] = " + arr[i]);\n        }\n\n        // Way 2: For-each loop (cleaner, no index needed)\n        System.out.println("Using for-each:");\n        for (int value : arr) {\n            System.out.println(value);\n        }\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "ArrayTraversal {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "10", color: num }, { text: ", ", color: plain }, { text: "20", color: num }, { text: ", ", color: plain }, { text: "30", color: num }, { text: ", ", color: plain }, { text: "40", color: num }, { text: ", ", color: plain }, { text: "50", color: num }, { text: "};", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Way 1: Classic for loop (use when you need index)", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: '"Using for loop:"', color: str }, { text: ");", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < arr.length; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: '            System.out.', color: plain }, { text: "println", color: fn }, { text: '("arr[" + i + "] = " + arr[i]);', color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Way 2: For-each loop (cleaner, no index needed)", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: '"Using for-each:"', color: str }, { text: ");", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "value : arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            System.out.", color: plain }, { text: "println", color: fn }, { text: "(value);", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Common Operations */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  Common Array Operations
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  These are operations you will use in almost every DSA problem:
                </p>

                <ExampleShell
                  id="ops"
                  label="Find Min, Max and Sum"
                  code={`public class ArrayOperations {\n    public static void main(String[] args) {\n        int[] arr = {64, 25, 12, 90, 45};\n\n        int min = arr[0], max = arr[0], sum = 0;\n\n        for (int x : arr) {\n            if (x < min) min = x;\n            if (x > max) max = x;\n            sum += x;\n        }\n\n        System.out.println("Min: " + min);   // 12\n        System.out.println("Max: " + max);   // 90\n        System.out.println("Sum: " + sum);   // 236\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "ArrayOperations {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "64", color: num }, { text: ", ", color: plain }, { text: "25", color: num }, { text: ", ", color: plain }, { text: "12", color: num }, { text: ", ", color: plain }, { text: "90", color: num }, { text: ", ", color: plain }, { text: "45", color: num }, { text: "};", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "min = arr[", color: plain }, { text: "0", color: num }, { text: "], max = arr[", color: plain }, { text: "0", color: num }, { text: "], sum = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "x : arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(x < min) min = x;", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(x > max) max = x;", color: plain }]} />
                  <CodeLine tokens={[{ text: "            sum += x;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: '("Min: " + min);   ', color: plain }, { text: "// 12", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: '("Max: " + max);   ', color: plain }, { text: "// 90", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: '("Sum: " + sum);   ', color: plain }, { text: "// 236", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Time Complexity of Array Operations */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  Time Complexity of Array Operations
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Knowing the complexity of each operation helps you decide when to use arrays:
                </p>

                <div className="overflow-x-auto rounded-xl border border-gray-200 my-6 shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-blue-600 text-white">
                        {["Operation", "Time Complexity", "Why?"].map((h) => (
                          <th key={h} className="text-left px-5 py-4 font-bold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Access by index", "O(1) ⚡", "Direct memory address calculation"],
                        ["Search (unsorted)", "O(n)", "Must check every element"],
                        ["Search (sorted + Binary)", "O(log n)", "Halves search space each step"],
                        ["Insert at end", "O(1) ⚡", "Just place at next slot"],
                        ["Insert at middle/start", "O(n)", "Must shift all elements right"],
                        ["Delete at end", "O(1) ⚡", "Just remove last element"],
                        ["Delete at middle/start", "O(n)", "Must shift all elements left"],
                        ["Traversal", "O(n)", "Visit every element once"],
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-blue-50"}>
                          <td className="px-5 py-3 font-semibold text-gray-800">{row[0]}</td>
                          <td className={`px-5 py-3 font-mono font-bold ${row[1].includes("O(1)") ? "text-green-600" : row[1].includes("log") ? "text-blue-600" : "text-orange-500"}`}>
                            {row[1]}
                          </td>
                          <td className="px-5 py-3 text-gray-600 text-xs">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>🔵 Key Takeaway:</strong> Arrays shine at <strong>random access O(1)</strong>.
                    They struggle with <strong>insertions and deletions in the middle O(n)</strong>
                    because elements have to shift. This is exactly why{" "}
                    <strong>Linked Lists</strong> exist — you'll learn them next!
                  </p>
                </div>
              </section>

              {/* Limitations */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  Limitations of Arrays
                </h2>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    { emoji: "📏", title: "Fixed Size", desc: "In Java, array size is set at declaration and cannot grow. If you need 6 elements but declared 5 — too bad!", bad: true },
                    { emoji: "🔢", title: "Same Data Type Only", desc: "You can't mix int and String in one array. Every slot must hold the same type.", bad: true },
                    { emoji: "🐢", title: "Slow Insert/Delete", desc: "Inserting at the beginning shifts ALL elements — O(n). Linked Lists solve this.", bad: true },
                    { emoji: "💀", title: "No Built-in Bounds Check", desc: "Accessing arr[10] on a size-5 array throws ArrayIndexOutOfBoundsException at runtime!", bad: true },
                  ].map((c) => (
                    <div key={c.title} className="bg-red-50 border-2 border-red-200 rounded-xl p-5 flex gap-3">
                      <span className="text-2xl">{c.emoji}</span>
                      <div>
                        <h3 className="font-bold text-red-700 mb-1">❌ {c.title}</h3>
                        <p className="text-sm text-gray-700 m-0">{c.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> If you need a <strong>resizable array</strong> in Java,
                    use{" "}
                    <code className="bg-white px-1 rounded font-mono">ArrayList</code> from{" "}
                    <code className="bg-white px-1 rounded font-mono">java.util</code>.
                    It grows automatically and still gives O(1) access.
                  </p>
                </div>
              </section>

              {/* Did You Know */}
              <section className="mb-8">
                <div className="bg-[#d9eee1] border border-[#04AA6D] rounded-lg p-6">
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 text-[#04AA6D] mr-2" />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none">
                    {[
                      "In Java, arrays are objects. That's why you can call arr.length on them — it's a property, not a method.",
                      "Java initializes arrays with default values — int arrays get 0, boolean arrays get false, and String arrays get null.",
                      "The famous ArrayList in Java is internally backed by an array that doubles in size when full — that's called a dynamic array.",
                      "When you pass an array to a method in Java, you pass its reference — not a copy. Modifying it inside the method changes the original!",
                    ].map((f) => (
                      <li key={f} className="flex items-start">
                        <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Bottom Nav */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Best/Worst/Average
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  Memory Representation
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* Practice Cards */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                      <Play className="w-6 h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">Practice with Java Compiler</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Declare your own arrays, traverse them, and find min/max/sum — all in our online Java compiler.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                    Open Java Compiler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                      <Book className="w-6 h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">DSA Interview Prep</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Arrays appear in 70% of DSA interview questions. Practice the most common array patterns now.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                    Start Interview Prep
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

export default ArrayIntroPage;