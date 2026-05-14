// import { useState, useRef, useEffect } from "react";
// import { Play, Trash2, Copy, Check, Terminal, ChevronDown, Loader2, Sun, Moon, ArrowDown } from "lucide-react";
// import Editor from "@monaco-editor/react";
// import type { OnMount } from "@monaco-editor/react";
// import type * as monacoType from "monaco-editor";
// import { useLocation } from "react-router-dom";
// import LeetCodePanel from "../../LearnCode/Programming/LeetcodePanel";
// import ProblemDetail from "../../../components/ProblemDetail";
// import type { LeetCodeProblem } from "./leetcode/leetcodeProblems";


// // ─── Types ────────────────────────────────────────────────────────────────────

// type Language = {
//   id: number;
//   name: string;
//   value: string;
//   monacoLang: string;
//   template: string;
//   color: string;
//   group: string;
//   isWebPreview?: boolean;
// };

// type ExecutionStatus = "idle" | "running" | "success" | "error";

// interface Judge0Result {
//   stdout?: string;
//   stderr?: string;
//   status?: { id: number; description: string };
//   time?: string;
//   memory?: number;
// }

// type Theme = "dark" | "light";

// // ─── Language Config ──────────────────────────────────────────────────────────

// const languages: Language[] = [
//   // ── Web ───────────────────────────────────────────────────────────────────
//   {
//     id: 63,
//     name: "JavaScript",
//     value: "javascript",
//     monacoLang: "javascript",
//     color: "#f7df1e",
//     group: "Web",
//     template: `// JavaScript - Hello World
// function greet(name) {
//   return \`Hello, \${name}!\`;
// }
// console.log(greet("World"));
// `,
//   },
//   {
//     id: 63,
//     name: "React JS",
//     value: "react",
//     monacoLang: "javascript",
//     color: "#61dafb",
//     group: "Web",
//     isWebPreview: true,
//     template: `// React Component Example
// function App() {
//   const [count, setCount] = React.useState(0);
  
//   return (
//     <div style={{ padding: '20px', fontFamily: 'sans-serif' , bg:'white' }}>
//       <h1>React Counter</h1>
//       <p>Count: {count}</p>
//       <button onClick={() => setCount(count + 1)}>
//         Increment
//       </button>
//     </div>
//   );
// }

// // Render the app
// ReactDOM.render(<App />, document.getElementById('root'));
// `,
//   },
//   {
//     id: 63,
//     name: "HTML + CSS + JS",
//     value: "html",
//     monacoLang: "html",
//     color: "#e34f26",
//     group: "Web",
//     isWebPreview: true,
//     template: `<!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8" />
//   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//   <title>Interactive Demo</title>
//   <style>
//     body {
//       font-family: system-ui, -apple-system, sans-serif;
//       background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//       margin: 0;
//       min-height: 100vh;
//       display: flex;
//       justify-content: center;
//       align-items: center;
//     }
//     .card {
//       background: white;
//       border-radius: 20px;
//       padding: 2rem;
//       box-shadow: 0 20px 40px rgba(0,0,0,0.1);
//       text-align: center;
//       max-width: 400px;
//     }
//     h1 {
//       color: #333;
//       margin-bottom: 1rem;
//     }
//     button {
//       background: #667eea;
//       color: white;
//       border: none;
//       padding: 10px 20px;
//       border-radius: 10px;
//       font-size: 16px;
//       cursor: pointer;
//       transition: transform 0.2s;
//     }
//     button:hover {
//       transform: scale(1.05);
//     }
//     .counter {
//       font-size: 2rem;
//       margin: 1rem 0;
//       color: #667eea;
//     }
//   </style>
// </head>
// <body>
//   <div class="card">
//     <h1>Welcome to Interactive Demo</h1>
//     <div class="counter" id="counter">0</div>
//     <button onclick="increment()">Click Me!</button>
//   </div>
  
//   <script>
//     let count = 0;
//     function increment() {
//       count++;
//       document.getElementById('counter').textContent = count;
//       console.log(\`Count: \${count}\`);
//     }
//   </script>
// </body>
// </html>
// `,
//   },
//   {
//     id: 60,
//     name: "TypeScript",
//     value: "typescript",
//     monacoLang: "typescript",
//     color: "#3178c6",
//     group: "Web",
//     template: `// TypeScript - Hello World
// function greet(name: string): string {
//   return \`Hello, \${name}!\`;
// }
// console.log(greet("World"));
// `,
//   },
//   // ── Systems ───────────────────────────────────────────────────────────────
//   {
//     id: 50,
//     name: "C",
//     value: "c",
//     monacoLang: "c",
//     color: "#a8b9cc",
//     group: "Systems",
//     template: `// C - Hello World
// #include <stdio.h>

// int main() {
//     printf("Hello, World!\\n");
//     return 0;
// }
// `,
//   },
//   {
//     id: 54,
//     name: "C++",
//     value: "cpp",
//     monacoLang: "cpp",
//     color: "#00599c",
//     group: "Systems",
//     template: `// C++ - Hello World
// #include <iostream>
// using namespace std;

// int main() {
//     cout << "Hello, World!" << endl;
//     return 0;
// }
// `,
//   },
//   {
//     id: 73,
//     name: "Rust",
//     value: "rust",
//     monacoLang: "rust",
//     color: "#ce422b",
//     group: "Systems",
//     template: `// Rust - Hello World
// fn main() {
//     println!("Hello, World!");
// }
// `,
//   },
//   {
//     id: 60,
//     name: "Go (Golang)",
//     value: "go",
//     monacoLang: "go",
//     color: "#00acd7",
//     group: "Systems",
//     template: `// Go - Hello World
// package main

// import "fmt"

// func main() {
//     fmt.Println("Hello, World!")
// }
// `,
//   },
//   // ── JVM ──────────────────────────────────────────────────────────────────
//   {
//     id: 62,
//     name: "Java",
//     value: "java",
//     monacoLang: "java",
//     color: "#ed8b00",
//     group: "JVM",
//     template: `// Java - Hello World
// class Main {
//     public static void main(String[] args) {
//         System.out.println("Hello, World!");
//     }
// }
// `,
//   },
//   {
//     id: 78,
//     name: "Kotlin",
//     value: "kotlin",
//     monacoLang: "kotlin",
//     color: "#7f52ff",
//     group: "JVM",
//     template: `// Kotlin - Hello World
// fun main() {
//     println("Hello, World!")
// }
// `,
//   },
//   // ── Scripting ─────────────────────────────────────────────────────────────
//   {
//     id: 71,
//     name: "Python",
//     value: "python",
//     monacoLang: "python",
//     color: "#3776ab",
//     group: "Scripting",
//     template: `# Python - Hello World
// def greet(name: str) -> str:
//     return f"Hello, {name}!"

// print(greet("World"))
// `,
//   },
//   {
//     id: 51,
//     name: "C#",
//     value: "csharp",
//     monacoLang: "csharp",
//     color: "#9b4993",
//     group: "Scripting",
//     template: `// C# - Hello World
// using System;

// class Program {
//     static void Main(string[] args) {
//         Console.WriteLine("Hello, World!");
//     }
// }
// `,
//   },
// ];

// // ─── Group languages for dropdown ────────────────────────────────────────────

// const languageGroups = languages.reduce<Record<string, Language[]>>((acc, lang) => {
//   if (!acc[lang.group]) acc[lang.group] = [];
//   acc[lang.group].push(lang);
//   return acc;
// }, {});

// const JUDGE0_BASE = "https://ce.judge0.com";

// // ─── Main Component ───────────────────────────────────────────────────────────

// const CompilerPage = () => {
//   const editorRef = useRef<HTMLDivElement>(null);
//   const [editorHeight, setEditorHeight] = useState(450);
// const [editorWidth, setEditorWidth] = useState(66); // percentage
// const isResizingV = useRef(false);
// const isResizingH = useRef(false);
// const startY = useRef(0);
// const startX = useRef(0);
// const startHeight = useRef(0);
// const startWidth = useRef(0);

// const handleResizeVerticalStart = (e: React.MouseEvent) => {
//   isResizingV.current = true;
//   startY.current = e.clientY;
//   startHeight.current = editorHeight;

//   const onMove = (e: MouseEvent) => {
//     if (!isResizingV.current) return;
//     const delta = e.clientY - startY.current;
//     setEditorHeight(Math.min(Math.max(startHeight.current + delta, 200), 1200));
//   };
//   const onUp = () => {
//     isResizingV.current = false;
//     document.removeEventListener("mousemove", onMove);
//     document.removeEventListener("mouseup", onUp);
//   };
//   document.addEventListener("mousemove", onMove);
//   document.addEventListener("mouseup", onUp);
// };

// const handleResizeHorizontalStart = (e: React.MouseEvent) => {
//   isResizingH.current = true;
//   startX.current = e.clientX;
//   startWidth.current = editorWidth;

