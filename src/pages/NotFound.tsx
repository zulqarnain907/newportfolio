import { useLocation, useParams, Link } from "react-router-dom";
import { useEffect} from "react";
import { motion, type Variants } from "framer-motion";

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

// ─── Global styles ────────────────────────────────────────────────────────────

const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');

  @keyframes orb-drift-1 {
    0%,100% { transform: translate(0,0) scale(1); }
    33%      { transform: translate(55px,-38px) scale(1.07); }
    66%      { transform: translate(-28px,46px) scale(.95); }
  }
  @keyframes orb-drift-2 {
    0%,100% { transform: translate(0,0) scale(1); }
    40%     { transform: translate(-44px,28px) scale(1.05); }
    70%     { transform: translate(36px,-42px) scale(.97); }
  }
  @keyframes orb-drift-3 {
    0%,100% { transform: translate(0,0) scale(1); }
    50%     { transform: translate(18px,52px) scale(1.08); }
  }
  @keyframes dot-pulse {
    0%,100% { opacity:1; transform:scale(1); }
    50%     { opacity:.35; transform:scale(.65); }
  }
  @keyframes ticker-scroll {
    from { transform:translateX(0); }
    to   { transform:translateX(-50%); }
  }
  @keyframes ring-fill {
    from { stroke-dashoffset: var(--ring-circ); }
    to   { stroke-dashoffset: var(--ring-offset); }
  }
  @keyframes fade-up {
    from { opacity:0; transform:translateY(18px); filter:blur(5px); }
    to   { opacity:1; transform:translateY(0);    filter:blur(0); }
  }

  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

  .nf-page {
    font-family: 'DM Sans', system-ui, sans-serif;
    min-height: 100dvh;
    background: #f9f8f6;
    position: relative;
    overflow-x: hidden;
  }

  /* Topbar */
  .nf-topbar {
    position: sticky; top: 0; z-index: 20;
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 28px;
    background: rgba(249,248,246,.88);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid rgba(0,0,0,.07);
    flex-wrap: wrap; gap: 10px;
  }
  .nf-logo {
    display: flex; align-items: center; gap: 9px;
    text-decoration: none;
  }
  .nf-logo-mark {
    width: 30px; height: 30px; border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
  }
  .nf-logo-name {
    font-size: 15px; font-weight: 700; color: #111;
    letter-spacing: -0.01em;
  }

  /* Pill badge */
  .nf-pill {
    display: inline-flex; align-items: center; gap: 7px;
    padding: 5px 13px; border-radius: 999px;
    font-size: 11px; font-weight: 600;
    letter-spacing: .07em; text-transform: uppercase;
    font-family: 'DM Mono', ui-monospace, monospace;
  }
  .nf-pill-dot {
    width: 5px; height: 5px; border-radius: 50%;
    animation: dot-pulse 2s ease-in-out infinite;
    flex-shrink: 0;
  }

  /* Backgrounds */
  .nf-bg {
    position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden;
  }
  .nf-bg-base { position: absolute; inset: 0; background: #f9f8f6; }
  .nf-bg-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(0,0,0,.038) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,0,0,.038) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .nf-orb {
    position: absolute; border-radius: 50%;
    filter: blur(2px);
  }
  .nf-orb-1 { width: 500px; height: 500px; top: -130px; left: -100px; animation: orb-drift-1 20s ease-in-out infinite; }
  .nf-orb-2 { width: 440px; height: 440px; bottom: -110px; right: -80px; animation: orb-drift-2 24s ease-in-out infinite; }
  .nf-orb-3 { width: 320px; height: 320px; top: 38%; left: 52%; animation: orb-drift-3 28s ease-in-out infinite; }

  /* Main layout */
  .nf-main {
    position: relative; z-index: 1;
    display: flex; align-items: center; justify-content: center;
    padding: 48px 24px 40px;
    min-height: calc(100dvh - 61px - 42px);
  }

  /* CTA buttons */
  .nf-btn-primary {
    display: inline-flex; align-items: center; gap: 9px;
    padding: 13px 26px; border-radius: 12px;
    font-family: 'DM Sans', system-ui, sans-serif;
    font-size: 14px; font-weight: 600;
    text-decoration: none; color: #fff;
    min-height: 48px; white-space: nowrap;
    transition: transform .22s cubic-bezier(.16,1,.3,1), box-shadow .22s ease;
    cursor: pointer;
  }
  @media (hover: hover) {
    .nf-btn-primary:hover {
      transform: translateY(-2px);
    }
  }

  .nf-btn-ghost {
    display: inline-flex; align-items: center; gap: 9px;
    padding: 12px 24px; border-radius: 12px;
    font-family: 'DM Sans', system-ui, sans-serif;
    font-size: 14px; font-weight: 500;
    text-decoration: none;
    color: rgba(0,0,0,.55);
    background: rgba(0,0,0,.04);
    border: 1px solid rgba(0,0,0,.09);
    min-height: 48px; white-space: nowrap;
    transition: background .18s, color .18s, transform .18s;
  }
  @media (hover: hover) {
    .nf-btn-ghost:hover {
      background: rgba(0,0,0,.08);
      color: #111;
      transform: translateY(-1px);
    }
  }

  /* Cards */
  .nf-card {
    background: #fff;
    border: 1px solid rgba(0,0,0,.08);
    border-radius: 18px;
    padding: 26px;
    box-shadow: 0 2px 14px rgba(0,0,0,.04);
  }

  .nf-card-label {
    font-size: 11px; font-weight: 600;
    letter-spacing: .08em; text-transform: uppercase;
    color: rgba(0,0,0,.38);
    font-family: 'DM Mono', ui-monospace, monospace;
    margin-bottom: 18px; display: block;
  }

  /* Stat chip */
  .nf-stat {
    display: flex; flex-direction: column; align-items: center;
    padding: 15px 18px; border-radius: 14px;
    background: #fff; border: 1px solid rgba(0,0,0,.07);
    box-shadow: 0 1px 4px rgba(0,0,0,.03);
    min-width: 80px;
  }
  .nf-stat-num { font-size: 22px; font-weight: 700; line-height: 1; }
  .nf-stat-lbl {
    font-size: 11px; color: rgba(0,0,0,.4);
    margin-top: 4px;
    font-family: 'DM Mono', ui-monospace, monospace;
    letter-spacing: .05em; white-space: nowrap;
  }

  /* Ticker */
  .nf-ticker-wrap {
    border-top: 1px solid rgba(0,0,0,.07);
    border-bottom: none;
    background: rgba(0,0,0,.015);
    overflow: hidden;
    padding: 10px 0;
    position: relative; z-index: 1;
  }
  .nf-ticker-inner {
    display: flex; gap: 36px;
    width: max-content;
    animation: ticker-scroll 30s linear infinite;
  }
  .nf-ticker-item {
    font-size: 11.5px; font-weight: 500;
    color: rgba(0,0,0,.32); white-space: nowrap;
    font-family: 'DM Mono', ui-monospace, monospace;
    letter-spacing: .06em;
  }

  /* Checklist */
  .nf-check-item {
    display: flex; align-items: center; gap: 10px;
    font-size: 13.5px; padding-bottom: 12px;
    border-bottom: 1px solid rgba(0,0,0,.05);
    margin-bottom: 12px;
  }
  .nf-check-item:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
  .nf-check-box {
    width: 19px; height: 19px; border-radius: 6px;
    flex-shrink: 0; display: flex; align-items: center; justify-content: center;
    transition: background .2s, border .2s;
  }

  /* Topic skill orb */
  .nf-skill-tag {
    padding: 6px 13px; border-radius: 8px;
    font-size: 13px; font-weight: 500;
    white-space: nowrap;
    font-family: 'DM Sans', system-ui, sans-serif;
    text-decoration: none;
    transition: opacity .15s;
  }
  .nf-skill-tag:hover { opacity: .78; }

  /* What's coming row */
  .nf-feature-row {
    display: flex; gap: 12px; align-items: flex-start;
    padding-bottom: 15px; margin-bottom: 15px;
    border-bottom: 1px solid rgba(0,0,0,.05);
  }
  .nf-feature-row:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }

  /* notify bar */
  .nf-notify {
    border-radius: 14px; padding: 20px 22px;
    display: flex; align-items: center; justify-content: space-between;
    gap: 16px; flex-wrap: wrap; margin-bottom: 30px;
  }

  /* 404 large number */
  .nf-num {
    font-size: clamp(7.5rem, 20vw, 13rem);
    font-weight: 800; line-height: 1;
    letter-spacing: -.04em; color: #111;
    position: relative; user-select: none;
    display: inline-block;
  }
  .nf-num-ghost {
    position: absolute; inset: 0;
    font-size: clamp(7.5rem, 20vw, 13rem);
    font-weight: 800; line-height: 1;
    letter-spacing: -.04em;
    transform: translate(5px, 5px);
    pointer-events: none;
    opacity: .07;
  }

  /* Divider with label */
  .nf-divider {
    display: flex; align-items: center; gap: 14px;
    width: 100%; margin: 6px 0 26px;
  }
  .nf-divider-line { flex: 1; height: 1px; background: rgba(0,0,0,.09); }
  .nf-divider-label {
    font-size: 11px; color: rgba(0,0,0,.32);
    font-family: 'DM Mono', ui-monospace, monospace;
    letter-spacing: .1em; white-space: nowrap;
  }

  /* Two col grid */
  .nf-two-col {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(268px, 1fr));
    gap: 18px; margin-bottom: 28px;
  }

  /* Progress ring container */
  .nf-ring-wrap {
    position: relative; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
  }
  .nf-ring-label {
    position: absolute; inset: 0;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
  }
