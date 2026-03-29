import { useLocation, useParams, Link } from "react-router-dom";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { BookOpen, ArrowLeft, TriangleAlert, Zap } from "lucide-react";

// ─── Constants ───────────────────────────────────────────────────────────────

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

const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#@$%&|~";

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useGlitchText(text: string, active: boolean) {
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    if (!active) { setDisplay(text); return; }
    let frame = 0;
    let raf: number;
    const tick = () => {
      setDisplay(
        text.split("").map((char, i) =>
          i < frame / 2
            ? text[i]
            : char === " " ? " " : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
        ).join("")
      );
      frame++;
      if (frame < 24) raf = requestAnimationFrame(tick);
      else setDisplay(text);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, text]);
  return display;
}

function useMagneticCursor(strength = 0.4) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  }, [x, y, strength]);

  const handleMouseLeave = useCallback(() => {
    x.set(0); y.set(0);
  }, [x, y]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return { ref, springX, springY };
}

// ─── Particle Spark ──────────────────────────────────────────────────────────

interface Spark { id: number; x: number; y: number; angle: number; speed: number; size: number; }

function SparkField({ trigger }: { trigger: number }) {
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    if (!trigger) return;
    const newSparks: Spark[] = Array.from({ length: 16 }, (_, i) => ({
      id: Date.now() + i,
      x: 50 + (Math.random() - 0.5) * 30,
      y: 50 + (Math.random() - 0.5) * 20,
      angle: Math.random() * 360,
      speed: 50 + Math.random() * 80,
      size: 2 + Math.random() * 3,
    }));
    setSparks(newSparks);
    const t = setTimeout(() => setSparks([]), 700);
    return () => clearTimeout(t);
  }, [trigger]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
      <AnimatePresence>
        {sparks.map((s) => {
          const rad = (s.angle * Math.PI) / 180;
          const hue = Math.random() > 0.5 ? 0 : 25;
          return (
            <motion.div
              key={s.id}
              className="absolute rounded-full"
              style={{
                width: s.size, height: s.size,
                left: `${s.x}%`, top: `${s.y}%`,
                background: `hsl(${hue}, 100%, 65%)`,
                boxShadow: `0 0 6px 2px hsl(${hue}, 100%, 65%)`,
              }}
              initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              animate={{
                opacity: 0,
                x: Math.cos(rad) * s.speed,
                y: Math.sin(rad) * s.speed,
                scale: 0,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}

// ─── Scanline Overlay ────────────────────────────────────────────────────────

function Scanlines() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)",
        mixBlendMode: "multiply",
      }}
    />
  );
}

// ─── Animated Background ─────────────────────────────────────────────────────

function DangerBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* Deep red blob top-left */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-48 -left-48 w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(220,38,38,0.4) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      {/* Orange blob bottom-right */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25], y: [-20, 20, -20] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute -bottom-48 -right-48 w-[560px] h-[560px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(234,88,12,0.35) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />
      {/* Crimson center halo */}
      <motion.div
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full"
        style={{
          background: "radial-gradient(ellipse, rgba(185,28,28,0.25) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(220,38,38,1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Noise */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

// ─── Glitch 404 Number ────────────────────────────────────────────────────────

function Glitch404() {
  const [hovered, setHovered] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => p + 1), 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="relative select-none cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Base layer */}
      <motion.div
        animate={hovered ? { x: [0, -4, 4, -2, 2, 0], y: [0, 2, -2, 1, -1, 0] } : {}}
        transition={{ duration: 0.3 }}
        style={{
          fontFamily: "'Bebas Neue', 'Oswald', sans-serif",
          fontSize: "clamp(7rem, 22vw, 13rem)",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          lineHeight: 1,
          background:
            "linear-gradient(170deg, #fff 0%, rgba(252,165,165,0.9) 40%, rgba(220,38,38,1) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 0 40px rgba(220,38,38,0.6))",
        }}
      >
        404
      </motion.div>

      {/* Glitch red layer */}
      <motion.div
        key={phase}
        className="absolute inset-0 pointer-events-none"
        style={{
          fontFamily: "'Bebas Neue', 'Oswald', sans-serif",
          fontSize: "clamp(7rem, 22vw, 13rem)",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          lineHeight: 1,
          color: "rgba(239,68,68,0.7)",
          mixBlendMode: "screen",
        }}
        animate={{
          x: [0, -6, 0, 8, 0, -3, 0],
          opacity: [0, 0.8, 0, 0.6, 0, 0.4, 0],
          clipPath: [
            "inset(40% 0 50% 0)",
            "inset(10% 0 80% 0)",
            "inset(60% 0 20% 0)",
            "inset(0% 0 100% 0)",
          ],
        }}
transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
      >
        404
      </motion.div>

      {/* Glitch cyan layer */}
      <motion.div
        key={`c-${phase}`}
        className="absolute inset-0 pointer-events-none"
        style={{
          fontFamily: "'Bebas Neue', 'Oswald', sans-serif",
          fontSize: "clamp(7rem, 22vw, 13rem)",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          lineHeight: 1,
          color: "rgba(6,182,212,0.5)",
          mixBlendMode: "screen",
        }}
        animate={{
          x: [0, 6, 0, -5, 0],
          opacity: [0, 0.6, 0, 0.5, 0],
          clipPath: [
            "inset(60% 0 30% 0)",
            "inset(20% 0 60% 0)",
            "inset(0% 0 100% 0)",
          ],
        }}
transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        404
      </motion.div>
    </div>
  );
}

// ─── Danger Button ────────────────────────────────────────────────────────────

function DangerButton({ to, label }: { to: string; label: string }) {
  const [sparkTrigger, setSparkTrigger] = useState(0);
  const [hovered, setHovered] = useState(false);
  const { ref, springX, springY } = useMagneticCursor(0.55);

  return (
    <div ref={ref} className="relative inline-block">
      <SparkField trigger={sparkTrigger} />
      <motion.div
        style={{ x: springX, y: springY }}
        whileTap={{ scale: 0.95 }}
        onHoverStart={() => { setHovered(true); setSparkTrigger((t) => t + 1); }}
        onHoverEnd={() => setHovered(false)}
      >
        <Link
          to={to}
          className="group relative inline-flex items-center gap-3 px-9 py-4 rounded-xl font-bold text-sm overflow-hidden"
          style={{
            fontFamily: "'Barlow', sans-serif",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            background: hovered
              ? "linear-gradient(135deg, #dc2626, #b91c1c)"
              : "linear-gradient(135deg, #7f1d1d, #991b1b)",
            border: `1px solid ${hovered ? "rgba(252,165,165,0.5)" : "rgba(220,38,38,0.4)"}`,
            boxShadow: hovered
              ? "0 0 60px rgba(220,38,38,0.7), 0 0 120px rgba(220,38,38,0.3), inset 0 1px 0 rgba(255,255,255,0.1)"
              : "0 0 24px rgba(185,28,28,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
            color: "#fff",
            textDecoration: "none",
            transition: "all 0.25s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          {/* Shimmer sweep */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={hovered ? { x: ["-100%", "200%"] } : { x: "-100%" }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
              width: "60%",
            }}
          />
          <ArrowLeft size={15} className="relative z-10" />
          <span className="relative z-10">{label}</span>
          <Zap size={13} className="relative z-10 opacity-70" />
        </Link>
      </motion.div>
    </div>
  );
}

// ─── Danger Card (3D tilt + hover glow) ──────────────────────────────────────

function DangerCard({ children }: { children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [7, -7]), {
    stiffness: 180,
    damping: 28,
  });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-7, 7]), {
    stiffness: 180,
    damping: 28,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", transformPerspective: 900 }}
      className="relative rounded-2xl px-10 py-12 max-w-lg w-full text-center"
    >
      {/* Glass background */}
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: hovered ? "rgba(10,3,3,0.78)" : "rgba(8,2,2,0.65)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: hovered
            ? "1px solid rgba(220,38,38,0.55)"
            : "1px solid rgba(185,28,28,0.25)",
          boxShadow: hovered
            ? "0 0 80px rgba(185,28,28,0.35), 0 0 160px rgba(185,28,28,0.14), inset 0 1px 0 rgba(252,165,165,0.08)"
            : "0 0 40px rgba(120,10,10,0.2), inset 0 1px 0 rgba(255,255,255,0.03)",
          transition: "all 0.4s ease",
        }}
      />
      {/* Corner brackets */}
      {(["top-0 left-0","top-0 right-0","bottom-0 left-0","bottom-0 right-0"] as const).map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos} w-5 h-5 pointer-events-none`}
          style={{
            borderTop: i < 2 ? "2px solid rgba(220,38,38,0.65)" : "none",
            borderBottom: i >= 2 ? "2px solid rgba(220,38,38,0.65)" : "none",
            borderLeft: i % 2 === 0 ? "2px solid rgba(220,38,38,0.65)" : "none",
            borderRight: i % 2 !== 0 ? "2px solid rgba(220,38,38,0.65)" : "none",
            borderRadius:
              i === 0 ? "8px 0 0 0" : i === 1 ? "0 8px 0 0" : i === 2 ? "0 0 0 8px" : "0 0 8px 0",
            opacity: hovered ? 1 : 0.45,
            transition: "opacity 0.4s ease",
          }}
        />
      ))}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

// ─── Blinking Threat Badge ────────────────────────────────────────────────────

function ThreatBadge({ label }: { label: string }) {
  return (
    <motion.div
      animate={{ opacity: [1, 0.55, 1] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-5 tracking-widest uppercase"
      style={{
        background: "rgba(220,38,38,0.12)",
        border: "1px solid rgba(220,38,38,0.35)",
        color: "rgba(252,165,165,0.95)",
        fontFamily: "'Barlow', sans-serif",
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: "#ef4444", boxShadow: "0 0 6px #ef4444" }}
      />
      {label}
    </motion.div>
  );
}

// ─── Page Shell ───────────────────────────────────────────────────────────────

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
      style={{ background: "#030009", cursor: "crosshair" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&family=Barlow:wght@400;500;600;700&display=swap');
      `}</style>
      <DangerBackground />
      <Scanlines />
      <div className="relative z-10 w-full flex justify-center">{children}</div>
    </div>
  );
}

