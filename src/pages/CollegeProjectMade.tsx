import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  ArrowRight, Zap, Star, Code2, Layers, Globe, Send, ChevronDown,
  GraduationCap, Briefcase, Palette,Heart, Music,
  BookOpen, Camera, Trophy, Users, Clock, CheckCircle,
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface Project {
  id: number;
  title: string;
  tag: string;
  tagEmoji: string;
  color: string;
  accent: string;
  desc: string;
  forWho: string;
  stack: string[];
  icon: React.ReactNode;
}

interface Stream {
  emoji: string;
  label: string;
  color: string;
}

// ─── Data ──────────────────────────────────────────────────────────────────────
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Dev / CS Portfolio",
    tag: "Most Popular",
    tagEmoji: "🔥",
    color: "#0ff",
    accent: "rgba(0,255,255,0.08)",
    desc: "Full-stack portfolio with animated hero, GitHub stats, project showcases, skills section & contact form. Makes recruiters stop scrolling.",
    forWho: "CS • IT • BCA • MCA students",
    stack: ["React", "Tailwind", "Framer Motion", "GitHub API"],
    icon: <Code2 size={22} />,
  },
  {
    id: 2,
    title: "Design Portfolio",
    tag: "Trending",
    tagEmoji: "✨",
    color: "#f0f",
    accent: "rgba(255,0,255,0.08)",
    desc: "Gallery-level UI portfolio with 3D card hovers, case study pages, smooth scroll & custom cursor. Your work deserves this presentation.",
    forWho: "Design • Fine Arts • Architecture students",
    stack: ["Next.js", "GSAP", "Lightbox", "Figma Export"],
    icon: <Palette size={22} />,
  },
  {
    id: 3,
    title: "Final Year Project",
    tag: "Best Value",
    tagEmoji: "🎓",
    color: "#fa0",
    accent: "rgba(255,170,0,0.08)",
    desc: "Complete web app with login, dashboard, database & APIs. Submitted, approved & deployed. Professors always ask 'how did you build this?'",
    forWho: "Any stream — Engineering, Commerce, Science",
    stack: ["MERN Stack", "Auth", "Dashboard", "Deployed"],
    icon: <GraduationCap size={22} />,
  },
  {
    id: 4,
    title: "Business / Startup Landing",
    tag: "New",
    tagEmoji: "🚀",
    color: "#6f6",
    accent: "rgba(100,255,100,0.08)",
    desc: "Conversion-optimised landing page with your business idea, pricing section, testimonials & contact form. Look like a real startup on day 1.",
    forWho: "MBA • Commerce • Entrepreneurship students",
    stack: ["React", "Tailwind", "Supabase", "Analytics"],
    icon: <Briefcase size={22} />,
  },
  {
    id: 5,
    title: "Research / Academic Site",
    tag: "Unique",
    tagEmoji: "📚",
    color: "#a78bfa",
    accent: "rgba(167,139,250,0.08)",
    desc: "Showcase your thesis, research papers, publications & academic journey in a professional site. Stands out for PhD, Masters & scholarship applications.",
    forWho: "Science • Social Science • PhD scholars",
    stack: ["Clean Design", "PDF Viewer", "Citations", "Blog"],
    icon: <BookOpen size={22} />,
  },
  {
    id: 6,
    title: "Event / Society Website",
    tag: "Social",
    tagEmoji: "🎉",
    color: "#fb923c",
    accent: "rgba(251,146,60,0.08)",
    desc: "Full website for your college fest, club, society or NGO. With schedule, registration form, sponsors page & photo gallery. Go viral on campus.",
    forWho: "All students — Cultural, Sports, Tech fests",
    stack: ["Registration", "Gallery", "Schedule", "Forms"],
    icon: <Users size={22} />,
  },
  {
    id: 7,
    title: "Photography / Art Portfolio",
    tag: "Creative",
    tagEmoji: "📸",
    color: "#f472b6",
    accent: "rgba(244,114,182,0.08)",
    desc: "Masonry gallery, lightbox viewer, story-driven layout. Your photography or artwork, displayed in a way that makes people feel something.",
    forWho: "Photography • Fine Arts • Media students",
    stack: ["Gallery", "Lightbox", "Lazy Load", "Instagram"],
    icon: <Camera size={22} />,
  },
  {
    id: 8,
    title: "Music / Content Creator",
    tag: "Vibe",
    tagEmoji: "🎵",
    color: "#34d399",
    accent: "rgba(52,211,153,0.08)",
    desc: "Your music, YouTube channel, or content brand — one sleek website. Embeds, press kit, booking form & Spotify player built in.",
    forWho: "Music • Media • Mass Comm students",
    stack: ["Spotify API", "YouTube", "Press Kit", "Booking"],
    icon: <Music size={22} />,
  },
];

