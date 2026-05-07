import React, { useState } from 'react';

const JsSetupAndEnvironment: React.FC = () => {
  const [showConsole, setShowConsole] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string>('');
  const [userCode, setUserCode] = useState<string>(`// Write your first JavaScript code
console.log("Hello, World!");
alert("Welcome to JavaScript!");`);

  const runCode = () => {
    // Capture console.log output
    const originalLog = console.log;
    let output = '';
    console.log = (...args) => {
      output += args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' ') + '\n';
      originalLog(...args);
    };

    try {
      // Create a safe environment to run user code
      const runUserCode = new Function(userCode);
      runUserCode();
      setConsoleOutput(output || 'Code executed successfully! (No console output)');
    } catch (error: any) {
      setConsoleOutput(`Error: ${error.message}`);
    } finally {
      console.log = originalLog;
      setShowConsole(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      {/* Header Section */}
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          JavaScript Setup & Environment
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Welcome to your JavaScript journey! 🚀 Let's set up everything you need to start coding in JavaScript.
          Don't worry - it's super easy and you'll be writing your first program in minutes!
        </p>
      </div>

      {/* Quick Setup Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="text-3xl mb-3">🌐</div>
          <h3 className="text-xl font-semibold mb-2">Browser Console</h3>
          <p className="text-gray-600 mb-4">Fastest way! Just open your browser's console (F12) and start coding.</p>
          <div className="bg-gray-50 p-2 rounded font-mono text-sm">Ctrl + Shift + J (Windows)</div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="text-3xl mb-3">📝</div>
          <h3 className="text-xl font-semibold mb-2">Online Editor</h3>
          <p className="text-gray-600 mb-4">No installation needed. Use our built-in editor below!</p>
          <div className="bg-green-50 text-green-700 p-2 rounded text-sm">Best for beginners ⭐</div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="text-3xl mb-3">💻</div>
          <h3 className="text-xl font-semibold mb-2">VS Code (Advanced)</h3>
          <p className="text-gray-600 mb-4">Download VS Code for professional JavaScript development.</p>
          <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">Download VS Code →</a>
        </div>
      </div>

      {/* Getting Started Guide */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">🚀 Getting Started in 3 Simple Steps</h2>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="bg-blue-100 text-blue-700 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0 mt-1">1</div>
            <div>
              <h3 className="font-semibold text-lg">Open Browser Console</h3>
              <p className="text-gray-600">Press <kbd className="px-2 py-1 bg-gray-100 border rounded">F12</kbd> or right-click anywhere → Inspect → Console tab</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="bg-blue-100 text-blue-700 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0 mt-1">2</div>
            <div>
              <h3 className="font-semibold text-lg">Write Your First Code</h3>
              <p className="text-gray-600">Type <code className="bg-gray-100 px-2 py-1 rounded font-mono">console.log("Hello World!");</code> and press Enter</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="bg-blue-100 text-blue-700 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0 mt-1">3</div>
            <div>
              <h3 className="font-semibold text-lg">See the Magic!</h3>
              <p className="text-gray-600">You'll see "Hello World!" printed in the console - Congratulations! 🎉</p>
            </div>
          </div>
        </div>
      </div>

      {/* Try It Yourself Editor */}
      <div className="bg-gray-900 rounded-lg shadow-lg overflow-hidden mb-8">
        <div className="bg-gray-800 px-4 py-3 flex justify-between items-center flex-wrap gap-2">
          <h3 className="text-white font-semibold text-lg">✏️ Try It Yourself</h3>
          <button
            onClick={runCode}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-semibold transition-colors shadow-md"
          >
            Run Code ▶
          </button>
        </div>
        
        <div className="p-4">
          <textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="w-full h-64 font-mono text-sm bg-gray-900 text-gray-100 p-4 rounded border border-gray-700 focus:outline-none focus:border-blue-500 resize-y"
            spellCheck={false}
          />
        </div>

        {showConsole && (
          <div className="border-t border-gray-700">
            <div className="bg-gray-800 px-4 py-2">
              <h4 className="text-gray-300 font-semibold">Console Output:</h4>
            </div>
            <pre className="p-4 font-mono text-sm text-gray-300 overflow-x-auto whitespace-pre-wrap">
              {consoleOutput}
            </pre>
          </div>
        )}
      </div>

      {/* Understanding the Basics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold mb-3">📚 What is JavaScript?</h3>
          <p className="text-gray-700 mb-3">
            JavaScript is the programming language of the web. It makes websites interactive and dynamic.
            Think of it as the "magic" that happens when you click buttons, see animations, or fill out forms online!
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3">
            <p className="text-sm text-yellow-800">💡 Fun Fact: JavaScript runs directly in your browser - no special software needed!</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold mb-3">✨ Your First JavaScript Program</h3>
          <div className="bg-gray-50 p-3 rounded mb-3">
            <code className="font-mono text-sm">
              console.log("Hello World!");<br />
              alert("Welcome to JavaScript!");<br />
              document.write("Learning JavaScript is fun!");
            </code>
          </div>
          <p className="text-gray-600 text-sm">Each line does something different - try them in the editor above!</p>
        </div>
      </div>

      {/* Quick Tips Section */}
      <div className="bg-blue-50 rounded-lg p-6 mb-8 border border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-3">🎯 Pro Tips for Beginners</h3>
        <ul className="space-y-2 text-blue-800">
          <li className="flex items-start space-x-2">
            <span className="text-blue-600">✓</span>
            <span> Use </span> <code className="bg-white px-1 rounded">console.log()</code> to debug and see outputs</li>
          
          <li className="flex items-start space-x-2">
            <span className="text-blue-600">✓</span>
            <span>JavaScript is case-sensitive - </span><code className="bg-white px-1 rounded">myVariable</code> is different from <code className="bg-white px-1 rounded">myvariable</code></li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-600">✓</span>
            <span>Every statement ends with a semicolon </span><code className="bg-white px-1 rounded">;</code> (good practice)</li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-600">✓</span>
            <span>Comments help you understand code - use </span><code className="bg-white px-1 rounded">//</code> for single line comments</li>
        </ul>
      </div>

      {/* Next Steps */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-gray-200">
        <div className="text-center sm:text-left">
          <p className="text-gray-600">Ready to learn more? 🎯</p>
          <p className="text-sm text-gray-500">Master JavaScript with our interactive tutorials!</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md">
          Next Tutorial: JS Variables →
        </button>
      </div>
    </div>
  );
};

export default JsSetupAndEnvironment;