// ─── Animation Variants ───────────────────────────────────────────────────────

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

import type { Variants } from "framer-motion";

const rise: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1], // ✅ FIX
    },
  },
};

// ─── 404 Page ─────────────────────────────────────────────────────────────────

function NotFoundPage() {
  const [glitchActive, setGlitchActive] = useState(false);
  const subtitleText = "CRITICAL SYSTEM FAILURE";
  const glitchedTitle = useGlitchText(subtitleText, glitchActive);

  useEffect(() => {
    const id = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 800);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <PageShell>
      <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col items-center">
        <DangerCard>
          {/* Warning icon */}
          <motion.div variants={rise}>
            <div
              className="mx-auto mb-4 w-14 h-14 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(220,38,38,0.2), rgba(185,28,28,0.1))",
                border: "1px solid rgba(220,38,38,0.4)",
                boxShadow: "0 0 30px rgba(220,38,38,0.3)",
              }}
            >
              <TriangleAlert className="text-red-400" size={26} />
            </div>
          </motion.div>

          {/* Big glitch 404 */}
          <motion.div variants={rise}>
            <Glitch404 />
          </motion.div>

          {/* Glitching subtitle */}
          <motion.div variants={rise}>
            <div
              className="mb-1 text-xs tracking-[0.3em] font-bold"
              style={{ fontFamily: "'DM Mono', monospace", color: "rgba(220,38,38,0.9)" }}
            >
              {glitchedTitle}
            </div>
          </motion.div>

          {/* Threat badge */}
          <motion.div variants={rise}>
            <ThreatBadge label="Route Access Denied" />
          </motion.div>

          {/* Copy */}
          <motion.p
            variants={rise}
            className="mb-8 leading-relaxed"
            style={{ fontFamily: "'Barlow', sans-serif", color: "rgba(203,213,225,0.7)", fontSize: "0.92rem" }}
          >
            The path you tried to reach has been{" "}
            <span style={{ color: "rgba(252,165,165,0.9)", fontWeight: 600 }}>terminated</span> or
            never existed. All access attempts are{" "}
            <span style={{ color: "rgba(252,165,165,0.9)", fontWeight: 600 }}>logged and flagged</span>.
          </motion.p>

          {/* CTA */}
          <motion.div variants={rise}>
            <DangerButton to="/" label="Abort & Return" />
          </motion.div>

          {/* Terminal footer */}
          <motion.div
            variants={rise}
            className="mt-8 pt-5 text-left"
            style={{ borderTop: "1px solid rgba(185,28,28,0.2)" }}
          >
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.68rem",
                color: "rgba(100,116,139,0.6)",
                lineHeight: 1.8,
              }}
            >
              <span style={{ color: "rgba(220,38,38,0.6)" }}>ERR</span> · STATUS_404 · PATH_NOT_FOUND
              <br />
              <span style={{ color: "rgba(220,38,38,0.6)" }}>SYS</span> · TIMESTAMP_{Date.now()} · NODE_DEAD
            </div>
          </motion.div>
        </DangerCard>
      </motion.div>
    </PageShell>
  );
}