`;

// ─── Animation variants ───────────────────────────────────────────────────────

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  show: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
  },
};

// ─── Background ───────────────────────────────────────────────────────────────

function Background({ accent }: { accent: string }) {
  return (
    <div className="nf-bg">
      <div className="nf-bg-base" />
      <div className="nf-bg-grid" />
      <div className="nf-orb nf-orb-1" style={{ background: `radial-gradient(circle, ${accent}26 0%, transparent 65%)` }} />
      <div className="nf-orb nf-orb-2" style={{ background: `radial-gradient(circle, ${accent}19 0%, transparent 65%)` }} />
      <div className="nf-orb nf-orb-3" style={{ background: `radial-gradient(circle, ${accent}12 0%, transparent 65%)` }} />
    </div>
  );
}

// ─── Topbar ───────────────────────────────────────────────────────────────────

function Topbar({ accent, pill }: { accent: string; pill: string }) {
  return (
    <div className="nf-topbar">
      <Link to="/" className="nf-logo">
        <div className="nf-logo-mark" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}bb)` }}>
          ⚡
        </div>
        <span className="nf-logo-name">LearnHub</span>
      </Link>
      <span className="nf-pill" style={{ background: `${accent}13`, border: `1px solid ${accent}28`, color: accent }}>
        <span className="nf-pill-dot" style={{ background: accent }} />
        {pill}
      </span>
    </div>
  );
}

