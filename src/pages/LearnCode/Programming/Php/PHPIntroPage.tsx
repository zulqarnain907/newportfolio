import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Sidebar from "../../../../components/section/SideBarSection";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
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
  Globe,
  Server,
  Database,
  Code2,
  Smile,
  Star,
  Zap,
} from "lucide-react";

// ─── Sidebar sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "PHP Tutorial",
    items: [
      "PHP HOME",
      "PHP Introduction",
      "PHP Install",
      "PHP Syntax",
      "PHP Comments",
      "PHP Variables",
      "PHP Echo / Print",
      "PHP Data Types",
      "PHP Strings",
      "PHP Numbers",
      "PHP Math",
      "PHP Constants",
      "PHP Operators",
      "PHP If Else",
      "PHP Switch",
      "PHP Loops",
      "PHP Functions",
      "PHP Arrays",
      "PHP Superglobals",
    ],
  },
  {
    title: "PHP Forms",
    items: [
      "PHP Form Handling",
      "PHP Form Validation",
      "PHP Form Required",
      "PHP Form URL/Email",
      "PHP Form Complete",
    ],
  },
  {
    title: "PHP Advanced",
    items: [
      "PHP Date and Time",
      "PHP Include Files",
      "PHP File Handling",
      "PHP File Open/Read",
      "PHP File Create/Write",
      "PHP File Upload",
      "PHP Cookies",
      "PHP Sessions",
      "PHP Filters",
      "PHP Callbacks",
      "PHP JSON",
      "PHP Exceptions",
    ],
  },
  {
    title: "PHP OOP",
    items: [
      "PHP OOP Intro",
      "PHP Classes & Objects",
      "PHP Constructor",
      "PHP Inheritance",
      "PHP Abstract Classes",
      "PHP Interfaces",
      "PHP Traits",
      "PHP Static Methods",
      "PHP Namespaces",
    ],
  },
  {
    title: "PHP MySQL",
    items: [
      "MySQL Database",
      "MySQL Connect",
      "MySQL Create DB",
      "MySQL Create Table",
      "MySQL Insert Data",
      "MySQL Get Last ID",
      "MySQL Insert Multiple",
      "MySQL Prepared",
      "MySQL Select Data",
      "MySQL Delete Data",
      "MySQL Update Data",
    ],
  },
];

// ─── CodeBlock ────────────────────────────────────────────────────────────────
const CodeBlock = ({
  code,
  language = "php",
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
    php:  "text-[#8892be]",
    bash: "text-sky-400",
    html: "text-orange-400",
    json: "text-yellow-400",
  };

  return (
    <div className="my-6 rounded-2xl overflow-hidden shadow-lg border border-slate-700">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1a1a2e] border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-2 ml-1">
            <span className={`text-[11px] font-bold font-mono uppercase tracking-widest ${langColor[language] ?? "text-slate-400"}`}>
              {language}
            </span>
            {filename && (
              <>
                <span className="text-slate-600">·</span>
                <span className="text-[11px] text-slate-400 font-mono">{filename}</span>
              </>
            )}
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2.5 py-1.5 rounded-lg hover:bg-slate-700"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied!" : "Copy"}</span>
        </button>
      </div>

      {/* Code body */}
      <div className="bg-[#0d0d1a] px-6 py-5 overflow-x-auto">
        <pre className="text-sm font-mono leading-7">
          <code className="text-slate-200 whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Try it button */}
      <div className="flex items-center justify-between bg-[#111122] border-t border-slate-700 px-4 py-2.5">
        <span className="text-xs text-slate-500 italic">Click "Try it" to run this code live</span>
        <button className="flex items-center gap-2 text-xs font-semibold bg-[#8892be] hover:bg-[#6b75a8] text-white px-4 py-1.5 rounded-lg transition-all active:scale-95">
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
    <div className={`my-5 flex gap-3 border-l-4 rounded-r-xl p-4 ${c.bg} ${c.border}`}>
      <span className={`mt-0.5 flex-shrink-0 ${c.color}`}>{c.icon}</span>
      <div>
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
  <section id={id} className="mb-14 scroll-mt-24">
    <h2 className="text-2xl font-black mb-4 text-slate-900 flex items-center gap-3">
      <span className="w-1.5 h-8 rounded-full bg-[#8892be] flex-shrink-0" />
      {title}
    </h2>
    <div className="text-slate-600 leading-8 text-[0.96rem]">{children}</div>
  </section>
);