// ─── Coming Soon Page ─────────────────────────────────────────────────────────

function ComingSoonPage({ skill }: { skill: string }) {
  return (
    <PageShell>
      <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col items-center">
        <DangerCard>
          <motion.div variants={rise}>
            <div
              className="mx-auto mb-5 w-14 h-14 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(220,38,38,0.2), rgba(234,88,12,0.15))",
                border: "1px solid rgba(220,38,38,0.4)",
                boxShadow: "0 0 30px rgba(220,38,38,0.3)",
              }}
            >
              <BookOpen className="text-red-400" size={26} />
            </div>
          </motion.div>

          <motion.div variants={rise}>
            <ThreatBadge label="Content Deploying" />
          </motion.div>

          <motion.h1
            variants={rise}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "3rem",
              letterSpacing: "0.05em",
              lineHeight: 1.1,
              marginBottom: "0.5rem",
              background:
                "linear-gradient(135deg, #fff 30%, rgba(252,165,165,0.9) 70%, rgba(220,38,38,1))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 20px rgba(220,38,38,0.4))",
            }}
          >
            {skill}
          </motion.h1>

          <motion.div
            variants={rise}
            className="text-xs tracking-[0.25em] mb-6 font-semibold"
            style={{ fontFamily: "'DM Mono', monospace", color: "rgba(220,38,38,0.7)" }}
          >
            COURSE · INITIALIZING
          </motion.div>

          <motion.p
            variants={rise}
            className="mb-8 leading-relaxed"
            style={{ fontFamily: "'Barlow', sans-serif", color: "rgba(203,213,225,0.7)", fontSize: "0.92rem" }}
          >
            High-caliber{" "}
            <span style={{ color: "rgba(252,165,165,0.9)", fontWeight: 600 }}>{skill}</span>{" "}
            content is being armed and deployed. Standby for launch. 🚀
          </motion.p>

          <motion.div variants={rise}>
            <DangerButton to="/" label="Return to Base" />
          </motion.div>
        </DangerCard>
      </motion.div>
    </PageShell>
  );
}

// ─── Root Export ──────────────────────────────────────────────────────────────

const NotFound = () => {
  const location = useLocation();
  const { skill } = useParams<{ skill: string }>();

  useEffect(() => {
    console.error("404 Error:", location.pathname);
  }, [location.pathname]);

  return skill && skills.includes(skill)
    ? <ComingSoonPage skill={skill} />
    : <NotFoundPage />;
};

export default NotFound;