// ─── Ticker ───────────────────────────────────────────────────────────────────

function Ticker() {
  const topics = [
    "HTML","CSS","JavaScript","React","Node.js","Python","Django",
    "Laravel","Docker","Kubernetes","Linux","Git","TypeScript",
    "Vue.js","AWS","Data Structures","Algorithms","PostgreSQL","MongoDB","Next.js",
  ];
  const doubled = [...topics, ...topics];
  return (
    <div className="nf-ticker-wrap">
      <div className="nf-ticker-inner">
        {doubled.map((t, i) => (
          <span key={i} className="nf-ticker-item">{t}</span>
        ))}
      </div>
    </div>
  );
}

// ─── Progress ring ────────────────────────────────────────────────────────────

function Ring({ pct, accent, size = 96 }: { pct: number; accent: string; size?: number }) {
  const r = (size - 14) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", display: "block" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(0,0,0,.07)" strokeWidth="7" />
      <circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={accent} strokeWidth="7" strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={circ}
        style={{
          strokeDashoffset: offset,
          transition: `stroke-dashoffset 1.1s cubic-bezier(.16,1,.3,1) .5s`,
        }}
      />
    </svg>
  );
}

// ─── Skill tag ────────────────────────────────────────────────────────────────

function SkillTag({ label }: { label: string }) {
  const palette = ["#6366f1","#f59e0b","#10b981","#3b82f6","#8b5cf6","#ec4899","#14b8a6","#f97316","#ef4444","#84cc16"];
  const accent = palette[(label.charCodeAt(0) + label.length) % palette.length];
  return (
    <Link
      to={`/${label.toLowerCase().replace(/\s+/g, "-")}-introduction`}
      className="nf-skill-tag"
      style={{ background: `${accent}12`, border: `1px solid ${accent}24`, color: accent }}
    >
      {label}
    </Link>
  );
}