//   const onMove = (e: MouseEvent) => {
//     if (!isResizingH.current) return;
//     const containerWidth = document.body.clientWidth;
//     const delta = ((e.clientX - startX.current) / containerWidth) * 100;
//     setEditorWidth(Math.min(Math.max(startWidth.current + delta, 30), 80));
//   };
//   const onUp = () => {
//     isResizingH.current = false;
//     document.removeEventListener("mousemove", onMove);
//     document.removeEventListener("mouseup", onUp);
//   };
//   document.addEventListener("mousemove", onMove);
//   document.addEventListener("mouseup", onUp);
// };
//   const editorWrapperRef = useRef<HTMLDivElement>(null);
// const [selectedProblem, setSelectedProblem] = useState<LeetCodeProblem | null>(null);
//   const [showLeetCode, setShowLeetCode] = useState(false);
//   const location = useLocation()
// const { code: initialCode, language: initialLanguage, problem: problemFromState } =
//   (location.state as { code?: string; language?: string; problem?: LeetCodeProblem }) || {};

// useEffect(() => {
//   if (problemFromState) {
//     setSelectedProblem(problemFromState);
//   }
// }, [location.state]);
//   const initialLangObj = languages.find(lang => lang.name === initialLanguage);
//   const [selectedLang, setSelectedLang] = useState<Language>(initialLangObj || languages[0]);
//   const [code, setCode] = useState<string>(initialCode || languages[0].template);
//   const [input, setInput] = useState<string>("");
//   const [output, setOutput] = useState<string>("");
//   const [execStatus, setExecStatus] = useState<ExecutionStatus>("idle");
//   const [execTime, setExecTime] = useState<string | null>(null);
//   const [execMemory, setExecMemory] = useState<string | null>(null);
//   const [copied, setCopied] = useState<boolean>(false);
//   const [langDropdownOpen, setLangDropdownOpen] = useState<boolean>(false);
//   const [theme, setTheme] = useState<Theme>("dark");
//   const [webPreview, setWebPreview] = useState<string>("");
//   const [showPreview, setShowPreview] = useState<boolean>(false);

//   const selectedLangRef = useRef<Language>(languages[0]);

//   useEffect(() => {
//    selectedLangRef.current = selectedLang;
//   }, [selectedLang]);
  

//   // Close dropdown on outside click
//   useEffect(() => {
//     const handler = (e: MouseEvent) => {
//       const target = e.target as HTMLElement;
//       if (!target.closest("#lang-dropdown")) setLangDropdownOpen(false);
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   // Execute web preview for HTML/CSS/JS and React
//   const executeWebPreview = (codeToExecute: string, lang: Language) => {
//     if (lang.value === "html") {
//       // For HTML/CSS/JS - create an iframe with the code
//       setWebPreview(codeToExecute);
//       setShowPreview(true);
//       setOutput("✅ Web preview generated. Check the preview panel!");
//       setExecStatus("success");
//     } else if (lang.value === "react") {
//       // For React - create a full HTML document with React and Babel
//       const reactHTML = `
//         <!DOCTYPE html>
//         <html>
//         <head>
//           <meta charset="UTF-8" />
//           <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//           <title>React Preview</title>
//           <script src="https://unpkg.com/react@18.2.0/umd/react.development.js"></script>
//           <script src="https://unpkg.com/react-dom@18.2.0/umd/react-dom.development.js"></script>
//           <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
//           <style>
//             body { margin: 0; padding: 20px; background: ${theme === "dark" ? "#1a1a1a" : "#f0f0f0"}; }
//             #root { width: 100%; height: 100%; }
//           </style>
//         </head>
//         <body>
//           <div id="root"></div>
//           <script type="text/babel">
//             const { useState, useEffect } = React;
            
//             ${codeToExecute}
//           </script>
//         </body>
//         </html>
//       `;
//       setWebPreview(reactHTML);
//       setShowPreview(true);
//       setOutput("✅ React preview generated. Check the preview panel!");
//       setExecStatus("success");
//     }
//   };

//   // ─── Monaco Mount ──────────────────────────────────────────────────────────
//   const handleEditorMount: OnMount = (editor, monacoInstance) => {
//     monacoInstance.languages.registerInlineCompletionsProvider(
//       { pattern: "**" },
//       {
//         provideInlineCompletions: (
//           _model: monacoType.editor.ITextModel,
//           position: monacoType.Position
//         ) => {
//           const model = editor.getModel();
//           if (!model) return { items: [] };

//           const lastLine = model.getLineContent(position.lineNumber).trimStart();

//           if (!lastLine || lastLine.startsWith("//") || lastLine.startsWith("#")) {
//             return { items: [] };
//           }

//           const snippets = getSnippets(selectedLangRef.current.value, lastLine);

//           return {
//             items: snippets.map((text) => ({
//               insertText: text,
//               range: {
//                 startLineNumber: position.lineNumber,
//                 startColumn: position.column,
//                 endLineNumber: position.lineNumber,
//                 endColumn: position.column,
//               },
//             })),
//           };
//         },
//         freeInlineCompletions: () => {},
//       }
//     );

//     editor.updateOptions({
//       inlineSuggest: { enabled: true },
//       suggest: { preview: true },
//     });
//   };
// const handleEditorWheel = (e: React.WheelEvent<HTMLDivElement>) => {
//   const editor = editorWrapperRef.current;
//   if (!editor) return;

//   const { scrollTop, scrollHeight, clientHeight } = editor;
//   const atTop = scrollTop === 0 && e.deltaY < 0;
//   const atBottom = scrollTop + clientHeight >= scrollHeight && e.deltaY > 0;

//   if (atTop || atBottom) {
//     // Editor scroll end ho gaya — page ko scroll karo
//     window.scrollBy({ top: e.deltaY, behavior: "smooth" });
//   }
// };
//   // ─── Language Change ───────────────────────────────────────────────────────
//   const handleLanguageChange = (lang: Language) => {
//     setSelectedLang(lang);
//     setCode(lang.template);
//     setOutput("");
//     setExecStatus("idle");
//     setExecTime(null);
//     setExecMemory(null);
//     setShowPreview(false);
//     setWebPreview("");
//     setLangDropdownOpen(false);
//   };

//   // ─── Run Code ──────────────────────────────────────────────────────────────
//   const handleRun = async () => {
//     // Handle web preview languages
//     if (selectedLang.isWebPreview) {
//       executeWebPreview(code, selectedLang);
//       return;
//     }

//     setExecStatus("running");
//     setOutput("");
//     setExecTime(null);
//     setExecMemory(null);
//     setShowPreview(false);

//     try {
//       const submitRes = await fetch(
//         `${JUDGE0_BASE}/submissions?base64_encoded=false&wait=false`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             source_code: code,
//             language_id: selectedLang.id,
//             stdin: input,
//           }),
//         }
//       );

//       if (!submitRes.ok) throw new Error(`Submission failed: ${submitRes.status}`);

//       const { token } = (await submitRes.json()) as { token: string };
//       if (!token) throw new Error("No token received from Judge0");

//       let result: Judge0Result | null = null;

//       for (let i = 0; i < 15; i++) {
//         await new Promise((r) => setTimeout(r, 1000));
//         const res = await fetch(
//           `${JUDGE0_BASE}/submissions/${token}?base64_encoded=false&fields=stdout,stderr,status,time,memory`
//         );
//         if (!res.ok) continue;
//         result = (await res.json()) as Judge0Result;
//         if ((result.status?.id ?? 0) >= 3) break;
//       }

//       if (!result) {
//         setOutput("Timeout: Could not get a result from Judge0.");
//         setExecStatus("error");
//         return;
//       }

//       const out =
//         result.stdout || result.stderr || result.status?.description || "No output";

//       setOutput(out);
//       setExecTime(result.time ? `${result.time}s` : null);
//       setExecMemory(result.memory ? `${(result.memory / 1024).toFixed(1)} KB` : null);
//       setExecStatus(result.stderr ? "error" : "success");
//     } catch (err) {
//       setOutput(`Error: ${err instanceof Error ? err.message : String(err)}`);
//       setExecStatus("error");
//     }
//   };

//   // ─── Clear / Copy ─────────────────────────────────────────────────────────
//   const handleClear = () => {
//     setCode(selectedLang.template);
//     setInput("");
//     setOutput("");
//     setExecStatus("idle");
//     setExecTime(null);
//     setExecMemory(null);
//     setShowPreview(false);
//     setWebPreview("");
//   };

//   const handleCopy = async () => {
//     try {
//       await navigator.clipboard.writeText(code);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 2000);
//     } catch { /* fail silently */ }
//   };

//   const toggleTheme = () => {
//     setTheme(theme === "dark" ? "light" : "dark");
//   };

//   const outputColor =
//     execStatus === "error"
//       ? "text-red-400"
//       : execStatus === "success"
//       ? "text-emerald-400"
//       : theme === "dark"
//       ? "text-gray-400"
//       : "text-gray-600";

