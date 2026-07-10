import {
  Search,
  X,
  ChevronRight,
  CheckCircle2,
  TrendingUp,
  Flame,
  Zap,
  Star,
  Target,
  BarChart3,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
} from "lucide-react";
import {
  leetcodeProblems,
  CATEGORIES,
  DIFFICULTIES,
  type LeetCodeProblem,
  type Difficulty,
} from "../../compilers/All compilers/leetcode/leetcodeProblems";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProblemDetail from "../../../components/ProblemDetail";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface LeetCodePanelProps {
  theme?: "dark" | "light";
  onSolveInCompiler?: (code: string, language?: string) => void;
  onProblemSelect?: (problem: LeetCodeProblem | null) => void;
  className?: string;
}

// ─── Difficulty config ──────────────────────────────────────────────────────────

const diffMeta: Record<
  Difficulty,
  { dark: { color: string; bg: string; bar: string }; light: { color: string; bg: string; bar: string } }
> = {
  Easy: {
    dark:  { color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/30", bar: "bg-emerald-500" },
    light: { color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200",        bar: "bg-emerald-500" },
  },
  Medium: {
    dark:  { color: "text-amber-400",   bg: "bg-amber-500/10 border-amber-500/30",    bar: "bg-amber-500"   },
    light: { color: "text-amber-700",   bg: "bg-amber-50 border-amber-200",            bar: "bg-amber-500"   },
  },
  Hard: {
    dark:  { color: "text-red-400",     bg: "bg-red-500/10 border-red-500/30",         bar: "bg-red-500"     },
    light: { color: "text-red-700",     bg: "bg-red-50 border-red-200",                bar: "bg-red-500"     },
  },
};

const ITEMS_PER_PAGE = 20;

// ─── StatCard ──────────────────────────────────────────────────────────────────

function StatCard({
  icon,
  label,
  value,
  sub,
  accent,
  isDark,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  accent: string; // tailwind text color
  isDark: boolean;
}) {
  return (
    <div
      className={`flex-1 min-w-[90px] rounded-2xl p-3 flex flex-col gap-0.5 border transition-shadow
        ${isDark
          ? "bg-[#0d1117] border-[#1e2a45] hover:border-[#2a3a5c] shadow-none"
          : "bg-white border-gray-200 shadow-sm hover:shadow-md"
        }`}
    >
      <div className={`${accent} mb-1`}>{icon}</div>
      <div className={`font-bold text-base leading-none ${isDark ? "text-white" : "text-gray-900"}`}>{value}</div>
      <div className={`text-[9px] uppercase tracking-wider font-semibold ${isDark ? "text-gray-600" : "text-gray-400"}`}>
        {label}
      </div>
      {sub && <div className={`text-[9px] ${isDark ? "text-gray-700" : "text-gray-400"}`}>{sub}</div>}
    </div>
  );
}



// ─── ProblemRow ────────────────────────────────────────────────────────────────

function ProblemRow({
  problem,
  solved,
  isSelected,
  isDark,
  onClick,
}: {
  problem: LeetCodeProblem;
  solved: boolean;
  isSelected: boolean;
  isDark: boolean;
  onClick: () => void;
}) {
  const m = diffMeta[problem.difficulty][isDark ? "dark" : "light"];

  return (
    <button
      onClick={onClick}
      className={`w-full text-left flex items-center gap-3 px-4 py-3.5 transition-all group border-b
        ${isDark
          ? `border-[#1e2a45]/50 ${isSelected ? "bg-[#151c2e] border-l-2 border-l-indigo-500" : "hover:bg-[#0f1623]"}`
          : `border-gray-100 ${isSelected ? "bg-indigo-50 border-l-2 border-l-indigo-500" : "hover:bg-gray-50"}`
        }`}
      style={{ borderLeftWidth: isSelected ? "3px" : undefined }}
    >
      {/* Solved indicator */}
      <div
        className={`w-2 h-2 rounded-full flex-shrink-0 ring-1
          ${solved
            ? "bg-emerald-500 ring-emerald-400/40"
            : isDark
              ? "bg-[#1e2a45] ring-[#2a3a5c]"
              : "bg-gray-200 ring-gray-300"
          }`}
      />

      {/* ID */}
      <span className={`text-xs font-mono w-8 flex-shrink-0 ${isDark ? "text-gray-600" : "text-gray-400"}`}>
        {problem.id > 999 ? `~${problem.id - 999}` : problem.id}
      </span>

      {/* Title */}
      <span
        className={`flex-1 text-sm font-medium truncate transition-colors
          ${isSelected
            ? isDark ? "text-white" : "text-indigo-700"
            : isDark
              ? "text-gray-300 group-hover:text-white"
              : "text-gray-700 group-hover:text-gray-900"
          }`}
      >
        {problem.title}
      </span>

      {/* Tags */}
      <div className="hidden md:flex items-center gap-1 flex-shrink-0">
        {problem.tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className={`text-[9px] px-1.5 py-0.5 rounded-md font-medium
              ${isDark ? "bg-[#1a2540] text-gray-500" : "bg-gray-100 text-gray-400"}`}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Acceptance */}
      {problem.acceptance && (
        <span className={`text-[10px] font-mono w-10 text-right flex-shrink-0 ${isDark ? "text-gray-600" : "text-gray-400"}`}>
          {problem.acceptance}%
        </span>
      )}

      {/* Difficulty */}
      <span className={`text-[10px] font-bold w-14 text-right flex-shrink-0 ${m.color}`}>
        {problem.difficulty}
      </span>

      <ChevronRight
        size={12}
        className={`flex-shrink-0 transition-colors
          ${isSelected
            ? isDark ? "text-indigo-400" : "text-indigo-500"
            : isDark ? "text-gray-700 group-hover:text-gray-400" : "text-gray-300 group-hover:text-gray-500"
          }`}
      />
    </button>
  );
}

// ─── Main LeetCodePanel ────────────────────────────────────────────────────────

export default function LeetCodePanel({
  theme = "dark",
  onSolveInCompiler,
  onProblemSelect,
  className = "",
}: LeetCodePanelProps) {
  const isDark = theme === "dark";

  const [search, setSearch] = useState("");
  const [selectedDiff, setSelectedDiff] = useState<string>("All");
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [selectedProblem, setSelectedProblem] = useState<LeetCodeProblem | null>(null);
  const [solvedSet, setSolvedSet] = useState<Set<number>>(() => {
    try { return new Set(JSON.parse(localStorage.getItem("lc_solved") ?? "[]")); }
    catch { return new Set(); }
  });
  const [page, setPage] = useState(1);
  const [catDropOpen, setCatDropOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const catRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Persist solved
  useEffect(() => {
    localStorage.setItem("lc_solved", JSON.stringify(Array.from(solvedSet)));
  }, [solvedSet]);

  // Close cat dropdown on outside click
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (!catRef.current?.contains(e.target as Node)) setCatDropOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  // Filtered list
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return leetcodeProblems.filter((p) => {
      const matchSearch = !q || p.title.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)) || p.category.toLowerCase().includes(q);
      const matchDiff = selectedDiff === "All" || p.difficulty === selectedDiff;
      const matchCat = selectedCat === "All" || p.category === selectedCat;
      return matchSearch && matchDiff && matchCat;
    });
  }, [search, selectedDiff, selectedCat]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const pageItems = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const stats = useMemo(() => {
    const easy   = leetcodeProblems.filter((p) => p.difficulty === "Easy").length;
    const medium = leetcodeProblems.filter((p) => p.difficulty === "Medium").length;
    const hard   = leetcodeProblems.filter((p) => p.difficulty === "Hard").length;
    const ids    = Array.from(solvedSet);
    const solvedEasy   = ids.filter((id) => leetcodeProblems.find((p) => p.id === id)?.difficulty === "Easy").length;
    const solvedMedium = ids.filter((id) => leetcodeProblems.find((p) => p.id === id)?.difficulty === "Medium").length;
    const solvedHard   = ids.filter((id) => leetcodeProblems.find((p) => p.id === id)?.difficulty === "Hard").length;
    return { easy, medium, hard, solvedEasy, solvedMedium, solvedHard };
  }, [solvedSet]);

  const handleToggleSolved = (id: number) => {
    setSolvedSet((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleSolveInCompiler = (code: string, lang: string) => {
    if (onSolveInCompiler) {
      onSolveInCompiler(code, lang);
    } else {
      navigate("/all-compilers", {  // Fixed path
        state: {
          code,
          language: lang,
          problem: selectedProblem,
        },
      });
    }
  };

  useEffect(() => setPage(1), [search, selectedDiff, selectedCat]);

  // ── Theme tokens ────────────────────────────────────────────────────────────
  const T = {
    root:       isDark ? "bg-[#0a0e1a] text-white"               : "bg-gray-50 text-gray-900",
    header:     isDark ? "bg-[#0f1623] border-[#1e2a45]"         : "bg-white border-gray-200 shadow-sm",
    border:     isDark ? "border-[#1e2a45]"                      : "border-gray-200",
    cardBg:     isDark ? "bg-[#0d1117]"                          : "bg-white",
    inputBg:    isDark ? "bg-[#0d1117] border-[#1e2a45] text-white placeholder-gray-700" : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 shadow-sm",
    text:       isDark ? "text-white"                            : "text-gray-900",
    textSec:    isDark ? "text-gray-400"                         : "text-gray-500",
    textTert:   isDark ? "text-gray-600"                         : "text-gray-400",
    colHeader:  isDark ? "bg-[#0f1623] border-[#1e2a45]"         : "bg-gray-50 border-gray-200",
    progBg:     isDark ? "bg-[#0d1117]"                          : "bg-gray-200",
    pagBtn:     isDark
      ? "bg-[#0d1117] border-[#1e2a45] text-gray-400 hover:border-indigo-500 hover:text-white"
      : "bg-white border-gray-300 text-gray-600 hover:border-indigo-400 hover:text-indigo-600 shadow-sm",
    pagBtnActive: isDark
      ? "bg-indigo-600 border-indigo-500 text-white"
      : "bg-indigo-600 border-indigo-600 text-white shadow-md",
    filterToggle: isDark
      ? "text-gray-400 hover:text-white"
      : "text-gray-500 hover:text-gray-800",
    diffBtn: (active: boolean, d: string) => {
      if (active) {
        const activeColors: Record<string, string> = {
          All:    isDark ? "bg-indigo-600 border-indigo-500 text-white" : "bg-indigo-600 border-indigo-600 text-white",
          Easy:   isDark ? "bg-emerald-700 border-emerald-600 text-white" : "bg-emerald-600 border-emerald-600 text-white",
          Medium: isDark ? "bg-amber-700 border-amber-600 text-white" : "bg-amber-500 border-amber-500 text-white",
          Hard:   isDark ? "bg-red-700 border-red-600 text-white" : "bg-red-600 border-red-600 text-white",
        };
        return `${activeColors[d]} shadow-md`;
      }
      return isDark
        ? "bg-[#0d1117] border-[#1e2a45] text-gray-500 hover:border-gray-500 hover:text-gray-300"
        : "bg-white border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-700 shadow-sm";
    },
    catDropBg: isDark ? "bg-[#0d1117] border-[#1e2a45] shadow-2xl" : "bg-white border-gray-200 shadow-xl",
    catItem: (active: boolean) => active
      ? isDark ? "text-indigo-400 bg-indigo-500/10" : "text-indigo-600 bg-indigo-50"
      : isDark ? "text-gray-400 hover:bg-[#151c2e] hover:text-white" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
    clearBtn: isDark
      ? "text-red-400 border-red-500/30 hover:text-red-300 hover:border-red-400"
      : "text-red-600 border-red-300 hover:text-red-700 hover:border-red-400 bg-white shadow-sm",
    emptyIcon: isDark ? "text-gray-700" : "text-gray-300",
    emptyText: isDark ? "text-gray-500" : "text-gray-400",
    paginationArea: isDark ? "bg-[#0f1623] border-[#1e2a45]" : "bg-white border-gray-200 shadow-sm",
  };

  const progressPct = (solvedSet.size / leetcodeProblems.length) * 100;

  return (
    <div className={`${T.root} font-mono min-h-screen flex flex-col ${className}`}>

      {/* ── Top Header ──────────────────────────────────────────────────────── */}
      <div className={`${T.header} border-b px-5 py-4 flex-shrink-0`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-2xl flex items-center justify-center
              ${isDark ? "bg-amber-500/20" : "bg-amber-100 shadow-sm"}`}>
              <Flame size={16} className={isDark ? "text-amber-400" : "text-amber-600"} />
            </div>
            <div>
              <h1 className={`font-bold text-base tracking-tight ${T.text}`}>LeetCode Problems</h1>
              <p className={`text-[10px] ${T.textSec}`}>
                {leetcodeProblems.length} problems · {solvedSet.size} solved
              </p>
            </div>
          </div>
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border
            ${isDark ? "bg-[#0d1117] border-[#1e2a45]" : "bg-gray-50 border-gray-200"}`}>
            <Target size={13} className={isDark ? "text-indigo-400" : "text-indigo-500"} />
            <div className="text-right">
              <div className={`text-sm font-bold leading-none ${T.text}`}>{solvedSet.size}</div>
              <div className={`text-[9px] mt-0.5 ${T.textTert}`}>solved</div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="flex justify-between text-[10px] mb-1.5">
            <span className={T.textSec}>Overall Progress</span>
            <span className={`font-bold ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>
              {Math.round(progressPct)}%
            </span>
          </div>
          <div className={`w-full h-2 ${T.progBg} rounded-full overflow-hidden`}>
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-indigo-500 to-amber-500 rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* ── Stats Row ────────────────────────────────────────────────────────── */}
     <div
  className={`px-5 py-3 border-b ${T.border} flex-shrink-0 ${
    isDark ? "" : "bg-white"
  }`}
>
  <div className="flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
    <div className="flex gap-2 min-w-max">
      <StatCard
        icon={<Zap size={12} />}
        label="Easy"
        value={`${stats.solvedEasy}/${stats.easy}`}
        accent={isDark ? "text-emerald-400" : "text-emerald-600"}
        isDark={isDark}
      />

      <StatCard
        icon={<TrendingUp size={12} />}
        label="Medium"
        value={`${stats.solvedMedium}/${stats.medium}`}
        accent={isDark ? "text-amber-400" : "text-amber-600"}
        isDark={isDark}
      />

      <StatCard
        icon={<Flame size={12} />}
        label="Hard"
        value={`${stats.solvedHard}/${stats.hard}`}
        accent={isDark ? "text-red-400" : "text-red-600"}
        isDark={isDark}
      />

      <StatCard
        icon={<Star size={12} />}
        label="Total"
        value={`${solvedSet.size}`}
        sub={`/ ${leetcodeProblems.length}`}
        accent={isDark ? "text-indigo-400" : "text-indigo-600"}
        isDark={isDark}
      />
    </div>
  </div>
</div>

      {/* ── Search & Filters ──────────────────────────────────────────────────── */}
      <div className={`px-5 py-3 border-b ${T.border} flex-shrink-0 space-y-2.5
        ${isDark ? "" : "bg-white"}`}>

        {/* Search bar */}
        <div className="relative">
          <Search size={13} className={`absolute left-3 top-1/2 -translate-y-1/2 ${T.textSec}`} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problems, tags, categories…"
            className={`w-full border rounded-xl pl-9 pr-8 py-2.5 text-xs outline-none focus:border-indigo-500 transition-colors ${T.inputBg}`}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className={`absolute right-3 top-1/2 -translate-y-1/2 ${T.textSec} hover:text-gray-900 transition-colors`}
            >
              <X size={11} />
            </button>
          )}
        </div>

        {/* Filter toggle */}
        <button
          onClick={() => setShowFilters((v) => !v)}
          className={`flex items-center gap-1.5 text-[11px] font-medium transition-colors ${T.filterToggle}`}
        >
          <SlidersHorizontal size={11} />
          Filters
          {(selectedDiff !== "All" || selectedCat !== "All") && (
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          )}
          {showFilters ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
        </button>

        {/* Filter controls */}
        {showFilters && (
          <div className="flex flex-wrap gap-2 pt-1">
            {/* Difficulty pills */}
            <div className="flex gap-1.5 flex-wrap">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDiff(d)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${T.diffBtn(selectedDiff === d, d)}`}
                >
                  {d}
                </button>
              ))}
            </div>

            {/* Category dropdown */}
            <div className="relative" ref={catRef}>
              <button
                onClick={() => setCatDropOpen((v) => !v)}
                className={`flex items-center gap-1.5 border rounded-lg px-3 py-1.5 text-[10px] transition-colors min-w-[130px]
                  ${isDark
                    ? "bg-[#0d1117] border-[#1e2a45] text-gray-400 hover:border-indigo-500"
                    : "bg-white border-gray-200 text-gray-500 hover:border-indigo-400 shadow-sm"
                  }`}
              >
                <BarChart3 size={10} />
                <span className="flex-1 text-left truncate font-medium">{selectedCat}</span>
                <ChevronDown size={10} />
              </button>

              {catDropOpen && (
                <div className={`absolute top-full mt-1.5 left-0 z-50 border rounded-xl max-h-52 overflow-y-auto min-w-[180px] ${T.catDropBg}`}>
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => { setSelectedCat(c); setCatDropOpen(false); }}
                      className={`w-full text-left px-3 py-2 text-[11px] font-medium transition-colors ${T.catItem(selectedCat === c)}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Clear */}
            {(selectedDiff !== "All" || selectedCat !== "All") && (
              <button
                onClick={() => { setSelectedDiff("All"); setSelectedCat("All"); }}
                className={`px-2.5 py-1.5 text-[10px] font-bold border rounded-lg transition-colors ${T.clearBtn}`}
              >
                ✕ Clear
              </button>
            )}
          </div>
        )}
      </div>

      {/* ── Results count ──────────────────────────────────────────────────────── */}
      <div className={`px-5 py-2 border-b ${T.border} flex items-center justify-between flex-shrink-0
        ${isDark ? "" : "bg-white"}`}>
        <span className={`text-[10px] font-medium ${T.textSec}`}>
          {filtered.length} problem{filtered.length !== 1 ? "s" : ""}
          {search && ` matching "${search}"`}
        </span>
        {solvedSet.size > 0 && (
          <span className={`text-[10px] flex items-center gap-1 ${isDark ? "text-emerald-500" : "text-emerald-600"}`}>
            <CheckCircle2 size={10} />
            {solvedSet.size} solved
          </span>
        )}
      </div>

      {/* ── Two-pane layout ────────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden min-h-0">

        {/* Problem list */}
        <div className={`${selectedProblem ? "hidden md:flex" : "flex"} flex-col flex-1 overflow-hidden min-w-0`}>

          {/* Column headers */}
          <div className={`flex items-center gap-3 px-4 py-2 border-b flex-shrink-0 ${T.colHeader}`}>
            <div className="w-2" />
            <span className={`text-[9px] font-bold uppercase tracking-widest w-8 flex-shrink-0 ${T.textTert}`}>#</span>
            <span className={`text-[9px] font-bold uppercase tracking-widest flex-1 ${T.textTert}`}>Title</span>
            <span className={`text-[9px] font-bold uppercase tracking-widest w-10 text-right hidden md:block ${T.textTert}`}>Accept.</span>
            <span className={`text-[9px] font-bold uppercase tracking-widest w-14 text-right ${T.textTert}`}>Level</span>
            <div className="w-3" />
          </div>

          {/* Rows */}
          <div className={`flex-1 overflow-y-auto ${isDark ? "" : "bg-white"}`}>
            {pageItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-20 gap-3">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center
                  ${isDark ? "bg-[#0d1117]" : "bg-gray-100"}`}>
                  <Search size={22} className={T.emptyIcon} />
                </div>
                <p className={`text-sm font-medium ${T.emptyText}`}>No problems found</p>
                <p className={`text-xs ${isDark ? "text-gray-700" : "text-gray-400"}`}>Try adjusting your filters</p>
              </div>
            ) : (
              pageItems.map((p) => (
                <ProblemRow
                  key={p.id}
                  problem={p}
                  solved={solvedSet.has(p.id)}
                  isSelected={selectedProblem?.id === p.id}
                  isDark={isDark}
                  onClick={() => {
                    setSelectedProblem(p);
                    onProblemSelect?.(p);
                  }}
                />
              ))
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className={`flex-shrink-0 flex items-center justify-between px-4 py-3 border-t ${T.paginationArea}`}>
              <button
                onClick={() => setPage((v) => Math.max(1, v - 1))}
                disabled={page === 1}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all disabled:opacity-30 disabled:cursor-not-allowed ${T.pagBtn}`}
              >
                ← Prev
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const p2 = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
                  return (
                    <button
                      key={p2}
                      onClick={() => setPage(p2)}
                      className={`w-7 h-7 text-[11px] font-bold rounded-lg border transition-all
                        ${page === p2 ? T.pagBtnActive : T.pagBtn}`}
                    >
                      {p2}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setPage((v) => Math.min(totalPages, v + 1))}
                disabled={page === totalPages}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all disabled:opacity-30 disabled:cursor-not-allowed ${T.pagBtn}`}
              >
                Next →
              </button>
            </div>
          )}
        </div>

        {/* Detail panel */}
        {selectedProblem && (
          <div className={`w-full md:w-[480px] flex-shrink-0 border-l ${T.border} flex flex-col overflow-hidden`}>
            <ProblemDetail
              problem={selectedProblem}
              solved={solvedSet.has(selectedProblem.id)}
              theme={theme}
              onMarkSolved={() => handleToggleSolved(selectedProblem.id)}
              onSolveInCompiler={handleSolveInCompiler}
              onClose={() => {
                setSelectedProblem(null);
                onProblemSelect?.(null);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

