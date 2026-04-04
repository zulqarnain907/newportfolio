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
  Gem,
  Terminal,
  Code2,
  Smile,
  Star,
  Zap,
  Layers,
  Globe,
  Heart,
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";

// ─── Sidebar sections ──────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Ruby Tutorial",
    items: [
      "Ruby HOME",
      "Ruby Introduction",
      "Ruby Install",
      "Ruby Syntax",
      "Ruby Comments",
      "Ruby Variables",
      "Ruby Data Types",
      "Ruby Strings",
      "Ruby Numbers",
      "Ruby Operators",
      "Ruby If Else",
      "Ruby Unless",
      "Ruby Case / When",
      "Ruby Loops",
      "Ruby Each",
      "Ruby Methods",
      "Ruby Blocks",
      "Ruby Procs & Lambdas",
      "Ruby Arrays",
      "Ruby Hashes",
      "Ruby Symbols",
      "Ruby Ranges",
    ],
  },
  {
    title: "Ruby OOP",
    items: [
      "Classes & Objects",
      "Instance Variables",
      "Accessors",
      "Inheritance",
      "Mixins & Modules",
      "Method Visibility",
      "Comparable & Enumerable",
    ],
  },
  {
    title: "Ruby Advanced",
    items: [
      "Exceptions",
      "File Handling",
      "Regular Expressions",
      "Iterators",
      "Closures",
      "Metaprogramming",
      "Gems & Bundler",
    ],
  },
  {
    title: "Ruby on Rails",
    items: [
      "Rails Introduction",
      "Rails MVC",
      "Rails Routes",
      "Rails Controllers",
      "Rails Views & ERB",
      "Rails Models",
      "Rails Migrations",
      "Rails Active Record",
      "Rails Forms",
      "Rails Authentication",
    ],
  },
  {
    title: "Testing",
    items: [
      "RSpec Intro",
      "Unit Tests",
      "Integration Tests",
      "Test-Driven Dev (TDD)",
    ],
  },
];

// ─── CodeBlock ─────────────────────────────────────────────────────────────────
const CodeBlock = ({
  code,
  language = "ruby",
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
    ruby:       "text-[#cc342d]",
    bash:       "text-sky-400",
    html:       "text-orange-400",
    javascript: "text-yellow-400",
  };

  return (
    <div className="my-6 rounded-2xl overflow-hidden shadow-lg border border-slate-700 w-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 bg-[#1c0a0a] border-b border-slate-700">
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
          className="flex items-center gap-1 sm:gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg hover:bg-slate-700 flex-shrink-0"
        >
          {copied ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" /> : <Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
          <span className="hidden xs:inline">{copied ? "Copied!" : "Copy"}</span>
        </button>
      </div>

      {/* Code body */}
      <div className="bg-[#120505] px-3 sm:px-6 py-4 sm:py-5 overflow-x-auto">
        <pre className="text-xs sm:text-sm font-mono leading-6 sm:leading-7">
          <code className="text-slate-200 whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Try it button */}
      <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 bg-[#1c0a0a] border-t border-slate-700 px-3 sm:px-4 py-2.5">
        <span className="text-xs text-slate-500 italic hidden sm:block">Click "Try it" to run this code live</span>
        <button className="w-full xs:w-auto flex items-center justify-center gap-2 text-xs font-semibold bg-[#cc342d] hover:bg-[#a8271f] text-white px-4 py-2 sm:py-1.5 rounded-lg transition-all active:scale-95">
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
      <span className="w-1.5 h-7 sm:h-8 rounded-full bg-[#cc342d] flex-shrink-0" />
      {title}
    </h2>
    <div className="text-slate-600 leading-7 sm:leading-8 text-sm sm:text-[0.96rem]">{children}</div>
  </section>
);

// ─── Feature Card ──────────────────────────────────────────────────────────────
const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="flex gap-3 bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-red-50 text-[#cc342d] flex items-center justify-center flex-shrink-0 [&>svg]:w-3.5 [&>svg]:h-3.5 sm:[&>svg]:w-4 sm:[&>svg]:h-4">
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
  <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#cc342d] text-white text-xs font-black flex-shrink-0">
    {number}
  </span>
);

// ─── Output Box ───────────────────────────────────────────────────────────────
const OutputBox = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-3 sm:p-5 my-5 shadow-sm">
    <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-400 mb-2 sm:mb-3">🖥️ Output in terminal / browser:</p>
    <div className="bg-[#1c0a0a] rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 border border-slate-700 space-y-0.5 font-mono text-xs sm:text-sm text-emerald-400 overflow-x-auto">
      {children}
    </div>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
const RubyIntroPage = () => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState("Ruby Introduction");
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
    "What is Ruby?",
    "Why Learn Ruby?",
    "How Ruby Works",
    "Installation",
    "Your First Program",
    "Variables & Types",
    "Strings in Ruby",
    "Methods",
    "Ruby vs Others",
  ];

  return (
    <div
      className="min-h-screen bg-slate-50"
      style={{ fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" }}
    >
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-slate-200">
        <div
          className="h-full bg-gradient-to-r from-[#cc342d] to-[#ff6b6b] transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* ── Sidebar (reusable component) ── */}
      <Sidebar
        sections={sidebarSections}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={(item) => setActiveItem(item)}
        title="Ruby Tutorial"
        icon={<Gem className="w-5 h-5 text-[#cc342d]" />}
        accentBgClass="bg-[#cc342d]"
        loading={false}
      />

      {/* Mobile FAB */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 lg:hidden z-50 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#cc342d] text-white rounded-2xl shadow-xl hover:bg-[#a8271f] active:scale-95 transition-all"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        <span className="text-xs font-bold">Menu</span>
      </button>

      {/* ── Main content ── */}
      <main className="lg:ml-72 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-12">

          {/* Breadcrumb */}
          <nav className="flex items-center flex-wrap gap-1 sm:gap-1.5 text-xs text-slate-400 mb-4 sm:mb-6" aria-label="Breadcrumb">
            <Home className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#cc342d] cursor-pointer transition-colors">Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#cc342d] cursor-pointer transition-colors">Ruby</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-700 font-semibold">Introduction</span>
          </nav>

          {/* Top prev/next */}
          <div className="flex justify-between items-center mb-6 sm:mb-8 gap-3">
            <button
              onClick={() => navigate("/ruby-home")}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-600 hover:bg-slate-50 hover:shadow-sm font-medium transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">Ruby HOME</span>
              <span className="xs:hidden">Home</span>
            </button>
            <button
              onClick={() => navigate("/ruby-install")}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-[#cc342d] text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-[#a8271f] shadow-md shadow-red-100 transition-all"
            >
              <span className="hidden xs:inline">Next: Ruby Install</span>
              <span className="xs:hidden">Next</span>
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* ══════════ HERO BANNER ══════════ */}
          <div className="relative bg-gradient-to-br from-[#1a0505] via-[#2a0808] to-[#0d0505] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 mb-8 sm:mb-10 overflow-hidden shadow-2xl">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-48 sm:w-64 lg:w-80 h-48 sm:h-64 lg:h-80 rounded-full bg-[#cc342d]/10 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-36 sm:w-48 h-36 sm:h-48 rounded-full bg-[#cc342d]/5 translate-y-1/2 pointer-events-none" />
            <div className="absolute top-1/2 right-1/4 w-20 h-20 rounded-full bg-white/3 pointer-events-none" />

            {/* Ruby badge */}
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#cc342d] to-[#8a1f1a] flex items-center justify-center shadow-lg shadow-red-900/50 flex-shrink-0">
                <Gem className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-[#cc342d]">Beginner Tutorial</span>
                <span className="block text-xs text-slate-400">A Programmer's Best Friend</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white mb-2 sm:mb-3 leading-tight">
              Ruby{" "}
              <span className="text-[#cc342d]">Introduction</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mb-5 sm:mb-7">
              Ruby is a beautiful, beginner-friendly programming language designed to make programmers happy. It reads almost like plain English — you'll be writing real programs faster than you think!
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-7">
              {[
                { icon: <Smile className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,   label: "Fun to Write"        },
                { icon: <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,   label: "Developer Happiness" },
                { icon: <Gem className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,     label: "Elegant Syntax"      },
                { icon: <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,   label: "Powers Rails"        },
                { icon: <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,    label: "Open Source"         },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 sm:gap-2 bg-white/10 border border-white/20 rounded-full px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-xs sm:text-sm text-slate-200 hover:border-[#cc342d] hover:text-white transition-all cursor-default"
                >
                  <span className="text-[#cc342d]">{icon}</span>
                  {label}
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
              {[
                { value: "1995",  label: "Created by Matz",      color: "text-[#cc342d]"  },
                { value: "3.3+",  label: "Latest Ruby version",  color: "text-yellow-400" },
                { value: "Rails", label: "Powers Ruby on Rails", color: "text-sky-400"    },
                { value: "Free",  label: "Always open source",   color: "text-emerald-400"},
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
              <strong>Zero experience? Perfect!</strong> Ruby is famous for being one of the easiest languages to learn. Its code looks almost like reading a sentence in English. Follow along and you'll be writing your first Ruby program in minutes! 💎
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
                  className="text-[11px] sm:text-xs text-slate-500 hover:text-[#cc342d] hover:bg-red-50 border border-slate-200 hover:border-[#cc342d] rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 transition-all font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* ══════════ SECTIONS ══════════ */}

          {/* 1. What is Ruby */}
          <Section id="what-is-ruby" title="What is Ruby? 💎">
            <p>
              Ruby is a <strong className="text-slate-800">general-purpose programming language</strong> created by <strong className="text-slate-800">Yukihiro "Matz" Matsumoto</strong> in Japan in 1995. Matz designed Ruby with one main goal: to make programming <strong className="text-slate-800">fun and enjoyable</strong>.
            </p>
            <p className="mt-3">
              He once said: <em className="text-slate-700">"I want to see Ruby help every programmer in the world to be productive, and to enjoy programming, and to be happy."</em> That philosophy is baked into every corner of the language.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 my-5 sm:my-6">
              {[
                { emoji: "📖", color: "border-blue-400 bg-blue-50",     title: "Reads like English", desc: "Ruby code is so clean it almost feels like reading a story, not code." },
                { emoji: "⚡", color: "border-[#cc342d] bg-red-50",      title: "Very Productive",    desc: "Write less code to do the same things. Ruby removes all the boring boilerplate." },
                { emoji: "🌍", color: "border-emerald-400 bg-emerald-50",title: "Web Ready",          desc: "Ruby on Rails makes building websites incredibly fast and enjoyable." },
              ].map((c) => (
                <div key={c.title} className={`border-l-4 rounded-r-xl p-3 sm:p-4 ${c.color}`}>
                  <span className="text-xl sm:text-2xl mb-1.5 sm:mb-2 block">{c.emoji}</span>
                  <h3 className="font-black text-slate-800 mb-1 text-sm sm:text-base">{c.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>

            <Callout type="tip">
              Ruby is a <strong>pure object-oriented language</strong> — in Ruby, <em>everything</em> is an object. Even a simple number like <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">5</code> is an object with its own methods!
            </Callout>
          </Section>

          {/* 2. Why Learn Ruby */}
          <Section id="why-learn-ruby" title="Why Learn Ruby? 🚀">
            <p>
              Great question! Here are real reasons developers love Ruby and why it's a fantastic first language:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-4 sm:my-5">
              <FeatureCard icon={<Smile />}    title="Beginner Friendly"       desc="Ruby's syntax is clean and close to English. There's less to memorize than most languages." />
              <FeatureCard icon={<Zap />}      title="Fast to Build Things"    desc="Ruby on Rails lets you build a full website in hours, not weeks." />
              <FeatureCard icon={<Layers />}   title="Great Job Market"        desc="Ruby on Rails powers Shopify, GitHub, Airbnb, and thousands of startups." />
              <FeatureCard icon={<Heart />}    title="Wonderful Community"     desc="Rubyists are known for being friendly, welcoming, and helpful to beginners." />
              <FeatureCard icon={<Code2 />}    title="Teaches Good Habits"     desc="Ruby encourages clean, readable code — skills that transfer to any language." />
              <FeatureCard icon={<Terminal />} title="Scripting & Automation"  desc="Write scripts to automate boring tasks — rename files, scrape websites, send emails." />
            </div>

            <Callout type="info">
              <strong>Real companies using Ruby:</strong> GitHub (version control), Shopify (e-commerce), Airbnb (travel), Twitch (streaming), Basecamp (project management), and Hulu (video). Ruby on Rails is their secret weapon for fast development.
            </Callout>
          </Section>

          {/* 3. How Ruby Works */}
          <Section id="how-ruby-works" title="How Ruby Works 🔄">
            <p>
              Unlike PHP which runs on a web server, Ruby is more flexible. Here's a super simple explanation of how Ruby runs your code:
            </p>

            <div className="my-5 sm:my-6 space-y-3 sm:space-y-4">
              {[
                { step: 1, title: "You write a Ruby file",        desc: 'Create a file ending in .rb — for example hello.rb. Inside you write your Ruby code.' },
                { step: 2, title: "Ruby reads your code",         desc: 'The Ruby interpreter (program that understands Ruby) reads your file from top to bottom.' },
                { step: 3, title: "Ruby translates & runs it",    desc: 'Ruby converts your code into instructions the computer understands, then runs them instantly.' },
                { step: 4, title: "You see the output",           desc: 'The result appears in your terminal (command line) or — if using Rails — in a web browser.' },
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
              Ruby is an <strong>interpreted language</strong> — unlike Java or C++, you don't need to compile (convert) your code before running it. Just write and run directly. Way faster for learning and building!
            </Callout>
          </Section>

          {/* 4. Installation */}
          <Section id="installation" title="Installation 🛠️">
            <p>
              Let's get Ruby on your computer. Pick the option that matches your system:
            </p>

            {/* Windows */}
            <div className="my-4 sm:my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-slate-800 px-4 sm:px-5 py-2.5 sm:py-3">
                <p className="text-xs font-bold text-white uppercase tracking-widest">🪟 Windows — Use RubyInstaller</p>
              </div>
              <div className="p-4 sm:p-5 space-y-3">
                {[
                  { n: 1, text: "Go to rubyinstaller.org and download the latest Ruby+Devkit version." },
                  { n: 2, text: "Run the installer — keep clicking Next with default options." },
                  { n: 3, text: "At the end, keep the checkbox ticked and press Enter when a window opens." },
                  { n: 4, text: 'Open Command Prompt and type ruby -v — you should see the Ruby version! 🎉' },
                ].map(({ n, text }) => (
                  <div key={n} className="flex gap-3 items-start">
                    <StepBadge number={n} />
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mac */}
            <div className="my-4 sm:my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-slate-800 px-4 sm:px-5 py-2.5 sm:py-3">
                <p className="text-xs font-bold text-white uppercase tracking-widest">🍎 Mac — Use Homebrew</p>
              </div>
              <div className="p-3 sm:p-4">
                <CodeBlock
                  language="bash"
                  code={`# Install Homebrew first (if you don't have it)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Then install Ruby
brew install ruby

# Check it worked
ruby -v
# => ruby 3.3.x (2024-...) ...`}
                />
              </div>
            </div>

            {/* Linux */}
            <div className="my-4 sm:my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-slate-800 px-4 sm:px-5 py-2.5 sm:py-3">
                <p className="text-xs font-bold text-white uppercase tracking-widest">🐧 Linux — Use apt or rbenv</p>
              </div>
              <div className="p-3 sm:p-4">
                <CodeBlock
                  language="bash"
                  code={`sudo apt update
sudo apt install ruby-full

# Verify installation
ruby -v`}
                />
              </div>
            </div>

            <Callout type="tip">
              Don't want to install anything right now? Try <strong>replit.com</strong> — a free online editor where you can write and run Ruby code straight in your browser. Just create a free account and pick Ruby as the language!
            </Callout>
          </Section>

          {/* 5. First Program */}
          <Section id="your-first-program" title="Your First Ruby Program 🎉">
            <p>
              Let's write the most famous first program in all of programming — "Hello, World!" Create a new file called <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs text-[#cc342d]">hello.rb</code> and type:
            </p>

            <CodeBlock
              language="ruby"
              filename="hello.rb"
              code={`# My very first Ruby program!
puts "Hello, World! 💎"

# puts means "put string" — it prints text and moves to the next line
# The text must be inside quotes (single or double both work)`}
            />

            <p>Now run it in your terminal:</p>
            <CodeBlock language="bash" code={`ruby hello.rb`} />

            <OutputBox>
              <p>Hello, World! 💎</p>
            </OutputBox>

            <p className="mt-4">Let's break down what just happened:</p>

            <div className="my-4 sm:my-5 space-y-2.5 sm:space-y-3">
              {[
                { code: "#",                color: "text-slate-400",   desc: "The hash symbol starts a comment. Ruby ignores everything after # on that line." },
                { code: "puts",             color: "text-[#cc342d]",   desc: 'Short for "put string". It prints whatever comes after it, then adds a new line automatically.' },
                { code: '"Hello, World!"',  color: "text-emerald-600", desc: "The text you want to display. Text (called a String) must always be inside quotes." },
              ].map(({ code, color, desc }) => (
                <div key={code} className="flex flex-col xs:flex-row gap-2 xs:gap-4 bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-sm">
                  <code className={`font-mono text-xs sm:text-sm font-bold flex-shrink-0 xs:min-w-[130px] ${color}`}>{code}</code>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <Callout type="tip">
              Ruby has <strong>three ways to print</strong>:
              <br />• <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">puts</code> — prints text + moves to next line ✅ (most common)
              <br />• <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">print</code> — prints text but stays on the same line
              <br />• <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">p</code> — prints the raw value (great for debugging)
            </Callout>

            <p className="mt-4">See the difference yourself:</p>
            <CodeBlock
              language="ruby"
              filename="printing.rb"
              code={`puts  "I add a new line after me!"
print "I stay on the "
print "same line."
puts ""                    # empty puts just adds a blank line
p     "I show raw format"  # output: "I show raw format" (with quotes)`}
            />
            <OutputBox>
              <p>I add a new line after me!</p>
              <p>I stay on the same line.</p>
              <p className="mt-1">"I show raw format"</p>
            </OutputBox>
          </Section>

          {/* 6. Variables & Types */}
          <Section id="variables-types" title="Variables & Data Types 📦">
            <p>
              A <strong className="text-slate-800">variable</strong> is a named box that stores a value. In Ruby, you <strong className="text-slate-800">don't declare the type</strong> — Ruby figures it out automatically! Just write the name and assign a value.
            </p>

            <CodeBlock
              language="ruby"
              filename="variables.rb"
              code={`# Ruby figures out the type automatically — no need to declare it!
name    = "Alice"     # String  — text in quotes
age     = 28          # Integer — whole number
price   = 9.99        # Float   — decimal number
is_cool = true        # Boolean — true or false
nothing = nil         # nil     — Ruby's way of saying "nothing" / "empty"

# Print them all
puts name       # => Alice
puts age        # => 28
puts price      # => 9.99
puts is_cool    # => true
puts nothing.inspect  # => nil

# Check the type of any variable
puts name.class     # => String
puts age.class      # => Integer
puts is_cool.class  # => TrueClass`}
            />

            <OutputBox>
              <p>Alice</p>
              <p>28</p>
              <p>9.99</p>
              <p>true</p>
              <p>nil</p>
              <p className="mt-1 text-slate-400">---</p>
              <p>String</p>
              <p>Integer</p>
              <p>TrueClass</p>
            </OutputBox>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mt-5">
              <table className="w-full text-xs sm:text-sm min-w-[400px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">Type</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">Example</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">What it stores</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["String",  '"Hello"  or  \'Hi\'', "Text — words, sentences, names"],
                    ["Integer", "42",                  "Whole numbers — no decimal point"],
                    ["Float",   "3.14",                "Decimal numbers"],
                    ["Boolean", "true / false",         "Only two values: true or false"],
                    ["Nil",     "nil",                  "Nothing / empty / no value"],
                    ["Symbol",  ":status",              "Lightweight labels (like tiny constant strings)"],
                    ["Array",   "[1, 2, 3]",            "A list of values in order"],
                    ["Hash",    "{ name: 'Bob' }",      "Key-value pairs (like a dictionary)"],
                  ].map(([type, example, desc], i) => (
                    <tr key={type} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 font-mono text-xs text-[#cc342d] font-bold">{type}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 font-mono text-xs text-slate-500">{example}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-slate-600 text-xs sm:text-sm">{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Callout type="note">
              Ruby variable names use <strong>snake_case</strong> — words separated by underscores, all lowercase. Example: <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">first_name</code>, <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">total_price</code>, <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">is_logged_in</code>. This is the Ruby convention everyone follows.
            </Callout>
          </Section>

          {/* 7. Strings in Ruby */}
          <Section id="strings-in-ruby" title="Strings in Ruby 📝">
            <p>
              Strings are just text. Ruby has <strong className="text-slate-800">tons of built-in tools</strong> for working with strings — and they're all fun to use:
            </p>

            <CodeBlock
              language="ruby"
              filename="strings.rb"
              code={`name = "alice"
greeting = "Hello"

# String Interpolation — embed variables directly inside a string
# Use double quotes + #{ } 
puts "#{greeting}, #{name}!"      # => Hello, alice!
puts "2 + 2 = #{2 + 2}"          # => 2 + 2 = 4  (Ruby evaluates it!)

# Useful string methods
puts name.upcase        # => ALICE
puts name.capitalize    # => Alice
puts name.length        # => 5
puts name.reverse       # => ecila
puts name.include?("li") # => true

# Joining strings (concatenation)
first = "Ruby"
last  = "Rocks"
puts first + " " + last    # => Ruby Rocks

# Repeat a string
puts "Ha" * 3              # => HaHaHa  (Ruby is playful!)

# Check if string is empty
puts "".empty?             # => true
puts "hi".empty?           # => false`}
            />

            <OutputBox>
              <p>Hello, alice!</p>
              <p>2 + 2 = 4</p>
              <p className="mt-1 text-slate-400">---</p>
              <p>ALICE</p>
              <p>Alice</p>
              <p>5</p>
              <p>ecila</p>
              <p>true</p>
              <p className="mt-1 text-slate-400">---</p>
              <p>Ruby Rocks</p>
              <p>HaHaHa</p>
            </OutputBox>

            <Callout type="tip">
              Use <strong>double quotes</strong> <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">"text"</code> when you need string interpolation (<code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">#{"{ }"}</code>). Use <strong>single quotes</strong> <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">'text'</code> for simple text where you don't need to embed variables.
            </Callout>
          </Section>

          {/* 8. Methods */}
          <Section id="methods" title="Methods (Functions) 🔧">
            <p>
              A <strong className="text-slate-800">method</strong> is a reusable block of code that does a specific job. Instead of writing the same code over and over, you define it once and call it whenever you need it.
            </p>

            <CodeBlock
              language="ruby"
              filename="methods.rb"
              code={`# Define a method using 'def' and close it with 'end'
def greet(name)
  puts "Hello, #{name}! Welcome to Ruby. 💎"
end

# Call the method
greet("Alice")     # => Hello, Alice! Welcome to Ruby. 💎
greet("Bob")       # => Hello, Bob! Welcome to Ruby. 💎


# A method that returns a value
def add(a, b)
  a + b              # Ruby automatically returns the last expression!
end

result = add(10, 5)
puts result          # => 15


# Default parameter values
def welcome(name, language = "Ruby")
  puts "#{name} is learning #{language}!"
end

welcome("Sara")           # => Sara is learning Ruby!
welcome("Ali", "Python")  # => Ali is learning Python!`}
            />

            <OutputBox>
              <p>Hello, Alice! Welcome to Ruby. 💎</p>
              <p>Hello, Bob! Welcome to Ruby. 💎</p>
              <p className="mt-1">15</p>
              <p className="mt-1">Sara is learning Ruby!</p>
              <p>Ali is learning Python!</p>
            </OutputBox>

            <Callout type="tip">
              In Ruby, the <strong>last line of a method is automatically returned</strong> — you don't need to write <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">return</code> (though you can if you want to be explicit). This is called an <em>implicit return</em> and it keeps code clean.
            </Callout>
          </Section>

          {/* 9. Ruby vs Others */}
          <Section id="ruby-vs-others" title="Ruby vs Other Languages 🥊">
            <p>
              Let's see how the same simple task looks in different languages. Ruby wins on readability every time:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-5">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">🐍 Python</p>
                <div className="bg-[#0d0d1a] rounded-xl p-3 sm:p-4 font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto">
                  <pre className="whitespace-pre">{`for i in range(1, 6):
    print(i)`}</pre>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-[#cc342d] uppercase tracking-widest mb-2">💎 Ruby</p>
                <div className="bg-[#120505] rounded-xl p-3 sm:p-4 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto border border-[#cc342d]/30">
                  <pre className="whitespace-pre">{`1.upto(5) do |i|
  puts i
end

# Or even simpler:
(1..5).each { |i| puts i }`}</pre>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">☕ Java</p>
                <div className="bg-[#0d0d1a] rounded-xl p-3 sm:p-4 font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto">
                  <pre className="whitespace-pre">{`for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}`}</pre>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">🌐 JavaScript</p>
                <div className="bg-[#0d0d1a] rounded-xl p-3 sm:p-4 font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto">
                  <pre className="whitespace-pre">{`for (let i = 1; i <= 5; i++) {
  console.log(i);
}`}</pre>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mt-5">
              <table className="w-full text-xs sm:text-sm min-w-[420px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">Feature</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-center font-semibold text-[#cc342d]">Ruby</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-center font-semibold text-yellow-300">JavaScript</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-center font-semibold text-blue-300">Python</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Learning Curve",   "Low ⭐",       "Medium",     "Low ⭐"],
                    ["Readability",       "Excellent",    "Good",       "Excellent"],
                    ["Web Framework",     "Rails",        "Express/Next","Django/Flask"],
                    ["Type System",       "Dynamic",      "Dynamic",    "Dynamic"],
                    ["Everything Object?","✅ Yes!",      "Mostly",     "Yes"],
                    ["Best For",          "Web & Scripting","Web & Apps","Data & AI"],
                  ].map(([feat, ruby, js, py], i) => (
                    <tr key={feat} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 font-medium text-slate-700">{feat}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-center text-[#cc342d] font-semibold">{ruby}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-center text-slate-500">{js}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-center text-slate-500">{py}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Did You Know */}
          <div className="bg-red-50 border border-[#cc342d] rounded-2xl p-4 sm:p-6 mb-10 sm:mb-12">
            <h3 className="text-sm sm:text-base font-bold text-red-900 mb-3 sm:mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#cc342d]" />
              Fun Ruby Facts 💎
            </h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {[
                "Matz named it 'Ruby' as a gemstone name to follow after 'Perl' (also a gemstone). Ruby is one step above Pearl!",
                "GitHub — the platform where millions of developers store their code — was originally built entirely in Ruby on Rails.",
                "Shopify, which powers over 4 million online stores worldwide, runs on Ruby on Rails.",
                "In Ruby, you can write 3.times { puts 'Hip hip hooray!' } and it prints the text 3 times. It reads like English!",
                "Ruby has a gem called 'Shoes' that lets you build desktop GUI apps — yes, Ruby can do desktop apps too!",
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-sm text-red-800">
                  <span className="text-[#cc342d] mt-0.5 flex-shrink-0">💎</span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          {/* What You Learned */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 mb-10 sm:mb-12 shadow-sm">
            <h3 className="font-black text-slate-800 text-base sm:text-lg mb-3 sm:mb-4">🎓 What You Learned Today</h3>
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3">
              {[
                "✅ What Ruby is and who created it",
                "✅ Why Ruby is loved by developers",
                "✅ How the Ruby interpreter runs code",
                "✅ How to install Ruby on any OS",
                "✅ How to write your first Ruby program",
                "✅ puts, print, and p — three ways to output",
                "✅ Variables and all 8 Ruby data types",
                "✅ How to work with strings and methods",
                "✅ How to define and call methods",
                "✅ How Ruby compares to other languages",
              ].map((item) => (
                <p key={item} className="text-xs sm:text-sm text-slate-600">{item}</p>
              ))}
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="flex justify-between items-center pt-5 sm:pt-6 border-t border-slate-200 mb-10 sm:mb-12">
            <button
              onClick={() => navigate("/ruby-home")}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-600 font-medium hover:bg-slate-50 hover:shadow-sm transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Ruby HOME
            </button>
            <span className="text-xs text-slate-400 font-medium">1 / 22</span>
            <button
              onClick={() => navigate("/ruby-install")}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#cc342d] text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-[#a8271f] shadow-md shadow-red-100 transition-all"
            >
              Ruby Install
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* CTA Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Play className="w-4 h-4 sm:w-5 sm:h-5 text-[#cc342d]" />
                </div>
                <h3 className="font-black text-slate-800 text-sm sm:text-base">Test Yourself</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5 leading-relaxed">
                Practice Ruby in our browser playground — write code and see the output instantly. No installation needed.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#cc342d] hover:bg-[#a8271f] text-white rounded-xl text-xs sm:text-sm font-bold transition-all">
                Open Ruby Playground
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Book className="w-4 h-4 sm:w-5 sm:h-5 text-[#cc342d]" />
                </div>
                <h3 className="font-black text-slate-800 text-sm sm:text-base">Interview Prep</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5 leading-relaxed">
                50+ Ruby interview questions from beginner to Rails expert — with simple, clear answers.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#cc342d] hover:bg-[#a8271f] text-white rounded-xl text-xs sm:text-sm font-bold transition-all">
                Start Interview Prep
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-8 sm:mt-10">
            W3Dev Tutorials · Learn to Code, Better. 💎
          </p>
        </div>
      </main>

      <style>{`
        @media (min-width: 480px) {
          .xs\\:inline { display: inline; }
          .xs\\:hidden { display: none; }
          .xs\\:flex-row { flex-direction: row; }
          .xs\\:w-auto { width: auto; }
          .xs\\:min-w-\\[130px\\] { min-width: 130px; }
          .xs\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .xs\\:items-center { align-items: center; }
        }
        code, pre { font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace; }
        pre { margin: 0; }
        html { scroll-behavior: smooth; }
        aside::-webkit-scrollbar { width: 4px; }
        aside::-webkit-scrollbar-thumb { background: #cc342d; border-radius: 99px; }
      `}</style>
    </div>
  );
};

export default RubyIntroPage;