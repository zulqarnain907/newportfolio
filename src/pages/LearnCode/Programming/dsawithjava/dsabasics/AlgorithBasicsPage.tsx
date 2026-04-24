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

const AlgorithmBasicsPage = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const codeLinearSearch = `public class LinearSearch {
    public static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i; // found at index i
            }
        }
        return -1; // not found
    }

    public static void main(String[] args) {
        int[] arr = {5, 3, 8, 1, 9, 2};
        int result = linearSearch(arr, 8);
        System.out.println("Found at index: " + result); // Output: 2
    }
}`;

  const codeBigO = `// O(1) — Constant Time
int getFirst(int[] arr) {
    return arr[0]; // always one step
}

// O(n) — Linear Time
void printAll(int[] arr) {
    for (int x : arr) {    // grows with input
        System.out.println(x);
    }
}

// O(n²) — Quadratic Time
void printPairs(int[] arr) {
    for (int i = 0; i < arr.length; i++) {       // nested
        for (int j = 0; j < arr.length; j++) {   // loops
            System.out.println(arr[i] + ", " + arr[j]);
        }
    }
}`;

  const codeBestWorst = `public class SearchExample {
    // Best Case  → O(1): target is at index 0
    // Worst Case → O(n): target is at last index or not found
    // Average    → O(n/2) ≈ O(n)

    public static int search(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }
}`;

  const CodeBlock = ({
    code,
    id,
    showTry = true,
  }: {
    code: string;
    id: string;
    showTry?: boolean;
  }) => (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">Example</span>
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
      </div>
      <div className="bg-white p-6 border-l-4 border-orange-500 overflow-x-auto">
        <pre className="text-sm">
          <code className="text-gray-900 font-mono">{code}</code>
        </pre>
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

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">
        {/* Main Content */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-4 h-4" />
              <span>DSA with Java</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Algorithm Basics</span>
            </div>

            {/* Top Prev/Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                DSA HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white"
              >
                Arrays
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">

              {/* Title */}
              <h1 className="text-4xl font-bold mb-4 text-gray-900">
                Algorithm Basics
              </h1>

              {/* Intro Note */}
              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> This chapter introduces core concepts
                  that apply to every algorithm you will ever write. Take your
                  time here — these ideas will follow you throughout the entire
                  DSA series.
                </p>
              </div>

              {/* ── What is an Algorithm ── */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block"></span>
                  What is an Algorithm?
                </h2>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p>
                    An <strong className="text-gray-900">algorithm</strong> is a
                    step-by-step set of instructions to solve a problem or
                    accomplish a task.
                  </p>
                  <p>
                    Think of it like a <strong className="text-gray-900">recipe</strong> —
                    you follow clearly defined steps in a specific order to get a
                    predictable result every time.
                  </p>
                  <p>
                    In programming, algorithms tell the computer{" "}
                    <strong className="text-gray-900">exactly what to do</strong> and
                    in what order to do it.
                  </p>
                </div>

                {/* 3-card grid */}
                <div className="grid md:grid-cols-3 gap-4 my-6">
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-orange-500">
                    <div className="text-3xl mb-2">📥</div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">Input</h3>
                    <p className="text-sm text-gray-700 m-0">
                      Data given to the algorithm to work with
                    </p>
                  </div>
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-blue-500">
                    <div className="text-3xl mb-2">⚙️</div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">Process</h3>
                    <p className="text-sm text-gray-700 m-0">
                      Steps performed to transform the input
                    </p>
                  </div>
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-green-500">
                    <div className="text-3xl mb-2">📤</div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">Output</h3>
                    <p className="text-sm text-gray-700 m-0">
                      The final result after processing
                    </p>
                  </div>
                </div>
              </section>

              {/* ── Why Learn DSA ── */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block"></span>
                  Why Learn DSA?
                </h2>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p>
                    DSA stands for{" "}
                    <strong className="text-gray-900">
                      Data Structures and Algorithms
                    </strong>
                    .
                  </p>
                  <p>
                    It is the foundation of computer science and is tested in
                    almost every{" "}
                    <strong className="text-gray-900">
                      technical interview at top companies
                    </strong>{" "}
                    like Google, Amazon, and Microsoft.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    { emoji: "🚀", title: "Write faster code", desc: "Efficient algorithms handle millions of records in milliseconds" },
                    { emoji: "🧠", title: "Think like an engineer", desc: "Break any problem into clear, logical steps" },
                    { emoji: "💼", title: "Ace interviews", desc: "DSA is the #1 topic in FAANG and product company interviews" },
                    { emoji: "🔧", title: "Build better software", desc: "Choose the right data structure for every situation" },
                  ].map((card) => (
                    <div
                      key={card.title}
                      className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-orange-500"
                    >
                      <div className="text-2xl mb-2">{card.emoji}</div>
                      <h3 className="font-bold text-gray-900 mb-1">{card.title}</h3>
                      <p className="text-sm text-gray-700 m-0">{card.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Time & Space Complexity ── */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block"></span>
                  Time & Space Complexity
                </h2>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p>
                    When we write an algorithm, we measure its efficiency in two
                    ways:
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-orange-500">
                    <div className="text-3xl mb-2">⏱️</div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      Time Complexity
                    </h3>
                    <p className="text-sm text-gray-700 m-0">
                      How long does the algorithm take to run as the input size
                      grows? Measured in number of{" "}
                      <strong>operations</strong>, not seconds.
                    </p>
                  </div>
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-blue-500">
                    <div className="text-3xl mb-2">💾</div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      Space Complexity
                    </h3>
                    <p className="text-sm text-gray-700 m-0">
                      How much <strong>memory</strong> does the algorithm use as
                      the input size grows?
                    </p>
                  </div>
                </div>

                <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Note:</strong> We always analyze complexity in
                    terms of the <strong>input size n</strong> — how does
                    performance scale as <em>n</em> gets larger?
                  </p>
                </div>
              </section>

              {/* ── Big O Notation ── */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block"></span>
                  Big O Notation
                </h2>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Big O Notation</strong> is
                    the standard way to describe how an algorithm's runtime or
                    memory grows relative to input size.
                  </p>
                  <p>
                    It describes the{" "}
                    <strong className="text-gray-900">worst-case scenario</strong>{" "}
                    — the maximum time or space an algorithm could ever need.
                  </p>
                  <p>
                    We write it as{" "}
                    <code className="bg-gray-200 px-2 py-1 rounded text-sm text-orange-600 font-mono">
                      O(...)
                    </code>{" "}
                    where <em>...</em> is a mathematical expression involving{" "}
                    <strong>n</strong>.
                  </p>
                </div>

                <CodeBlock code={codeBigO} id="bigO" />

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-6">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> We drop constants and lower-order
                    terms. <code className="bg-white px-1 rounded">O(2n)</code>{" "}
                    simplifies to <code className="bg-white px-1 rounded">O(n)</code>,
                    and{" "}
                    <code className="bg-white px-1 rounded">O(n² + n)</code>{" "}
                    simplifies to{" "}
                    <code className="bg-white px-1 rounded">O(n²)</code>.
                  </p>
                </div>
              </section>

              {/* ── Common Complexities Table ── */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block"></span>
                  Common Complexities
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Listed from <strong className="text-green-600">fastest</strong> to{" "}
                  <strong className="text-red-600">slowest</strong>:
                </p>

                <div className="overflow-x-auto rounded-lg border border-gray-300 my-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#E7E9EB] border-b border-gray-300">
                        <th className="text-left px-4 py-3 font-bold text-gray-900">
                          Big O
                        </th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">
                          Name
                        </th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">
                          Example
                        </th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">
                          Speed
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { big: "O(1)", name: "Constant", example: "Array index access", speed: "⚡ Fastest", color: "text-green-600" },
                        { big: "O(log n)", name: "Logarithmic", example: "Binary Search", speed: "✅ Fast", color: "text-green-500" },
                        { big: "O(n)", name: "Linear", example: "Linear Search", speed: "🟡 OK", color: "text-yellow-600" },
                        { big: "O(n log n)", name: "Linearithmic", example: "Merge Sort", speed: "🟠 Moderate", color: "text-orange-500" },
                        { big: "O(n²)", name: "Quadratic", example: "Bubble Sort", speed: "🔴 Slow", color: "text-red-500" },
                        { big: "O(2ⁿ)", name: "Exponential", example: "Recursive Fibonacci", speed: "💀 Very Slow", color: "text-red-700" },
                      ].map((row, i) => (
                        <tr
                          key={row.big}
                          className={i % 2 === 0 ? "bg-white" : "bg-[#f9f9f9]"}
                        >
                          <td className="px-4 py-3 font-mono font-bold text-orange-600">
                            {row.big}
                          </td>
                          <td className="px-4 py-3 text-gray-800">{row.name}</td>
                          <td className="px-4 py-3 text-gray-600">{row.example}</td>
                          <td className={`px-4 py-3 font-semibold ${row.color}`}>
                            {row.speed}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Best / Worst / Average ── */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block"></span>
                  Best / Worst / Average Case
                </h2>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p>
                    The same algorithm can behave differently depending on the
                    input. We describe this using three cases:
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4 my-6">
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-green-500">
                    <div className="text-2xl mb-2">🟢</div>
                    <h3 className="font-bold text-gray-900 mb-1">Best Case — Ω</h3>
                    <p className="text-sm text-gray-700 m-0">
                      The minimum time needed. The most favorable possible input.
                      Denoted with <strong>Omega (Ω)</strong>.
                    </p>
                  </div>
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-red-500">
                    <div className="text-2xl mb-2">🔴</div>
                    <h3 className="font-bold text-gray-900 mb-1">Worst Case — O</h3>
                    <p className="text-sm text-gray-700 m-0">
                      The maximum time needed. This is what Big O measures — the
                      upper bound.
                    </p>
                  </div>
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-yellow-500">
                    <div className="text-2xl mb-2">🟡</div>
                    <h3 className="font-bold text-gray-900 mb-1">Average Case — Θ</h3>
                    <p className="text-sm text-gray-700 m-0">
                      Expected time for a typical random input. Denoted with{" "}
                      <strong>Theta (Θ)</strong>.
                    </p>
                  </div>
                </div>

                <CodeBlock code={codeBestWorst} id="bestWorst" showTry={false} />
              </section>

              {/* ── Types of Algorithms ── */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block"></span>
                  Types of Algorithms
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Algorithms are grouped by the technique they use to solve
                  problems. You will study each of these in detail later:
                </p>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    { emoji: "🔍", title: "Searching", desc: "Find an element in a data structure — Linear Search, Binary Search" },
                    { emoji: "🔄", title: "Sorting", desc: "Arrange elements in order — Bubble, Merge, Quick Sort" },
                    { emoji: "🔁", title: "Recursion", desc: "A function that calls itself to break a problem into smaller subproblems" },
                    { emoji: "🌳", title: "Divide & Conquer", desc: "Split the problem in half, solve each half, combine — Merge Sort, Binary Search" },
                    { emoji: "💰", title: "Greedy", desc: "Pick the locally optimal choice at each step — Dijkstra, Huffman Coding" },
                    { emoji: "🧩", title: "Dynamic Programming", desc: "Store results of subproblems to avoid recomputation — Fibonacci, Knapsack" },
                  ].map((card) => (
                    <div
                      key={card.title}
                      className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-orange-500 flex gap-3"
                    >
                      <span className="text-2xl">{card.emoji}</span>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">
                          {card.title}
                        </h3>
                        <p className="text-sm text-gray-700 m-0">{card.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Your First Algorithm ── */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block"></span>
                  Your First Algorithm in Java
                </h2>
                <p className="text-gray-700 leading-relaxed mb-2">
                  Let's write a{" "}
                  <strong className="text-gray-900">Linear Search</strong> — one
                  of the simplest algorithms. It checks every element one by one
                  until it finds the target.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Time Complexity:{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-orange-600 font-mono">
                    O(n)
                  </code>{" "}
                  — in the worst case we check every element.
                </p>

                <CodeBlock code={codeLinearSearch} id="linearSearch" />

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-6">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> Notice how the loop runs at most{" "}
                    <strong>n times</strong> (once per element). That's exactly
                    why we call it <strong>O(n)</strong> — linear time.
                  </p>
                </div>
              </section>

              {/* ── Did You Know ── */}
              <section className="mb-8">
                <div className="bg-[#d9eee1] border border-[#04AA6D] rounded-lg p-6">
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 text-[#04AA6D] mr-2" />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none">
                    {[
                      "The word \"algorithm\" comes from the name of Persian mathematician Al-Khwarizmi (9th century AD).",
                      "Google's search engine uses hundreds of algorithms working together to rank billions of pages in milliseconds.",
                      "Java is one of the most popular languages for teaching DSA because of its strict typing and clear OOP structure.",
                      "Big O notation was introduced by German mathematician Paul Bachmann in 1894 — long before computers existed!",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ── Bottom Prev/Next ── */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  DSA HOME
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  Arrays
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── Practice Cards ── */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                      <Play className="w-6 h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      Practice with Java Compiler
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Run and modify the examples above directly in our online Java
                    compiler — no setup needed.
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
                    <h3 className="font-bold text-lg text-gray-900">
                      DSA Interview Preparation
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Practice algorithm questions asked at top companies with
                    hints and full Java solutions.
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

export default AlgorithmBasicsPage;