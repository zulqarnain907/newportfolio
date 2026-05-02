import { useState } from "react";
import { Button } from "../../../../../components/ui/button";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  CheckCircle,
  Copy,
  Check,
  Zap,
  Clock,
  Calculator,
  Brain
} from "lucide-react";

const PrefixSumPage = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [activeExample, setActiveExample] = useState<"basic" | "range" | "2d">("basic");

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
    accentColor = "border-orange-500",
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
          <Button size="sm" className="w-full sm:w-auto font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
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
              <span>Arrays</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Prefix Sum</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Array Operations
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                Kadane's Algorithm
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">
                Prefix Sum Array
              </h1>

              <div className="bg-gradient-to-r from-purple-100 to-pink-100 border-l-4 border-purple-500 p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 What is Prefix Sum?</strong> A prefix sum array is an array where each element at index i 
                  stores the sum of all elements from index 0 to i in the original array. It's a simple yet powerful 
                  technique to answer <strong>range sum queries in O(1) time!</strong>
                </p>
              </div>

              {/* Visual Example */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-purple-500 mr-3 rounded inline-block" />
                  Visual Understanding 🎨
                </h2>
                
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 my-6">
                  <p className="text-center font-semibold text-gray-700 mb-4">Original Array</p>
                  <div className="flex justify-center gap-2 mb-8">
                    {[3, 5, 2, 8, 1].map((num, i) => (
                      <div key={i} className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                        {num}
                      </div>
                    ))}
                  </div>
                  
                  <p className="text-center font-semibold text-gray-700 mb-4">↓ Calculate Prefix Sum ↓</p>
                  
                  <p className="text-center font-semibold text-gray-700 mb-4">Prefix Sum Array</p>
                  <div className="flex justify-center gap-2">
                    {[
                      { val: 3, sum: "3", color: "bg-green-500" },
                      { val: 5, sum: "3+5=8", color: "bg-yellow-500" },
                      { val: 2, sum: "8+2=10", color: "bg-orange-500" },
                      { val: 8, sum: "10+8=18", color: "bg-red-500" },
                      { val: 1, sum: "18+1=19", color: "bg-purple-500" },
                    ].map((item, i) => (
                      <div key={i} className="text-center">
                        <div className={`w-16 h-16 ${item.color} rounded-lg flex items-center justify-center text-white font-bold text-xl mb-2`}>
                          {item.val}
                        </div>
                        <div className="text-xs text-gray-600">{item.sum}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Why Prefix Sum */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-green-500 mr-3 rounded inline-block" />
                  Why Use Prefix Sum? 🚀
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4 my-6">
                  <div className="bg-red-50 rounded-xl p-5 border-l-4 border-red-500">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-red-500" />
                      <h3 className="font-bold text-red-700">Without Prefix Sum</h3>
                    </div>
                    <p className="text-sm text-gray-700">Sum from index L to R = O(n) time</p>
                    <p className="text-sm text-gray-700 mt-2">For Q queries: <strong className="text-red-600">O(Q × n)</strong></p>
                    <div className="mt-3 bg-red-100 rounded p-2 text-center">
                      <span className="font-mono text-red-600">Slow for multiple queries!</span>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 rounded-xl p-5 border-l-4 border-green-500">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-5 h-5 text-green-500" />
                      <h3 className="font-bold text-green-700">With Prefix Sum</h3>
                    </div>
                    <p className="text-sm text-gray-700">Sum from index L to R = O(1) time!</p>
                    <p className="text-sm text-gray-700 mt-2">For Q queries: <strong className="text-green-600">O(n + Q)</strong></p>
                    <div className="mt-3 bg-green-100 rounded p-2 text-center">
                      <span className="font-mono text-green-600">Super fast! ⚡</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Implementation */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  Implementation in Java 💻
                </h2>

                <ExampleShell
                  id="prefix-implementation"
                  label="Building Prefix Sum Array"
                  accentColor="border-blue-500"
                  code={`public static int[] buildPrefixSum(int[] arr) {
    int n = arr.length;
    int[] prefix = new int[n];
    
    prefix[0] = arr[0];
    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }
    
    return prefix;
}

// Get sum from L to R in O(1)
public static int rangeSum(int[] prefix, int L, int R) {
    if (L == 0) return prefix[R];
    return prefix[R] - prefix[L - 1];
}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int", color: type }, { text: "[] ", color: plain }, { text: "buildPrefixSum", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int", color: type }, { text: " n = arr.length;", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int", color: type }, { text: "[] prefix = ", color: kw }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[n];", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    prefix[0] = arr[0];", color: plain }]} />
                  <CodeLine tokens={[{ text: "    for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = 1; i < n; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        prefix[i] = prefix[i - 1] + arr[i];", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "return ", color: kw }, { text: "prefix;", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Range Query Examples */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Range Sum Queries 🎯
                </h2>

                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setActiveExample("basic")}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      activeExample === "basic"
                        ? "bg-orange-500 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    Basic Query
                  </button>
                  <button
                    onClick={() => setActiveExample("range")}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      activeExample === "range"
                        ? "bg-orange-500 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    Multiple Queries
                  </button>
                  <button
                    onClick={() => setActiveExample("2d")}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      activeExample === "2d"
                        ? "bg-orange-500 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    2D Prefix Sum
                  </button>
                </div>

                {activeExample === "basic" && (
                  <ExampleShell
                    id="basic-query"
                    label="Basic Range Sum Query"
                    accentColor="border-orange-500"
                    code={`int[] arr = {3, 5, 2, 8, 1};
int[] prefix = buildPrefixSum(arr);

// Sum from index 1 to 3: arr[1] + arr[2] + arr[3] = 5+2+8 = 15
int sum = rangeSum(prefix, 1, 3);
System.out.println("Sum from index 1 to 3: " + sum); // Output: 15

// Sum from index 0 to 4: 3+5+2+8+1 = 19
int total = rangeSum(prefix, 0, 4);
System.out.println("Total sum: " + total); // Output: 19`}
                  >
                    <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "3", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: ", ", color: plain }, { text: "8", color: num }, { text: ", ", color: plain }, { text: "1", color: num }, { text: "};", color: plain }]} />
                    <CodeLine tokens={[{ text: "int", color: type }, { text: "[] prefix = ", color: plain }, { text: "buildPrefixSum", color: fn }, { text: "(arr);", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "// Sum from index 1 to 3: arr[1] + arr[2] + arr[3] = 5+2+8 = 15", color: cm }]} />
                    <CodeLine tokens={[{ text: "int", color: type }, { text: " sum = ", color: plain }, { text: "rangeSum", color: fn }, { text: "(prefix, ", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "3", color: num }, { text: ");", color: plain }]} />
                    <CodeLine tokens={[{ text: "System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "\"Sum from index 1 to 3: \" + sum); ", color: cm }, { text: "// Output: 15", color: cm }]} />
                  </ExampleShell>
                )}

                {activeExample === "range" && (
                  <ExampleShell
                    id="multiple-queries"
                    label="Efficient Multiple Queries"
                    accentColor="border-green-500"
                    code={`// Process Q queries in O(n + Q) time
int[] arr = {3, 5, 2, 8, 1};
int[] prefix = buildPrefixSum(arr);

// Query 1: sum from 0 to 2
int sum1 = rangeSum(prefix, 0, 2); // 3+5+2 = 10

// Query 2: sum from 2 to 4  
int sum2 = rangeSum(prefix, 2, 4); // 2+8+1 = 11

// Query 3: sum from 1 to 3
int sum3 = rangeSum(prefix, 1, 3); // 5+2+8 = 15

System.out.println(sum1 + ", " + sum2 + ", " + sum3);
// Output: 10, 11, 15`}
                  >
                    <CodeLine tokens={[{ text: "// Process Q queries in O(n + Q) time", color: cm }]} />
                    <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "3", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: ", ", color: plain }, { text: "8", color: num }, { text: ", ", color: plain }, { text: "1", color: num }, { text: "};", color: plain }]} />
                    <CodeLine tokens={[{ text: "int", color: type }, { text: "[] prefix = ", color: plain }, { text: "buildPrefixSum", color: fn }, { text: "(arr);", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "// Query 1: sum from 0 to 2", color: cm }]} />
                    <CodeLine tokens={[{ text: "int ", color: type }, { text: "sum1 = ", color: plain }, { text: "rangeSum", color: fn }, { text: "(prefix, ", color: plain }, { text: "0", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: "); ", color: cm }, { text: "// 3+5+2 = 10", color: cm }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "System.out.", color: plain }, { text: "println", color: fn }, { text: "(sum1 + \", \" + sum2 + \", \" + sum3); ", color: cm }]} />
                  </ExampleShell>
                )}

                {activeExample === "2d" && (
                  <ExampleShell
                    id="2d-prefix"
                    label="2D Prefix Sum"
                    accentColor="border-purple-500"
                    code={`// 2D Prefix Sum for matrix sum queries
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

// Sum of submatrix from (1,1) to (2,2)
// Elements: 5 + 6 + 8 + 9 = 28
int sum = getSubmatrixSum(matrix, 1, 1, 2, 2); // O(1) after preprocessing`}
                  >
                    <CodeLine tokens={[{ text: "// 2D Prefix Sum for matrix sum queries", color: cm }]} />
                    <CodeLine tokens={[{ text: "int", color: type }, { text: "[][] matrix = {", color: plain }]} />
                    <CodeLine tokens={[{ text: "    {", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: ", ", color: plain }, { text: "3", color: num }, { text: "},", color: plain }]} />
                    <CodeLine tokens={[{ text: "    {", color: plain }, { text: "4", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: ", ", color: plain }, { text: "6", color: num }, { text: "},", color: plain }]} />
                    <CodeLine tokens={[{ text: "    {", color: plain }, { text: "7", color: num }, { text: ", ", color: plain }, { text: "8", color: num }, { text: ", ", color: plain }, { text: "9", color: num }, { text: "}", color: plain }]} />
                    <CodeLine tokens={[{ text: "};", color: plain }]} />
                  </ExampleShell>
                )}
              </section>

              {/* Common Problems */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-red-500 mr-3 rounded inline-block" />
                  Common Problems Solved with Prefix Sum 🔥
                </h2>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    { problem: "Subarray Sum Equals K", desc: "Count subarrays with sum equal to K", difficulty: "Medium", color: "bg-yellow-100 border-yellow-400" },
                    { problem: "Range Sum Query", desc: "Answer multiple range sum queries efficiently", difficulty: "Easy", color: "bg-green-100 border-green-400" },
                    { problem: "Equilibrium Index", desc: "Find index where left sum equals right sum", difficulty: "Easy", color: "bg-blue-100 border-blue-400" },
                    { problem: "Product of Array Except Self", desc: "Compute product of all elements except current", difficulty: "Medium", color: "bg-purple-100 border-purple-400" },
                    { problem: "Subarray with Given Sum", desc: "Find subarray with specific sum (non-negative)", difficulty: "Medium", color: "bg-orange-100 border-orange-400" },
                  ].map((item, i) => (
                    <div key={i} className={`${item.color} rounded-xl p-4 border-l-4`}>
                      <h4 className="font-bold text-gray-900">{item.problem}</h4>
                      <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                      <span className="inline-block mt-2 text-xs font-semibold text-gray-500 bg-white px-2 py-1 rounded">
                        {item.difficulty}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Time & Space Complexity */}
              <section className="mb-8">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <Calculator className="w-5 h-5 mr-2" />
                    Complexity Analysis
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                      <p className="font-semibold">⏱️ Time Complexity</p>
                      <p className="text-2xl font-bold mt-1">O(n)</p>
                      <p className="text-sm opacity-90">to build prefix array</p>
                      <p className="text-2xl font-bold mt-2">O(1)</p>
                      <p className="text-sm opacity-90">per range query!</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                      <p className="font-semibold">💾 Space Complexity</p>
                      <p className="text-2xl font-bold mt-1">O(n)</p>
                      <p className="text-sm opacity-90">for storing prefix array</p>
                      <p className="text-sm mt-2">Can be optimized to O(1) if queries are sequential</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Practice Problems */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-indigo-500 mr-3 rounded inline-block" />
                  Practice Problems 📝
                </h2>

                <div className="space-y-3 my-6">
                  {[
                    "Given an array, find the number of subarrays with sum equal to 0",
                    "Find the equilibrium index where left sum equals right sum",
                    "Given an array and multiple queries, find sum of each query range",
                    "Find the maximum sum subarray after modifying one element to 10",
                    "Balance the array by finding the minimum prefix sum",
                  ].map((q, i) => (
                    <div key={i} className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <Brain className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700">{q}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Summary */}
              <section className="mb-8">
                <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-6 border border-green-200">
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    Summary
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-0.5">✓</span>
                      <span>Prefix sum enables <strong className="text-green-700">O(1) range sum queries</strong> after O(n) preprocessing</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-0.5">✓</span>
                      <span>Formula: <strong className="font-mono bg-white px-2 py-0.5 rounded">sum(L,R) = prefix[R] - prefix[L-1]</strong> (if L&gt;0)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-0.5">✓</span>
                      <span>Perfect for <strong>multiple range sum queries</strong> on static arrays</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-0.5">✓</span>
                      <span>Can be extended to <strong>2D matrices</strong> for submatrix sum queries</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-0.5">✓</span>
                      <span>Extra space <strong>O(n)</strong> but worth it for query efficiency</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Bottom Nav */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Array Operations
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  Kadane's Algorithm
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </article>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PrefixSumPage;