import { useState } from "react";
import { 
  ChevronRight, 
  ChevronLeft,  
  Home,
  CheckCircle,
  ArrowRight,
  Download,
  Code2,
  Terminal,
  Globe,
  Settings,
  AlertCircle,
  ExternalLink
} from "lucide-react";

const JSSetupPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const setupSteps = [
    {
      title: "1. Choose a Code Editor",
      icon: <Code2 className="w-6 h-6 text-[#04AA6D]" />,
      description: "A code editor is where you'll write your JavaScript code. Here are the most popular options:",
      options: [
        { name: "VS Code", desc: "Most popular, free, lots of extensions", link: "https://code.visualstudio.com/" },
        { name: "Sublime Text", desc: "Lightweight and fast", link: "https://www.sublimetext.com/" },
        { name: "Atom", desc: "Open-source and customizable", link: "https://atom.io/" },
        { name: "Notepad++", desc: "Simple and lightweight for Windows", link: "https://notepad-plus-plus.org/" }
      ]
    },
    {
      title: "2. Set Up Your Browser",
      icon: <Globe className="w-6 h-6 text-[#04AA6D]" />,
      description: "JavaScript runs in browsers. Modern browsers have built-in developer tools:",
      options: [
        { name: "Google Chrome", desc: "Press F12 or Ctrl+Shift+I to open DevTools", link: "https://www.google.com/chrome/" },
        { name: "Mozilla Firefox", desc: "Press F12 or Ctrl+Shift+I to open DevTools", link: "https://www.mozilla.org/firefox/" },
        { name: "Microsoft Edge", desc: "Press F12 or Ctrl+Shift+I to open DevTools", link: "https://www.microsoft.com/edge" },
        { name: "Safari", desc: "Enable Developer menu in Preferences", link: "https://www.apple.com/safari/" }
      ]
    },
    {
      title: "3. Create Your First HTML File",
      icon: <Settings className="w-6 h-6 text-[#04AA6D]" />,
      description: "Create an HTML file and add JavaScript inside <script> tags:",
      code: `<!DOCTYPE html>
<html>
<head>
    <title>My First JavaScript</title>
</head>
<body>
    <h1>JavaScript Setup Complete!</h1>
    <p id="demo"></p>
    
    <script>
        // Your JavaScript code here
        document.getElementById("demo").innerHTML = "Hello, JavaScript! 🎉";
        console.log("JavaScript is working!");
    </script>
</body>
</html>`
    },
    {
      title: "4. Test Your Setup",
      icon: <Terminal className="w-6 h-6 text-[#04AA6D]" />,
      description: "Save the file with .html extension and open it in your browser. You should see the output!"
    }
  ];

  return (
    <div className="mt-24">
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
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-4 h-4" />
              <span>JavaScript</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Setup Environment</span>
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
              <h1 className="text-4xl font-bold mb-4 text-gray-900">JavaScript Environment Setup</h1>
              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded">
                <p className="text-sm text-gray-800">
                  <strong>💡 Getting Started:</strong> Setting up JavaScript is easy! You don't need any special software - just a web browser and a text editor.
                </p>
              </div>
            </div>

            {/* Quick Setup Alert */}
            <div className="bg-[#e7f3ff] border-l-4 border-blue-500 p-4 rounded mb-8">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Quick Setup (No Installation Required!)</h3>
                  <p className="text-sm text-gray-700">
                    JavaScript runs directly in your browser. You can start writing JavaScript right now using:
                  </p>
                  <div className="flex gap-3 mt-2">
                    <button className="px-3 py-1 bg-[#04AA6D] text-white text-sm rounded hover:bg-[#059862]">
                      Browser Console (F12)
                    </button>
                    <button className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                      Online Playground
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Setup Steps */}
            <div className="space-y-8 mb-8">
              {setupSteps.map((step, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="bg-[#E7E9EB] px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                      {step.icon}
                      <h2 className="text-xl font-bold text-gray-900">{step.title}</h2>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-700 mb-4">{step.description}</p>
                    
                    {step.options && (
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        {step.options.map((option, optIndex) => (
                          <a
                            key={optIndex}
                            href={option.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block p-4 border border-gray-200 rounded-lg hover:shadow-md transition bg-white group"
                          >
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-bold text-gray-900 mb-1">{option.name}</h3>
                                <p className="text-sm text-gray-600">{option.desc}</p>
                              </div>
                              <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#04AA6D]" />
                            </div>
                          </a>
                        ))}
                      </div>
                    )}

                    {step.code && (
                      <div className="mt-4">
                        <div className="bg-[#E7E9EB] px-4 py-2 rounded-t-lg flex items-center justify-between">
                          <span className="text-sm font-mono font-bold text-gray-900">Example Code</span>
                          <button className="text-xs bg-white px-2 py-1 rounded border border-gray-300 hover:bg-gray-50">
                            Copy Code
                          </button>
                        </div>
                        <pre className="bg-[#1e1e1e] text-[#d4d4d4] p-4 rounded-b-lg overflow-x-auto text-sm font-mono">
                          <code>{step.code}</code>
                        </pre>
                      </div>
                    )}

                    {step.title === "4. Test Your Setup" && (
                      <div className="mt-4 bg-[#d9eee1] p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-5 h-5 text-[#04AA6D]" />
                          <h3 className="font-bold text-gray-900">Success! Your setup is complete!</h3>
                        </div>
                        <p className="text-sm text-gray-700">
                          You're now ready to start learning JavaScript! Open your browser's developer tools (F12) 
                          and go to the Console tab to start writing JavaScript right away.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* What You Need Section */}
            <div className="bg-[#FFF4A3] p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">What You Need to Start</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3">
                    <Download className="w-8 h-8 text-[#04AA6D]" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Text Editor</h3>
                  <p className="text-sm text-gray-700">Any text editor works! VS Code is recommended for beginners.</p>
                </div>
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3">
                    <Globe className="w-8 h-8 text-[#04AA6D]" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Web Browser</h3>
                  <p className="text-sm text-gray-700">Any modern browser (Chrome, Firefox, Edge, Safari)</p>
                </div>
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3">
                    <Terminal className="w-8 h-8 text-[#04AA6D]" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Developer Tools</h3>
                  <p className="text-sm text-gray-700">Built into browsers - press F12 to open!</p>
                </div>
              </div>
            </div>

            {/* Video Tutorial Placeholder */}
            <div className="bg-gray-100 rounded-lg p-6 mb-8 text-center">
              <div className="w-full max-w-2xl mx-auto">
                <div className="bg-gray-800 rounded-lg p-8 text-white">
                  <Play className="w-12 h-12 mx-auto mb-3 text-[#04AA6D]" />
                  <h3 className="text-lg font-bold mb-2">Video Tutorial: Setting Up JavaScript</h3>
                  <p className="text-sm text-gray-300 mb-4">Watch this step-by-step guide to set up your JavaScript environment</p>
                  <button className="px-4 py-2 bg-[#04AA6D] text-white rounded-lg hover:bg-[#059862]">
                    Watch Tutorial →
                  </button>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded mb-8">
              <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#04AA6D]" />
                Ready to Start Coding?
              </h3>
              <p className="text-sm text-gray-700 mb-3">
                Your JavaScript environment is now set up! Here's what you can do next:
              </p>
              <ul className="space-y-2 text-sm text-gray-800 ml-6 list-disc">
                <li>Open your browser's console (F12 → Console tab) and try: <code className="bg-white px-1 rounded">console.log("Hello World!");</code></li>
                <li>Create an HTML file and add your first JavaScript code</li>
                <li>Start with our <strong>JavaScript Introduction</strong> tutorial</li>
                <li>Practice with our interactive <strong>JS Playground</strong></li>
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

            {/* Test Yourself Section */}
            <div className="mt-12 grid md:grid-cols-2 gap-6">
              <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                    <Play className="w-6 h-6 text-[#04AA6D]" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900">Test Your Setup</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Try writing and running JavaScript code in our interactive playground
                </p>
                <button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white rounded-lg py-2 transition flex items-center justify-center gap-2">
                  Open JS Playground
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                    <CheckCircle className="w-6 h-6 text-[#04AA6D]" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900">Verify Installation</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Take a quick quiz to confirm you understand the setup process
                </p>
                <button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white rounded-lg py-2 transition flex items-center justify-center gap-2">
                  Take Setup Quiz
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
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
        code, pre {
          font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
        }
      `}</style>
    </div>
  );
};

// Helper component for Play icon (if not already imported)
const Play = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z"/>
  </svg>
);

export default JSSetupPage;