const FEATURES = [
  { icon: <Clock size={20} />,       label: "Delivered in 15–20 Days",           color: "#0ff" },
  { icon: <GraduationCap size={20}/>, label: "For ALL Streams — Not Just CS",     color: "#fa0" },
  { icon: <Trophy size={20} />,      label: "Impresses Professors & Recruiters",  color: "#f0f" },
  { icon: <Layers size={20} />,      label: "Mobile Responsive by Default",       color: "#6f6" },
  { icon: <Globe size={20} />,       label: "Deployed & Live on the Web",         color: "#0ff" },
  { icon: <CheckCircle size={20} />, label: "Clean, Documented Code Included",    color: "#a78bfa" },
  { icon: <Heart size={20} />,       label: "Lifetime WhatsApp Support",          color: "#f472b6" },
  { icon: <Zap size={20} />,        label: "Affordable — Student-Friendly Price", color: "#34d399" },
];

const STREAMS: Stream[] = [
  { emoji: "💻", label: "CS / IT / BCA",      color: "#0ff" },
  { emoji: "🎨", label: "Design / Fine Arts", color: "#f0f" },
  { emoji: "🧪", label: "Science / Research",  color: "#fa0" },
  { emoji: "💼", label: "MBA / Commerce",      color: "#6f6" },
  { emoji: "🏗️", label: "Architecture / Civil",color: "#fb923c" },
  { emoji: "📸", label: "Media / Photography", color: "#f472b6" },
  { emoji: "🎵", label: "Music / Arts",        color: "#34d399" },
  { emoji: "🩺", label: "Medical / Pharmacy",  color: "#a78bfa" },
];

