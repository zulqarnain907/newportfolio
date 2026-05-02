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
  GitMerge,
  Target,
 
  Binary,
  TrendingUp,
} from "lucide-react";
import { Button } from "../../../../../components/ui/button";

const TwoPointerTechniquePage = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [arrayInput, setArrayInput] = useState<string>("1,2,3,4,5,6,7,8,9");
  const [targetSum, setTargetSum] = useState<number>(10);
  const [, setActivePointer] = useState<{ left: number | null; right: number | null }>({ left: null, right: null });
  const [activeTab, setActiveTab] = useState<"pair-sum" | "palindrome" | "three-sum">("pair-sum");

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

  const parseArray = (): number[] => {
    return arrayInput.split(',').map(num => parseInt(num.trim(), 10)).filter(n => !isNaN(n));
  };

  const findPairWithSum = (arr: number[], target: number): { found: boolean; indices: number[]; left: number; right: number } => {
    let left = 0;
    let right = arr.length - 1;
    
    while (left < right) {
      const sum = arr[left] + arr[right];
      if (sum === target) {
        return { found: true, indices: [left, right], left, right };
      } else if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
    return { found: false, indices: [], left: -1, right: -1 };
  };

  const isPalindrome = (str: string): boolean => {
    let left = 0;
    let right = str.length - 1;
    while (left < right) {
      if (str[left] !== str[right]) return false;
      left++;
      right--;
    }
    return true;
  };

  const threeSumClosest = (arr: number[], target: number): number => {
    const sorted = [...arr].sort((a, b) => a - b);
    let closest = sorted[0] + sorted[1] + sorted[2];
    
    for (let i = 0; i < sorted.length - 2; i++) {
      let left = i + 1;
      let right = sorted.length - 1;
      
      while (left < right) {
        const sum = sorted[i] + sorted[left] + sorted[right];
        if (Math.abs(sum - target) < Math.abs(closest - target)) {
          closest = sum;
        }
        if (sum < target) {
          left++;
        } else if (sum > target) {
          right--;
        } else {
          return sum;
        }
      }
    }
    return closest;
  };

  const arr = parseArray();
  const pairResult = findPairWithSum(arr, targetSum);
  const palindromeTest = "racecar";
  const isPal = isPalindrome(palindromeTest);

  return (
    <div className="mt-16 sm:mt-20 md:mt-24">
      <div className="mt-8 sm:mt-10 md:mt-12 flex relative">
        <main className="flex-1 w-full bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
              <Home className="w-3 h-3 sm:w-4 sm:h-4" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>DSA with Java</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-gray-900 font-medium">Two Pointer Technique</span>
            </div>

            {/* Top Nav */}
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 mb-6 sm:mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white w-full sm:w-auto">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Sliding Window
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white w-full sm:w-auto">
                Advanced Problems
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">

              {/* Hero Banner */}
              <div className="bg-gradient-to-r from-green-600 to-teal-500 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 mb-6 sm:mb-8 text-white">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <span className="bg-white bg-opacity-20 text-white text-xs font-bold uppercase tracking-widest px-2 sm:px-3 py-1 rounded-full">
                    DSA Series — Arrays
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-2 sm:mb-3 text-white">
                  Two Pointer <span className="block sm:inline">Technique</span>
                </h1>
                <p className="text-green-100 text-sm sm:text-base md:text-lg leading-relaxed m-0">
                  Master the <strong className="text-white">O(n) optimization technique</strong> for sorted arrays,
                  palindromes, and triplet problems. Essential for coding interviews.
                </p>
              </div>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-3 sm:p-4 rounded my-4 sm:my-6">
                <p className="text-xs sm:text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> Two pointers reduce space complexity from O(n) to O(1) 
                  and often achieve O(n) time complexity. Perfect for <strong>sorted arrays and palindrome checking</strong>.
                </p>
              </div>

              {/* Tab Navigation */}
              <div className="flex flex-col sm:flex-row border-b border-gray-200 mb-6 gap-2 sm:gap-0 overflow-x-auto">
                <button
                  onClick={() => setActiveTab("pair-sum")}
                  className={`px-3 sm:px-6 py-2 sm:py-3 font-medium text-xs sm:text-sm transition-all whitespace-nowrap ${
                    activeTab === "pair-sum"
                      ? "text-green-600 border-b-2 border-green-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Target className="w-4 h-4 inline mr-1 sm:mr-2" />
                  Pair Sum
                </button>
                <button
                  onClick={() => setActiveTab("palindrome")}
                  className={`px-3 sm:px-6 py-2 sm:py-3 font-medium text-xs sm:text-sm transition-all whitespace-nowrap ${
                    activeTab === "palindrome"
                      ? "text-green-600 border-b-2 border-green-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Binary className="w-4 h-4 inline mr-1 sm:mr-2" />
                  Palindrome Checker
                </button>
                <button
                  onClick={() => setActiveTab("three-sum")}
                  className={`px-3 sm:px-6 py-2 sm:py-3 font-medium text-xs sm:text-sm transition-all whitespace-nowrap ${
                    activeTab === "three-sum"
                      ? "text-green-600 border-b-2 border-green-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <GitMerge className="w-4 h-4 inline mr-1 sm:mr-2" />
                  Three Sum
                </button>
              </div>

              {/* Pair Sum Section */}
              {activeTab === "pair-sum" && (
                <section className="mb-10">
                  <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 flex flex-wrap items-center text-gray-900">
                    <span className="w-1.5 sm:w-2 h-6 sm:h-8 bg-green-500 mr-2 sm:mr-3 rounded inline-block" />
                    Two Sum — Find Pair with Target Sum
                  </h2>

                  <div className="bg-gray-50 rounded-xl p-4 sm:p-6 mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Sorted Array (comma-separated):</label>
                        <input
                          type="text"
                          value={arrayInput}
                          onChange={(e) => setArrayInput(e.target.value)}
                          className="w-full border rounded-md p-2 text-sm"
                          placeholder="1,2,3,4,5,6,7,8,9"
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

                    {/* Array Visualization with Pointers */}
                    <div className="mb-6 overflow-x-auto">
                      <p className="text-sm font-semibold mb-3">Array Visualization:</p>
                      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                        {arr.map((val, idx) => (
                          <div
                            key={idx}
                            className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg border-2 flex flex-col items-center justify-center text-sm sm:text-base font-mono transition-all cursor-pointer
                              ${pairResult.indices.includes(idx) 
                                ? "bg-green-100 border-green-400 text-green-800 scale-105 shadow-md" 
                                : pairResult.left === idx 
                                  ? "bg-blue-100 border-blue-400 text-blue-800 ring-2 ring-blue-400"
                                  : pairResult.right === idx
                                  ? "bg-purple-100 border-purple-400 text-purple-800 ring-2 ring-purple-400"
                                  : "bg-gray-100 border-gray-300 text-gray-700"
                              }`}
                            onMouseEnter={() => setActivePointer({ left: idx === pairResult.left ? idx : null, right: idx === pairResult.right ? idx : null })}
                            onMouseLeave={() => setActivePointer({ left: null, right: null })}
                          >
                            <span className="font-bold text-lg sm:text-xl">{val}</span>
                            <span className="text-xs opacity-70">[{idx}]</span>
                            {pairResult.left === idx && (
                              <span className="absolute -top-2 -left-2 text-xs bg-blue-500 text-white px-1 rounded">L</span>
                            )}
                            {pairResult.right === idx && (
                              <span className="absolute -top-2 -right-2 text-xs bg-purple-500 text-white px-1 rounded">R</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-green-50 border-l-4 border-green-400 p-3 sm:p-4 rounded">
                      <p className="text-sm sm:text-base font-semibold text-gray-800">
                        {pairResult.found ? (
                          <>✅ Pair Found: <span className="text-green-600">{arr[pairResult.indices[0]]} + {arr[pairResult.indices[1]]} = {targetSum}</span></>
                        ) : (
                          <>❌ No pair found that sums to <span className="text-red-600">{targetSum}</span></>
                        )}
                      </p>
                      {pairResult.found && (
                        <p className="text-xs text-gray-600 mt-1">
                          Indices: [{pairResult.indices[0]}, {pairResult.indices[1]}]
                        </p>
                      )}
                    </div>
                  </div>

                  <ExampleShell
                    id="pair-sum"
                    label="Two Pointer - Two Sum (Sorted Array)"
                    code={`public class TwoSum {
    public static int[] twoSum(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;
        
        while (left < right) {
            int sum = nums[left] + nums[right];
            if (sum == target) {
                return new int[]{left, right};
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
        return new int[]{-1, -1};
    }
    
    public static void main(String[] args) {
        int[] nums = {1, 2, 3, 4, 5, 6, 7, 8, 9};
        int target = 10;
        int[] result = twoSum(nums, target);
        System.out.println(Arrays.toString(result)); // [1, 7] → 2 + 8 = 10
    }
}`}
                  >
                    <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "TwoSum {", color: plain }]} />
                    <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int[] ", color: type }, { text: "twoSum", color: fn }, { text: "(int[] nums, ", color: plain }, { text: "int ", color: type }, { text: "target) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "left = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "right = nums.length - ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "while ", color: kw }, { text: "(left < right) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "int ", color: type }, { text: "sum = nums[left] + nums[right];", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(sum == target) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                ", color: plain }, { text: "return ", color: kw }, { text: "new ", color: plain }, { text: "int", color: type }, { text: "[]{left, right};", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "} else if ", color: kw }, { text: "(sum < target) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                left++;", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "} else ", color: kw }, { text: "{", color: plain }]} />
                    <CodeLine tokens={[{ text: "                right--;", color: plain }]} />
                    <CodeLine tokens={[{ text: "            }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "new ", color: plain }, { text: "int", color: type }, { text: "[]{-1, -1};", color: plain }]} />
                    <CodeLine tokens={[{ text: "    }", color: plain }]} />
                    <CodeLine tokens={[{ text: "}", color: plain }]} />
                  </ExampleShell>
                </section>
              )}

              {/* Palindrome Section */}
              {activeTab === "palindrome" && (
                <section className="mb-10">
                  <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 flex flex-wrap items-center text-gray-900">
                    <span className="w-1.5 sm:w-2 h-6 sm:h-8 bg-teal-500 mr-2 sm:mr-3 rounded inline-block" />
                    Palindrome Checker
                  </h2>

                  <div className="bg-gray-50 rounded-xl p-4 sm:p-6 mb-6">
                    <div className="text-center mb-6">
                      <div className="inline-block bg-white rounded-lg p-4 sm:p-6 shadow-md">
                        <p className="text-lg sm:text-2xl font-mono font-bold text-gray-800 break-all">{palindromeTest}</p>
                        <div className="mt-3 sm:mt-4">
                          <span className={`inline-block px-3 sm:px-4 py-1 sm:py-2 rounded-full text-sm sm:text-base font-semibold ${isPal ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                            {isPal ? "✓ Is a Palindrome" : "✗ Not a Palindrome"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-3 sm:p-4 rounded text-xs sm:text-sm">
                      <p className="font-semibold mb-2">How it works:</p>
                      <p>Pointer L starts at index 0 → 'r'</p>
                      <p>Pointer R starts at index 6 → 'r'</p>
                      <p>Compare characters, move towards center until pointers meet</p>
                    </div>
                  </div>

                  <ExampleShell
                    id="palindrome"
                    label="Two Pointer - Palindrome Checker"
                    code={`public class PalindromeChecker {
    public static boolean isPalindrome(String s) {
        int left = 0;
        int right = s.length() - 1;
        
        while (left < right) {
            if (s.charAt(left) != s.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
    
    public static void main(String[] args) {
        String str = "racecar";
        System.out.println(isPalindrome(str)); // true
    }
}`}
                  >
                    <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "PalindromeChecker {", color: plain }]} />
                    <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "boolean ", color: type }, { text: "isPalindrome", color: fn }, { text: "(String s) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "left = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "right = s.length() - ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "while ", color: kw }, { text: "(left < right) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(s.charAt(left) != s.charAt(right)) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                ", color: plain }, { text: "return ", color: kw }, { text: "false", color: kw }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "            }", color: plain }]} />
                    <CodeLine tokens={[{ text: "            left++;", color: plain }]} />
                    <CodeLine tokens={[{ text: "            right--;", color: plain }]} />
                    <CodeLine tokens={[{ text: "        }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "true", color: kw }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "    }", color: plain }]} />
                    <CodeLine tokens={[{ text: "}", color: plain }]} />
                  </ExampleShell>
                </section>
              )}

              {/* Three Sum Section */}
              {activeTab === "three-sum" && (
                <section className="mb-10">
                  <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 flex flex-wrap items-center text-gray-900">
                    <span className="w-1.5 sm:w-2 h-6 sm:h-8 bg-orange-500 mr-2 sm:mr-3 rounded inline-block" />
                    Three Sum Closest
                  </h2>

                  <div className="bg-gray-50 rounded-xl p-4 sm:p-6 mb-6">
                    <div className="mb-6">
                      <label className="block text-sm font-medium mb-2">Target Sum:</label>
                      <input
                        type="number"
                        value={targetSum}
                        onChange={(e) => setTargetSum(parseInt(e.target.value) || 0)}
                        className="w-full border rounded-md p-2 text-sm"
                      />
                    </div>
                    <div className="bg-orange-50 border-l-4 border-orange-400 p-3 sm:p-4 rounded">
                      <p className="text-sm sm:text-base font-semibold text-gray-800">
                        Closest three-sum to {targetSum}: <span className="text-orange-600 text-lg sm:text-xl">{threeSumClosest(arr, targetSum)}</span>
                      </p>
                    </div>
                  </div>

                  <ExampleShell
                    id="three-sum"
                    label="Two Pointer - Three Sum Closest"
                    code={`public class ThreeSumClosest {
    public static int threeSumClosest(int[] nums, int target) {
        Arrays.sort(nums);
        int closest = nums[0] + nums[1] + nums[2];
        
        for (int i = 0; i < nums.length - 2; i++) {
            int left = i + 1;
            int right = nums.length - 1;
            
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (Math.abs(sum - target) < Math.abs(closest - target)) {
                    closest = sum;
                }
                if (sum < target) {
                    left++;
                } else if (sum > target) {
                    right--;
                } else {
                    return sum;
                }
            }
        }
        return closest;
    }
}`}
                  >
                    <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "ThreeSumClosest {", color: plain }]} />
                    <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "threeSumClosest", color: fn }, { text: "(int[] nums, ", color: plain }, { text: "int ", color: type }, { text: "target) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "        Arrays.", color: plain }, { text: "sort", color: fn }, { text: "(nums);", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "closest = nums[", color: plain }, { text: "0", color: num }, { text: "] + nums[", color: plain }, { text: "1", color: num }, { text: "] + nums[", color: plain }, { text: "2", color: num }, { text: "];", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int i = ", color: plain }, { text: "0", color: num }, { text: "; i < nums.length - ", color: plain }, { text: "2", color: num }, { text: "; i++) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "int ", color: type }, { text: "left = i + ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "int ", color: type }, { text: "right = nums.length - ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "while ", color: kw }, { text: "(left < right) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                ", color: plain }, { text: "int ", color: type }, { text: "sum = nums[i] + nums[left] + nums[right];", color: plain }]} />
                    <CodeLine tokens={[{ text: "                ", color: plain }, { text: "if ", color: kw }, { text: "(Math.", color: plain }, { text: "abs", color: fn }, { text: "(sum - target) < Math.", color: plain }, { text: "abs", color: fn }, { text: "(closest - target)) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                    closest = sum;", color: plain }]} />
                    <CodeLine tokens={[{ text: "                }", color: plain }]} />
                    <CodeLine tokens={[{ text: "                ", color: plain }, { text: "if ", color: kw }, { text: "(sum < target) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                    left++;", color: plain }]} />
                    <CodeLine tokens={[{ text: "                } else if ", color: kw }, { text: "(sum > target) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                    right--;", color: plain }]} />
                    <CodeLine tokens={[{ text: "                } else ", color: kw }, { text: "{", color: plain }]} />
                    <CodeLine tokens={[{ text: "                    ", color: plain }, { text: "return ", color: kw }, { text: "sum;", color: plain }]} />
                    <CodeLine tokens={[{ text: "                }", color: plain }]} />
                    <CodeLine tokens={[{ text: "            }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "closest;", color: plain }]} />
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
                    Common Two Pointer Problems
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                    {[
                      "Two Sum (sorted array)",
                      "Remove duplicates from sorted array",
                      "Container with most water",
                      "Trapping rain water",
                      "Three sum / Four sum",
                      "Sort colors (Dutch flag)",
                      "Palindrome checking",
                      "Merge sorted arrays",
                    ].map((problem) => (
                      <div key={problem} className="flex items-start">
                        <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                        <span className="text-xs sm:text-sm">{problem}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Bottom Nav */}
              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 pt-6 border-t border-gray-300">
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0 w-full sm:w-auto">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Sliding Window
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0 w-full sm:w-auto">
                  Advanced Problems
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* Practice Cards */}
              <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-[#FFF4A3] p-4 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">Practice with Compiler</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Try different target sums and see how two pointers efficiently find the solution.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0 text-sm sm:text-base">
                    Open Java Compiler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
                <div className="bg-[#FFF4A3] p-4 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4">
                      <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">Interview Practice</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Two pointer appears frequently in technical interviews. Master these patterns.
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

export default TwoPointerTechniquePage;