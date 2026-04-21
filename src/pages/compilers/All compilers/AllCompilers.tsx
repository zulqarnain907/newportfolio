import { useState, useRef, useEffect } from "react";
import { Play, Trash2, Copy, Check, Terminal, ChevronDown, Loader2, Sun, Moon, ArrowDown } from "lucide-react";
import Editor from "@monaco-editor/react";
import type { OnMount } from "@monaco-editor/react";
import type * as monacoType from "monaco-editor";
import { useLocation } from "react-router-dom";
import LeetCodePanel from "../../LearnCode/Programming/LeetcodePanel";
import ProblemDetail from "../../../components/ProblemDetail";
import type { LeetCodeProblem } from "./leetcode/leetcodeProblems";


// ─── Types ────────────────────────────────────────────────────────────────────

type Language = {
  id: number;
  name: string;
  value: string;
  monacoLang: string;
  template: string;
  color: string;
  group: string;
  isWebPreview?: boolean;
};

type ExecutionStatus = "idle" | "running" | "success" | "error";

interface Judge0Result {
  stdout?: string;
  stderr?: string;
  status?: { id: number; description: string };
  time?: string;
  memory?: number;
}

type Theme = "dark" | "light";

// ─── Language Config ──────────────────────────────────────────────────────────

const languages: Language[] = [
  // ── Web ───────────────────────────────────────────────────────────────────
  {
    id: 63,
    name: "JavaScript",
    value: "javascript",
    monacoLang: "javascript",
    color: "#f7df1e",
    group: "Web",
    template: `// JavaScript - Hello World
function greet(name) {
  return \`Hello, \${name}!\`;
}
console.log(greet("World"));
`,
  },
  {
    id: 63,
    name: "React JS",
    value: "react",
    monacoLang: "javascript",
    color: "#61dafb",
    group: "Web",
    isWebPreview: true,
    template: `// React Component Example
function App() {
  const [count, setCount] = React.useState(0);
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' , bg:'white' }}>
      <h1>React Counter</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));
`,
  },
  {
    id: 63,
    name: "HTML + CSS + JS",
    value: "html",
    monacoLang: "html",
    color: "#e34f26",
    group: "Web",
    isWebPreview: true,
    template: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Interactive Demo</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      margin: 0;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .card {
      background: white;
      border-radius: 20px;
      padding: 2rem;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
      text-align: center;
      max-width: 400px;
    }
    h1 {
      color: #333;
      margin-bottom: 1rem;
    }
    button {
      background: #667eea;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 10px;
      font-size: 16px;
      cursor: pointer;
      transition: transform 0.2s;
    }
    button:hover {
      transform: scale(1.05);
    }
    .counter {
      font-size: 2rem;
      margin: 1rem 0;
      color: #667eea;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Welcome to Interactive Demo</h1>
    <div class="counter" id="counter">0</div>
    <button onclick="increment()">Click Me!</button>
  </div>
  
  <script>
    let count = 0;
    function increment() {
      count++;
      document.getElementById('counter').textContent = count;
      console.log(\`Count: \${count}\`);
    }
  </script>
</body>
</html>
`,
  },
  {
    id: 60,
    name: "TypeScript",
    value: "typescript",
    monacoLang: "typescript",
    color: "#3178c6",
    group: "Web",
    template: `// TypeScript - Hello World
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}
console.log(greet("World"));
`,
  },
  // ── Systems ───────────────────────────────────────────────────────────────
  {
    id: 50,
    name: "C",
    value: "c",
    monacoLang: "c",
    color: "#a8b9cc",
    group: "Systems",
    template: `// C - Hello World
#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}
`,
  },
  {
    id: 54,
    name: "C++",
    value: "cpp",
    monacoLang: "cpp",
    color: "#00599c",
    group: "Systems",
    template: `// C++ - Hello World
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}
`,
  },
  {
    id: 73,
    name: "Rust",
    value: "rust",
    monacoLang: "rust",
    color: "#ce422b",
    group: "Systems",
    template: `// Rust - Hello World
fn main() {
    println!("Hello, World!");
}
`,
  },
  {
    id: 60,
    name: "Go (Golang)",
    value: "go",
    monacoLang: "go",
    color: "#00acd7",
    group: "Systems",
    template: `// Go - Hello World
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}
`,
  },
  // ── JVM ──────────────────────────────────────────────────────────────────
  {
    id: 62,
    name: "Java",
    value: "java",
    monacoLang: "java",
    color: "#ed8b00",
    group: "JVM",
    template: `// Java - Hello World
class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
`,
  },
  {
    id: 78,
    name: "Kotlin",
    value: "kotlin",
    monacoLang: "kotlin",
    color: "#7f52ff",
    group: "JVM",
    template: `// Kotlin - Hello World
fun main() {
    println("Hello, World!")
}
`,
  },
  // ── Scripting ─────────────────────────────────────────────────────────────
  {
    id: 71,
    name: "Python",
    value: "python",
    monacoLang: "python",
    color: "#3776ab",
    group: "Scripting",
    template: `# Python - Hello World
def greet(name: str) -> str:
    return f"Hello, {name}!"

print(greet("World"))
`,
  },
  {
    id: 51,
    name: "C#",
    value: "csharp",
    monacoLang: "csharp",
    color: "#9b4993",
    group: "Scripting",
    template: `// C# - Hello World
using System;

class Program {
    static void Main(string[] args) {
        Console.WriteLine("Hello, World!");
    }
}
`,
  },
];

// ─── Group languages for dropdown ────────────────────────────────────────────

const languageGroups = languages.reduce<Record<string, Language[]>>((acc, lang) => {
  if (!acc[lang.group]) acc[lang.group] = [];
  acc[lang.group].push(lang);
  return acc;
}, {});

const JUDGE0_BASE = "https://ce.judge0.com";

// ─── Main Component ───────────────────────────────────────────────────────────

const CompilerPage = () => {
const [selectedProblem, setSelectedProblem] = useState<LeetCodeProblem | null>(null);
  const [showLeetCode, setShowLeetCode] = useState(false);
  const location = useLocation()
const { code: initialCode, language: initialLanguage, problem: problemFromState } =
  (location.state as { code?: string; language?: string; problem?: LeetCodeProblem }) || {};

useEffect(() => {
  if (problemFromState) {
    setSelectedProblem(problemFromState);
  }
}, [location.state]);
  const initialLangObj = languages.find(lang => lang.name === initialLanguage);
  const [selectedLang, setSelectedLang] = useState<Language>(initialLangObj || languages[0]);
  const [code, setCode] = useState<string>(initialCode || languages[0].template);
  const [input, setInput] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [execStatus, setExecStatus] = useState<ExecutionStatus>("idle");
  const [execTime, setExecTime] = useState<string | null>(null);
  const [execMemory, setExecMemory] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [webPreview, setWebPreview] = useState<string>("");
  const [showPreview, setShowPreview] = useState<boolean>(false);

  const selectedLangRef = useRef<Language>(languages[0]);

  useEffect(() => {
   selectedLangRef.current = selectedLang;
  }, [selectedLang]);
  

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("#lang-dropdown")) setLangDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Execute web preview for HTML/CSS/JS and React
  const executeWebPreview = (codeToExecute: string, lang: Language) => {
    if (lang.value === "html") {
      // For HTML/CSS/JS - create an iframe with the code
      setWebPreview(codeToExecute);
      setShowPreview(true);
      setOutput("✅ Web preview generated. Check the preview panel!");
      setExecStatus("success");
    } else if (lang.value === "react") {
      // For React - create a full HTML document with React and Babel
      const reactHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>React Preview</title>
          <script src="https://unpkg.com/react@18.2.0/umd/react.development.js"></script>
          <script src="https://unpkg.com/react-dom@18.2.0/umd/react-dom.development.js"></script>
          <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
          <style>
            body { margin: 0; padding: 20px; background: ${theme === "dark" ? "#1a1a1a" : "#f0f0f0"}; }
            #root { width: 100%; height: 100%; }
          </style>
        </head>
        <body>
          <div id="root"></div>
          <script type="text/babel">
            const { useState, useEffect } = React;
            
            ${codeToExecute}
          </script>
        </body>
        </html>
      `;
      setWebPreview(reactHTML);
      setShowPreview(true);
      setOutput("✅ React preview generated. Check the preview panel!");
      setExecStatus("success");
    }
  };

  // ─── Monaco Mount ──────────────────────────────────────────────────────────
  const handleEditorMount: OnMount = (editor, monacoInstance) => {
    monacoInstance.languages.registerInlineCompletionsProvider(
      { pattern: "**" },
      {
        provideInlineCompletions: (
          _model: monacoType.editor.ITextModel,
          position: monacoType.Position
        ) => {
          const model = editor.getModel();
          if (!model) return { items: [] };

          const lastLine = model.getLineContent(position.lineNumber).trimStart();

          if (!lastLine || lastLine.startsWith("//") || lastLine.startsWith("#")) {
            return { items: [] };
          }

          const snippets = getSnippets(selectedLangRef.current.value, lastLine);

          return {
            items: snippets.map((text) => ({
              insertText: text,
              range: {
                startLineNumber: position.lineNumber,
                startColumn: position.column,
                endLineNumber: position.lineNumber,
                endColumn: position.column,
              },
            })),
          };
        },
        freeInlineCompletions: () => {},
      }
    );

    editor.updateOptions({
      inlineSuggest: { enabled: true },
      suggest: { preview: true },
    });
  };

  // ─── Language Change ───────────────────────────────────────────────────────
  const handleLanguageChange = (lang: Language) => {
    setSelectedLang(lang);
    setCode(lang.template);
    setOutput("");
    setExecStatus("idle");
    setExecTime(null);
    setExecMemory(null);
    setShowPreview(false);
    setWebPreview("");
    setLangDropdownOpen(false);
  };

  // ─── Run Code ──────────────────────────────────────────────────────────────
  const handleRun = async () => {
    // Handle web preview languages
    if (selectedLang.isWebPreview) {
      executeWebPreview(code, selectedLang);
      return;
    }

    setExecStatus("running");
    setOutput("");
    setExecTime(null);
    setExecMemory(null);
    setShowPreview(false);

    try {
      const submitRes = await fetch(
        `${JUDGE0_BASE}/submissions?base64_encoded=false&wait=false`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source_code: code,
            language_id: selectedLang.id,
            stdin: input,
          }),
        }
      );

      if (!submitRes.ok) throw new Error(`Submission failed: ${submitRes.status}`);

      const { token } = (await submitRes.json()) as { token: string };
      if (!token) throw new Error("No token received from Judge0");

      let result: Judge0Result | null = null;

      for (let i = 0; i < 15; i++) {
        await new Promise((r) => setTimeout(r, 1000));
        const res = await fetch(
          `${JUDGE0_BASE}/submissions/${token}?base64_encoded=false&fields=stdout,stderr,status,time,memory`
        );
        if (!res.ok) continue;
        result = (await res.json()) as Judge0Result;
        if ((result.status?.id ?? 0) >= 3) break;
      }

      if (!result) {
        setOutput("Timeout: Could not get a result from Judge0.");
        setExecStatus("error");
        return;
      }

      const out =
        result.stdout || result.stderr || result.status?.description || "No output";

      setOutput(out);
      setExecTime(result.time ? `${result.time}s` : null);
      setExecMemory(result.memory ? `${(result.memory / 1024).toFixed(1)} KB` : null);
      setExecStatus(result.stderr ? "error" : "success");
    } catch (err) {
      setOutput(`Error: ${err instanceof Error ? err.message : String(err)}`);
      setExecStatus("error");
    }
  };

  // ─── Clear / Copy ─────────────────────────────────────────────────────────
  const handleClear = () => {
    setCode(selectedLang.template);
    setInput("");
    setOutput("");
    setExecStatus("idle");
    setExecTime(null);
    setExecMemory(null);
    setShowPreview(false);
    setWebPreview("");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* fail silently */ }
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const outputColor =
    execStatus === "error"
      ? "text-red-400"
      : execStatus === "success"
      ? "text-emerald-400"
      : theme === "dark"
      ? "text-gray-400"
      : "text-gray-600";

  const bgColor = theme === "dark" ? "bg-[#0a0e1a]" : "bg-gray-50";
  const cardBg = theme === "dark" ? "bg-[#0d1117]" : "bg-white";
  const borderColor = theme === "dark" ? "border-[#1e2a45]" : "border-gray-200";
  const headerBg = theme === "dark" ? "bg-[#0f1623]" : "bg-gray-100";
  const textColor = theme === "dark" ? "text-white" : "text-gray-900";
  const textSecondary = theme === "dark" ? "text-gray-400" : "text-gray-600";
  const buttonBg = theme === "dark" ? "bg-[#151c2e]" : "bg-gray-200";

  // Available languages list for footer
  const availableLanguages = languages.map(lang => lang.name).join(" · ");

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} transition-colors duration-300 pt-20 p-4 md:p-6 font-mono`}>
      {/* Header */}
     <div className="max-w-7xl mx-auto mb-5">
  {/* Row 1: Icon + Title + Theme toggle */}
  <div className="flex items-center justify-between gap-2 mb-1">
    <div className="flex items-center gap-2">
      <Terminal size={20} className="text-indigo-400 flex-shrink-0" />
      <h1 className="text-lg sm:text-xl font-bold tracking-tight">Online Compiler</h1>
    </div>
    <button
      onClick={toggleTheme}
      className={`p-2 rounded-lg ${buttonBg} border ${borderColor} hover:border-indigo-500 transition-colors flex-shrink-0`}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  </div>

  {/* Row 2: Subtitle + LeetCode button */}
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mt-1">
    <p className={`${textSecondary} text-xs`}>
      Write &amp; execute code — powered by Judge0 + Live Preview
    </p>
    <button
      onClick={() => {
        setShowLeetCode(!showLeetCode);
        setTimeout(() => {
          document.getElementById("leetcode-section")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100);
      }}
      className="flex items-center justify-center gap-2 px-4 py-2 
        bg-black text-red-500 border border-red-600 rounded-lg
        hover:bg-red-600 hover:text-white text-xs sm:text-sm
        transition-all duration-300 shadow-md hover:shadow-red-500/50
        w-full sm:w-auto"
    >
      LeetCode Questions
      <ArrowDown className="w-4 h-4 transition-transform duration-300 flex-shrink-0" />
    </button>
  </div>
</div>
   {/* Toolbar */}   
      <div className="max-w-7xl mx-auto flex flex-wrap gap-3 items-center mb-4">
        {/* Language Dropdown — grouped */}
        <div className="relative" id="lang-dropdown">
          <button
            onClick={() => setLangDropdownOpen((v) => !v)}
            className={`flex items-center gap-2 ${buttonBg} border ${borderColor} hover:border-indigo-500 px-3 py-2 rounded-lg text-sm transition-colors min-w-[160px]`}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: selectedLang.color }}
            />
            {selectedLang.name}
            <ChevronDown size={14} className="ml-auto text-gray-400" />
          </button>

          {langDropdownOpen && (
            <div className={`absolute top-full mt-1 left-0 ${cardBg} border ${borderColor} rounded-lg overflow-hidden z-50 min-w-[200px] shadow-xl max-h-80 overflow-y-auto`}>
              {Object.entries(languageGroups).map(([group, langs]) => (
                <div key={group}>
                  <div className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gray-500 ${headerBg} border-b ${borderColor}`}>
                    {group}
                  </div>
                  {langs.map((lang) => (
                    <button
                      key={lang.value}
                      onClick={() => handleLanguageChange(lang)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-indigo-500/10 transition-colors ${
                        selectedLang.value === lang.value
                          ? "text-indigo-400"
                          : textColor
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: lang.color }}
                      />
                      {lang.name}
                      {lang.isWebPreview && (
                        <span className="ml-auto text-[9px] px-1 py-0.5 rounded bg-indigo-500/20 text-indigo-400">
                          preview
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Run */}
        <button
          onClick={handleRun}
          disabled={execStatus === "running"}
          className="text-white flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          {execStatus === "running" ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Play size={15} fill="currentColor" />
          )}
          {execStatus === "running" ? "Running…" : "Run Code"}
        </button>

        {/* Copy */}
        <button
          onClick={handleCopy}
          className={`flex items-center gap-2 ${buttonBg} border ${borderColor} hover:border-gray-500 px-3 py-2 rounded-lg text-sm transition-colors`}
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>

        {/* Reset */}
        <button
          onClick={handleClear}
          className={`flex items-center gap-2 ${buttonBg} border ${borderColor} hover:border-red-500 hover:text-red-400 px-3 py-2 rounded-lg text-sm transition-colors ml-auto`}
        >
          <Trash2 size={14} />
          Reset
        </button>
      </div>

      {/* Editor + stdin */}
      <div className="max-w-full  grid lg:grid-cols-3 gap-4">
        {/* Monaco Editor */}
        <div className={`lg:col-span-2 ${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
          <div className={`flex items-center justify-between px-4 py-2 border-b ${borderColor} ${headerBg}`}>
            <span className={`text-xs ${textSecondary} flex items-center gap-2`}>
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: selectedLang.color }}
              />
              {selectedLang.name}
            </span>
            <span className="text-[10px] text-gray-600">Tab to accept suggestions</span>
          </div>
          <Editor
            height="420px"
            language={selectedLang.monacoLang}
            value={code}
            theme={theme === "dark" ? "vs-dark" : "light"}
            onChange={(val) => setCode(val ?? "")}
            onMount={handleEditorMount}
            options={{
              fontSize: 14,
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              fontLigatures: true,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              lineNumbers: "on",
              renderLineHighlight: "line",
              cursorBlinking: "smooth",
              smoothScrolling: true,
              tabSize: 2,
              wordWrap: "on",
              inlineSuggest: { enabled: true },
              quickSuggestions: { other: true, comments: false, strings: true },
              padding: { top: 12, bottom: 12 },
            }}
          />
        </div>

        {/* output */}
       
         <div className={`w-full mt-4 ${cardBg} border ${borderColor} rounded-xl overflow-hidde`}>
        <div className={`flex items-center justify-between px-4 py-2 border-b ${borderColor} ${headerBg}`}>
          <div className={`flex items-center gap-2 text-xs ${textSecondary}`}>
            <Terminal size={12} />
            {selectedProblem ?"Write and run code to see result to scroll down abit":"Output"}
            {execStatus === "success" && (
              <span className="px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-400 text-[10px]">
                Success
              </span>
            )}
            {execStatus === "error" && (
              <span className="px-2 py-0.5 rounded bg-red-900/40 text-red-400 text-[10px]">
                Error
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-[10px] text-gray-600">
            {execTime && <span>⏱ {execTime}</span>}
            {execMemory && <span>💾 {execMemory}</span>}
          </div>
        </div>
        {/* {localProblem ? <div>
<ProblemDetail 
problem={localProblem}
onClose={()=>localStorage.removeItem("selectedProblem")}
/>
        </div>: */}
       {selectedProblem && showLeetCode ? (
  <div className="h-[500px] overflow-hidden border-t border-gray-200 dark:border-neutral-800">
    <ProblemDetail
      problem={selectedProblem}
      onClose={() => setSelectedProblem(null)}
      theme={theme}
    />
  </div>
) : (
  <div>
    <pre className={`p-4 text-sm font-mono min-h-[120px] whitespace-pre-wrap ${outputColor}`}>
      {execStatus === "running"
        ? "⏳  Executing..."
        : output || "// Run your code to see output here"}
    </pre>
  </div>
)}
      
      </div>
      </div>

      {/* inputt */}
      {showLeetCode &&<div>
        <pre className={`p-4 text-sm font-mono min-h-[120px] whitespace-pre-wrap ${outputColor}`}>
          {execStatus === "running"
            ? "⏳  Executing..."
            : output || "// Run your code to see output here"}
        </pre>
      </div>}
      {showLeetCode ? <div id="leetcode-section">
{showLeetCode && (
  <LeetCodePanel
    theme={theme}
    onSolveInCompiler={(code) => {
      setCode(code);
    }}
    onProblemSelect={(problem) => setSelectedProblem(problem)}
  />
)}
      </div>:<div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden flex flex-col`}>
          <div className={`px-4 py-2 border-b ${borderColor} ${headerBg} text-xs ${textSecondary}`}>
            Standard Input (stdin)
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Provide input for your program..."
            className={`flex-1 bg-transparent p-4 text-sm font-mono outline-none resize-none ${textColor} placeholder-gray-700 min-h-[180px]`}
          />
        </div>}
{/* {selectedProblem && (
  <div className="p-3 border-t border-gray-200 bg-gray-50 dark:border-neutral-800 dark:bg-neutral-900">
    <ProblemDetail 
      problem={selectedProblem} 
      onClose={() => setSelectedProblem(null)}
      theme={theme}
    />
  </div>
)} */}
      {/* Web Preview for HTML/CSS/JS and React */}
      {showPreview && webPreview && (
        <div className={`max-w-7xl mx-auto mt-4 ${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
          <div className={`flex items-center justify-between px-4 py-2 border-b ${borderColor} ${headerBg}`}>
            <div className={`flex items-center gap-2 text-xs ${textSecondary}`}>
              <Terminal size={12} />
              Live Preview
            </div>
            <button
              onClick={() => setShowPreview(false)}
              className="text-xs text-gray-500 hover:text-red-400"
            >
              Close
            </button>
          </div>
          <iframe
            srcDoc={webPreview}
            title="web-preview"
            className="w-full h-[500px] border-0"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
          />
        </div>
      )}

      {/* Available Languages */}
      <div className={`max-w-7xl mx-auto mt-6 p-4 ${cardBg} border ${borderColor} rounded-xl`}>
        <h3 className={`text-xs font-semibold mb-2 ${textSecondary} uppercase tracking-wider`}>
          Available Languages for Compilation
        </h3>
        <p className={`text-xs ${textColor} leading-relaxed`}>
          {availableLanguages}
        </p>
        <p className={`text-xs mt-2 ${textSecondary}`}>
          ⚡ Languages with "preview" badge (React, HTML/CSS/JS) run directly in your browser
        </p>
      </div>
    </div>
  );
};

// ─── Inline Snippet Suggestions ───────────────────────────────────────────────

function getSnippets(lang: string, line: string): string[] {
  const suggestions: Record<string, Array<[string, string]>> = {
    javascript: [
      ["const ", "= () => {\n  \n}"],
      ["function ", "name() {\n  \n}"],
      ["console.log(", ")"],
      ["if (", ") {\n  \n}"],
      ["for (let i = 0", "; i < arr.length; i++) {\n  \n}"],
      ["arr.map(", "(item) => item)"],
      ["arr.filter(", "(item) => item)"],
      ["async ", "function fetchData() {\n  const res = await fetch('');\n  return res.json();\n}"],
      ["React.useState(", ")"],
      ["React.useEffect(", "() => {\n  \n}, [])"],
    ],
    typescript: [
      ["const ", ": string = ''"],
      ["interface ", "MyInterface {\n  id: number;\n  name: string;\n}"],
      ["type ", "MyType = {\n  id: number;\n}"],
      ["function ", "greet(name: string): string {\n  return `Hello, ${name}`;\n}"],
      ["async ", "function fetchData(): Promise<void> {\n  const res = await fetch('');\n}"],
      ["console.log(", ")"],
    ],
    html: [
      ["<div", ' class="">\n  \n</div>'],
      ["<p", ">Text</p>"],
      ["<button", ' onclick="">\n  Click me\n</button>'],
      ["<input", ' type="text" placeholder="" />'],
      ["<script", ">\n  console.log('Hello!');\n</script>"],
      ["<style", ">\n  body { margin: 0; }\n</style>"],
    ],
    python: [
      ["def ", "function_name(args):\n    pass"],
      ["for ", "i in range(10):\n    print(i)"],
      ["if ", "condition:\n    pass"],
      ["class ", "MyClass:\n    def __init__(self):\n        pass"],
      ["import ", "os"],
      ["print(", ")"],
    ],
    c: [
      ["int ", "main() {\n    return 0;\n}"],
      ["printf(", '"Hello\\n");'],
      ["#include <", "stdio.h>"],
      ["for (int i = 0", "; i < n; i++) {\n    \n}"],
    ],
    cpp: [
      ["int ", "main() {\n    return 0;\n}"],
      ["cout << ", '"Hello" << endl;'],
      ["for (int i = 0", "; i < n; i++) {\n    \n}"],
      ["#include <", "iostream>"],
      ["vector<int> ", "v;"],
    ],
    rust: [
      ["fn ", "main() {\n    println!(\"Hello!\");\n}"],
      ["println!(", ");"],
      ["let ", "x = 0;"],
      ["let mut ", "x = 0;"],
      ["struct ", "MyStruct {\n    field: i32,\n}"],
      ["impl ", "MyStruct {\n    fn new() -> Self {\n        Self { field: 0 }\n    }\n}"],
      ["match ", "value {\n    _ => {}\n}"],
    ],
    go: [
      ["func ", "main() {\n    fmt.Println(\"Hello!\")\n}"],
      ["fmt.Println(", ")"],
      ["for i := 0", "; i < n; i++ {\n    \n}"],
      ["if ", "err != nil {\n    log.Fatal(err)\n}"],
      ["type ", "MyStruct struct {\n    Name string\n}"],
      ["import ", '"fmt"'],
    ],
    java: [
      ["public static void ", "main(String[] args) {\n    \n}"],
      ["System.out.println(", ");"],
      ["for (int i = 0", "; i < n; i++) {\n    \n}"],
      ["public class ", "MyClass {\n    \n}"],
    ],
    kotlin: [
      ["fun ", "main() {\n    println(\"Hello!\")\n}"],
      ["println(", ")"],
      ["val ", "name = \"\""],
      ["var ", "count = 0"],
      ["for (i in ", "0..10) {\n    println(i)\n}"],
      ["data class ", "User(val name: String, val age: Int)"],
      ["fun ", "greet(name: String): String {\n    return \"Hello, $name!\"\n}"],
    ],
    csharp: [
      ["Console.WriteLine(", ");"],
      ["static void ", "Main(string[] args) {\n    \n}"],
      ["for (int i = 0", "; i < n; i++) {\n    \n}"],
      ["class ", "MyClass {\n    \n}"],
      ["public ", "string Name { get; set; }"],
      ["var ", "list = new List<string>();"],
    ],
  };

  const langSnippets = suggestions[lang] ?? [];

  for (const [trigger, completion] of langSnippets) {
    if (line.endsWith(trigger.trim())) {
      return [completion];
    }
  }

  return [];
}

export default CompilerPage;