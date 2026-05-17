import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import {
  ArrowRight,Star, Code2, Layers, Globe, Send, ChevronDown,
  Palette, BookOpen, Briefcase, GraduationCap, Heart, ShoppingBag,
  Users, Trophy, MessageCircle, CheckCircle, Sparkles, Clock, Shield,
} from "lucide-react";


// ─── Types ─────────────────────────────────────────────────────────────────────
interface Project {
  id: number;
  title: string;
  tag: string;
  tagIcon: string;
  color: string;
  accent: string;
  desc: string;
  forWho: string;
  deliverables: string[];
  icon: React.ReactNode;
  categories: string[];
}

interface Testimonial {
  name: string;
  branch: string;
  college: string;
  text: string;
  project: string;
  color: string;
  initial: string;
}

// ─── Project Data ──────────────────────────────────────────────────────────────
const PROJECTS: Project[] = [
  {
    id: 1, title: "Developer Portfolio", tag: "Most Ordered", tagIcon: "🔥",
    color: "#00f5ff", accent: "rgba(0,245,255,0.07)",
    desc: "Animated hero, skills, GitHub projects, timeline & contact form. Makes recruiters stop and stare.",
    forWho: "CS / IT / MCA / BCA Students",
    deliverables: ["React + Tailwind", "Mobile Responsive", "Framer Motion Animations", "Deployed & Live"],
    icon: <Code2 size={20} />, categories: ["tech"],
  },
  {
    id: 2, title: "Design Portfolio", tag: "Trending ✨", tagIcon: "🎨",
    color: "#ff2d9b", accent: "rgba(255,45,155,0.07)",
    desc: "Showcase UI/UX, illustrations or photography with scroll animations and Dribbble-level aesthetics.",
    forWho: "Design / Fine Arts / Architecture",
    deliverables: ["Gallery & Lightbox", "Smooth Scroll Effects", "Custom Cursor", "Instagram-linked"],
    icon: <Palette size={20} />, categories: ["nontech"],
  },
  {
    id: 3, title: "Final Year Project", tag: "Best Value 🏆", tagIcon: "🎓",
    color: "#ffb300", accent: "rgba(255,179,0,0.07)",
    desc: "Full-stack web app with login, dashboard, database & all features your guide asked for. Ready to present.",
    forWho: "All Engineering & BCA / MCA Students",
    deliverables: ["Login & Auth System", "Admin Dashboard", "Database Integration", "Documentation Included"],
    icon: <GraduationCap size={20} />, categories: ["tech", "project"],
  },
  {
    id: 4, title: "Startup Landing Page", tag: "New 🚀", tagIcon: "💼",
    color: "#7fff6e", accent: "rgba(127,255,110,0.07)",
    desc: "A conversion-ready website for your startup idea, small business or event. Looks ₹50k+ quality.",
    forWho: "Entrepreneurship / Business / MBA",
    deliverables: ["Hero + Features Section", "Pricing Table", "Waitlist / Contact Form", "SEO Ready"],
    icon: <Briefcase size={20} />, categories: ["nontech", "project"],
  },
  {
    id: 5, title: "E-Commerce Store", tag: "Popular 🛍️", tagIcon: "🛒",
    color: "#c084fc", accent: "rgba(192,132,252,0.07)",
    desc: "Fully functional online store with product listings, cart, payments & admin panel. Perfect for commerce projects.",
    forWho: "Commerce / MBA / BBA Students",
    deliverables: ["Product Catalog", "Shopping Cart & Checkout", "Payment Integration", "Admin Panel"],
    icon: <ShoppingBag size={20} />, categories: ["nontech", "project"],
  },
  {
    id: 6, title: "NGO / Social Cause Site", tag: "Purpose-Driven 💚", tagIcon: "❤️",
    color: "#34d399", accent: "rgba(52,211,153,0.07)",
    desc: "Meaningful websites for social projects, awareness campaigns, donations or community initiatives.",
    forWho: "Social Work / Humanities / Any Stream",
    deliverables: ["Mission & Story Page", "Team Section", "Donation / Volunteer Form", "Blog / Updates"],
    icon: <Heart size={20} />, categories: ["nontech", "project"],
  },
  {
    id: 7, title: "Event / Fest Website", tag: "Seasonal 🎉", tagIcon: "🎊",
    color: "#fb923c", accent: "rgba(251,146,60,0.07)",
    desc: "Hype up your college fest, hackathon or seminar. Countdown timer, registration & sponsor logos included.",
    forWho: "College Event Committees / Any Student",
    deliverables: ["Countdown Timer", "Schedule / Agenda", "Online Registration", "Sponsor Wall"],
    icon: <Users size={20} />, categories: ["nontech", "project"],
  },
  {
    id: 8, title: "Research / Academic Portfolio", tag: "Unique 📚", tagIcon: "🔬",
    color: "#60a5fa", accent: "rgba(96,165,250,0.07)",
    desc: "Publish your research, case studies, thesis summaries & academic achievements in a professional website.",
    forWho: "PhD / Masters / Research Students",
    deliverables: ["Publications List", "Research Timeline", "PDF Viewer Integration", "Citation Ready"],
    icon: <BookOpen size={20} />, categories: ["nontech", "project"],
  },
];

