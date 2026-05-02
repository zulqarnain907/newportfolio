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
  Calculator,
  Target,
  Rocket
} from "lucide-react";

const KadanesAlgorithmPage = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [activeExample, setActiveExample] = useState<"basic" | "negative" | "allNegative">("basic");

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

  // Visualization steps for Kadane's Algorithm
  const steps = [
    { index: 0, num: -2, currentMax: -2, globalMax: -2, desc: "Start at index 0: maxEndingHere = -2" },
    { index: 1, num: 1, currentMax: 1, globalMax: 1, desc: "At index 1: max(-2+1, 1) = 1, update global max to 1" },
    { index: 2, num: -3, currentMax: -2, globalMax: 1, desc: "At index 2: max(1+(-3), -3) = -2, global max stays 1" },
    { index: 3, num: 4, currentMax: 4, globalMax: 4, desc: "At index 3: max(-2+4, 4) = 4, update global max to 4" },
    { index: 4, num: -1, currentMax: 3, globalMax: 4, desc: "At index 4: max(4+(-1), -1) = 3, global max stays 4" },
    { index: 5, num: 2, currentMax: 5, globalMax: 5, desc: "At index 5: max(3+2, 2) = 5, update global max to 5" },
    { index: 6, num: 1, currentMax: 6, globalMax: 6, desc: "At index 6: max(5+1, 1) = 6, update global max to 6" },
  ];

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
              <span className="text-gray-900 font-medium">Kadane's Algorithm</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Prefix Sum
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                Sliding Window
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">
                Kadane's Algorithm
              </h1>

              <div className="bg-gradient-to-r from-red-100 to-orange-100 border-l-4 border-red-500 p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>🔥 What is Kadane's Algorithm?</strong> It's a brilliant algorithm that finds the 
                  <strong className="text-red-600"> maximum sum of a contiguous subarray</strong> in O(n) time! 
                  Used by Google, Amazon, and Meta in interviews.
                </p>
              </div>

              {/* Problem Statement */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-red-500 mr-3 rounded inline-block" />
                  The Problem 🎯
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Given an array of integers (which can include negative numbers), find the contiguous subarray 
                  that has the <strong className="text-red-600">largest sum</strong>.
                </p>

                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 my-6">
                  <p className="text-center font-semibold text-gray-700 mb-4">Example Array</p>
                  <div className="flex justify-center gap-2 mb-6">
                    {[-2, 1, -3, 4, -1, 2, 1, -5, 4].map((num, i) => (
                      <div key={i} className={`w-14 h-14 rounded-lg flex items-center justify-center text-white font-bold text-lg ${
                        num < 0 ? 'bg-red-400' : 'bg-green-500'
                      }`}>
                        {num}
                      </div>
                    ))}
                  </div>
                  <div className="bg-green-100 rounded-lg p-4 text-center">
                    <p className="text-lg font-bold text-green-700">Maximum Subarray Sum = 6</p>
                    <p className="text-sm text-gray-600 mt-1">Subarray: [4, -1, 2, 1]</p>
                  </div>
                </div>
              </section>

              {/* Visual Walkthrough */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  Visual Walkthrough 👀
                </h2>
                <p className="text-gray-700 mb-4">
                  Watch how Kadane's algorithm works step by step on array: <strong className="font-mono">[-2, 1, -3, 4, -1, 2, 1, -5, 4]</strong>
                </p>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6">
                  <div className="mb-6">
                    <div className="flex justify-center gap-2 mb-4">
                      {steps.slice(0, step + 1).map((s, i) => (
                        <div key={i} className="text-center">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-sm ${
                            s.num < 0 ? 'bg-red-400 text-white' : 'bg-green-500 text-white'
                          }`}>
                            {s.num}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">[{s.index}]</div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <p className="font-mono text-sm">
                        Current Max: <span className="text-blue-600 font-bold">{steps[step]?.currentMax}</span> | 
                        Global Max: <span className="text-green-600 font-bold">{steps[step]?.globalMax}</span>
                      </p>
                      <p className="text-sm text-gray-600 mt-2">{steps[step]?.desc}</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => setStep(Math.max(0, step - 1))}
                      disabled={step === 0}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-300 hover:bg-blue-600 transition"
                    >
                      ← Previous
                    </button>
                    <button
                      onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
                      disabled={step === steps.length - 1}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-300 hover:bg-blue-600 transition"
                    >
                      Next →
                    </button>
                    <button
                      onClick={() => setStep(0)}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </section>

              {/* Implementation */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-green-500 mr-3 rounded inline-block" />
                  Implementation in Java 💻
                </h2>

                <ExampleShell
                  id="kadane-implementation"
                  label="Kadane's Algorithm Implementation"
                  accentColor="border-green-500"
                  code={`public static int kadane(int[] arr) {
    int maxEndingHere = arr[0];
    int maxSoFar = arr[0];
    
    for (int i = 1; i < arr.length; i++) {
        maxEndingHere = Math.max(arr[i], maxEndingHere + arr[i]);
        maxSoFar = Math.max(maxSoFar, maxEndingHere);
    }
    
    return maxSoFar;
}

// Example usage
int[] arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
int maxSum = kadane(arr);
System.out.println("Maximum subarray sum: " + maxSum); // Output: 6`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "kadane", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int ", color: type }, { text: "maxEndingHere = arr[0];", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int ", color: type }, { text: "maxSoFar = arr[0];", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = 1; i < arr.length; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        maxEndingHere = ", color: plain }, { text: "Math", color: type }, { text: ".max(arr[i], maxEndingHere + arr[i]);", color: plain }]} />
                  <CodeLine tokens={[{ text: "        maxSoFar = ", color: plain }, { text: "Math", color: type }, { text: ".max(maxSoFar, maxEndingHere);", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "return ", color: kw }, { text: "maxSoFar;", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Different Cases */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-purple-500 mr-3 rounded inline-block" />
                  Test Different Cases 🧪
                </h2>

                <div className="flex gap-2 mb-6 flex-wrap">
                  <button
                    onClick={() => setActiveExample("basic")}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      activeExample === "basic"
                        ? "bg-purple-500 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    Mixed Numbers
                  </button>
                  <button
                    onClick={() => setActiveExample("negative")}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      activeExample === "negative"
                        ? "bg-purple-500 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    All Negative
                  </button>
                  <button
                    onClick={() => setActiveExample("allNegative")}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      activeExample === "allNegative"
                        ? "bg-purple-500 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    All Positive
                  </button>
                </div>

                {activeExample === "basic" && (
                  <ExampleShell
                    id="mixed"
                    label="Mixed Numbers (Positives & Negatives)"
                    accentColor="border-purple-500"
                    code={`int[] arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
int result = kadane(arr);
System.out.println(result); // Output: 6

// Subarray: [4, -1, 2, 1]`}
                  >
                    <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "-2", color: num }, { text: ", ", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "-3", color: num }, { text: ", ", color: plain }, { text: "4", color: num }, { text: ", ", color: plain }, { text: "-1", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: ", ", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "-5", color: num }, { text: ", ", color: plain }, { text: "4", color: num }, { text: "};", color: plain }]} />
                    <CodeLine tokens={[{ text: "int", color: type }, { text: " result = ", color: plain }, { text: "kadane", color: fn }, { text: "(arr);", color: plain }]} />
                    <CodeLine tokens={[{ text: "System.out.", color: plain }, { text: "println", color: fn }, { text: "(result); ", color: cm }, { text: "// Output: 6", color: cm }]} />
                  </ExampleShell>
                )}

                {activeExample === "negative" && (
                  <ExampleShell
                    id="all-negative"
                    label="All Negative Numbers"
                    accentColor="border-red-500"
                    code={`int[] arr = {-3, -1, -7, -2, -9};
int result = kadane(arr);
System.out.println(result); // Output: -1

// For all negatives, returns the largest (closest to zero) element`}
                  >
                    <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "-3", color: num }, { text: ", ", color: plain }, { text: "-1", color: num }, { text: ", ", color: plain }, { text: "-7", color: num }, { text: ", ", color: plain }, { text: "-2", color: num }, { text: ", ", color: plain }, { text: "-9", color: num }, { text: "};", color: plain }]} />
                    <CodeLine tokens={[{ text: "int", color: type }, { text: " result = ", color: plain }, { text: "kadane", color: fn }, { text: "(arr);", color: plain }]} />
                    <CodeLine tokens={[{ text: "System.out.", color: plain }, { text: "println", color: fn }, { text: "(result); ", color: cm }, { text: "// Output: -1", color: cm }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "// For all negatives, returns the largest (closest to zero) element", color: cm }]} />
                  </ExampleShell>
                )}

                {activeExample === "allNegative" && (
                  <ExampleShell
                    id="all-positive"
                    label="All Positive Numbers"
                    accentColor="border-green-500"
                    code={`int[] arr = {1, 2, 3, 4, 5};
int result = kadane(arr);
System.out.println(result); // Output: 15

// For all positives, returns sum of entire array`}
                  >
                    <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: ", ", color: plain }, { text: "3", color: num }, { text: ", ", color: plain }, { text: "4", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: "};", color: plain }]} />
                    <CodeLine tokens={[{ text: "int", color: type }, { text: " result = ", color: plain }, { text: "kadane", color: fn }, { text: "(arr);", color: plain }]} />
                    <CodeLine tokens={[{ text: "System.out.", color: plain }, { text: "println", color: fn }, { text: "(result); ", color: cm }, { text: "// Output: 15", color: cm }]} />
                  </ExampleShell>
                )}
              </section>

              {/* Intuition & Explanation */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-yellow-500 mr-3 rounded inline-block" />
                  The Intuition 💡
                </h2>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  <div className="bg-yellow-50 rounded-xl p-5 border-l-4 border-yellow-500">
                    <h3 className="font-bold text-yellow-800 mb-2">Key Insight</h3>
                    <p className="text-sm text-gray-700">
                      At each position, you have two choices:
                    </p>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600">1️⃣</span>
                        <span>Start a new subarray at current element</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600">2️⃣</span>
                        <span>Extend the previous subarray by adding current element</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 rounded-xl p-5 border-l-4 border-blue-500">
                    <h3 className="font-bold text-blue-800 mb-2">The Formula</h3>
                    <div className="bg-white rounded-lg p-3 text-center font-mono">
                      maxEndingHere[i] = max(arr[i], maxEndingHere[i-1] + arr[i])
                    </div>
                    <p className="text-sm text-gray-700 mt-3">
                      Then track the maximum of all maxEndingHere values.
                    </p>
                  </div>
                </div>
              </section>

              {/* Advanced: Return Subarray */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-indigo-500 mr-3 rounded inline-block" />
                  Return the Subarray 📍
                </h2>

                <ExampleShell
                  id="kadane-subarray"
                  label="Kadane's Algorithm with Subarray Indices"
                  accentColor="border-indigo-500"
                  code={`public static int[] kadaneWithSubarray(int[] arr) {
    int maxEndingHere = arr[0];
    int maxSoFar = arr[0];
    int start = 0, end = 0, tempStart = 0;
    
    for (int i = 1; i < arr.length; i++) {
        if (arr[i] > maxEndingHere + arr[i]) {
            maxEndingHere = arr[i];
            tempStart = i;
        } else {
            maxEndingHere = maxEndingHere + arr[i];
        }
        
        if (maxEndingHere > maxSoFar) {
            maxSoFar = maxEndingHere;
            start = tempStart;
            end = i;
        }
    }
    
    return new int[]{maxSoFar, start, end};
}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int", color: type }, { text: "[] ", color: plain }, { text: "kadaneWithSubarray", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int ", color: type }, { text: "maxEndingHere = arr[0];", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int ", color: type }, { text: "maxSoFar = arr[0];", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int ", color: type }, { text: "start = ", color: plain }, { text: "0", color: num }, { text: ", end = ", color: plain }, { text: "0", color: num }, { text: ", tempStart = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = 1; i < arr.length; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        if ", color: kw }, { text: "(arr[i] > maxEndingHere + arr[i]) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            maxEndingHere = arr[i];", color: plain }]} />
                  <CodeLine tokens={[{ text: "            tempStart = i;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        } ", color: kw }, { text: "else ", color: kw }, { text: "{", color: plain }]} />
                  <CodeLine tokens={[{ text: "            maxEndingHere = maxEndingHere + arr[i];", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        if ", color: kw }, { text: "(maxEndingHere > maxSoFar) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            maxSoFar = maxEndingHere;", color: plain }]} />
                  <CodeLine tokens={[{ text: "            start = tempStart;", color: plain }]} />
                  <CodeLine tokens={[{ text: "            end = i;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "return ", color: kw }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[]{maxSoFar, start, end};", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Complexity */}
              <section className="mb-8">
                <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <Calculator className="w-5 h-5 mr-2" />
                    Complexity Analysis
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                      <p className="font-semibold">⏱️ Time Complexity</p>
                      <p className="text-3xl font-bold mt-1">O(n)</p>
                      <p className="text-sm opacity-90">Single pass through the array!</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                      <p className="font-semibold">💾 Space Complexity</p>
                      <p className="text-3xl font-bold mt-1">O(1)</p>
                      <p className="text-sm opacity-90">No extra space needed!</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Why It's So Efficient */}
              <section className="mb-8">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 text-white">
                  <div className="flex items-center gap-3 mb-4">
                    <Rocket className="w-8 h-8" />
                    <h3 className="text-xl font-bold">Why Kadane's Algorithm is Revolutionary</h3>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold">O(n)</div>
                      <p className="text-sm">vs O(n²) for brute force</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold">O(1)</div>
                      <p className="text-sm">space vs O(n) for DP table</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold">1-pass</div>
                      <p className="text-sm">Single scan of the array</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Practice Problems */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-pink-500 mr-3 rounded inline-block" />
                  Practice Problems 📝
                </h2>

                <div className="space-y-3 my-6">
                  {[
                    "Maximum sum of a circular subarray",
                    "Maximum product subarray (similar but trickier!)",
                    "Find the subarray with the largest sum and return its start and end indices",
                    "Maximum sum subarray after one deletion",
                    "Longest subarray with positive sum",
                  ].map((q, i) => (
                    <div key={i} className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <Target className="w-5 h-5 text-pink-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700">{q}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Summary */}
              <section className="mb-8">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    Summary
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-0.5">✓</span>
                      <span>Kadane's Algorithm finds <strong className="text-green-700">maximum subarray sum in O(n)</strong> time</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-0.5">✓</span>
                      <span>Key decision: <strong className="font-mono bg-white px-2 py-0.5 rounded">max(arr[i], maxEndingHere + arr[i])</strong></span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-0.5">✓</span>
                      <span>Works with <strong>negative numbers</strong> - returns largest element if all negative</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-0.5">✓</span>
                      <span>Can be extended to <strong>return the actual subarray</strong> using indices</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2 mt-0.5">✓</span>
                      <span>One of the <strong>most frequently asked interview questions</strong> at top tech companies</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Bottom Nav */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Prefix Sum
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  Sliding Window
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

export default KadanesAlgorithmPage;