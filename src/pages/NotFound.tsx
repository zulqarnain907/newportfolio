import { useLocation, useParams, Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import dp from "../../public/dp.png";

// ─── Constants ────────────────────────────────────────────────────────────────

const skills = [
  "HTML","CSS","JavaScript","TypeScript","React","Next.js","Vue.js","Angular",
  "Tailwind CSS","Bootstrap","SASS","Node.js","Express.js","NestJS","Java",
  "Spring Boot","Python","Django","Flask","PHP","Laravel","Ruby on Rails",
  "SQL Basics","MySQL","PostgreSQL","MongoDB","Redis","Firebase","SQLite",
  "React Native","Flutter","Android (Java)","Android (Kotlin)","iOS (Swift)",
  "Git","GitHub","Docker","Kubernetes","AWS","Azure","Google Cloud","CI/CD",
  "Linux Basics","Nginx","Data Structures","Algorithms","OOP Concepts",
  "Design Patterns","Operating Systems","Computer Networks","Database Design",
];

// ─── Animation variants ───────────────────────────────────────────────────────

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5 } },
};

// ─── Scanline overlay ─────────────────────────────────────────────────────────

function Scanlines() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.03]">
      {Array.from({ length: 80 }).map((_, i) => (
        <div key={i} className="w-full h-px bg-white" style={{ marginTop: i * 12 }} />
      ))}
    </div>
  );
}

// ─── Grid background ──────────────────────────────────────────────────────────

function GridBg() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-[#080c14]" />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,200,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,200,1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#080c14]/80" />
    </div>
  );
}

// ─── Corner brackets ─────────────────────────────────────────────────────────

function CornerBracket({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const base = "absolute w-6 h-6 border-[#00ffc8]/40";
  const map = {
    tl: "top-3 left-3 border-t-2 border-l-2",
    tr: "top-3 right-3 border-t-2 border-r-2",
    bl: "bottom-3 left-3 border-b-2 border-l-2",
    br: "bottom-3 right-3 border-b-2 border-r-2",
  };
  return <div className={`${base} ${map[position]}`} />;
}

// ─── Glitch text ──────────────────────────────────────────────────────────────

function GlitchText({ text, className }: { text: string; className?: string }) {
  const [glitching, setGlitching] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const cycle = () => {
      setGlitching(true);
      timerRef.current = setTimeout(() => {
        setGlitching(false);
        timerRef.current = setTimeout(cycle, 3000 + Math.random() * 4000);
      }, 120);
    };
    timerRef.current = setTimeout(cycle, 2000);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  return (
    <span className={`relative inline-block select-none ${className ?? ""}`}>
      {glitching && (
        <>
          <span
            className="absolute inset-0 text-[#ff0055] opacity-70"
            style={{ clipPath: "inset(30% 0 50% 0)", transform: "translate(-3px, 0)" }}
            aria-hidden
          >
            {text}
          </span>
          <span
            className="absolute inset-0 text-[#00ffe0] opacity-70"
            style={{ clipPath: "inset(55% 0 10% 0)", transform: "translate(3px, 0)" }}
            aria-hidden
          >
            {text}
          </span>
        </>
      )}
      {text}
    </span>
  );
}

// ─── Status badge ─────────────────────────────────────────────────────────────

function StatusBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00ffc8]/20 bg-[#00ffc8]/5 font-mono text-[11px] tracking-[0.15em] uppercase text-[#00ffc8]/70">
      <span className="w-1.5 h-1.5 rounded-full bg-[#00ffc8] animate-pulse" />
      {label}
    </div>
  );
}

// ─── Topbar ───────────────────────────────────────────────────────────────────