const FEATURES = [
  { icon: <Clock size={18} />, label: "Delivered in 15–20 Days — No Long Waits", color: "#00f5ff" },
  { icon: <Sparkles size={18} />, label: "Impresses Professors, Recruiters & Clients", color: "#ffb300" },
  { icon: <Code2 size={18} />, label: "Clean Code + Full Documentation Included", color: "#ff2d9b" },
  { icon: <Layers size={18} />, label: "100% Mobile Responsive by Default", color: "#7fff6e" },
  { icon: <Globe size={18} />, label: "Deployed Live — Share the Link Anywhere", color: "#c084fc" },
  { icon: <Shield size={18} />, label: "2 Free Revision Rounds After Delivery", color: "#fb923c" },
  { icon: <MessageCircle size={18} />, label: "Direct WhatsApp — No Middlemen", color: "#34d399" },
  { icon: <Trophy size={18} />, label: "Built to Win — Competitions, Submissions & More", color: "#60a5fa" },
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Priya S.", branch: "Computer Science", college: "VIT Vellore",
    text: "Got my portfolio in 18 days. My placement interview literally started with 'wow, this is impressive.' Got selected! 🎉",
    project: "Dev Portfolio", color: "#00f5ff", initial: "P",
  },
  {
    name: "Arjun M.", branch: "MBA Marketing", college: "NMIMS Mumbai",
    text: "I'm not a tech student but needed a site for my startup idea. They understood exactly what I wanted. My prof gave full marks!",
    project: "Startup Landing", color: "#ffb300", initial: "A",
  },
  {
    name: "Sneha R.", branch: "Fine Arts", college: "Sir J.J. School of Art",
    text: "My design portfolio is literally better than most freelancers I've seen. Client inquiries doubled after sharing it.",
    project: "Design Portfolio", color: "#ff2d9b", initial: "S",
  },
  {
    name: "Rohan K.", branch: "BCA Final Year", college: "Amity University",
    text: "Built my entire hospital management system with login, admin & reports. My guide couldn't believe a student made this!",
    project: "Final Year Project", color: "#7fff6e", initial: "R",
  },
  {
    name: "Meena T.", branch: "Social Work", college: "TISS Mumbai",
    text: "Needed a site for my NGO research project. They understood the cause deeply. Made something truly beautiful and meaningful.",
    project: "NGO / Social Cause", color: "#34d399", initial: "M",
  },
  {
    name: "Dev P.", branch: "Event Management", college: "Christ University",
    text: "Our college fest website was the best in 5 years. Online registration, live countdown, sponsors were delighted!",
    project: "Event / Fest Site", color: "#fb923c", initial: "D",
  },
];

const PROCESS = [
  { step: "01", title: "You Message Us", desc: "Send details on WhatsApp. Tell us your stream, idea & deadline.", color: "#00f5ff" },
  { step: "02", title: "We Plan Together", desc: "Quick chat to understand what you need. No tech knowledge required from your side.", color: "#ff2d9b" },
  { step: "03", title: "We Build It", desc: "Our team designs & develops your project. You get updates at every milestone.", color: "#ffb300" },
  { step: "04", title: "You Get the Keys", desc: "Live link + source code + documentation. Ready to submit, present or share.", color: "#7fff6e" },
];