//   const bgColor = theme === "dark" ? "bg-[#0a0e1a]" : "bg-gray-50";
//   const cardBg = theme === "dark" ? "bg-[#0d1117]" : "bg-white";
//   const borderColor = theme === "dark" ? "border-[#1e2a45]" : "border-gray-200";
//   const headerBg = theme === "dark" ? "bg-[#0f1623]" : "bg-gray-100";
//   const textColor = theme === "dark" ? "text-white" : "text-gray-900";
//   const textSecondary = theme === "dark" ? "text-gray-400" : "text-gray-600";
//   const buttonBg = theme === "dark" ? "bg-[#151c2e]" : "bg-gray-200";

//   // Available languages list for footer
//   const availableLanguages = languages.map(lang => lang.name).join(" · ");

//   return (
//     <div className={`min-h-screen ${bgColor} ${textColor} transition-colors duration-300 pt-20 p-4 md:p-6 font-mono`}>
//       {/* Header */}
//      <div className="max-w-7xl mx-auto mb-5">
//   {/* Row 1: Icon + Title + Theme toggle */}
//   <div className="flex items-center justify-between gap-2 mb-1">
//     <div className="flex items-center gap-2">
//       <Terminal size={20} className="text-indigo-400 flex-shrink-0" />
//       <h1 className="text-lg sm:text-xl font-bold tracking-tight">Online Compiler</h1>
//     </div>
//     <button
//       onClick={toggleTheme}
//       className={`p-2 rounded-lg ${buttonBg} border ${borderColor} hover:border-indigo-500 transition-colors flex-shrink-0`}
//     >
//       {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
//     </button>
//   </div>

//   {/* Row 2: Subtitle + LeetCode button */}
//   <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mt-1">
//     <p className={`${textSecondary} text-xs`}>
//       Write &amp; execute code — powered by Judge0 + Live Preview
//     </p>
//     {/* <button
//       onClick={() => {
//         setShowLeetCode(!showLeetCode);
//         setTimeout(() => {
//           document.getElementById("leetcode-section")?.scrollIntoView({
//             behavior: "smooth",
//             block: "start",
//           });
//         }, 100);
//       }}
//       className="flex items-center justify-center gap-2 px-4 py-2 
//         bg-black text-red-500 border border-red-600 rounded-lg
//         hover:bg-red-600 hover:text-white text-xs sm:text-sm
//         transition-all duration-300 shadow-md hover:shadow-red-500/50
//         w-full sm:w-auto"
//     >
//       LeetCode Questions
//       <ArrowDown className="w-4 h-4 transition-transform duration-300 flex-shrink-0" />
//     </button> */}
//   </div>
// </div>
//    {/* Toolbar */}   
//       <div className="max-w-7xl mx-auto flex flex-wrap gap-3 items-center mb-4">
//         {/* Language Dropdown — grouped */}
//         <div className="relative" id="lang-dropdown">
//           <button
//             onClick={() => setLangDropdownOpen((v) => !v)}
//             className={`flex items-center gap-2 ${buttonBg} border ${borderColor} hover:border-indigo-500 px-3 py-2 rounded-lg text-sm transition-colors min-w-[160px]`}
//           >
//             <span
//               className="w-2 h-2 rounded-full flex-shrink-0"
//               style={{ background: selectedLang.color }}
//             />
//             {selectedLang.name}
//             <ChevronDown size={14} className="ml-auto text-gray-400" />
//           </button>

//           {langDropdownOpen && (
//             <div className={`absolute top-full mt-1 left-0 ${cardBg} border ${borderColor} rounded-lg overflow-hidden z-50 min-w-[200px] shadow-xl max-h-80 overflow-y-auto`}>
//               {Object.entries(languageGroups).map(([group, langs]) => (
//                 <div key={group}>
//                   <div className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gray-500 ${headerBg} border-b ${borderColor}`}>
//                     {group}
//                   </div>
//                   {langs.map((lang) => (
//                     <button
//                       key={lang.value}
//                       onClick={() => handleLanguageChange(lang)}
//                       className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-indigo-500/10 transition-colors ${
//                         selectedLang.value === lang.value
//                           ? "text-indigo-400"
//                           : textColor
//                       }`}
//                     >
//                       <span
//                         className="w-2 h-2 rounded-full flex-shrink-0"
//                         style={{ background: lang.color }}
//                       />
//                       {lang.name}
//                       {lang.isWebPreview && (
//                         <span className="ml-auto text-[9px] px-1 py-0.5 rounded bg-indigo-500/20 text-indigo-400">
//                           preview
//                         </span>
//                       )}
//                     </button>
//                   ))}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Run */}
//         <button
//           onClick={handleRun}
//           disabled={execStatus === "running"}
//           className="text-white flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2 rounded-lg text-sm font-medium transition-colors"
//         >
//           {execStatus === "running" ? (
//             <Loader2 size={15} className="animate-spin" />
//           ) : (
//             <Play size={15} fill="currentColor" />
//           )}
//           {execStatus === "running" ? "Running…" : "Run Code"}
//         </button>

//         {/* Copy */}
//         <button
//           onClick={handleCopy}
//           className={`flex items-center gap-2 ${buttonBg} border ${borderColor} hover:border-gray-500 px-3 py-2 rounded-lg text-sm transition-colors`}
//         >
//           {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
//           {copied ? "Copied" : "Copy"}
//         </button>

//         {/* Reset */}
//         <button
//           onClick={handleClear}
//           className={`flex items-center gap-2 ${buttonBg} border ${borderColor} hover:border-red-500 hover:text-red-400 px-3 py-2 rounded-lg text-sm transition-colors ml-auto`}
//         >
//           <Trash2 size={14} />
//           Reset
//         </button>
//       </div>

//       {/* Editor + stdin */}
//     <div className="max-w-full flex gap-4 items-start">

//   {/* Monaco Editor + Resize Handles */}
//   <div style={{ width: `${editorWidth}%` }} className="flex-shrink-0 relative">
//     <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
      
//       {/* Header */}
//       <div className={`flex items-center justify-between px-4 py-2 border-b ${borderColor} ${headerBg}`}>
//         <span className={`text-xs ${textSecondary} flex items-center gap-2`}>
//           <span className="w-2 h-2 rounded-full" style={{ background: selectedLang.color }} />
//           {selectedLang.name}
//         </span>
//         <span className="text-[10px] text-gray-600">Tab to accept suggestions</span>
//       </div>

//       {/* Editor */}
//      <div ref={editorRef}>
//        <Editor
//         height={`${editorHeight}px`}
//         language={selectedLang.monacoLang}
//         value={code}
//         theme={theme === "dark" ? "vs-dark" : "light"}
//         onChange={(val) => setCode(val ?? "")}
//         onMount={handleEditorMount}
//         options={{
//           fontSize: 14,
//           fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
//           fontLigatures: true,
//           minimap: { enabled: false },
//           scrollBeyondLastLine: false,
//           lineNumbers: "on",
//           renderLineHighlight: "line",
//           cursorBlinking: "smooth",
//           smoothScrolling: true,
//           tabSize: 2,
//           wordWrap: "on",
//           inlineSuggest: { enabled: true },
//           quickSuggestions: { other: true, comments: false, strings: true },
//           padding: { top: 12, bottom: 12 },
//         }}
//       />
//      </div>

//       {/* Bottom Resize Handle (vertical) */}
//       <div
//         onMouseDown={handleResizeVerticalStart}
//         className={`flex items-center justify-center h-3 cursor-ns-resize ${headerBg} border-t ${borderColor} hover:bg-indigo-500/20 transition-colors group`}
//       >
//         <div className="w-10 h-1 rounded-full bg-gray-600 group-hover:bg-indigo-400 transition-colors" />
//       </div>
//     </div>

//     {/* Right Resize Handle (horizontal) — editor ke bilkul bahar right side pe */}
//     <div
//       onMouseDown={handleResizeHorizontalStart}
//       className="absolute top-0 right-0 translate-x-1/2 h-full w-3 cursor-ew-resize z-10 flex items-center justify-center group"
//     >
//       <div className="w-1 h-16 rounded-full bg-gray-600 group-hover:bg-indigo-400 transition-colors" />
//     </div>
//       {selectedProblem&&<div>
//          <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
//       <div className={`flex items-center justify-between px-4 py-2 border-b ${borderColor} ${headerBg}`}>
//         <div className={`flex items-center gap-2 text-xs ${textSecondary}`}>
//           <Terminal size={12} />
//          Output (use the editor above to solve the problem and see results here and use built in AI to ask for hints and explanations)
//           {execStatus === "success" && (
//             <span className="px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-400 text-[10px]">Success</span>
//           )}
//           {execStatus === "error" && (
//             <span className="px-2 py-0.5 rounded bg-red-900/40 text-red-400 text-[10px]">Error</span>
//           )}
//         </div>
//         <div className="flex items-center gap-3 text-[10px] text-gray-600">
//           {execTime && <span>⏱ {execTime}</span>}
//           {execMemory && <span>💾 {execMemory}</span>}
//         </div>
//       </div>

      
//       {selectedProblem&&  <pre className={`p-4 text-sm font-mono min-h-[150px] whitespace-pre-wrap ${outputColor}`}>
//           {execStatus === "running" ? "⏳  Executing..." : output || "// Run your code to see output here"}
//         </pre>}
         
