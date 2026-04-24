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
  Zap
} from "lucide-react";
import { Button } from "../../../../../components/ui/button";

const AmortizedAnalysisPage = () => {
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
              <span className="text-gray-900 font-medium">Amortized Analysis</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Complexity Analysis
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                Arrays
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">
                Amortized Analysis
              </h1>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> Amortized analysis gives the <strong>average performance</strong> of an operation over a sequence of operations, 
                  even if some individual operations are expensive. It's like calculating your average monthly expenses — some months are costly, but the average is reasonable.
                </p>
              </div>

              {/* What is Amortized Analysis */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  What is Amortized Analysis?
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  <strong className="text-gray-900">Amortized analysis</strong> is a method for analyzing the 
                  <strong className="text-gray-900"> average time per operation</strong> over a sequence of operations. 
                  It guarantees that even if some operations are expensive, the overall cost over many operations remains low.
                </p>

                <div className="grid md:grid-cols-3 gap-4 my-6">
                  <div className="rounded-xl overflow-hidden border-2 border-green-400">
                    <div className="bg-green-500 px-4 py-3 text-center">
                      <div className="text-3xl">💰</div>
                      <h3 className="font-bold text-white text-lg mt-1">Aggregate Method</h3>
                    </div>
                    <div className="bg-green-50 p-4">
                      <p className="text-sm text-gray-700 text-center">
                        Total cost ÷ number of operations. Simple and intuitive.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden border-2 border-yellow-400">
                    <div className="bg-yellow-500 px-4 py-3 text-center">
                      <div className="text-3xl">🏦</div>
                      <h3 className="font-bold text-white text-lg mt-1">Banker's Method</h3>
                    </div>
                    <div className="bg-yellow-50 p-4">
                      <p className="text-sm text-gray-700 text-center">
                        Prepay for expensive operations using "credits" from cheap operations.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden border-2 border-purple-400">
                    <div className="bg-purple-500 px-4 py-3 text-center">
                      <div className="text-3xl">⚡</div>
                      <h3 className="font-bold text-white text-lg mt-1">Physicist's Method</h3>
                    </div>
                    <div className="bg-purple-50 p-4">
                      <p className="text-sm text-gray-700 text-center">
                        Uses a potential function to measure "energy" of data structure.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Real Life Analogy */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Real Life Analogy 🏦
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Imagine you go to the gym. Most days you pay <strong>$10</strong> for a daily pass. 
                  But every <strong>10th visit</strong>, you buy an annual membership for <strong>$500</strong>. 
                  What's the average cost per visit?
                </p>

                <div className="bg-[#E7E9EB] rounded-xl p-6 my-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 bg-white rounded-lg p-4 border border-gray-200">
                      <span className="text-2xl">📊</span>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 mb-1">Calculation</h4>
                        <p className="text-sm text-gray-700">9 visits × $10 = $90 + $500 = $590 total for 10 visits</p>
                        <p className="text-sm text-gray-700 font-semibold mt-2">Average = $590 ÷ 10 = $59 per visit</p>
                      </div>
                      <div className="bg-green-100 text-green-600 font-mono font-bold text-sm px-3 py-1 rounded-full">
                        O(1) average
                      </div>
                    </div>
                    <div className="flex items-start gap-4 bg-white rounded-lg p-4 border border-gray-200">
                      <span className="text-2xl">💡</span>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 mb-1">Key Insight</h4>
                        <p className="text-sm text-gray-700">
                          Even though one operation was very expensive ($500), the <strong>average cost</strong> over 
                          many operations is still reasonable ($59). This is amortized analysis!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Dynamic Array Example */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Dynamic Array (ArrayList in Java)
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  When an ArrayList fills up, it creates a new array of double size and copies all elements.
                  This resize operation is expensive O(n), but it happens rarely.
                </p>

                {/* Aggregate Method Example */}
                <ExampleShell
                  id="aggregate"
                  label="Aggregate Method — ArrayList Add Operation"
                  accentColor="border-green-500"
                  code={`// When we add n elements to an ArrayList:\n// Cost = 1 + 2 + 4 + 8 + ... + n (when resizing)\n// Total cost ≈ 2n - 1\n// Amortized cost per operation = (2n - 1) / n ≈ O(1)`}
                >
                  <CodeLine tokens={[{ text: "// When we add n elements to an ArrayList:", color: cm }]} />
                  <CodeLine tokens={[{ text: "// Cost = ", color: plain }, { text: "1", color: num }, { text: " + ", color: plain }, { text: "2", color: num }, { text: " + ", color: plain }, { text: "4", color: num }, { text: " + ", color: plain }, { text: "8", color: num }, { text: " + ... + n (when resizing)", color: cm }]} />
                  <CodeLine tokens={[{ text: "// Total cost ≈ ", color: plain }, { text: "2n - 1", color: num }, { text: "", color: cm }]} />
                  <CodeLine tokens={[{ text: "// Amortized cost per operation = (2n - 1) / n ≈ O(1)", color: cm }]} />
                </ExampleShell>

                {/* Full Implementation */}
                <ExampleShell
                  id="dynamic"
                  label="Dynamic Array Implementation in Java"
                  accentColor="border-orange-500"
                  code={`public class DynamicArray<T> {
    private Object[] arr;
    private int size;
    
    public DynamicArray() {
        arr = new Object[1];
        size = 0;
    }
    
    public void add(T element) {
        if (size == arr.length) {
            resize(); // Expensive O(n) operation
        }
        arr[size++] = element; // Cheap O(1) operation
    }
    
    private void resize() {
        Object[] newArr = new Object[arr.length * 2];
        for (int i = 0; i < arr.length; i++) {
            newArr[i] = arr[i];
        }
        arr = newArr;
    }
}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "DynamicArray<T> {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "private ", color: kw }, { text: "Object", color: type }, { text: "[] arr;", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "private ", color: kw }, { text: "int ", color: type }, { text: "size;", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "DynamicArray", color: fn }, { text: "() {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "arr = ", color: kw }, { text: "new ", color: kw }, { text: "Object", color: type }, { text: "[", color: plain }, { text: "1", color: num }, { text: "];", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "size = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "void ", color: type }, { text: "add", color: fn }, { text: "(T element) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "if ", color: kw }, { text: "(size == arr.length) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "resize", color: fn }, { text: "(); ", color: plain }, { text: "// Expensive O(n) operation", color: cm }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        arr[size++] = element; ", color: plain }, { text: "// Cheap O(1) operation", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Stack with Multipop Example */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Stack with MultiPop
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Consider a stack that supports push (O(1)) and multipop(k) which pops up to k elements (O(k)). 
                  Even though multipop can be expensive, amortized analysis shows each operation is O(1) on average.
                </p>

                <ExampleShell
                  id="stack"
                  label="Stack with MultiPop — Amortized Analysis"
                  accentColor="border-blue-500"
                  code={`public class Stack {
    private Stack<Integer> stack = new Stack<>();
    
    public void push(int x) {
        stack.push(x); // O(1)
    }
    
    public void multiPop(int k) {
        int count = Math.min(k, stack.size());
        for (int i = 0; i < count; i++) {
            stack.pop(); // Each pop is O(1)
        }
    }
    
    // Analysis: Each element can be popped at most once
    // Total pops over n operations ≤ n
    // Amortized cost per operation = O(1)
}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "Stack {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "private ", color: kw }, { text: "Stack<Integer>", color: type }, { text: " stack = ", color: kw }, { text: "new ", color: kw }, { text: "Stack<>", color: type }, { text: "();", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "void ", color: type }, { text: "push", color: fn }, { text: "(int x) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        stack.", color: plain }, { text: "push", color: fn }, { text: "(x); ", color: plain }, { text: "// O(1)", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "void ", color: type }, { text: "multiPop", color: fn }, { text: "(int k) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "count = ", color: plain }, { text: "Math", color: type }, { text: ".min(k, stack.size());", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < count; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            stack.", color: plain }, { text: "pop", color: fn }, { text: "(); ", color: plain }, { text: "// Each pop is O(1)", color: cm }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// Analysis: Each element can be popped at most once", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// Total pops over n operations ≤ n", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// Amortized cost per operation = O(1)", color: cm }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Comparison Table */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Amortized vs Average vs Worst Case
                </h2>

                <div className="overflow-x-auto rounded-lg border border-gray-300 my-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#E7E9EB] border-b border-gray-300">
                        {["Analysis Type", "What It Measures", "When to Use", "Example"].map((h) => (
                          <th key={h} className="text-left px-4 py-3 font-bold text-gray-900 whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Worst Case", "Maximum time for a single operation", "Real-time systems, critical operations", "Hash table collision → O(n)"],
                        ["Average Case", "Expected time for random input", "Typical applications", "Hash table average → O(1)"],
                        ["Amortized", "Average over sequence of operations", "Data structures with rare expensive ops", "Dynamic array → O(1) amortized"],
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#f9f9f9]"}>
                          <td className="px-4 py-3 font-semibold text-gray-900">{row[0]}</td>
                          <td className="px-4 py-3 text-gray-700">{row[1]}</td>
                          <td className="px-4 py-3 text-gray-700">{row[2]}</td>
                          <td className="px-4 py-3 text-gray-500 text-xs">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Key Insight:</strong> Amortized analysis is more realistic than worst-case 
                    but more rigorous than average-case. It guarantees good performance over time without 
                    making probabilistic assumptions about input distribution.
                  </p>
                </div>
              </section>

              {/* Common Data Structures with Amortized O(1) */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Data Structures with Amortized O(1) Operations
                </h2>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    { ds: "ArrayList / Vector", ops: "add()", cost: "O(1) amortized", reason: "Doubles capacity when full" },
                    { ds: "HashMap / HashSet", ops: "put(), get()", cost: "O(1) amortized", reason: "Rehashing when load factor exceeded" },
                    { ds: "Stack with multipop", ops: "push(), pop(), multipop()", cost: "O(1) amortized", reason: "Each element pushed/popped once" },
                    { ds: "Disjoint Set (Union-Find)", ops: "find(), union()", cost: "O(α(n)) amortized", reason: "Path compression + union by rank" },
                    { ds: "Self-balancing BST", ops: "insert(), delete()", cost: "O(log n) amortized", reason: "Rebalancing operations" },
                  ].map((item, i) => (
                    <div key={i} className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                          <Zap className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{item.ds}</h4>
                          <p className="text-xs text-gray-500 mt-1">{item.ops}</p>
                          <p className="text-sm text-green-600 font-semibold mt-1">{item.cost}</p>
                          <p className="text-xs text-gray-500 mt-1">{item.reason}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Banker's Method Example */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Banker's Method Explained
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The Banker's method prepays for future expensive operations. We assign "credits" to cheap 
                  operations that will be used to pay for expensive ones later.
                </p>

                <div className="bg-[#FFF4A3] rounded-xl p-6 my-6">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">🏦</div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">Dynamic Array with Banker's Method</h3>
                      <p className="text-sm text-gray-700 mb-3">
                        For each add operation, we charge 3 credits:<br/>
                        • 1 credit pays for the current add<br/>
                        • 2 credits are saved for future resizes<br/>
                        When resize happens, we use saved credits to pay for copying elements.
                      </p>
                      <div className="bg-white rounded-lg p-3">
                        <p className="text-sm font-mono text-gray-800">
                          Total credits = 3n<br/>
                          Cost of resizes = 2n<br/>
                          Credits never negative ✅
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Practice Problems */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Practice Problems
                </h2>

                <div className="space-y-3 my-6">
                  {[
                    "If you push 100 elements into an ArrayList (starting size 1, doubling each resize), how many total copy operations occur?",
                    "What's the amortized cost of incrementing a binary counter from 0 to n?",
                    "In a stack with multipop, prove that the amortized cost of each operation is O(1).",
                    "Why is HashMap lookup considered O(1) amortized even though collisions can cause O(n) worst case?",
                  ].map((q, i) => (
                    <div key={i} className="bg-[#E7E9EB] rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-[#04AA6D] shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700">{q}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Summary */}
              <section className="mb-8">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 text-[#04AA6D] mr-2" />
                    Summary
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none">
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                      <span><strong>Amortized analysis</strong> gives average performance over a sequence of operations</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                      <span>Three methods: <strong>Aggregate, Banker's, Physicist's</strong></span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                      <span><strong>Dynamic arrays</strong> and <strong>hash tables</strong> have O(1) amortized insert</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                      <span>Amortized analysis explains why some operations are "expensive but rare"</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                      <span>More practical than worst-case, more rigorous than average-case</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Bottom Nav */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Complexity Analysis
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
                    <h3 className="font-bold text-lg text-gray-900">Run Amortized Analysis Simulation</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Visualize how dynamic array resizing works and calculate amortized cost with different growth factors.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                    Open Simulator
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                      <Book className="w-6 h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">Interview Questions</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Top companies ask about amortized analysis for dynamic arrays, hash tables, and union-find.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                    Practice Interview Questions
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

export default AmortizedAnalysisPage;