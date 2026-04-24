import React, { useState } from 'react';
import { 
  ChevronRight, 
  CheckCircle, 
  TrendingUp, 
  TrendingDown,
  HardDrive,
  ArrowRight,
  BarChart3,
  Activity,
  AlertCircle,
  Sun,
  Moon,
  Play
} from 'lucide-react';

const ComplexityAnalysisPage: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [showComplexityChart, setShowComplexityChart] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const complexities = [
    { name: "O(1)", name2: "Constant", color: "bg-green-500", example: "Array access, push/pop", desc: "Fastest - always same time" },
    { name: "O(log n)", name2: "Logarithmic", color: "bg-green-400", example: "Binary Search", desc: "Very fast - grows slowly" },
    { name: "O(n)", name2: "Linear", color: "bg-yellow-500", example: "Linear Search", desc: "Moderate - grows proportionally" },
    { name: "O(n log n)", name2: "Linearithmic", color: "bg-orange-500", example: "Merge Sort, Quick Sort", desc: "Good for sorting" },
    { name: "O(n²)", name2: "Quadratic", color: "bg-red-500", example: "Bubble Sort", desc: "Slow - nested loops" },
    { name: "O(2ⁿ)", name2: "Exponential", color: "bg-red-600", example: "Fibonacci recursive", desc: "Very slow - avoid if possible" },
  ];

  return (
    <div className={darkMode ? 'bg-gray-900' : 'bg-[#f0f0f0]'}>
      {/* W3Schools Style Header */}
      <div className="bg-[#04AA6D] text-white py-4 shadow-lg sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">DSA with Java</h1>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-white/20 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-6">
          <span className="text-[#04AA6D]">DSA</span> <ChevronRight className="inline w-3 h-3" /> 
          <span className="text-[#04AA6D]">Algorithms</span> <ChevronRight className="inline w-3 h-3" /> 
          <span className="text-gray-700 dark:text-gray-300">Complexity Analysis</span>
        </div>

        {/* Title Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Complexity Analysis
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Complexity analysis helps us understand how efficient an algorithm is. It measures two things: 
            <strong> Time Complexity</strong> (how fast it runs) and <strong>Space Complexity</strong> (how much memory it uses).
          </p>
        </div>

        {/* Green Info Box */}
        <div className="bg-[#D9EEE1] border-l-4 border-[#04AA6D] p-4 rounded-r-lg mb-8">
          <p className="text-gray-800">
            <strong>💡 Why It Matters:</strong> A good algorithm can be 1000x faster than a bad one, 
            even for the same task! Complexity analysis helps you choose the right algorithm.
          </p>
        </div>

        {/* Time Complexity Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 border-b-2 border-[#04AA6D] pb-2 inline-block">
            ⏱️ Time Complexity
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-4 mb-6">
            Time complexity measures how the runtime of an algorithm grows as the input size increases.
            It's usually expressed using Big O notation.
          </p>

          {/* Big O Chart Toggle */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden mb-6">
            <button 
              onClick={() => setShowComplexityChart(!showComplexityChart)}
              className="w-full px-6 py-3 text-left bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex justify-between items-center"
            >
              <span className="font-semibold text-gray-800 dark:text-white">📊 View Complexity Growth Chart</span>
              <span className="text-[#04AA6D]">{showComplexityChart ? "▲" : "▼"}</span>
            </button>
            {showComplexityChart && (
              <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono w-20">O(1)</span>
                    <div className="flex-1 bg-green-200 h-2 rounded">
                      <div className="bg-green-500 h-2 rounded w-1"></div>
                    </div>
                    <span className="text-xs text-gray-500">Constant - Best</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono w-20">O(log n)</span>
                    <div className="flex-1 bg-green-200 h-2 rounded">
                      <div className="bg-green-500 h-2 rounded w-[15%]"></div>
                    </div>
                    <span className="text-xs text-gray-500">Logarithmic</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono w-20">O(n)</span>
                    <div className="flex-1 bg-yellow-200 h-2 rounded">
                      <div className="bg-yellow-500 h-2 rounded w-[30%]"></div>
                    </div>
                    <span className="text-xs text-gray-500">Linear</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono w-20">O(n log n)</span>
                    <div className="flex-1 bg-orange-200 h-2 rounded">
                      <div className="bg-orange-500 h-2 rounded w-[50%]"></div>
                    </div>
                    <span className="text-xs text-gray-500">Linearithmic</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono w-20">O(n²)</span>
                    <div className="flex-1 bg-red-200 h-2 rounded">
                      <div className="bg-red-500 h-2 rounded w-[80%]"></div>
                    </div>
                    <span className="text-xs text-gray-500">Quadratic - Slow</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono w-20">O(2ⁿ)</span>
                    <div className="flex-1 bg-red-300 h-2 rounded">
                      <div className="bg-red-600 h-2 rounded w-full"></div>
                    </div>
                    <span className="text-xs text-gray-500">Exponential - Very Slow</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Complexity Table */}
          <div className="overflow-x-auto">
            <table className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Notation</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Example</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {complexities.map((comp, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <td className="px-6 py-3 font-mono font-bold">
                      <span className={`${comp.color} text-white px-2 py-1 rounded text-sm`}>
                        {comp.name}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-gray-700 dark:text-gray-300">{comp.name2}</td>
                    <td className="px-6 py-3 text-gray-600 dark:text-gray-400 text-sm">{comp.example}</td>
                    <td className="px-6 py-3 text-gray-600 dark:text-gray-400 text-sm">{comp.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Space Complexity Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 border-b-2 border-[#04AA6D] pb-2 inline-block">
            💾 Space Complexity
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-4 mb-6">
            Space complexity measures how much extra memory an algorithm needs as the input size grows.
            It includes variables, arrays, recursion stacks, and other data structures.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-3">
                <HardDrive className="w-5 h-5 text-[#04AA6D]" />
                <h3 className="font-bold text-gray-800 dark:text-white">O(1) - Constant Space</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">Uses fixed amount of memory regardless of input size</p>
              <pre className="bg-gray-900 text-green-400 p-3 rounded text-xs">
                <code>{`// Uses O(1) space - just one variable
int sum = 0;
for(int i = 0; i < n; i++) {
    sum += i;
}`}</code>
              </pre>
            </div>

            <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-5 h-5 text-[#04AA6D]" />
                <h3 className="font-bold text-gray-800 dark:text-white">O(n) - Linear Space</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">Memory grows linearly with input size</p>
              <pre className="bg-gray-900 text-green-400 p-3 rounded text-xs">
                <code>{`// Uses O(n) space - creates array of size n
int[] copy = new int[arr.length];
for(int i = 0; i < arr.length; i++) {
    copy[i] = arr[i];
}`}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Java Example Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden mb-8">
          <div className="bg-gray-800 text-white px-6 py-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#04AA6D]" />
              <h3 className="font-bold">Complexity Analysis Example in Java</h3>
            </div>
          </div>
          <div className="p-6">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Let's analyze two algorithms that find the sum of an array and see how they compare:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-gray-800 dark:text-white mb-2">Algorithm 1: Iterative</h4>
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{`public static int sumArray(int[] arr) {
    int sum = 0;  // O(1) space
    for(int i = 0; i < arr.length; i++) {
        sum += arr[i];  // O(n) time
    }
    return sum;
}

// Time Complexity: O(n)
// Space Complexity: O(1)`}</code>
                </pre>
              </div>
              <div>
                <h4 className="font-bold text-gray-800 dark:text-white mb-2">Algorithm 2: Recursive</h4>
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{`public static int sumArray(int[] arr, int n) {
    if(n <= 0) return 0;
    return sumArray(arr, n-1) + arr[n-1];
}

// Time Complexity: O(n)
// Space Complexity: O(n) 
// (due to recursion stack)`}</code>
                </pre>
              </div>
            </div>

            <div className="mt-6 bg-[#E7F3FF] border-l-4 border-[#04AA6D] p-4 rounded-r-lg">
              <p className="text-gray-700 text-sm">
                <strong>📌 Analysis:</strong> Both algorithms have the same time complexity O(n), 
                but Algorithm 1 is better because it uses O(1) space while Algorithm 2 uses O(n) space 
                due to recursion stack. For large arrays, Algorithm 1 is preferred!
              </p>
            </div>
          </div>
        </div>

        {/* Best, Worst, Average Case */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 border-b-2 border-[#04AA6D] pb-2 inline-block">
            📈 Best, Worst & Average Case
          </h2>
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-sm border border-green-200 dark:border-green-800">
              <div className="text-center mb-3">
                <TrendingUp className="w-8 h-8 text-green-500 mx-auto" />
                <h3 className="font-bold text-green-600 dark:text-green-400 mt-2">Best Case</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm text-center">
                Minimum time required (e.g., first element found in linear search)
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-sm border border-yellow-200 dark:border-yellow-800">
              <div className="text-center mb-3">
                <Activity className="w-8 h-8 text-yellow-500 mx-auto" />
                <h3 className="font-bold text-yellow-600 dark:text-yellow-400 mt-2">Average Case</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm text-center">
                Expected time for random input (most important for real-world)
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-sm border border-red-200 dark:border-red-800">
              <div className="text-center mb-3">
                <TrendingDown className="w-8 h-8 text-red-500 mx-auto" />
                <h3 className="font-bold text-red-600 dark:text-red-400 mt-2">Worst Case</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm text-center">
                Maximum time required (e.g., element not found in linear search)
              </p>
            </div>
          </div>
        </div>

        {/* Common Complexities Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden mb-8">
          <div className="bg-[#04AA6D] text-white px-6 py-3">
            <h3 className="font-bold">Common Algorithm Complexities</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Algorithm</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Best Case</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Average Case</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Worst Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                <tr><td className="px-6 py-3 text-gray-700 dark:text-gray-300">Linear Search</td><td className="px-6 py-3 font-mono text-green-600">O(1)</td><td className="px-6 py-3 font-mono text-yellow-600">O(n)</td><td className="px-6 py-3 font-mono text-red-600">O(n)</td></tr>
                <tr><td className="px-6 py-3 text-gray-700 dark:text-gray-300">Binary Search</td><td className="px-6 py-3 font-mono text-green-600">O(1)</td><td className="px-6 py-3 font-mono text-green-600">O(log n)</td><td className="px-6 py-3 font-mono text-yellow-600">O(log n)</td></tr>
                <tr><td className="px-6 py-3 text-gray-700 dark:text-gray-300">Bubble Sort</td><td className="px-6 py-3 font-mono text-green-600">O(n)</td><td className="px-6 py-3 font-mono text-red-600">O(n²)</td><td className="px-6 py-3 font-mono text-red-600">O(n²)</td></tr>
                <tr><td className="px-6 py-3 text-gray-700 dark:text-gray-300">Quick Sort</td><td className="px-6 py-3 font-mono text-green-600">O(n log n)</td><td className="px-6 py-3 font-mono text-green-600">O(n log n)</td><td className="px-6 py-3 font-mono text-red-600">O(n²)</td></tr>
                <tr><td className="px-6 py-3 text-gray-700 dark:text-gray-300">Merge Sort</td><td className="px-6 py-3 font-mono text-green-600">O(n log n)</td><td className="px-6 py-3 font-mono text-green-600">O(n log n)</td><td className="px-6 py-3 font-mono text-green-600">O(n log n)</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Tips Box */}
        <div className="bg-[#FFF3CD] border-l-4 border-[#FFC107] p-4 rounded-r-lg mb-8">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#FFC107] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-gray-800">📝 Quick Tips</h4>
              <ul className="mt-2 space-y-1 text-sm text-gray-700">
                <li>• Aim for O(log n) or O(n) for most real-world applications</li>
                <li>• O(n log n) is good for sorting algorithms</li>
                <li>• Avoid O(n²) and O(2ⁿ) for large inputs</li>
                <li>• Sometimes space can be traded for better time (caching)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Try it Yourself Button */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden mb-8">
          <div className="bg-gray-800 text-white px-6 py-3">
            <div className="flex items-center gap-2">
              <Play className="w-4 h-4 text-[#04AA6D]" />
              <h3 className="font-bold">Practice: Analyze This Code</h3>
            </div>
          </div>
          <div className="p-6">
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm mb-4">
              <code>{`public static int findMax(int[] arr) {
    int max = arr[0];
    for(int i = 1; i < arr.length; i++) {
        if(arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}`}</code>
            </pre>
            <div className="bg-[#E7F3FF] p-4 rounded-lg">
              <p className="text-gray-700 text-sm mb-2">
                <strong>🤔 Can you determine?</strong>
              </p>
              <p className="text-gray-700 text-sm">Time Complexity: <span className="font-mono font-bold text-[#04AA6D]">O(n)</span> (single loop)</p>
              <p className="text-gray-700 text-sm">Space Complexity: <span className="font-mono font-bold text-[#04AA6D]">O(1)</span> (only one variable)</p>
            </div>
            <button className="mt-4 bg-[#04AA6D] hover:bg-[#059862] text-white px-4 py-2 rounded transition-colors inline-flex items-center gap-2">
              <Play className="w-4 h-4" />
              Try More Examples
            </button>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8 pt-4 border-t border-gray-200 dark:border-gray-700">
          <button className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded transition-colors">
            ❮ Previous
          </button>
          <button className="bg-[#04AA6D] hover:bg-[#059862] text-white px-4 py-2 rounded transition-colors inline-flex items-center gap-2">
            Next ❯
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Report an Error | Buy Me a Coffee | Privacy Policy</p>
          <p className="mt-2">© 2024 DSA with Java. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default ComplexityAnalysisPage;