//     </div>

//         <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden flex flex-col`}>
//       <div className={`px-4 py-2 border-b ${borderColor} ${headerBg} text-xs ${textSecondary}`}>
//         Standard Input (stdin)
//       </div>
//       <textarea
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         placeholder="Provide input for your program..."
//         className={`flex-1 bg-transparent p-4 text-sm font-mono outline-none resize-none ${textColor} placeholder-gray-700 min-h-[80px]`}
//       />
//     </div>
//       </div>}
//   </div>
  

//   {/* Output + stdin — baaki space le lo */}
//   <div className="flex-1 min-w-0 flex flex-col gap-4">
    
//     {/* stdin */}
//    {!selectedProblem&& <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden flex flex-col`}>
//       <div className={`px-4 py-2 border-b ${borderColor} ${headerBg} text-xs ${textSecondary}`}>
//         Standard Input (stdin)
//       </div>
//       <textarea
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         placeholder="Provide input for your program..."
//         className={`flex-1 bg-transparent p-4 text-sm font-mono outline-none resize-none ${textColor} placeholder-gray-700 min-h-[80px]`}
//       />
//     </div>}

//     {/* Output */}
//     <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
//       <div className={`flex items-center justify-between px-4 py-2 border-b ${borderColor} ${headerBg}`}>
//         <div className={`flex items-center gap-2 text-xs ${textSecondary}`}>
//           <Terminal size={12} />
//           {selectedProblem ? "Write and run code to see result — scroll down" : "Output"}
//           {execStatus === "success" && (
//             <span className="px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-400 text-[10px]">Success</span>
//           )}
//           {execStatus === "error" && (
//             <span className="px-2 py-0.5 rounded bg-red-900/40 text-red-400 text-[10px]">Error</span>
//           )}
//         </div>
//         <div className="flex items-center gap-3 text-[10px] text-gray-600">
//           {execTime && <span>⏱ {execTime}</span>}
//           {execMemory && <span>💾 {execMemory}</span>}
//         </div>
//       </div>

//       {selectedProblem  ? (
//         <div className="h-[500px] overflow-hidden border-t border-gray-200 dark:border-neutral-800">
//           <ProblemDetail problem={selectedProblem} onClose={() => setSelectedProblem(null)} theme={theme} />
//         </div>
//       ) : (
//         <pre className={`p-4 text-sm font-mono min-h-[300px] whitespace-pre-wrap ${outputColor}`}>
//           {execStatus === "running" ? "⏳  Executing..." : output || "// Run your code to see output here"}
//         </pre>
//       )}
      
//     </div>

//   </div>
  
// </div>
//       {/*output */}
    
//       <div id="leetcode-section">

//   <LeetCodePanel
//     theme={theme}
//     onSolveInCompiler={(code) => {
//       setCode(code);
//       setTimeout(() => {
//     editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
//   }, 100);
//     }}
//     onProblemSelect={(problem) => setSelectedProblem(problem)}
//   />

//       </div>

//       {/* Web Preview for HTML/CSS/JS and React */}
//       {showPreview && webPreview && (
//         <div className={`max-w-7xl mx-auto mt-4 ${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
//           <div className={`flex items-center justify-between px-4 py-2 border-b ${borderColor} ${headerBg}`}>
//             <div className={`flex items-center gap-2 text-xs ${textSecondary}`}>
//               <Terminal size={12} />
//               Live Preview
//             </div>
//             <button
//               onClick={() => setShowPreview(false)}
//               className="text-xs text-gray-500 hover:text-red-400"
//             >
//               Close
//             </button>
//           </div>
//           <iframe
//             srcDoc={webPreview}
//             title="web-preview"
//             className="w-full h-[500px] border-0"
//             sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
//           />
//         </div>
//       )}

//       {/* Available Languages */}
//       <div className={`max-w-7xl mx-auto mt-6 p-4 ${cardBg} border ${borderColor} rounded-xl`}>
//         <h3 className={`text-xs font-semibold mb-2 ${textSecondary} uppercase tracking-wider`}>
//           Available Languages for Compilation
//         </h3>
//         <p className={`text-xs ${textColor} leading-relaxed`}>
//           {availableLanguages}
//         </p>
//         <p className={`text-xs mt-2 ${textSecondary}`}>
//           ⚡ Languages with "preview" badge (React, HTML/CSS/JS) run directly in your browser
//         </p>
//       </div>
//     </div>
//   );
// };

// // ─── Inline Snippet Suggestions ───────────────────────────────────────────────

// function getSnippets(lang: string, line: string): string[] {
//   const suggestions: Record<string, Array<[string, string]>> = {
//     javascript: [
//       ["const ", "= () => {\n  \n}"],
//       ["function ", "name() {\n  \n}"],
//       ["console.log(", ")"],
//       ["if (", ") {\n  \n}"],
//       ["for (let i = 0", "; i < arr.length; i++) {\n  \n}"],
//       ["arr.map(", "(item) => item)"],
//       ["arr.filter(", "(item) => item)"],
//       ["async ", "function fetchData() {\n  const res = await fetch('');\n  return res.json();\n}"],
//       ["React.useState(", ")"],
//       ["React.useEffect(", "() => {\n  \n}, [])"],
//     ],
//     typescript: [
//       ["const ", ": string = ''"],
//       ["interface ", "MyInterface {\n  id: number;\n  name: string;\n}"],
//       ["type ", "MyType = {\n  id: number;\n}"],
//       ["function ", "greet(name: string): string {\n  return `Hello, ${name}`;\n}"],
//       ["async ", "function fetchData(): Promise<void> {\n  const res = await fetch('');\n}"],
//       ["console.log(", ")"],
//     ],
//     html: [
//       ["<div", ' class="">\n  \n</div>'],
//       ["<p", ">Text</p>"],
//       ["<button", ' onclick="">\n  Click me\n</button>'],
//       ["<input", ' type="text" placeholder="" />'],
//       ["<script", ">\n  console.log('Hello!');\n</script>"],
//       ["<style", ">\n  body { margin: 0; }\n</style>"],
//     ],
//     python: [
//       ["def ", "function_name(args):\n    pass"],
//       ["for ", "i in range(10):\n    print(i)"],
//       ["if ", "condition:\n    pass"],
//       ["class ", "MyClass:\n    def __init__(self):\n        pass"],
//       ["import ", "os"],
//       ["print(", ")"],
//     ],
//     c: [
//       ["int ", "main() {\n    return 0;\n}"],
//       ["printf(", '"Hello\\n");'],
//       ["#include <", "stdio.h>"],
//       ["for (int i = 0", "; i < n; i++) {\n    \n}"],
//     ],
//     cpp: [
//       ["int ", "main() {\n    return 0;\n}"],
//       ["cout << ", '"Hello" << endl;'],
//       ["for (int i = 0", "; i < n; i++) {\n    \n}"],
//       ["#include <", "iostream>"],
//       ["vector<int> ", "v;"],
//     ],
//     rust: [
//       ["fn ", "main() {\n    println!(\"Hello!\");\n}"],
//       ["println!(", ");"],
//       ["let ", "x = 0;"],
//       ["let mut ", "x = 0;"],
//       ["struct ", "MyStruct {\n    field: i32,\n}"],
//       ["impl ", "MyStruct {\n    fn new() -> Self {\n        Self { field: 0 }\n    }\n}"],
//       ["match ", "value {\n    _ => {}\n}"],
//     ],
//     go: [
//       ["func ", "main() {\n    fmt.Println(\"Hello!\")\n}"],
//       ["fmt.Println(", ")"],
//       ["for i := 0", "; i < n; i++ {\n    \n}"],
//       ["if ", "err != nil {\n    log.Fatal(err)\n}"],
//       ["type ", "MyStruct struct {\n    Name string\n}"],
//       ["import ", '"fmt"'],
//     ],
//     java: [
//       ["public static void ", "main(String[] args) {\n    \n}"],
//       ["System.out.println(", ");"],
//       ["for (int i = 0", "; i < n; i++) {\n    \n}"],
//       ["public class ", "MyClass {\n    \n}"],
//     ],
//     kotlin: [
//       ["fun ", "main() {\n    println(\"Hello!\")\n}"],
//       ["println(", ")"],
//       ["val ", "name = \"\""],
//       ["var ", "count = 0"],
//       ["for (i in ", "0..10) {\n    println(i)\n}"],
//       ["data class ", "User(val name: String, val age: Int)"],
//       ["fun ", "greet(name: String): String {\n    return \"Hello, $name!\"\n}"],
//     ],
//     csharp: [
//       ["Console.WriteLine(", ");"],
//       ["static void ", "Main(string[] args) {\n    \n}"],
//       ["for (int i = 0", "; i < n; i++) {\n    \n}"],
//       ["class ", "MyClass {\n    \n}"],
//       ["public ", "string Name { get; set; }"],
//       ["var ", "list = new List<string>();"],
//     ],
//   };

