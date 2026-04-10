import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowRight, Zap, Star, Code2, Layers, Globe, Send, ChevronDown } from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface Project {
  id: number;
  title: string;
  tag: string;
  color: string;
  accent: string;
  desc: string;
  stack: string[];
}

// ─── Data ──────────────────────────────────────────────────────────────────────
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Dev Portfolio",
    tag: "Most Popular",
    color: "#0ff",
    accent: "rgba(0,255,255,0.08)",
    desc: "Full-stack portfolio with animated hero, project showcases, skills, contact form & dark/light toggle.",
    stack: ["React", "Tailwind", "Framer Motion"],
  },
  {
    id: 2,
    title: "Design Portfolio",
    tag: "Trending",
    color: "#f0f",
    accent: "rgba(255,0,255,0.08)",
    desc: "Dribbble-level UI portfolio with 3D card hovers, smooth scroll & custom cursor magic.",
    stack: ["Next.js", "GSAP", "Three.js"],
  },
  {
    id: 3,
    title: "Final Year Project",
    tag: "Best Value",
    color: "#fa0",
    accent: "rgba(255,170,0,0.08)",
    desc: "Full MERN stack web app with auth, dashboards, APIs & deployment. Ready to submit.",
    stack: ["MongoDB", "Express", "React", "Node"],
  },
  {
    id: 4,
    title: "Startup Landing",
    tag: "New",
    color: "#6f6",
    accent: "rgba(100,255,100,0.08)",
    desc: "Conversion-optimized landing page with micro-animations, pricing tables & waitlist form.",
    stack: ["React", "Tailwind", "Supabase"],
  },
];

const FEATURES = [
  { icon: <Zap size={20} />, label: "Delivered in 15-20 Days", color: "#0ff" },
  { icon: <Star size={20} />, label: "Impresses Professors & Recruiters", color: "#fa0" },
  { icon: <Code2 size={20} />, label: "Clean, Documented Code", color: "#f0f" },
  { icon: <Layers size={20} />, label: "Mobile Responsive by Default", color: "#6f6" },
  { icon: <Globe size={20} />, label: "Deployed & Live on the Web", color: "#0ff" },
];

// ─── Magnetic Button ────────────────────────────────────────────────────────────
const MagneticButton = ({ children, href }: { children: React.ReactNode; href?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };

  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy, display: "inline-block" }}
    >
      <motion.a
        href={href || "#order"}
        className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl px-8 py-4 text-sm font-bold tracking-widest text-black uppercase"
        style={{ background: "linear-gradient(135deg, #0ff 0%, #6f6 100%)" }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
      >
        <motion.span
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)" }}
          initial={{ x: "-150%" }}
          whileHover={{ x: "150%" }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
        />
        <motion.span
          className="pointer-events-none absolute inset-0 rounded-2xl"
          initial={{ boxShadow: "0 0 0px #0ff0" }}
          whileHover={{ boxShadow: "0 0 40px #0ff9, 0 0 80px #6f64" }}
          transition={{ duration: 0.3 }}
        />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.a>
    </motion.div>
  );
};

