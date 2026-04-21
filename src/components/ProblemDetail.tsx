// import React from "react";

// interface ProblemDetailProps {
//   title: string;
//   difficulty: string;
//   tags?: string[];
//   companies?: string[];
//   description: React.ReactNode;
//   examples?: Array<{ input: string; output: string; explanation?: string }>;
// }

// const ProblemDetail: React.FC<ProblemDetailProps> = ({
//   title,
//   difficulty,
//   tags = [],
//   companies = [],
//   description,
//   examples = [],
// }) => {
//   return (
//     <div className="bg-white dark:bg-[#181c24] border border-gray-200 dark:border-[#1e2a45] rounded-xl p-6 overflow-auto max-h-[calc(100vh-180px)]">
//       <h2 className="text-2xl font-bold mb-2">{title}</h2>
//       <div className="flex flex-wrap gap-2 mb-3">
//         <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
//           difficulty === "Easy"
//             ? "bg-emerald-100 text-emerald-700"
//             : difficulty === "Medium"
//             ? "bg-yellow-100 text-yellow-700"
//             : "bg-red-100 text-red-700"
//         }`}>{difficulty}</span>
//         {tags.map((tag) => (
//           <span key={tag} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-semibold">{tag}</span>
//         ))}
//         {companies.map((company) => (
//           <span key={company} className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded text-xs font-semibold">{company}</span>
//         ))}
//       </div>
//       <div className="mb-4 text-sm text-gray-800 dark:text-gray-200">{description}</div>
//       {examples.length > 0 && (
//         <div className="mb-2 text-sm">
//           <b>Examples:</b>
//           {examples.map((ex, idx) => (
//             <pre key={idx} className="bg-gray-100 rounded p-2 mt-1 text-xs whitespace-pre-wrap">
// Input: {ex.input}
// Output: {ex.output}
// {ex.explanation ? `Explanation: ${ex.explanation}` : ""}
//             </pre>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProblemDetail;
import {
  X,
  BookOpen,
  CheckCircle2,
  Code2,
  Hash,
  ArrowUpRight,
  Lightbulb,
  Copy,
  Check,
  Tag,
  Clock,
  Building2,
} from "lucide-react";
import { useState } from "react";
import type { Difficulty, LeetCodeProblem } from "../pages/compilers/All compilers/leetcode/leetcodeProblems";


// ─── Types ─────────────────────────────────────────────────────────────────────

export interface ProblemDetailProps {
    
  problem: LeetCodeProblem;
  solved?: boolean;
  theme?: "dark" | "light";
  onMarkSolved?: () => void;
  onSolveInCompiler?: (code: string, lang: string) => void;
  onClose: () => void;
}

// ─── Difficulty config ──────────────────────────────────────────────────────────

const difficultyMeta: Record<
  Difficulty,
  {
    dark: { badge: string; dot: string; bar: string };
    light: { badge: string; dot: string; bar: string };
  }
