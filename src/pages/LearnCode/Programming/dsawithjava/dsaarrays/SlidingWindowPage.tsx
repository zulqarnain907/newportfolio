import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  CheckCircle,
  ArrowRight,
  Copy,
  Check,
  Target,
  Wind,
  Zap,
} from "lucide-react";
import { Button } from "../../../../../components/ui/button";

const SlidingWindowPage = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [arrayInput, setArrayInput] = useState<string>("1,3,2,6,-1,4,1,8,2");
  const [windowSize, setWindowSize] = useState<number>(3);
  const [targetSum, setTargetSum] = useState<number>(5);
  const [activeTab, setActiveTab] = useState<"fixed" | "variable">("fixed");

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  type Token = { text: string; color: string };

  const CodeLine = ({ tokens }: { tokens: Token[] }) => (
    <div className="flex flex-wrap">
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
      <div className="bg-[#E7E9EB] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <CopyButton code={code} id={id} />
      </div>
      <div className={`bg-white p-4 sm:p-6 border-l-4 ${accentColor} overflow-x-auto`}>
        <pre className="text-xs sm:text-sm font-mono leading-5 sm:leading-6 whitespace-pre-wrap">{children}</pre>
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
  const num = "text-orange-500";
  const plain = "text-gray-900";


  // Parse array from input
  const parseArray = (): number[] => {
    return arrayInput.split(',').map(num => parseInt(num.trim(), 10)).filter(n => !isNaN(n));
  };

  // Fixed window: maximum sum of subarray of size k
  const maxSumSubarray = (arr: number[], k: number): { sum: number; indices: number[] } => {
    if (arr.length < k) return { sum: -1, indices: [] };
    
    let maxSum = 0;
    let windowSum = 0;
    let startIndex = 0;
    
    for (let i = 0; i < k; i++) {
      windowSum += arr[i];
    }
    maxSum = windowSum;
    
    for (let i = k; i < arr.length; i++) {
      windowSum += arr[i] - arr[i - k];
      if (windowSum > maxSum) {
        maxSum = windowSum;
        startIndex = i - k + 1;
      }
    }
    
    return { sum: maxSum, indices: Array.from({ length: k }, (_, i) => startIndex + i) };
  };

  // Variable window: smallest subarray with sum >= target
  const minSubarrayLength = (arr: number[], target: number): { length: number; indices: number[] } => {
    let minLength = Infinity;
    let windowSum = 0;
    let left = 0;
    let startIndex = 0;
    
    for (let right = 0; right < arr.length; right++) {
      windowSum += arr[right];
      
      while (windowSum >= target) {
        if (right - left + 1 < minLength) {
          minLength = right - left + 1;
          startIndex = left;
        }
        windowSum -= arr[left];
        left++;
      }
    }
    
    if (minLength === Infinity) return { length: 0, indices: [] };
    return { length: minLength, indices: Array.from({ length: minLength }, (_, i) => startIndex + i) };
  };

  const arr = parseArray();
  const maxSumResult = maxSumSubarray(arr, windowSize);
  const minLengthResult = minSubarrayLength(arr, targetSum);

  const getWindowVisualization = () => {
    if (arr.length < windowSize) return [];
    const windows = [];
    for (let i = 0; i <= arr.length - windowSize; i++) {
      windows.push({
        indices: Array.from({ length: windowSize }, (_, idx) => i + idx),
        sum: arr.slice(i, i + windowSize).reduce((a, b) => a + b, 0),
      });
    }
    return windows;
  };

  const windows = getWindowVisualization();

  return (
    <div className="mt-16 sm:mt-20 md:mt-24">
      <div className="mt-8 sm:mt-10 md:mt-12 flex relative">
        <main className="flex-1 w-full bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8">

            {/* Breadcrumb - Responsive */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
              <Home className="w-3 h-3 sm:w-4 sm:h-4" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>DSA with Java</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-gray-900 font-medium">Sliding Window</span>
            </div>

            {/* Top Nav - Responsive */}
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 mb-6 sm:mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white w-full sm:w-auto">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Arrays Introduction
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white w-full sm:w-auto">
                Two Pointer Technique
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">

              {/* Hero Banner - Responsive */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 mb-6 sm:mb-8 text-white">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <span className="bg-white bg-opacity-20 text-white text-xs font-bold uppercase tracking-widest px-2 sm:px-3 py-1 rounded-full">
                    DSA Series — Arrays
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-2 sm:mb-3 text-white">
                  Sliding Window <span className="block sm:inline">Technique</span>
                </h1>
                <p className="text-purple-100 text-sm sm:text-base md:text-lg leading-relaxed m-0">
                  Master the <strong className="text-white">O(n) optimization technique</strong> that converts 
                  nested loops into single passes. Essential for substring and subarray problems.
                </p>
              </div>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-3 sm:p-4 rounded my-4 sm:my-6">
                <p className="text-xs sm:text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> Sliding Window reduces time complexity from O(n²) to O(n) 
                  by avoiding redundant calculations. Perfect for <strong>contiguous subarray/substring</strong> problems.
                </p>
              </div>

              {/* Tab Navigation - Responsive */}
              <div className="flex flex-col sm:flex-row border-b border-gray-200 mb-6 gap-2 sm:gap-0">
                <button
                  onClick={() => setActiveTab("fixed")}
                  className={`px-4 sm:px-6 py-2 sm:py-3 font-medium text-sm sm:text-base transition-all ${
                    activeTab === "fixed"
                      ? "text-purple-600 border-b-2 border-purple-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Wind className="w-4 h-4 inline mr-2" />
                  Fixed Size Window
                </button>
                <button
                  onClick={() => setActiveTab("variable")}
                  className={`px-4 sm:px-6 py-2 sm:py-3 font-medium text-sm sm:text-base transition-all ${
                    activeTab === "variable"
                      ? "text-purple-600 border-b-2 border-purple-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Target className="w-4 h-4 inline mr-2" />
                  Variable Size Window
                </button>
              </div>

              {/* Fixed Window Section */}
              {activeTab === "fixed" && (
                <section className="mb-10">
                  <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 flex flex-wrap items-center text-gray-900">
                    <span className="w-1.5 sm:w-2 h-6 sm:h-8 bg-purple-500 mr-2 sm:mr-3 rounded inline-block" />
                    Fixed Size Window — Maximum Sum of Subarray of Size K
                  </h2>

                  {/* Interactive Controls */}
                  <div className="bg-gray-50 rounded-xl p-4 sm:p-6 mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Array (comma-separated):</label>
                        <input
                          type="text"
                          value={arrayInput}
                          onChange={(e) => setArrayInput(e.target.value)}
                          className="w-full border rounded-md p-2 text-sm"
                          placeholder="1,3,2,6,-1,4,1,8,2"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Window Size (K):</label>
                        <input
                          type="number"
                          value={windowSize}
                          onChange={(e) => setWindowSize(Math.max(1, parseInt(e.target.value) || 1))}
                          className="w-full border rounded-md p-2 text-sm"
                          min="1"
                          max={arr.length}
                        />
                      </div>
                    </div>

                    {/* Array Visualization */}
                    <div className="mb-6">
                      <p className="text-sm font-semibold mb-3">Array Elements:</p>
                      <div className="flex flex-wrap gap-2">
                        {arr.map((val, idx) => (
                          <div
                            key={idx}
                            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg border-2 flex flex-col items-center justify-center text-xs sm:text-sm font-mono transition-all ${
                              maxSumResult.indices.includes(idx)
                                ? "bg-purple-100 border-purple-400 text-purple-800 scale-105 shadow-md"
                                : "bg-gray-100 border-gray-300 text-gray-700"
                            }`}
                          >
                            <span className="font-bold text-base sm:text-lg">{val}</span>
                            <span className="text-xs opacity-70">[{idx}]</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Window Visualization */}
                    <div className="mb-6 overflow-x-auto">
                      <p className="text-sm font-semibold mb-3">All Windows of size {windowSize}:</p>
                      <div className="flex flex-col gap-2 min-w-max">
                        {windows.map((window, idx) => (
                          <div key={idx} className="flex items-center gap-2 sm:gap-4 flex-wrap">
                            <div className="flex gap-1">
                              {window.indices.map((i) => (
                                <div key={i} className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 border border-purple-300 rounded flex items-center justify-center text-sm font-bold">
                                  {arr[i]}
                                </div>
                              ))}
                            </div>
                            <span className="text-sm">Sum = {window.sum}</span>
                            {window.sum === maxSumResult.sum && (
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Maximum!</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Result */}
                    <div className="bg-green-50 border-l-4 border-green-400 p-3 sm:p-4 rounded">
                      <p className="text-sm sm:text-base font-semibold text-gray-800">
                        Maximum Sum: <span className="text-green-600 text-lg sm:text-xl">{maxSumResult.sum}</span>
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Subarray: [{maxSumResult.indices.map(i => arr[i]).join(", ")}] at indices {maxSumResult.indices.join(", ")}
                      </p>
                    </div>
                  </div>

                  <ExampleShell
                    id="fixed-window"
                    label="Fixed Window Sliding Window - Java Implementation"
                    code={`public class MaxSumSubarray {
    public static int maxSumSubarray(int[] arr, int k) {
        if (arr.length < k) return -1;
        
        int windowSum = 0;
        // Calculate sum of first window
        for (int i = 0; i < k; i++) {
            windowSum += arr[i];
        }
        
        int maxSum = windowSum;
        
        // Slide the window
        for (int i = k; i < arr.length; i++) {
            windowSum += arr[i] - arr[i - k];
            maxSum = Math.max(maxSum, windowSum);
        }
        
        return maxSum;
    }
    
    public static void main(String[] args) {
        int[] arr = {1, 3, 2, 6, -1, 4, 1, 8, 2};
        int k = 3;
        System.out.println(maxSumSubarray(arr, k)); // Output: 13
    }
}`}
                  >
                    <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "MaxSumSubarray {", color: plain }]} />
                    <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "maxSumSubarray", color: fn }, { text: "(int[] arr, ", color: plain }, { text: "int ", color: type }, { text: "k) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "if ", color: kw }, { text: "(arr.length < k) ", color: plain }, { text: "return ", color: kw }, { text: "-1", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "windowSum = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int i = ", color: plain }, { text: "0", color: num }, { text: "; i < k; i++) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "            windowSum += arr[i];", color: plain }]} />
                    <CodeLine tokens={[{ text: "        }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "maxSum = windowSum;", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int i = k; i < arr.length; i++) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "            windowSum += arr[i] - arr[i - k];", color: plain }]} />
                    <CodeLine tokens={[{ text: "            maxSum = Math.", color: plain }, { text: "max", color: fn }, { text: "(maxSum, windowSum);", color: plain }]} />
                    <CodeLine tokens={[{ text: "        }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "maxSum;", color: plain }]} />
                    <CodeLine tokens={[{ text: "    }", color: plain }]} />
                    <CodeLine tokens={[{ text: "}", color: plain }]} />
                  </ExampleShell>
                </section>
              )}

              {/* Variable Window Section */}
              {activeTab === "variable" && (
                <section className="mb-10">
                  <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 flex flex-wrap items-center text-gray-900">
                    <span className="w-1.5 sm:w-2 h-6 sm:h-8 bg-pink-500 mr-2 sm:mr-3 rounded inline-block" />
                    Variable Size Window — Minimum Subarray Sum ≥ Target
                  </h2>

                  <div className="bg-gray-50 rounded-xl p-4 sm:p-6 mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Array (comma-separated):</label>
                        <input
                          type="text"
                          value={arrayInput}
                          onChange={(e) => setArrayInput(e.target.value)}
                          className="w-full border rounded-md p-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Target Sum:</label>
                        <input
                          type="number"
                          value={targetSum}
                          onChange={(e) => setTargetSum(parseInt(e.target.value) || 0)}
                          className="w-full border rounded-md p-2 text-sm"
                        />
                      </div>
                    </div>

                    <div className="mb-6">
                      <p className="text-sm font-semibold mb-3">Array Elements:</p>
                      <div className="flex flex-wrap gap-2">
                        {arr.map((val, idx) => (
                          <div
                            key={idx}
                            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg border-2 flex flex-col items-center justify-center text-xs sm:text-sm font-mono transition-all ${
                              minLengthResult.indices.includes(idx)
                                ? "bg-pink-100 border-pink-400 text-pink-800 scale-105 shadow-md"
                                : "bg-gray-100 border-gray-300 text-gray-700"
                            }`}
                          >
                            <span className="font-bold text-base sm:text-lg">{val}</span>
                            <span className="text-xs opacity-70">[{idx}]</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-green-50 border-l-4 border-green-400 p-3 sm:p-4 rounded">
                      <p className="text-sm sm:text-base font-semibold text-gray-800">
                        Minimum Subarray Length: <span className="text-green-600 text-lg sm:text-xl">{minLengthResult.length}</span>
                      </p>
                      {minLengthResult.length > 0 && (
                        <p className="text-xs text-gray-600 mt-1">
                          Subarray: [{minLengthResult.indices.map(i => arr[i]).join(", ")}] 
                          Sum = {minLengthResult.indices.reduce((sum, i) => sum + arr[i], 0)}
                        </p>
                      )}
                    </div>
                  </div>

                  <ExampleShell
                    id="variable-window"
                    label="Variable Window - Java Implementation"
                    code={`public class MinSubarrayLength {
    public static int minSubarrayLength(int[] arr, int target) {
        int minLength = Integer.MAX_VALUE;
        int windowSum = 0;
        int left = 0;
        
        for (int right = 0; right < arr.length; right++) {
            windowSum += arr[right];
            
            while (windowSum >= target) {
                minLength = Math.min(minLength, right - left + 1);
                windowSum -= arr[left];
                left++;
            }
        }
        
        return minLength == Integer.MAX_VALUE ? 0 : minLength;
    }
    
    public static void main(String[] args) {
        int[] arr = {1, 3, 2, 6, 1, 4, 1, 8, 2};
        int target = 5;
        System.out.println(minSubarrayLength(arr, target)); // Output: 2
    }
}`}
                  >
                    <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "MinSubarrayLength {", color: plain }]} />
                    <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "minSubarrayLength", color: fn }, { text: "(int[] arr, ", color: plain }, { text: "int ", color: type }, { text: "target) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "minLength = Integer.", color: plain }, { text: "MAX_VALUE", color: type }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "windowSum = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "left = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int right = ", color: plain }, { text: "0", color: num }, { text: "; right < arr.length; right++) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "            windowSum += arr[right];", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "while ", color: kw }, { text: "(windowSum >= target) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                minLength = Math.", color: plain }, { text: "min", color: fn }, { text: "(minLength, right - left + ", color: plain }, { text: "1", color: num }, { text: ");", color: plain }]} />
                    <CodeLine tokens={[{ text: "                windowSum -= arr[left];", color: plain }]} />
                    <CodeLine tokens={[{ text: "                left++;", color: plain }]} />
                    <CodeLine tokens={[{ text: "            }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "minLength == Integer.", color: plain }, { text: "MAX_VALUE", color: type }, { text: " ? ", color: plain }, { text: "0", color: num }, { text: " : minLength;", color: plain }]} />
                    <CodeLine tokens={[{ text: "    }", color: plain }]} />
                    <CodeLine tokens={[{ text: "}", color: plain }]} />
                  </ExampleShell>
                </section>
              )}

              {/* Common Problems */}
              <section className="mb-8">
                <div className="bg-[#d9eee1] border border-[#04AA6D] rounded-lg p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex flex-wrap items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 text-[#04AA6D] mr-2" />
                    Common Sliding Window Problems
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                    {[
                      "Maximum sum subarray of size K",
                      "Longest substring without repeating characters",
                      "Minimum window substring",
                      "Longest substring with at most K distinct characters",
                      "Maximum average subarray",
                      "Count number of nice subarrays",
                      "Fruit into baskets (max two types)",
                      "Permutation in string",
                    ].map((problem) => (
                      <div key={problem} className="flex items-start">
                        <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                        <span className="text-xs sm:text-sm">{problem}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Bottom Nav - Responsive */}
              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 pt-6 border-t border-gray-300">
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0 w-full sm:w-auto">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Arrays Introduction
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0 w-full sm:w-auto">
                  Two Pointer Technique
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* Practice Cards - Responsive */}
              <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-[#FFF4A3] p-4 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">Practice with Compiler</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Try different arrays and window sizes. See how sliding window optimizes the solution.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0 text-sm sm:text-base">
                    Open Java Compiler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
                <div className="bg-[#FFF4A3] p-4 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4">
                      <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">Interview Practice</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Sliding window appears in 30% of array/string interview questions. Master it now.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0 text-sm sm:text-base">
                    Start Practice
                    <ArrowRight className="w-4 h-4 ml-2" />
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

export default SlidingWindowPage;