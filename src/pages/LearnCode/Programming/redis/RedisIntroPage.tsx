import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

import {
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Home,
  Copy,
  Check,
  Play,
  Book,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Lightbulb,
  AlertTriangle,
  Info,
  Terminal,
  Zap,
  Database,
  Clock,
  Shield,
  Layers,
  BarChart2,
  RefreshCw,
  HardDrive,
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";

// ─── Sidebar sections ──────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Redis Tutorial",
    items: [
      "Redis HOME",
      "Redis Introduction",
      "Redis Install",
      "Redis CLI",
      "Redis Configuration",
      "Redis Data Types",
      "Redis Keys",
      "Redis Expiry / TTL",
      "Redis Persistence",
      "Redis Pub/Sub",
      "Redis Transactions",
      "Redis Scripting (Lua)",
      "Redis Pipelining",
    ],
  },
  {
    title: "Redis Data Structures",
    items: [
      "Strings",
      "Lists",
      "Sets",
      "Sorted Sets",
      "Hashes",
      "Bitmaps",
      "HyperLogLog",
      "Streams",
      "Geospatial",
    ],
  },
  {
    title: "Redis Use Cases",
    items: [
      "Caching",
      "Session Storage",
      "Rate Limiting",
      "Leaderboards",
      "Real-Time Analytics",
      "Message Queue",
      "Job Scheduling",
    ],
  },
  {
    title: "Redis in Node.js",
    items: [
      "ioredis Setup",
      "node-redis Setup",
      "Caching with Express",
      "Session with Redis",
      "Bull Queue",
    ],
  },
  {
    title: "Redis Advanced",
    items: [
      "Redis Cluster",
      "Redis Sentinel",
      "Redis Replication",
      "Redis ACL & Security",
      "Redis Modules",
      "RedisJSON",
      "RediSearch",
    ],
  },
];