const TESTIMONIALS = [
  { name: "Priya S.", stream: "BCA Final Year", text: "My portfolio got me 3 interview calls in the first week! The animations are insane.", color: "#0ff" },
  { name: "Rohit M.", stream: "MBA Student", text: "Built my startup landing page in 18 days. My professor asked if I had a startup already 😄", color: "#fa0" },
  { name: "Aisha K.", stream: "Fine Arts", text: "Finally a portfolio that actually shows my paintings beautifully. Got into my dream gallery program.", color: "#f0f" },
  { name: "Dev P.", stream: "Science Research", text: "My thesis website impressed the PhD selection panel. They said no other applicant had anything like it.", color: "#a78bfa" },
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

  return (
    <motion.div ref={ref} onMouseMove={handleMove} onMouseLeave={() => { x.set(0); y.set(0); }} style={{ x: sx, y: sy, display: "inline-block" }}>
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

// ─── 3D Tilt Card ──────────────────────────────────────────────────────────────
const TiltCard = ({ project }: { project: Project }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);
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
      className="relative cursor-pointer h-full"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="pointer-events-none absolute -inset-4 rounded-3xl"
            style={{ background: project.accent.replace("0.08", "0.22"), filter: "blur(30px)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      <motion.div
        className="relative z-10 rounded-3xl border p-6 h-full flex flex-col gap-4 overflow-hidden"
        style={{
          borderColor: hovered ? project.color + "55" : "rgba(255,255,255,0.07)",
          background: hovered ? project.accent : "rgba(12,12,20,0.9)",
          backdropFilter: "blur(20px)",
          boxShadow: hovered ? `0 0 0 1px ${project.color}33, 0 24px 64px rgba(0,0,0,0.6)` : "0 8px 32px rgba(0,0,0,0.4)",
          transition: "border-color 0.3s, background 0.3s, box-shadow 0.3s",
        }}
      >
        {/* Spotlight */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-3xl"
          style={{
            background: useTransform(
              [glowX, glowY],
              ([gx, gy]) => `radial-gradient(200px circle at ${gx}% ${gy}%, ${project.color}14, transparent 70%)`
            ),
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        />

        {/* Top row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xl">{project.tagEmoji}</span>
            <span
              className="rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest"
              style={{ borderColor: project.color + "55", color: project.color, background: project.color + "15" }}
            >
              {project.tag}
            </span>
          </div>
          <motion.div animate={{ rotate: hovered ? 45 : 0 }} transition={{ type: "spring", stiffness: 300 }} style={{ color: project.color }}>
            <ArrowRight size={18} />
          </motion.div>
        </div>

        {/* Icon + Title */}
        <div className="flex items-center gap-3">
          <span
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: project.color + "18", color: project.color }}
          >
            {project.icon}
          </span>
          <h3
            className="text-xl font-black tracking-tight text-white leading-tight"
            style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif", letterSpacing: "0.03em", fontSize: "1.4rem" }}
          >
            {project.title}
          </h3>
        </div>

        {/* For who */}
        <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: project.color + "bb" }}>
          → {project.forWho}
        </p>

        <p className="text-sm leading-relaxed text-slate-400 flex-1">{project.desc}</p>

        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.stack.map((s) => (
            <span key={s} className="rounded-lg px-2 py-0.5 text-[11px] font-semibold"
              style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}>
              {s}
            </span>
          ))}
        </div>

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

// ─── Custom Cursor ─────────────────────────────────────────────────────────────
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
      <motion.div className="pointer-events-none fixed z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400" style={{ left: cx, top: cy }} />
      <motion.div className="pointer-events-none fixed z-[9998] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/40" style={{ left: scx, top: scy }} />
    </>
  );
};

// ─── Glitch Text ───────────────────────────────────────────────────────────────
const GlitchText = ({ text }: { text: string }) => (
  <span className="relative inline-block glitch-wrapper" data-text={text}>
    {text}
    <style>{`
      .glitch-wrapper { color: #fff; }
      .glitch-wrapper::before, .glitch-wrapper::after {
        content: attr(data-text); position: absolute; left: 0; top: 0; width: 100%; height: 100%;
        clip-path: polygon(0 30%, 100% 30%, 100% 50%, 0 50%);
      }
      .glitch-wrapper::before { color: #0ff; animation: glitch-b 3s infinite linear; text-shadow: 2px 0 #0ff; }
      .glitch-wrapper::after  { color: #f0f; animation: glitch-a 3s infinite linear; text-shadow: -2px 0 #f0f; }
      @keyframes glitch-b {
        0%,90%,100%{opacity:0;transform:translate(0)}
        92%{opacity:1;transform:translate(-3px,1px);clip-path:polygon(0 20%,100% 20%,100% 40%,0 40%)}
        94%{opacity:1;transform:translate(3px,-1px);clip-path:polygon(0 55%,100% 55%,100% 70%,0 70%)}
        96%{opacity:0}
      }
      @keyframes glitch-a {
        0%,91%,100%{opacity:0;transform:translate(0)}
        93%{opacity:1;transform:translate(3px,1px);clip-path:polygon(0 60%,100% 60%,100% 80%,0 80%)}
        95%{opacity:1;transform:translate(-3px,-2px);clip-path:polygon(0 10%,100% 10%,100% 28%,0 28%)}
        97%{opacity:0}
      }
    `}</style>
  </span>
);

// ─── Animated Counter ──────────────────────────────────────────────────────────
const Counter = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = (to / 1800) * 16;
        const tick = () => { start += step; if (start < to) { setCount(Math.floor(start)); requestAnimationFrame(tick); } else setCount(to); };
        requestAnimationFrame(tick);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [to]);
  return <span ref={ref}>{count}{suffix}</span>;
};

