import { useState } from "react";
import { useNavigate } from "react-router-dom";

const programmingLanguages = [
  { name: "HTML", icon: "🌐", accent: "#f97316", glow: "rgba(249,115,22,0.15)", tutorials: 45, difficulty: "Beginner", description: "Structure & Markup" },
  { name: "CSS", icon: "🎨", accent: "#06b6d4", glow: "rgba(6,182,212,0.15)", tutorials: 52, difficulty: "Beginner", description: "Styling & Design" },
  { name: "JavaScript", icon: "⚡", accent: "#eab308", glow: "rgba(234,179,8,0.15)", tutorials: 128, difficulty: "Intermediate", description: "Interactive Web Apps" },
  { name: "SQL", icon: "🗄️", accent: "#8b5cf6", glow: "rgba(139,92,246,0.15)", tutorials: 38, difficulty: "Intermediate", description: "Database Management" },
  { name: "Python", icon: "🐍", accent: "#22c55e", glow: "rgba(34,197,94,0.15)", tutorials: 95, difficulty: "Beginner", description: "General Purpose" },
  { name: "Java", icon: "☕", accent: "#ef4444", glow: "rgba(239,68,68,0.15)", tutorials: 87, difficulty: "Intermediate", description: "Enterprise Apps" },
  { name: "PHP", icon: "🐘", accent: "#a855f7", glow: "rgba(168,85,247,0.15)", tutorials: 62, difficulty: "Intermediate", description: "Server-Side Web" },
  { name: "C", icon: "⚙️", accent: "#6b7280", glow: "rgba(107,114,128,0.15)", tutorials: 48, difficulty: "Advanced", description: "System Programming" },
  { name: "C++", icon: "🔧", accent: "#3b82f6", glow: "rgba(59,130,246,0.15)", tutorials: 73, difficulty: "Advanced", description: "High Performance" },
  { name: "C#", icon: "🎮", accent: "#7c3aed", glow: "rgba(124,58,237,0.15)", tutorials: 65, difficulty: "Intermediate", description: "Game & App Dev" },
  { name: "React", icon: "⚛️", accent: "#0ea5e9", glow: "rgba(14,165,233,0.15)", tutorials: 92, difficulty: "Intermediate", description: "UI Library" },
  { name: "Bootstrap", icon: "🅱️", accent: "#6f42c1", glow: "rgba(111,66,193,0.15)", tutorials: 34, difficulty: "Beginner", description: "CSS Framework" },
  { name: "MySQL", icon: "🐬", accent: "#0891b2", glow: "rgba(8,145,178,0.15)", tutorials: 41, difficulty: "Intermediate", description: "Relational Database" },
  { name: "jQuery", icon: "📜", accent: "#0369a1", glow: "rgba(3,105,161,0.15)", tutorials: 29, difficulty: "Beginner", description: "JavaScript Library" },
];

type Difficulty = "Beginner" | "Intermediate" | "Advanced";
type FilterType = "All" | Difficulty;

const diffStyles: Record<Difficulty, string> = {
  Beginner: "text-emerald-600 bg-emerald-50 border border-emerald-200",
  Intermediate: "text-amber-600 bg-amber-50 border border-amber-200",
  Advanced: "text-red-600 bg-red-50 border border-red-200",
};

const filters: FilterType[] = ["All", "Beginner", "Intermediate", "Advanced"];

export default function LanguageSection() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filtered = activeFilter === "All"
    ? programmingLanguages
    : programmingLanguages.filter((l) => l.difficulty === activeFilter);

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Ambient background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-violet-500/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-primary/70 mb-3">
            Choose Your Path
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
            Pick a{" "}
            <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Language
            </span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
            Start with any language that excites you — every expert was once a beginner.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`
                px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200
                ${activeFilter === f
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground hover:scale-105"
                }
              `}
            >
              {f}
              {f !== "All" && (
                <span className={`ml-1.5 text-[10px] opacity-70`}>
                  ({programmingLanguages.filter((l) => l.difficulty === f).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3 sm:gap-4">
          {filtered.map((lang, i) => (
            <div
              key={lang.name}
              onClick={() => navigate(`/${lang.name.toLowerCase()}`)}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative rounded-2xl p-4 cursor-pointer transition-all duration-300 ease-out"
              style={{
                background: hoveredIndex === i
                  ? `linear-gradient(145deg, ${lang.glow}, transparent)`
                  : "hsl(var(--card))",
                border: `1.5px solid ${hoveredIndex === i ? lang.accent + "60" : "hsl(var(--border))"}`,
                transform: hoveredIndex === i ? "translateY(-6px) scale(1.03)" : "translateY(0) scale(1)",
                boxShadow: hoveredIndex === i
                  ? `0 20px 40px -10px ${lang.accent}30, 0 0 0 1px ${lang.accent}20`
                  : "none",
                animationDelay: `${i * 40}ms`,
              }}
            >
              {/* Glow orb */}
              <div
                className="absolute top-0 right-0 w-16 h-16 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-0"
                style={{
                  background: `radial-gradient(circle, ${lang.accent}25, transparent 70%)`,
                  transform: "translate(30%, -30%)",
                }}
              />

              {/* Arrow badge */}
              <div
                className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100"
                style={{ background: lang.accent }}
              >
                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 10 10" stroke="white" strokeWidth={1.8}>
                  <path d="M2 8L8 2M8 2H3.5M8 2V6.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Icon */}
              <div className="text-3xl mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 origin-left">
                {lang.icon}
              </div>

              {/* Name */}
              <h3
                className="text-sm font-bold mb-0.5 transition-colors duration-200"
                style={{ color: hoveredIndex === i ? lang.accent : undefined }}
              >
                {lang.name}
              </h3>

              {/* Description */}
              <p className="text-[11px] text-muted-foreground leading-snug mb-3">
                {lang.description}
              </p>

              {/* Footer */}
              <div className="flex flex-col gap-1 mt-auto pt-2.5 border-t border-border/50">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full w-fit tracking-wide ${diffStyles[lang.difficulty as Difficulty]}`}>
                  {lang.difficulty}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {lang.tutorials} lessons
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground text-sm">
            No languages found for this filter.
          </div>
        )}

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-xs text-muted-foreground">
            Can't decide?{" "}
            <button
              onClick={() => navigate("/quiz")}
              className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity font-medium"
            >
              Take the quiz
            </button>{" "}
            and we'll recommend the best starting point for you.
          </p>
        </div>

      </div>
    </section>
  );
}