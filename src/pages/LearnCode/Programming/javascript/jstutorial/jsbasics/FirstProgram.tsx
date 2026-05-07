import React from 'react';

const FirstProgram: React.FC = () => {



  const preWrittenCode = `// Your First JavaScript Program
// This is a comment - it won't affect the code

// Method 1: Alert (popup message)
alert("Hello World! Welcome to JavaScript!");

// Method 2: Console output
console.log("Hello Console! This is my first program");

// Method 3: Writing to the page
document.write("<h3>Hello from JavaScript! 🎉</h3>");

// Bonus: Ask user's name
let userName = prompt("What's your name?");
if(userName) {
  alert("Nice to meet you, " + userName + "!");
  console.log("User name:", userName);
}`;

//   const tinyExample = `console.log("Hello World!");`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10 bg-gradient-to-br from-slate-50 via-white to-emerald-50 min-h-screen">
      
      {/* Header */}
      <div className="text-center mb-8 md:mb-12">
        <div className="inline-block bg-emerald-100 px-4 py-2 rounded-full mb-4">
          <span className="text-emerald-800 font-semibold">✨ Let's Write Code! ✨</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
          Your First JavaScript Program
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Ready to write your first line of code? Let's make JavaScript say "Hello" to the world!
        </p>
      </div>

      {/* What You'll Learn Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border-l-8 border-emerald-500">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-800">🎯 What You'll Create Today</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">💬</span>
            <span className="text-gray-700">Popup alerts</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🖥️</span>
            <span className="text-gray-700">Console messages</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">📝</span>
            <span className="text-gray-700">User input prompts</span>
          </div>
        </div>
      </div>

      {/* Simple Example First */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 md:p-8 mb-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">🌟</span>
          <h2 className="text-2xl font-bold">The Simplest Program Ever</h2>
        </div>
        <p className="mb-4 text-emerald-50">Just one line of code!</p>
        <div className="bg-gray-900 rounded-lg p-4 mb-4 overflow-x-auto">
          <code className="text-green-400 font-mono text-sm md:text-base">
            console.log("Hello World!");
          </code>
        </div>
        <p className="text-emerald-50 text-sm">
          💡 This tells JavaScript to print "Hello World!" in the console (press F12 to see it!)
        </p>
      </div>

      {/* Full First Program */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
        <div className="bg-gray-800 px-4 py-3 flex justify-between items-center flex-wrap gap-2">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-gray-300 text-sm font-mono">first-program.js</span>
          <button
            onClick={() => navigator.clipboard.writeText(preWrittenCode)}
            className="text-gray-400 hover:text-white text-sm"
          >
            📋 Copy Code
          </button>
        </div>
        <div className="bg-gray-900 p-4 md:p-6 overflow-x-auto">
          <pre className="text-green-400 font-mono text-sm md:text-base whitespace-pre-wrap">
            <code>{preWrittenCode}</code>
          </pre>
        </div>
      </div>

      {/* How to Run - Step by Step */}
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl">🚀</span>
          <h2 className="text-2xl font-bold text-gray-800">How to Run Your First Program</h2>
        </div>
        <div className="space-y-6">
          <div className="flex gap-4 items-start">
            <div className="bg-emerald-100 text-emerald-800 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">1</div>
            <div>
              <p className="font-semibold text-gray-800">Open your browser's Console</p>
              <p className="text-gray-600">Press <kbd className="bg-gray-200 px-2 py-1 rounded">F12</kbd> or <kbd className="bg-gray-200 px-2 py-1 rounded">Ctrl + Shift + J</kbd> (Windows/Linux) or <kbd className="bg-gray-200 px-2 py-1 rounded">Cmd + Option + J</kbd> (Mac)</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-emerald-100 text-emerald-800 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">2</div>
            <div>
              <p className="font-semibold text-gray-800">Type the code directly</p>
              <p className="text-gray-600">Type <code className="bg-gray-100 px-2 py-1 rounded font-mono">console.log("Hello World!");</code> and press Enter</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-emerald-100 text-emerald-800 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">3</div>
            <div>
              <p className="font-semibold text-gray-800">See the magic!</p>
              <p className="text-gray-600">You'll see "Hello World!" appear in the console</p>
            </div>
          </div>
        </div>
      </div>

      {/* Try It Yourself Button */}
   
      {/* Code Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-md">
          <span className="text-3xl mb-3 block">📖</span>
          <h3 className="text-xl font-bold mb-3 text-gray-800">What Each Line Does</h3>
          <ul className="space-y-3 text-gray-700">
            <li><code className="bg-gray-100 px-2 py-1 rounded">//</code> → Comment (ignored by JavaScript)</li>
            <li><code className="bg-gray-100 px-2 py-1 rounded">alert()</code> → Shows popup message</li>
            <li><code className="bg-gray-100 px-2 py-1 rounded">console.log()</code> → Prints to console</li>
            <li><code className="bg-gray-100 px-2 py-1 rounded">document.write()</code> → Writes to page</li>
            <li><code className="bg-gray-100 px-2 py-1 rounded">prompt()</code> → Gets user input</li>
          </ul>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-md">
          <span className="text-3xl mb-3 block">🎨</span>
          <h3 className="text-xl font-bold mb-3 text-gray-800">Try These Variations</h3>
          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-lg">
              <code className="text-sm text-gray-800">alert("Welcome to JavaScript!");</code>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <code className="text-sm text-gray-800">console.log(2 + 2);</code>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <code className="text-sm text-gray-800">console.log("My age is " + 25);</code>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-emerald-100 rounded-xl p-6 text-center">
        <p className="text-emerald-800 font-semibold">
          🎉 Congratulations! You've written your first JavaScript program!
        </p>
        <p className="text-emerald-700 mt-2">
          Next, let's learn about the Console and different types of Output!
        </p>
      </div>
    </div>
  );
};

export default FirstProgram;