function Topbar() {
  return (
    <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-3 border-b border-white/[0.05] bg-[#080c14]/80 backdrop-blur-md">
      <Link to="/" className="flex items-center gap-2.5">
        <img src={dp} alt="deeplogicz" className="w-7 h-7 rounded-lg object-cover" />
        <span className="font-mono text-[13px] font-semibold tracking-wider text-white/80">
          DEEP<span className="text-[#00ffc8]">LOGICZ</span>
        </span>
      </Link>
      <div className="font-mono text-[10px] text-white/20 tracking-widest uppercase">
        sys://nav.error
      </div>
    </div>
  );
}

// ─── Ticker ───────────────────────────────────────────────────────────────────

function Ticker() {
  const items = [...skills, ...skills];
  return (
    <div className="overflow-hidden border-t border-white/[0.04] bg-[#00ffc8]/[0.02] py-2.5">
      <div className="flex gap-8 w-max animate-[ticker_35s_linear_infinite]">
        {items.map((s, i) => (
          <span key={i} className="font-mono text-[10.5px] text-white/20 tracking-[0.08em] whitespace-nowrap">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── 404 Page ─────────────────────────────────────────────────────────────────

function NotFoundPage() {
  return (
    <div className="relative min-h-screen bg-[#080c14] overflow-x-hidden font-sans">
      <GridBg />
      <Scanlines />
      <Topbar />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-53px)] px-6 py-16 text-center"
      >
        {/* Big 404 */}
        <motion.div variants={fadeUp} className="relative mb-2 leading-none select-none">
          <span
            className="block font-black text-[clamp(6rem,22vw,14rem)] tracking-[-0.04em] text-transparent"
            style={{ WebkitTextStroke: "1px rgba(0,255,200,0.12)" }}
            aria-hidden
          >
            404
          </span>
          <span
            className="absolute inset-0 block font-black text-[clamp(6rem,22vw,14rem)] tracking-[-0.04em] text-[#00ffc8]/[0.06]"
            style={{ transform: "translate(6px, 6px)" }}
            aria-hidden
          >
            404
          </span>
          <span className="absolute inset-0 flex items-center justify-center font-black text-[clamp(6rem,22vw,14rem)] tracking-[-0.04em]">
            <GlitchText text="404" className="text-white/90" />
          </span>
        </motion.div>

        {/* Divider line */}
        <motion.div variants={fadeIn} className="flex items-center gap-4 w-full max-w-xs mb-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#00ffc8]/30 to-transparent" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#00ffc8]/40 uppercase">signal lost</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#00ffc8]/30 to-transparent" />
        </motion.div>

        {/* Headline */}
        <motion.h1 variants={fadeUp} className="text-[clamp(1.4rem,4vw,2rem)] font-bold text-white/90 tracking-tight mb-4 leading-snug">
          You've wandered into the void
        </motion.h1>

        <motion.p variants={fadeUp} className="text-[15px] text-white/35 leading-relaxed max-w-sm mb-10">
          This URL doesn't exist in our system. Navigate back to base and explore our tutorials, compilers, and interview prep — everything you need is there.
        </motion.p>

        {/* Stats row */}
        <motion.div variants={fadeUp} className="flex gap-3 mb-10 flex-wrap justify-center">
          {[
            { val: "50+", lbl: "topics" },
            { val: "100%", lbl: "free" },
            { val: "∞", lbl: "examples" },
          ].map(s => (
            <div key={s.lbl} className="relative px-5 py-3 rounded-xl border border-white/[0.06] bg-white/[0.02]">
              <CornerBracket position="tl" />
              <CornerBracket position="br" />
              <p className="font-mono text-xl font-bold text-[#00ffc8]">{s.val}</p>
              <p className="font-mono text-[10px] text-white/25 tracking-widest uppercase mt-0.5">{s.lbl}</p>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div variants={fadeUp} className="flex gap-3 flex-wrap justify-center">
          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00ffc8] text-[#080c14] font-bold text-[13px] tracking-wide font-mono hover:-translate-y-0.5 transition-transform active:scale-95"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            RETURN TO BASE
          </Link>
          <Link
            to="/startToLearn"
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-white/50 font-mono text-[13px] tracking-wide hover:text-white/80 hover:border-white/20 transition-all"
          >
            BROWSE TUTORIALS
          </Link>
        </motion.div>
      </motion.div>

      <Ticker />
    </div>
  );
}

// ─── Coming Soon Page ─────────────────────────────────────────────────────────

function ComingSoonPage({ skill }: { skill: string }) {
  const progress = 30 + ((skill.charCodeAt(0) * 11 + skill.length * 7) % 42);
  const weeks = Math.max(1, Math.ceil((100 - progress) / 20));

  const idx = skills.indexOf(skill);
  const related = skills
    .filter((s, i) => Math.abs(i - idx) <= 6 && s !== skill)
    .slice(0, 5);

  const checklist = [
    { done: progress >= 40, label: "Curriculum outline" },
    { done: progress >= 55, label: "Core lessons written" },
    { done: progress >= 65, label: "Code examples added" },
    { done: false,          label: "Interview prep section" },
    { done: false,          label: "Practice exercises" },
  ];

  const whatsComing = [
    { icon: "📖", title: "Step-by-step lessons", desc: "Zero to confident, no jargon" },
    { icon: "💻", title: "Real code examples",   desc: "Copy-paste ready snippets" },
    { icon: "🧩", title: "Practice exercises",   desc: "Reinforce every concept" },
    { icon: "🎯", title: "Interview prep",       desc: "Common questions answered" },
  ];

  // SVG ring
  const r = 38;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - progress / 100);

  return (
    <div className="relative min-h-screen bg-[#080c14] overflow-x-hidden font-sans">
      <GridBg />
      <Scanlines />
      <Topbar />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-2xl mx-auto px-5 py-12"
      >

        {/* Status badge */}
        <motion.div variants={fadeUp} className="mb-6">
          <StatusBadge label="Under construction" />
        </motion.div>

        {/* Title */}
        <motion.h1 variants={fadeUp} className="text-[clamp(2rem,6vw,3.2rem)] font-black tracking-[-0.03em] leading-[1.05] text-white/90 mb-5">
          <GlitchText text={skill} />
          <span className="block text-[#00ffc8]">tutorial</span>
        </motion.h1>

        {/* Two messages — lost vs here to learn */}
        <motion.div variants={fadeUp} className="relative rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 mb-4 overflow-hidden">
          <CornerBracket position="tl" />
          <CornerBracket position="tr" />
          <p className="font-mono text-[10px] text-[#00ffc8]/40 tracking-widest uppercase mb-3">[ system message ]</p>
          <p className="text-[14.5px] text-white/50 leading-relaxed mb-2">
            If you ended up here by accident —
            <span className="text-white/70 font-medium"> no worries, it happens.</span> Head back and explore what's already live.
          </p>
          <p className="text-[14.5px] text-white/50 leading-relaxed">
            If you came here to learn <span className="text-[#00ffc8] font-semibold">{skill}</span> —
            <span className="text-white/70 font-medium"> we see you.</span> We're building it hard. Check back in
            {" "}<span className="text-[#00ffc8] font-mono font-bold">{weeks} week{weeks > 1 ? "s" : ""}</span> — this will be ready.
          </p>
        </motion.div>

        {/* Two col cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">

          {/* Progress card */}
          <motion.div variants={fadeUp} className="relative rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
            <CornerBracket position="tl" />
            <CornerBracket position="br" />
            <p className="font-mono text-[10px] text-white/25 tracking-widest uppercase mb-5">Build progress</p>

            <div className="flex items-center gap-4 mb-6">
              {/* SVG ring */}
              <div className="relative flex-shrink-0">
                <svg width="96" height="96" style={{ transform: "rotate(-90deg)" }}>
                  <circle cx="48" cy="48" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                  <circle
                    cx="48" cy="48" r={r}
                    fill="none"
                    stroke="#00ffc8"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={offset}
                    className="transition-all duration-[1200ms] ease-out delay-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-lg font-black text-[#00ffc8] leading-none">{progress}%</span>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] text-[#00ffc8]/60 tracking-widest uppercase mb-1">in progress</p>
                <p className="text-sm text-white/40 leading-snug">
                  ~{weeks} week{weeks > 1 ? "s" : ""} to launch
                </p>
              </div>
            </div>

            {/* Checklist */}
            <div className="space-y-2.5">
              {checklist.map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 ${c.done ? "bg-[#00ffc8]" : "border border-white/15"}`}>
                    {c.done && (
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1 4l2 2 4-4" stroke="#080c14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className={`text-[12.5px] font-mono ${c.done ? "text-white/60" : "text-white/20"}`}>
                    {c.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* What's coming card */}
          <motion.div variants={fadeUp} className="relative rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
            <CornerBracket position="tr" />
            <CornerBracket position="bl" />
            <p className="font-mono text-[10px] text-white/25 tracking-widest uppercase mb-5">What's coming</p>

            <div className="space-y-4">
              {whatsComing.map((row, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-lg mt-0.5 flex-shrink-0">{row.icon}</span>
                  <div>
                    <p className="text-[13px] font-semibold text-white/70">{row.title}</p>
                    <p className="text-[11.5px] text-white/30 mt-0.5">{row.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related topics */}
        {related.length > 0 && (
          <motion.div variants={fadeUp} className="mb-4">
            <p className="font-mono text-[10px] text-white/20 tracking-widest uppercase mb-3">
              Available now · related topics
            </p>
            <div className="flex gap-2 flex-wrap">
              {related.map(s => (
                <Link
                  key={s}
                  to={`/${s.toLowerCase().replace(/\s+/g, "-")}-introduction`}
                  className="px-3 py-1.5 rounded-lg border border-[#00ffc8]/15 bg-[#00ffc8]/[0.04] text-[#00ffc8]/60 font-mono text-[11.5px] hover:text-[#00ffc8] hover:border-[#00ffc8]/30 transition-colors"
                >
                  {s}
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {/* Notification bar */}
        <motion.div variants={fadeUp} className="relative rounded-2xl border border-[#00ffc8]/10 bg-[#00ffc8]/[0.03] px-5 py-4 flex items-center justify-between gap-4 flex-wrap mb-6">
          <div>
            <p className="text-[13.5px] font-semibold text-white/70 mb-0.5">We update tutorials every week</p>
            <p className="text-[12px] text-white/30">{skill} is actively being built right now.</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00ffc8]/10 border border-[#00ffc8]/15 font-mono text-[11px] text-[#00ffc8]/70 tracking-wider whitespace-nowrap">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            STAY UPDATED
          </div>
        </motion.div>

        {/* CTA buttons */}
        <motion.div variants={fadeUp} className="flex gap-3 flex-wrap">
          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00ffc8] text-[#080c14] font-bold text-[13px] tracking-wide font-mono hover:-translate-y-0.5 transition-transform active:scale-95"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            RETURN TO BASE
          </Link>
          <Link
            to="/startToLearn"
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-white/40 font-mono text-[13px] tracking-wide hover:text-white/70 hover:border-white/20 transition-all"
          >
            BROWSE WHAT'S READY
          </Link>
        </motion.div>

      </motion.div>

      <Ticker />
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

const NotFound = () => {
  const location = useLocation();
  const { skill } = useParams<{ skill: string }>();

  useEffect(() => {
    if (import.meta.env.DEV) {
      console.warn("[NotFound] →", location.pathname);
    }
  }, [location.pathname]);

  return skill && skills.includes(skill)
    ? <ComingSoonPage skill={skill} />
    : <NotFoundPage />;
};

export default NotFound;