import { useState, useRef, useEffect } from "react";
import { Play, Trash2, Copy, Check, Terminal, ChevronDown, Loader2 } from "lucide-react";
import Editor from "@monaco-editor/react";
import type { OnMount } from "@monaco-editor/react";
import type * as monacoType from "monaco-editor";
import { Footer } from "../../../components/layout/Footer";

// ─── Types ────────────────────────────────────────────────────────────────────

type Language = {
  id: number;
  name: string;
  value: string;
  monacoLang: string;
  template: string;
  color: string;
  group: string;
};

type ExecutionStatus = "idle" | "running" | "success" | "error";

interface Judge0Result {
  stdout?: string;
  stderr?: string;
  status?: { id: number; description: string };
  time?: string;
  memory?: number;
}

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
    // Judge0 id 38 = HTML (rendered as text, no execution — use JS for logic)
    // We use id 63 (JS) as fallback because Judge0 doesn't run HTML directly.
    // The code is shown in Monaco with html syntax highlighting only.
    id: 63,
    name: "HTML + CSS + JS",
    value: "html",
    monacoLang: "html",
    color: "#e34f26",
    group: "Web",
    template: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Hello World</title>
  <style>
    body {
      font-family: sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      background: #0a0e1a;
      color: #fff;
    }
    h1 { color: #6366f1; }
  </style>
</head>
<body>
  <h1>Hello, World!</h1>
  <script>
    console.log("Hello from JavaScript!");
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

// ─── Note: HTML+CSS+JS note ──────────────────────────────────────────────────
// Judge0 does not execute HTML directly. When "HTML + CSS + JS" is selected,
// the <script> block's console.log output will appear in the output panel
// because Judge0 runs it through the JS engine. Visual rendering is not shown.

const JUDGE0_BASE = "https://ce.judge0.com";

// ─── Main Component ───────────────────────────────────────────────────────────

const CompilerPage = () => {
  const [selectedLang, setSelectedLang] = useState<Language>(languages[0]);
  const [code, setCode] = useState<string>(languages[0].template);
  const [input, setInput] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [execStatus, setExecStatus] = useState<ExecutionStatus>("idle");
  const [execTime, setExecTime] = useState<string | null>(null);
  const [execMemory, setExecMemory] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState<boolean>(false);

  // Ref so inline completions provider always reads latest lang without re-registering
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

  // ─── Monaco Mount ──────────────────────────────────────────────────────────
  const handleEditorMount: OnMount = (editor, monacoInstance) => {
    monacoInstance.languages.registerInlineCompletionsProvider(
      { pattern: "**" },
      {
        // ✅ _model typed explicitly to fix "implicitly has any type" error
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
    setLangDropdownOpen(false);
  };

  // ─── Run Code via Judge0 ──────────────────────────────────────────────────
  const handleRun = async () => {
    setExecStatus("running");
    setOutput("");
    setExecTime(null);
    setExecMemory(null);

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
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* fail silently */ }
  };

  const outputColor =
    execStatus === "error"
      ? "text-red-400"
      : execStatus === "success"
      ? "text-emerald-400"
      : "text-gray-400";

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen mt-24 bg-[#0a0e1a]  text-white pt-20 p-4 md:p-6 font-mono">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-5">
        <div className="flex items-center gap-3 mb-1">
          <Terminal size={22} className="text-indigo-400" />
          <h1 className="text-2xl font-bold tracking-tight">Online Compiler</h1>
        </div>
        <p className="text-gray-500 text-xs ml-9">
          Write &amp; execute code — powered by Judge0
        </p>
      </div>

      {/* Toolbar */}
      <div className="max-w-7xl mx-auto flex flex-wrap gap-3 items-center mb-4">

        {/* Language Dropdown — grouped */}
        <div className="relative" id="lang-dropdown">
          <button
            onClick={() => setLangDropdownOpen((v) => !v)}
            className="flex items-center gap-2 bg-[#151c2e] border border-[#2a3555] hover:border-indigo-500 px-3 py-2 rounded-lg text-sm transition-colors min-w-[160px]"
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: selectedLang.color }}
            />
            {selectedLang.name}
            <ChevronDown size={14} className="ml-auto text-gray-400" />
          </button>

          {langDropdownOpen && (
            <div className="absolute top-full mt-1 left-0 bg-[#151c2e] border border-[#2a3555] rounded-lg overflow-hidden z-50 min-w-[200px] shadow-xl max-h-80 overflow-y-auto">
              {Object.entries(languageGroups).map(([group, langs]) => (
                <div key={group}>
                  {/* Group label */}
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gray-500 bg-[#0f1623] border-b border-[#2a3555]">
                    {group}
                  </div>
                  {langs.map((lang) => (
                    <button
                      key={lang.value}
                      onClick={() => handleLanguageChange(lang)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-[#1e2a45] transition-colors ${
                        selectedLang.value === lang.value
                          ? "text-indigo-400"
                          : "text-gray-300"
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: lang.color }}
                      />
                      {lang.name}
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
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2 rounded-lg text-sm font-medium transition-colors"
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
          className="flex items-center gap-2 bg-[#151c2e] border border-[#2a3555] hover:border-gray-500 px-3 py-2 rounded-lg text-sm transition-colors"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>

        {/* Reset */}
        <button
          onClick={handleClear}
          className="flex items-center gap-2 bg-[#151c2e] border border-[#2a3555] hover:border-red-500 hover:text-red-400 px-3 py-2 rounded-lg text-sm transition-colors ml-auto"
        >
          <Trash2 size={14} />
          Reset
        </button>
      </div>

      {/* Editor + stdin */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-4">

        {/* Monaco Editor */}
        <div className="lg:col-span-2 bg-[#0d1117] border border-[#1e2a45] rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 border-b border-[#1e2a45] bg-[#0f1623]">
            <span className="text-xs text-gray-400 flex items-center gap-2">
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
            theme="vs-dark"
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

        {/* stdin — restored */}
        <div className="bg-[#0d1117] border border-[#1e2a45] rounded-xl overflow-hidden flex flex-col">
          <div className="px-4 py-2 border-b border-[#1e2a45] bg-[#0f1623] text-xs text-gray-400">
          your program's output will appear here. If your code requires input
          </div>
              <div className="max-w-7xl mx-auto mt-4 bg-[#0d1117] border border-[#1e2a45] rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-[#1e2a45] bg-[#0f1623]">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Terminal size={12} />
            Output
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
        <pre className={`p-4 text-sm font-mono min-h-[120px] whitespace-pre-wrap ${outputColor}`}>
          {execStatus === "running"
            ? "⏳  Executing..."
            : output || "// Run your code to see output here"}
        </pre>
      </div>
          {/* <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Provide input for your program..."
            className="flex-1 bg-transparent p-4 text-sm font-mono outline-none resize-none text-gray-300 placeholder-gray-700 min-h-[180px]"
          /> */}
        </div>
      </div>

      {/* Output */}
      <div className="max-w-7xl mx-auto mt-4 bg-[#0d1117] border border-[#1e2a45] rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-[#1e2a45] bg-[#0f1623]">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Terminal size={12} />
            Output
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
        <pre className={`p-4 text-sm font-mono min-h-[120px] whitespace-pre-wrap ${outputColor}`}>
          {execStatus === "running"
            ? "⏳  Executing..."
            : output || "// Run your code to see output here"}
        </pre>
      </div>

      {/* Footer */}
      <p className="max-w-7xl mx-auto mt-3 text-[11px] text-gray-700 text-center">
        Powered by{" "}
        <a href="https://judge0.com" target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline">
          Judge0
        </a>{" "}
        · Monaco Editor (VS Code engine)
      </p>
      <Footer/>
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