// ─── Custom Cursor ─────────────────────────────────────────────────────────────
const CustomCursor = () => {
  const cx = useMotionValue(-100), cy = useMotionValue(-100);
  const scx = useSpring(cx, { stiffness: 100, damping: 20 });
  const scy = useSpring(cy, { stiffness: 100, damping: 20 });
  useEffect(() => {
    const m = (e: globalThis.MouseEvent) => { cx.set(e.clientX); cy.set(e.clientY); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);
  return (
    <>
      <motion.div className="pointer-events-none fixed z-[9999] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400" style={{ left: cx, top: cy }} />
      <motion.div className="pointer-events-none fixed z-[9998] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/30" style={{ left: scx, top: scy }} />
    </>
  );
};

// ─── Glitch Text ───────────────────────────────────────────────────────────────
const GlitchText = ({ text }: { text: string }) => (
  <span className="glitch-r relative inline-block" data-text={text}>
    {text}
    <style>{`
      .glitch-r::before,.glitch-r::after{content:attr(data-text);position:absolute;left:0;top:0;width:100%;height:100%;}
      .glitch-r::before{color:#00f5ff;animation:gb 4s infinite linear;text-shadow:2px 0 #00f5ff;}
      .glitch-r::after{color:#ff2d9b;animation:ga 4s infinite linear;text-shadow:-2px 0 #ff2d9b;}
      @keyframes gb{0%,88%,100%{opacity:0;transform:translate(0)}90%{opacity:1;transform:translate(-3px,1px);clip-path:polygon(0 20%,100% 20%,100% 40%,0 40%)}93%{opacity:1;transform:translate(3px,-1px);clip-path:polygon(0 55%,100% 55%,100% 70%,0 70%)}95%{opacity:0}}
      @keyframes ga{0%,89%,100%{opacity:0;transform:translate(0)}91%{opacity:1;transform:translate(3px,1px);clip-path:polygon(0 60%,100% 60%,100% 80%,0 80%)}94%{opacity:1;transform:translate(-3px,-2px);clip-path:polygon(0 10%,100% 10%,100% 28%,0 28%)}96%{opacity:0}}
    `}</style>
  </span>
);

// ─── Counter ───────────────────────────────────────────────────────────────────
// const Counter = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
//   const [count, setCount] = useState(0);
//   const ref = useRef<HTMLSpanElement>(null);
//   useEffect(() => {
//     const obs = new IntersectionObserver(([e]) => {
//       if (e.isIntersecting) {
//         let s = 0; const step = (to / 1800) * 16;
//         const tick = () => { s += step; if (s < to) { setCount(Math.floor(s)); requestAnimationFrame(tick); } else setCount(to); };
//         requestAnimationFrame(tick); obs.disconnect();
//       }
//     });
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, [to]);
//   return <span ref={ref}>{count}{suffix}</span>;
// };

// ─── Magnetic Button ───────────────────────────────────────────────────────────
const MagneticButton = ({ children, href, gradient }: { children: React.ReactNode; href?: string; gradient?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  const hm = (e: MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.3);
    y.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  return (
    <motion.div ref={ref} onMouseMove={hm} onMouseLeave={() => { x.set(0); y.set(0); }} style={{ x: sx, y: sy, display: "inline-block" }}>
      <motion.a href={href || "#order"} className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl px-8 py-4 text-sm font-bold tracking-widest text-black uppercase"
        style={{ background: gradient || "linear-gradient(135deg,#00f5ff 0%,#7fff6e 100%)" }}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
        <motion.span className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(105deg,transparent 30%,rgba(255,255,255,0.4) 50%,transparent 70%)" }}
          initial={{ x: "-150%" }} whileHover={{ x: "150%" }} transition={{ duration: 0.5 }} />
        <motion.span className="pointer-events-none absolute inset-0 rounded-2xl"
          initial={{ boxShadow: "0 0 0 transparent" }}
          whileHover={{ boxShadow: "0 0 60px rgba(0,245,255,0.5), 0 0 120px rgba(127,255,110,0.25)" }} transition={{ duration: 0.3 }} />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.a>
    </motion.div>
  );
};

// ─── Tilt Card ─────────────────────────────────────────────────────────────────
const TiltCard = ({ project }: { project: Project }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotX = useTransform(y, [-100, 100], [10, -10]);
  const rotY = useTransform(x, [-100, 100], [-10, 10]);
  const [hovered, setHovered] = useState(false);
  const hm = (e: MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2); y.set(e.clientY - r.top - r.height / 2);
  };
  return (
    <motion.div ref={ref} onMouseMove={hm} onMouseLeave={() => { x.set(0); y.set(0); setHovered(false); }}
      onMouseEnter={() => setHovered(true)}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", perspective: 800 }}
      className="relative cursor-pointer h-full">
      <AnimatePresence>
        {hovered && <motion.div className="pointer-events-none absolute -inset-6 rounded-3xl"
          style={{ background: project.color + "22", filter: "blur(35px)" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />}
      </AnimatePresence>
      <motion.div className="relative z-10 rounded-3xl border p-6 h-full flex flex-col gap-4 overflow-hidden"
        style={{
          borderColor: hovered ? project.color + "55" : "rgba(255,255,255,0.07)",
          background: hovered ? project.accent : "rgba(10,10,22,0.92)",
          backdropFilter: "blur(20px)",
          boxShadow: hovered ? `0 0 0 1px ${project.color}25,0 30px 80px rgba(0,0,0,0.7)` : "0 8px 32px rgba(0,0,0,0.4)",
          transition: "border-color 0.3s,background 0.3s,box-shadow 0.3s",
        }}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: project.color + "18", color: project.color }}>{project.icon}</div>
            <span className="rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
              style={{ borderColor: project.color + "50", color: project.color, background: project.color + "12" }}>
              {project.tagIcon} {project.tag}
            </span>
          </div>
          <motion.div animate={{ rotate: hovered ? 45 : 0 }} transition={{ type: "spring", stiffness: 300 }}
            style={{ color: project.color }} className="shrink-0 mt-1"><ArrowRight size={15} /></motion.div>
        </div>
        <h3 className="text-xl font-black text-white" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", letterSpacing: "0.04em", fontSize: "1.45rem" }}>
          {project.title}
        </h3>
        <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: project.color }}>For: {project.forWho}</p>
        <p className="text-sm leading-relaxed text-slate-400 flex-1">{project.desc}</p>
        <div className="flex flex-col gap-1.5 mt-auto">
          {project.deliverables.map((d) => (
            <div key={d} className="flex items-center gap-2">
              <CheckCircle size={11} style={{ color: project.color }} className="shrink-0" />
              <span className="text-xs text-slate-400">{d}</span>
            </div>
          ))}
        </div>
        <motion.div className="absolute bottom-0 left-0 h-0.5 rounded-full" style={{ background: project.color }}
          initial={{ width: "0%" }} animate={{ width: hovered ? "100%" : "0%" }} transition={{ duration: 0.4, ease: "easeOut" }} />
      </motion.div>
    </motion.div>
  );
};

