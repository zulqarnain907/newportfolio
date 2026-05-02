// 2DArrayPage.tsx
import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  CheckCircle,
  ArrowRight,
  Copy,
  Check,
  Grid,
  Layers,
  Zap,
} from "lucide-react";

const TwoDArrayPage = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [activeCell, setActiveCell] = useState<{ r: number; c: number } | null>(null);
  const [traversalStep, setTraversalStep] = useState<number>(-1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [jagged, setJagged] = useState(false);

  const matrix = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
  ];

  const jaggedMatrix = [[1, 2], [3, 4, 5], [6]];

  const traversalOrder: { r: number; c: number }[] = [];
  for (let r = 0; r < matrix.length; r++)
    for (let c = 0; c < matrix[r].length; c++)
      traversalOrder.push({ r, c });

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const runTraversal = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTraversalStep(-1);
    traversalOrder.forEach((_, i) => {
      setTimeout(() => {
        setTraversalStep(i);
        if (i === traversalOrder.length - 1) {
          setTimeout(() => { setTraversalStep(-1); setIsAnimating(false); }, 800);
        }
      }, i * 220);
    });
  };

  type Token = { text: string; color: string };
  const CodeLine = ({ tokens }: { tokens: Token[] }) => (
    <div className="leading-7">
      {tokens.map((t, i) => <span key={i} className={t.color}>{t.text}</span>)}
    </div>
  );

  const kw    = "text-violet-400 font-semibold";
  const type  = "text-cyan-400";
  const fn    = "text-amber-300";
  const num   = "text-emerald-400";
  const cm    = "text-slate-500 italic";
  const str   = "text-orange-300";
  const plain = "text-slate-200";

  const ExampleShell = ({
    id, code, children, label = "Example", accentColor = "border-violet-500",
  }: {
    id: string; code: string; children: React.ReactNode;
    label?: string; accentColor?: string;
  }) => (
    <div className="my-6 rounded-2xl overflow-hidden border border-slate-700 shadow-xl shadow-black/20">
      <div className="bg-slate-800 px-5 py-3 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs font-semibold text-slate-400 font-mono">{label}</span>
        </div>
        <button
          onClick={() => copyCode(code, id)}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2 py-1 rounded-md hover:bg-slate-700"
        >
          {copied === id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied === id ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className={`bg-[#0d1117] p-5 border-l-4 ${accentColor} overflow-x-auto`}>
        <pre className="text-sm font-mono">{children}</pre>
      </div>
      <div className="bg-slate-800 px-5 py-3 border-t border-slate-700">
        <button className="flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors">
          <Play className="w-4 h-4" />
          Try it Yourself »
        </button>
      </div>
    </div>
  );

  const rowColors = [
    { bg: "bg-violet-900/40", border: "border-violet-500/60", text: "text-violet-300", active: "bg-violet-500 border-violet-400 text-white scale-110 shadow-lg shadow-violet-500/30" },
    { bg: "bg-cyan-900/40", border: "border-cyan-500/60", text: "text-cyan-300", active: "bg-cyan-500 border-cyan-400 text-white scale-110 shadow-lg shadow-cyan-500/30" },
    { bg: "bg-amber-900/40", border: "border-amber-500/60", text: "text-amber-300", active: "bg-amber-500 border-amber-400 text-white scale-110 shadow-lg shadow-amber-500/30" },
  ];

  return (
    <div className="mt-24 bg-slate-950 min-h-screen">
      <div className="mt-12 flex relative">
        <main className="flex-1 w-full min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-6 flex-wrap">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-4 h-4" />
              <span>DSA with Java</span>
              <ChevronRight className="w-4 h-4" />
              <span>Arrays</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-slate-200 font-medium">2D Arrays</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8 gap-3 flex-wrap">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white transition-all text-sm font-semibold font-mono">
                <ChevronLeft className="w-4 h-4" />
                Memory Representation
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 border border-violet-500 text-white hover:bg-violet-500 transition-all text-sm font-semibold font-mono">
                Matrix Problems
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <article className="prose prose-invert max-w-none">

              {/* Hero Banner */}
              <div className="relative rounded-3xl overflow-hidden mb-10">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-900 via-slate-900 to-cyan-900" />
                <div className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(139,92,246,0.5) 39px, rgba(139,92,246,0.5) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(139,92,246,0.5) 39px, rgba(139,92,246,0.5) 40px)" }} />
                <div className="relative p-8 sm:p-10">
                  <div className="inline-flex items-center gap-2 bg-violet-500/20 border border-violet-500/40 text-violet-300 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5">
                    <Grid className="w-3.5 h-3.5" />
                    DSA Series — Arrays • Chapter 3
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-black mb-4 text-white leading-tight">
                    2D Arrays
                  </h1>
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed m-0 max-w-2xl">
                    Grids, matrices, tables — they're everywhere in DSA problems.
                    Master <strong className="text-white">2D arrays</strong> and you unlock
                    dynamic programming, graph traversal, and image processing.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {["O(1) Access", "Row × Col", "Nested Loops", "Jagged Arrays"].map(tag => (
                      <span key={tag} className="bg-white/10 border border-white/20 text-white/80 text-xs font-semibold px-3 py-1 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Concept Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                {[
                  { icon: <Grid className="w-5 h-5" />, title: "What is a 2D Array?", desc: "A table with rows and columns — an array of arrays", color: "from-violet-500/20 to-violet-500/5 border-violet-500/40 text-violet-300" },
                  { icon: <Layers className="w-5 h-5" />, title: "How it's stored", desc: "Each row is a separate array object on the heap", color: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/40 text-cyan-300" },
                  { icon: <Zap className="w-5 h-5" />, title: "Access Time", desc: "O(1) per element using matrix[row][col]", color: "from-amber-500/20 to-amber-500/5 border-amber-500/40 text-amber-300" },
                ].map(card => (
                  <div key={card.title} className={`bg-gradient-to-br ${card.color} border rounded-2xl p-5`}>
                    <div className={`mb-3 ${card.color.split(" ").pop()}`}>{card.icon}</div>
                    <h3 className="font-bold text-white text-sm mb-1">{card.title}</h3>
                    <p className="text-slate-400 text-xs m-0">{card.desc}</p>
                  </div>
                ))}
              </div>

              {/* Section 1: Declaration */}
              <section className="mb-12">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-violet-500 text-white font-black text-sm">1</span>
                  <h2 className="text-2xl font-bold text-white m-0">Declaring & Initializing 2D Arrays</h2>
                </div>
                <p className="text-slate-400 leading-relaxed mb-5">
                  There are three ways to create a 2D array in Java. Each has its use case:
                </p>

                <div className="grid sm:grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Static Init", desc: "Values known at compile time", badge: "Most Common", badgeColor: "bg-violet-500/20 text-violet-300 border-violet-500/30" },
                    { label: "Dynamic Alloc", desc: "Size known, fill values later", badge: "Flexible", badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30" },
                    { label: "Jagged Array", desc: "Rows can have different lengths", badge: "Advanced", badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
                  ].map(m => (
                    <div key={m.label} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4">
                      <span className={`text-xs font-bold border px-2 py-0.5 rounded-full ${m.badgeColor}`}>{m.badge}</span>
                      <h4 className="text-white font-bold mt-2 mb-1 text-sm">{m.label}</h4>
                      <p className="text-slate-500 text-xs m-0">{m.desc}</p>
                    </div>
                  ))}
                </div>

                <ExampleShell id="decl" label="Declaration_Methods.java" accentColor="border-violet-500"
                  code={`public class Declaration {\n    public static void main(String[] args) {\n        // Method 1: Static initialization\n        int[][] matrix = {\n            {1, 2, 3},\n            {4, 5, 6},\n            {7, 8, 9}\n        };\n\n        // Method 2: Dynamic allocation (3 rows, 4 cols)\n        int[][] grid = new int[3][4];\n        grid[0][0] = 10;\n        grid[1][2] = 99;\n\n        // Method 3: Jagged array (rows with different lengths)\n        int[][] jagged = new int[3][];\n        jagged[0] = new int[]{1, 2};\n        jagged[1] = new int[]{3, 4, 5};\n        jagged[2] = new int[]{6};\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "Declaration {", color: plain }]} />
                  <CodeLine tokens={[{ text: "  ", color: plain }, { text: "public static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// Method 1: Static initialization", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int", color: type }, { text: "[][] matrix = {", color: plain }]} />
                  <CodeLine tokens={[{ text: "      { ", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: ", ", color: plain }, { text: "3", color: num }, { text: " }, ", color: plain }, { text: "// row 0", color: cm }]} />
                  <CodeLine tokens={[{ text: "      { ", color: plain }, { text: "4", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: ", ", color: plain }, { text: "6", color: num }, { text: " }, ", color: plain }, { text: "// row 1", color: cm }]} />
                  <CodeLine tokens={[{ text: "      { ", color: plain }, { text: "7", color: num }, { text: ", ", color: plain }, { text: "8", color: num }, { text: ", ", color: plain }, { text: "9", color: num }, { text: " }  ", color: plain }, { text: "// row 2", color: cm }]} />
                  <CodeLine tokens={[{ text: "    };", color: plain }]} />
                  <div className="mt-3" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// Method 2: Dynamic allocation", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int", color: type }, { text: "[][] grid = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[3][4];", color: plain }]} />
                  <CodeLine tokens={[{ text: "    grid[", color: plain }, { text: "0", color: num }, { text: "][", color: plain }, { text: "0", color: num }, { text: "] = ", color: plain }, { text: "10", color: num }, { text: ";", color: plain }]} />
                  <div className="mt-3" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// Method 3: Jagged array", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int", color: type }, { text: "[][] jagged = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[3][];", color: plain }]} />
                  <CodeLine tokens={[{ text: "    jagged[", color: plain }, { text: "0", color: num }, { text: "] = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[]{ ", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: " };", color: plain }]} />
                  <CodeLine tokens={[{ text: "    jagged[", color: plain }, { text: "1", color: num }, { text: "] = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[]{ ", color: plain }, { text: "3", color: num }, { text: ", ", color: plain }, { text: "4", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: " };", color: plain }]} />
                  <CodeLine tokens={[{ text: "    jagged[", color: plain }, { text: "2", color: num }, { text: "] = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[]{ ", color: plain }, { text: "6", color: num }, { text: " };", color: plain }]} />
                  <CodeLine tokens={[{ text: "  }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Section 2: Interactive Matrix */}
              <section className="mb-12">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-cyan-500 text-white font-black text-sm">2</span>
                  <h2 className="text-2xl font-bold text-white m-0">Interactive Matrix — Click to Explore</h2>
                </div>
                <p className="text-slate-400 leading-relaxed mb-6">
                  This is a <strong className="text-white">3×4 matrix</strong> (3 rows, 4 columns).
                  Click any cell to see its index and memory offset. Hit <strong className="text-white">Animate Traversal</strong> to watch nested loops in action.
                </p>

                <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
                  {/* Matrix Grid */}
                  <div className="overflow-x-auto mb-6">
                    <div className="inline-block min-w-max">
                      {/* Col headers */}
                      <div className="flex gap-2 mb-2 ml-12">
                        {[0,1,2,3].map(c => (
                          <div key={c} className="w-16 text-center text-xs font-bold text-slate-500 font-mono">col {c}</div>
                        ))}
                      </div>
                      {matrix.map((row, r) => (
                        <div key={r} className="flex items-center gap-2 mb-2">
                          <div className="w-10 text-right text-xs font-bold text-slate-500 font-mono pr-2">row {r}</div>
                          {row.map((val, c) => {
                            const isActive = activeCell?.r === r && activeCell?.c === c;
                            const isTraversed = traversalStep >= 0 && traversalOrder[traversalStep]?.r === r && traversalOrder[traversalStep]?.c === c;
                            const isPast = traversalStep > traversalOrder.findIndex(x => x.r === r && x.c === c) && traversalStep >= 0;
                            const rc = rowColors[r];
                            return (
                              <button
                                key={c}
                                onClick={() => setActiveCell(isActive ? null : { r, c })}
                                className={`w-16 h-14 rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-200 font-mono cursor-pointer
                                  ${isTraversed ? rc.active :
                                    isPast ? `${rc.bg} ${rc.border} opacity-60` :
                                    isActive ? rc.active :
                                    `${rc.bg} ${rc.border} hover:scale-105`}`}
                              >
                                <span className={`text-xl font-black ${isTraversed || isActive ? "text-white" : rc.text}`}>{val}</span>
                                <span className="text-xs text-slate-500 font-mono">[{r}][{c}]</span>
                              </button>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active cell info */}
                  {activeCell && (
                    <div className="bg-slate-800 border border-violet-500/40 rounded-xl p-4 mb-4 font-mono text-sm">
                      <div className="text-violet-400 font-bold mb-2">📍 matrix[{activeCell.r}][{activeCell.c}] = {matrix[activeCell.r][activeCell.c]}</div>
                      <div className="text-slate-400 text-xs space-y-1">
                        <div>→ Row index: <span className="text-white">{activeCell.r}</span> (of 0–2)</div>
                        <div>→ Column index: <span className="text-white">{activeCell.c}</span> (of 0–3)</div>
                        <div>→ Linear offset: <span className="text-white">{activeCell.r * 4 + activeCell.c}</span> ({activeCell.r} × 4 cols + {activeCell.c})</div>
                        <div>→ Traversal order: <span className="text-white">element #{activeCell.r * 4 + activeCell.c + 1}</span> of {traversalOrder.length}</div>
                      </div>
                    </div>
                  )}

                  {/* Animate button */}
                  <button
                    onClick={runTraversal}
                    disabled={isAnimating}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all
                      ${isAnimating
                        ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                        : "bg-violet-600 hover:bg-violet-500 text-white cursor-pointer"}`}
                  >
                    <Play className="w-4 h-4" />
                    {isAnimating ? "Animating row-by-row..." : "▶  Animate Row-Major Traversal"}
                  </button>
                </div>

                <div className="mt-4 bg-cyan-950/50 border border-cyan-500/30 rounded-xl p-4">
                  <p className="text-sm text-slate-300 m-0">
                    <strong className="text-cyan-400">🔵 Row-Major Order:</strong> The animation shows how nested loops visit elements — outer loop rows, inner loop columns. This is the most common traversal pattern in DSA.
                  </p>
                </div>
              </section>

              {/* Section 3: Traversal Patterns */}
              <section className="mb-12">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-amber-500 text-white font-black text-sm">3</span>
                  <h2 className="text-2xl font-bold text-white m-0">Traversal Patterns</h2>
                </div>
                <p className="text-slate-400 leading-relaxed mb-6">
                  There are multiple ways to traverse a 2D array. Each pattern is used in specific problem types:
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {[
                    { title: "Row-Major (Standard)", icon: "→", desc: "Visit all cols in row 0, then all in row 1, etc.", use: "Most problems, printing, searching", color: "border-violet-500/40 text-violet-400" },
                    { title: "Column-Major", icon: "↓", desc: "Visit all rows in col 0, then all in col 1, etc.", use: "Matrix rotation, transpose", color: "border-cyan-500/40 text-cyan-400" },
                    { title: "Diagonal", icon: "↘", desc: "Visit elements where row == col", use: "Identity matrix, trace", color: "border-amber-500/40 text-amber-400" },
                    { title: "Spiral", icon: "🌀", desc: "Clockwise from outermost to inner shell", use: "Classic interview problem", color: "border-pink-500/40 text-pink-400" },
                  ].map(p => (
                    <div key={p.title} className={`bg-slate-800/50 border ${p.color} rounded-2xl p-5`}>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{p.icon}</span>
                        <h4 className={`font-bold text-sm ${p.color.split(" ").pop()}`}>{p.title}</h4>
                      </div>
                      <p className="text-slate-400 text-xs mb-2 m-0">{p.desc}</p>
                      <span className="text-xs bg-slate-700 text-slate-400 px-2 py-0.5 rounded-full">Used in: {p.use}</span>
                    </div>
                  ))}
                </div>

                <ExampleShell id="traversal" label="TraversalPatterns.java" accentColor="border-amber-500"
                  code={`public class Traversal {\n    public static void main(String[] args) {\n        int[][] m = {{1,2,3},{4,5,6},{7,8,9}};\n        int rows = m.length;       // 3\n        int cols = m[0].length;    // 3\n\n        // 1. Row-Major Traversal\n        for (int i = 0; i < rows; i++)\n            for (int j = 0; j < cols; j++)\n                System.out.print(m[i][j] + " ");\n\n        // 2. Column-Major Traversal\n        for (int j = 0; j < cols; j++)\n            for (int i = 0; i < rows; i++)\n                System.out.print(m[i][j] + " ");\n\n        // 3. Diagonal elements\n        for (int i = 0; i < rows; i++)\n            System.out.print(m[i][i] + " "); // 1 5 9\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "Traversal {", color: plain }]} />
                  <CodeLine tokens={[{ text: "  ", color: plain }, { text: "public static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int", color: type }, { text: "[][] m = {{ ", color: plain }, { text: "1", color: num }, { text: ",", color: plain }, { text: "2", color: num }, { text: ",", color: plain }, { text: "3", color: num }, { text: " },{ ", color: plain }, { text: "4", color: num }, { text: ",", color: plain }, { text: "5", color: num }, { text: ",", color: plain }, { text: "6", color: num }, { text: " },{ ", color: plain }, { text: "7", color: num }, { text: ",", color: plain }, { text: "8", color: num }, { text: ",", color: plain }, { text: "9", color: num }, { text: " }};", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int ", color: type }, { text: "rows = m.length;", color: plain }, { text: "       // 3", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int ", color: type }, { text: "cols = m[", color: plain }, { text: "0", color: num }, { text: "].length;", color: plain }, { text: "    // 3", color: cm }]} />
                  <div className="mt-3" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// 1. Row-Major Traversal", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < rows; i++)", color: plain }]} />
                  <CodeLine tokens={[{ text: "      ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "j = ", color: plain }, { text: "0", color: num }, { text: "; j < cols; j++)", color: plain }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "print", color: fn }, { text: "(m[i][j] + ", color: plain }, { text: '" "', color: str }, { text: ");", color: plain }]} />
                  <div className="mt-3" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// 2. Column-Major Traversal", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "j = ", color: plain }, { text: "0", color: num }, { text: "; j < cols; j++)", color: plain }]} />
                  <CodeLine tokens={[{ text: "      ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < rows; i++)", color: plain }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "print", color: fn }, { text: "(m[i][j] + ", color: plain }, { text: '" "', color: str }, { text: ");", color: plain }]} />
                  <div className="mt-3" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// 3. Diagonal elements", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < rows; i++)", color: plain }]} />
                  <CodeLine tokens={[{ text: "      System.out.", color: plain }, { text: "print", color: fn }, { text: "(m[i][i] + ", color: plain }, { text: '" "', color: str }, { text: "); ", color: plain }, { text: "// 1 5 9", color: cm }]} />
                  <CodeLine tokens={[{ text: "  }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Section 4: Jagged Arrays */}
              <section className="mb-12">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-pink-500 text-white font-black text-sm">4</span>
                  <h2 className="text-2xl font-bold text-white m-0">Jagged Arrays — Variable Row Lengths</h2>
                </div>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Unlike regular 2D arrays, <strong className="text-white">jagged arrays</strong> allow each row to have a different length.
                  This saves memory when data is naturally uneven.
                </p>

                {/* Jagged visual */}
                <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest m-0">Toggle View</p>
                    <button
                      onClick={() => setJagged(!jagged)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${jagged ? "bg-pink-500" : "bg-slate-600"}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${jagged ? "translate-x-7" : "translate-x-1"}`} />
                    </button>
                    <span className="text-sm text-slate-400">{jagged ? "Jagged Array" : "Regular 3×3"}</span>
                  </div>
                  <div className="space-y-2">
                    {(jagged ? jaggedMatrix : [[1,2,3],[4,5,6],[7,8,9]]).map((row, r) => (
                      <div key={r} className="flex items-center gap-2">
                        <span className="text-xs font-mono text-slate-500 w-16">row {r}:</span>
                        <div className="flex gap-1.5">
                          {row.map((val, c) => (
                            <div key={c} className={`w-12 h-10 rounded-lg border-2 flex flex-col items-center justify-center text-xs font-mono transition-all
                              ${r === 0 ? "bg-violet-900/50 border-violet-500/60 text-violet-300" :
                                r === 1 ? "bg-pink-900/50 border-pink-500/60 text-pink-300" :
                                "bg-amber-900/50 border-amber-500/60 text-amber-300"}`}>
                              <span className="font-bold">{val}</span>
                              <span className="text-slate-500">[{r}][{c}]</span>
                            </div>
                          ))}
                          {jagged && (
                            <div className="flex items-center text-xs text-slate-600 font-mono ml-1">
                              length={row.length}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  {jagged && (
                    <div className="mt-4 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
                      ⚠️ Always use <code className="font-mono">matrix[i].length</code> (not a fixed column count) when iterating jagged arrays!
                    </div>
                  )}
                </div>

                <ExampleShell id="jagged" label="JaggedArray.java" accentColor="border-pink-500"
                  code={`public class JaggedArray {\n    public static void main(String[] args) {\n        int[][] jagged = new int[3][];\n        jagged[0] = new int[]{1, 2};       // 2 elements\n        jagged[1] = new int[]{3, 4, 5};    // 3 elements\n        jagged[2] = new int[]{6};          // 1 element\n\n        // MUST use jagged[i].length for inner loop!\n        for (int i = 0; i < jagged.length; i++) {\n            for (int j = 0; j < jagged[i].length; j++) {\n                System.out.print(jagged[i][j] + " ");\n            }\n            System.out.println();\n        }\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "JaggedArray {", color: plain }]} />
                  <CodeLine tokens={[{ text: "  ", color: plain }, { text: "public static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int", color: type }, { text: "[][] jagged = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[3][];", color: plain }]} />
                  <CodeLine tokens={[{ text: "    jagged[", color: plain }, { text: "0", color: num }, { text: "] = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[]{ ", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: " };     ", color: plain }, { text: "// 2 elements", color: cm }]} />
                  <CodeLine tokens={[{ text: "    jagged[", color: plain }, { text: "1", color: num }, { text: "] = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[]{ ", color: plain }, { text: "3", color: num }, { text: ", ", color: plain }, { text: "4", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: " };  ", color: plain }, { text: "// 3 elements", color: cm }]} />
                  <CodeLine tokens={[{ text: "    jagged[", color: plain }, { text: "2", color: num }, { text: "] = ", color: plain }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[]{ ", color: plain }, { text: "6", color: num }, { text: " };         ", color: plain }, { text: "// 1 element", color: cm }]} />
                  <div className="mt-3" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// MUST use jagged[i].length for inner loop!", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < jagged.length; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "      ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "j = ", color: plain }, { text: "0", color: num }, { text: "; j < jagged[i].length; j++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "print", color: fn }, { text: "(jagged[i][j] + ", color: plain }, { text: '" "', color: str }, { text: ");", color: plain }]} />
                  <CodeLine tokens={[{ text: "      }", color: plain }]} />
                  <CodeLine tokens={[{ text: "      System.out.", color: plain }, { text: "println", color: fn }, { text: "();", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "  }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Section 5: Time & Space Complexity */}
              <section className="mb-12">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-500 text-white font-black text-sm">5</span>
                  <h2 className="text-2xl font-bold text-white m-0">Time & Space Complexity</h2>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-slate-700 shadow-xl">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-800 border-b border-slate-700">
                        {["Operation", "Time", "Space", "Notes"].map(h => (
                          <th key={h} className="text-left px-5 py-4 font-bold text-slate-300">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { op: "Access matrix[r][c]", time: "O(1)", space: "O(1)", note: "Direct formula: baseAddr + r×cols + c", tc: "text-emerald-400" },
                        { op: "Search (unsorted)", time: "O(R×C)", space: "O(1)", note: "Must visit every cell in worst case", tc: "text-amber-400" },
                        { op: "Full Traversal", time: "O(R×C)", space: "O(1)", note: "Visit all R×C elements once", tc: "text-amber-400" },
                        { op: "Copy Matrix", time: "O(R×C)", space: "O(R×C)", note: "Must copy all elements + new allocation", tc: "text-red-400" },
                        { op: "Transpose", time: "O(R×C)", space: "O(R×C)", note: "In-place for square matrices: O(1) space", tc: "text-amber-400" },
                        { op: "Row Sum", time: "O(C)", space: "O(1)", note: "Single row traversal only", tc: "text-emerald-400" },
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-slate-900" : "bg-slate-800/50"}>
                          <td className="px-5 py-3 font-mono text-slate-300 text-xs">{row.op}</td>
                          <td className={`px-5 py-3 font-bold font-mono ${row.tc}`}>{row.time}</td>
                          <td className="px-5 py-3 font-bold font-mono text-cyan-400">{row.space}</td>
                          <td className="px-5 py-3 text-slate-500 text-xs">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Did You Know */}
              <section className="mb-8">
                <div className="bg-emerald-950/50 border border-emerald-500/30 rounded-2xl p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center text-white">
                    <CheckCircle className="w-5 h-5 text-emerald-400 mr-2" />
                    Key Takeaways
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      "matrix.length gives the number of rows; matrix[0].length gives columns.",
                      "Java 2D arrays are arrays of references — each row is an independent object on the heap.",
                      "Jagged arrays must use matrix[i].length in inner loop, never a fixed column count.",
                      "For square matrices, O(n²) traversal is unavoidable — there's no shortcut without extra structure.",
                      "Row-major order is cache-friendly in most JVM implementations — prefer i,j over j,i loops.",
                      "Arrays.deepToString(matrix) prints a 2D array in one line — great for debugging.",
                    ].map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Bottom Nav */}
              <div className="flex justify-between items-center pt-6 border-t border-slate-800">
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white transition-all font-mono font-semibold text-sm">
                  <ChevronLeft className="w-4 h-4" />
                  Memory Representation
                </button>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 border border-violet-500 text-white hover:bg-violet-500 transition-all font-mono font-semibold text-sm">
                  Matrix Problems
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Practice Cards */}
              <div className="mt-10 grid sm:grid-cols-2 gap-5">
                <div className="bg-slate-800/50 border border-slate-700 hover:border-violet-500/50 rounded-2xl p-6 transition-all group">
                  <div className="flex items-center mb-4">
                    <div className="w-11 h-11 bg-violet-500/20 border border-violet-500/40 rounded-xl flex items-center justify-center mr-4">
                      <Play className="w-5 h-5 text-violet-400" />
                    </div>
                    <h3 className="font-bold text-white">Practice in Java Compiler</h3>
                  </div>
                  <p className="text-sm text-slate-400 mb-4">
                    Try printing the transpose of a 3×3 matrix, or find the sum of each row and column.
                  </p>
                  <button className="flex items-center gap-2 w-full justify-center py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all">
                    Open Compiler <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 rounded-2xl p-6 transition-all group">
                  <div className="flex items-center mb-4">
                    <div className="w-11 h-11 bg-cyan-500/20 border border-cyan-500/40 rounded-xl flex items-center justify-center mr-4">
                      <Grid className="w-5 h-5 text-cyan-400" />
                    </div>
                    <h3 className="font-bold text-white">Next: Matrix Problems</h3>
                  </div>
                  <p className="text-sm text-slate-400 mb-4">
                    Apply 2D array knowledge to classic DSA problems: rotate matrix, spiral order, set zeros.
                  </p>
                  <button className="flex items-center gap-2 w-full justify-center py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold transition-all">
                    Start Matrix Problems <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </article>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TwoDArrayPage;