// ─── 3D Tilt Card ────────────────────────────────────────────────────────────────
const TiltCard = ({ project }: { project: Project }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [12, -12]);
  const rotateY = useTransform(x, [-100, 100], [-12, 12]);
  const glowX = useTransform(x, [-100, 100], [0, 100]);
  const glowY = useTransform(y, [-100, 100], [0, 100]);
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => { x.set(0); y.set(0); setHovered(false); }}
      onMouseEnter={() => setHovered(true)}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 900 }}
      className="relative cursor-pointer"
    >
      {/* Glow behind card */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="pointer-events-none absolute -inset-4 rounded-3xl"
            style={{ background: project.accent.replace("0.08", "0.25"), filter: "blur(30px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      <motion.div
        className="relative z-10 rounded-3xl border p-7 h-full flex flex-col gap-4 overflow-hidden"
        style={{
          borderColor: hovered ? project.color + "55" : "rgba(255,255,255,0.07)",
          background: hovered ? project.accent : "rgba(12,12,20,0.9)",
          backdropFilter: "blur(20px)",
          boxShadow: hovered ? `0 0 0 1px ${project.color}33, 0 24px 64px rgba(0,0,0,0.6)` : "0 8px 32px rgba(0,0,0,0.4)",
          transition: "border-color 0.3s, background 0.3s, box-shadow 0.3s",
        }}
      >
        {/* Spotlight inside card */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100"
          style={{
            background: useTransform(
              [glowX, glowY],
              ([gx, gy]) =>
                `radial-gradient(200px circle at ${gx}% ${gy}%, ${project.color}18, transparent 70%)`
            ),
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        />

        <div className="flex items-start justify-between">
          <span
            className="rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest"
            style={{ borderColor: project.color + "55", color: project.color, background: project.color + "15" }}
          >
            {project.tag}
          </span>
          <motion.div
            animate={{ rotate: hovered ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 300 }}
            style={{ color: project.color }}
          >
            <ArrowRight size={18} />
          </motion.div>
        </div>

        <h3
          className="text-2xl font-black tracking-tight text-white"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif", letterSpacing: "0.03em", fontSize: "1.6rem" }}
        >
          {project.title}
        </h3>

        <p className="text-sm leading-relaxed text-slate-400 flex-1">{project.desc}</p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-lg px-2.5 py-1 text-[11px] font-semibold"
              style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.55)" }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 rounded-full"
          style={{ background: project.color }}
          initial={{ width: "0%" }}
          animate={{ width: hovered ? "100%" : "0%" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </motion.div>
    </motion.div>
  );
};

// ─── Custom Cursor ───────────────────────────────────────────────────────────────
export const CustomCursor = () => {
  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);
  const scx = useSpring(cx, { stiffness: 120, damping: 18 });
  const scy = useSpring(cy, { stiffness: 120, damping: 18 });

  useEffect(() => {
    const move = (e: globalThis.MouseEvent) => { cx.set(e.clientX); cy.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* Dot */}
      <motion.div
        className="pointer-events-none fixed z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400"
        style={{ left: cx, top: cy }}
      />
      {/* Ring */}
      <motion.div
        className="pointer-events-none fixed z-[9998] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/40"
        style={{ left: scx, top: scy }}
      />
    </>
  );
};

// ─── Glitch Text ─────────────────────────────────────────────────────────────────
const GlitchText = ({ text }: { text: string }) => (
  <span className="relative inline-block glitch-wrapper" data-text={text}>
    {text}
    <style>{`
      .glitch-wrapper { color: #fff; }
      .glitch-wrapper::before,
      .glitch-wrapper::after {
        content: attr(data-text);
        position: absolute;
        left: 0; top: 0;
        width: 100%; height: 100%;
        clip-path: polygon(0 30%, 100% 30%, 100% 50%, 0 50%);
      }
      .glitch-wrapper::before {
        color: #0ff;
        animation: glitch-before 3s infinite linear;
        text-shadow: 2px 0 #0ff;
      }
      .glitch-wrapper::after {
        color: #f0f;
        animation: glitch-after 3s infinite linear;
        text-shadow: -2px 0 #f0f;
      }
      @keyframes glitch-before {
        0%,90%,100% { opacity:0; transform:translate(0); }
        92% { opacity:1; transform:translate(-3px,1px); clip-path:polygon(0 20%,100% 20%,100% 40%,0 40%); }
        94% { opacity:1; transform:translate(3px,-1px); clip-path:polygon(0 55%,100% 55%,100% 70%,0 70%); }
        96% { opacity:0; }
      }
      @keyframes glitch-after {
        0%,91%,100% { opacity:0; transform:translate(0); }
        93% { opacity:1; transform:translate(3px,1px); clip-path:polygon(0 60%,100% 60%,100% 80%,0 80%); }
        95% { opacity:1; transform:translate(-3px,-2px); clip-path:polygon(0 10%,100% 10%,100% 28%,0 28%); }
        97% { opacity:0; }
      }
    `}</style>
  </span>
);

// ─── Animated Counter ─────────────────────────────────────────────────────────────
const Counter = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const dur = 1800;
        const step = (to / dur) * 16;
        const tick = () => {
          start += step;
          if (start < to) { setCount(Math.floor(start)); requestAnimationFrame(tick); }
          else setCount(to);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [to]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// ─── Main Page ────────────────────────────────────────────────────────────────────
const PortfolioServicePage = () => {
  const [formData, setFormData] = useState({ name: "", whatsapp: "", type: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hey! I want a ${formData.type || "portfolio"} website.\nName: ${formData.name}\nWhatsApp: ${formData.whatsapp}`;
    window.open(`https://wa.me/YOUR_NUMBER?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const, // ✅ tuple type ban jaata hai
    },
  },
};

  return (
    <div
      className="relative min-h-screen text-white overflow-x-hidden"
      style={{
        background: "#05050e",
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        cursor: "none",
      }}
    >
      <CustomCursor />

      {/* ── Global Styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;700&display=swap');
        ::selection { background: #0ff3; color: #0ff; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        .scan-line::after {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(0,255,255,0.012) 3px,
            rgba(0,255,255,0.012) 4px
          );
          pointer-events: none;
        }
      `}</style>

      {/* ── Ambient Background ── */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <motion.div
          className="absolute -top-60 left-[-20%] h-[700px] w-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,255,255,0.12) 0%, transparent 65%)", filter: "blur(80px)" }}
          animate={{ scale: [1, 1.1, 1], x: [0, 30, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-20%] right-[-10%] h-[600px] w-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,0,255,0.1) 0%, transparent 65%)", filter: "blur(80px)" }}
          animate={{ scale: [1, 1.15, 1], y: [0, -40, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(0,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* ════════════════ HERO ════════════════ */}
      <section className="scan-line relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pb-10 pt-24 text-center">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-4xl">
          {/* Badge */}
          <motion.div variants={fadeUp} className="mb-8 flex justify-center">
            <motion.span
              className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em]"
              style={{ borderColor: "#0ff4", color: "#0ff", background: "#0ff0d" }}
              animate={{ boxShadow: ["0 0 0px #0ff0", "0 0 20px #0ff5", "0 0 0px #0ff0"] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              For College Students — Limited Spots Open
            </motion.span>
          </motion.div>

          {/* Hero headline */}
          <motion.h1
            variants={fadeUp}
            className="mb-4 font-black uppercase leading-none text-white"
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: "clamp(3.5rem, 12vw, 9rem)",
              letterSpacing: "0.02em",
              lineHeight: 0.92,
            }}
          >
            Your Portfolio.{" "}
            <span
              style={{
                WebkitTextStroke: "2px #0ff",
                color: "transparent",
                textShadow: "0 0 60px #0ff8",
              }}
            >
              <GlitchText text="Deadly" />
            </span>{" "}
            Good.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-slate-400"
          >
            I build{" "}
            <span className="text-white font-medium">jaw-dropping portfolio websites & college projects</span>{" "}
            that make recruiters stop scrolling and professors say{" "}
            <span className="text-cyan-400 font-medium">"how did you build this?"</span>
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="#order">
              Get Mine Now <ArrowRight size={16} />
            </MagneticButton>
            <motion.a
              href="#projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
              whileHover={{ x: 4 }}
            >
              See Examples
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                →
              </motion.span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown size={14} />
        </motion.div>
      </section>

      {/* ════════════════ STATS ════════════════ */}
      <section className="relative z-10 border-y border-white/5 bg-white/[0.02] py-10">
        <div className="mx-auto grid max-w-4xl grid-cols-3 gap-6 px-4 text-center">
          {[
            { val: 50, suf: "+", label: "Projects Delivered" },
            { val: 15, suf: " Days", label: "Average Delivery" },
            { val: 100, suf: "%", label: "Client Satisfaction" },
          ].map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div
                className="text-4xl font-black"
                style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", color: "#0ff", letterSpacing: "0.05em" }}
              >
                <Counter to={s.val} suffix={s.suf} />
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-slate-500">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ════════════════ FEATURES ════════════════ */}
      <section className="relative z-10 py-20 px-4">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                viewport={{ once: true }}
                whileHover={{ x: 8, scale: 1.01 }}
                className="group flex items-center gap-4 rounded-2xl border border-white/5 px-6 py-4 cursor-default"
                style={{ background: "rgba(255,255,255,0.025)" }}
              >
                <motion.span
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
                  style={{ color: f.color, background: f.color + "18" }}
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                  transition={{ duration: 0.4 }}
                >
                  {f.icon}
                </motion.span>
                <span className="font-semibold text-slate-200 group-hover:text-white transition-colors">{f.label}</span>
                <motion.div
                  className="ml-auto h-px flex-1 max-w-[80px]"
                  style={{ background: f.color }}
                  initial={{ scaleX: 0, originX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ PROJECTS ════════════════ */}
      <section id="projects" className="relative z-10 py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <motion.div
            className="mb-14 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">What You Get</p>
            <h2
              className="text-5xl font-black uppercase text-white"
              style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.05em" }}
            >
              Pick Your Weapon
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <TiltCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ ORDER FORM ════════════════ */}
      <section id="order" className="relative z-10 py-24 px-4">
        {/* Form glow */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden
        >
          <div
            className="h-[400px] w-[600px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(0,255,255,0.07) 0%, transparent 70%)", filter: "blur(60px)" }}
          />
        </div>

        <motion.div
          className="relative mx-auto max-w-lg"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">Ready to Order?</p>
            <h2
              className="text-5xl font-black uppercase text-white"
              style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.05em" }}
            >
              Let's Build Yours
            </h2>
            <p className="mt-3 text-sm text-slate-400">Fill this — I'll reach you on WhatsApp within 1 hour.</p>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-3xl border border-white/10 p-8"
            style={{ background: "rgba(10,10,22,0.85)", backdropFilter: "blur(20px)" }}
          >
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Your Name</label>
              <motion.input
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                whileFocus={{ borderColor: "#0ff8", boxShadow: "0 0 0 3px #0ff2" }}
              />
            </div>

            {/* WhatsApp */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">WhatsApp Number</label>
              <motion.input
                type="tel"
                required
                placeholder="+91 9XXXXXXXXX"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                whileFocus={{ borderColor: "#0ff8", boxShadow: "0 0 0 3px #0ff2" }}
              />
            </div>

            {/* Type */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Project Type</label>
              <div className="grid grid-cols-2 gap-2">
                {["Dev Portfolio", "Design Portfolio", "Final Year Project", "Startup Landing"].map((type) => (
                  <motion.button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, type })}
                    className="rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all"
                    style={{
                      borderColor: formData.type === type ? "#0ff" : "rgba(255,255,255,0.08)",
                      background: formData.type === type ? "rgba(0,255,255,0.12)" : "rgba(255,255,255,0.03)",
                      color: formData.type === type ? "#0ff" : "#888",
                      boxShadow: formData.type === type ? "0 0 20px #0ff4" : "none",
                    }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {type}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              className="group relative mt-2 flex items-center justify-center gap-3 overflow-hidden rounded-xl py-4 text-sm font-bold uppercase tracking-widest text-black"
              style={{ background: sent ? "linear-gradient(135deg,#6f6,#0f0)" : "linear-gradient(135deg,#0ff,#6f6)" }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 40px #0ff9" }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.span
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)" }}
                initial={{ x: "-150%" }}
                whileHover={{ x: "150%" }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative z-10 flex items-center gap-2">
                {sent ? "🎉 Request Sent!" : <><Send size={15} /> Send on WhatsApp</>}
              </span>
            </motion.button>

            <p className="text-center text-[11px] text-slate-600">
              No spam. No commitment. Just a quick chat.
            </p>
          </motion.form>
        </motion.div>
      </section>

      {/* ════════════════ FOOTER ════════════════ */}
      <footer className="relative z-10 border-t border-white/5 py-8 text-center text-xs text-slate-600">
        <span style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.1em", fontSize: "0.85rem" }}>
          Built Different. For Students Who Want to{" "}
          <span
            style={{ color: "#0ff", textShadow: "0 0 12px #0ff" }}
          >
            Stand Out.
          </span>
        </span>
      </footer>
    </div>
  );
};

export default PortfolioServicePage;