// ─── Feature Card ─────────────────────────────────────────────────────────────
const FeatureCard = ({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) => (
  <div className="flex gap-3 bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
    <span className="w-9 h-9 rounded-lg bg-indigo-50 text-[#8892be] flex items-center justify-center flex-shrink-0 [&>svg]:w-4 [&>svg]:h-4">
      {icon}
    </span>
    <div>
      <h4 className="text-sm font-bold text-slate-800 mb-0.5">{title}</h4>
      <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

// ─── Step Badge ───────────────────────────────────────────────────────────────
const StepBadge = ({ number }: { number: number }) => (
  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#8892be] text-white text-xs font-black flex-shrink-0">
    {number}
  </span>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
const PHPIntroPage = () => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState("PHP Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  // Reading progress bar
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
    "What is PHP?",
    "What Can PHP Do?",
    "How PHP Works",
    "Installation",
    "Your First PHP File",
    "Variables & Echo",
    "Comments",
    "PHP vs HTML",
  ];

  return (
    <div
      className="min-h-screen bg-slate-50"
      style={{ fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" }}
    >
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-slate-200">
        <div
          className="h-full bg-gradient-to-r from-[#8892be] to-[#4f5b93] transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* ── Sidebar (your reusable component) ── */}
      <Sidebar
        sections={sidebarSections}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={(item) => setActiveItem(item)}
        title="PHP Tutorial"
        icon={<Code2 className="w-5 h-5 text-[#8892be]" />}
        accentBgClass="bg-[#8892be]"
        loading={false}
      />

      {/* Mobile FAB */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-6 right-6 lg:hidden z-50 flex items-center gap-2 px-4 py-3 bg-[#8892be] text-white rounded-2xl shadow-xl hover:bg-[#6b75a8] active:scale-95 transition-all"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        <span className="text-xs font-bold">Menu</span>
      </button>

      {/* ── Main content ── */}
      <main className="lg:ml-72 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12">

          {/* Breadcrumb */}
          <nav className="flex items-center flex-wrap gap-1.5 text-xs text-slate-400 mb-6">
            <Home className="w-3.5 h-3.5" />
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#8892be] cursor-pointer transition-colors">Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#8892be] cursor-pointer transition-colors">PHP</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-700 font-semibold">Introduction</span>
          </nav>

          {/* Top prev/next */}
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={() => navigate("/php-home")}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 hover:shadow-sm font-medium transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              PHP HOME
            </button>
            <button
              onClick={() => navigate("/php-install")}
              className="flex items-center gap-2 px-4 py-2 bg-[#8892be] text-white rounded-xl text-sm font-semibold hover:bg-[#6b75a8] shadow-md shadow-indigo-100 transition-all"
            >
              Next: PHP Install
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* ══════════ HERO BANNER ══════════ */}
          <div className="relative bg-gradient-to-br from-[#1a1040] via-[#1e1650] to-[#0d0d25] rounded-3xl p-8 sm:p-10 mb-10 overflow-hidden shadow-2xl">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#8892be]/10 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-52 h-52 rounded-full bg-[#4f5b93]/15 translate-y-1/2 pointer-events-none" />

            {/* PHP badge */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-[#8892be] flex items-center justify-center shadow-lg shadow-indigo-900/50">
                <span className="text-white font-black text-lg tracking-tight">PHP</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest font-bold text-[#8892be]">Beginner Tutorial</span>
                <span className="block text-xs text-slate-400">Server-Side Scripting Language</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-3 leading-tight">
              PHP{" "}
              <span className="text-[#8892be]">Introduction</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
              PHP is a beginner-friendly language used to build websites. Over <strong className="text-white">80% of all websites</strong> on the internet use PHP — including Facebook, Wikipedia, and WordPress.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 mb-7">
              {[
                { icon: <Smile className="w-3.5 h-3.5" />, label: "Beginner Friendly" },
                { icon: <Globe className="w-3.5 h-3.5" />, label: "Powers the Web" },
                { icon: <Server className="w-3.5 h-3.5" />, label: "Server-Side" },
                { icon: <Database className="w-3.5 h-3.5" />, label: "Works with MySQL" },
                { icon: <Star className="w-3.5 h-3.5" />, label: "Free & Open Source" },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1.5 text-sm text-slate-200 hover:border-[#8892be] hover:text-white transition-all cursor-default"
                >
                  <span className="text-[#8892be]">{icon}</span>
                  {label}
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-3">
              {[
                { value: "80%+",  label: "Websites use PHP",   color: "text-[#8892be]" },
                { value: "30+",   label: "Years of history",   color: "text-yellow-400" },
                { value: "PHP 8", label: "Latest version",     color: "text-sky-400"   },
                { value: "Free",  label: "Always open source", color: "text-emerald-400"},
              ].map(({ value, label, color }) => (
                <div key={label} className="flex-1 min-w-[100px] bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-4 text-center">
                  <p className={`text-2xl font-black ${color}`}>{value}</p>
                  <p className="text-xs text-slate-300 mt-1 leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Beginner note */}
          <div className="bg-[#fffde7] border-l-4 border-yellow-400 p-4 rounded-r-xl mb-8 flex gap-3">
            <Lightbulb className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-yellow-800 leading-relaxed">
              <strong>Complete beginner?</strong> No worries! This tutorial is written in plain simple language. We'll explain everything step by step, and you don't need to know anything about programming to get started. 🎉
            </p>
          </div>

          {/* Table of contents */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-10 shadow-sm">
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">📋 On This Page</p>
            <div className="flex flex-wrap gap-2">
              {tocItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="text-xs text-slate-500 hover:text-[#8892be] hover:bg-indigo-50 border border-slate-200 hover:border-[#8892be] rounded-full px-3 py-1.5 transition-all font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* ══════════ SECTIONS ══════════ */}

          {/* 1. What is PHP */}
          <Section id="what-is-php" title="What is PHP? 🐘">
            <p>
              Think of a website like a restaurant. <strong className="text-slate-800">HTML</strong> is the menu (what you see), <strong className="text-slate-800">CSS</strong> makes it look nice, and <strong className="text-slate-800">PHP</strong> is the kitchen — it does all the work behind the scenes before the food (webpage) reaches your table (browser).
            </p>

            <div className="grid sm:grid-cols-3 gap-4 my-6">
              {[
                { emoji: "🏗️", color: "border-orange-400 bg-orange-50", title: "HTML",       desc: "Builds the structure — headings, paragraphs, buttons." },
                { emoji: "🎨", color: "border-blue-400 bg-blue-50",     title: "CSS",        desc: "Makes it look beautiful — colors, fonts, layout." },
                { emoji: "⚙️", color: "border-[#8892be] bg-indigo-50",  title: "PHP",        desc: "Does the smart work — logins, databases, dynamic content." },
              ].map((c) => (
                <div key={c.title} className={`border-l-4 rounded-r-xl p-4 ${c.color}`}>
                  <span className="text-2xl mb-2 block">{c.emoji}</span>
                  <h3 className="font-black text-slate-800 mb-1">{c.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>

            <p>
              PHP stands for <strong className="text-slate-800">Hypertext Preprocessor</strong> (a fun recursive name!). It was created by <strong className="text-slate-800">Rasmus Lerdorf</strong> in <strong className="text-slate-800">1994</strong> and has grown to power a huge chunk of the internet.
            </p>

            <Callout type="tip">
              PHP is <strong>free to use</strong> and runs on almost every web server. You don't need to buy anything or pay anyone — just download and start coding!
            </Callout>
          </Section>

          {/* 2. What can PHP do */}
          <Section id="what-can-php-do" title="What Can PHP Do? 🚀">
            <p>
              PHP is incredibly powerful. Here are some everyday things PHP can do — things you probably use every day without realizing it:
            </p>

            <div className="grid sm:grid-cols-2 gap-4 my-5">
              <FeatureCard icon={<Globe />}    title="Create Dynamic Web Pages"   desc="Show different content to different users — like your name after logging in." />
              <FeatureCard icon={<Database />} title="Talk to Databases"          desc="Save and retrieve information — like your posts, comments, and profile photo." />
              <FeatureCard icon={<Server />}   title="Handle Forms"               desc="Process contact forms, sign-up forms, surveys — any form on a website." />
              <FeatureCard icon={<Zap />}      title="Send Emails"                desc="Automatically send 'Welcome!' or 'Reset Password' emails to users." />
              <FeatureCard icon={<Code2 />}    title="Manage Files"               desc="Create, read, update, and delete files on the server." />
              <FeatureCard icon={<Star />}     title="Power CMS Platforms"        desc="WordPress, Joomla, and Drupal are all built with PHP." />
            </div>

            <Callout type="info">
              <strong>Real example:</strong> When you log into Instagram or post something on Facebook, PHP (or a similar server-side language) is running in the background to check your password and load your data.
            </Callout>
          </Section>

          {/* 3. How PHP works */}
          <Section id="how-php-works" title="How PHP Works 🔄">
            <p>
              This is the most important concept to understand as a beginner. Here's exactly what happens when someone visits a PHP website:
            </p>

            <div className="my-6 space-y-4">
              {[
                { step: 1, title: "You type a web address",      desc: "For example, you visit www.example.com/hello.php in your browser." },
                { step: 2, title: "Browser sends a request",     desc: "Your browser asks the web server: 'Hey, can I see hello.php please?'" },
                { step: 3, title: "Server runs the PHP code",    desc: "The server reads hello.php and runs any PHP code inside it — like fetching data from a database." },
                { step: 4, title: "PHP outputs plain HTML",      desc: "PHP converts itself into regular HTML that any browser can understand." },
                { step: 5, title: "You see the result",         desc: "Your browser receives the HTML and displays the final page. PHP is invisible — you only ever see HTML!" },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                  <StepBadge number={step} />
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm mb-0.5">{title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Callout type="note">
              <strong>Key thing to remember:</strong> PHP runs on the <strong>server</strong> (a computer in a data center), NOT in your browser. That's why it's called a "server-side" language. Your browser never actually sees the PHP code — only the HTML result.
            </Callout>
          </Section>

          {/* 4. Installation */}
          <Section id="installation" title="Installation 🛠️">
            <p>
              To run PHP on your computer, you need three things working together:
            </p>

            <div className="grid sm:grid-cols-3 gap-4 my-5">
              {[
                { emoji: "🌐", title: "Web Server",  desc: "Pretends to be a real web server on your computer (we use Apache)." },
                { emoji: "🐘", title: "PHP",         desc: "The actual PHP language that reads and runs your code." },
                { emoji: "🗄️", title: "Database",    desc: "Stores information (we use MySQL)." },
              ].map((c) => (
                <div key={c.title} className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm">
                  <span className="text-3xl block mb-2">{c.emoji}</span>
                  <h4 className="font-black text-slate-800 mb-1 text-sm">{c.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>

            <p>
              The easiest way is to install <strong className="text-slate-800">XAMPP</strong> — a free package that installs all three for you in one click!
            </p>

            <div className="my-5 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-slate-800 px-5 py-3">
                <p className="text-xs font-bold text-white uppercase tracking-widest">📦 Option 1 — XAMPP (Recommended for Beginners)</p>
              </div>
              <div className="p-5 space-y-3">
                {[
                  { n: 1, text: "Go to apachefriends.org and download XAMPP for your OS (Windows / Mac / Linux)." },
                  { n: 2, text: "Install it like any normal program — just keep clicking Next." },
                  { n: 3, text: "Open XAMPP Control Panel and click Start next to Apache and MySQL." },
                  { n: 4, text: "Open your browser and go to http://localhost — you should see the XAMPP welcome page! 🎉" },
                ].map(({ n, text }) => (
                  <div key={n} className="flex gap-3 items-start">
                    <StepBadge number={n} />
                    <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <p>Or, if you prefer to install PHP directly:</p>
            <CodeBlock
              language="bash"
              code={`# Check if PHP is already installed
php -v

# Output should look like:
# PHP 8.2.0 (cli) (built: ...) ...`}
            />

            <Callout type="tip">
              If you just want to practice without installing anything, use an <strong>online PHP editor</strong> like <em>phpfiddle.org</em> or <em>onlinephp.io</em> — just open in your browser and start typing!
            </Callout>
          </Section>

          {/* 5. Your First PHP File */}
          <Section id="your-first-php-file" title="Your First PHP File 🎉">
            <p>
              Let's write your very first PHP program! PHP files end with <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs text-[#8892be]">.php</code> (not .html). Here's the simplest possible PHP file:
            </p>

            <CodeBlock
              language="php"
              filename="hello.php"
              code={`<?php
  // Everything between <?php and ?> is PHP code
  echo "Hello, World! 👋";
?>`}
            />

            <div className="bg-white border border-slate-200 rounded-xl p-5 my-5 shadow-sm">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">🖥️ Output in the browser:</p>
              <div className="bg-slate-50 rounded-lg px-4 py-3 border border-slate-200">
                <p className="font-mono text-slate-700 text-sm">Hello, World! 👋</p>
              </div>
            </div>

            <p>Let's understand every part of that code:</p>

            <div className="my-5 space-y-3">
              {[
                { code: "<?php",  color: "text-[#8892be]", desc: "This is the PHP opening tag. It tells the server: 'PHP code starts here!'" },
                { code: "echo",   color: "text-emerald-600", desc: 'echo means "print this to the page". Whatever comes after it gets shown in the browser.' },
                { code: '"Hello, World!"', color: "text-orange-600", desc: 'This is the text we want to display. Text in PHP must be wrapped in quotes.' },
                { code: ";",      color: "text-red-500", desc: "Every PHP statement ends with a semicolon. Forgetting this is one of the most common beginner mistakes!" },
                { code: "?>",     color: "text-[#8892be]", desc: 'This is the PHP closing tag. It tells the server: "PHP code ends here."' },
              ].map(({ code, color, desc }) => (
                <div key={code} className="flex gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-sm items-start">
                  <code className={`font-mono text-sm font-bold flex-shrink-0 min-w-[110px] ${color}`}>{code}</code>
                  <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <Callout type="warning">
              Don't forget the <strong>semicolon (;)</strong> at the end of each line! It's like the period at the end of a sentence. Without it, PHP will get confused and show an error.
            </Callout>

            <p className="mt-4">To run it, save the file as <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs text-[#8892be]">hello.php</code> inside the <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs">htdocs</code> folder of XAMPP, then visit <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs">http://localhost/hello.php</code> in your browser.</p>
          </Section>

          {/* 6. Variables & Echo */}
          <Section id="variables-echo" title="Variables & Echo 📦">
            <p>
              A <strong className="text-slate-800">variable</strong> is like a box that stores information. In PHP, all variable names start with a <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs text-[#8892be]">$</code> sign. Think of the dollar sign as PHP's way of saying "hey, this is a variable!"
            </p>

            <CodeBlock
              language="php"
              filename="variables.php"
              code={`<?php
  // Storing information in variables
  $name    = "Alice";       // text (called a "string")
  $age     = 25;            // whole number (called an "integer")
  $price   = 9.99;          // decimal number (called a "float")
  $isAdmin = true;          // true or false (called a "boolean")

  // Showing variables on the page
  echo "My name is " . $name . "<br>";
  echo "I am " . $age . " years old.<br>";
  echo "The price is $" . $price . "<br>";

  // Even easier — put variables directly inside double quotes:
  echo "Hello, $name! You are $age years old.";
?>`}
            />

            <div className="bg-white border border-slate-200 rounded-xl p-5 my-5 shadow-sm">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">🖥️ Output:</p>
              <div className="bg-slate-50 rounded-lg px-4 py-3 border border-slate-200 space-y-1 font-mono text-sm text-slate-700">
                <p>My name is Alice</p>
                <p>I am 25 years old.</p>
                <p>The price is $9.99</p>
                <p>Hello, Alice! You are 25 years old.</p>
              </div>
            </div>

            <Callout type="tip">
              The dot <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">.</code> in PHP is used to <strong>join things together</strong>. So <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">"Hello " . $name</code> becomes <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">"Hello Alice"</code>.
            </Callout>
          </Section>

          {/* 7. Comments */}
          <Section id="comments" title="Comments 💬">
            <p>
              Comments are notes you write <strong className="text-slate-800">for yourself</strong> (or other developers). PHP completely ignores them — they never appear on the webpage. Comments are super useful for explaining what your code does.
            </p>

            <CodeBlock
              language="php"
              filename="comments.php"
              code={`<?php
  // This is a single-line comment — PHP ignores this line completely

  # This also works as a single-line comment

  /*
    This is a multi-line comment.
    Use it when you have a lot to explain.
    PHP ignores everything between the /* and */
  */

  echo "This line IS shown on the page."; // You can add comments after code too
?>`}
            />

            <Callout type="tip">
              Get into the habit of writing comments from day one! Future-you (and your teammates) will thank you when you come back to read your code months later.
            </Callout>
          </Section>

          {/* 8. PHP vs HTML */}
          <Section id="php-vs-html" title="PHP Inside HTML 🔀">
            <p>
              One of PHP's superpowers is that you can mix it <strong className="text-slate-800">directly inside HTML</strong>. You can have a mostly-HTML page with small pieces of PHP doing the dynamic work:
            </p>

            <CodeBlock
              language="php"
              filename="mixed.php"
              code={`<!DOCTYPE html>
<html>
<head>
  <title>My PHP Page</title>
</head>
<body>

  <h1>Welcome to My Website!</h1>

  <?php
    $userName = "Alice";
    $today    = date("l, F j Y");  // Gets today's date automatically
    echo "<p>Hello, <strong>$userName</strong>!</p>";
    echo "<p>Today is $today.</p>";
  ?>

  <p>This paragraph is plain HTML — no PHP here.</p>

  <?php
    // You can open and close PHP as many times as you need
    $hour = date("H");  // Gets the current hour (0-23)

    if ($hour < 12) {
      echo "<p>Good morning! ☀️</p>";
    } elseif ($hour < 18) {
      echo "<p>Good afternoon! 🌤️</p>";
    } else {
      echo "<p>Good evening! 🌙</p>";
    }
  ?>

</body>
</html>`}
            />

            <div className="bg-white border border-slate-200 rounded-xl p-5 my-5 shadow-sm">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">🖥️ Example Output (if it's morning):</p>
              <div className="bg-slate-50 rounded-lg px-4 py-3 border border-slate-200 space-y-1 text-sm text-slate-700">
                <p className="text-xl font-bold">Welcome to My Website!</p>
                <p>Hello, <strong>Alice</strong>!</p>
                <p>Today is Monday, January 15 2025.</p>
                <p className="text-slate-500">This paragraph is plain HTML — no PHP here.</p>
                <p>Good morning! ☀️</p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mt-5">
              <table className="w-full text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Feature</th>
                    <th className="px-4 py-3 text-center font-semibold text-orange-400">HTML</th>
                    <th className="px-4 py-3 text-center font-semibold text-[#8892be]">PHP</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Runs on",         "Your browser",       "The web server"],
                    ["Content",         "Always the same",    "Changes dynamically"],
                    ["User logins",     "❌ Cannot do this",  "✅ Yes, easily!"],
                    ["Database access", "❌ Cannot do this",  "✅ Yes, easily!"],
                    ["File extension",  ".html",              ".php"],
                    ["Visible to user", "Yes (View Source)",  "No — only the HTML output"],
                  ].map(([feat, html, php], i) => (
                    <tr key={feat} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-4 py-2.5 font-medium text-slate-700">{feat}</td>
                      <td className="px-4 py-2.5 text-center text-orange-600">{html}</td>
                      <td className="px-4 py-2.5 text-center text-[#8892be] font-semibold">{php}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Did you know */}
          <div className="bg-indigo-50 border border-[#8892be] rounded-2xl p-6 mb-12">
            <h3 className="text-base font-bold text-indigo-900 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#8892be]" />
              Fun PHP Facts 🐘
            </h3>
            <ul className="space-y-3">
              {[
                "The PHP elephant mascot is named 'ElePHPant'. There's a huge community of people who collect the stuffed toy elephants!",
                "WordPress — which powers over 43% of ALL websites — is built entirely in PHP.",
                "PHP was originally just a set of Perl scripts for tracking visits to Rasmus Lerdorf's online resume in 1994.",
                "Facebook was originally built with PHP. They even created their own version called 'Hack' because PHP was so central to their codebase.",
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2.5 text-sm text-indigo-800">
                  <span className="text-[#8892be] mt-0.5 flex-shrink-0">🐘</span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          {/* What's next */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-12 shadow-sm">
            <h3 className="font-black text-slate-800 text-lg mb-4">📚 What You Learned Today</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "✅ What PHP is and why it's important",
                "✅ The difference between HTML and PHP",
                "✅ How PHP runs on a server, not the browser",
                "✅ How to write your first PHP file",
                "✅ How to use echo to show text",
                "✅ What variables are and how to use them",
                "✅ How to write comments",
                "✅ How to mix PHP and HTML together",
              ].map((item) => (
                <p key={item} className="text-sm text-slate-600">{item}</p>
              ))}
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="flex justify-between items-center pt-6 border-t border-slate-200 mb-12">
            <button
              onClick={() => navigate("/php-home")}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 font-medium hover:bg-slate-50 hover:shadow-sm transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              PHP HOME
            </button>
            <span className="text-xs text-slate-400 font-medium">1 / 19</span>
            <button
              onClick={() => navigate("/php-install")}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#8892be] text-white rounded-xl text-sm font-bold hover:bg-[#6b75a8] shadow-md shadow-indigo-100 transition-all"
            >
              PHP Install
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* CTA Cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Play className="w-5 h-5 text-[#8892be]" />
                </div>
                <h3 className="font-black text-slate-800 text-base">Test Yourself</h3>
              </div>
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                Practice what you learned! Write PHP code in our browser editor and see the results instantly — no installation needed.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#8892be] hover:bg-[#6b75a8] text-white rounded-xl text-sm font-bold transition-all">
                Open PHP Playground
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Book className="w-5 h-5 text-[#8892be]" />
                </div>
                <h3 className="font-black text-slate-800 text-base">Interview Prep</h3>
              </div>
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                50+ PHP interview questions from beginner to advanced — with clear, easy-to-understand answers.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#8892be] hover:bg-[#6b75a8] text-white rounded-xl text-sm font-bold transition-all">
                Start Interview Prep
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-10">
            W3Dev Tutorials · Learn to Code, Better. 🚀
          </p>
        </div>
      </main>

      <style>{`
        code, pre { font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace; }
        pre { margin: 0; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
};

export default PHPIntroPage;