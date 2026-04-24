// TimeComplexityPage.tsx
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

const TimeComplexityPage = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  // ── Reusable highlighted code renderer ──
  type Token = { text: string; color: string };
  const CodeLine = ({ tokens }: { tokens: Token[] }) => (
    <div>
      {tokens.map((t, i) => (
        <span key={i} className={t.color}>
          {t.text}
        </span>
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
  }: {
    id: string;
    code: string;
    children: React.ReactNode;
    showTry?: boolean;
  }) => (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">Example</span>
        <CopyButton code={code} id={id} />
      </div>
      <div className="bg-white p-6 border-l-4 border-orange-500 overflow-x-auto">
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

  // ── colour palette (reused everywhere) ──
  const kw = "text-blue-600";       // keyword: public, static, void, int, for, return, if
  const type = "text-blue-600";     // types
  const fn = "text-red-500";        // method / function names
  const str = "text-green-700";     // string literals
  const num = "text-orange-500";    // numbers
  const cm = "text-gray-400 italic"; // comments
  const plain = "text-gray-900";    // everything else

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
              <span className="text-gray-900 font-medium">Time Complexity</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Algorithm Basics
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                Space Complexity
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">Time Complexity</h1>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> Time complexity does <strong>not</strong> measure actual clock time.
                  It measures how the <strong>number of operations</strong> grows as input size <em>n</em> increases.
                </p>
              </div>

              {/* What is Time Complexity */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  What is Time Complexity?
                </h2>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Time complexity</strong> is a way to describe how the runtime
                    of an algorithm scales as the input size <code className="bg-gray-200 px-2 py-1 rounded text-sm font-mono text-orange-600">n</code> grows.
                  </p>
                  <p>
                    We don't say "this takes 3 seconds" because that depends on the computer.
                    Instead we say "this takes <strong className="text-gray-900">O(n) operations</strong>" —
                    which is true on every machine.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "📦", title: "n = 10", desc: "Fast on any algorithm", border: "border-green-500" },
                    { emoji: "📦📦📦", title: "n = 10,000", desc: "Slow algorithms start to struggle", border: "border-yellow-500" },
                    { emoji: "📦".repeat(5), title: "n = 1,000,000", desc: "Only efficient algorithms survive", border: "border-red-500" },
                  ].map((c) => (
                    <div key={c.title} className={`bg-[#E7E9EB] p-5 rounded-lg border-l-4 ${c.border}`}>
                      <div className="text-2xl mb-2">{c.emoji}</div>
                      <h3 className="font-bold text-gray-900 mb-1">{c.title}</h3>
                      <p className="text-sm text-gray-700 m-0">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* O(1) */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  O(1) — Constant Time
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The algorithm always takes the <strong className="text-gray-900">same number of steps</strong> no
                  matter how large the input is. Accessing an array index is a classic example.
                </p>

                <ExampleShell
                  id="o1"
                  code={`public class ConstantTime {\n    public static int getFirst(int[] arr) {\n        return arr[0]; // always 1 step\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {10, 20, 30, 40, 50};\n        System.out.println(getFirst(arr)); // 10\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "ConstantTime {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "getFirst", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "arr[", color: plain }, { text: "0", color: num }, { text: "]; ", color: plain }, { text: "// always 1 step", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "10", color: num }, { text: ", ", color: plain }, { text: "20", color: num }, { text: ", ", color: plain }, { text: "30", color: num }, { text: ", ", color: plain }, { text: "40", color: num }, { text: ", ", color: plain }, { text: "50", color: num }, { text: "};", color: plain }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "getFirst", color: fn }, { text: "(arr)); ", color: plain }, { text: "// 10", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> Whether the array has 5 or 5 million elements,
                    <code className="bg-white px-1 rounded mx-1">arr[0]</code> always takes exactly 1 step. That's O(1).
                  </p>
                </div>
              </section>

              {/* O(n) */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  O(n) — Linear Time
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The number of operations grows <strong className="text-gray-900">directly proportional</strong> to
                  the input size. If n doubles, the runtime doubles too.
                </p>

                <ExampleShell
                  id="on"
                  code={`public class LinearTime {\n    public static void printAll(int[] arr) {\n        for (int i = 0; i < arr.length; i++) {\n            System.out.println(arr[i]);\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3, 4, 5};\n        printAll(arr);\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "LinearTime {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "printAll", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < arr.length; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            System.out.", color: plain }, { text: "println", color: fn }, { text: "(arr[i]);", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: ", ", color: plain }, { text: "3", color: num }, { text: ", ", color: plain }, { text: "4", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: "};", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "printAll", color: fn }, { text: "(arr);", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* O(log n) */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  O(log n) — Logarithmic Time
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The algorithm <strong className="text-gray-900">halves the problem</strong> with each step.
                  Even with 1 billion elements, it takes only ~30 steps. Binary Search is the best example.
                </p>

                <ExampleShell
                  id="ologn"
                  code={`public class LogarithmicTime {\n    public static int binarySearch(int[] arr, int target) {\n        int left = 0, right = arr.length - 1;\n        while (left <= right) {\n            int mid = (left + right) / 2;\n            if (arr[mid] == target) return mid;\n            else if (arr[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "LogarithmicTime {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "binarySearch", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr, ", color: plain }, { text: "int ", color: type }, { text: "target) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "left = ", color: plain }, { text: "0", color: num }, { text: ", right = arr.length - ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "while ", color: kw }, { text: "(left <= right) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "int ", color: type }, { text: "mid = (left + right) / ", color: plain }, { text: "2", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(arr[mid] == target) ", color: plain }, { text: "return ", color: kw }, { text: "mid;", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "else if ", color: kw }, { text: "(arr[mid] < target) left = mid + ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "else ", color: kw }, { text: "right = mid - ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "-", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>

                <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Note:</strong> Binary Search only works on <strong>sorted arrays</strong>.
                    Each iteration cuts the search space in half — that's why it's O(log n).
                  </p>
                </div>
              </section>

              {/* O(n²) */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  O(n²) — Quadratic Time
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Typically caused by <strong className="text-gray-900">nested loops</strong>. For every element,
                  you loop through all elements again. Bubble Sort is a classic example.
                </p>

                <ExampleShell
                  id="on2"
                  code={`public class QuadraticTime {\n    public static void bubbleSort(int[] arr) {\n        int n = arr.length;\n        for (int i = 0; i < n - 1; i++) {\n            for (int j = 0; j < n - i - 1; j++) {\n                if (arr[j] > arr[j + 1]) {\n                    int temp = arr[j];\n                    arr[j] = arr[j + 1];\n                    arr[j + 1] = temp;\n                }\n            }\n        }\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "QuadraticTime {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "bubbleSort", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "n = arr.length;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < n - ", color: plain }, { text: "1", color: num }, { text: "; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "j = ", color: plain }, { text: "0", color: num }, { text: "; j < n - i - ", color: plain }, { text: "1", color: num }, { text: "; j++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "                ", color: plain }, { text: "if ", color: kw }, { text: "(arr[j] > arr[j + ", color: plain }, { text: "1", color: num }, { text: "]) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "                    ", color: plain }, { text: "int ", color: type }, { text: "temp = arr[j];", color: plain }]} />
                  <CodeLine tokens={[{ text: "                    ", color: plain }, { text: "arr[j] = arr[j + ", color: plain }, { text: "1", color: num }, { text: "];", color: plain }]} />
                  <CodeLine tokens={[{ text: "                    ", color: plain }, { text: "arr[j + ", color: plain }, { text: "1", color: num }, { text: "] = temp;", color: plain }]} />
                  <CodeLine tokens={[{ text: "                }", color: plain }]} />
                  <CodeLine tokens={[{ text: "            }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Comparison Table */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Comparing Time Complexities
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  How many operations each complexity requires for different input sizes:
                </p>

                <div className="overflow-x-auto rounded-lg border border-gray-300 my-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#E7E9EB] border-b border-gray-300">
                        {["n (input size)", "O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²)"].map((h) => (
                          <th key={h} className="text-left px-4 py-3 font-bold text-gray-900">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["10",       "1", "3",  "10",      "33",        "100"],
                        ["100",      "1", "7",  "100",     "664",       "10,000"],
                        ["1,000",    "1", "10", "1,000",   "9,966",     "1,000,000"],
                        ["1,000,000","1", "20", "1,000,000","~20,000,000","1,000,000,000,000"],
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#f9f9f9]"}>
                          <td className="px-4 py-3 font-bold text-gray-900">{row[0]}</td>
                          <td className="px-4 py-3 font-semibold text-green-600">{row[1]}</td>
                          <td className="px-4 py-3 font-semibold text-green-500">{row[2]}</td>
                          <td className="px-4 py-3 font-semibold text-yellow-600">{row[3]}</td>
                          <td className="px-4 py-3 font-semibold text-orange-500">{row[4]}</td>
                          <td className="px-4 py-3 font-semibold text-red-600">{row[5]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> Notice how O(n²) explodes at large inputs.
                    This is why choosing the right algorithm matters enormously in real applications.
                  </p>
                </div>
              </section>

              {/* Rules for calculating */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Rules for Calculating Time Complexity
                </h2>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    { emoji: "1️⃣", title: "Drop constants", desc: 'O(2n) simplifies to O(n). Constants don\'t matter at scale.' },
                    { emoji: "2️⃣", title: "Drop lower-order terms", desc: "O(n² + n) simplifies to O(n²). The dominant term wins." },
                    { emoji: "3️⃣", title: "Sequential steps → add", desc: "Two separate loops = O(n) + O(n) = O(2n) = O(n)." },
                    { emoji: "4️⃣", title: "Nested steps → multiply", desc: "A loop inside a loop = O(n) × O(n) = O(n²)." },
                  ].map((c) => (
                    <div key={c.title} className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-orange-500">
                      <div className="text-2xl mb-2">{c.emoji}</div>
                      <h3 className="font-bold text-gray-900 mb-1">{c.title}</h3>
                      <p className="text-sm text-gray-700 m-0">{c.desc}</p>
                    </div>
                  ))}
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
                      "An O(log n) algorithm on 1 billion items takes only ~30 steps. An O(n²) on 1 million items takes 1 trillion steps.",
                      "Google processes ~8.5 billion searches per day. Without O(log n) algorithms, this would be physically impossible.",
                      "The 'n' in Big O always refers to the size of the input, not the value of the elements.",
                      "In Java, ArrayList.get(index) is O(1) but LinkedList.get(index) is O(n) — the data structure changes complexity!",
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
                  Algorithm Basics
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  Space Complexity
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
                    Run each complexity example and measure actual output — see O(1) vs O(n²) in action.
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
                    Time complexity is asked in every FAANG interview. Practice identifying Big O from code.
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

export default TimeComplexityPage;