> = {
  Easy: {
    dark:  { badge: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30", dot: "bg-emerald-400", bar: "from-emerald-400 to-emerald-500" },
    light: { badge: "text-emerald-700 bg-emerald-50 border-emerald-200",        dot: "bg-emerald-500", bar: "from-emerald-400 to-emerald-500" },
  },
  Medium: {
    dark:  { badge: "text-amber-400 bg-amber-500/10 border-amber-500/30",       dot: "bg-amber-400",   bar: "from-amber-400 to-orange-400"   },
    light: { badge: "text-amber-700 bg-amber-50 border-amber-200",              dot: "bg-amber-500",   bar: "from-amber-400 to-orange-400"   },
  },
  Hard: {
    dark:  { badge: "text-red-400 bg-red-500/10 border-red-500/30",             dot: "bg-red-400",     bar: "from-red-400 to-rose-500"       },
    light: { badge: "text-red-700 bg-red-50 border-red-200",                    dot: "bg-red-500",     bar: "from-red-400 to-rose-500"       },
  },
};

// ─── Sub-components ────────────────────────────────────────────────────────────

function SectionLabel({
  icon,
  children,
  isDark,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  isDark: boolean;
}) {
  return (
    <h3
      className={`text-[10px] font-bold uppercase tracking-[0.12em] mb-2.5 flex items-center gap-1.5
        ${isDark ? "text-gray-500" : "text-gray-400"}`}
    >
      <span className={isDark ? "text-indigo-400" : "text-indigo-500"}>{icon}</span>
      {children}
    </h3>
  );
}

function HintReveal({
  hint,
  index,
  isDark,
}: {
  hint: string;
  index: number;
  isDark: boolean;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div
      className={`rounded-xl border overflow-hidden transition-all duration-200
        ${isDark
          ? "border-[#1e2a45] bg-[#0d1117]"
          : "border-amber-100 bg-amber-50/60"
        }`}
    >
      <button
        onClick={() => setRevealed((v) => !v)}
        className={`w-full flex items-center justify-between px-4 py-2.5 text-xs font-medium transition-colors
          ${isDark
            ? "text-amber-400 hover:bg-amber-500/5"
            : "text-amber-700 hover:bg-amber-100/80"
          }`}
      >
        <span className="flex items-center gap-2">
          <Lightbulb size={11} />
          Hint {index + 1}
        </span>
        <span
          className={`text-[9px] px-2 py-0.5 rounded-full border font-semibold
            ${isDark
              ? "border-amber-500/30 text-amber-500 bg-amber-500/10"
              : "border-amber-300 text-amber-600 bg-amber-100"
            }`}
        >
          {revealed ? "Hide" : "Reveal"}
        </span>
      </button>
      {revealed && (
        <div
          className={`px-4 pb-3 text-xs leading-relaxed border-t
            ${isDark
              ? "text-gray-400 border-[#1e2a45]"
              : "text-amber-900 border-amber-100"
            }`}
        >
          {hint}
        </div>
      )}
    </div>
  );
}

// ─── Main ProblemDetail Component ──────────────────────────────────────────────

export default function ProblemDetail({
  problem,
  solved,
  theme = "dark",
  onMarkSolved,
  onSolveInCompiler,
  onClose,
}: ProblemDetailProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeCodeLang, setActiveCodeLang] = useState<"javascript" | "python" | "java" | "cpp">("javascript");

  const isDark = theme === "dark";
  // Defensive: check if problem and problem.difficulty exist and are valid
  let dm = undefined;
  if (
    problem &&
    typeof problem.difficulty === "string" &&
    ["Easy", "Medium", "Hard"].includes(problem.difficulty)
  ) {
    dm = difficultyMeta[problem.difficulty as Difficulty][isDark ? "dark" : "light"];
  }

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(problem.starterCode[activeCodeLang] ?? problem.starterCode.javascript);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // ── Theme tokens ─────────────────────────────────────────────────────────────
  const T = {
    root:        isDark ? "bg-[#0a0e1a] text-white"                        : "bg-white text-gray-900",
    header:      isDark ? "bg-[#0f1623] border-[#1e2a45]"                  : "bg-gray-50 border-gray-200",
    border:      isDark ? "border-[#1e2a45]"                               : "border-gray-200",
    cardBg:      isDark ? "bg-[#0d1117] border-[#1e2a45]"                  : "bg-white border-gray-200",
    insetBg:     isDark ? "bg-[#070b14]"                                   : "bg-gray-50",
    tagBg:       isDark ? "bg-[#151c2e] border-[#1e2a45] text-gray-400"    : "bg-gray-100 border-gray-200 text-gray-600",
    closeBtn:    isDark ? "text-gray-500 hover:text-white hover:bg-[#151c2e]" : "text-gray-400 hover:text-gray-900 hover:bg-gray-100",
    text:        isDark ? "text-white"                                      : "text-gray-900",
    textSec:     isDark ? "text-gray-400"                                  : "text-gray-500",
    textTert:    isDark ? "text-gray-600"                                  : "text-gray-400",
    descText:    isDark ? "text-gray-300"                                  : "text-gray-700",
    codeBg:      isDark ? "bg-[#070b14] border-[#1e2a45]"                  : "bg-gray-950 border-gray-800",
    codeHeader:  isDark ? "bg-[#0d1117] border-[#1e2a45]"                  : "bg-gray-900 border-gray-800",
    codeText:    isDark ? "text-slate-300"                                 : "text-slate-200",
    exBg:        isDark ? "bg-[#0d1117] border-[#1e2a45]"                  : "bg-gray-50 border-gray-200",
    exHeader:    isDark ? "bg-[#0f1623] border-[#1e2a45] text-gray-500"    : "bg-gray-100 border-gray-200 text-gray-500",
    inputColor:  isDark ? "text-blue-300"                                  : "text-blue-700",
    outputColor: isDark ? "text-emerald-300"                              : "text-emerald-700",
    explaColor:  isDark ? "text-gray-500"                                  : "text-gray-500",
    constraintDot: isDark ? "text-indigo-400"                             : "text-indigo-500",
    constraintText: isDark ? "text-gray-400"                              : "text-gray-600",
    footerBg:    isDark ? "bg-[#0f1623] border-[#1e2a45]"                  : "bg-gray-50 border-gray-200",
    langBtn: (active: boolean) =>
      active
        ? isDark
          ? "bg-indigo-600 border-indigo-500 text-white"
          : "bg-indigo-600 border-indigo-600 text-white shadow-sm"
        : isDark
          ? "bg-[#0d1117] border-[#1e2a45] text-gray-500 hover:border-indigo-500 hover:text-gray-300"
          : "bg-white border-gray-200 text-gray-500 hover:border-indigo-400 hover:text-gray-700 shadow-sm",
    solveBtn:    isDark
      ? "bg-indigo-600 hover:bg-indigo-500 text-white"
      : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md",
    markSolvedBtn: (isSolved: boolean) =>
      isSolved
        ? isDark
          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20"
          : "bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100"
        : isDark
          ? "bg-[#151c2e] border-[#1e2a45] text-gray-400 hover:border-emerald-500/50 hover:text-emerald-400"
          : "bg-white border-gray-200 text-gray-500 hover:border-emerald-400 hover:text-emerald-600 shadow-sm",
  };

  const langOptions: Array<{ key: "javascript" | "python" | "java" | "cpp"; label: string }> = [
    { key: "javascript", label: "JS" },
    { key: "python",     label: "Python" },
    { key: "java",       label: "Java" },
    { key: "cpp",        label: "C++" },
  ];

  return (
    <div className={`flex flex-col h-full overflow-hidden font-mono ${T.root}`}>

      {/* ── Header ────────────────────────────────────────────────────────────── */}
      <div className={`flex items-start justify-between px-5 pt-4 pb-3 border-b flex-shrink-0 ${T.header}`}>
        <div className="flex-1 min-w-0 pr-3">

          {/* Meta row */}
          <div className="flex items-center gap-1.5 mb-2 flex-wrap">
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${isDark ? "text-gray-600 bg-[#0d1117]" : "text-gray-400 bg-gray-100"}`}>
              #{problem.id > 999 ? `Extra-${problem.id - 999}` : problem.id}
            </span>

            {/* Difficulty badge */}
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${dm?.badge ?? ""}`}>
              {dm?.dot && (
                <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle ${dm.dot}`} />
              )}
              {problem.difficulty}
            </span>

            {/* Category */}
            <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium
              ${isDark
                ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                : "bg-indigo-50 border-indigo-200 text-indigo-600"
              }`}>
              {problem.category}
            </span>

            {/* Solved badge */}
            {solved && (
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium flex items-center gap-1
                ${isDark
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-emerald-50 border-emerald-200 text-emerald-700"
                }`}>
                <CheckCircle2 size={9} />
                Solved
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className={`font-bold text-lg leading-snug ${T.text}`}>
            {problem.title}
          </h2>

          {/* Acceptance */}
          {problem.acceptance && (
            <div className={`flex items-center gap-1 mt-1.5 text-[10px] ${T.textSec}`}>
              <Clock size={9} />
              <span>{problem.acceptance}% acceptance rate</span>
            </div>
          )}
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className={`p-2 rounded-xl transition-all flex-shrink-0 ${T.closeBtn}`}
          aria-label="Close problem"
        >
          <X size={15} />
        </button>
      </div>

      {/* ── Scrollable Body ───────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-5 py-5 space-y-6">

          {/* Tags */}
          <div>
            <SectionLabel icon={<Tag size={10} />} isDark={isDark}>Topics</SectionLabel>
            <div className="flex flex-wrap gap-1.5">
              {problem?.tags?.map((tag) => (
                <span
                  key={tag}
                  className={`text-[10px] px-2.5 py-1 rounded-lg border font-medium transition-colors ${T.tagBg}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className={`border-t ${T.border}`} />

          {/* Description */}
          <div>
            <SectionLabel icon={<BookOpen size={10} />} isDark={isDark}>Problem Description</SectionLabel>
            <div
              className={`text-sm leading-relaxed whitespace-pre-wrap rounded-xl p-4 border ${T.exBg}
                ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              {problem.description}
            </div>
          </div>

          {/* Examples */}
          {problem.examples?.length > 0 && (
            <div>
              <SectionLabel icon={<Code2 size={10} />} isDark={isDark}>Examples</SectionLabel>
              <div className="space-y-3">
                {problem.examples.map((ex, idx) => (
                  <div key={idx} className={`rounded-xl border overflow-hidden ${T.exBg}`}>
                    <div className={`px-4 py-2 border-b text-[9px] font-bold uppercase tracking-widest ${T.exHeader}`}>
                      Example {idx + 1}
                    </div>
                    <div className="p-4 space-y-2 font-mono text-xs">
                      <div className="flex items-start gap-2">
                        <span className={`flex-shrink-0 font-bold ${T.textTert}`}>Input:</span>
                        <span className={`font-semibold ${T.inputColor}`}>{ex.input}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className={`flex-shrink-0 font-bold ${T.textTert}`}>Output:</span>
                        <span className={`font-semibold ${T.outputColor}`}>{ex.output}</span>
                      </div>
                      {ex.explanation && (
                        <div className={`text-[11px] pt-1 leading-relaxed border-t mt-2 ${T.border} ${T.explaColor}`}>
                          <span className="font-semibold">Explanation: </span>
                          {ex.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Constraints */}
          {problem.constraints?.length > 0 && (
            <div>
              <SectionLabel icon={<Hash size={10} />} isDark={isDark}>Constraints</SectionLabel>
              <div className={`rounded-xl border p-4 space-y-2 ${T.exBg}`}>
                {problem.constraints.map((c, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs font-mono">
                    <span className={`flex-shrink-0 mt-0.5 font-bold ${T.constraintDot}`}>•</span>
                    <span className={T.constraintText}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Divider */}
          <div className={`border-t ${T.border}`} />

          {/* Starter Code */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <SectionLabel icon={<Code2 size={10} />} isDark={isDark}>Starter Code</SectionLabel>
            </div>

            {/* Language selector */}
            <div className="flex gap-1.5 mb-3 flex-wrap">
              {langOptions.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveCodeLang(key)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${T.langBtn(activeCodeLang === key)}`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Code block */}
            <div className={`rounded-xl border overflow-hidden ${T.codeBg}`}>
              {/* Code header */}
              <div className={`flex items-center justify-between px-4 py-2.5 border-b ${T.codeHeader}`}>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                  </div>
                  <span className="text-[10px] text-gray-500 ml-1">{activeCodeLang}</span>
                </div>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 text-[10px] text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {copiedCode
                    ? <><Check size={10} className="text-emerald-400" /><span className="text-emerald-400">Copied!</span></>
                    : <><Copy size={10} /><span>Copy</span></>
                  }
                </button>
              </div>

              {/* Code content */}
              <pre className={`p-4 text-xs leading-relaxed overflow-x-auto ${T.codeText}`}>
                {problem?.starterCode?.[activeCodeLang] ?? problem?.starterCode?.javascript ?? "// No code available"}
              </pre>
            </div>
          </div>

          {/* Companies */}
          {problem?.companies?.length || 0 > 0 && (
            <div>
              <SectionLabel icon={<Building2 size={10} />} isDark={isDark}>Asked At</SectionLabel>
              <div className="flex flex-wrap gap-1.5">
                {problem.companies?.map((c) => (
                  <span
                    key={c}
                    className={`text-[10px] px-2.5 py-1 rounded-lg border font-medium
                      ${isDark
                        ? "bg-[#0d1117] border-[#1e2a45] text-gray-400"
                        : "bg-white border-gray-200 text-gray-600 shadow-sm"
                      }`}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Hints */}
          {problem.hints?.length || 0 > 0 && (
            <div>
              <SectionLabel icon={<Lightbulb size={10} />} isDark={isDark}>
                Hints ({problem.hints?.length})
              </SectionLabel>
              <div className="space-y-2">
                {problem.hints?.map((hint, i) => (
                  <HintReveal key={i} hint={hint} index={i} isDark={isDark} />
                ))}
              </div>
            </div>
          )}

          {/* Bottom spacing */}
          <div className="h-2" />
        </div>
      </div>

      {/* ── Footer Actions ────────────────────────────────────────────────────── */}
      <div className={`flex-shrink-0 border-t px-5 py-4 flex items-center gap-3 ${T.footerBg}`}>
        <button
          onClick={onMarkSolved}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all ${T.markSolvedBtn(solved || false)}`}
        >
          <CheckCircle2 size={13} />
          {solved ? "Mark Unsolved" : "Mark as Solved"}
        </button>

        {onSolveInCompiler && (
          <button
            onClick={() =>
              onSolveInCompiler(
                problem.starterCode[activeCodeLang] ?? problem?.starterCode?.javascript,
                activeCodeLang === "cpp" ? "C++" : activeCodeLang.charAt(0).toUpperCase() + activeCodeLang.slice(1)
              )
            }
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${T.solveBtn}`}
          >
            <ArrowUpRight size={13} />
            Open in Compiler
          </button>
        )}
      </div>
    </div>
  );
}