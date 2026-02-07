import { useState } from "react";

import { Footer } from "../../../../components/layout/Footer";
import { Button } from "../../../../components/ui/button";
import { 
  ChevronRight, 
  ChevronLeft,
  Menu,
  X,
  Home,
  Book,
  Code,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check
} from "lucide-react";



const JavaScriptIntroPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("JS Introduction");
  const [copied, setCopied] = useState(false);

  const sidebarSections = [
    {
      title: "JS Tutorial",
      items: [
        "JS HOME",
        "JS Introduction",
        "JS Where To",
        "JS Output",
        "JS Statements",
        "JS Syntax",
        "JS Comments",
        "JS Variables",
        "JS Let",
        "JS Const",
        "JS Operators",
        "JS Arithmetic",
        "JS Assignment",
        "JS Data Types",
        "JS Functions",
        "JS Objects",
        "JS Events",
        "JS Strings",
        "JS String Methods",
        "JS String Search",
        "JS String Templates",
        "JS Numbers",
        "JS BigInt",
        "JS Number Methods",
        "JS Number Properties",
        "JS Arrays",
        "JS Array Methods",
        "JS Array Sort",
        "JS Array Iteration",
        "JS Array Const",
        "JS Dates",
        "JS Date Formats",
        "JS Date Get Methods",
        "JS Date Set Methods",
        "JS Math",
        "JS Random",
        "JS Booleans",
        "JS Comparisons",
        "JS If Else",
        "JS Switch",
        "JS Loop For",
        "JS Loop For In",
        "JS Loop For Of",
        "JS Loop While",
        "JS Break",
        "JS Iterables",
        "JS Sets",
        "JS Maps",
        "JS Typeof"
      ]
    },
    {
      title: "JS Functions",
      items: [
        "JS Function Definitions",
        "JS Function Parameters",
        "JS Function Invocation",
        "JS Function Call",
        "JS Function Apply",
        "JS Function Bind",
        "JS Closures"
      ]
    },
    {
      title: "JS Classes",
      items: [
        "JS Class Intro",
        "JS Class Inheritance",
        "JS Class Static",
        "JS Class Methods"
      ]
    },
    {
      title: "JS Async",
      items: [
        "JS Callbacks",
        "JS Asynchronous",
        "JS Promises",
        "JS Async/Await"
      ]
    },
    {
      title: "JS HTML DOM",
      items: [
        "JS HTML DOM",
        "JS DOM Methods",
        "JS DOM Document",
        "JS DOM Elements",
        "JS DOM HTML",
        "JS DOM Forms",
        "JS DOM CSS",
        "JS DOM Animations",
        "JS DOM Events",
        "JS DOM Event Listener",
        "JS DOM Navigation",
        "JS DOM Nodes",
        "JS DOM Collections",
        "JS DOM Node Lists"
      ]
    },
    {
      title: "JS Browser BOM",
      items: [
        "JS Window",
        "JS Screen",
        "JS Location",
        "JS History",
        "JS Navigator",
        "JS Popup Alert",
        "JS Timing",
        "JS Cookies"
      ]
    },
    {
      title: "JS Web APIs",
      items: [
        "JS Web API Intro",
        "JS Web Forms API",
        "JS Web History API",
        "JS Web Storage API",
        "JS Web Worker API",
        "JS Web Fetch API",
        "JS Web Geolocation API"
      ]
    },
    {
      title: "JS AJAX",
      items: [
        "JS AJAX Intro",
        "JS AJAX XMLHttp",
        "JS AJAX Request",
        "JS AJAX Response",
        "JS AJAX XML File",
        "JS AJAX PHP",
        "JS AJAX ASP",
        "JS AJAX Database",
        "JS AJAX Applications",
        "JS AJAX Examples"
      ]
    },
    {
      title: "JS JSON",
      items: [
        "JS JSON Intro",
        "JS JSON Syntax",
        "JS JSON vs XML",
        "JS JSON Data Types",
        "JS JSON Parse",
        "JS JSON Stringify",
        "JS JSON Objects",
        "JS JSON Arrays",
        "JS JSON Server",
        "JS JSON PHP",
        "JS JSON HTML",
        "JS JSON JSONP"
      ]
    },
    {
      title: "JS vs jQuery",
      items: [
        "JS vs jQuery",
        "jQuery Selectors",
        "jQuery HTML",
        "jQuery CSS",
        "jQuery DOM"
      ]
    }
  ];

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeExample1 = `<!DOCTYPE html>
<html>
<body>

<h2>My First JavaScript</h2>

<button type="button"
onclick="document.getElementById('demo').innerHTML = Date()">
Click me to display Date and Time.</button>

<p id="demo"></p>

</body>
</html>`;

  const codeExample2 = `document.getElementById("demo").innerHTML = "Hello JavaScript";`;

  const codeExample3 = `document.getElementById("demo").style.fontSize = "35px";`;

  const codeExample4 = `document.getElementById("demo").style.display = "none";`;

  return (
    <div className=" ">
     {/* <div className="mb-28 f
     "> <Navbar/></div> */}

    
      
      <div className="mt-12 flex relative">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`fixed left-0 top-1 h-[calc(100vh-4rem)] w-72 bg-[#E7E9EB] border-r border-gray-300 overflow-y-auto transform transition-transform duration-300 z-40  ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:sticky  lg:h-[calc(100vh-4rem)]`}>
          <div className="p-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold flex items-center text-gray-800">
                <Code className="w-5 h-5 mr-2 text-[#04AA6D]" />
                JavaScript Tutorial
              </h2>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-1 text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {sidebarSections.map((section, index) => (
              <div key={index} className="mb-6">
                <h3 className="text-xs font-bold text-gray-800 mb-2 px-3 py-2 bg-gray-200 rounded">
                  {section.title}
                </h3>
                <ul className="space-y-1">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <button
                        onClick={() => {
                          setActiveSection(item);
                          setSidebarOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded text-sm transition-all ${
                          activeSection === item 
                            ? 'bg-[#04AA6D] text-white font-medium' 
                            : 'text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* Mobile Sidebar Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed bottom-6 right-6 lg:hidden z-50 p-3 bg-[#04AA6D] text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Main Content */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)] ">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-4 h-4" />
              <span>JavaScript</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Previous/Next Navigation */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                JS HOME
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                JS Where To
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* Main Content */}
            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">JavaScript Introduction</h1>
              
              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> This page contains some examples. The examples will be better explained in later chapters.
                </p>
              </div>

              {/* Why Study JavaScript */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-[#04AA6D] mr-3 rounded"></span>
                  Why Study JavaScript?
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  JavaScript is one of the <strong className="text-gray-900">3 languages all web developers must learn</strong>:
                </p>
                <div className="grid md:grid-cols-3 gap-4 my-6">
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-orange-500">
                    <div className="text-3xl mb-2">1️⃣</div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">HTML</h3>
                    <p className="text-sm text-gray-700 m-0">
                      to define the content of web pages
                    </p>
                  </div>
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-blue-500">
                    <div className="text-3xl mb-2">2️⃣</div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">CSS</h3>
                    <p className="text-sm text-gray-700 m-0">
                      to specify the layout of web pages
                    </p>
                  </div>
                  <div className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-yellow-500">
                    <div className="text-3xl mb-2">3️⃣</div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">JavaScript</h3>
                    <p className="text-sm text-gray-700 m-0">
                      to program the behavior of web pages
                    </p>
                  </div>
                </div>
              </section>

              {/* What is JavaScript Section */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-[#04AA6D] mr-3 rounded"></span>
                  What is JavaScript?
                </h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    JavaScript is the <strong className="text-gray-900">world's most popular programming language</strong>.
                  </p>
                  <p>
                    JavaScript is the <strong className="text-gray-900">programming language of the Web</strong>.
                  </p>
                  <p>
                    JavaScript is <strong className="text-gray-900">easy to learn</strong>.
                  </p>
                  <p>
                    This tutorial will teach you JavaScript from basic to advanced.
                  </p>
                </div>
              </section>

              {/* Try it Yourself Example */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-[#04AA6D] mr-3 rounded"></span>
                  JavaScript Can Change HTML Content
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  One of many JavaScript HTML methods is <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">getElementById()</code>.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The example below "finds" an HTML element (with id="demo"), and changes the element content (innerHTML) to "Hello JavaScript":
                </p>
                
                {/* Code Example */}
                <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
                  <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-900">Example</span>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyCode(codeExample2)}
                      className="h-8 text-gray-700 hover:text-gray-900"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <div className="bg-white p-6 border-l-4 border-green-500">
                    <pre className="text-sm overflow-x-auto">
                      <code className="text-gray-900">
                        <span className="text-blue-600">document</span>.<span className="text-red-600">getElementById</span>(<span className="text-green-700">"demo"</span>).<span className="text-purple-600">innerHTML</span> = <span className="text-green-700">"Hello JavaScript"</span>;
                      </code>
                    </pre>
                  </div>
                  <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
                    <Button size="sm" className="w-full sm:w-auto font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                      <Play className="w-4 h-4 mr-2" />
                      Try it Yourself »
                    </Button>
                  </div>
                </div>

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-6">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> JavaScript accepts both double and single quotes:
                  </p>
                </div>
              </section>

              {/* JavaScript Can Change HTML Attribute Values */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-[#04AA6D] mr-3 rounded"></span>
                  JavaScript Can Change HTML Attribute Values
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  In this example JavaScript changes the value of the <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">src</code> (source) attribute of an <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">&lt;img&gt;</code> tag:
                </p>
                
                <div className="my-6 bg-[#E7E9EB] p-6 rounded-lg">
                  <div className="flex items-center justify-center mb-4">
                    <div className="text-6xl">💡</div>
                  </div>
                  <p className="text-center text-sm text-gray-700 m-0">
                    The Light Bulb example demonstrates how JavaScript can change HTML attributes
                  </p>
                </div>
              </section>

              {/* JavaScript Can Change HTML Styles */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-[#04AA6D] mr-3 rounded"></span>
                  JavaScript Can Change HTML Styles (CSS)
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Changing the style of an HTML element, is a variant of changing an HTML attribute:
                </p>
                
                <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
                  <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-900">Example</span>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyCode(codeExample3)}
                      className="h-8 text-gray-700 hover:text-gray-900"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <div className="bg-white p-6 border-l-4 border-green-500">
                    <pre className="text-sm overflow-x-auto">
                      <code className="text-gray-900">
                        <span className="text-blue-600">document</span>.<span className="text-red-600">getElementById</span>(<span className="text-green-700">"demo"</span>).<span className="text-purple-600">style</span>.<span className="text-purple-600">fontSize</span> = <span className="text-green-700">"35px"</span>;
                      </code>
                    </pre>
                  </div>
                  <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
                    <Button size="sm" className="w-full sm:w-auto font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                      <Play className="w-4 h-4 mr-2" />
                      Try it Yourself »
                    </Button>
                  </div>
                </div>
              </section>

              {/* JavaScript Can Hide HTML Elements */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-[#04AA6D] mr-3 rounded"></span>
                  JavaScript Can Hide HTML Elements
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Hiding HTML elements can be done by changing the <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">display</code> style:
                </p>
                
                <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
                  <div className="bg-[#E7E9EB] px-4 py-3 border-b border-gray-300">
                    <span className="text-sm font-bold text-gray-900">Example</span>
                  </div>
                  <div className="bg-white p-6 border-l-4 border-green-500">
                    <pre className="text-sm overflow-x-auto">
                      <code className="text-gray-900">
                        <span className="text-blue-600">document</span>.<span className="text-red-600">getElementById</span>(<span className="text-green-700">"demo"</span>).<span className="text-purple-600">style</span>.<span className="text-purple-600">display</span> = <span className="text-green-700">"none"</span>;
                      </code>
                    </pre>
                  </div>
                  <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
                    <Button size="sm" className="w-full sm:w-auto font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                      <Play className="w-4 h-4 mr-2" />
                      Try it Yourself »
                    </Button>
                  </div>
                </div>
              </section>

              {/* JavaScript Can Show HTML Elements */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-[#04AA6D] mr-3 rounded"></span>
                  JavaScript Can Show HTML Elements
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Showing hidden HTML elements can also be done by changing the <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">display</code> style:
                </p>
                
                <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
                  <div className="bg-[#E7E9EB] px-4 py-3 border-b border-gray-300">
                    <span className="text-sm font-bold text-gray-900">Example</span>
                  </div>
                  <div className="bg-white p-6 border-l-4 border-green-500">
                    <pre className="text-sm overflow-x-auto">
                      <code className="text-gray-900">
                        <span className="text-blue-600">document</span>.<span className="text-red-600">getElementById</span>(<span className="text-green-700">"demo"</span>).<span className="text-purple-600">style</span>.<span className="text-purple-600">display</span> = <span className="text-green-700">"block"</span>;
                      </code>
                    </pre>
                  </div>
                  <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
                    <Button size="sm" className="w-full sm:w-auto font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                      <Play className="w-4 h-4 mr-2" />
                      Try it Yourself »
                    </Button>
                  </div>
                </div>
              </section>

              {/* Did You Know */}
              <section className="mb-8">
                <div className="bg-[#d9eee1] border border-[#04AA6D] rounded-lg p-6">
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 text-[#04AA6D] mr-2" />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none">
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2">✓</span>
                      <span>JavaScript and Java are completely different languages, both in concept and design.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2">✓</span>
                      <span>JavaScript was invented by Brendan Eich in 1995, and became an ECMA standard in 1997.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2">✓</span>
                      <span>ECMA-262 is the official name of the standard. ECMAScript is the official name of the language.</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Bottom Navigation */}
              <div className="flex justify-between items-center  pt-6 border-t border-gray-300">
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  JS HOME
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  JS Where To
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* Test Yourself Section */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                      <Play className="w-6 h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">Test Yourself With Exercises</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Practice what you've learned with interactive exercises
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                    Start Exercise
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                      <Book className="w-6 h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">JavaScript Reference</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Get certified by completing a course and gain credentials
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                    View Reference
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </article>
          </div>
        </main>
      </div>

      {/* <Footer /> */}

      <style jsx>{`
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
        code {
          font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
        }
        pre {
          margin: 0;
        }
      `}</style>
    </div>
  );
};

export default JavaScriptIntroPage;