// MatrixProblemPage.tsx
import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  Copy,
  Check,
  Trophy,
  Target,
  Zap,
  BookOpen,
  RotateCcw,
  Search,
  GitBranch,
} from "lucide-react";

const MatrixProblemPage = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [rotateStep, setRotateStep] = useState(0);
  const [spiralStep, setSpiralStep] = useState(0);
  const [activeProb, setActiveProb] = useState(0);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  type Token = { text: string; color: string };
  const CodeLine = ({ tokens }: { tokens: Token[] }) => (
    <div>
      {tokens.map((t, i) => (
        <span key={i} className={t.color}>{t.text}</span>
      ))}
    </div>
  );

  const kw    = "text-violet-400 font-semibold";
  const type  = "text-cyan-400";
  const fn    = "text-yellow-400";
  const num   = "text-orange-400";
  const cm    = "text-slate-500 italic";
  const plain = "text-slate-200";

  const CopyButton = ({ code, id }: { code: string; id: string }) => (
    <button
      onClick={() => copyCode(code, id)}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white text-xs font-medium transition-all"
    >
      {copied === id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
      {copied === id ? "Copied!" : "Copy"}
    </button>
  );

  interface CodeShellProps {
    id: string;
    code: string;
    children: React.ReactNode;
    label?: string;
    output?: string;
  }

  const CodeShell = ({ id, code, children, label = "Solution.java", output }: CodeShellProps) => (
    <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-xl shadow-black/20">
      <div className="bg-slate-800 px-5 py-3 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <span className="text-sm font-mono text-slate-400">{label}</span>
        </div>
        <CopyButton code={code} id={id} />
      </div>
      <div className="bg-slate-900 p-5 overflow-x-auto">
        <pre className="text-sm font-mono leading-7">{children}</pre>
      </div>
      {output && (
        <div className="bg-slate-950 border-t border-slate-700 px-5 py-3">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Output</p>
          <pre className="text-sm font-mono text-emerald-400">{output}</pre>
        </div>
      )}
      <div className="bg-slate-800 px-5 py-3 border-t border-slate-700">
        <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold rounded-lg transition-all active:scale-95">
          <Play className="w-4 h-4" />
          Try it Yourself »
        </button>
      </div>
    </div>
  );

  // ─── Problem 1: Rotate 90° ────────────────────────────────────────────────
  const originalMatrix = [[1,2,3],[4,5,6],[7,8,9]];
  const transposedMatrix = [[1,4,7],[2,5,8],[3,6,9]];
  const rotatedMatrix = [[7,4,1],[8,5,2],[9,6,3]];
  const rotateSteps = [
    { label: "Original", matrix: originalMatrix, desc: "Start: our 3×3 matrix" },
    { label: "Step 1: Transpose", matrix: transposedMatrix, desc: "Swap grid[i][j] ↔ grid[j][i] across the main diagonal" },
    { label: "Step 2: Reverse rows", matrix: rotatedMatrix, desc: "Reverse each row → 90° clockwise rotation complete!" },
  ];

  // ─── Problem 2: Spiral Order ──────────────────────────────────────────────
  const spiralMatrix = [[1,2,3],[4,5,6],[7,8,9]];
  const spiralOrder = [1,2,3,6,9,8,7,4,5];
  const spiralCoords = [
    [0,0],[0,1],[0,2],   // top row →
    [1,2],[2,2],         // right col ↓
    [2,1],[2,0],         // bottom row ←
    [1,0],               // left col ↑
    [1,1],               // center
  ];
  const spiralLabels = ["→","→","→","↓","↓","←","←","↑","·"];

  // ─── Problem 3: Search in sorted matrix ──────────────────────────────────
  const searchMatrix = [[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]];
  const [searchTarget] = useState(5);
  const searchSteps = [
    { r: 0, c: 3, action: "Start top-right corner. 11 > 5 → go left" },
    { r: 0, c: 2, action: "7 > 5 → go left" },
    { r: 0, c: 1, action: "4 < 5 → go down" },
    { r: 1, c: 1, action: "5 == 5 → FOUND! ✓" },
  ];
  const [searchStepIdx, setSearchStepIdx] = useState(0);

  // ─── Problem tabs ─────────────────────────────────────────────────────────
  const problems = [
    { id: 0, icon: RotateCcw, label: "Rotate 90°",           diff: "Medium",  diffColor: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30" },
    { id: 1, icon: GitBranch, label: "Spiral Order",         diff: "Medium",  diffColor: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30" },
    { id: 2, icon: Search,    label: "Search Sorted Matrix", diff: "Medium",  diffColor: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30" },
    { id: 3, icon: Zap,       label: "Set Matrix Zeroes",    diff: "Medium",  diffColor: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30" },
  ];

//   const rowColors = [
//     { cell: "bg-violet-500/20 border-violet-500/50 text-violet-200", accent: "bg-violet-500" },
//     { cell: "bg-cyan-500/20 border-cyan-500/50 text-cyan-200", accent: "bg-cyan-500" },
//     { cell: "bg-orange-500/20 border-orange-500/50 text-orange-200", accent: "bg-orange-500" },
//   ];

  const MatrixGrid = ({
    matrix,
    highlightCells = [],
    foundCell,
    size = "md",
  }: {
    matrix: number[][];
    highlightCells?: number[][];
    foundCell?: number[];
    size?: "sm" | "md";
  }) => {
    const w = size === "sm" ? "w-10 h-10" : "w-14 h-14";
    return (
      <div className="inline-flex flex-col gap-1.5">
        {matrix.map((row, r) => (
          <div key={r} className="flex gap-1.5">
            {row.map((val, c) => {
              const isHighlighted = highlightCells.some(([hr, hc]) => hr === r && hc === c);
              const isFound = foundCell?.[0] === r && foundCell?.[1] === c;
              return (
                <div
                  key={c}
                  className={`${w} rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-300 font-mono
                    ${isFound
                      ? "bg-emerald-500/30 border-emerald-400 scale-110 shadow-lg shadow-emerald-500/20"
                      : isHighlighted
                      ? "bg-violet-500/30 border-violet-400 scale-105 shadow-lg shadow-violet-500/20"
                      : "bg-slate-800 border-slate-600 text-slate-300"
                    }`}
                >
                  <span className={`font-black text-sm ${isFound ? "text-emerald-300" : isHighlighted ? "text-violet-200" : "text-slate-300"}`}>{val}</span>
                  <span className="text-xs text-slate-600">[{r}][{c}]</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="mt-24 bg-slate-950 min-h-screen text-slate-100" style={{ fontFamily: "'JetBrains Mono', 'Fira Code', monospace" }}>
      <div className="mt-12 flex relative">
        <main className="flex-1 w-full min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-6 flex-wrap">
              <Home className="w-3.5 h-3.5" />
              <ChevronRight className="w-3.5 h-3.5" />
              <span>DSA with Java</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span>Arrays</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-slate-200 font-bold">Matrix Problems</span>
            </div>

            {/* Nav */}
            <div className="flex justify-between items-center mb-8 gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white text-sm font-medium rounded-xl transition-all">
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">2D Arrays</span>
                <span className="sm:hidden">Prev</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold rounded-xl transition-all">
                <span className="hidden sm:inline">Array Sorting</span>
                <span className="sm:hidden">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <article>

              {/* Hero */}
              <div className="relative rounded-3xl overflow-hidden mb-8 border border-slate-700 bg-slate-900 p-8">
                {/* Dot grid */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: "radial-gradient(circle, rgba(139,92,246,0.6) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-cyan-950/50" />
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-300 text-xs font-bold uppercase tracking-widest">
                      <Trophy className="w-3 h-3" />
                      DSA Series — Classic Problems
                    </span>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-300 text-xs font-bold">
                      🔥 LeetCode Favourites
                    </span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 text-white tracking-tight leading-tight">
                    Matrix Problems
                  </h1>
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                    4 essential matrix problems that appear in <strong className="text-white">FAANG interviews</strong> repeatedly.
                    Each comes with a visual walkthrough, intuition, and clean Java solution.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {["Rotate 90°", "Spiral Order", "Search in Matrix", "Set Zeroes"].map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-300 font-mono">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Problem Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
                {problems.map(({ id, icon: Icon, label, diff, diffColor }) => (
                  <button
                    key={id}
                    onClick={() => setActiveProb(id)}
                    className={`flex flex-col items-start gap-2 p-4 rounded-2xl border-2 text-left transition-all
                      ${activeProb === id
                        ? "border-violet-500/60 bg-violet-500/10 shadow-lg shadow-violet-500/10"
                        : "border-slate-700 bg-slate-900 hover:border-slate-600"
                      }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${activeProb === id ? "bg-violet-500/20" : "bg-slate-800"}`}>
                      <Icon className={`w-4 h-4 ${activeProb === id ? "text-violet-400" : "text-slate-400"}`} />
                    </div>
                    <div>
                      <p className={`text-xs font-black leading-tight ${activeProb === id ? "text-white" : "text-slate-300"}`}>{label}</p>
                      <span className={`text-xs font-mono px-1.5 py-0.5 rounded border mt-1.5 inline-block ${diffColor}`}>{diff}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* ── PROBLEM 1: Rotate 90° ──────────────────────────────────── */}
              {activeProb === 0 && (
                <section>
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <h2 className="text-xl sm:text-2xl font-black text-white">Rotate Matrix 90° Clockwise</h2>
                    <div className="flex gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-mono">Medium</span>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-400/10 border border-blue-400/30 text-blue-400 text-xs font-mono">In-place O(1) space</span>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 mb-6">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Problem Statement</p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Given an <code className="bg-slate-800 px-1.5 py-0.5 rounded text-violet-400">n × n</code> matrix, rotate it <strong className="text-white">90 degrees clockwise in-place</strong>. You cannot use extra space — the rotation must happen within the original array.
                    </p>
                  </div>

                  {/* Key Insight */}
                  <div className="flex gap-3 bg-orange-500/10 border border-orange-500/30 rounded-2xl p-4 mb-6">
                    <Target className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-orange-300 mb-1">Key Insight — Two-Step Trick</p>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        90° clockwise = <strong className="text-white">Transpose</strong> the matrix (swap across diagonal) → then <strong className="text-white">Reverse each row</strong>. This avoids needing a temporary copy.
                      </p>
                    </div>
                  </div>

                  {/* Step-by-step visual */}
                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-6">
                    <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Step-by-step visualization</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setRotateStep(Math.max(0, rotateStep - 1))}
                          disabled={rotateStep === 0}
                          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 text-sm rounded-lg transition-all font-mono"
                        >
                          ← Prev
                        </button>
                        <span className="px-3 py-1.5 bg-slate-800 text-slate-400 text-sm rounded-lg font-mono">{rotateStep + 1}/{rotateSteps.length}</span>
                        <button
                          onClick={() => setRotateStep(Math.min(rotateSteps.length - 1, rotateStep + 1))}
                          disabled={rotateStep === rotateSteps.length - 1}
                          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 text-sm rounded-lg transition-all font-mono"
                        >
                          Next →
                        </button>
                      </div>
                    </div>

                    {/* Step pills */}
                    <div className="flex gap-2 mb-6 flex-wrap">
                      {rotateSteps.map((s, i) => (
                        <button
                          key={i}
                          onClick={() => setRotateStep(i)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            rotateStep === i ? "bg-violet-600 text-white" : "bg-slate-700 text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>

                    <div className="overflow-x-auto">
                      <div className="inline-flex flex-col sm:flex-row items-center gap-6">
                        <div>
                          <MatrixGrid matrix={rotateSteps[rotateStep].matrix} />
                        </div>
                        <div className="max-w-xs">
                          <div className="bg-slate-800 border border-violet-500/30 rounded-xl p-4">
                            <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-2">{rotateSteps[rotateStep].label}</p>
                            <p className="text-sm text-slate-300 leading-relaxed">{rotateSteps[rotateStep].desc}</p>
                          </div>
                          {rotateStep === 2 && (
                            <div className="mt-3 flex items-center gap-2 text-emerald-400 text-sm font-bold">
                              <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-xs">✓</span>
                              Rotation complete!
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Complexity badges */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    {[
                      { label: "Time Complexity", val: "O(n²)", color: "border-cyan-500/30 bg-cyan-500/5 text-cyan-300" },
                      { label: "Space Complexity", val: "O(1)", color: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300" },
                      { label: "Technique", val: "Transpose + Reverse", color: "border-violet-500/30 bg-violet-500/5 text-violet-300" },
                    ].map(({ label, val, color }) => (
                      <div key={label} className={`px-4 py-2.5 rounded-xl border ${color}`}>
                        <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                        <p className="text-sm font-black font-mono">{val}</p>
                      </div>
                    ))}
                  </div>

                  <CodeShell
                    id="rotate"
                    label="RotateMatrix.java"
                    output={"Rotated 90° clockwise:\n7 4 1 \n8 5 2 \n9 6 3 "}
                    code={`public class RotateMatrix {\n    public void rotate(int[][] matrix) {\n        int n = matrix.length;\n\n        // Step 1: Transpose\n        for (int i = 0; i < n; i++)\n            for (int j = i + 1; j < n; j++) {\n                int temp = matrix[i][j];\n                matrix[i][j] = matrix[j][i];\n                matrix[j][i] = temp;\n            }\n\n        // Step 2: Reverse each row\n        for (int[] row : matrix) {\n            int lo = 0, hi = n - 1;\n            while (lo < hi) {\n                int temp = row[lo];\n                row[lo++] = row[hi];\n                row[hi--] = temp;\n            }\n        }\n    }\n}`}
                  >
                    <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "RotateMatrix {", color: plain }]} />
                    <CodeLine tokens={[{ text: "    public void ", color: kw }, { text: "rotate", color: fn }, { text: "(int", color: type }, { text: "[][] matrix) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "        int", color: type }, { text: " n = matrix.length;", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "        ", color: cm }, { text: "// Step 1: Transpose", color: cm }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " i = ", color: plain }, { text: "0", color: num }, { text: "; i < n; i++)", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " j = i + ", color: plain }, { text: "1", color: num }, { text: "; j < n; j++) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                int", color: type }, { text: " temp = matrix[i][j];", color: plain }]} />
                    <CodeLine tokens={[{ text: "                matrix[i][j] = matrix[j][i];", color: plain }]} />
                    <CodeLine tokens={[{ text: "                matrix[j][i] = temp;", color: plain }]} />
                    <CodeLine tokens={[{ text: "            }", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "        ", color: cm }, { text: "// Step 2: Reverse each row", color: cm }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: "[] row : matrix) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "            int", color: type }, { text: " lo = ", color: plain }, { text: "0", color: num }, { text: ", hi = n - ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "while ", color: kw }, { text: "(lo < hi) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                int", color: type }, { text: " temp = row[lo];", color: plain }]} />
                    <CodeLine tokens={[{ text: "                row[lo++] = row[hi];", color: plain }]} />
                    <CodeLine tokens={[{ text: "                row[hi--] = temp;", color: plain }]} />
                    <CodeLine tokens={[{ text: "            }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        }", color: plain }]} />
                    <CodeLine tokens={[{ text: "    }", color: plain }]} />
                    <CodeLine tokens={[{ text: "}", color: plain }]} />
                  </CodeShell>
                </section>
              )}

              {/* ── PROBLEM 2: Spiral Order ─────────────────────────────────── */}
              {activeProb === 1 && (
                <section>
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <h2 className="text-xl sm:text-2xl font-black text-white">Spiral Order Traversal</h2>
                    <div className="flex gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-mono">Medium</span>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-400/10 border border-blue-400/30 text-blue-400 text-xs font-mono">4 Boundary Pointers</span>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 mb-6">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Problem Statement</p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Given an <code className="bg-slate-800 px-1.5 py-0.5 rounded text-violet-400">m × n</code> matrix, return all elements in <strong className="text-white">spiral order</strong> — traversing the outermost ring clockwise first, then moving inward.
                    </p>
                  </div>

                  <div className="flex gap-3 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4 mb-6">
                    <Target className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-cyan-300 mb-1">Key Insight — Shrinking Boundaries</p>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Maintain four pointers: <code className="bg-slate-800 px-1 rounded text-orange-400">top</code>, <code className="bg-slate-800 px-1 rounded text-orange-400">bottom</code>, <code className="bg-slate-800 px-1 rounded text-orange-400">left</code>, <code className="bg-slate-800 px-1 rounded text-orange-400">right</code>. After traversing each side, shrink the corresponding boundary inward.
                      </p>
                    </div>
                  </div>

                  {/* Spiral visual */}
                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-6">
                    <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Animate spiral traversal</p>
                      <div className="flex gap-2 items-center">
                        <button
                          onClick={() => setSpiralStep(Math.max(0, spiralStep - 1))}
                          disabled={spiralStep === 0}
                          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 text-sm rounded-lg transition-all font-mono"
                        >← Prev</button>
                        <span className="px-3 py-1.5 bg-slate-800 text-slate-400 text-sm rounded-lg font-mono">{spiralStep + 1}/9</span>
                        <button
                          onClick={() => setSpiralStep(Math.min(8, spiralStep + 1))}
                          disabled={spiralStep === 8}
                          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 text-sm rounded-lg transition-all font-mono"
                        >Next →</button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start gap-8 overflow-x-auto">
                      <div className="inline-flex flex-col gap-1.5 flex-shrink-0">
                        {spiralMatrix.map((row, r) => (
                          <div key={r} className="flex gap-1.5">
                            {row.map((val, c) => {
                              const visitedIdx = spiralCoords.slice(0, spiralStep + 1).findIndex(([cr, cc]) => cr === r && cc === c);
                              const isVisited = visitedIdx !== -1;
                              const isCurrent = spiralCoords[spiralStep][0] === r && spiralCoords[spiralStep][1] === c;
                              return (
                                <div
                                  key={c}
                                  className={`w-14 h-14 rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-300 font-mono
                                    ${isCurrent
                                      ? "bg-emerald-500/30 border-emerald-400 scale-115 shadow-lg shadow-emerald-500/20"
                                      : isVisited
                                      ? "bg-violet-500/20 border-violet-500/50"
                                      : "bg-slate-800 border-slate-600"
                                    }`}
                                >
                                  <span className={`text-lg font-black ${isCurrent ? "text-emerald-300" : isVisited ? "text-violet-300" : "text-slate-400"}`}>{val}</span>
                                  {isCurrent && <span className="text-xs font-bold text-emerald-400">{spiralLabels[spiralStep]}</span>}
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>

                      <div className="flex-1 min-w-[180px]">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Collected so far</p>
                        <div className="flex flex-wrap gap-2">
                          {spiralOrder.slice(0, spiralStep + 1).map((v, i) => (
                            <span
                              key={i}
                              className={`w-9 h-9 rounded-lg border-2 flex items-center justify-center text-sm font-black font-mono
                                ${i === spiralStep ? "bg-emerald-500/30 border-emerald-400 text-emerald-300" : "bg-violet-500/20 border-violet-500/50 text-violet-300"}`}
                            >
                              {v}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs text-slate-500 mt-3">
                          [{spiralOrder.slice(0, spiralStep + 1).join(", ")}]
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Complexity */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    {[
                      { label: "Time Complexity", val: "O(m × n)", color: "border-cyan-500/30 bg-cyan-500/5 text-cyan-300" },
                      { label: "Space Complexity", val: "O(m × n)", color: "border-orange-500/30 bg-orange-500/5 text-orange-300" },
                      { label: "Technique", val: "4-Pointer Shrink", color: "border-violet-500/30 bg-violet-500/5 text-violet-300" },
                    ].map(({ label, val, color }) => (
                      <div key={label} className={`px-4 py-2.5 rounded-xl border ${color}`}>
                        <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                        <p className="text-sm font-black font-mono">{val}</p>
                      </div>
                    ))}
                  </div>

                  <CodeShell
                    id="spiral"
                    label="SpiralOrder.java"
                    output={"[1, 2, 3, 6, 9, 8, 7, 4, 5]"}
                    code={`import java.util.*;\n\npublic class SpiralOrder {\n    public List<Integer> spiralOrder(int[][] matrix) {\n        List<Integer> result = new ArrayList<>();\n        int top = 0, bottom = matrix.length - 1;\n        int left = 0, right = matrix[0].length - 1;\n\n        while (top <= bottom && left <= right) {\n            // → top row\n            for (int j = left; j <= right; j++)\n                result.add(matrix[top][j]);\n            top++;\n\n            // ↓ right column\n            for (int i = top; i <= bottom; i++)\n                result.add(matrix[i][right]);\n            right--;\n\n            // ← bottom row\n            if (top <= bottom)\n                for (int j = right; j >= left; j--)\n                    result.add(matrix[bottom][j]);\n            bottom--;\n\n            // ↑ left column\n            if (left <= right)\n                for (int i = bottom; i >= top; i--)\n                    result.add(matrix[i][left]);\n            left++;\n        }\n        return result;\n    }\n}`}
                  >
                    <CodeLine tokens={[{ text: "import ", color: kw }, { text: "java.util.*;", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "SpiralOrder {", color: plain }]} />
                    <CodeLine tokens={[{ text: "    public List<Integer> ", color: kw }, { text: "spiralOrder", color: fn }, { text: "(int", color: type }, { text: "[][] matrix) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "        List<Integer> result = ", color: plain }, { text: "new ", color: kw }, { text: "ArrayList<>();", color: plain }]} />
                    <CodeLine tokens={[{ text: "        int", color: type }, { text: " top = ", color: plain }, { text: "0", color: num }, { text: ", bottom = matrix.length - ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        int", color: type }, { text: " left = ", color: plain }, { text: "0", color: num }, { text: ", right = matrix[", color: plain }, { text: "0", color: num }, { text: "].length - ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "while ", color: kw }, { text: "(top <= bottom && left <= right) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: cm }, { text: "// → top row", color: cm }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " j = left; j <= right; j++)", color: plain }]} />
                    <CodeLine tokens={[{ text: "                result.", color: plain }, { text: "add", color: fn }, { text: "(matrix[top][j]);", color: plain }]} />
                    <CodeLine tokens={[{ text: "            top++;", color: plain }]} />
                    <div className="mt-1" />
                    <CodeLine tokens={[{ text: "            ", color: cm }, { text: "// ↓ right column", color: cm }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " i = top; i <= bottom; i++)", color: plain }]} />
                    <CodeLine tokens={[{ text: "                result.", color: plain }, { text: "add", color: fn }, { text: "(matrix[i][right]);", color: plain }]} />
                    <CodeLine tokens={[{ text: "            right--;", color: plain }]} />
                    <div className="mt-1" />
                    <CodeLine tokens={[{ text: "            ", color: cm }, { text: "// ← bottom row", color: cm }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(top <= bottom)", color: plain }]} />
                    <CodeLine tokens={[{ text: "                ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " j = right; j >= left; j--)", color: plain }]} />
                    <CodeLine tokens={[{ text: "                    result.", color: plain }, { text: "add", color: fn }, { text: "(matrix[bottom][j]);", color: plain }]} />
                    <CodeLine tokens={[{ text: "            bottom--;", color: plain }]} />
                    <div className="mt-1" />
                    <CodeLine tokens={[{ text: "            ", color: cm }, { text: "// ↑ left column", color: cm }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(left <= right)", color: plain }]} />
                    <CodeLine tokens={[{ text: "                ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " i = bottom; i >= top; i--)", color: plain }]} />
                    <CodeLine tokens={[{ text: "                    result.", color: plain }, { text: "add", color: fn }, { text: "(matrix[i][left]);", color: plain }]} />
                    <CodeLine tokens={[{ text: "            left++;", color: plain }]} />
                    <CodeLine tokens={[{ text: "        }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "result;", color: plain }]} />
                    <CodeLine tokens={[{ text: "    }", color: plain }]} />
                    <CodeLine tokens={[{ text: "}", color: plain }]} />
                  </CodeShell>
                </section>
              )}

              {/* ── PROBLEM 3: Search in sorted matrix ─────────────────────── */}
              {activeProb === 2 && (
                <section>
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <h2 className="text-xl sm:text-2xl font-black text-white">Search in a Sorted Matrix</h2>
                    <div className="flex gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-mono">Medium</span>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-400/10 border border-blue-400/30 text-blue-400 text-xs font-mono">O(m + n)</span>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 mb-6">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Problem Statement</p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Given an <code className="bg-slate-800 px-1.5 py-0.5 rounded text-violet-400">m × n</code> matrix where each row is sorted left→right and each column is sorted top→bottom, search for a target value. Return true if found, false otherwise.
                    </p>
                  </div>

                  <div className="flex gap-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 mb-6">
                    <Target className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-emerald-300 mb-1">Key Insight — Start from Top-Right Corner</p>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        At the top-right corner: if current `{'>'}` target → go <strong className="text-white">left</strong> (eliminate column). If current &lt; target → go <strong className="text-white">down</strong> (eliminate row). You eliminate one row/column at each step → O(m+n).
                      </p>
                    </div>
                  </div>

                  {/* Interactive search */}
                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-6">
                    <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        Searching for target = <span className="text-emerald-400">{searchTarget}</span>
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSearchStepIdx(Math.max(0, searchStepIdx - 1))}
                          disabled={searchStepIdx === 0}
                          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 text-sm rounded-lg transition-all"
                        >← Prev</button>
                        <span className="px-3 py-1.5 bg-slate-800 text-slate-400 text-sm rounded-lg font-mono">{searchStepIdx + 1}/{searchSteps.length}</span>
                        <button
                          onClick={() => setSearchStepIdx(Math.min(searchSteps.length - 1, searchStepIdx + 1))}
                          disabled={searchStepIdx === searchSteps.length - 1}
                          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 text-sm rounded-lg transition-all"
                        >Next →</button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start gap-8 overflow-x-auto">
                      <div className="flex-shrink-0">
                        <MatrixGrid
                          matrix={searchMatrix}
                          highlightCells={searchSteps.slice(0, searchStepIdx).map((s) => [s.r, s.c])}
                          foundCell={searchStepIdx === searchSteps.length - 1 ? [searchSteps[searchStepIdx].r, searchSteps[searchStepIdx].c] : undefined}
                        />
                      </div>
                      <div className="flex-1 min-w-[180px] space-y-3">
                        {searchSteps.slice(0, searchStepIdx + 1).map((step, i) => (
                          <div
                            key={i}
                            className={`px-4 py-3 rounded-xl border text-sm transition-all
                              ${i === searchStepIdx
                                ? "bg-violet-500/15 border-violet-500/40 text-violet-200"
                                : "bg-slate-800 border-slate-700 text-slate-400 opacity-60"
                              }`}
                          >
                            <span className="font-mono text-xs text-slate-500">Step {i + 1}</span>
                            <p className="mt-0.5 font-mono text-xs">
                              [{step.r}][{step.c}] = {searchMatrix[step.r][step.c]}
                            </p>
                            <p className="mt-1 text-xs">{step.action}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Complexity */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    {[
                      { label: "Time Complexity", val: "O(m + n)", color: "border-cyan-500/30 bg-cyan-500/5 text-cyan-300" },
                      { label: "Space Complexity", val: "O(1)", color: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300" },
                      { label: "vs Binary Search", val: "Same time, simpler code", color: "border-violet-500/30 bg-violet-500/5 text-violet-300" },
                    ].map(({ label, val, color }) => (
                      <div key={label} className={`px-4 py-2.5 rounded-xl border ${color}`}>
                        <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                        <p className="text-sm font-black font-mono">{val}</p>
                      </div>
                    ))}
                  </div>

                  <CodeShell
                    id="search"
                    label="SearchMatrix.java"
                    output={"true"}
                    code={`public class SearchMatrix {\n    public boolean searchMatrix(int[][] matrix, int target) {\n        int row = 0;\n        int col = matrix[0].length - 1; // start top-right\n\n        while (row < matrix.length && col >= 0) {\n            int curr = matrix[row][col];\n\n            if (curr == target) return true;\n            else if (curr > target) col--;   // go left\n            else                   row++;   // go down\n        }\n        return false;\n    }\n}`}
                  >
                    <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "SearchMatrix {", color: plain }]} />
                    <CodeLine tokens={[{ text: "    public boolean ", color: kw }, { text: "searchMatrix", color: fn }, { text: "(int", color: type }, { text: "[][] matrix, int", color: plain }, { text: " target) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "        int", color: type }, { text: " row = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        int", color: type }, { text: " col = matrix[", color: plain }, { text: "0", color: num }, { text: "].length - ", color: plain }, { text: "1", color: num }, { text: ";", color: plain }, { text: " // start top-right", color: cm }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "while ", color: kw }, { text: "(row < matrix.length && col >= ", color: plain }, { text: "0", color: num }, { text: ") {", color: plain }]} />
                    <CodeLine tokens={[{ text: "            int", color: type }, { text: " curr = matrix[row][col];", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(curr == target) ", color: plain }, { text: "return ", color: kw }, { text: "true;", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "else if ", color: kw }, { text: "(curr > target) col--;  ", color: plain }, { text: "// go left", color: cm }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "else                   row++;  ", color: plain }, { text: "// go down", color: cm }]} />
                    <CodeLine tokens={[{ text: "        }", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "false;", color: plain }]} />
                    <CodeLine tokens={[{ text: "    }", color: plain }]} />
                    <CodeLine tokens={[{ text: "}", color: plain }]} />
                  </CodeShell>
                </section>
              )}

              {/* ── PROBLEM 4: Set Matrix Zeroes ────────────────────────────── */}
              {activeProb === 3 && (
                <section>
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <h2 className="text-xl sm:text-2xl font-black text-white">Set Matrix Zeroes</h2>
                    <div className="flex gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-mono">Medium</span>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-400/10 border border-blue-400/30 text-blue-400 text-xs font-mono">O(1) Space Trick</span>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 mb-6">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Problem Statement</p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      If an element in an <code className="bg-slate-800 px-1.5 py-0.5 rounded text-violet-400">m × n</code> matrix is <strong className="text-white">0</strong>, set its <strong className="text-white">entire row and column to 0</strong>. Do it <strong className="text-white">in-place</strong>.
                    </p>
                  </div>

                  <div className="flex gap-3 bg-pink-500/10 border border-pink-500/30 rounded-2xl p-4 mb-6">
                    <Target className="w-5 h-5 text-pink-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-pink-300 mb-1">Key Insight — Use First Row/Col as Flags</p>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Naive approach: scan, collect zero positions, then zero out. But that uses O(m+n) space.
                        The O(1) trick: use the <strong className="text-white">first row and first column as markers</strong> — they record which rows/cols need zeroing.
                      </p>
                    </div>
                  </div>

                  {/* Before/After visual */}
                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-6 overflow-x-auto">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-5">Before → After</p>
                    <div className="flex flex-col sm:flex-row items-start gap-8">
                      <div>
                        <p className="text-xs font-mono text-slate-500 mb-3">Input</p>
                        <div className="flex flex-col gap-1.5">
                          {[[1,1,1],[1,0,1],[1,1,1]].map((row, r) => (
                            <div key={r} className="flex gap-1.5">
                              {row.map((v, c) => (
                                <div key={c} className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-black text-lg font-mono
                                  ${v === 0 ? "bg-red-500/20 border-red-500/60 text-red-300" : "bg-slate-800 border-slate-600 text-slate-300"}`}>
                                  {v}
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center text-3xl text-slate-500 pt-10 flex-shrink-0">→</div>
                      <div>
                        <p className="text-xs font-mono text-slate-500 mb-3">Output</p>
                        <div className="flex flex-col gap-1.5">
                          {[[1,0,1],[0,0,0],[1,0,1]].map((row, r) => (
                            <div key={r} className="flex gap-1.5">
                              {row.map((v, c) => (
                                <div key={c} className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-black text-lg font-mono
                                  ${v === 0 ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-300" : "bg-slate-800 border-slate-600 text-slate-300"}`}>
                                  {v}
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex-1 min-w-[180px]">
                        <div className="space-y-3">
                          {[
                            { step: "1. Scan for zeros", desc: "Found 0 at [1][1]. Mark matrix[1][0] = 0 and matrix[0][1] = 0 (use row 0 & col 0 as flags)." },
                            { step: "2. Zero out flagged rows/cols", desc: "Row 1 is flagged → zero entire row. Col 1 is flagged → zero entire column." },
                            { step: "3. Handle first row/col", desc: "Finally zero out row 0 and/or col 0 themselves if needed." },
                          ].map(({ step, desc }) => (
                            <div key={step} className="bg-slate-800 border border-slate-700 rounded-xl p-3">
                              <p className="text-xs font-bold text-pink-400 mb-1">{step}</p>
                              <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Complexity */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    {[
                      { label: "Time Complexity", val: "O(m × n)", color: "border-cyan-500/30 bg-cyan-500/5 text-cyan-300" },
                      { label: "Space Complexity", val: "O(1)", color: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300" },
                      { label: "Technique", val: "In-place Flagging", color: "border-pink-500/30 bg-pink-500/5 text-pink-300" },
                    ].map(({ label, val, color }) => (
                      <div key={label} className={`px-4 py-2.5 rounded-xl border ${color}`}>
                        <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                        <p className="text-sm font-black font-mono">{val}</p>
                      </div>
                    ))}
                  </div>

                  <CodeShell
                    id="zeroes"
                    label="SetMatrixZeroes.java"
                    output={"[[1,0,1],[0,0,0],[1,0,1]]"}
                    code={`public class SetMatrixZeroes {\n    public void setZeroes(int[][] matrix) {\n        int m = matrix.length, n = matrix[0].length;\n        boolean firstRowZero = false, firstColZero = false;\n\n        // Check if first row/col already have zeros\n        for (int j = 0; j < n; j++) if (matrix[0][j] == 0) firstRowZero = true;\n        for (int i = 0; i < m; i++) if (matrix[i][0] == 0) firstColZero = true;\n\n        // Use first row & col as flags for inner matrix\n        for (int i = 1; i < m; i++)\n            for (int j = 1; j < n; j++)\n                if (matrix[i][j] == 0) {\n                    matrix[i][0] = 0; // flag row\n                    matrix[0][j] = 0; // flag col\n                }\n\n        // Zero out flagged rows and cols\n        for (int i = 1; i < m; i++)\n            if (matrix[i][0] == 0)\n                for (int j = 1; j < n; j++) matrix[i][j] = 0;\n\n        for (int j = 1; j < n; j++)\n            if (matrix[0][j] == 0)\n                for (int i = 1; i < m; i++) matrix[i][j] = 0;\n\n        // Handle first row and col\n        if (firstRowZero) for (int j = 0; j < n; j++) matrix[0][j] = 0;\n        if (firstColZero) for (int i = 0; i < m; i++) matrix[i][0] = 0;\n    }\n}`}
                  >
                    <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "SetMatrixZeroes {", color: plain }]} />
                    <CodeLine tokens={[{ text: "    public void ", color: kw }, { text: "setZeroes", color: fn }, { text: "(int", color: type }, { text: "[][] matrix) {", color: plain }]} />
                    <CodeLine tokens={[{ text: "        int", color: type }, { text: " m = matrix.length, n = matrix[", color: plain }, { text: "0", color: num }, { text: "].length;", color: plain }]} />
                    <CodeLine tokens={[{ text: "        boolean", color: type }, { text: " firstRowZero = ", color: plain }, { text: "false", color: kw }, { text: ", firstColZero = ", color: plain }, { text: "false", color: kw }, { text: ";", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "        ", color: cm }, { text: "// Check if first row/col already have zeros", color: cm }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " j = ", color: plain }, { text: "0", color: num }, { text: "; j < n; j++) ", color: plain }, { text: "if ", color: kw }, { text: "(matrix[", color: plain }, { text: "0", color: num }, { text: "][j] == ", color: plain }, { text: "0", color: num }, { text: ") firstRowZero = ", color: plain }, { text: "true", color: kw }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " i = ", color: plain }, { text: "0", color: num }, { text: "; i < m; i++) ", color: plain }, { text: "if ", color: kw }, { text: "(matrix[i][", color: plain }, { text: "0", color: num }, { text: "] == ", color: plain }, { text: "0", color: num }, { text: ") firstColZero = ", color: plain }, { text: "true", color: kw }, { text: ";", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "        ", color: cm }, { text: "// Use first row & col as flags", color: cm }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " i = ", color: plain }, { text: "1", color: num }, { text: "; i < m; i++)", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " j = ", color: plain }, { text: "1", color: num }, { text: "; j < n; j++)", color: plain }]} />
                    <CodeLine tokens={[{ text: "                ", color: plain }, { text: "if ", color: kw }, { text: "(matrix[i][j] == ", color: plain }, { text: "0", color: num }, { text: ") {", color: plain }]} />
                    <CodeLine tokens={[{ text: "                    matrix[i][", color: plain }, { text: "0", color: num }, { text: "] = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }, { text: " // flag row", color: cm }]} />
                    <CodeLine tokens={[{ text: "                    matrix[", color: plain }, { text: "0", color: num }, { text: "][j] = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }, { text: " // flag col", color: cm }]} />
                    <CodeLine tokens={[{ text: "                }", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "        ", color: cm }, { text: "// Zero out flagged rows / cols", color: cm }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " i = ", color: plain }, { text: "1", color: num }, { text: "; i < m; i++)", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(matrix[i][", color: plain }, { text: "0", color: num }, { text: "] == ", color: plain }, { text: "0", color: num }, { text: ")", color: plain }]} />
                    <CodeLine tokens={[{ text: "                ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " j = ", color: plain }, { text: "1", color: num }, { text: "; j < n; j++) matrix[i][j] = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                    <div className="mt-1" />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " j = ", color: plain }, { text: "1", color: num }, { text: "; j < n; j++)", color: plain }]} />
                    <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(matrix[", color: plain }, { text: "0", color: num }, { text: "][j] == ", color: plain }, { text: "0", color: num }, { text: ")", color: plain }]} />
                    <CodeLine tokens={[{ text: "                ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " i = ", color: plain }, { text: "1", color: num }, { text: "; i < m; i++) matrix[i][j] = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                    <div className="mt-2" />
                    <CodeLine tokens={[{ text: "        ", color: cm }, { text: "// Handle first row and col", color: cm }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "if ", color: kw }, { text: "(firstRowZero) ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " j = ", color: plain }, { text: "0", color: num }, { text: "; j < n; j++) matrix[", color: plain }, { text: "0", color: num }, { text: "][j] = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "        ", color: plain }, { text: "if ", color: kw }, { text: "(firstColZero) ", color: plain }, { text: "for ", color: kw }, { text: "(int", color: type }, { text: " i = ", color: plain }, { text: "0", color: num }, { text: "; i < m; i++) matrix[i][", color: plain }, { text: "0", color: num }, { text: "] = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                    <CodeLine tokens={[{ text: "    }", color: plain }]} />
                    <CodeLine tokens={[{ text: "}", color: plain }]} />
                  </CodeShell>
                </section>
              )}

              {/* Problem Summary Table */}
              <section className="mt-10 mb-10">
                <h2 className="text-xl sm:text-2xl font-black mb-6 text-white flex items-center gap-3">
                  <span className="w-1 h-7 bg-yellow-500 rounded-full inline-block" />
                  Quick Reference — All 4 Problems
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-slate-700">
                  <table className="w-full text-sm font-mono min-w-[600px]">
                    <thead>
                      <tr className="bg-slate-800 border-b border-slate-700">
                        <th className="text-left px-5 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest">Problem</th>
                        <th className="text-left px-5 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest">Time</th>
                        <th className="text-left px-5 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest">Space</th>
                        <th className="text-left px-5 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest">Key Trick</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { prob: "Rotate 90°",           time: "O(n²)",   space: "O(1)",    trick: "Transpose → Reverse rows",      color: "text-violet-400" },
                        { prob: "Spiral Order",         time: "O(m×n)",  space: "O(m×n)", trick: "4 shrinking boundary pointers", color: "text-cyan-400" },
                        { prob: "Search Sorted Matrix", time: "O(m+n)",  space: "O(1)",    trick: "Start top-right, eliminate row/col", color: "text-emerald-400" },
                        { prob: "Set Matrix Zeroes",    time: "O(m×n)",  space: "O(1)",    trick: "Use first row/col as flags",    color: "text-pink-400" },
                      ].map((row, i) => (
                        <tr key={i} className={`border-b border-slate-800 ${i % 2 === 0 ? "bg-slate-900" : "bg-slate-900/50"}`}>
                          <td className={`px-5 py-3 font-bold ${row.color}`}>{row.prob}</td>
                          <td className="px-5 py-3 text-orange-400">{row.time}</td>
                          <td className="px-5 py-3 text-emerald-400">{row.space}</td>
                          <td className="px-5 py-3 text-slate-400 text-xs">{row.trick}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Interview Tips */}
              <section className="mb-10">
                <div className="bg-slate-900 border border-yellow-500/20 rounded-2xl p-6">
                  <h3 className="text-lg font-black mb-4 flex items-center gap-2 text-white">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                    Interview Tips for Matrix Problems
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {[
                      "Always clarify: is the matrix square (n×n) or rectangular (m×n)? Some tricks (like in-place rotation) only work for square matrices.",
                      "When asked for O(1) space, think: can I use the matrix itself to store metadata? The Set Zeroes problem is the classic example of this pattern.",
                      "For grid traversal (BFS/DFS on a matrix), the 4-directional deltas int[][] dirs = {{0,1},{0,-1},{1,0},{-1,0}} are your best friend.",
                      "Spiral and diagonal traversal are favourite follow-ups. Practice them until they feel automatic — they show up in image processing interviews too.",
                    ].map((tip) => (
                      <li key={tip} className="flex items-start gap-3">
                        <span className="text-yellow-400 mt-0.5 flex-shrink-0">★</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Bottom Nav */}
              <div className="flex justify-between items-center pt-6 border-t border-slate-800">
                <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white font-semibold rounded-xl transition-all">
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">2D Arrays</span>
                  <span className="sm:hidden">Prev</span>
                </button>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold rounded-xl transition-all">
                  <span className="hidden sm:inline">Array Sorting</span>
                  <span className="sm:hidden">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Practice Cards */}
              <div className="mt-10 grid sm:grid-cols-2 gap-5">
                {[
                  {
                    icon: Play,
                    title: "Practice All 4 Problems",
                    desc: "Open all four solutions in the compiler. Try edge cases: 1×1 matrix, single row, all zeros.",
                    cta: "Open Java Compiler",
                    color: "border-violet-500/30 bg-violet-500/5",
                    iconColor: "text-violet-400",
                  },
                  {
                    icon: BookOpen,
                    title: "Related LeetCode Problems",
                    desc: "LC #48 Rotate Image, LC #54 Spiral Matrix, LC #240 Search 2D Matrix II, LC #73 Set Matrix Zeroes.",
                    cta: "Solve on LeetCode",
                    color: "border-orange-500/30 bg-orange-500/5",
                    iconColor: "text-orange-400",
                  },
                ].map(({ icon: Icon, title, desc, cta, color, iconColor }) => (
                  <div key={title} className={`border-2 ${color} rounded-2xl p-6 hover:shadow-xl hover:shadow-black/20 transition-all`}>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-11 h-11 bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className={`w-5 h-5 ${iconColor}`} />
                      </div>
                      <h3 className="font-black text-white leading-tight">{title}</h3>
                    </div>
                    <p className="text-sm text-slate-400 mb-5 leading-relaxed">{desc}</p>
                    <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold rounded-xl transition-all active:scale-95">
                      {cta}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

            </article>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MatrixProblemPage;