//   const langSnippets = suggestions[lang] ?? [];

//   for (const [trigger, completion] of langSnippets) {
//     if (line.endsWith(trigger.trim())) {
//       return [completion];
//     }
//   }

//   return [];
// }

// export default CompilerPage;
import { useState, useRef, useEffect, useCallback } from "react";
import {
  Play, Trash2, Copy, Check, Terminal, ChevronDown, Loader2,
  Sun, Moon, History, ZoomIn, ZoomOut, Share2, Keyboard,
  X, CheckCircle, XCircle, Columns, LayoutList,
} from "lucide-react";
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

// Mobile tab type
type MobileTab = "editor" | "output";

// Code history snapshot
interface CodeSnapshot {
  code: string;
  lang: string;
  timestamp: number;
}

// ─── Language Config ──────────────────────────────────────────────────────────

const languages: Language[] = [
  {
    id: 63, name: "JavaScript", value: "javascript", monacoLang: "javascript",
    color: "#f7df1e", group: "Web",
    template: `// JavaScript - Hello World\nfunction greet(name) {\n  return \`Hello, \${name}!\`;\n}\nconsole.log(greet("World"));\n`,
  },
  {
    id: 63, name: "React JS", value: "react", monacoLang: "javascript",
    color: "#61dafb", group: "Web", isWebPreview: true,
    template: `// React Component Example\nfunction App() {\n  const [count, setCount] = React.useState(0);\n  return (\n    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>\n      <h1>React Counter</h1>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>Increment</button>\n    </div>\n  );\n}\nReactDOM.render(<App />, document.getElementById('root'));\n`,
  },
  {
    id: 63, name: "HTML + CSS + JS", value: "html", monacoLang: "html",
    color: "#e34f26", group: "Web", isWebPreview: true,
    template: `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <title>Demo</title>\n  <style>\n    body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; background: #667eea; }\n    .card { background: white; border-radius: 20px; padding: 2rem; text-align: center; }\n    button { background: #667eea; color: white; border: none; padding: 10px 20px; border-radius: 10px; cursor: pointer; font-size: 16px; }\n    .counter { font-size: 2rem; color: #667eea; margin: 1rem 0; }\n  </style>\n</head>\n<body>\n  <div class="card">\n    <h1>Click Counter</h1>\n    <div class="counter" id="counter">0</div>\n    <button onclick="increment()">Click Me!</button>\n  </div>\n  <script>\n    let count = 0;\n    function increment() { document.getElementById('counter').textContent = ++count; }\n  </script>\n</body>\n</html>\n`,
  },
  {
    id: 60, name: "TypeScript", value: "typescript", monacoLang: "typescript",
    color: "#3178c6", group: "Web",
    template: `// TypeScript - Hello World\nfunction greet(name: string): string {\n  return \`Hello, \${name}!\`;\n}\nconsole.log(greet("World"));\n`,
  },
  {
    id: 50, name: "C", value: "c", monacoLang: "c",
    color: "#a8b9cc", group: "Systems",
    template: `// C - Hello World\n#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}\n`,
  },
  {
    id: 54, name: "C++", value: "cpp", monacoLang: "cpp",
    color: "#00599c", group: "Systems",
    template: `// C++ - Hello World\n#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}\n`,
  },
  {
    id: 73, name: "Rust", value: "rust", monacoLang: "rust",
    color: "#ce422b", group: "Systems",
    template: `// Rust - Hello World\nfn main() {\n    println!("Hello, World!");\n}\n`,
  },
  {
    id: 60, name: "Go (Golang)", value: "go", monacoLang: "go",
    color: "#00acd7", group: "Systems",
    template: `// Go - Hello World\npackage main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, World!")\n}\n`,
  },
  {
    id: 62, name: "Java", value: "java", monacoLang: "java",
    color: "#ed8b00", group: "JVM",
    template: `// Java - Hello World\nclass Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}\n`,
  },
  {
    id: 78, name: "Kotlin", value: "kotlin", monacoLang: "kotlin",
    color: "#7f52ff", group: "JVM",
    template: `// Kotlin - Hello World\nfun main() {\n    println("Hello, World!")\n}\n`,
  },
  {
    id: 71, name: "Python", value: "python", monacoLang: "python",
    color: "#3776ab", group: "Scripting",
    template: `# Python - Hello World\ndef greet(name: str) -> str:\n    return f"Hello, {name}!"\n\nprint(greet("World"))\n`,
  },
  {
    id: 51, name: "C#", value: "csharp", monacoLang: "csharp",
    color: "#9b4993", group: "Scripting",
    template: `// C# - Hello World\nusing System;\n\nclass Program {\n    static void Main(string[] args) {\n        Console.WriteLine("Hello, World!");\n    }\n}\n`,
  },
];

const languageGroups = languages.reduce<Record<string, Language[]>>((acc, lang) => {
  if (!acc[lang.group]) acc[lang.group] = [];
  acc[lang.group].push(lang);
  return acc;
}, {});

const JUDGE0_BASE = "https://ce.judge0.com";

// ─── Parse Judge0 errors nicely ───────────────────────────────────────────────

function parseError(stderr: string, statusId?: number): { message: string; type: "tle" | "mle" | "ce" | "re" | "generic" } {
  if (statusId === 5) return { message: "⏱ Time Limit Exceeded — your code ran too long. Check for infinite loops.", type: "tle" };
  if (statusId === 6) return { message: "💾 Memory Limit Exceeded — reduce memory usage.", type: "mle" };
  if (statusId === 4 || stderr.toLowerCase().includes("error:")) return { message: `🔴 Compilation Error:\n${stderr}`, type: "ce" };
  if (statusId === 11) return { message: `💥 Runtime Error (Segfault) — check array bounds or null pointers.\n\n${stderr}`, type: "re" };
  return { message: stderr, type: "generic" };
}

// ─── Main Component ───────────────────────────────────────────────────────────

