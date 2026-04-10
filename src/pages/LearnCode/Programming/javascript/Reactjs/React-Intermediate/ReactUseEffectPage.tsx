import React, { useState, useEffect } from 'react';

const ReactUseEffectPage: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [data, setData] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [windowWidth, setWindowWidth] = useState<number>(window.innerWidth);

  // Effect 1: Update document title on count change
  useEffect(() => {
    document.title = `Count: ${count}`;
    console.log(`Document title updated to: Count: ${count}`);
    
    // Cleanup function (optional for this effect)
    return () => {
      console.log(`Cleaning up title for count: ${count}`);
    };
  }, [count]);

  // Effect 2: Fetch data on component mount (empty dependency array)
  useEffect(() => {
    setIsLoading(true);
    // Simulate API call
    const timer = setTimeout(() => {
      setData("Data loaded successfully! 🚀");
      setIsLoading(false);
    }, 2000);
    
    // Cleanup timeout to prevent memory leaks
    return () => {
      clearTimeout(timer);
      console.log("Cleaned up fetch timer");
    };
  }, []); // Empty array = runs only once on mount

  // Effect 3: Track window resize (with cleanup)
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    console.log("Added resize event listener");
    
    // Cleanup event listener
    return () => {
      window.removeEventListener('resize', handleResize);
      console.log("Removed resize event listener");
    };
  }, []); // Empty array = runs only once

  // Effect 4: Log whenever count changes (no cleanup needed)
  useEffect(() => {
    console.log(`Count changed to: ${count}`);
  }, [count]);

  const incrementCount = () => setCount(prev => prev + 1);
  const decrementCount = () => setCount(prev => prev - 1);
  const resetCount = () => setCount(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            React useEffect Hook
          </h1>
          <p className="text-gray-600 text-lg">
            Understanding side effects in functional components
          </p>
        </div>

        {/* Effects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Effect 1: Title Update */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-800">
                Document Title Update
              </h2>
            </div>
            <p className="text-gray-600 mb-4 text-sm">
              Updates browser tab title whenever count changes
            </p>
            <div className="bg-blue-50 rounded p-3 mb-4">
              <p className="text-sm text-gray-700">
                <span className="font-medium">Current Title:</span> "{document.title}"
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={incrementCount}
                className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors"
              >
                Increment
              </button>
              <button
                onClick={decrementCount}
                className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition-colors"
              >
                Decrement
              </button>
              <button
                onClick={resetCount}
                className="flex-1 bg-gray-500 text-white py-2 rounded hover:bg-gray-600 transition-colors"
              >
                Reset
              </button>
            </div>
            <div className="mt-4 text-center">
              <p className="text-2xl font-bold text-gray-800">{count}</p>
              <p className="text-xs text-gray-500 mt-2">
                Effect runs on every count change
              </p>
            </div>
          </div>

          {/* Effect 2: Data Fetching */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-green-600 font-bold">2</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-800">
                Data Fetching
              </h2>
            </div>
            <p className="text-gray-600 mb-4 text-sm">
              Simulates API call on component mount (empty dependency array)
            </p>
            <div className="bg-green-50 rounded p-4 mb-4 min-h-[100px] flex items-center justify-center">
              {isLoading ? (
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-green-500 mb-2"></div>
                  <p className="text-green-600 text-sm">Loading data...</p>
                </div>
              ) : (
                <p className="text-green-700 font-medium">{data || "No data yet"}</p>
              )}
            </div>
            <p className="text-xs text-gray-500">
              Effect runs only once (on mount) and cleans up timeout
            </p>
          </div>

          {/* Effect 3: Window Resize */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-purple-600 font-bold">3</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-800">
                Window Resize Tracker
              </h2>
            </div>
            <p className="text-gray-600 mb-4 text-sm">
              Listens to window resize events with cleanup
            </p>
            <div className="bg-purple-50 rounded p-4 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Window Width:</span>
                <span className="text-2xl font-bold text-purple-600">
                  {windowWidth}px
                </span>
              </div>
              <div className="mt-3 w-full bg-purple-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min((windowWidth / 1920) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
            <p className="text-xs text-gray-500">
              Effect runs once, adds event listener, cleans up on unmount
            </p>
          </div>

          {/* Effect 4: Console Logger */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-orange-500">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-orange-600 font-bold">4</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-800">
                Console Logger
              </h2>
            </div>
            <p className="text-gray-600 mb-4 text-sm">
              Logs count changes to browser console
            </p>
            <div className="bg-orange-50 rounded p-4 mb-4">
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setCount(c => c + 1)}
                  className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
                >
                  Increment
                </button>
                <div className="text-center">
                  <p className="text-3xl font-bold text-orange-600">{count}</p>
                  <p className="text-xs text-gray-500">current count</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500">
              Effect runs whenever count changes (open console to see logs)
            </p>
          </div>
        </div>

        {/* Effect Lifecycle Explanation */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-2">
              📚
            </span>
            useEffect Lifecycle & Dependency Array
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="border border-gray-200 rounded p-3">
              <div className="font-bold text-blue-600 mb-2">Mount Phase</div>
              <p className="text-gray-600">Runs when component first appears</p>
              <code className="block mt-2 bg-gray-100 p-1 rounded text-xs">
                useEffect(() =&gt; {'{'} ... {'}'}, [])
              </code>
            </div>
            <div className="border border-gray-200 rounded p-3">
              <div className="font-bold text-green-600 mb-2">Update Phase</div>
              <p className="text-gray-600">Runs when dependencies change</p>
              <code className="block mt-2 bg-gray-100 p-1 rounded text-xs">
                useEffect(() =&gt; {'{'} ... {'}'}, [dep1, dep2])
              </code>
            </div>
            <div className="border border-gray-200 rounded p-3">
              <div className="font-bold text-red-600 mb-2">Cleanup Phase</div>
              <p className="text-gray-600">Prevents memory leaks</p>
              <code className="block mt-2 bg-gray-100 p-1 rounded text-xs">
                useEffect(() =&gt; {'{'} ... {' return () =&gt; cleanup '} {'}'})
              </code>
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="mt-6 bg-yellow-50 rounded-lg shadow p-4 border border-yellow-200">
          <h4 className="font-semibold text-yellow-800 mb-2">💡 Best Practices:</h4>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Always specify dependency array to avoid infinite loops</li>
            <li>• Clean up subscriptions, timers, and event listeners</li>
            <li>• Don't mutate state directly inside useEffect</li>
            <li>• Extract complex logic into custom hooks</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReactUseEffectPage;