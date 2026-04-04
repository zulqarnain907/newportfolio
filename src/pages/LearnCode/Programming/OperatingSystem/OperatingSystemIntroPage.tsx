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
  Monitor,
  Cpu,
  HardDrive,
  MemoryStick,
  Network,
  Shield,
  Terminal,
  Settings,
  Users,
  FileText,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Sidebar sections ──────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "OS Tutorial",
    items: [
      "OS HOME",
      "OS Introduction",
      "Types of OS",
      "OS Structure",
      "OS Functions",
      "OS History",
      "OS Components",
    ],
  },
  {
    title: "Process Management",
    items: [
      "Processes",
      "Process States",
      "Process Scheduling",
      "CPU Scheduling Algorithms",
      "Threads",
      "Multithreading",
      "Inter-Process Communication",
      "Deadlocks",
      "Deadlock Prevention",
    ],
  },
  {
    title: "Memory Management",
    items: [
      "Memory Overview",
      "Contiguous Allocation",
      "Paging",
      "Segmentation",
      "Virtual Memory",
      "Page Replacement",
      "Thrashing",
    ],
  },
  {
    title: "Storage & File Systems",
    items: [
      "File System Concepts",
      "File Operations",
      "Directory Structure",
      "Disk Scheduling",
      "RAID",
      "File Allocation",
    ],
  },
  {
    title: "Synchronization",
    items: [
      "Critical Section",
      "Mutex & Semaphores",
      "Monitors",
      "Classic Problems",
      "Producer-Consumer",
      "Dining Philosophers",
      "Reader-Writers",
    ],
  },
  {
    title: "I/O & Security",
    items: [
      "I/O Systems",
      "Device Drivers",
      "Interrupts",
      "OS Security",
      "Access Control",
      "Encryption Basics",
    ],
  },
  {
    title: "Real OS Examples",
    items: [
      "Linux Overview",
      "Windows Internals",
      "macOS Architecture",
      "Android OS",
      "RTOS",
    ],
  },
];

