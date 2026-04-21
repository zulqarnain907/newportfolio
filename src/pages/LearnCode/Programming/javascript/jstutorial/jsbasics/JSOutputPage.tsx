import { useState, useEffect, useRef } from "react";
import { 
  ChevronRight, 
  ChevronLeft,  
  Home,
  Play,
  Copy,
  Check,
  RefreshCw,
  Trash2,
  AlertCircle,
  Code2,
  Eye,
  Terminal
} from "lucide-react";

const JSOutputPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [code, setCode] = useState(`// Welcome to JavaScript Playground! 🎉
// Try editing this code and see the output below.

// 1. Let's create a colorful greeting
function createGreeting(name) {
  return \`✨ Hello, \${name}! Welcome to TutorialHub ✨\`;
}

// 2. Array of colorful fruits
const fruits = ["🍎 Apple", "🍌 Banana", "🍒 Cherry", "🥝 Kiwi"];
console.log("🌈 Fruits available:", fruits);

// 3. Simple calculation
const numbers = [5, 12, 8, 130, 44];
const filtered = numbers.filter(num => num > 10);
console.log("📊 Numbers greater than 10:", filtered);

// 4. Display output
const message = createGreeting("Developer");
console.log(message);

// 5. Write to the page
document.write(\`
  <div style="font-family: monospace; padding: 10px;">
    <h3 style="color: #fbbf24;">✨ JavaScript Output Example</h3>
    <p><strong>Message:</strong> \${message}</p>
    <p><strong>Total Fruits:</strong> \${fruits.length}</p>
    <p><strong>Filtered Numbers:</strong> \${filtered.join(', ')}</p>
  </div>
\`);
`);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"code" | "output">("output");
  const [isRunning, setIsRunning] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const runCode = () => {
    setIsRunning(true);
    setError(null);
    
    const iframe = iframeRef.current;
    if (!iframe) return;

    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!iframeDoc) return;

    iframeDoc.open();
    iframeDoc.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
            margin: 0;
            padding: 20px;
            background: #0f172a;
            color: #e2e8f0;
            font-size: 14px;
            line-height: 1.6;
          }
          .console-log {
            color: #a5f3c3;
            margin: 4px 0;
            border-left: 3px solid #10b981;
            padding-left: 12px;
          }
          .console-error {
            color: #fca5a5;
            border-left-color: #ef4444;
          }
          .console-warn {
            color: #fcd34d;
            border-left-color: #f59e0b;
          }
          h1, h2, h3 {
            color: #fbbf24;
          }
          pre {
            background: #1e293b;
            padding: 12px;
            border-radius: 8px;
            overflow-x: auto;
          }
          code {
            background: #334155;
            padding: 2px 6px;
            border-radius: 4px;
          }
          hr {
            border-color: #334155;
          }
        </style>
      </head>
      <body>
        <div id="root"></div>
        <script>
          const logs = [];
          const originalLog = console.log;
          const originalError = console.error;
          const originalWarn = console.warn;
          
          function addToOutput(type, args) {
            const message = Array.from(args).map(arg => {
              if (typeof arg === 'object') {
                try {
                  return JSON.stringify(arg, null, 2);
                } catch(e) {
                  return String(arg);
                }
              }
              return String(arg);
            }).join(' ');
            
            const outputDiv = document.createElement('div');
            outputDiv.className = \`console-\${type}\`;
            outputDiv.textContent = \`> \${message}\`;
            document.body.appendChild(outputDiv);
          }
          
          console.log = function(...args) {
            addToOutput('log', args);
            originalLog.apply(console, args);
          };
          
          console.error = function(...args) {
            addToOutput('error', args);
            originalError.apply(console, args);
          };
          
          console.warn = function(...args) {
            addToOutput('warn', args);
            originalWarn.apply(console, args);
          };
          
          window.onerror = function(msg, url, lineNo) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'console-error';
            errorDiv.textContent = \`⚠️ Error: \${msg} (line \${lineNo})\`;
            document.body.appendChild(errorDiv);
            return false;
          };
          
          try {
            ${code}
            if (document.body.children.length === 0 || (document.body.children.length === 1 && document.body.children[0].id === 'root')) {
              const info = document.createElement('div');
              info.style.color = '#94a3b8';
              info.style.textAlign = 'center';
              info.style.padding = '40px';
              info.innerHTML = '✨ Code executed successfully! ✨<br>Use console.log() or document.write() to see custom output.';
              document.body.appendChild(info);
            }
          } catch(e) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'console-error';
            errorDiv.textContent = \`❌ Runtime Error: \${e.message}\`;
            document.body.appendChild(errorDiv);
          }
        </script>
      </body>
      </html>
    `);
    iframeDoc.close();
    
    setTimeout(() => setIsRunning(false), 100);
  };

  useEffect(() => {
    const timer = setTimeout(() => runCode(), 500);
    return () => clearTimeout(timer);
  }, [code]);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetCode = () => {
    setCode(`// Welcome to JavaScript Playground! 🎉
// Try editing this code and see the output below.

console.log("Hello, World! 👋");
console.log("JavaScript is fun!");

// Try creating your own variables
const myName = "JavaScript Learner";
console.log("Welcome, " + myName);

// Try some math
const sum = 10 + 20;
console.log("10 + 20 = " + sum);
`);
  };

  const clearOutput = () => {
    const iframe = iframeRef.current;
    if (iframe) {
      const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
      if (iframeDoc) {
        iframeDoc.body.innerHTML = '<div style="color: #94a3b8; text-align: center; padding: 40px;">✨ Output cleared. Run your code to see results! ✨</div>';
      }
    }
  };

  const examples = [
    { name: "Hello World", code: 'console.log("Hello, World! 👋");' },
    { name: "Variables", code: 'const name = "John";\nlet age = 25;\nconsole.log(`Name: ${name}, Age: ${age}`);' },
    { name: "Function", code: 'function greet(name) {\n  return `Hello ${name}!`;\n}\nconsole.log(greet("Student"));' },
    { name: "Array Loop", code: 'const fruits = ["Apple", "Banana", "Orange"];\nfruits.forEach(fruit => {\n  console.log(`I like ${fruit}`);\n});' },
  ];

  return (
    <div className="mt-24">
      <iframe ref={iframeRef} className="hidden" title="js-execution-sandbox" />

      <div className="mt-12 flex relative">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-4 h-4" />
              <span>JavaScript</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">JS Output / Compiler</span>
            </div>

            {/* Previous/Next Navigation */}
            <div className="flex justify-between items-center mb-8">
              <button className="px-4 py-2 font-mono bg-[#04AA6D] text-white rounded-lg hover:bg-[#059862] transition flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button className="px-4 py-2 font-mono bg-[#04AA6D] text-white rounded-lg hover:bg-[#059862] transition flex items-center gap-2">
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">JavaScript Playground</h1>
              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded">
                <p className="text-sm text-gray-800">
                  <strong>💡 Interactive JavaScript Editor:</strong> Write, run, and test your JavaScript code in real-time. 
                  Modify the code and see the output instantly!
                </p>
              </div>
            </div>

            {/* Main Editor Area */}
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              {/* Code Editor Panel */}
              <div className="border border-gray-300 rounded-lg overflow-hidden bg-white shadow-lg">
                <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-bold text-gray-900">JavaScript Code Editor</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={copyCode}
                      className="px-3 py-1 text-sm bg-white border border-gray-300 rounded hover:bg-gray-50 transition flex items-center gap-1"
                    >
                      {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                      {copied ? "Copied!" : "Copy"}
                    </button>
                    <button
                      onClick={resetCode}
                      className="px-3 py-1 text-sm bg-white border border-gray-300 rounded hover:bg-gray-50 transition flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Reset
                    </button>
                    <button
                      onClick={runCode}
                      className="px-3 py-1 text-sm bg-[#04AA6D] text-white rounded hover:bg-[#059862] transition flex items-center gap-1"
                    >
                      <Play className="w-3 h-3" />
                      Run
                    </button>
                  </div>
                </div>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-[500px] font-mono text-sm p-4 resize-none focus:outline-none focus:ring-2 focus:ring-[#04AA6D]/50"
                  style={{ fontFamily: "'Consolas', 'Monaco', 'Courier New', monospace", lineHeight: "1.5" }}
                  spellCheck={false}
                />
              </div>

              {/* Output Panel */}
              <div className="border border-gray-300 rounded-lg overflow-hidden bg-white shadow-lg flex flex-col">
                <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
                  <div className="flex gap-4">
                    <button
                      onClick={() => setActiveTab("output")}
                      className={`flex items-center gap-2 px-3 py-1 rounded transition ${
                        activeTab === "output"
                          ? "bg-white text-[#04AA6D] shadow-sm"
                          : "text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <Eye className="w-4 h-4" />
                      Output
                    </button>
                    <button
                      onClick={() => setActiveTab("code")}
                      className={`flex items-center gap-2 px-3 py-1 rounded transition ${
                        activeTab === "code"
                          ? "bg-white text-[#04AA6D] shadow-sm"
                          : "text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <Terminal className="w-4 h-4" />
                      Console Preview
                    </button>
                  </div>
                  <button
                    onClick={clearOutput}
                    className="px-3 py-1 text-sm bg-white border border-gray-300 rounded hover:bg-gray-50 transition flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    Clear
                  </button>
                </div>
                
                <div className="flex-1 min-h-[500px]">
                  {activeTab === "output" ? (
                    <iframe
                      title="output-frame"
                      className="w-full h-[500px] bg-[#0f172a] border-0"
                      sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals"
                      srcDoc={`
                        <!DOCTYPE html>
                        <html>
                        <head>
                          <style>
                            body {
                              font-family: 'Consolas', monospace;
                              margin: 0;
                              padding: 16px;
                              background: #0f172a;
                              color: #e2e8f0;
                              font-size: 14px;
                            }
                            .console-log { color: #a5f3c3; border-left: 3px solid #10b981; padding-left: 10px; margin: 8px 0; }
                            .console-error { color: #fca5a5; border-left-color: #ef4444; }
                            .console-warn { color: #fcd34d; border-left-color: #f59e0b; }
                            h1, h2, h3 { color: #fbbf24; }
                          </style>
                        </head>
                        <body>
                          <div id="root"></div>
                          <script>
                            const originalLog = console.log;
                            const originalError = console.error;
                            const originalWarn = console.warn;
                            
                            function addToOutput(type, args) {
                              const message = Array.from(args).map(arg => {
                                if (typeof arg === 'object') {
                                  try { return JSON.stringify(arg, null, 2); } catch(e) { return String(arg); }
                                }
                                return String(arg);
                              }).join(' ');
                              const outputDiv = document.createElement('div');
                              outputDiv.className = \`console-\${type}\`;
                              outputDiv.textContent = \`> \${message}\`;
                              document.body.appendChild(outputDiv);
                            }
                            
                            console.log = function(...args) { addToOutput('log', args); originalLog.apply(console, args); };
                            console.error = function(...args) { addToOutput('error', args); originalError.apply(console, args); };
                            console.warn = function(...args) { addToOutput('warn', args); originalWarn.apply(console, args); };
                            
                            window.onerror = function(msg, url, lineNo) {
                              const errorDiv = document.createElement('div');
                              errorDiv.className = 'console-error';
                              errorDiv.textContent = \`⚠️ Error: \${msg} (line \${lineNo})\`;
                              document.body.appendChild(errorDiv);
                              return false;
                            };
                            
                            try {
                              ${code}
                              if (document.body.children.length === 0) {
                                const info = document.createElement('div');
                                info.style.color = '#94a3b8';
                                info.style.textAlign = 'center';
                                info.style.padding = '40px';
                                info.innerHTML = '✨ Code executed successfully! ✨<br>Use console.log() or document.write() to see custom output.';
                                document.body.appendChild(info);
                              }
                            } catch(e) {
                              const errorDiv = document.createElement('div');
                              errorDiv.className = 'console-error';
                              errorDiv.textContent = \`❌ Runtime Error: \${e.message}\`;
                              document.body.appendChild(errorDiv);
                            }
                          </script>
                        </body>
                        </html>
                      `}
                    />
                  ) : (
                    <div className="bg-[#0f172a] h-[500px] overflow-auto p-4 font-mono text-sm">
                      <div className="text-[#a5f3c3] mb-2">// Console output will appear here</div>
                      <div className="text-[#94a3b8]">Run your code to see console.log() output...</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Examples Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Quick Examples</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {examples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => setCode(example.code)}
                    className="bg-[#E7E9EB] hover:bg-[#d0d2d6] p-3 rounded-lg text-left transition text-sm font-mono text-gray-800"
                  >
                    {example.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Tips Section */}
            <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded mb-8">
              <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                💡 Tips for using the JavaScript Playground:
              </h3>
              <ul className="space-y-1 text-sm text-gray-800 ml-6 list-disc">
                <li>Use <code className="bg-white px-1 rounded">console.log()</code> to output values to the console</li>
                <li>Use <code className="bg-white px-1 rounded">document.write()</code> to write directly to the page</li>
                <li>You can create variables, functions, arrays, and objects</li>
                <li>Try modifying the existing code or write your own from scratch</li>
                <li>Click "Run" or wait for auto-execution to see results</li>
              </ul>
            </div>

            {/* Bottom Navigation */}
            <div className="flex justify-between items-center pt-6 border-t border-gray-300">
              <button className="px-6 py-2 font-mono bg-[#04AA6D] hover:bg-[#059862] text-white rounded-lg transition flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button className="px-6 py-2 font-mono bg-[#04AA6D] hover:bg-[#059862] text-white rounded-lg transition flex items-center gap-2">
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        aside::-webkit-scrollbar {
          width: 6px;
        }
        aside::-webkit-scrollbar-track {
          background: transparent;
        }
        aside::-webkit-scrollbar-thumb {
          background: #04AA6D;
          border-radius: 3px;
        }
        aside::-webkit-scrollbar-thumb:hover {
          background: #059862;
        }
        textarea, code, pre {
          font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
        }
      `}</style>
    </div>
  );
};

export default JSOutputPage;