// ─── CodeBlock ─────────────────────────────────────────────────────────────────
const CodeBlock = ({
  code,
  language = "redis",
  filename,
}: {
  code: string;
  language?: string;
  filename?: string;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const langColor: Record<string, string> = {
    redis:      "text-[#dc382c]",
    bash:       "text-sky-400",
    javascript: "text-yellow-400",
    python:     "text-emerald-400",
    json:       "text-orange-400",
  };

  return (
    <div className="my-5 sm:my-6 rounded-2xl overflow-hidden shadow-lg border border-slate-700 w-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 bg-[#0f0505] border-b border-slate-700">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex gap-1.5 flex-shrink-0">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 ml-1 min-w-0">
            <span className={`text-[10px] sm:text-[11px] font-bold font-mono uppercase tracking-widest flex-shrink-0 ${langColor[language] ?? "text-slate-400"}`}>
              {language}
            </span>
            {filename && (
              <>
                <span className="text-slate-600 flex-shrink-0">·</span>
                <span className="text-[10px] sm:text-[11px] text-slate-400 font-mono truncate">{filename}</span>
              </>
            )}
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 sm:gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg hover:bg-white/10 flex-shrink-0"
        >
          {copied
            ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" />
            : <Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
          <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
        </button>
      </div>

      {/* Code body */}
      <div className="bg-[#0a0202] px-3 sm:px-6 py-4 sm:py-5 overflow-x-auto">
        <pre className="text-xs sm:text-sm font-mono leading-6 sm:leading-7">
          <code className="text-slate-200 whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Try it button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 bg-[#0f0505] border-t border-slate-700 px-3 sm:px-4 py-2.5">
        <span className="text-xs text-slate-500 italic hidden sm:block">Run this in the Redis CLI</span>
        <button className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-semibold bg-[#dc382c] hover:bg-[#b52d22] text-white px-4 py-2 sm:py-1.5 rounded-lg transition-all active:scale-95">
          <Play className="w-3.5 h-3.5" />
          Try it Yourself »
        </button>
      </div>
    </div>
  );
};

// ─── Callout ──────────────────────────────────────────────────────────────────
type CalloutType = "note" | "tip" | "warning" | "info";
const Callout = ({
  type = "note",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}) => {
  const cfg = {
    note:    { bg: "bg-[#fffde7]", border: "border-yellow-400", icon: <Lightbulb className="w-4 h-4" />,     color: "text-yellow-800",  label: "Note"    },
    tip:     { bg: "bg-[#e8f5e9]", border: "border-emerald-400",icon: <CheckCircle2 className="w-4 h-4" />,  color: "text-emerald-800", label: "Tip"     },
    warning: { bg: "bg-[#fff3e0]", border: "border-orange-400", icon: <AlertTriangle className="w-4 h-4" />, color: "text-orange-800",  label: "Warning" },
    info:    { bg: "bg-[#e3f2fd]", border: "border-blue-400",   icon: <Info className="w-4 h-4" />,          color: "text-blue-800",    label: "Info"    },
  };
  const c = cfg[type];
  return (
    <div className={`my-5 flex gap-3 border-l-4 rounded-r-xl p-3 sm:p-4 ${c.bg} ${c.border}`}>
      <span className={`mt-0.5 flex-shrink-0 ${c.color}`}>{c.icon}</span>
      <div className="min-w-0">
        <p className={`text-sm font-bold mb-1 ${c.color}`}>{title ?? c.label}</p>
        <div className={`text-sm ${c.color} leading-relaxed`}>{children}</div>
      </div>
    </div>
  );
};

// ─── Section ──────────────────────────────────────────────────────────────────
const Section = ({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section id={id} className="mb-12 sm:mb-14 scroll-mt-20 sm:scroll-mt-24">
    <h2 className="text-xl sm:text-2xl font-black mb-3 sm:mb-4 text-slate-900 flex items-center gap-3">
      <span className="w-1.5 h-7 sm:h-8 rounded-full bg-[#dc382c] flex-shrink-0" />
      {title}
    </h2>
    <div className="text-slate-600 leading-7 sm:leading-8 text-sm sm:text-[0.96rem]">{children}</div>
  </section>
);

// ─── Feature Card ──────────────────────────────────────────────────────────────
const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="flex gap-3 bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-red-50 text-[#dc382c] flex items-center justify-center flex-shrink-0 [&>svg]:w-3.5 [&>svg]:h-3.5 sm:[&>svg]:w-4 sm:[&>svg]:h-4">
      {icon}
    </span>
    <div className="min-w-0">
      <h4 className="text-sm font-bold text-slate-800 mb-0.5">{title}</h4>
      <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

// ─── Step Badge ───────────────────────────────────────────────────────────────
const StepBadge = ({ number }: { number: number }) => (
  <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#dc382c] text-white text-xs font-black flex-shrink-0 mt-0.5">
    {number}
  </span>
);

// ─── Output Box ───────────────────────────────────────────────────────────────
const OutputBox = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-3 sm:p-5 my-5 shadow-sm">
    <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-400 mb-2 sm:mb-3">
      🖥️ Redis CLI Response:
    </p>
    <div className="bg-[#0a0202] rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 border border-slate-700 space-y-0.5 font-mono text-xs sm:text-sm text-[#dc382c] overflow-x-auto">
      {children}
    </div>
  </div>
);

// ─── Data Type Card ───────────────────────────────────────────────────────────
const DataTypeCard = ({
  emoji,
  name,
  tagline,
  example,
  useCase,
}: {
  emoji: string;
  name: string;
  tagline: string;
  example: string;
  useCase: string;
}) => (
  <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
    <div className="bg-gradient-to-r from-[#dc382c]/10 to-transparent px-4 py-3 border-b border-slate-100 flex items-center gap-2.5">
      <span className="text-xl sm:text-2xl">{emoji}</span>
      <div>
        <p className="font-black text-slate-800 text-sm">{name}</p>
        <p className="text-xs text-slate-400">{tagline}</p>
      </div>
    </div>
    <div className="px-4 py-3 space-y-2">
      <div className="bg-[#0a0202] rounded-lg px-3 py-1.5 font-mono text-xs text-[#dc382c] overflow-x-auto">
        <pre className="whitespace-pre">{example}</pre>
      </div>
      <p className="text-xs text-slate-500 leading-relaxed">📌 {useCase}</p>
    </div>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
const RedisIntroPage = () => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState("Redis Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      setReadProgress(total > 0 ? Math.round((el.scrollTop / total) * 100) : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const tocItems = [
    "What is Redis?",
    "Why Use Redis?",
    "How Redis Works",
    "Installation",
    "First Commands",
    "Data Types",
    "Expiry & TTL",
    "Real-World Use Cases",
    "Redis vs Others",
  ];

  return (
    <div
      className="min-h-screen bg-slate-50"
      style={{ fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" }}
    >
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-slate-200">
        <div
          className="h-full bg-gradient-to-r from-[#dc382c] to-[#ff6b6b] transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* ── Reusable Sidebar ── */}
      <Sidebar
        sections={sidebarSections}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={(item) => setActiveItem(item)}
        title="Redis Tutorial"
        icon={<Database className="w-5 h-5 text-[#dc382c]" />}
        accentBgClass="bg-[#dc382c]"
        loading={false}
      />

      {/* Mobile FAB */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 lg:hidden z-50 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#dc382c] text-white rounded-2xl shadow-xl hover:bg-[#b52d22] active:scale-95 transition-all"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        <span className="text-xs font-bold">Menu</span>
      </button>

      {/* ── Main content ── */}
      <main className="lg:ml-72 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-12">

          {/* Breadcrumb */}
          <nav className="flex items-center flex-wrap gap-1 sm:gap-1.5 text-xs text-slate-400 mb-4 sm:mb-6">
            <Home className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#dc382c] cursor-pointer transition-colors">Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#dc382c] cursor-pointer transition-colors">Redis</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-700 font-semibold">Introduction</span>
          </nav>

          {/* Top prev/next */}
          <div className="flex justify-between items-center mb-6 sm:mb-8 gap-3">
            <button
              onClick={() => navigate("/redis-home")}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-600 hover:bg-slate-50 hover:shadow-sm font-medium transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">Redis HOME</span>
              <span className="xs:hidden">Home</span>
            </button>
            <button
              onClick={() => navigate("/redis-install")}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-[#dc382c] text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-[#b52d22] shadow-md shadow-red-100 transition-all"
            >
              <span className="hidden xs:inline">Next: Redis Install</span>
              <span className="xs:hidden">Next</span>
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* ══════════ HERO BANNER ══════════ */}
          <div className="relative bg-gradient-to-br from-[#0f0202] via-[#1f0505] to-[#0a0a0a] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 mb-8 sm:mb-10 overflow-hidden shadow-2xl">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 rounded-full bg-[#dc382c]/10 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-1/3 w-36 sm:w-52 h-36 sm:h-52 rounded-full bg-[#dc382c]/5 translate-y-1/2 pointer-events-none" />
            <div className="absolute top-1/3 left-0 w-24 h-24 rounded-full bg-white/3 -translate-x-1/2 pointer-events-none" />

            {/* Redis badge */}
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#dc382c] to-[#8b1a12] flex items-center justify-center shadow-lg shadow-red-900/60 flex-shrink-0">
                <Database className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-[#dc382c]">Beginner Tutorial</span>
                <span className="block text-xs text-slate-400">In-Memory Data Store · Cache · Queue</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white mb-2 sm:mb-3 leading-tight">
              Redis{" "}
              <span className="text-[#dc382c]">Introduction</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mb-5 sm:mb-7">
              Redis is the world's fastest database. It stores data in your computer's RAM instead of on a disk — making it <strong className="text-white">blazing fast</strong>. Think of it as your app's super-powered memory.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-7">
              {[
                { icon: <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,       label: "Sub-millisecond Speed" },
                { icon: <HardDrive className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, label: "In-Memory Storage"    },
                { icon: <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,    label: "Rich Data Structures" },
                { icon: <RefreshCw className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, label: "Pub/Sub Messaging"    },
                { icon: <Shield className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,    label: "Open Source"          },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 sm:gap-2 bg-white/10 border border-white/20 rounded-full px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-xs sm:text-sm text-slate-200 hover:border-[#dc382c] hover:text-white transition-all cursor-default"
                >
                  <span className="text-[#dc382c]">{icon}</span>
                  {label}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
              {[
                { value: "<1ms",  label: "Response time",        color: "text-[#dc382c]"  },
                { value: "100k+", label: "Ops per second",       color: "text-yellow-400" },
                { value: "2009",  label: "Created by Salvatore", color: "text-sky-400"    },
                { value: "Free",  label: "Open source (BSD)",    color: "text-emerald-400"},
              ].map(({ value, label, color }) => (
                <div key={label} className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-3 sm:p-4 text-center">
                  <p className={`text-lg sm:text-2xl font-black ${color}`}>{value}</p>
                  <p className="text-[10px] sm:text-xs text-slate-300 mt-0.5 sm:mt-1 leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Beginner note */}
          <div className="bg-[#fffde7] border-l-4 border-yellow-400 p-3 sm:p-4 rounded-r-xl mb-6 sm:mb-8 flex gap-2.5 sm:gap-3">
            <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-yellow-800 leading-relaxed">
              <strong>New to databases?</strong> No problem! Redis is one of the easiest databases to get started with. You'll be running your first commands within minutes. We explain everything in plain, simple language. ⚡
            </p>
          </div>

          {/* Table of contents */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 mb-8 sm:mb-10 shadow-sm">
            <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-400 mb-2.5 sm:mb-3">📋 On This Page</p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {tocItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="text-[11px] sm:text-xs text-slate-500 hover:text-[#dc382c] hover:bg-red-50 border border-slate-200 hover:border-[#dc382c] rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 transition-all font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* ══════════ SECTIONS ══════════ */}

          {/* 1. What is Redis */}
          <Section id="what-is-redis" title="What is Redis? 🔴">
            <p>
              Redis stands for <strong className="text-slate-800">RE</strong>mote <strong className="text-slate-800">DI</strong>ctionary <strong className="text-slate-800">S</strong>erver. It's a <strong className="text-slate-800">super-fast database</strong> that stores data in your computer's <strong className="text-slate-800">RAM</strong> (memory) instead of on a hard disk.
            </p>

            <p className="mt-3">
              Think of it this way — imagine you need to look up a fact. You could:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-5">
              <div className="border-l-4 border-slate-300 bg-slate-50 rounded-r-xl p-3 sm:p-4">
                <span className="text-xl sm:text-2xl block mb-1.5">🚶 Slow Way</span>
                <h3 className="font-black text-slate-700 mb-1 text-sm">Traditional Database (Disk)</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">Walk to a library, find the right shelf, open a book, find the page. Takes a while!</p>
              </div>
              <div className="border-l-4 border-[#dc382c] bg-red-50 rounded-r-xl p-3 sm:p-4">
                <span className="text-xl sm:text-2xl block mb-1.5">⚡ Fast Way</span>
                <h3 className="font-black text-slate-800 mb-1 text-sm">Redis (RAM)</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">The fact is already on a sticky note on your desk. You just glance at it instantly!</p>
              </div>
            </div>

            <p>
              Redis is that sticky note on your desk. It keeps your most-needed data <strong className="text-slate-800">instantly accessible</strong> — no waiting for disk reads.
            </p>

            <Callout type="info">
              Redis was created by <strong>Salvatore Sanfilippo</strong> (known as antirez) in 2009 while he was trying to solve a real-time web analytics problem for his startup. It's now used by Twitter, GitHub, Snapchat, Craigslist, and Stack Overflow.
            </Callout>
          </Section>

          {/* 2. Why Use Redis */}
          <Section id="why-use-redis" title="Why Use Redis? 🚀">
            <p>
              Your regular database (MySQL, PostgreSQL, MongoDB) is stored on disk — which is great for permanent storage but <strong className="text-slate-800">slow for repeated reads</strong>. Redis solves this beautifully:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-4 sm:my-5">
              <FeatureCard icon={<Zap />}       title="Blazing Fast"              desc="Reads and writes happen in under 1 millisecond. Your database queries could take 100ms+." />
              <FeatureCard icon={<HardDrive />} title="Reduces DB Load"           desc="Cache expensive queries in Redis. Your main database gets far fewer requests." />
              <FeatureCard icon={<Clock />}     title="Automatic Expiry"          desc="Set data to auto-delete after a time. Perfect for sessions, OTPs, and rate limits." />
              <FeatureCard icon={<Layers />}    title="Many Data Structures"      desc="Not just key-value! Lists, sets, sorted sets, hashes — Redis does it all." />
              <FeatureCard icon={<RefreshCw />} title="Pub/Sub Messaging"         desc="Send real-time messages between different parts of your app with zero setup." />
              <FeatureCard icon={<BarChart2 />} title="Leaderboards & Counters"   desc="Track scores, page views, likes in real time with atomic increment operations." />
            </div>

            <Callout type="tip">
              <strong>Real-world example:</strong> When you visit a popular news website, instead of fetching the top 10 articles from the database on every single page load, the server fetches them once, stores them in Redis for 5 minutes, and serves every visitor from Redis. The database barely breaks a sweat!
            </Callout>
          </Section>

          {/* 3. How Redis Works */}
          <Section id="how-redis-works" title="How Redis Works 🔄">
            <p>
              Redis works on a very simple principle — <strong className="text-slate-800">everything is a key-value pair</strong>. You store something with a name (key) and retrieve it using that same name.
            </p>

            <div className="my-5 sm:my-6 space-y-3 sm:space-y-4">
              {[
                { step: 1, title: "Your app needs data",        desc: 'Instead of going straight to your database (slow), your app first asks Redis: "Do you have the user profile for user ID 42?"' },
                { step: 2, title: "Cache hit — Redis responds", desc: 'If Redis has it (a "cache hit"), it returns the data instantly. Your database is never touched. Blazing fast! ⚡' },
                { step: 3, title: "Cache miss — fetch & store", desc: 'If Redis doesn\'t have it (a "cache miss"), your app fetches from the database, then stores the result in Redis for next time.' },
                { step: 4, title: "Data expires automatically", desc: "You set an expiry time on cached data (e.g. 10 minutes). Redis deletes it automatically, keeping your cache fresh." },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-3 sm:gap-4 bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-sm">
                  <StepBadge number={step} />
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-800 text-sm mb-0.5">{title}</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Callout type="note">
              Redis stores data in <strong>RAM</strong> which is volatile — it disappears when the server restarts. But don't worry! Redis has <strong>persistence options</strong> (RDB snapshots and AOF logging) that save data to disk periodically so nothing is permanently lost.
            </Callout>
          </Section>

          {/* 4. Installation */}
          <Section id="installation" title="Installation 🛠️">
            <p>Let's get Redis running on your machine:</p>

            {/* macOS */}
            <div className="my-4 sm:my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-slate-800 px-4 sm:px-5 py-2.5 sm:py-3">
                <p className="text-xs font-bold text-white uppercase tracking-widest">🍎 macOS — Homebrew</p>
              </div>
              <div className="p-3 sm:p-4">
                <CodeBlock language="bash" code={`brew install redis

# Start Redis server
brew services start redis

# Verify it's running
redis-cli ping
# => PONG ✅`} />
              </div>
            </div>

            {/* Ubuntu */}
            <div className="my-4 sm:my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-slate-800 px-4 sm:px-5 py-2.5 sm:py-3">
                <p className="text-xs font-bold text-white uppercase tracking-widest">🐧 Ubuntu / Debian</p>
              </div>
              <div className="p-3 sm:p-4">
                <CodeBlock language="bash" code={`sudo apt update
sudo apt install redis-server

# Start the service
sudo systemctl start redis-server
sudo systemctl enable redis-server

# Verify
redis-cli ping
# => PONG ✅`} />
              </div>
            </div>

            {/* Windows */}
            <div className="my-4 sm:my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-slate-800 px-4 sm:px-5 py-2.5 sm:py-3">
                <p className="text-xs font-bold text-white uppercase tracking-widest">🪟 Windows — WSL or Docker</p>
              </div>
              <div className="p-3 sm:p-4">
                <CodeBlock language="bash" code={`# Recommended: use Docker (works on all platforms!)
docker run -d --name redis -p 6379:6379 redis:latest

# Connect to it
docker exec -it redis redis-cli

# Or use WSL2 and follow the Ubuntu steps above`} />
              </div>
            </div>

            <Callout type="tip">
              Don't want to install anything? Use <strong>Redis Cloud</strong> at redis.io/try-free — a free hosted Redis instance you can connect to from anywhere in seconds.
            </Callout>
          </Section>

          {/* 5. First Commands */}
          <Section id="first-commands" title="Your First Redis Commands ⌨️">
            <p>
              Once Redis is installed, open the Redis CLI by typing <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs text-[#dc382c]">redis-cli</code> in your terminal. You'll see a prompt like <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs">127.0.0.1:6379{">"}</code>. Now let's try some commands:
            </p>

            <h3 className="text-base sm:text-lg font-bold text-slate-800 mt-6 mb-2">🔑 SET and GET — The Basics</h3>
            <p className="text-xs sm:text-sm mb-1">Store a value and retrieve it:</p>
            <CodeBlock
              language="redis"
              code={`# Store a value — SET key value
SET name "Alice"
# => OK

# Retrieve a value — GET key
GET name
# => "Alice"

# Try a key that doesn't exist
GET age
# => (nil)   ← Redis returns nil for missing keys`}
            />
            <OutputBox>
              <p>OK</p>
              <p className="mt-1">"Alice"</p>
              <p className="mt-1 text-slate-500">(nil)</p>
            </OutputBox>

            <h3 className="text-base sm:text-lg font-bold text-slate-800 mt-6 mb-2">🔢 Storing Numbers & Incrementing</h3>
            <CodeBlock
              language="redis"
              code={`SET page_views 0

# Increment by 1
INCR page_views
# => (integer) 1

INCR page_views
# => (integer) 2

# Increment by a specific amount
INCRBY page_views 10
# => (integer) 12

# Decrement
DECR page_views
# => (integer) 11`}
            />
            <OutputBox>
              <p>(integer) 1</p>
              <p>(integer) 2</p>
              <p>(integer) 12</p>
              <p>(integer) 11</p>
            </OutputBox>

            <h3 className="text-base sm:text-lg font-bold text-slate-800 mt-6 mb-2">🗝️ Other Essential Commands</h3>
            <CodeBlock
              language="redis"
              code={`# Check if a key exists (1 = yes, 0 = no)
EXISTS name
# => (integer) 1

# Delete a key
DEL name
# => (integer) 1

# List all keys (careful in production!)
KEYS *
# => (empty array)

# Get the type of a key's value
TYPE name
# => string

# Count all keys in the database
DBSIZE
# => (integer) 0`}
            />

            <Callout type="warning">
              Never use <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">KEYS *</code> in a production server! It scans every single key and can freeze Redis for seconds on large datasets. Use <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">SCAN</code> instead — it's the safe alternative.
            </Callout>
          </Section>

          {/* 6. Data Types */}
          <Section id="data-types" title="Redis Data Types 📦">
            <p>
              Redis isn't just a simple key-value store — it supports <strong className="text-slate-800">8 powerful data structures</strong>. Each one is designed for a specific type of problem:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-5 sm:my-6">
              <DataTypeCard
                emoji="📝"
                name="String"
                tagline="The most basic type"
                example={`SET username "alice"\nGET username\n# => "alice"`}
                useCase="Caching HTML, storing user sessions, counters, feature flags"
              />
              <DataTypeCard
                emoji="📋"
                name="List"
                tagline="An ordered list of strings"
                example={`LPUSH tasks "Buy milk"\nLPUSH tasks "Write code"\nLRANGE tasks 0 -1`}
                useCase="Job queues, activity feeds, recent searches, chat history"
              />
              <DataTypeCard
                emoji="🏷️"
                name="Set"
                tagline="Unique, unordered collection"
                example={`SADD tags "redis" "cache" "fast"\nSMEMBERS tags\nSISMEMBER tags "redis"`}
                useCase="Unique visitors, friend lists, tagging systems, deduplication"
              />
              <DataTypeCard
                emoji="🏆"
                name="Sorted Set"
                tagline="Set with a score for ordering"
                example={`ZADD leaderboard 150 "Alice"\nZADD leaderboard 200 "Bob"\nZRANGE leaderboard 0 -1 WITHSCORES`}
                useCase="Leaderboards, priority queues, time-series data, top-N lists"
              />
              <DataTypeCard
                emoji="🗂️"
                name="Hash"
                tagline="Object with fields and values"
                example={`HSET user:1 name "Alice" age 28\nHGET user:1 name\nHGETALL user:1`}
                useCase="User profiles, product details, configuration objects"
              />
              <DataTypeCard
                emoji="📊"
                name="Stream"
                tagline="Append-only log of events"
                example={`XADD events * action "login" user "alice"\nXLEN events`}
                useCase="Event sourcing, audit logs, real-time analytics, IoT sensor data"
              />
            </div>
          </Section>

          {/* 7. Expiry & TTL */}
          <Section id="expiry-ttl" title="Expiry & TTL — Auto-Deleting Keys ⏰">
            <p>
              One of Redis's most useful features is <strong className="text-slate-800">automatic expiry</strong>. You can tell Redis to automatically delete a key after a certain time. This is perfect for:
            </p>

            <div className="flex flex-wrap gap-2 my-4">
              {["🔐 Login sessions", "📱 OTP / verification codes", "🚦 Rate limiting", "💾 Cache invalidation", "🎫 Temporary tokens"].map((tag) => (
                <span key={tag} className="text-xs bg-red-50 border border-red-200 text-red-700 rounded-full px-3 py-1 font-medium">{tag}</span>
              ))}
            </div>

            <CodeBlock
              language="redis"
              code={`# Set a key with expiry in seconds
SET otp "482917"
EXPIRE otp 300          # Expires in 300 seconds (5 minutes)

# Or set key AND expiry in one command
SET session_token "abc123" EX 3600   # Expires in 1 hour

# Check how many seconds remain (TTL = Time To Live)
TTL session_token
# => (integer) 3598     ← still 3598 seconds left

# -1 means the key exists but has no expiry
TTL username
# => (integer) -1

# -2 means the key doesn't exist (already expired or was deleted)
TTL otp
# => (integer) -2

# Remove expiry from a key (make it permanent)
PERSIST session_token
# => (integer) 1`}
            />

            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 my-5 shadow-sm">
              <p className="text-xs sm:text-sm font-bold text-slate-700 mb-3">⏱️ Common Expiry Times</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {[
                  { label: "OTP Code",       time: "5 min",  seconds: "EX 300"    },
                  { label: "Login Session",   time: "1 hour", seconds: "EX 3600"   },
                  { label: "Cache (API)",     time: "10 min", seconds: "EX 600"    },
                  { label: "Remember Me",     time: "30 days",seconds: "EX 2592000" },
                ].map(({ label, time, seconds }) => (
                  <div key={label} className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                    <p className="text-xs font-bold text-slate-700">{label}</p>
                    <p className="text-base sm:text-lg font-black text-[#dc382c] my-1">{time}</p>
                    <code className="text-[10px] sm:text-xs text-slate-400 font-mono">{seconds}</code>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* 8. Real-World Use Cases */}
          <Section id="real-world-use-cases" title="Real-World Use Cases 🌍">
            <p>
              Here's how big companies use Redis in production — with real command examples:
            </p>

            {/* Caching */}
            <div className="my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-4 sm:px-5 py-3 bg-gradient-to-r from-red-50 to-white border-b border-slate-100 flex items-center gap-2.5">
                <span className="text-lg sm:text-xl">💾</span>
                <div>
                  <p className="font-black text-slate-800 text-sm">API Response Caching</p>
                  <p className="text-xs text-slate-400">Used by: Twitter, GitHub, Shopify</p>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <CodeBlock
                  language="javascript"
                  filename="cache-example.js"
                  code={`// Node.js + Redis caching example
async function getUserProfile(userId) {
  const cacheKey = \`user:profile:\${userId}\`;

  // 1. Check Redis first
  const cached = await redis.get(cacheKey);
  if (cached) {
    console.log("✅ Cache HIT — served from Redis");
    return JSON.parse(cached);
  }

  // 2. Cache miss — fetch from database
  console.log("❌ Cache MISS — fetching from DB...");
  const user = await db.query("SELECT * FROM users WHERE id = ?", [userId]);

  // 3. Store in Redis for 10 minutes
  await redis.setex(cacheKey, 600, JSON.stringify(user));

  return user;
}`}
                />
              </div>
            </div>

            {/* Rate Limiting */}
            <div className="my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-4 sm:px-5 py-3 bg-gradient-to-r from-red-50 to-white border-b border-slate-100 flex items-center gap-2.5">
                <span className="text-lg sm:text-xl">🚦</span>
                <div>
                  <p className="font-black text-slate-800 text-sm">Rate Limiting</p>
                  <p className="text-xs text-slate-400">Used by: APIs, login pages, payment systems</p>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <CodeBlock
                  language="redis"
                  code={`# Allow max 5 login attempts per minute per IP
# Key: "rate:login:192.168.1.1"

INCR rate:login:192.168.1.1
# => (integer) 1

EXPIRE rate:login:192.168.1.1 60   # Reset after 60 seconds

# On 6th attempt within 60 seconds:
INCR rate:login:192.168.1.1
# => (integer) 6 → Your code sees this and blocks the request!`}
                />
              </div>
            </div>

            {/* Leaderboard */}
            <div className="my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-4 sm:px-5 py-3 bg-gradient-to-r from-red-50 to-white border-b border-slate-100 flex items-center gap-2.5">
                <span className="text-lg sm:text-xl">🏆</span>
                <div>
                  <p className="font-black text-slate-800 text-sm">Real-Time Leaderboard</p>
                  <p className="text-xs text-slate-400">Used by: Gaming apps, coding platforms, e-commerce</p>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <CodeBlock
                  language="redis"
                  code={`# Add players with scores
ZADD game:scores 1500 "Alice"
ZADD game:scores 2300 "Bob"
ZADD game:scores 1900 "Charlie"
ZADD game:scores 2100 "Diana"

# Get top 3 players (highest scores first)
ZREVRANGE game:scores 0 2 WITHSCORES
# => 1) "Bob"     2) "2300"
#    3) "Diana"   4) "2100"
#    5) "Charlie" 6) "1900"

# Get Alice's rank (0-indexed, 0 = highest)
ZREVRANK game:scores "Alice"
# => (integer) 3   ← Alice is in 4th place`}
                />
              </div>
            </div>
          </Section>

          {/* 9. Redis vs Others */}
          <Section id="redis-vs-others" title="Redis vs Other Databases 🥊">
            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
              <table className="w-full text-xs sm:text-sm min-w-[480px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">Feature</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-center font-semibold text-[#dc382c]">Redis</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-center font-semibold text-blue-300">PostgreSQL</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-center font-semibold text-emerald-300">MongoDB</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Storage",         "RAM (memory)",     "Disk",          "Disk"],
                    ["Speed",           "< 1ms ⚡",         "1–100ms",       "1–50ms"],
                    ["Data Size Limit", "Limited by RAM",   "Terabytes",     "Terabytes"],
                    ["Persistence",     "Optional",         "✅ Always",     "✅ Always"],
                    ["Data Model",      "Key-Value + more", "Relational",    "Documents"],
                    ["Best For",        "Cache, sessions",  "Complex data",  "Flexible docs"],
                    ["Learning Curve",  "Very Low ⭐",       "Medium",        "Low"],
                    ["Use Together?",   "✅ Yes!",           "With Redis",    "With Redis"],
                  ].map(([feat, redis, pg, mongo], i) => (
                    <tr key={feat} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 font-medium text-slate-700">{feat}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-center text-[#dc382c] font-semibold">{redis}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-center text-slate-500">{pg}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-center text-slate-500">{mongo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Callout type="info">
              Redis is almost always used <strong>alongside</strong> a regular database — not instead of one. PostgreSQL stores your permanent data, Redis stores the hot, frequently-accessed data for speed. They're teammates, not competitors!
            </Callout>
          </Section>

          {/* Did You Know */}
          <div className="bg-red-50 border border-[#dc382c] rounded-2xl p-4 sm:p-6 mb-10 sm:mb-12">
            <h3 className="text-sm sm:text-base font-bold text-red-900 mb-3 sm:mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#dc382c]" />
              Fun Redis Facts ⚡
            </h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {[
                "Redis can perform over 100,000 SET and GET operations per second on a standard laptop. That's not a typo.",
                "Twitter uses Redis to store its timeline cache — when you load your Twitter feed, Redis serves it in milliseconds.",
                "The name Redis is a portmanteau of 'Remote Dictionary Server'. Salvatore wanted something that sounded catchy.",
                "Redis is single-threaded for its main command processing — yet it outperforms multi-threaded databases because RAM access is so much faster than disk I/O.",
                "GitHub uses Redis for caching, background job processing (with Sidekiq), and rate limiting API requests.",
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-sm text-red-800">
                  <span className="text-[#dc382c] mt-0.5 flex-shrink-0">⚡</span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          {/* What you learned */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 mb-10 sm:mb-12 shadow-sm">
            <h3 className="font-black text-slate-800 text-base sm:text-lg mb-3 sm:mb-4">🎓 What You Learned Today</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {[
                "✅ What Redis is and how it's different from regular databases",
                "✅ Why Redis is so fast (it uses RAM, not disk)",
                "✅ How to install Redis on Mac, Linux, and Windows/Docker",
                "✅ Core commands: SET, GET, DEL, EXISTS, INCR",
                "✅ All 6 major Redis data types with real examples",
                "✅ How to set expiry / TTL on keys automatically",
                "✅ Real-world use cases: caching, rate limiting, leaderboards",
                "✅ How Redis compares to PostgreSQL and MongoDB",
              ].map((item) => (
                <p key={item} className="text-xs sm:text-sm text-slate-600">{item}</p>
              ))}
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="flex justify-between items-center pt-5 sm:pt-6 border-t border-slate-200 mb-10 sm:mb-12">
            <button
              onClick={() => navigate("/redis-home")}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-600 font-medium hover:bg-slate-50 hover:shadow-sm transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Redis HOME
            </button>
            <span className="text-xs text-slate-400 font-medium">1 / 13</span>
            <button
              onClick={() => navigate("/redis-install")}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#dc382c] text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-[#b52d22] shadow-md shadow-red-100 transition-all"
            >
              Redis Install
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* CTA Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-[#dc382c]" />
                </div>
                <h3 className="font-black text-slate-800 text-sm sm:text-base">Redis Playground</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5 leading-relaxed">
                Practice Redis commands in our browser-based CLI — no installation needed. Type commands and see responses instantly.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#dc382c] hover:bg-[#b52d22] text-white rounded-xl text-xs sm:text-sm font-bold transition-all">
                Open Redis CLI
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Book className="w-4 h-4 sm:w-5 sm:h-5 text-[#dc382c]" />
                </div>
                <h3 className="font-black text-slate-800 text-sm sm:text-base">Interview Prep</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5 leading-relaxed">
                50+ Redis interview questions covering caching patterns, data structures, persistence, and system design.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#dc382c] hover:bg-[#b52d22] text-white rounded-xl text-xs sm:text-sm font-bold transition-all">
                Start Interview Prep
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-8 sm:mt-10">
            W3Dev Tutorials · Learn to Code, Better. ⚡
          </p>
        </div>
      </main>

      <style>{`
        @media (min-width: 480px) {
          .xs\\:inline { display: inline; }
          .xs\\:hidden { display: none; }
        }
        code, pre { font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace; }
        pre { margin: 0; }
        html { scroll-behavior: smooth; }
        aside::-webkit-scrollbar { width: 4px; }
        aside::-webkit-scrollbar-thumb { background: #dc382c; border-radius: 99px; }
      `}</style>
    </div>
  );
};

export default RedisIntroPage;