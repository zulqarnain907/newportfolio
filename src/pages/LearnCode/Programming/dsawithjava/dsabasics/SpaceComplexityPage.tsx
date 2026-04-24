// SpaceComplexityPage.tsx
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

const SpaceComplexityPage = () => {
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
          <Button size="sm" className="w-full sm:w-auto font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
            <Play className="w-4 h-4 mr-2" />
            Try it Yourself »
          </Button>
        </div>
      )}
    </div>
  );

  const kw    = "text-blue-600";
  const type  = "text-blue-600";
  const fn    = "text-red-500";
  const str   = "text-green-700";
  const num   = "text-orange-500";
  const cm    = "text-gray-400 italic";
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
              <span className="text-gray-900 font-medium">Space Complexity</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Time Complexity
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                Arrays
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">Space Complexity</h1>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> Space complexity measures <strong>extra memory</strong> your
                  algorithm uses — not the memory taken by the input itself (unless specified).
                  This extra memory is called <strong>auxiliary space</strong>.
                </p>
              </div>

              {/* What is Space Complexity */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  What is Space Complexity?
                </h2>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Space complexity</strong> describes how much
                    additional memory an algorithm needs relative to its input size <code className="bg-gray-200 px-2 py-1 rounded text-sm font-mono text-orange-600">n</code>.
                  </p>
                  <p>
                    Just like time complexity uses Big O to describe speed, space complexity also
                    uses <strong className="text-gray-900">Big O notation</strong> to describe memory usage.
                  </p>
                  <p>
                    It matters when working with <strong className="text-gray-900">large datasets</strong>,
                    memory-constrained devices (mobile, embedded), or when choosing between two
                    algorithms with similar speed.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-orange-500">
                    <div className="text-3xl mb-2">📥</div>
                    <h3 className="font-bold text-gray-900 mb-1">Input Space</h3>
                    <p className="text-sm text-gray-700 m-0">
                      Memory used by the input itself (array, string, etc.).
                      Usually <strong>not counted</strong> in auxiliary space analysis.
                    </p>
                  </div>
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-blue-500">
                    <div className="text-3xl mb-2">⚙️</div>
                    <h3 className="font-bold text-gray-900 mb-1">Auxiliary Space</h3>
                    <p className="text-sm text-gray-700 m-0">
                      Extra memory the algorithm <strong>creates</strong> — variables,
                      arrays, call stack frames, etc. This is what we measure.
                    </p>
                  </div>
                </div>
              </section>

              {/* O(1) Space */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  O(1) — Constant Space
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The algorithm uses a <strong className="text-gray-900">fixed amount of memory</strong> regardless
                  of input size. Only a few variables are created — no new arrays or data structures.
                </p>

                <ExampleShell
                  id="space-o1"
                  code={`public class ConstantSpace {\n    // O(1) space — only uses 'sum' variable\n    public static int sumArray(int[] arr) {\n        int sum = 0;\n        for (int x : arr) {\n            sum += x;\n        }\n        return sum;\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3, 4, 5};\n        System.out.println(sumArray(arr)); // 15\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "ConstantSpace {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// O(1) space — only uses 'sum' variable", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "sumArray", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "sum = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "x : arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            sum += x;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "sum;", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: ", ", color: plain }, { text: "3", color: num }, { text: ", ", color: plain }, { text: "4", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: "};", color: plain }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "sumArray", color: fn }, { text: "(arr)); ", color: plain }, { text: "// 15", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> Only one variable <code className="bg-white px-1 rounded">sum</code> is
                    created no matter how big the array is. That's why it's O(1) space.
                  </p>
                </div>
              </section>

              {/* O(n) Space */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  O(n) — Linear Space
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The algorithm creates a <strong className="text-gray-900">new data structure</strong> that
                  grows proportionally with the input — like copying an array or building a result list.
                </p>

                <ExampleShell
                  id="space-on"
                  code={`public class LinearSpace {\n    // O(n) space — creates a new array of same size\n    public static int[] doubleArray(int[] arr) {\n        int[] result = new int[arr.length]; // n extra slots\n        for (int i = 0; i < arr.length; i++) {\n            result[i] = arr[i] * 2;\n        }\n        return result;\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "LinearSpace {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// O(n) space — creates a new array of same size", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int", color: type }, { text: "[] ", color: plain }, { text: "doubleArray", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] result = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[arr.length]; ", color: plain }, { text: "// n extra slots", color: cm }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < arr.length; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            result[i] = arr[i] * ", color: plain }, { text: "2", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "result;", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* O(n) Recursion Stack */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  O(n) Space — Recursive Call Stack
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Every recursive call adds a <strong className="text-gray-900">frame to the call stack</strong>.
                  If a function calls itself <em>n</em> times before returning, it uses O(n) stack space.
                </p>

                <ExampleShell
                  id="space-rec"
                  code={`public class RecursiveSpace {\n    // O(n) space — n frames on call stack\n    public static int factorial(int n) {\n        if (n == 0) return 1;         // base case\n        return n * factorial(n - 1);  // recursive call\n    }\n\n    public static void main(String[] args) {\n        System.out.println(factorial(5)); // 120\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "RecursiveSpace {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// O(n) space — n frames on call stack", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "factorial", color: fn }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "n) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "if ", color: kw }, { text: "(n == ", color: plain }, { text: "0", color: num }, { text: ") ", color: plain }, { text: "return ", color: kw }, { text: "1", color: num }, { text: ";         ", color: plain }, { text: "// base case", color: cm }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "n * ", color: plain }, { text: "factorial", color: fn }, { text: "(n - ", color: plain }, { text: "1", color: num }, { text: ");  ", color: plain }, { text: "// recursive call", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "factorial", color: fn }, { text: "(", color: plain }, { text: "5", color: num }, { text: ")); ", color: plain }, { text: "// 120", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>

                <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Note:</strong> Calling <code className="bg-white px-1 rounded">factorial(5)</code> creates
                    5 stack frames before unwinding. Deep recursion on large inputs can cause a
                    <strong> StackOverflowError</strong> in Java!
                  </p>
                </div>
              </section>

              {/* O(n²) Space */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  O(n²) — Quadratic Space
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Creating a <strong className="text-gray-900">2D matrix</strong> or nested data structure
                  of size n × n gives quadratic space usage.
                </p>

                <ExampleShell
                  id="space-on2"
                  code={`public class QuadraticSpace {\n    // O(n²) space — n×n matrix\n    public static int[][] createMatrix(int n) {\n        int[][] matrix = new int[n][n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                matrix[i][j] = i + j;\n            }\n        }\n        return matrix;\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "QuadraticSpace {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// O(n²) space — n×n matrix", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int", color: type }, { text: "[][] ", color: plain }, { text: "createMatrix", color: fn }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "n) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[][] matrix = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[n][n];", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < n; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "j = ", color: plain }, { text: "0", color: num }, { text: "; j < n; j++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "                matrix[i][j] = i + j;", color: plain }]} />
                  <CodeLine tokens={[{ text: "            }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "matrix;", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Comparison Table */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Time vs Space — The Trade-off
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Often you can make an algorithm <strong className="text-gray-900">faster by using more memory</strong>,
                  or use <strong className="text-gray-900">less memory by accepting slower speed</strong>.
                  This is called the <strong className="text-gray-900">time-space trade-off</strong>.
                </p>

                <div className="overflow-x-auto rounded-lg border border-gray-300 my-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#E7E9EB] border-b border-gray-300">
                        {["Algorithm", "Time", "Space", "Trade-off"].map((h) => (
                          <th key={h} className="text-left px-4 py-3 font-bold text-gray-900">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Linear Search",    "O(n)",      "O(1)",  "Slow but memory-efficient"],
                        ["Binary Search",    "O(log n)",  "O(1)",  "Fast + memory-efficient (sorted only)"],
                        ["Merge Sort",       "O(n log n)","O(n)",  "Fast sort but needs extra array"],
                        ["Bubble Sort",      "O(n²)",     "O(1)",  "Slow but uses no extra memory"],
                        ["Hash Map Lookup",  "O(1)",      "O(n)",  "Instant lookup but stores all keys"],
                        ["Recursive Fib",    "O(2ⁿ)",     "O(n)",  "Very slow; stack grows with depth"],
                        ["Memoized Fib",     "O(n)",      "O(n)",  "Fast via caching — trades space for speed"],
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#f9f9f9]"}>
                          <td className="px-4 py-3 font-semibold text-gray-900">{row[0]}</td>
                          <td className="px-4 py-3 font-mono font-bold text-orange-600">{row[1]}</td>
                          <td className="px-4 py-3 font-mono font-bold text-blue-600">{row[2]}</td>
                          <td className="px-4 py-3 text-gray-600 text-xs">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> In most real-world applications, <strong>time is more critical than space</strong> —
                    RAM is cheap, but users won't wait. Prefer faster algorithms unless memory is severely constrained.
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
                      "Java's call stack has a default size of ~512KB to 1MB. Deep recursion without a base case will always throw StackOverflowError.",
                      "HashMap in Java uses O(n) space but gives O(1) average lookup — a classic time-space trade-off.",
                      "In-place sorting algorithms like Bubble Sort and Insertion Sort use O(1) auxiliary space — they sort the original array without copies.",
                      "Dynamic Programming (memoization) is literally the technique of trading space for time — storing results to avoid recomputation.",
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
                  Time Complexity
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  Arrays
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
                    Run the recursive factorial and see how deep the call stack goes for large inputs.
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
                    Interviewers often ask "what's the space complexity?" — practice identifying it from code.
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

export default SpaceComplexityPage;