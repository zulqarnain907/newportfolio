// ArrayRotationPage.tsx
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
  RotateCw,
  RefreshCw,
  Sliders,
} from "lucide-react";
import { Button } from "../../../../../components/ui/button";

const ArrayRotationPage = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [rotationCount, setRotationCount] = useState<number>(2);
  const [rotationDirection, setRotationDirection] = useState<"left" | "right">("right");
  const [activeExample, setActiveExample] = useState<number | null>(null);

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
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300 shadow-sm">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <CopyButton code={code} id={id} />
      </div>
      <div className={`bg-white p-6 border-l-4 ${accentColor} overflow-x-auto`}>
        <pre className="text-sm font-mono leading-6 whitespace-pre-wrap">{children}</pre>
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

  const kw = "text-blue-600 font-medium";
  const type = "text-blue-500";
  const fn = "text-red-500";
  const cm = "text-gray-400 italic";
  const plain = "text-gray-900";

  // Interactive Array State
  const baseArray = [1, 2, 3, 4, 5, 6, 7];
  const [array, setArray] = useState([...baseArray]);

  const rotateArray = () => {
    const k = rotationCount % array.length;
    if (rotationDirection === "right") {
      const rotated = [...array.slice(-k), ...array.slice(0, array.length - k)];
      setArray(rotated);
    } else {
      const rotated = [...array.slice(k), ...array.slice(0, k)];
      setArray(rotated);
    }
  };

  const resetArray = () => setArray([...baseArray]);

  // Juggling Algorithm Visualization Steps
  const jugglingSteps = [
    { step: 1, desc: "Calculate GCD of n=7 and d=2", formula: "GCD(7,2) = 1", highlight: [0,1,2,3,4,5,6] },
    { step: 2, desc: "Number of sets = GCD = 1", sets: ["Set 0: [0,2,4,6,1,3,5]"] },
    { step: 3, desc: "Move elements within each set", result: [3,4,5,6,7,1,2] },
  ];

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">
        <main className="flex-1 w-full bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6 flex-wrap">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-4 h-4" />
              <span>DSA with Java</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Array Rotation</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8 flex-col sm:flex-row gap-4">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white w-full sm:w-auto">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Memory Representation
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white w-full sm:w-auto">
                Array Reversal
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">

              {/* Hero Banner */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 mb-8 text-white">
                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <span className="bg-white bg-opacity-20 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    DSA Series — Arrays
                  </span>
                </div>
                <h1 className="text-4xl font-extrabold mb-3 text-white">Array Rotation</h1>
                <p className="text-purple-100 text-lg leading-relaxed m-0">
                  Master the art of <strong className="text-white">rotating arrays efficiently</strong>.
                  From brute force to optimized algorithms — understand how to shift elements with O(1) space.
                </p>
              </div>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> Array rotation is a classic interview problem. 
                  The key insight is that rotation by k positions is equivalent to <strong>reversal of subarrays</strong>.
                </p>
              </div>

              {/* Interactive Rotation Playground */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-purple-500 mr-3 rounded inline-block" />
                  Interactive Rotation Playground
                </h2>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 shadow-md border border-purple-100">
                  <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-6">
                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                      <div className="flex items-center gap-3 bg-white rounded-full px-4 py-2 shadow-sm">
                        <span className="text-sm font-bold text-gray-700">Rotate:</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setRotationDirection("left")}
                            className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                              rotationDirection === "left" 
                                ? "bg-purple-600 text-white shadow-md" 
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                          >
                            Left
                          </button>
                          <button
                            onClick={() => setRotationDirection("right")}
                            className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                              rotationDirection === "right" 
                                ? "bg-pink-600 text-white shadow-md" 
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                          >
                            Right
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 bg-white rounded-full px-4 py-2 shadow-sm">
                        <Sliders className="w-4 h-4 text-gray-500" />
                        <input
                          type="range"
                          min="0"
                          max="7"
                          value={rotationCount}
                          onChange={(e) => setRotationCount(parseInt(e.target.value))}
                          className="w-32 accent-purple-600"
                        />
                        <span className="font-mono font-bold text-purple-600 min-w-[3rem]">
                          {rotationCount}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={rotateArray}
                          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 shadow-md"
                        >
                          <RotateCw className="w-4 h-4 mr-2" />
                          Rotate
                        </Button>
                        <Button
                          onClick={resetArray}
                          variant="outline"
                          className="border-gray-300 hover:bg-gray-50"
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Reset
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Array Visualization */}
                  <div className="bg-white rounded-xl p-6 shadow-inner">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 text-center">
                      Current Array State
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                      {array.map((value, idx) => (
                        <div
                          key={idx}
                          className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 border-2 border-purple-300 flex flex-col items-center justify-center transition-all hover:scale-105 shadow-sm"
                        >
                          <span className="text-xl font-bold text-purple-800">{value}</span>
                          <span className="text-xs text-gray-500">[{idx}]</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-4 text-center">
                    Try rotating {rotationDirection} by {rotationCount} positions
                  </p>
                </div>
              </section>

              {/* Methods Overview */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-purple-500 mr-3 rounded inline-block" />
                  Rotation Methods: From Brute Force to Optimal
                </h2>
                <div className="grid md:grid-cols-3 gap-4 my-6">
                  {[
                    { name: "Method 1", title: "Temporary Array", complexity: "Time: O(n), Space: O(n)", desc: "Simple but uses extra space", color: "blue" },
                    { name: "Method 2", title: "Rotate One by One", complexity: "Time: O(n*k), Space: O(1)", desc: "Slow for large k", color: "orange" },
                    { name: "Method 3", title: "Juggling Algorithm", complexity: "Time: O(n), Space: O(1)", desc: "Optimal — uses GCD", color: "green" },
                    { name: "Method 4", title: "Reversal Algorithm", complexity: "Time: O(n), Space: O(1)", desc: "Elegant and easy to implement", color: "purple" },
                  ].map((m) => (
                    <div key={m.name} className={`bg-${m.color}-50 border-2 border-${m.color}-300 rounded-xl p-4 hover:shadow-lg transition-all`}>
                      <h3 className={`font-bold text-${m.color}-700 mb-1`}>{m.title}</h3>
                      <p className="text-xs font-mono text-gray-600">{m.complexity}</p>
                      <p className="text-xs text-gray-500 mt-2">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Reversal Algorithm — Most Important */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-purple-500 mr-3 rounded inline-block" />
                  The Reversal Algorithm (Most Elegant)
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The reversal algorithm is the <strong className="text-gray-900">most elegant and efficient</strong> way to rotate an array in O(n) time with O(1) extra space. It's based on a simple insight:
                </p>
                <div className="bg-purple-50 border-2 border-purple-300 rounded-2xl p-6 my-6">
                  <div className="text-center">
                    <code className="text-xl font-mono font-bold text-purple-700 bg-white px-4 py-2 rounded-lg border border-purple-200 inline-block">
                      rotate(arr, d) = reverse(arr, 0, n-1) → reverse(arr, 0, d-1) → reverse(arr, d, n-1)
                    </code>
                  </div>
                </div>

                {/* Visual Steps */}
                <div className="space-y-4 my-6">
                  {[
                    { step: "Step 1", action: "Reverse entire array", before: [1,2,3,4,5,6,7], after: [7,6,5,4,3,2,1], color: "bg-blue-100 border-blue-400" },
                    { step: "Step 2", action: "Reverse first d elements (d=2)", before: [7,6,5,4,3,2,1], after: [6,7,5,4,3,2,1], color: "bg-green-100 border-green-400" },
                    { step: "Step 3", action: "Reverse remaining n-d elements", before: [6,7,5,4,3,2,1], after: [6,7,1,2,3,4,5], color: "bg-purple-100 border-purple-400" },
                  ].map((s, idx) => (
                    <div key={idx} className={`${s.color} border-l-4 rounded-lg p-4`}>
                      <p className="font-bold text-sm mb-2">{s.step}: {s.action}</p>
                      <div className="flex flex-wrap gap-2 items-center">
                        <span className="text-xs font-mono text-gray-500">Before:</span>
                        <div className="flex gap-1">
                          {s.before.map((val, i) => (
                            <div key={i} className="w-8 h-8 bg-white border rounded flex items-center justify-center text-xs font-mono">{val}</div>
                          ))}
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400" />
                        <span className="text-xs font-mono text-gray-500">After:</span>
                        <div className="flex gap-1">
                          {s.after.map((val, i) => (
                            <div key={i} className="w-8 h-8 bg-white border rounded flex items-center justify-center text-xs font-mono">{val}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <ExampleShell
                  id="reversal"
                  label="Reversal Algorithm Implementation"
                  code={`public class ArrayRotation {\n    // Function to reverse array from start to end\n    static void reverse(int[] arr, int start, int end) {\n        while (start < end) {\n            int temp = arr[start];\n            arr[start] = arr[end];\n            arr[end] = temp;\n            start++;\n            end--;\n        }\n    }\n\n    static void rotateRight(int[] arr, int d) {\n        int n = arr.length;\n        d = d % n; // Handle d > n\n        reverse(arr, 0, n - 1);     // Reverse entire array\n        reverse(arr, 0, d - 1);     // Reverse first d elements\n        reverse(arr, d, n - 1);     // Reverse remaining elements\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3, 4, 5, 6, 7};\n        rotateRight(arr, 2);\n        System.out.println(Arrays.toString(arr)); // [6, 7, 1, 2, 3, 4, 5]\n    }\n}`}
                  accentColor="border-purple-500"
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "ArrayRotation {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// Function to reverse array from start to end", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "reverse", color: fn }, { text: "(int[] arr, int start, int end) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "while (start < end) {", color: kw }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "int temp = arr[start];", color: plain }]} />
                  <CodeLine tokens={[{ text: "            arr[start] = arr[end];", color: plain }]} />
                  <CodeLine tokens={[{ text: "            arr[end] = temp;", color: plain }]} />
                  <CodeLine tokens={[{ text: "            start++;", color: plain }]} />
                  <CodeLine tokens={[{ text: "            end--;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "rotateRight", color: fn }, { text: "(int[] arr, int d) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        int n = arr.length;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        d = d % n; ", color: plain }, { text: "// Handle d > n", color: cm }]} />
                  <CodeLine tokens={[{ text: "        reverse(arr, 0, n - 1);     ", color: plain }, { text: "// Reverse entire array", color: cm }]} />
                  <CodeLine tokens={[{ text: "        reverse(arr, 0, d - 1);     ", color: plain }, { text: "// Reverse first d elements", color: cm }]} />
                  <CodeLine tokens={[{ text: "        reverse(arr, d, n - 1);     ", color: plain }, { text: "// Reverse remaining elements", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Juggling Algorithm */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-purple-500 mr-3 rounded inline-block" />
                  Juggling Algorithm (Space Optimized)
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The juggling algorithm uses the <strong className="text-gray-900">GCD of n and d</strong> to divide the array into sets and rotates elements within each set. It achieves O(n) time with O(1) extra space.
                </p>
                
                <div className="bg-gray-900 rounded-2xl p-6 my-6 overflow-x-auto">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                    Juggling Algorithm Visualization
                  </p>
                  <div className="space-y-4">
                    {jugglingSteps.map((step, idx) => (
                      <div key={idx} className="border-b border-gray-700 pb-3 last:border-0" onMouseEnter={() => setActiveExample(idx)} onMouseLeave={() => setActiveExample(null)}>
                        <p className="text-sm text-green-400 font-mono mb-2">Step {step.step}: {step.desc}</p>
                        <p className="text-xs text-gray-300 font-mono">{step.formula}</p>
                        {activeExample === idx && step.result && (
                          <div className="flex gap-1 mt-2">
                            {step.result.map((val, i) => (
                              <div key={i} className="w-8 h-8 bg-gray-800 border border-gray-600 rounded flex items-center justify-center text-xs text-white">{val}</div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <ExampleShell
                  id="juggling"
                  label="Juggling Algorithm"
                  code={`public class JugglingRotation {\n    static int gcd(int a, int b) {\n        if (b == 0) return a;\n        return gcd(b, a % b);\n    }\n\n    static void rotateLeft(int[] arr, int d) {\n        int n = arr.length;\n        d = d % n;\n        int sets = gcd(n, d);\n        \n        for (int i = 0; i < sets; i++) {\n            int temp = arr[i];\n            int j = i;\n            while (true) {\n                int k = j + d;\n                if (k >= n) k -= n;\n                if (k == i) break;\n                arr[j] = arr[k];\n                j = k;\n            }\n            arr[j] = temp;\n        }\n    }\n}`}
                  accentColor="border-green-500"
                >
                  <CodeLine tokens={[{ text: "    ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "gcd", color: fn }, { text: "(int a, int b) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        if (b == 0) return a;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        return gcd(b, a % b);", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "rotateLeft", color: fn }, { text: "(int[] arr, int d) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        int n = arr.length;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        d = d % n;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        int sets = gcd(n, d);", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for (int i = 0; i < sets; i++) {", color: kw }]} />
                  <CodeLine tokens={[{ text: "            int temp = arr[i];", color: plain }]} />
                  <CodeLine tokens={[{ text: "            int j = i;", color: plain }]} />
                  <CodeLine tokens={[{ text: "            while (true) {", color: kw }]} />
                  <CodeLine tokens={[{ text: "                int k = j + d;", color: plain }]} />
                  <CodeLine tokens={[{ text: "                if (k >= n) k -= n;", color: plain }]} />
                  <CodeLine tokens={[{ text: "                if (k == i) break;", color: plain }]} />
                  <CodeLine tokens={[{ text: "                arr[j] = arr[k];", color: plain }]} />
                  <CodeLine tokens={[{ text: "                j = k;", color: plain }]} />
                  <CodeLine tokens={[{ text: "            }", color: plain }]} />
                  <CodeLine tokens={[{ text: "            arr[j] = temp;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Complexity Analysis */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-purple-500 mr-3 rounded inline-block" />
                  Complexity Comparison
                </h2>
                <div className="overflow-x-auto rounded-xl border border-gray-200 my-6 shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-purple-600 text-white">
                        {["Algorithm", "Time Complexity", "Space Complexity", "Best For"].map((h) => (
                          <th key={h} className="text-left px-5 py-4 font-bold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { alg: "Temporary Array", time: "O(n)", space: "O(n)", best: "Small arrays, simplicity" },
                        { alg: "Rotate One by One", time: "O(n*k)", space: "O(1)", best: "Very small k values" },
                        { alg: "Juggling Algorithm", time: "O(n)", space: "O(1)", best: "When GCD is large" },
                        { alg: "Reversal Algorithm", time: "O(n)", space: "O(1)", best: "Most interviews — clean code" },
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-purple-50"}>
                          <td className="px-5 py-3 font-semibold text-gray-800">{row.alg}</td>
                          <td className="px-5 py-3 font-mono text-gray-600">{row.time}</td>
                          <td className="px-5 py-3 font-mono text-gray-600">{row.space}</td>
                          <td className="px-5 py-3 text-gray-600">{row.best}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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
                      "Rotation by k is equivalent to rotation by k % n — rotating an array of size 7 by 9 positions is same as rotating by 2!",
                      "The reversal algorithm is used in many programming languages' standard libraries for rotation.",
                      "In real-time systems, juggling algorithm is preferred because it has predictable memory access patterns.",
                      "Python's collections.deque supports O(1) rotation using a doubly linked list — different from array rotation!",
                    ].map((f) => (
                      <li key={f} className="flex items-start">
                        <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Practice Cards */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                      <RotateCw className="w-6 h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">Practice with Java Compiler</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Implement all three rotation algorithms and benchmark them with large arrays (n=100000, k=50000). Compare their performance.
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
                    <h3 className="font-bold text-lg text-gray-900">Common Interview Variations</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Practice: Search in rotated sorted array, find rotation count, rotate matrix 90 degrees, left rotation vs right rotation.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                    View Problems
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

export default ArrayRotationPage;