// ─── CodeBlock ─────────────────────────────────────────────────────────────────
const CodeBlock = ({
  code,
  language = "bash",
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
    bash:   "text-sky-400",
    c:      "text-[#5c6bc0]",
    python: "text-emerald-400",
    text:   "text-slate-400",
    pseudo: "text-violet-400",
  };

  return (
    <div className="my-5 sm:my-6 rounded-2xl overflow-hidden shadow-lg border border-slate-700 w-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 bg-[#0d1117] border-b border-slate-700">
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
      <div className="bg-[#0d1117] px-3 sm:px-6 py-4 sm:py-5 overflow-x-auto">
        <pre className="text-xs sm:text-sm font-mono leading-6 sm:leading-7">
          <code className="text-slate-200 whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Try it button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 bg-[#161b22] border-t border-slate-700 px-3 sm:px-4 py-2.5">
        <span className="text-xs text-slate-500 italic hidden sm:block">Run this command on your system</span>
        <button className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-semibold bg-[#5c6bc0] hover:bg-[#3f51b5] text-white px-4 py-2 sm:py-1.5 rounded-lg transition-all active:scale-95">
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
      <span className="w-1.5 h-7 sm:h-8 rounded-full bg-[#5c6bc0] flex-shrink-0" />
      {title}
    </h2>
    <div className="text-slate-600 leading-7 sm:leading-8 text-sm sm:text-[0.96rem]">{children}</div>
  </section>
);

// ─── Feature Card ──────────────────────────────────────────────────────────────
const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="flex gap-3 bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-indigo-50 text-[#5c6bc0] flex items-center justify-center flex-shrink-0 [&>svg]:w-3.5 [&>svg]:h-3.5 sm:[&>svg]:w-4 sm:[&>svg]:h-4">
      {icon}
    </span>
    <div className="min-w-0">
      <h4 className="text-sm font-bold text-slate-800 mb-0.5">{title}</h4>
      <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

// ─── Step Badge ───────────────────────────────────────────────────────────────
// const StepBadge = ({ number }: { number: number }) => (
//   <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#5c6bc0] text-white text-xs font-black flex-shrink-0 mt-0.5">
//     {number}
//   </span>
// );

// ─── OS Layer Card ────────────────────────────────────────────────────────────
const LayerCard = ({
  layer,
  label,
  desc,
  color,
  textColor,
  icon,
}: {
  layer: string;
  label: string;
  desc: string;
  color: string;
  textColor: string;
  icon: React.ReactNode;
}) => (
  <div className={`${color} rounded-xl px-4 sm:px-5 py-3 sm:py-4 flex items-center gap-3 sm:gap-4 border border-white/20`}>
    <div className="flex-shrink-0">
      <span className={`block text-[10px] font-black uppercase tracking-widest ${textColor} opacity-70 mb-0.5`}>{layer}</span>
      <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/20 flex items-center justify-center ${textColor} [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-5 sm:[&>svg]:h-5`}>
        {icon}
      </div>
    </div>
    <div className="min-w-0">
      <p className={`font-black text-sm sm:text-base ${textColor}`}>{label}</p>
      <p className={`text-xs leading-relaxed mt-0.5 ${textColor} opacity-80`}>{desc}</p>
    </div>
  </div>
);

// ─── OS Type Card ─────────────────────────────────────────────────────────────
const OSTypeCard = ({
  emoji,
  name,
  desc,
  examples,
  color,
}: {
  emoji: string;
  name: string;
  desc: string;
  examples: string[];
  color: string;
}) => (
  <div className={`bg-white border-l-4 ${color} rounded-r-xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-all`}>
    <div className="flex items-center gap-2.5 mb-2">
      <span className="text-xl sm:text-2xl">{emoji}</span>
      <p className="font-black text-slate-800 text-sm">{name}</p>
    </div>
    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2">{desc}</p>
    <div className="flex flex-wrap gap-1.5">
      {examples.map((ex) => (
        <span key={ex} className="text-[10px] sm:text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">{ex}</span>
      ))}
    </div>
  </div>
);

// ─── Process State Badge ──────────────────────────────────────────────────────
const StateBadge = ({ label, color, textColor }: { label: string; color: string; textColor: string }) => (
  <div className={`${color} ${textColor} rounded-xl px-3 py-2 text-center`}>
    <p className="text-xs sm:text-sm font-black">{label}</p>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
const OperatingSystemIntroPage = () => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState("OS Introduction");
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
    "What is an OS?",
    "What Does an OS Do?",
    "OS Architecture",
    "Types of OS",
    "Process Management",
    "Memory Management",
    "File Systems",
    "Real OS Examples",
  ];

  return (
    <div
      className="min-h-screen bg-slate-50"
      style={{ fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" }}
    >
      {/* Reading progress */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-slate-200">
        <div
          className="h-full bg-gradient-to-r from-[#5c6bc0] to-[#7986cb] transition-all duration-150"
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
        title="OS Tutorial"
        icon={<Monitor className="w-5 h-5 text-[#5c6bc0]" />}
        accentBgClass="bg-[#5c6bc0]"
        loading={false}
      />

      {/* Mobile FAB */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 lg:hidden z-50 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#5c6bc0] text-white rounded-2xl shadow-xl hover:bg-[#3f51b5] active:scale-95 transition-all"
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
            <span className="hover:text-[#5c6bc0] cursor-pointer transition-colors">Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#5c6bc0] cursor-pointer transition-colors">Computer Science</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-700 font-semibold">OS Introduction</span>
          </nav>

          {/* Top prev/next */}
          <div className="flex justify-between items-center mb-6 sm:mb-8 gap-3">
            <button
              onClick={() => navigate("/os-home")}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-600 hover:bg-slate-50 hover:shadow-sm font-medium transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">OS HOME</span>
              <span className="xs:hidden">Home</span>
            </button>
            <button
              onClick={() => navigate("/types-of-os")}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-[#5c6bc0] text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-[#3f51b5] shadow-md shadow-indigo-100 transition-all"
            >
              <span className="hidden xs:inline">Next: Types of OS</span>
              <span className="xs:hidden">Next</span>
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* ══════════ HERO BANNER ══════════ */}
          <div className="relative bg-gradient-to-br from-[#0a0a1f] via-[#0f0f2e] to-[#050510] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 mb-8 sm:mb-10 overflow-hidden shadow-2xl">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 rounded-full bg-[#5c6bc0]/10 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-36 sm:w-52 h-36 sm:h-52 rounded-full bg-[#7986cb]/5 translate-y-1/2 pointer-events-none" />
            <div className="absolute top-1/2 right-1/3 w-24 h-24 rounded-full bg-white/3 pointer-events-none" />

            {/* Badge */}
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#5c6bc0] to-[#283593] flex items-center justify-center shadow-lg shadow-indigo-900/50 flex-shrink-0">
                <Monitor className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-[#7986cb]">Beginner Tutorial</span>
                <span className="block text-xs text-slate-400">Computer Science · Systems Programming</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white mb-2 sm:mb-3 leading-tight">
              Operating Systems{" "}
              <span className="text-[#7986cb]">Introduction</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mb-5 sm:mb-7">
              An Operating System is the most important software on any computer. It's the invisible manager that makes everything work — without it, your hardware is just expensive metal and plastic.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-7">
              {[
                { icon: <Cpu className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,       label: "Process Management" },
                { icon: <MemoryStick className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, label: "Memory Management" },
                { icon: <HardDrive className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,  label: "File Systems"       },
                { icon: <Shield className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,     label: "Security"           },
                { icon: <Network className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,    label: "Networking"         },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 sm:gap-2 bg-white/10 border border-white/20 rounded-full px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-xs sm:text-sm text-slate-200 hover:border-[#7986cb] hover:text-white transition-all cursor-default"
                >
                  <span className="text-[#7986cb]">{icon}</span>
                  {label}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
              {[
                { value: "1950s",  label: "OS concept origins",     color: "text-[#7986cb]"  },
                { value: "3",      label: "Major OS families",      color: "text-yellow-400" },
                { value: "5",      label: "Core OS functions",      color: "text-sky-400"    },
                { value: "100%",   label: "Devices need an OS",     color: "text-emerald-400"},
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
              <strong>Starting from scratch?</strong> Perfect! We explain every OS concept using everyday analogies — no prior computer science knowledge needed. By the end, you'll understand exactly what happens when you press the power button. 💻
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
                  className="text-[11px] sm:text-xs text-slate-500 hover:text-[#5c6bc0] hover:bg-indigo-50 border border-slate-200 hover:border-[#5c6bc0] rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 transition-all font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* ══════════ SECTIONS ══════════ */}

          {/* 1. What is an OS */}
          <Section id="what-is-an-os" title="What is an Operating System? 🖥️">
            <p>
              An <strong className="text-slate-800">Operating System (OS)</strong> is software that acts as the <strong className="text-slate-800">middleman between you and your computer's hardware</strong>. It manages all the hardware resources and provides a friendly environment for your apps to run in.
            </p>

            <p className="mt-3">
              Think of a computer like a big office building:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 my-5">
              {[
                { emoji: "🏢", color: "border-slate-400 bg-slate-50",      title: "Hardware",       desc: "The physical building — walls, electricity, elevators, rooms. It's powerful but can't do anything on its own." },
                { emoji: "👔", color: "border-[#5c6bc0] bg-indigo-50",     title: "Operating System", desc: "The building manager who controls access to rooms, assigns offices, handles complaints, and keeps everything running smoothly." },
                { emoji: "👩‍💼", color: "border-emerald-400 bg-emerald-50",  title: "Applications",   desc: "The employees/tenants who use the building. They don't worry about how electricity works — the manager handles that." },
              ].map((c) => (
                <div key={c.title} className={`border-l-4 rounded-r-xl p-3 sm:p-4 ${c.color}`}>
                  <span className="text-xl sm:text-2xl block mb-1.5">{c.emoji}</span>
                  <h3 className="font-black text-slate-800 mb-1 text-sm">{c.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>

            <p>
              Without an OS, every application would have to directly control the hardware itself — impossible! Imagine if Microsoft Word had to write its own code to control your keyboard, display pixels on screen, and read from the hard drive. The OS handles all of that so applications don't have to.
            </p>

            <Callout type="info">
              <strong>Examples of Operating Systems:</strong> Windows 11, macOS Sonoma, Ubuntu Linux, Android, iOS, ChromeOS. Even your smart TV, washing machine, and car likely have an OS running inside them!
            </Callout>
          </Section>

          {/* 2. What Does an OS Do */}
          <Section id="what-does-an-os-do" title="What Does an OS Do? ⚙️">
            <p>
              The OS performs <strong className="text-slate-800">five core jobs</strong> continuously — all happening simultaneously, invisibly, thousands of times per second:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-4 sm:my-5">
              <FeatureCard icon={<Cpu />}         title="Process Management"   desc="Decides which program gets to use the CPU and for how long. When you have 20 browser tabs open, the OS juggles all of them." />
              <FeatureCard icon={<MemoryStick />} title="Memory Management"   desc="Tracks which parts of RAM are in use. Gives each program its own private space so they don't overwrite each other." />
              <FeatureCard icon={<HardDrive />}   title="File Management"      desc="Organizes files into folders, tracks where each file is stored on disk, handles read/write permissions." />
              <FeatureCard icon={<Settings />}    title="Device Management"    desc="Communicates with hardware (keyboard, mouse, printer, GPU) through device drivers — translator programs." />
              <FeatureCard icon={<Shield />}      title="Security & Access"    desc="Ensures processes can't access each other's memory. Manages user accounts, passwords, and permissions." />
              <FeatureCard icon={<Users />}       title="User Interface"       desc="Provides either a graphical interface (icons, windows) or a command-line interface (text commands) to interact with the computer." />
            </div>

            <Callout type="tip">
              You can see all these jobs in action right now! Open <strong>Task Manager</strong> (Windows) or <strong>Activity Monitor</strong> (Mac) — you'll see every process running, how much CPU and memory each uses, and how the OS is balancing everything.
            </Callout>
          </Section>

          {/* 3. OS Architecture */}
          <Section id="os-architecture" title="OS Architecture — Layers of an OS 🧱">
            <p>
              An OS is built in layers, like an onion. Each layer only communicates with the layers directly above and below it. This makes the system organized and secure:
            </p>

            {/* Layer stack — visual */}
            <div className="my-6 sm:my-8 space-y-1.5 sm:space-y-2">
              <LayerCard
                layer="Top Layer"
                label="User Applications"
                desc="Chrome, Word, Games, VS Code — programs you see and interact with"
                color="bg-emerald-500"
                textColor="text-white"
                icon={<Monitor />}
              />
              <div className="flex justify-center">
                <div className="w-0.5 h-4 bg-slate-300" />
              </div>
              <LayerCard
                layer="Layer 4"
                label="System Libraries & APIs"
                desc="Tools apps use to talk to the OS (e.g. POSIX, Win32 API, glibc)"
                color="bg-blue-500"
                textColor="text-white"
                icon={<FileText />}
              />
              <div className="flex justify-center">
                <div className="w-0.5 h-4 bg-slate-300" />
              </div>
              <LayerCard
                layer="Layer 3"
                label="System Call Interface"
                desc="The gate — apps request OS services here (open file, allocate memory)"
                color="bg-[#5c6bc0]"
                textColor="text-white"
                icon={<Terminal />}
              />
              <div className="flex justify-center">
                <div className="w-0.5 h-4 bg-slate-300" />
              </div>
              <LayerCard
                layer="Layer 2"
                label="Kernel (OS Core)"
                desc="The heart of the OS — process scheduler, memory manager, file system, drivers"
                color="bg-violet-700"
                textColor="text-white"
                icon={<Cpu />}
              />
              <div className="flex justify-center">
                <div className="w-0.5 h-4 bg-slate-300" />
              </div>
              <LayerCard
                layer="Bottom Layer"
                label="Hardware"
                desc="CPU, RAM, Hard Disk, GPU, Network Card — the physical components"
                color="bg-slate-700"
                textColor="text-white"
                icon={<HardDrive />}
              />
            </div>

            <p>
              The <strong className="text-slate-800">Kernel</strong> is the most important part — it's the core of the OS. It runs in a privileged mode called <strong className="text-slate-800">Kernel Mode</strong> (where it can do anything) while your apps run in <strong className="text-slate-800">User Mode</strong> (restricted, for safety).
            </p>

            <Callout type="note">
              When an app needs the OS to do something (like save a file), it makes a <strong>System Call</strong>. It's like an employee filling out a request form to the building manager. The OS processes the request, performs the privileged operation, and returns the result.
            </Callout>

            <p className="mt-4">You can see system calls in real time on Linux with the <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs text-[#5c6bc0]">strace</code> command:</p>
            <CodeBlock
              language="bash"
              code={`# Watch all system calls made by the 'ls' command
strace ls

# Output (snippet):
# execve("/usr/bin/ls", ["ls"], ...)   = 0
# openat(AT_FDCWD, ".", O_RDONLY)      = 3
# getdents64(3, ...)                   = 176
# write(1, "file1.txt  file2.txt\n", 21) = 21
# exit_group(0)                        = ?

# Each line is one system call — ls makes dozens just to list files!`}
            />
          </Section>

          {/* 4. Types of OS */}
          <Section id="types-of-os" title="Types of Operating Systems 📱">
            <p>
              Not all operating systems are built the same. Different devices need different types of OS:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-5">
              <OSTypeCard
                emoji="🖥️"
                name="Single-User OS"
                desc="Designed for one person at a time. Simple, personal, and user-friendly. Most home computers run this."
                examples={["Windows 11", "macOS", "ChromeOS"]}
                color="border-blue-500"
              />
              <OSTypeCard
                emoji="🏢"
                name="Multi-User OS"
                desc="Multiple users access the system simultaneously, often over a network. Each user gets their own private space."
                examples={["Linux Server", "Unix", "Windows Server"]}
                color="border-emerald-500"
              />
              <OSTypeCard
                emoji="⚡"
                name="Real-Time OS (RTOS)"
                desc="Responds to inputs within a guaranteed time limit. Used where delays are dangerous or unacceptable."
                examples={["FreeRTOS", "VxWorks", "QNX", "Embedded Linux"]}
                color="border-orange-500"
              />
              <OSTypeCard
                emoji="📱"
                name="Mobile OS"
                desc="Optimized for touchscreens, battery life, and cellular radios. Lightweight and power-efficient."
                examples={["Android", "iOS", "HarmonyOS", "KaiOS"]}
                color="border-purple-500"
              />
              <OSTypeCard
                emoji="🌐"
                name="Network OS"
                desc="Manages network resources, handles routing, authentication, and shared services across machines."
                examples={["Cisco IOS", "Junos", "RouterOS"]}
                color="border-sky-500"
              />
              <OSTypeCard
                emoji="🔗"
                name="Distributed OS"
                desc="Makes multiple computers appear as one system. Handles coordination, fault tolerance, and load balancing."
                examples={["Amoeba", "Plan 9", "Cloud-native Linux"]}
                color="border-pink-500"
              />
            </div>

            <Callout type="info">
              <strong>Real-Time OS example:</strong> The antilock braking system (ABS) in your car uses an RTOS. When you slam the brakes, the system must respond within <strong>milliseconds</strong>. A regular OS with unpredictable delays could be deadly. RTOS guarantees response times.
            </Callout>
          </Section>

          {/* 5. Process Management */}
          <Section id="process-management" title="Process Management 🔄">
            <p>
              A <strong className="text-slate-800">process</strong> is simply a program that is currently running. When you open Chrome, the OS creates a process for it. Open it three times — three processes!
            </p>

            <p className="mt-3">
              Every process goes through a set of <strong className="text-slate-800">states</strong> during its life:
            </p>

            {/* Process states visual */}
            <div className="my-5 sm:my-6">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 mb-4">
                <StateBadge label="🆕 New"       color="bg-slate-100"   textColor="text-slate-700" />
                <StateBadge label="✅ Ready"      color="bg-blue-100"    textColor="text-blue-800"  />
                <StateBadge label="▶️ Running"    color="bg-[#5c6bc0]"   textColor="text-white"     />
                <StateBadge label="⏸️ Waiting"    color="bg-yellow-100"  textColor="text-yellow-800"/>
                <StateBadge label="🏁 Terminated" color="bg-red-100"     textColor="text-red-800"   />
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm space-y-3">
                {[
                  { from: "New → Ready",      desc: "Process is created and loaded into memory, waiting its turn to use the CPU." },
                  { from: "Ready → Running",  desc: "The CPU scheduler picks this process and gives it CPU time to execute." },
                  { from: "Running → Waiting",desc: "Process needs something (like reading a file) and must wait for it to complete." },
                  { from: "Waiting → Ready",  desc: "The file is read! Process goes back to the ready queue to wait for CPU again." },
                  { from: "Running → Terminated", desc: "Process finishes its job and is removed from memory. Resources are freed." },
                ].map(({ from, desc }) => (
                  <div key={from} className="flex flex-col xs:flex-row gap-1 xs:gap-3 items-start">
                    <code className="text-xs font-bold text-[#5c6bc0] font-mono flex-shrink-0 xs:min-w-[180px]">{from}</code>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <p>Here's how to inspect running processes on your own OS right now:</p>
            <CodeBlock
              language="bash"
              code={`# Linux / macOS — list all processes
ps aux

# More useful — interactive process viewer (like Task Manager)
top

# Even better — a modern, colorful version
htop

# Windows (PowerShell)
Get-Process

# Show processes sorted by CPU usage (Linux)
ps aux --sort=-%cpu | head -10

# Kill a process by ID (Linux/Mac)
kill 1234

# Kill a process by name
pkill chrome`}
            />

            <Callout type="tip">
              The OS uses <strong>CPU scheduling algorithms</strong> to decide which process runs next. The most common is <strong>Round Robin</strong> — each process gets a small time slice (e.g. 10ms), then the next process gets a turn. This happens so fast it feels simultaneous!
            </Callout>
          </Section>

          {/* 6. Memory Management */}
          <Section id="memory-management" title="Memory Management 🧠">
            <p>
              RAM (Random Access Memory) is where your running programs live. The OS must carefully manage this limited resource — giving each program enough space without letting them interfere with each other.
            </p>

            <div className="my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-slate-800 px-4 sm:px-5 py-2.5 sm:py-3">
                <p className="text-xs font-bold text-white uppercase tracking-widest">🧠 How RAM is divided (simplified)</p>
              </div>
              <div className="p-4 sm:p-5 space-y-2">
                {[
                  { label: "OS Kernel",                pct: "w-1/6",  color: "bg-[#5c6bc0]",  text: "text-white",      desc: "Reserved — apps cannot touch this" },
                  { label: "Chrome (Process 1)",        pct: "w-2/6",  color: "bg-blue-400",   text: "text-white",      desc: "Process 1's private memory space" },
                  { label: "VS Code (Process 2)",       pct: "w-1/6",  color: "bg-emerald-400",text: "text-white",      desc: "Process 2's private memory space" },
                  { label: "Spotify (Process 3)",       pct: "w-1/12", color: "bg-green-500",  text: "text-white",      desc: "Process 3's private space" },
                  { label: "Free",                      pct: "w-2/12", color: "bg-slate-100",  text: "text-slate-500",  desc: "Available for new processes" },
                ].map(({ label, pct, color, text, desc }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className={`${pct} ${color} ${text} rounded-lg px-2 py-1.5 text-[10px] font-bold truncate flex-shrink-0`}>
                      {label}
                    </div>
                    <p className="text-xs text-slate-400 hidden sm:block">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4">
              When RAM fills up, the OS uses a trick called <strong className="text-slate-800">Virtual Memory</strong> — it temporarily moves unused data from RAM to the hard disk (in a special area called the <strong className="text-slate-800">swap file</strong> or <strong className="text-slate-800">page file</strong>). This makes your computer feel like it has more RAM than it actually does.
            </p>

            <CodeBlock
              language="bash"
              code={`# Check RAM usage on Linux
free -h

# Output:
#               total   used    free   shared  buff/cache  available
# Mem:           16Gi   8.2Gi   2.1Gi  512Mi     5.7Gi     7.1Gi
# Swap:          8.0Gi  256Mi   7.7Gi

# Check virtual memory stats
vmstat -s

# On macOS — memory pressure info
vm_stat

# Show top memory-consuming processes
ps aux --sort=-%mem | head -10`}
            />

            <Callout type="warning">
              When a computer is using a lot of <strong>swap space</strong>, you'll notice it becomes very slow. This is called <strong>thrashing</strong> — the OS spends more time moving data between RAM and disk than actually running your programs. The solution? More RAM!
            </Callout>
          </Section>

          {/* 7. File Systems */}
          <Section id="file-systems" title="File Systems 📁">
            <p>
              A <strong className="text-slate-800">file system</strong> is how the OS organizes and keeps track of all your files on a storage device. It answers questions like: Where is this file? Who can access it? How large is it? Is there space for a new file?
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm my-5">
              <table className="w-full text-xs sm:text-sm min-w-[440px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">File System</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">OS</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">Max File Size</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">Best For</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["NTFS",    "Windows",         "16 EB",  "Windows system drives, large files"],
                    ["FAT32",   "Universal",        "4 GB",   "USB drives, SD cards (compatibility)"],
                    ["exFAT",   "Windows / Mac",   "16 EB",  "Flash drives shared between OS"],
                    ["ext4",    "Linux",            "16 TB",  "Linux system and data drives"],
                    ["APFS",    "macOS / iOS",      "8 EB",   "Apple SSDs — fast, encrypted"],
                    ["ZFS",     "Linux / BSD",      "16 EB",  "Servers — self-healing, checksummed"],
                  ].map(([fs, os, max, best], i) => (
                    <tr key={fs} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 font-mono text-xs font-bold text-[#5c6bc0]">{fs}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-slate-600">{os}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-slate-500 font-mono text-xs">{max}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-slate-500 text-xs">{best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>Explore your file system from the terminal:</p>
            <CodeBlock
              language="bash"
              code={`# Show disk usage — how much space is used/free
df -h

# Output:
# Filesystem      Size  Used Avail Use% Mounted on
# /dev/sda1        50G   23G   25G  48% /
# /dev/sdb1       500G  200G  300G  40% /home

# Show file sizes in a directory
du -sh *

# Show file system type
lsblk -f

# Check file/directory permissions
ls -la /home/user/

# Output:
# drwxr-xr-x  5 user user 4096 Jan 15 10:30 Documents
# -rw-r--r--  1 user user 2048 Jan 15 10:25 notes.txt
# ↑ First char: d=directory, -=file
# ↑ rwxr-xr-x = Owner:rwx, Group:r-x, Others:r-x`}
            />

            <Callout type="tip">
              The <strong>permission string</strong> <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">rwxr-xr-x</code> is split into 3 groups of 3: <strong>Owner</strong>, <strong>Group</strong>, <strong>Others</strong>. Each group has read (r), write (w), execute (x) permissions. This is how the OS controls who can do what with every file!
            </Callout>
          </Section>

          {/* 8. Real OS Examples */}
          <Section id="real-os-examples" title="Real OS Examples — Under the Hood 🔬">
            <p>
              Let's peek inside the three major desktop OS families:
            </p>

            <div className="my-5 space-y-4">
              {/* Linux */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-orange-500/10 to-transparent px-4 sm:px-5 py-3 border-b border-slate-100 flex items-center gap-3">
                  <span className="text-2xl sm:text-3xl">🐧</span>
                  <div>
                    <p className="font-black text-slate-800 text-sm sm:text-base">Linux</p>
                    <p className="text-xs text-slate-400">Powers 96.3% of the world's top 1 million web servers</p>
                  </div>
                </div>
                <div className="p-3 sm:p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                    {[
                      { label: "Kernel",     value: "Linux (Linus Torvalds, 1991)" },
                      { label: "Shell",      value: "bash, zsh, fish"              },
                      { label: "Package Mgr",value: "apt, yum, pacman, dnf"        },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-slate-50 rounded-lg p-2.5">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
                        <p className="text-xs sm:text-sm font-bold text-slate-700 mt-0.5">{value}</p>
                      </div>
                    ))}
                  </div>
                  <CodeBlock language="bash" code={`# Check Linux kernel version
uname -r
# => 6.5.0-41-generic

# Distribution info
cat /etc/os-release

# Running processes tree
pstree

# System logs
journalctl -n 50`} />
                </div>
              </div>

              {/* Windows */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-blue-500/10 to-transparent px-4 sm:px-5 py-3 border-b border-slate-100 flex items-center gap-3">
                  <span className="text-2xl sm:text-3xl">🪟</span>
                  <div>
                    <p className="font-black text-slate-800 text-sm sm:text-base">Windows</p>
                    <p className="text-xs text-slate-400">72% of all desktop computers worldwide run Windows</p>
                  </div>
                </div>
                <div className="p-3 sm:p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                    {[
                      { label: "Kernel",     value: "Windows NT Kernel"    },
                      { label: "Shell",      value: "PowerShell, cmd.exe"  },
                      { label: "File System",value: "NTFS, ReFS"           },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-slate-50 rounded-lg p-2.5">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
                        <p className="text-xs sm:text-sm font-bold text-slate-700 mt-0.5">{value}</p>
                      </div>
                    ))}
                  </div>
                  <CodeBlock language="bash" code={`# PowerShell — check OS version
Get-ComputerInfo | Select WindowsVersion

# List all running services
Get-Service | Where-Object {$_.Status -eq 'Running'}

# Check memory usage
Get-Process | Sort-Object WorkingSet -Descending | Select -First 10

# System information
systeminfo`} />
                </div>
              </div>

              {/* macOS */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-slate-500/10 to-transparent px-4 sm:px-5 py-3 border-b border-slate-100 flex items-center gap-3">
                  <span className="text-2xl sm:text-3xl">🍎</span>
                  <div>
                    <p className="font-black text-slate-800 text-sm sm:text-base">macOS</p>
                    <p className="text-xs text-slate-400">Unix-based OS — shares roots with Linux and BSD</p>
                  </div>
                </div>
                <div className="p-3 sm:p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                    {[
                      { label: "Kernel",     value: "XNU (Darwin)"         },
                      { label: "Shell",      value: "zsh (default), bash"  },
                      { label: "File System",value: "APFS"                  },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-slate-50 rounded-lg p-2.5">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
                        <p className="text-xs sm:text-sm font-bold text-slate-700 mt-0.5">{value}</p>
                      </div>
                    ))}
                  </div>
                  <CodeBlock language="bash" code={`# macOS version
sw_vers

# Hardware info
system_profiler SPHardwareDataType

# Open Activity Monitor from terminal
open -a "Activity Monitor"

# Network connections
netstat -an | grep ESTABLISHED`} />
                </div>
              </div>
            </div>
          </Section>

          {/* Did You Know */}
          <div className="bg-indigo-50 border border-[#5c6bc0] rounded-2xl p-4 sm:p-6 mb-10 sm:mb-12">
            <h3 className="text-sm sm:text-base font-bold text-indigo-900 mb-3 sm:mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#5c6bc0]" />
              Fun OS Facts 💻
            </h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {[
                "The first operating system was GM-NAA I/O, written in 1956 for the IBM 704 mainframe. It had no graphical interface — just punch cards.",
                "Linux powers not just servers — it runs the International Space Station, most of the world's stock exchanges, and the Android phones in billions of pockets.",
                "The Windows NT kernel, which powers all modern Windows versions (XP, 7, 10, 11), was built by a team led by Dave Cutler — who previously designed the VMS OS for Digital Equipment Corporation.",
                "macOS and iOS share the same XNU kernel. The kernel Apple uses in your MacBook is essentially the same one running in your iPhone.",
                "A modern OS kernel has millions of lines of code. The Linux kernel alone has over 30 million lines written by thousands of contributors worldwide.",
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-sm text-indigo-800">
                  <span className="text-[#5c6bc0] mt-0.5 flex-shrink-0">💡</span>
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
                "✅ What an Operating System is and why it exists",
                "✅ The 5 core jobs every OS performs constantly",
                "✅ How OS architecture is layered (Hardware → Kernel → Apps)",
                "✅ The difference between Kernel Mode and User Mode",
                "✅ 6 types of OS and what each is used for",
                "✅ Process states and how the CPU scheduler works",
                "✅ How RAM is managed and what virtual memory / swap is",
                "✅ File systems — NTFS, ext4, APFS and how permissions work",
                "✅ Real terminal commands to explore your own OS internals",
                "✅ What makes Linux, Windows, and macOS different inside",
              ].map((item) => (
                <p key={item} className="text-xs sm:text-sm text-slate-600">{item}</p>
              ))}
            </div>
          </div>

          {/* Bottom nav */}
          <div className="flex justify-between items-center pt-5 sm:pt-6 border-t border-slate-200 mb-10 sm:mb-12">
            <button
              onClick={() => navigate("/os-home")}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-600 font-medium hover:bg-slate-50 hover:shadow-sm transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              OS HOME
            </button>
            <span className="text-xs text-slate-400 font-medium">1 / 7</span>
            <button
              onClick={() => navigate("/types-of-os")}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#5c6bc0] text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-[#3f51b5] shadow-md shadow-indigo-100 transition-all"
            >
              Types of OS
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* CTA Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-[#5c6bc0]" />
                </div>
                <h3 className="font-black text-slate-800 text-sm sm:text-base">OS Simulator</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5 leading-relaxed">
                Visualize process scheduling, memory allocation, and page replacement algorithms interactively in your browser.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#5c6bc0] hover:bg-[#3f51b5] text-white rounded-xl text-xs sm:text-sm font-bold transition-all">
                Open OS Simulator
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Book className="w-4 h-4 sm:w-5 sm:h-5 text-[#5c6bc0]" />
                </div>
                <h3 className="font-black text-slate-800 text-sm sm:text-base">Interview Prep</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5 leading-relaxed">
                100+ OS interview questions covering processes, memory, deadlocks, scheduling, and synchronization — asked at top tech companies.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#5c6bc0] hover:bg-[#3f51b5] text-white rounded-xl text-xs sm:text-sm font-bold transition-all">
                Start Interview Prep
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-8 sm:mt-10">
            W3Dev Tutorials · Learn to Code, Better. 💻
          </p>
        </div>
      </main>

      <style>{`
        @media (min-width: 480px) {
          .xs\\:inline       { display: inline;      }
          .xs\\:hidden       { display: none;         }
          .xs\\:flex-row     { flex-direction: row;   }
          .xs\\:min-w-\\[180px\\] { min-width: 180px; }
        }
        code, pre { font-family: 'JetBrains Mono','Fira Code','Consolas',monospace; }
        pre  { margin: 0; }
        html { scroll-behavior: smooth; }
        aside::-webkit-scrollbar       { width: 4px; }
        aside::-webkit-scrollbar-thumb { background: #5c6bc0; border-radius: 99px; }
      `}</style>
    </div>
  );
};

export default OperatingSystemIntroPage;