// ─── Back arrow icon ─────────────────────────────────────────────────────────

function IconBack() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M12 5l-7 7 7 7"/>
    </svg>
  );
}

// ─── Check icon ───────────────────────────────────────────────────────────────

function IconCheck() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M1.5 5l2.5 2.5L8.5 2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ─── 404 Page ─────────────────────────────────────────────────────────────────

function NotFoundPage() {
  const ACCENT = "#6366f1";

  return (
    <>
      <style>{GLOBAL_STYLES}</style>
      <div className="nf-page">
        <Background accent={ACCENT} />
        <Topbar accent={ACCENT} pill="404 Error" />

        <motion.div
          className="nf-main"
          variants={stagger} initial="hidden" animate="show"
        >
          <div style={{ maxWidth: "520px", width: "100%", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>

            {/* Big number */}
            <motion.div variants={fadeUp} style={{ marginBottom: "4px" }}>
              <span className="nf-num" style={{ color: ACCENT }}>
                <span className="nf-num-ghost" style={{ color: ACCENT }}>404</span>
                404
              </span>
            </motion.div>

            {/* Divider */}
            <motion.div variants={fadeUp} className="nf-divider">
              <div className="nf-divider-line" />
              <span className="nf-divider-label">page not found</span>
              <div className="nf-divider-line" />
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={fadeUp} style={{
              fontSize: "clamp(22px, 5vw, 30px)",
              fontWeight: 700, color: "#111",
              letterSpacing: "-0.025em", lineHeight: 1.2,
              margin: "0 0 14px",
            }}>
              You seem a little lost
            </motion.h1>

            {/* Sub */}
            <motion.p variants={fadeUp} style={{
              fontSize: "15.5px", color: "rgba(0,0,0,.48)",
              lineHeight: 1.72, margin: "0 0 32px",
              maxWidth: "390px",
            }}>
              That page doesn't exist. But don't worry — everything you need to learn
              web development is just one click away.
            </motion.p>

            {/* Stats */}
            <motion.div variants={fadeUp} style={{
              display: "flex", gap: "10px", justifyContent: "center",
              flexWrap: "wrap", marginBottom: "34px",
            }}>
              {[
                { num: "50+", lbl: "topics", color: ACCENT },
                { num: "100%", lbl: "free",  color: "#10b981" },
                { num: "∞",   lbl: "examples", color: "#f59e0b" },
              ].map(s => (
                <div key={s.lbl} className="nf-stat">
                  <span className="nf-stat-num" style={{ color: s.color }}>{s.num}</span>
                  <span className="nf-stat-lbl">{s.lbl}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA row */}
            <motion.div variants={fadeUp} style={{
              display: "flex", gap: "11px", flexWrap: "wrap", justifyContent: "center",
            }}>
              <Link
                to="/"
                className="nf-btn-primary"
                style={{
                  background: ACCENT,
                  boxShadow: `0 4px 18px ${ACCENT}44, 0 1px 4px ${ACCENT}30`,
                }}
              >
                <IconBack />
                Back to Home
              </Link>
              <Link to="/" className="nf-btn-ghost">
                Browse tutorials
              </Link>
            </motion.div>

          </div>
        </motion.div>

        <Ticker />
      </div>
    </>
  );
}

// ─── Coming Soon Page ─────────────────────────────────────────────────────────

function ComingSoonPage({ skill }: { skill: string }) {
  // Deterministic accent per skill
  const palette = ["#6366f1","#f59e0b","#10b981","#3b82f6","#8b5cf6","#ec4899","#14b8a6","#f97316"];
  const ACCENT = palette[(skill.charCodeAt(0) + skill.length) % palette.length];

  // Deterministic progress (30–72%)
  const progress = 30 + ((skill.charCodeAt(0) * 11 + skill.length * 7) % 42);
  const weeks = Math.max(1, Math.ceil((100 - progress) / 20));

  // Related skills (nearby in array)
  const idx = skills.indexOf(skill);
  const related = skills.filter((s, i) => Math.abs(i - idx) <= 5 && s !== skill).slice(0, 5);

  const checklist = [
    { done: progress >= 40, label: "Curriculum outline complete" },
    { done: progress >= 55, label: "Core lessons written" },
    { done: progress >= 68, label: "Code examples added" },
    { done: false, label: "Interview prep section" },
  ];

  return (
    <>
      <style>{GLOBAL_STYLES}</style>
      <div className="nf-page">
        <Background accent={ACCENT} />
        <Topbar accent={ACCENT} pill="Coming Soon" />

        <motion.div
          className="nf-main"
          variants={stagger} initial="hidden" animate="show"
          style={{ alignItems: "flex-start", padding: "44px 24px 40px" }}
        >
          <div style={{ maxWidth: "680px", width: "100%" }}>

            {/* Pill */}
            <motion.div variants={fadeUp} style={{ marginBottom: "18px" }}>
              <span className="nf-pill" style={{ background: `${ACCENT}13`, border: `1px solid ${ACCENT}28`, color: ACCENT }}>
                <span className="nf-pill-dot" style={{ background: ACCENT }} />
                Under construction
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1 variants={fadeUp} style={{
              fontSize: "clamp(30px, 7vw, 52px)",
              fontWeight: 800, color: "#111",
              letterSpacing: "-0.03em", lineHeight: 1.06,
              margin: "0 0 16px",
            }}>
              {skill}{" "}
              <span style={{ color: ACCENT }}>tutorial</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={fadeUp} style={{
              fontSize: "16px", color: "rgba(0,0,0,.48)",
              lineHeight: 1.72, margin: "0 0 36px", maxWidth: "480px",
            }}>
              We're building a beginner-friendly,{" "}
              <span style={{ color: "#111", fontWeight: 600 }}>{skill}</span> tutorial —
              step-by-step lessons, real examples, practice exercises, and interview prep.
              No jargon. No fluff.
            </motion.p>

            {/* Two column cards */}
            <div className="nf-two-col">

              {/* Progress card */}
              <motion.div variants={fadeUp} className="nf-card">
                <span className="nf-card-label">Build progress</span>

                <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "22px" }}>
                  <div className="nf-ring-wrap">
                    <Ring pct={progress} accent={ACCENT} size={96} />
                    <div className="nf-ring-label">
                      <span style={{ fontSize: "18px", fontWeight: 800, color: ACCENT, lineHeight: 1 }}>{progress}%</span>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#111", marginBottom: "5px" }}>
                      In progress
                    </div>
                    <div style={{ fontSize: "13px", color: "rgba(0,0,0,.42)", lineHeight: 1.5 }}>
                      Estimated{" "}
                      <span style={{ color: ACCENT, fontWeight: 600 }}>
                        {weeks} week{weeks > 1 ? "s" : ""}
                      </span>{" "}
                      to launch
                    </div>
                  </div>
                </div>

                {/* Checklist */}
                {checklist.map((c, i) => (
                  <div key={i} className="nf-check-item">
                    <div
                      className="nf-check-box"
                      style={{
                        background: c.done ? ACCENT : "transparent",
                        border: `2px solid ${c.done ? ACCENT : "rgba(0,0,0,.14)"}`,
                      }}
                    >
                      {c.done && <IconCheck />}
                    </div>
                    <span style={{ color: c.done ? "#111" : "rgba(0,0,0,.36)", fontWeight: c.done ? 500 : 400, fontSize: "13.5px" }}>
                      {c.label}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* What's coming card */}
              <motion.div variants={fadeUp} className="nf-card">
                <span className="nf-card-label">What's coming</span>

                {[
                  { emoji: "📖", title: "Step-by-step lessons", desc: "From absolute zero to confident" },
                  { emoji: "💻", title: "Real code examples",   desc: "Copy-paste ready snippets" },
                  { emoji: "🧩", title: "Practice exercises",   desc: "Reinforce every new concept" },
                  { emoji: "🎯", title: "Interview prep",       desc: "Common questions answered" },
                ].map((row, i) => (
                  <div key={i} className="nf-feature-row">
                    <span style={{ fontSize: "20px", lineHeight: 1, marginTop: "1px", flexShrink: 0 }}>{row.emoji}</span>
                    <div>
                      <div style={{ fontSize: "13.5px", fontWeight: 600, color: "#111", lineHeight: 1.3 }}>{row.title}</div>
                      <div style={{ fontSize: "12px", color: "rgba(0,0,0,.38)", marginTop: "2px" }}>{row.desc}</div>
                    </div>
                  </div>
                ))}
              </motion.div>

            </div>

            {/* Related topics */}
            {related.length > 0 && (
              <motion.div variants={fadeUp} style={{ marginBottom: "26px" }}>
                <span className="nf-card-label" style={{ display: "block", marginBottom: "11px" }}>
                  Available now · related topics
                </span>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {related.map(s => <SkillTag key={s} label={s} />)}
                </div>
              </motion.div>
            )}

            {/* Notify bar */}
            <motion.div variants={fadeUp} className="nf-notify"
              style={{ background: `${ACCENT}0d`, border: `1px solid ${ACCENT}26` }}
            >
              <div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "#111", marginBottom: "3px" }}>
                  We update tutorials weekly
                </div>
                <div style={{ fontSize: "13px", color: "rgba(0,0,0,.44)" }}>
                  Check back soon — {skill} is actively being built.
                </div>
              </div>
              <div style={{
                display: "flex", alignItems: "center", gap: "7px",
                padding: "9px 18px", borderRadius: "9px",
                background: ACCENT, color: "#fff",
                fontSize: "13px", fontWeight: 600, whiteSpace: "nowrap",
                flexShrink: 0,
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
                Stay updated
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div variants={fadeUp} style={{ display: "flex", gap: "11px", flexWrap: "wrap" }}>
              <Link
                to="/"
                className="nf-btn-primary"
                style={{
                  background: ACCENT,
                  boxShadow: `0 4px 18px ${ACCENT}44, 0 1px 4px ${ACCENT}30`,
                }}
              >
                <IconBack />
                Back to Home
              </Link>
              <Link to="/" className="nf-btn-ghost">
                Browse what's ready
              </Link>
            </motion.div>

          </div>
        </motion.div>

        <Ticker />
      </div>
    </>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

const NotFound = () => {
  const location = useLocation();
  const { skill } = useParams<{ skill: string }>();

  useEffect(() => {
    console.warn("[NotFound] →", location.pathname);
  }, [location.pathname]);

  return skill && skills.includes(skill)
    ? <ComingSoonPage skill={skill} />
    : <NotFoundPage />;
};

export default NotFound;