// ─── Floating Particle ────────────────────────────────────────────────────────
const FloatingOrb = ({ color, size, top, left, delay }: { color: string; size: number; top: string; left: string; delay: number }) => (
  <motion.div
    className="pointer-events-none absolute rounded-full"
    style={{ width: size, height: size, top, left, background: color, filter: "blur(60px)", opacity: 0.15 }}
    animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.1, 1] }}
    transition={{ duration: 8 + delay, repeat: Infinity, ease: "easeInOut", delay }}
  />
);

// ─── Main Page ─────────────────────────────────────────────────────────────────
const PortfolioServicePage = () => {
  const [formData, setFormData] = useState({ name: "", whatsapp: "", stream: "", type: "", note: "" });
  const [sent, setSent] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Portfolio", "Project", "Business", "Creative"];
  const filterMap: Record<string, number[]> = {
    All: [1,2,3,4,5,6,7,8],
    Portfolio: [1, 2, 7, 8],
    Project: [3, 5],
    Business: [4, 6],
    Creative: [2, 7, 8],
  };
  const visibleProjects = PROJECTS.filter(p => filterMap[activeFilter].includes(p.id));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hey! I want a project website.\n\n👤 Name: ${formData.name}\n📱 WhatsApp: ${formData.whatsapp}\n🎓 Stream: ${formData.stream}\n💻 Type: ${formData.type}\n📝 Note: ${formData.note || "None"}`;
    window.open(`https://wa.me/YOUR_NUMBER?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
  const fadeUp = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <div
      className="relative min-h-screen text-white overflow-x-hidden"
      style={{ background: "#05050e", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", cursor: "none" }}
    >
      <CustomCursor />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
        ::selection { background: #0ff3; color: #0ff; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        .scan-line::after {
          content: ''; position: absolute; inset: 0;
          background: repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,255,0.012) 3px, rgba(0,255,255,0.012) 4px);
          pointer-events: none;
        }
        input:focus, textarea:focus, select:focus { outline: none; }
        .stream-pill:hover { transform: translateY(-2px); }
      `}</style>

      {/* ── Ambient BG ── */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <FloatingOrb color="rgba(0,255,255,0.6)"   size={700} top="-20%" left="-15%" delay={0} />
        <FloatingOrb color="rgba(255,0,255,0.5)"   size={600} top="60%"  left="70%"  delay={3} />
        <FloatingOrb color="rgba(255,170,0,0.4)"   size={400} top="40%"  left="10%"  delay={5} />
        <FloatingOrb color="rgba(100,255,100,0.3)" size={500} top="80%"  left="40%"  delay={2} />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(0,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,255,0.5) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* ══════════ HERO ══════════ */}
      <section className="scan-line relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pb-10 pt-24 text-center">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-5xl">

          {/* Badge */}
          <motion.div variants={fadeUp} className="mb-8 flex justify-center">
            <motion.span
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-bold uppercase tracking-[0.2em]"
              style={{ borderColor: "#0ff4", color: "#0ff", background: "#0ff0d" }}
              animate={{ boxShadow: ["0 0 0px #0ff0","0 0 20px #0ff5","0 0 0px #0ff0"] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              For ALL College Students — Not Just CS
            </motion.span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="mb-4 font-black uppercase leading-none text-white"
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: "clamp(3rem, 11vw, 8.5rem)",
              letterSpacing: "0.02em",
              lineHeight: 0.92,
            }}
          >
            Your Project.{" "}
            <span style={{ WebkitTextStroke: "2px #0ff", color: "transparent", textShadow: "0 0 60px #0ff8" }}>
              <GlitchText text="Deadly" />
            </span>{" "}
            Good.
          </motion.h1>

          <motion.p variants={fadeUp} className="mx-auto mb-6 max-w-2xl text-base leading-relaxed text-slate-400">
            CS, Design, MBA, Science, Arts, Medical, Architecture — whatever your stream,
            I build <span className="text-white font-medium">professional websites & projects</span> that
            make professors say{" "}
            <span className="text-cyan-400 font-medium italic">"how did you build this?"</span>{" "}
            and recruiters actually stop scrolling.
          </motion.p>

          {/* Stream pills */}
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-2 mb-10">
            {STREAMS.map((s) => (
              <motion.span
                key={s.label}
                className="stream-pill inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-transform duration-200 cursor-default"
                style={{ borderColor: s.color + "40", color: s.color, background: s.color + "12" }}
                whileHover={{ scale: 1.08, boxShadow: `0 0 16px ${s.color}55` }}
              >
                <span>{s.emoji}</span> {s.label}
              </motion.span>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="#order">
              Get Mine Now <ArrowRight size={16} />
            </MagneticButton>
            <motion.a href="#projects" className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors" whileHover={{ x: 4 }}>
              See Examples
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600"
          animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown size={14} />
        </motion.div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section className="relative z-10 border-y border-white/5 bg-white/[0.02] py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 sm:grid-cols-4 gap-6 px-4 text-center">
          {[
            { val: 80,  suf: "+",   label: "Projects Delivered" },
            { val: 15,  suf: " Days", label: "Avg Delivery Time" },
            { val: 8,   suf: "+",   label: "Streams Covered" },
            { val: 100, suf: "%",   label: "Client Satisfaction" },
          ].map((s) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <div className="text-4xl font-black" style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", color: "#0ff", letterSpacing: "0.05em" }}>
                <Counter to={s.val} suffix={s.suf} />
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-slate-500">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════ FOR EVERYONE SECTION ══════════ */}
      <section className="relative z-10 py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <motion.div className="mb-12 text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">This Is For You</p>
            <h2 className="text-5xl font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.05em" }}>
              Every Stream. Every Goal.
            </h2>
            <p className="mt-3 text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
              Whether you're submitting a final year project, applying to companies, going for higher studies, or building something of your own — a great website changes everything.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { emoji: "🎓", title: "Final Year Project", desc: "Complete working web app — approved by professors, impressive to any committee.", color: "#fa0" },
              { emoji: "💼", title: "Job Applications", desc: "Portfolio sites that get you interviews. Recruiters remember what they can click and explore.", color: "#0ff" },
              { emoji: "🏆", title: "Competitions", desc: "Hackathons, business plan contests, cultural fests — a dedicated website wins attention.", color: "#6f6" },
              { emoji: "📩", title: "Higher Studies", desc: "SOP site, research portfolio, scholarship page — stand out from thousands of applicants.", color: "#a78bfa" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, boxShadow: `0 20px 60px ${item.color}22` }}
                className="rounded-2xl border border-white/5 p-5 text-center transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.025)" }}
              >
                <div className="text-3xl mb-3">{item.emoji}</div>
                <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                <div className="mt-3 h-0.5 rounded-full mx-auto w-12" style={{ background: item.color }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section className="relative z-10 py-10 px-4">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col gap-3">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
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
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.06 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ PROJECTS ══════════ */}
      <section id="projects" className="relative z-10 py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <motion.div className="mb-10 text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">What You Get</p>
            <h2 className="text-5xl font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.05em" }}>
              Pick Your Weapon
            </h2>
          </motion.div>

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {filters.map((f) => (
              <motion.button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer"
                style={{
                  borderColor: activeFilter === f ? "#0ff" : "rgba(255,255,255,0.1)",
                  background: activeFilter === f ? "rgba(0,255,255,0.15)" : "rgba(255,255,255,0.03)",
                  color: activeFilter === f ? "#0ff" : "#666",
                  boxShadow: activeFilter === f ? "0 0 20px #0ff4" : "none",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                {f}
              </motion.button>
            ))}
          </div>

          <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <TiltCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ══════════ TESTIMONIALS ══════════ */}
      <section className="relative z-10 py-20 px-4 border-t border-white/5">
        <div className="mx-auto max-w-5xl">
          <motion.div className="mb-12 text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">Real Students</p>
            <h2 className="text-5xl font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.05em" }}>
              What They Said
            </h2>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -3, boxShadow: `0 20px 50px ${t.color}18` }}
                className="rounded-2xl border border-white/5 p-6 transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.025)" }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} size={12} fill={t.color} color={t.color} />)}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: t.color + "20", color: t.color }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.stream}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section className="relative z-10 py-20 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.div className="mb-12 text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">The Process</p>
            <h2 className="text-5xl font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.05em" }}>
              How It Works
            </h2>
          </motion.div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden sm:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-8">
              {[
                { step: "01", icon: "💬", title: "You Fill the Form", desc: "Tell me your stream, project type & any specific ideas you have." },
                { step: "02", icon: "📞", title: "Quick WhatsApp Chat", desc: "I reply within 1 hour. We discuss details, timeline & pricing." },
                { step: "03", icon: "⚡", title: "I Build It", desc: "You get regular updates. First preview in 5-7 days." },
                { step: "04", icon: "🚀", title: "Live & Delivered", desc: "Your site is live on the web. You own it completely. Support included." },
              ].map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center relative"
                >
                  <div className="relative inline-flex w-16 h-16 items-center justify-center rounded-2xl border border-cyan-500/30 mb-4 mx-auto text-3xl"
                    style={{ background: "rgba(0,255,255,0.06)" }}>
                    {s.icon}
                    <span className="absolute -top-2 -right-2 text-[10px] font-black text-cyan-400" style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}>{s.step}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ ORDER FORM ══════════ */}
      <section id="order" className="relative z-10 py-24 px-4">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
          <div className="h-[400px] w-[600px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(0,255,255,0.07) 0%, transparent 70%)", filter: "blur(60px)" }} />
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
            <h2 className="text-5xl font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.05em" }}>
              Let's Build Yours
            </h2>
            <p className="mt-3 text-sm text-slate-400">Fill this out — I'll reach you on WhatsApp within <strong className="text-white">1 hour</strong>.</p>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-3xl border border-white/10 p-8"
            style={{ background: "rgba(10,10,22,0.88)", backdropFilter: "blur(20px)" }}
          >
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Your Name</label>
              <motion.input
                type="text" required placeholder="e.g. Priya Sharma"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                whileFocus={{ borderColor: "#0ff8", boxShadow: "0 0 0 3px #0ff2" }}
              />
            </div>

            {/* WhatsApp */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">WhatsApp Number</label>
              <motion.input
                type="tel" required placeholder="+91 9XXXXXXXXX"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                whileFocus={{ borderColor: "#0ff8", boxShadow: "0 0 0 3px #0ff2" }}
              />
            </div>

            {/* Stream */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Your Stream / Course</label>
              <motion.input
                type="text" required placeholder="e.g. BCA, MBA, Fine Arts, B.Sc, Architecture…"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all"
                value={formData.stream}
                onChange={(e) => setFormData({ ...formData, stream: e.target.value })}
                whileFocus={{ borderColor: "#0ff8", boxShadow: "0 0 0 3px #0ff2" }}
              />
            </div>

            {/* Project Type */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">What Do You Need?</label>
              <div className="grid grid-cols-2 gap-2">
                {["Portfolio Website", "Final Year Project", "Business / Startup", "Research / Academic", "Event / Society Site", "Something Else"].map((type) => (
                  <motion.button
                    key={type} type="button"
                    onClick={() => setFormData({ ...formData, type })}
                    className="rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all text-left"
                    style={{
                      borderColor: formData.type === type ? "#0ff" : "rgba(255,255,255,0.08)",
                      background: formData.type === type ? "rgba(0,255,255,0.12)" : "rgba(255,255,255,0.03)",
                      color: formData.type === type ? "#0ff" : "#666",
                      boxShadow: formData.type === type ? "0 0 20px #0ff4" : "none",
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {type}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Note */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">Any Specific Idea? <span className="text-slate-600 normal-case">(optional)</span></label>
              <motion.textarea
                placeholder="Tell me what you're imagining — even a rough idea works!"
                rows={3}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all resize-none"
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                whileFocus={{ borderColor: "#0ff8", boxShadow: "0 0 0 3px #0ff2" }}
              />
            </div>

            {/* Submit */}
         <motion.button
  type="submit"
  className="group relative mt-2 flex items-center justify-center gap-3 overflow-hidden rounded-xl py-4 text-sm font-bold uppercase tracking-widest text-black"
  style={{ background: sent ? "linear-gradient(135deg,#6f6,#0f0)" : "linear-gradient(135deg,#0ff,#6f6)" }}
  whileHover={{ scale: 1.03, boxShadow: "0 0 40px #0ff9" }}
  whileTap={{ scale: 0.97 }}
  onClick={() => {
    if (!sent) {
      window.open("https://wa.me/917983757174", "_blank");
    }
  }}
>
  <motion.span
    className="pointer-events-none absolute inset-0"
    style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)" }}
    initial={{ x: "-150%" }}
    whileHover={{ x: "150%" }}
    transition={{ duration: 0.5 }}
  />
  <span className="relative z-10 flex items-center gap-2">
    {sent ? "🎉 Sent! I'll reply soon." : <><Send size={15} /> Send on WhatsApp</>}
  </span>
</motion.button>

            <p className="text-center text-[11px] text-slate-600">No spam. No commitment. Just a quick chat — I reply fast.</p>
          </motion.form>
        </motion.div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="relative z-10 py-16 px-4 border-t border-white/5">
        <div className="mx-auto max-w-2xl">
          <motion.div className="mb-10 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.05em" }}>
              Common Questions
            </h2>
          </motion.div>
          <div className="space-y-3">
            {[
              { q: "I'm not from CS — can I still get a project website?", a: "100% yes! Most of my clients are from non-tech streams. You don't need to know a single line of code. I handle everything." },
              { q: "What if my professor asks how I made it?", a: "I give you a full walkthrough video + documentation so you can explain everything confidently. You'll know your own project." },
              { q: "How much does it cost?", a: "Prices vary by project type and complexity. Starting from very student-friendly rates. We discuss after you fill the form — no surprises." },
              { q: "Can I get it deployed live on the internet?", a: "Yes, always. Every project I deliver is deployed and accessible by a real URL. You can share it with anyone." },
              { q: "How long does it actually take?", a: "Most projects are done in 15–20 days. Final Year Projects with full backend may take up to 25 days. Urgent delivery possible — ask me." },
            ].map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="relative z-10 border-t border-white/5 py-10 text-center">
        <p className="text-slate-600 text-xs uppercase tracking-widest mb-3">Any Stream. Any Goal. Any Idea.</p>
        <p style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.1em", fontSize: "1rem", color: "#666" }}>
          Built Different. For Students Who Want to{" "}
          <span style={{ color: "#0ff", textShadow: "0 0 12px #0ff" }}>Stand Out.</span>
        </p>
         <p style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", letterSpacing: "0.1em", fontSize: "1rem", color: "#666" }}>
           contact = 
          <span style={{ color: "#0ff", textShadow: "0 0 12px #0ff" }}> 7983757174;</span>
        </p>
        <div className="mt-6 flex justify-center gap-1">
          {["#0ff","#f0f","#fa0","#6f6","#a78bfa","#f472b6","#34d399","#fb923c"].map((c, i) => (
            <motion.div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: c }}
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </footer>
    </div>
  );
};

// ─── FAQ Item ──────────────────────────────────────────────────────────────────
const FAQItem = ({ q, a, index }: { q: string; a: string; index: number }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/5 overflow-hidden"
      style={{ background: "rgba(255,255,255,0.025)" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left cursor-pointer hover:bg-white/5 transition-colors"
      >
        <span className="text-sm font-semibold text-white pr-4">{q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ type: "spring", stiffness: 300 }} className="text-cyan-400 shrink-0">
          <ArrowRight size={16} />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-6 pb-4 text-sm text-slate-400 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PortfolioServicePage;