// ─── Testimonial Card ──────────────────────────────────────────────────────────
const TestimonialCard = ({ t }: { t: Testimonial }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }} viewport={{ once: true }}
    className="rounded-2xl border border-white/[0.06] p-6 flex flex-col gap-4"
    style={{ background: "rgba(10,10,22,0.85)", backdropFilter: "blur(10px)" }}
    whileHover={{ borderColor: t.color + "45", y: -4, transition: { duration: 0.2 } }}>
    <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} size={12} fill={t.color} color={t.color} />)}</div>
    <p className="text-sm text-slate-300 leading-relaxed italic flex-1">"{t.text}"</p>
    <div className="flex items-center gap-3 pt-3 border-t border-white/[0.06]">
      <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black text-black shrink-0" style={{ background: t.color }}>{t.initial}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-white truncate">{t.name}</p>
        <p className="text-xs text-slate-500 truncate">{t.branch} · {t.college}</p>
      </div>
      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full border shrink-0"
        style={{ color: t.color, borderColor: t.color + "40", background: t.color + "12" }}>{t.project}</span>
    </div>
  </motion.div>
);

// ─── Marquee ──────────────────────────────────────────────────────────────────
const Marquee = ({ items }: { items: string[] }) => {
  const all = [...items, ...items];
  return (
    <div className="overflow-hidden py-3 relative">
      <div className="pointer-events-none absolute left-0 inset-y-0 w-20 z-10" style={{ background: "linear-gradient(to right,#05050e,transparent)" }} />
      <div className="pointer-events-none absolute right-0 inset-y-0 w-20 z-10" style={{ background: "linear-gradient(to left,#05050e,transparent)" }} />
      <motion.div className="flex gap-5 whitespace-nowrap" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}>
        {all.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.07] text-xs font-semibold text-slate-500"
            style={{ background: "rgba(255,255,255,0.025)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />{item}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
const FaqItem = ({ q, a, delay = 0 }: { q: string; a: string; delay?: number }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }} viewport={{ once: true }}
      className="rounded-2xl border border-white/[0.07] overflow-hidden"
      style={{ background: "rgba(10,10,22,0.8)" }}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-4 text-left cursor-pointer group">
        <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors pr-4">{q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} className="text-cyan-400 shrink-0"><ChevronDown size={16} /></motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
            <p className="px-6 pb-5 text-sm text-slate-400 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ─── Main Page ─────────────────────────────────────────────────────────────────
const PortfolioServicePage = () => {
 
  const [formData, setFormData] = useState({ name: "", whatsapp: "", stream: "", type: "", note: "" });
  const [sent, setSent] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `🎯 *New Project Request*\n\nHey! I found you through your website.\n\n👤 *Name:* ${formData.name}\n📱 *WhatsApp:* ${formData.whatsapp}\n🎓 *Stream / Branch:* ${formData.stream}\n💼 *Project Type:* ${formData.type || "Not selected"}\n📝 *Details:* ${formData.note || "Will discuss further"}\n\nPlease reach out ASAP!`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  const filterMap: Record<string, Project[]> = {
    all: PROJECTS,
    tech: PROJECTS.filter((p) => p.categories.includes("tech")),
    nontech: PROJECTS.filter((p) => p.categories.includes("nontech")),
    project: PROJECTS.filter((p) => p.categories.includes("project")),
  };
  const filtered = filterMap[activeCategory] ?? PROJECTS;

  const marqueeItems = [
    "CS Students", "IT Students", "MCA / BCA", "MBA / BBA", "Fine Arts",
    "Architecture", "Commerce", "Social Work", "Event Management", "Humanities",
    "PhD Scholars", "Engineering", "Design Students", "Law Students", "Medical Students",
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  };
  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden"
      style={{ background: "#05050e", fontFamily: "'DM Sans','Segoe UI',sans-serif", cursor: "none" }}>
      <CustomCursor />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
        ::selection{background:rgba(0,245,255,0.2);color:#00f5ff;}
        html{scroll-behavior:smooth;}
        body{overflow-x:hidden;}
        .noise-overlay::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");opacity:0.022;pointer-events:none;z-index:1;}
        .scanlines::after{content:'';position:fixed;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,245,255,0.007) 3px,rgba(0,245,255,0.007) 4px);pointer-events:none;z-index:1;}
      `}</style>

      <div className="noise-overlay scanlines" />

      {/* Ambient BG */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <motion.div className="absolute -top-48 left-[-15%] h-[700px] w-[700px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(0,245,255,0.1) 0%,transparent 65%)", filter: "blur(80px)" }}
          animate={{ scale: [1, 1.12, 1], x: [0, 25, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-[-15%] right-[-10%] h-[600px] w-[600px] rounded-full"
          style={{ background: "radial-gradient(circle,rgba(255,45,155,0.08) 0%,transparent 65%)", filter: "blur(80px)" }}
          animate={{ scale: [1, 1.15, 1], y: [0, -35, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }} />
        <motion.div className="absolute top-[40%] left-[50%] h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle,rgba(127,255,110,0.05) 0%,transparent 65%)", filter: "blur(60px)" }}
          animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }} />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(rgba(0,245,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(0,245,255,1) 1px,transparent 1px)", backgroundSize: "70px 70px" }} />
      </div>

      {/* ══════ HERO ══════ */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pb-10 pt-28 text-center">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-5xl w-full">

          <motion.div variants={fadeUp} className="mb-8 flex justify-center">
            <motion.span className="inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-bold uppercase tracking-[0.2em]"
              style={{ borderColor: "rgba(0,245,255,0.3)", color: "#00f5ff", background: "rgba(0,245,255,0.06)" }}
              animate={{ boxShadow: ["0 0 0 transparent", "0 0 30px rgba(0,245,255,0.3)", "0 0 0 transparent"] }}
              transition={{ duration: 3, repeat: Infinity }}>
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              For Every College Student — Not Just Tech
            </motion.span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="mb-5 font-black uppercase leading-none text-white"
            style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "clamp(3rem,11vw,8.5rem)", letterSpacing: "0.02em", lineHeight: 0.9 }}>
            Your Project.{" "}
            <span style={{ WebkitTextStroke: "2px #00f5ff", color: "transparent", textShadow: "0 0 80px rgba(0,245,255,0.6)" }}>
              <GlitchText text="Deadly" />
            </span>{" "}
            Good.
          </motion.h1>

          <motion.p variants={fadeUp} className="mx-auto mb-3 max-w-2xl text-base leading-relaxed text-slate-400">
            We build <span className="text-white font-semibold">stunning websites & complete projects</span> for college students
            of <span className="text-cyan-400 font-semibold">every stream</span> — CS, MBA, Fine Arts, Commerce, Social Work, Architecture & more.
          </motion.p>
          <motion.p variants={fadeUp} className="mx-auto mb-10 max-w-lg text-sm text-slate-500">
            Make your professor say <span className="text-white italic">"how did you build this?"</span> ·
            Stand out from 1000 classmates · Win competitions · Get placed.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <MagneticButton href="#order">
              Get My Project Built <ArrowRight size={15} />
            </MagneticButton>
            <motion.a href="#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors" whileHover={{ x: 4 }}>
              See All Project Types
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.span>
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp}>
            <p className="text-xs text-slate-600 uppercase tracking-widest mb-4">Students we've helped from</p>
            <Marquee items={marqueeItems} />
          </motion.div>
        </motion.div>

        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600"
          animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown size={14} />
        </motion.div>
      </section>

      {/* ══════ STATS ══════ */}
      <section className="relative z-10 border-y border-white/[0.05] bg-white/[0.015] py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 sm:grid-cols-4 gap-8 px-6 text-center">
          {[{ val: 80, suf: "+", label: "Projects Delivered" }, { val: 15, suf: " Days", label: "Avg. Delivery" }, { val: 15, suf: "+", label: "Streams Served" }, { val: 100, suf: "%", label: "On-Time Rate" }]
            .map((s) => (
              <motion.div key={s.label} >
                <div className="text-4xl sm:text-5xl font-black" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", color: "#00f5ff", letterSpacing: "0.05em" }}>
                  {/* <Counter to={s.val} suffix={s.suf} /> */}
                  {s.val}{s.suf}
                </div>
                <div className="mt-1.5 text-xs uppercase tracking-widest text-slate-500">{s.label}</div>
              </motion.div>
            ))}
        </div>
      </section>

      {/* ══════ NOT JUST TECH ══════ */}
      <section className="relative z-10 py-16 px-4">
        <motion.div className="mx-auto max-w-4xl rounded-3xl border border-white/10 p-8 sm:p-12 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}
          style={{ background: "rgba(10,10,22,0.85)", backdropFilter: "blur(20px)" }}>
          <div className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{ background: "radial-gradient(ellipse at center,rgba(0,245,255,0.06) 0%,transparent 70%)" }} />
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-500 mb-3">For All Streams</p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white mb-5"
            style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", letterSpacing: "0.04em" }}>
            You Don't Need to Know How to{" "}
            <span style={{ color: "#00f5ff", textShadow: "0 0 30px rgba(0,245,255,0.5)" }}>Code.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed text-base mb-8">
            Whether you're in <span className="text-white font-semibold">Computer Science</span>, <span className="text-white font-semibold">Fine Arts</span>, <span className="text-white font-semibold">MBA</span>, <span className="text-white font-semibold">Social Work</span>, or <span className="text-white font-semibold">any other stream</span> — we understand your requirements and build exactly what you need. You explain the idea in plain language. We handle everything technical.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
            {[
              "No coding knowledge needed", "You explain, we build",
              "Regular progress updates", "Free revisions included",
              "Source code handed over", "Guide-approved documentation",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-slate-300 text-left bg-white/[0.03] border border-white/[0.07] rounded-xl px-3 py-2">
                <CheckCircle size={13} className="text-cyan-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══════ FEATURES ══════ */}
      <section className="relative z-10 py-16 px-4">
        <div className="mx-auto max-w-3xl">
          <motion.div className="mb-10 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-500 mb-2">Why Us</p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif" }}>What Makes Us Different</h2>
          </motion.div>
          <div className="flex flex-col gap-3">
            {FEATURES.map((f, i) => (
              <motion.div key={f.label}
                initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: i * 0.055 }} viewport={{ once: true }}
                whileHover={{ x: 6, scale: 1.01 }}
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.05] px-6 py-4"
                style={{ background: "rgba(255,255,255,0.02)" }}>
                <motion.span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
                  style={{ color: f.color, background: f.color + "15" }}
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }} transition={{ duration: 0.4 }}>
                  {f.icon}
                </motion.span>
                <span className="font-medium text-slate-300 group-hover:text-white transition-colors text-sm flex-1">{f.label}</span>
                <motion.div className="ml-auto h-px w-12 sm:w-16 shrink-0" style={{ background: f.color }}
                  initial={{ scaleX: 0, originX: 0 }} whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.055 }} viewport={{ once: true }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ PROJECTS ══════ */}
      <section id="projects" className="relative z-10 py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <motion.div className="mb-10 text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">What We Build</p>
            <h2 className="text-5xl sm:text-6xl font-black uppercase text-white mb-3" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", letterSpacing: "0.04em" }}>
              Pick Your Project
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">8 project types across every stream — from CS final year projects to design portfolios to NGO websites.</p>
          </motion.div>

          {/* Filter */}
          <motion.div className="flex flex-wrap justify-center gap-2 mb-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {[
              { key: "all", label: "All Projects" },
              { key: "tech", label: "🖥️ Tech Students" },
              { key: "nontech", label: "🎨 Non-Tech Students" },
              { key: "project", label: "🎓 College Projects" },
            ].map((tab) => (
              <button key={tab.key} onClick={() => setActiveCategory(tab.key)}
                className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                style={{
                  background: activeCategory === tab.key ? "rgba(0,245,255,0.12)" : "rgba(255,255,255,0.03)",
                  border: `1px solid ${activeCategory === tab.key ? "rgba(0,245,255,0.45)" : "rgba(255,255,255,0.07)"}`,
                  color: activeCategory === tab.key ? "#00f5ff" : "#555",
                  boxShadow: activeCategory === tab.key ? "0 0 20px rgba(0,245,255,0.2)" : "none",
                }}>
                {tab.label}
              </button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div key={activeCategory}
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((project, i) => (
                <motion.div key={project.id}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.07 }} viewport={{ once: true }}>
                  <TiltCard project={project} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ══════ HOW IT WORKS ══════ */}
      <section className="relative z-10 py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <motion.div className="mb-14 text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">Simple Process</p>
            <h2 className="text-5xl font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif" }}>How It Works</h2>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <motion.div key={p.step}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="relative rounded-2xl border border-white/[0.07] p-6 flex flex-col gap-3 overflow-hidden"
                style={{ background: "rgba(10,10,22,0.88)", backdropFilter: "blur(10px)" }}>
                <div className="text-5xl font-black" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", color: p.color, opacity: 0.2, lineHeight: 1 }}>{p.step}</div>
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl" style={{ background: p.color, opacity: 0.4 }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ TESTIMONIALS ══════ */}
      <section className="relative z-10 py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <motion.div className="mb-14 text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">Real Students · Real Results</p>
            <h2 className="text-5xl font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif" }}>What They Said</h2>
          </motion.div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => <TestimonialCard key={t.name} t={t} />)}
          </div>
        </div>
      </section>

      {/* ══════ ORDER FORM ══════ */}
      <section id="order" className="relative z-10 py-24 px-4">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[500px] w-[700px] rounded-full" style={{ background: "radial-gradient(circle,rgba(0,245,255,0.06) 0%,transparent 70%)", filter: "blur(60px)" }} />
        </div>
        <motion.div className="relative mx-auto max-w-lg"
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">Ready to Start?</p>
            <h2 className="text-5xl font-black uppercase text-white mb-3" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", letterSpacing: "0.04em" }}>
              Let's Build Yours
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Fill this quick form — we'll reach you on WhatsApp within <span className="text-white font-semibold">1 hour</span>.<br />No commitment. Just a friendly chat.
            </p>
          </div>

          <motion.form onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-3xl border border-white/10 p-7 sm:p-8"
            style={{ background: "rgba(8,8,20,0.92)", backdropFilter: "blur(24px)" }}>

            {[
              { key: "name", label: "Your Name *", placeholder: "e.g. Rahul Sharma", type: "text" },
              { key: "whatsapp", label: "WhatsApp Number *", placeholder: "+91 9XXXXXXXXX", type: "tel" },
              { key: "stream", label: "Your Stream / Branch *", placeholder: "e.g. MBA, BCA, Fine Arts, CS…", type: "text" },
            ].map(({ key, label, placeholder, type }) => (
              <div key={key} className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}</label>
                <motion.input required type={type} placeholder={placeholder}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
                  value={(formData as Record<string, string>)[key]}
                  onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                  whileFocus={{ borderColor: "rgba(0,245,255,0.5)", boxShadow: "0 0 0 3px rgba(0,245,255,0.08)" }} />
              </div>
            ))}

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Project Type *</label>
              <div className="grid grid-cols-2 gap-2">
                {["Dev Portfolio", "Design Portfolio", "Final Year Project", "Startup Landing", "E-Commerce Store", "NGO / Social Cause", "Event / Fest Site", "Research Portfolio"].map((type) => (
                  <motion.button key={type} type="button" onClick={() => setFormData({ ...formData, type })}
                    className="rounded-xl border px-3 py-2.5 text-xs font-semibold text-left transition-all"
                    style={{
                      borderColor: formData.type === type ? "#00f5ff" : "rgba(255,255,255,0.08)",
                      background: formData.type === type ? "rgba(0,245,255,0.1)" : "rgba(255,255,255,0.02)",
                      color: formData.type === type ? "#00f5ff" : "#555",
                      boxShadow: formData.type === type ? "0 0 20px rgba(0,245,255,0.2)" : "none",
                    }}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                    {type}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Brief Details (Optional)</label>
              <motion.textarea rows={3} placeholder="Your idea, deadline, any specific needs…"
                className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all resize-none"
                value={formData.note} onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                whileFocus={{ borderColor: "rgba(0,245,255,0.5)", boxShadow: "0 0 0 3px rgba(0,245,255,0.08)" }} />
            </div>

            <motion.button type="submit"
              className="group relative mt-1 flex items-center justify-center gap-2 overflow-hidden rounded-xl py-4 text-sm font-bold uppercase tracking-widest text-black"
              style={{ background: sent ? "linear-gradient(135deg,#7fff6e,#00f5a0)" : "linear-gradient(135deg,#00f5ff,#7fff6e)" }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 50px rgba(0,245,255,0.45)" }} whileTap={{ scale: 0.97 }}>
              <motion.span className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(105deg,transparent 30%,rgba(255,255,255,0.35) 50%,transparent 70%)" }}
                initial={{ x: "-150%" }} whileHover={{ x: "150%" }} transition={{ duration: 0.5 }} />
              <span className="relative z-10 flex items-center gap-2">
                {sent ? "🎉 Request Sent! We'll WhatsApp you soon." : <><Send size={14} /> Send on WhatsApp</>}
              </span>
            </motion.button>

            <p className="text-center text-[11px] text-slate-600">No spam. No commitment. Just a quick friendly chat to get started.</p>
          </motion.form>
        </motion.div>
      </section>

      {/* ══════ FAQ ══════ */}
      <section className="relative z-10 py-20 px-4">
        <div className="mx-auto max-w-2xl">
          <motion.div className="mb-12 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">FAQs</p>
            <h2 className="text-4xl font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif" }}>Common Questions</h2>
          </motion.div>
          <div className="space-y-3">
            {[
              { q: "I'm not a tech student. Can I still order?", a: "Absolutely! More than 60% of our orders come from non-tech students — MBA, Fine Arts, Commerce, Social Work, Event Management and more. You don't need to know a single line of code.", delay: 0 },
              { q: "How do I explain what I want if I don't know tech terms?", a: "Just tell us in plain language — 'I need a website for my startup idea' or 'I need a final year project on library management'. We'll ask simple questions and handle everything technical ourselves.", delay: 0.06 },
              { q: "Will I be able to present or submit it?", a: "Yes! We give you the live link, source code, and written documentation explaining how it works. You'll be able to answer your professor's questions confidently. We also prep you if you want.", delay: 0.12 },
              { q: "What's the price?", a: "Prices depend on project complexity. Most student projects start from ₹1,999 and go up to ₹9,999. We always agree on price before starting — zero surprise charges.", delay: 0.18 },
              { q: "How long does it take?", a: "Most projects are delivered in 15–20 days. Have an urgent deadline? Let us know upfront and we'll try our best. Rush delivery is possible for an additional fee.", delay: 0.24 },
              { q: "What if I need changes after delivery?", a: "We include 2 rounds of free revisions after delivery. Need more after that? We offer a very affordable maintenance plan.", delay: 0.30 },
            ].map((faq) => <FaqItem key={faq.q} q={faq.q} a={faq.a} delay={faq.delay} />)}
          </div>
        </div>
      </section>

      {/* ══════ FINAL CTA ══════ */}
      <section className="relative z-10 py-20 px-4">
        <motion.div className="mx-auto max-w-3xl text-center relative"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="w-96 h-96 rounded-full" style={{ background: "radial-gradient(circle,rgba(0,245,255,0.07) 0%,transparent 70%)", filter: "blur(50px)" }} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-500 mb-4">Don't Wait</p>
          <h2 className="text-5xl sm:text-7xl font-black uppercase text-white mb-6"
            style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", letterSpacing: "0.02em", lineHeight: 0.9 }}>
            While You're Reading This,<br />
            <span style={{ WebkitTextStroke: "2px #00f5ff", color: "transparent", textShadow: "0 0 60px rgba(0,245,255,0.4)" }}>Someone Else</span><br />
            Is Ordering.
          </h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto mb-10 leading-relaxed">
            Limited slots available every month. We take quality seriously and don't rush. Secure your spot before the batch fills up.
          </p>
          <MagneticButton href="#order" gradient="linear-gradient(135deg,#00f5ff 0%,#ff2d9b 50%,#7fff6e 100%)">
            Claim My Spot Now <ArrowRight size={15} />
          </MagneticButton>
        </motion.div>
      </section>

      {/* ══════ FOOTER ══════ */}
      <footer className="relative z-10 border-t border-white/[0.05] py-10 px-4">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-black uppercase text-white" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "1.2rem", letterSpacing: "0.1em" }}>
              Built Different.
            </p>
            <p className="text-xs text-slate-600 mt-0.5">For students who refuse to be average.</p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#projects" className="text-xs text-slate-500 hover:text-white transition-colors">Projects</a>
            <a href="#order" className="text-xs text-slate-500 hover:text-white transition-colors">Order</a>
            <MagneticButton href="https://wa.me/919999999999" gradient="linear-gradient(135deg,#25d366,#128c7e)">
              <MessageCircle size={13} /> WhatsApp Us
            </MagneticButton>
          </div>
        </div>
        <p className="text-center text-xs text-slate-700 mt-8">
          Made with love for every college student who wants to{" "}
          <span style={{ color: "#00f5ff", textShadow: "0 0 10px rgba(0,245,255,0.5)" }}>stand out.</span>
        </p>
        
      </footer>

    </div>
  );
};

export default PortfolioServicePage;