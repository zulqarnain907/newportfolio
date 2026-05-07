import React, { useState } from 'react';

const ConsoleAndOutputPage: React.FC = () => {
  const [showCompilerOptions, setShowCompilerOptions] = useState(false);
  const [consoleInput, setConsoleInput] = useState('');
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);

  const compilers = [
    {
      name: "JSFiddle",
      url: "https://jsfiddle.net/",
      icon: "🎻",
      description: "Popular online editor"
    },
    {
      name: "CodePen",
      url: "https://codepen.io/pen/",
      icon: "✒️",
      description: "Live preview"
    },
    {
      name: "JSBin",
      url: "https://jsbin.com/",
      icon: "📦",
      description: "Simple and fast"
    },
    {
      name: "PlayCode",
      url: "https://playcode.io/new",
      icon: "🎮",
      description: "Modern editor"
    }
  ];

  const preWrittenCode = `// Different Ways to Output in JavaScript

// 1. Console Output (for developers)
console.log("Hello Console!");           // Normal log
console.warn("This is a warning!");      // Warning message
console.error("This is an error!");      // Error message
console.info("Just some information");   // Info message

// 2. Alert (popup window)
alert("This is an alert box!");

// 3. Document Write (writes to webpage)
document.write("<p>Writing directly to the page!</p>");

// 4. InnerHTML (updates HTML elements)
document.getElementById("demo").innerHTML = "Updated content!";

// 5. Prompt (get user input)
let userInput = prompt("Enter something:");
console.log("You entered:", userInput);

// 6. Confirm (get yes/no)
let isSure = confirm("Are you sure?");
console.log("User confirmed:", isSure);`;

  const runConsoleExample = () => {
    if (consoleInput.trim()) {
      setConsoleOutput(prev => [...prev, `> ${consoleInput}`, `  Result: ${eval(consoleInput)}`]);
      setConsoleInput('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10 bg-gradient-to-br from-slate-50 via-white to-orange-50 min-h-screen">
      
      {/* Header */}
      <div className="text-center mb-8 md:mb-12">
        <div className="inline-block bg-orange-100 px-4 py-2 rounded-full mb-4">
          <span className="text-orange-800 font-semibold">🖥️ Developer Tools 🖥️</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
          Console & Output Methods
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Learn how JavaScript talks to you! From console messages to popups and everything in between.
        </p>
      </div>

      {/* What is Console */}
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border-l-8 border-orange-500">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">🤔</span>
          <h2 className="text-2xl font-bold text-gray-800">What is the Console?</h2>
        </div>
        <p className="text-gray-700 mb-4 leading-relaxed">
          Think of the console as JavaScript's <strong>private diary</strong> 📓. It's where developers can see what's happening inside their code. 
          Users don't see it - it's just for you, the developer!
        </p>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-blue-800">
            💡 <span className="font-semibold">Quick Tip:</span> Press <kbd className="bg-white px-2 py-1 rounded shadow">F12</kbd> or 
            <kbd className="bg-white px-2 py-1 rounded shadow ml-1">Ctrl+Shift+I</kbd> (Windows) / 
            <kbd className="bg-white px-2 py-1 rounded shadow ml-1">Cmd+Option+I</kbd> (Mac) to open console!
          </p>
        </div>
      </div>

      {/* Live Console Demo */}
      <div className="bg-gray-900 rounded-2xl shadow-xl overflow-hidden mb-8">
        <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-gray-300 text-sm font-mono ml-4">🔍 JavaScript Console (Live Demo)</span>
        </div>
        
        <div className="p-4 md:p-6">
          {/* Console Output Display */}
          <div className="bg-black rounded-lg p-4 mb-4 h-48 overflow-y-auto font-mono text-sm">
            {consoleOutput.length === 0 ? (
              <p className="text-gray-500">// Try typing a command below!</p>
            ) : (
              consoleOutput.map((line, idx) => (
                <div key={idx} className={line.startsWith('>') ? 'text-green-400' : 'text-gray-300'}>
                  {line}
                </div>
              ))
            )}
          </div>
          
          {/* Console Input */}
          <div className="flex gap-2">
            <span className="text-green-500 font-mono mt-2">&gt;</span>
            <input
              type="text"
              value={consoleInput}
              onChange={(e) => setConsoleInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && runConsoleExample()}
              placeholder="Try: console.log('Hello!') or 2 + 2"
              className="flex-1 bg-gray-800 text-white px-3 py-2 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button
              onClick={runConsoleExample}
              className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Run →
            </button>
          </div>
          <div className="mt-3 text-xs text-gray-500">
            Try: console.log("Hi") | alert("test") | 10 * 5 | "Hello".toUpperCase()
          </div>
        </div>
      </div>

      {/* All Console Methods */}
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">📋 JavaScript Console Methods</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border rounded-lg p-4 hover:shadow-md transition">
            <code className="text-blue-600 font-bold">console.log()</code>
            <p className="text-gray-600 text-sm mt-1">Regular message (most common)</p>
            <div className="bg-gray-100 p-2 rounded mt-2 text-xs font-mono">console.log("Hello World");</div>
          </div>
          <div className="border rounded-lg p-4 hover:shadow-md transition">
            <code className="text-yellow-600 font-bold">console.warn()</code>
            <p className="text-gray-600 text-sm mt-1">Warning messages (yellow)</p>
            <div className="bg-gray-100 p-2 rounded mt-2 text-xs font-mono">console.warn("Be careful!");</div>
          </div>
          <div className="border rounded-lg p-4 hover:shadow-md transition">
            <code className="text-red-600 font-bold">console.error()</code>
            <p className="text-gray-600 text-sm mt-1">Error messages (red)</p>
            <div className="bg-gray-100 p-2 rounded mt-2 text-xs font-mono">console.error("Something went wrong!");</div>
          </div>
          <div className="border rounded-lg p-4 hover:shadow-md transition">
            <code className="text-blue-600 font-bold">console.info()</code>
            <p className="text-gray-600 text-sm mt-1">Information messages</p>
            <div className="bg-gray-100 p-2 rounded mt-2 text-xs font-mono">console.info("Data loaded");</div>
          </div>
          <div className="border rounded-lg p-4 hover:shadow-md transition">
            <code className="text-purple-600 font-bold">console.table()</code>
            <p className="text-gray-600 text-sm mt-1">Display data as table</p>
            <div className="bg-gray-100 p-2 rounded mt-2 text-xs font-mono">console.table([1,2,3]);</div>
          </div>
          <div className="border rounded-lg p-4 hover:shadow-md transition">
            <code className="text-gray-600 font-bold">console.clear()</code>
            <p className="text-gray-600 text-sm mt-1">Clear the console</p>
            <div className="bg-gray-100 p-2 rounded mt-2 text-xs font-mono">console.clear();</div>
          </div>
        </div>
      </div>

      {/* Different Output Methods */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-md">
          <span className="text-3xl mb-3 block">💬</span>
          <h3 className="text-xl font-bold mb-3 text-gray-800">Popup Methods</h3>
          <div className="space-y-4">
            <div>
              <code className="text-blue-600 font-bold">alert()</code>
              <p className="text-gray-600 text-sm">Simple popup with OK button</p>
              <div className="bg-gray-100 p-2 rounded mt-1 text-xs font-mono">alert("Message here");</div>
            </div>
            <div>
              <code className="text-blue-600 font-bold">confirm()</code>
              <p className="text-gray-600 text-sm">Popup with OK/Cancel (returns true/false)</p>
              <div className="bg-gray-100 p-2 rounded mt-1 text-xs font-mono">let result = confirm("Are you sure?");</div>
            </div>
            <div>
              <code className="text-blue-600 font-bold">prompt()</code>
              <p className="text-gray-600 text-sm">Popup with input field</p>
              <div className="bg-gray-100 p-2 rounded mt-1 text-xs font-mono">let name = prompt("What's your name?");</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md">
          <span className="text-3xl mb-3 block">📄</span>
          <h3 className="text-xl font-bold mb-3 text-gray-800">Page Output Methods</h3>
          <div className="space-y-4">
            <div>
              <code className="text-blue-600 font-bold">document.write()</code>
              <p className="text-gray-600 text-sm">Writes directly to HTML page</p>
              <div className="bg-gray-100 p-2 rounded mt-1 text-xs font-mono">document.write("&lt;p&gt;Hello&lt;/p&gt;");</div>
            </div>
            <div>
              <code className="text-blue-600 font-bold">innerHTML</code>
              <p className="text-gray-600 text-sm">Updates content of HTML elements</p>
              <div className="bg-gray-100 p-2 rounded mt-1 text-xs font-mono">element.innerHTML = "New content";</div>
            </div>
            <div>
              <code className="text-blue-600 font-bold">textContent</code>
              <p className="text-gray-600 text-sm">Updates text only (safer)</p>
              <div className="bg-gray-100 p-2 rounded mt-1 text-xs font-mono">element.textContent = "Plain text";</div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Console is Important */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 md:p-8 mb-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">⭐</span>
          <h2 className="text-2xl font-bold">Why is the Console Your Best Friend?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl mb-2">🐛</div>
            <p className="font-semibold">Debugging</p>
            <p className="text-sm text-blue-100">Find and fix errors in your code</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl mb-2">🧪</div>
            <p className="font-semibold">Testing</p>
            <p className="text-sm text-blue-100">Try code before adding to your project</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl mb-2">📊</div>
            <p className="font-semibold">Data Inspection</p>
            <p className="text-sm text-blue-100">See what's inside variables and objects</p>
          </div>
        </div>
      </div>

      {/* Code to Try - Full Example */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
        <div className="bg-gray-800 px-4 py-3 flex justify-between items-center flex-wrap gap-2">
          <span className="text-gray-300 text-sm font-mono">console-output-examples.js</span>
          <button
            onClick={() => navigator.clipboard.writeText(preWrittenCode)}
            className="text-gray-400 hover:text-white text-sm"
          >
            📋 Copy All Code
          </button>
        </div>
        <div className="bg-gray-900 p-4 md:p-6 overflow-x-auto">
          <pre className="text-green-400 font-mono text-sm md:text-base whitespace-pre-wrap">
            <code>{preWrittenCode}</code>
          </pre>
        </div>
      </div>

      {/* Try It Yourself Button */}
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 md:p-8 mb-8 border-2 border-orange-200">
        <div className="text-center mb-6">
          <span className="text-5xl mb-3 block">🎯</span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Want to Experiment More?</h2>
          <p className="text-gray-600">Try all these output methods in an online editor!</p>
        </div>
        
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={() => setShowCompilerOptions(!showCompilerOptions)}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg inline-flex items-center gap-3"
          >
            <span>🚀</span>
            Try it Yourself »
            <span>✨</span>
          </button>
          
          {showCompilerOptions && (
            <div className="w-full mt-4 animate-fadeIn">
              <p className="text-center text-gray-600 mb-4">Choose your favorite online editor:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {compilers.map((compiler, idx) => (
                  <a
                    key={idx}
                    href={compiler.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white p-4 rounded-xl text-center hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-200 group"
                  >
                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{compiler.icon}</div>
                    <div className="font-bold text-gray-800">{compiler.name}</div>
                    <div className="text-xs text-gray-500 mt-1">{compiler.description}</div>
                  </a>
                ))}
              </div>
              <p className="text-center text-sm text-gray-500 mt-4">
                💡 Tip: Copy the code above, paste it, and see the console output!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Reference Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gray-800 px-6 py-3">
          <h3 className="text-white font-bold">📖 Quick Reference: When to Use What</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Best For</th>
                <th className="px-4 py-3">User Sees It?</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-sm">console.log()</td>
                <td className="px-4 py-3">Debugging, checking values</td>
                <td className="px-4 py-3">❌ No (dev only)</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-sm">alert()</td>
                <td className="px-4 py-3">Important user messages</td>
                <td className="px-4 py-3">✅ Yes (popup)</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-sm">document.write()</td>
                <td className="px-4 py-3">Simple page output</td>
                <td className="px-4 py-3">✅ Yes (on page)</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-sm">prompt()</td>
                <td className="px-4 py-3">Getting user input</td>
                <td className="px-4 py-3">✅ Yes (popup)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Add animation CSS */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ConsoleAndOutputPage;