const CompilerPage = () => {
  const editorRef = useRef<HTMLDivElement>(null);
  const selectedLangRef = useRef<Language>(languages[0]);

  // ── Resize state ────────────────────────────────────────────────────────────
  const [editorHeight, setEditorHeight] = useState(480);
  const [editorWidth, setEditorWidth] = useState(65);
  const isResizingV = useRef(false);
  const isResizingH = useRef(false);
  const startY = useRef(0);
  const startX = useRef(0);
  const startHeight = useRef(0);
  const startWidth = useRef(0);

  // ── UI state ────────────────────────────────────────────────────────────────
  const [mobileTab, setMobileTab] = useState<MobileTab>("editor");
  const [fontSize, setFontSize] = useState(14);
  const [showHistory, setShowHistory] = useState(false);
  const [codeHistory, setCodeHistory] = useState<CodeSnapshot[]>([]);
  const [shareCopied, setShareCopied] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);

  // ── Core state ──────────────────────────────────────────────────────────────
  const [selectedProblem, setSelectedProblem] = useState<LeetCodeProblem | null>(null);
  const location = useLocation();

  const { code: initialCode, language: initialLanguage, problem: problemFromState } =
    (location.state as { code?: string; language?: string; problem?: LeetCodeProblem }) || {};

  useEffect(() => {
    if (problemFromState) setSelectedProblem(problemFromState);
  }, [location.state]);

  // ── URL param: share code ───────────────────────────────────────────────────
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedCode = params.get("code");
    const sharedLang = params.get("lang");
    if (sharedCode) {
      try {
        const decoded = atob(sharedCode);
        setCode(decoded);
        if (sharedLang) {
          const found = languages.find(l => l.value === sharedLang);
          if (found) setSelectedLang(found);
        }
      } catch { /* ignore bad base64 */ }
    }
  }, []);

  const initialLangObj = languages.find(lang => lang.name === initialLanguage);
  const [selectedLang, setSelectedLang] = useState<Language>(initialLangObj || languages[0]);
  const [code, setCode] = useState<string>(initialCode || languages[0].template);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [execStatus, setExecStatus] = useState<ExecutionStatus>("idle");
  const [execTime, setExecTime] = useState<string | null>(null);
  const [execMemory, setExecMemory] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");
  const [webPreview, setWebPreview] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    selectedLangRef.current = selectedLang;
  }, [selectedLang]);

  // ── Close dropdown on outside click ────────────────────────────────────────
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("#lang-dropdown")) setLangDropdownOpen(false);
      if (!target.closest("#history-panel")) setShowHistory(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── Ctrl+Enter to run ───────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleRun();
      }
      if (e.key === "Escape") {
        setShowHistory(false);
        setShowShortcuts(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [code, selectedLang]);

  // ── Resize handlers ─────────────────────────────────────────────────────────
  const handleResizeVerticalStart = (e: React.MouseEvent) => {
    e.preventDefault();
    isResizingV.current = true;
    startY.current = e.clientY;
    startHeight.current = editorHeight;
    const onMove = (ev: MouseEvent) => {
      if (!isResizingV.current) return;
      setEditorHeight(Math.min(Math.max(startHeight.current + (ev.clientY - startY.current), 200), 1200));
    };
    const onUp = () => {
      isResizingV.current = false;
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  };

  const handleResizeHorizontalStart = (e: React.MouseEvent) => {
    e.preventDefault();
    isResizingH.current = true;
    startX.current = e.clientX;
    startWidth.current = editorWidth;
    const onMove = (ev: MouseEvent) => {
      if (!isResizingH.current) return;
      const delta = ((ev.clientX - startX.current) / document.body.clientWidth) * 100;
      setEditorWidth(Math.min(Math.max(startWidth.current + delta, 30), 80));
    };
    const onUp = () => {
      isResizingH.current = false;
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  };

  // ── Web preview ─────────────────────────────────────────────────────────────
  const executeWebPreview = (codeToExecute: string, lang: Language) => {
    if (lang.value === "html") {
      setWebPreview(codeToExecute);
      setShowPreview(true);
      setOutput("✅ Web preview generated!");
      setExecStatus("success");
    } else if (lang.value === "react") {
      const reactHTML = `<!DOCTYPE html><html><head><meta charset="UTF-8"/><script src="https://unpkg.com/react@18.2.0/umd/react.development.js"></script><script src="https://unpkg.com/react-dom@18.2.0/umd/react-dom.development.js"></script><script src="https://unpkg.com/@babel/standalone/babel.min.js"></script><style>body{margin:0;padding:20px;background:${theme === "dark" ? "#1a1a1a" : "#f0f0f0"}}</style></head><body><div id="root"></div><script type="text/babel">const{useState,useEffect}=React;\n${codeToExecute}</script></body></html>`;
      setWebPreview(reactHTML);
      setShowPreview(true);
      setOutput("✅ React preview generated!");
      setExecStatus("success");
    }
  };

  // ── Monaco mount ────────────────────────────────────────────────────────────
  const handleEditorMount: OnMount = (editor, monacoInstance) => {
    monacoInstance.languages.registerInlineCompletionsProvider(
      { pattern: "**" },
      {
        provideInlineCompletions: (_model: monacoType.editor.ITextModel, position: monacoType.Position) => {
          const model = editor.getModel();
          if (!model) return { items: [] };
          const lastLine = model.getLineContent(position.lineNumber).trimStart();
          if (!lastLine || lastLine.startsWith("//") || lastLine.startsWith("#")) return { items: [] };
          const snippets = getSnippets(selectedLangRef.current.value, lastLine);
          return {
            items: snippets.map((text) => ({
              insertText: text,
              range: {
                startLineNumber: position.lineNumber, startColumn: position.column,
                endLineNumber: position.lineNumber, endColumn: position.column,
              },
            })),
          };
        },
        freeInlineCompletions: () => {},
      }
    );
    editor.updateOptions({ inlineSuggest: { enabled: true }, suggest: { preview: true } });
  };

  // ── Language change ─────────────────────────────────────────────────────────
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

  // ── Run code ────────────────────────────────────────────────────────────────
  const handleRun = useCallback(async () => {
    // Save to history before running
    setCodeHistory(prev => {
      const snap: CodeSnapshot = { code, lang: selectedLang.name, timestamp: Date.now() };
      return [snap, ...prev].slice(0, 8);
    });

    if (selectedLang.isWebPreview) {
      executeWebPreview(code, selectedLang);
      return;
    }

    setExecStatus("running");
    setOutput("");
    setExecTime(null);
    setExecMemory(null);
    setShowPreview(false);
    // On mobile switch to output tab
    setMobileTab("output");

    try {
      const submitRes = await fetch(`${JUDGE0_BASE}/submissions?base64_encoded=false&wait=false`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source_code: code, language_id: selectedLang.id, stdin: input }),
      });
      if (!submitRes.ok) throw new Error(`Submission failed: ${submitRes.status}`);
      const { token } = await submitRes.json() as { token: string };
      if (!token) throw new Error("No token from Judge0");

      let result: Judge0Result | null = null;
      for (let i = 0; i < 15; i++) {
        await new Promise(r => setTimeout(r, 1000));
        const res = await fetch(`${JUDGE0_BASE}/submissions/${token}?base64_encoded=false&fields=stdout,stderr,status,time,memory`);
        if (!res.ok) continue;
        result = await res.json() as Judge0Result;
        if ((result.status?.id ?? 0) >= 3) break;
      }

      if (!result) { setOutput("Timeout: No result from Judge0."); setExecStatus("error"); return; }

      if (result.stderr) {
        const { message } = parseError(result.stderr, result.status?.id);
        setOutput(message);
        setExecStatus("error");
      } else {
        setOutput(result.stdout || result.status?.description || "No output");
        setExecStatus("success");
      }
      setExecTime(result.time ? `${result.time}s` : null);
      setExecMemory(result.memory ? `${(result.memory / 1024).toFixed(1)} KB` : null);
    } catch (err) {
      setOutput(`Error: ${err instanceof Error ? err.message : String(err)}`);
      setExecStatus("error");
    }
  }, [code, selectedLang, input]);

  // ── Clear ───────────────────────────────────────────────────────────────────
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

  // ── Copy code ───────────────────────────────────────────────────────────────
  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { /* silent */ }
  };

  // ── Share code via URL ──────────────────────────────────────────────────────
  const handleShare = async () => {
    const encoded = btoa(code);
    const url = `${window.location.origin}${window.location.pathname}?code=${encoded}&lang=${selectedLang.value}`;
    try {
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    } catch { /* silent */ }
  };

  // ── Theme ───────────────────────────────────────────────────────────────────
  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");

  // ── Theme tokens ────────────────────────────────────────────────────────────
  const isDark = theme === "dark";
  const bgColor = isDark ? "bg-[#0a0e1a]" : "bg-gray-50";
  const cardBg = isDark ? "bg-[#0d1117]" : "bg-white";
  const borderColor = isDark ? "border-[#1e2a45]" : "border-gray-200";
  const headerBg = isDark ? "bg-[#0f1623]" : "bg-gray-100";
  const textColor = isDark ? "text-white" : "text-gray-900";
  const textSecondary = isDark ? "text-gray-400" : "text-gray-600";
  const buttonBg = isDark ? "bg-[#151c2e]" : "bg-gray-200";

  const outputColor =
    execStatus === "error" ? "text-red-400" :
    execStatus === "success" ? "text-emerald-400" :
    isDark ? "text-gray-400" : "text-gray-600";

  const availableLanguages = languages.map(l => l.name).join(" · ");

  // ── Shared output panel JSX ─────────────────────────────────────────────────
  const OutputPanel = () => (
    <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden flex flex-col`}>
      <div className={`flex items-center justify-between px-3 sm:px-4 py-2 border-b ${borderColor} ${headerBg} flex-shrink-0`}>
        <div className={`flex items-center gap-2 text-xs ${textSecondary} min-w-0`}>
          <Terminal size={12} className="flex-shrink-0" />
          <span className="truncate">Output</span>
          {execStatus === "success" && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-400 text-[10px] flex-shrink-0">
              <CheckCircle size={9} /> OK
            </span>
          )}
          {execStatus === "error" && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-red-900/40 text-red-400 text-[10px] flex-shrink-0">
              <XCircle size={9} /> Error
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 text-[10px] text-gray-500 flex-shrink-0">
          {execTime && <span>⏱ {execTime}</span>}
          {execMemory && <span>💾 {execMemory}</span>}
        </div>
      </div>

      {selectedProblem ? (
        <div className="h-[400px] sm:h-[500px] overflow-hidden">
          <ProblemDetail problem={selectedProblem} onClose={() => setSelectedProblem(null)} theme={theme} />
        </div>
      ) : (
        <pre className={`p-3 sm:p-4 text-xs sm:text-sm font-mono min-h-[140px] whitespace-pre-wrap overflow-auto ${outputColor}`}>
          {execStatus === "running" ? "⏳  Executing..." : output || "// Run your code to see output here\n// Ctrl+Enter to run quickly"}
        </pre>
      )}
    </div>
  );

  // ── Stdin panel JSX ─────────────────────────────────────────────────────────
  const StdinPanel = () => (
    <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden flex flex-col`}>
      <div className={`px-3 sm:px-4 py-2 border-b ${borderColor} ${headerBg} text-xs ${textSecondary}`}>
        Standard Input (stdin)
      </div>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Provide input for your program..."
        className={`flex-1 bg-transparent p-3 sm:p-4 text-xs sm:text-sm font-mono outline-none resize-none ${textColor} placeholder-gray-600 min-h-[80px]`}
      />
    </div>
  );

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} transition-colors duration-300 pt-16 sm:pt-20 p-3 sm:p-4 md:p-6 font-mono`}>

      {/* ── Header ────────────────────────────────────────────────────────────── */}
      <div className="max-w-full mx-auto mb-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2">
            <Terminal size={18} className="text-indigo-400 flex-shrink-0" />
            <h1 className="text-base sm:text-xl font-bold tracking-tight">Online Compiler</h1>
          </div>
          <div className="flex items-center gap-1.5">
            {/* Shortcuts button */}
            <button
              onClick={() => setShowShortcuts(v => !v)}
              title="Keyboard shortcuts"
              className={`p-2 rounded-lg ${buttonBg} border ${borderColor} hover:border-indigo-500 transition-colors`}
            >
              <Keyboard size={15} />
            </button>
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg ${buttonBg} border ${borderColor} hover:border-indigo-500 transition-colors`}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
        <p className={`${textSecondary} text-[11px]`}>
          Write &amp; execute code — Judge0 + Live Preview · <span className="text-indigo-400">Ctrl+Enter</span> to run
        </p>
      </div>

      {/* ── Shortcuts Modal ───────────────────────────────────────────────────── */}
      {showShortcuts && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className={`${cardBg} border ${borderColor} rounded-2xl p-5 w-full max-w-xs shadow-2xl`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm">Keyboard Shortcuts</h3>
              <button onClick={() => setShowShortcuts(false)} className={`p-1 rounded-lg ${buttonBg}`}><X size={14} /></button>
            </div>
            {[
              ["Ctrl + Enter", "Run code"],
              ["Ctrl + C", "Copy code (in editor)"],
              ["Esc", "Close modals"],
              ["Tab", "Accept inline suggestion"],
            ].map(([key, desc]) => (
              <div key={key} className={`flex items-center justify-between py-2 border-b ${borderColor} last:border-0`}>
                <span className={`text-xs ${textSecondary}`}>{desc}</span>
                <kbd className={`text-[10px] px-2 py-1 rounded-lg ${buttonBg} border ${borderColor} font-mono`}>{key}</kbd>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Toolbar ───────────────────────────────────────────────────────────── */}
      <div className="max-w-full flex flex-wrap gap-2 items-center mb-3">

        {/* Language dropdown */}
        <div className="relative" id="lang-dropdown">
          <button
            onClick={() => setLangDropdownOpen(v => !v)}
            className={`flex items-center gap-2 ${buttonBg} border ${borderColor} hover:border-indigo-500 px-3 py-2 rounded-lg text-xs sm:text-sm transition-colors min-w-[130px] sm:min-w-[160px]`}
          >
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: selectedLang.color }} />
            <span className="truncate">{selectedLang.name}</span>
            <ChevronDown size={13} className="ml-auto text-gray-400 flex-shrink-0" />
          </button>
          {langDropdownOpen && (
            <div className={`absolute top-full mt-1 left-0 ${cardBg} border ${borderColor} rounded-lg overflow-hidden z-50 min-w-[190px] shadow-2xl max-h-72 overflow-y-auto`}>
              {Object.entries(languageGroups).map(([group, langs]) => (
                <div key={group}>
                  <div className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gray-500 ${headerBg} border-b ${borderColor}`}>
                    {group}
                  </div>
                  {langs.map(lang => (
                    <button
                      key={lang.value}
                      onClick={() => handleLanguageChange(lang)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-indigo-500/10 transition-colors ${selectedLang.value === lang.value ? "text-indigo-400" : textColor}`}
                    >
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: lang.color }} />
                      {lang.name}
                      {lang.isWebPreview && (
                        <span className="ml-auto text-[9px] px-1 py-0.5 rounded bg-indigo-500/20 text-indigo-400">preview</span>
                      )}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Run button */}
        <button
          onClick={handleRun}
          disabled={execStatus === "running"}
          className="text-white flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors"
        >
          {execStatus === "running" ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} fill="currentColor" />}
          <span className="hidden xs:inline">{execStatus === "running" ? "Running…" : "Run"}</span>
          <span className="xs:hidden">{execStatus === "running" ? "…" : "Run"}</span>
        </button>

        {/* Font size controls */}
        <div className={`flex items-center gap-1 ${buttonBg} border ${borderColor} rounded-lg px-1 py-1`}>
          <button
            onClick={() => setFontSize(f => Math.max(f - 1, 10))}
            className="p-1 rounded hover:bg-indigo-500/20 transition-colors"
            title="Decrease font size"
          >
            <ZoomOut size={13} />
          </button>
          <span className="text-[10px] w-6 text-center tabular-nums">{fontSize}</span>
          <button
            onClick={() => setFontSize(f => Math.min(f + 1, 22))}
            className="p-1 rounded hover:bg-indigo-500/20 transition-colors"
            title="Increase font size"
          >
            <ZoomIn size={13} />
          </button>
        </div>

        {/* Copy */}
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 ${buttonBg} border ${borderColor} hover:border-gray-500 px-3 py-2 rounded-lg text-xs transition-colors`}
        >
          {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
          <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        </button>

        {/* Share */}
        <button
          onClick={handleShare}
          title="Copy shareable link"
          className={`flex items-center gap-1.5 ${buttonBg} border ${borderColor} hover:border-indigo-500 px-3 py-2 rounded-lg text-xs transition-colors`}
        >
          {shareCopied ? <Check size={13} className="text-emerald-400" /> : <Share2 size={13} />}
          <span className="hidden sm:inline">{shareCopied ? "Copied!" : "Share"}</span>
        </button>

        {/* History */}
        <div className="relative" id="history-panel">
          <button
            onClick={() => setShowHistory(v => !v)}
            className={`flex items-center gap-1.5 ${buttonBg} border ${borderColor} hover:border-indigo-500 px-3 py-2 rounded-lg text-xs transition-colors`}
            title="Code history"
          >
            <History size={13} />
            <span className="hidden sm:inline">History</span>
            {codeHistory.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-indigo-600 text-white text-[9px] flex items-center justify-center">{codeHistory.length}</span>
            )}
          </button>
          {showHistory && (
            <div className={`absolute top-full mt-1 right-0 ${cardBg} border ${borderColor} rounded-xl z-50 w-64 shadow-2xl overflow-hidden`}>
              <div className={`px-3 py-2 border-b ${borderColor} ${headerBg} text-[10px] font-bold uppercase tracking-widest text-gray-500`}>
                Run History
              </div>
              {codeHistory.length === 0 ? (
                <p className={`p-3 text-xs ${textSecondary}`}>No history yet. Run some code!</p>
              ) : (
                codeHistory.map((snap, i) => (
                  <button
                    key={i}
                    onClick={() => { setCode(snap.code); setShowHistory(false); }}
                    className={`w-full text-left px-3 py-2.5 text-xs hover:bg-indigo-500/10 border-b ${borderColor} last:border-0 transition-colors`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-indigo-400 font-medium">{snap.lang}</span>
                      <span className={`${textSecondary} text-[9px]`}>{new Date(snap.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <span className={`${textSecondary} line-clamp-1 font-mono text-[10px]`}>{snap.code.slice(0, 60)}…</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Reset */}
        <button
          onClick={handleClear}
          className={`flex items-center gap-1.5 ${buttonBg} border ${borderColor} hover:border-red-500 hover:text-red-400 px-3 py-2 rounded-lg text-xs transition-colors ml-auto`}
        >
          <Trash2 size={13} />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* ── Mobile Tab Bar ────────────────────────────────────────────────────── */}
      <div className="flex lg:hidden mb-3 gap-2">
        <button
          onClick={() => setMobileTab("editor")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-all border ${
            mobileTab === "editor"
              ? "bg-indigo-600 border-indigo-500 text-white"
              : `${buttonBg} ${borderColor} ${textSecondary}`
          }`}
        >
          <Columns size={13} /> Editor
        </button>
        <button
          onClick={() => setMobileTab("output")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-all border ${
            mobileTab === "output"
              ? "bg-indigo-600 border-indigo-500 text-white"
              : `${buttonBg} ${borderColor} ${textSecondary}`
          }`}
        >
          <LayoutList size={13} /> Output
          {execStatus === "success" && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
          {execStatus === "error" && <span className="w-2 h-2 rounded-full bg-red-400" />}
        </button>
      </div>

      {/* ── Mobile Layout ─────────────────────────────────────────────────────── */}
      <div className="lg:hidden flex flex-col gap-3">
        {mobileTab === "editor" ? (
          <>
            {/* Editor card */}
            <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
              <div className={`flex items-center justify-between px-3 py-2 border-b ${borderColor} ${headerBg}`}>
                <span className={`text-xs ${textSecondary} flex items-center gap-2`}>
                  <span className="w-2 h-2 rounded-full" style={{ background: selectedLang.color }} />
                  {selectedLang.name}
                </span>
                <span className="text-[10px] text-gray-600 hidden sm:block">Tab = accept suggestion</span>
              </div>
              <div ref={editorRef}>
                <Editor
                  height="320px"
                  language={selectedLang.monacoLang}
                  value={code}
                  theme={isDark ? "vs-dark" : "light"}
                  onChange={(val) => setCode(val ?? "")}
                  onMount={handleEditorMount}
                  options={{
                    fontSize, fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                    fontLigatures: true, minimap: { enabled: false },
                    scrollBeyondLastLine: false, lineNumbers: "on",
                    renderLineHighlight: "line", cursorBlinking: "smooth",
                    smoothScrolling: true, tabSize: 2, wordWrap: "on",
                    inlineSuggest: { enabled: true },
                    quickSuggestions: { other: true, comments: false, strings: true },
                    padding: { top: 12, bottom: 12 },
                  }}
                />
              </div>
            </div>
            <StdinPanel />
          </>
        ) : (
          <>
            <OutputPanel />
            {showPreview && webPreview && (
              <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
                <div className={`flex items-center justify-between px-3 py-2 border-b ${borderColor} ${headerBg}`}>
                  <span className={`text-xs ${textSecondary}`}>Live Preview</span>
                  <button onClick={() => setShowPreview(false)} className="text-xs text-gray-500 hover:text-red-400">Close</button>
                </div>
                <iframe srcDoc={webPreview} title="web-preview" className="w-full h-[320px] border-0" sandbox="allow-same-origin allow-scripts allow-popups allow-forms" />
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Desktop Layout ────────────────────────────────────────────────────── */}
      <div className="hidden lg:flex gap-4 items-start">

        {/* Left: Editor */}
        <div style={{ width: `${editorWidth}%` }} className="flex-shrink-0 relative">
          <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
            <div className={`flex items-center justify-between px-4 py-2 border-b ${borderColor} ${headerBg}`}>
              <span className={`text-xs ${textSecondary} flex items-center gap-2`}>
                <span className="w-2 h-2 rounded-full" style={{ background: selectedLang.color }} />
                {selectedLang.name}
              </span>
              <span className="text-[10px] text-gray-600">Tab to accept · Ctrl+Enter to run</span>
            </div>

            <div ref={editorRef}>
              <Editor
                height={`${editorHeight}px`}
                language={selectedLang.monacoLang}
                value={code}
                theme={isDark ? "vs-dark" : "light"}
                onChange={(val) => setCode(val ?? "")}
                onMount={handleEditorMount}
                options={{
                  fontSize, fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontLigatures: true, minimap: { enabled: false },
                  scrollBeyondLastLine: false, lineNumbers: "on",
                  renderLineHighlight: "line", cursorBlinking: "smooth",
                  smoothScrolling: true, tabSize: 2, wordWrap: "on",
                  inlineSuggest: { enabled: true },
                  quickSuggestions: { other: true, comments: false, strings: true },
                  padding: { top: 12, bottom: 12 },
                }}
              />
            </div>

            {/* Bottom resize handle */}
            <div
              onMouseDown={handleResizeVerticalStart}
              className={`flex items-center justify-center h-3 cursor-ns-resize ${headerBg} border-t ${borderColor} hover:bg-indigo-500/20 transition-colors group`}
            >
              <div className="w-10 h-1 rounded-full bg-gray-600 group-hover:bg-indigo-400 transition-colors" />
            </div>
          </div>

          {/* Right resize handle */}
          <div
            onMouseDown={handleResizeHorizontalStart}
            className="absolute top-0 right-0 translate-x-1/2 h-full w-3 cursor-ew-resize z-10 flex items-center justify-center group"
          >
            <div className="w-1 h-16 rounded-full bg-gray-600 group-hover:bg-indigo-400 transition-colors" />
          </div>

          {/* Output + stdin below editor when problem selected */}
          {selectedProblem && (
            <div className="mt-3 flex flex-col gap-3">
              <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
                <div className={`flex items-center justify-between px-4 py-2 border-b ${borderColor} ${headerBg}`}>
                  <div className={`flex items-center gap-2 text-xs ${textSecondary}`}>
                    <Terminal size={12} />
                    Your Output
                    {execStatus === "success" && <span className="px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-400 text-[10px]">Success</span>}
                    {execStatus === "error" && <span className="px-2 py-0.5 rounded bg-red-900/40 text-red-400 text-[10px]">Error</span>}
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-gray-500">
                    {execTime && <span>⏱ {execTime}</span>}
                    {execMemory && <span>💾 {execMemory}</span>}
                  </div>
                </div>
                <pre className={`p-4 text-sm font-mono min-h-[100px] whitespace-pre-wrap ${outputColor}`}>
                  {execStatus === "running" ? "⏳  Executing..." : output || "// Run your code to see output here"}
                </pre>
              </div>
              <StdinPanel />
            </div>
          )}
        </div>

        {/* Right: Output + stdin / Problem */}
        <div className="flex-1 min-w-0 flex flex-col gap-3">
          {!selectedProblem && <StdinPanel />}
          <OutputPanel />

          {/* Web preview */}
          {showPreview && webPreview && (
            <div className={`${cardBg} border ${borderColor} rounded-xl overflow-hidden`}>
              <div className={`flex items-center justify-between px-4 py-2 border-b ${borderColor} ${headerBg}`}>
                <span className={`flex items-center gap-2 text-xs ${textSecondary}`}><Terminal size={12} />Live Preview</span>
                <button onClick={() => setShowPreview(false)} className="text-xs text-gray-500 hover:text-red-400">Close</button>
              </div>
              <iframe srcDoc={webPreview} title="web-preview" className="w-full h-[500px] border-0" sandbox="allow-same-origin allow-scripts allow-popups allow-forms" />
            </div>
          )}
        </div>
      </div>

      {/* ── LeetCode Panel ─────────────────────────────────────────────────────── */}
      <div id="leetcode-section" className="mt-4">
        <LeetCodePanel
          theme={theme}
          onSolveInCompiler={(code) => {
            setCode(code);
            setTimeout(() => {
              editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
              setMobileTab("editor");
            }, 100);
          }}
          onProblemSelect={(problem) => setSelectedProblem(problem)}
        />
      </div>

      {/* ── Footer ────────────────────────────────────────────────────────────── */}
      <div className={`mt-6 p-3 sm:p-4 ${cardBg} border ${borderColor} rounded-xl`}>
        <h3 className={`text-[10px] font-semibold mb-2 ${textSecondary} uppercase tracking-wider`}>
          Available Languages
        </h3>
        <p className={`text-[10px] sm:text-xs ${textColor} leading-relaxed`}>{availableLanguages}</p>
        <p className={`text-[10px] mt-2 ${textSecondary}`}>
          ⚡ React &amp; HTML/CSS/JS run directly in browser · 🔗 Share button copies a permalink · ⌨️ Ctrl+Enter to run
        </p>
      </div>
    </div>
  );
};

// ─── Snippets ─────────────────────────────────────────────────────────────────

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
    ],
    python: [
      ["def ", "function_name(args):\n    pass"],
      ["for ", "i in range(10):\n    print(i)"],
      ["if ", "condition:\n    pass"],
      ["class ", "MyClass:\n    def __init__(self):\n        pass"],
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
    ],
    go: [
      ["func ", "main() {\n    fmt.Println(\"Hello!\")\n}"],
      ["fmt.Println(", ")"],
      ["for i := 0", "; i < n; i++ {\n    \n}"],
      ["if ", "err != nil {\n    log.Fatal(err)\n}"],
    ],
    java: [
      ["public static void ", "main(String[] args) {\n    \n}"],
      ["System.out.println(", ");"],
      ["for (int i = 0", "; i < n; i++) {\n    \n}"],
    ],
    kotlin: [
      ["fun ", "main() {\n    println(\"Hello!\")\n}"],
      ["println(", ")"],
      ["val ", "name = \"\""],
      ["var ", "count = 0"],
      ["data class ", "User(val name: String, val age: Int)"],
    ],
    csharp: [
      ["Console.WriteLine(", ");"],
      ["static void ", "Main(string[] args) {\n    \n}"],
      ["for (int i = 0", "; i < n; i++) {\n    \n}"],
      ["class ", "MyClass {\n    \n}"],
    ],
  };

  const langSnippets = suggestions[lang] ?? [];
  for (const [trigger, completion] of langSnippets) {
    if (line.endsWith(trigger.trim())) return [completion];
  }
  return [];
}

export default CompilerPage;