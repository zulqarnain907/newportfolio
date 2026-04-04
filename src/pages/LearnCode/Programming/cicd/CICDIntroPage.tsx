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
  GitBranch,
  Zap,
  Shield,
  RefreshCw,
  Terminal,
  Package,
  Server,
  Clock,
  AlertCircle,
  Rocket,
  TestTube,
  Settings,
  Cloud,
} from "lucide-react";

// ─── Sidebar sections ──────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "CI/CD Tutorial",
    items: [
      "CI/CD HOME",
      "CI/CD Introduction",
      "What is CI",
      "What is CD",
      "CI/CD Pipeline",
      "CI/CD Benefits",
      "CI/CD Tools",
      "CI/CD Best Practices",
    ],
  },
  {
    title: "GitHub Actions",
    items: [
      "GitHub Actions Intro",
      "Workflows",
      "Jobs & Steps",
      "Triggers & Events",
      "Secrets & Variables",
      "Matrix Builds",
      "Reusable Workflows",
      "GitHub Environments",
      "Caching Dependencies",
      "Artifacts",
    ],
  },
  {
    title: "GitLab CI/CD",
    items: [
      "GitLab CI Intro",
      ".gitlab-ci.yml",
      "GitLab Stages",
      "GitLab Runners",
      "GitLab Environments",
      "GitLab Deployments",
    ],
  },
  {
    title: "Jenkins",
    items: [
      "Jenkins Intro",
      "Jenkinsfile",
      "Jenkins Pipeline",
      "Jenkins Plugins",
      "Jenkins Agents",
    ],
  },
  {
    title: "Docker in CI/CD",
    items: [
      "Docker Basics",
      "Docker in Pipelines",
      "Docker Build & Push",
      "Docker Compose CI",
      "Container Registry",
    ],
  },
  {
    title: "Deployment Strategies",
    items: [
      "Blue-Green Deployment",
      "Canary Releases",
      "Rolling Updates",
      "Feature Flags",
      "Rollbacks",
    ],
  },
  {
    title: "Cloud Platforms",
    items: [
      "AWS CodePipeline",
      "Azure DevOps",
      "Google Cloud Build",
      "Vercel / Netlify CI",
      "Heroku CI",
    ],
  },
];

// ─── CodeBlock ─────────────────────────────────────────────────────────────────
const CodeBlock = ({
  code,
  language = "yaml",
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
    yaml:       "text-[#f7b731]",
    bash:       "text-sky-400",
    javascript: "text-yellow-300",
    dockerfile: "text-sky-300",
    json:       "text-orange-400",
    groovy:     "text-emerald-400",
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
        <span className="text-xs text-slate-500 italic hidden sm:block">Copy and use this in your project</span>
        <button className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-semibold bg-[#238636] hover:bg-[#2ea043] text-white px-4 py-2 sm:py-1.5 rounded-lg transition-all active:scale-95">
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
      <span className="w-1.5 h-7 sm:h-8 rounded-full bg-[#238636] flex-shrink-0" />
      {title}
    </h2>
    <div className="text-slate-600 leading-7 sm:leading-8 text-sm sm:text-[0.96rem]">{children}</div>
  </section>
);

// ─── Feature Card ──────────────────────────────────────────────────────────────
const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="flex gap-3 bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-50 text-[#238636] flex items-center justify-center flex-shrink-0 [&>svg]:w-3.5 [&>svg]:h-3.5 sm:[&>svg]:w-4 sm:[&>svg]:h-4">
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
  <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#238636] text-white text-xs font-black flex-shrink-0 mt-0.5">
    {number}
  </span>
);

// ─── Pipeline Stage Card ──────────────────────────────────────────────────────
const PipelineStage = ({
  icon,
  stage,
  label,
  desc,
  isLast = false,
}: {
  icon: React.ReactNode;
  stage: string;
  label: string;
  desc: string;
  isLast?: boolean;
}) => (
  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-0">
    <div className="flex flex-col items-center w-full sm:w-auto">
      <div className="bg-white border-2 border-[#238636] rounded-xl p-3 sm:p-4 text-center shadow-sm w-full sm:w-28 lg:w-32">
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-50 text-[#238636] flex items-center justify-center mx-auto mb-2 [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-5 sm:[&>svg]:h-5">
          {icon}
        </div>
        <p className="text-[10px] sm:text-xs font-black text-[#238636] uppercase tracking-wide">{stage}</p>
        <p className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">{label}</p>
        <p className="text-[10px] sm:text-xs text-slate-400 mt-1 leading-relaxed hidden lg:block">{desc}</p>
      </div>
    </div>
    {!isLast && (
      <div className="self-center flex-shrink-0 sm:mx-1 lg:mx-2">
        {/* Arrow: vertical on mobile, horizontal on sm+ */}
        <div className="flex sm:hidden justify-center w-full py-1">
          <div className="w-0.5 h-5 bg-gradient-to-b from-[#238636] to-[#2ea043] rounded-full" />
        </div>
        <ChevronRight className="hidden sm:block w-5 h-5 sm:w-6 sm:h-6 text-[#238636] flex-shrink-0" />
      </div>
    )}
  </div>
);

// ─── Tool Card ────────────────────────────────────────────────────────────────
const ToolCard = ({
  emoji,
  name,
  tagline,
  bestFor,
  color,
}: {
  emoji: string;
  name: string;
  tagline: string;
  bestFor: string;
  color: string;
}) => (
  <div className={`bg-white border-l-4 ${color} rounded-r-xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-all`}>
    <div className="flex items-center gap-2.5 mb-2">
      <span className="text-xl sm:text-2xl">{emoji}</span>
      <div>
        <p className="font-black text-slate-800 text-sm">{name}</p>
        <p className="text-xs text-slate-400">{tagline}</p>
      </div>
    </div>
    <p className="text-xs text-slate-500 leading-relaxed">📌 Best for: {bestFor}</p>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
const CICDIntroPage = () => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState("CI/CD Introduction");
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
    "What is CI/CD?",
    "The Problem It Solves",
    "CI vs CD vs CD",
    "The Pipeline",
    "Your First Pipeline",
    "GitHub Actions",
    "Docker in CI/CD",
    "Popular Tools",
    "Best Practices",
  ];

  return (
    <div
      className="min-h-screen bg-slate-50"
      style={{ fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" }}
    >
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-slate-200">
        <div
          className="h-full bg-gradient-to-r from-[#238636] to-[#2ea043] transition-all duration-150"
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
        title="CI/CD Tutorial"
        icon={<GitBranch className="w-5 h-5 text-[#238636]" />}
        accentBgClass="bg-[#238636]"
        loading={false}
      />

      {/* Mobile FAB */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 lg:hidden z-50 flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#238636] text-white rounded-2xl shadow-xl hover:bg-[#2ea043] active:scale-95 transition-all"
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
            <span className="hover:text-[#238636] cursor-pointer transition-colors">Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#238636] cursor-pointer transition-colors">DevOps</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-700 font-semibold">CI/CD Introduction</span>
          </nav>

          {/* Top prev/next */}
          <div className="flex justify-between items-center mb-6 sm:mb-8 gap-3">
            <button
              onClick={() => navigate("/cicd-home")}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-600 hover:bg-slate-50 hover:shadow-sm font-medium transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">CI/CD HOME</span>
              <span className="xs:hidden">Home</span>
            </button>
            <button
              onClick={() => navigate("/what-is-ci")}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-[#238636] text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-[#2ea043] shadow-md shadow-green-100 transition-all"
            >
              <span className="hidden xs:inline">Next: What is CI</span>
              <span className="xs:hidden">Next</span>
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* ══════════ HERO BANNER ══════════ */}
          <div className="relative bg-gradient-to-br from-[#040d06] via-[#0d1f11] to-[#0d1117] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 mb-8 sm:mb-10 overflow-hidden shadow-2xl">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 rounded-full bg-[#238636]/10 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-36 sm:w-52 h-36 sm:h-52 rounded-full bg-[#238636]/5 translate-y-1/2 pointer-events-none" />
            <div className="absolute top-1/2 left-0 w-20 h-20 rounded-full bg-white/3 -translate-x-1/2 pointer-events-none" />

            {/* Badge */}
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#238636] to-[#155724] flex items-center justify-center shadow-lg shadow-green-900/50 flex-shrink-0">
                <Rocket className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-[#3fb950]">Beginner Tutorial</span>
                <span className="block text-xs text-slate-400">DevOps · Automation · Deployment</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white mb-2 sm:mb-3 leading-tight">
              CI/CD{" "}
              <span className="text-[#3fb950]">Introduction</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mb-5 sm:mb-7">
              CI/CD is how professional developers ship code faster, safer, and with confidence. Instead of manually testing and deploying, <strong className="text-white">everything is automated</strong> — from running tests to pushing to production.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-7">
              {[
                { icon: <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,       label: "Faster Releases"       },
                { icon: <Shield className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,    label: "Fewer Bugs"            },
                { icon: <RefreshCw className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, label: "Auto-Deploy"           },
                { icon: <TestTube className="w-3 h-3 sm:w-3.5 sm:h-3.5" />,  label: "Automated Testing"     },
                { icon: <GitBranch className="w-3 h-3 sm:w-3.5 sm:h-3.5" />, label: "Git Integration"       },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 sm:gap-2 bg-white/10 border border-white/20 rounded-full px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-xs sm:text-sm text-slate-200 hover:border-[#3fb950] hover:text-white transition-all cursor-default"
                >
                  <span className="text-[#3fb950]">{icon}</span>
                  {label}
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
              {[
                { value: "208x",  label: "Faster deployments",   color: "text-[#3fb950]"  },
                { value: "7x",    label: "Lower change fail rate",color: "text-yellow-400" },
                { value: "2,604x",label: "Faster recovery time",  color: "text-sky-400"    },
                { value: "0",     label: "Manual steps needed",   color: "text-emerald-400"},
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
              <strong>Never heard of CI/CD?</strong> That's completely fine! We'll start from the very beginning — why it exists, what problem it solves, and how to build your first pipeline step by step. No DevOps experience needed. 🚀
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
                  className="text-[11px] sm:text-xs text-slate-500 hover:text-[#238636] hover:bg-green-50 border border-slate-200 hover:border-[#238636] rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 transition-all font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* ══════════ SECTIONS ══════════ */}

          {/* 1. What is CI/CD */}
          <Section id="what-is-ci-cd" title="What is CI/CD? 🚀">
            <p>
              CI/CD stands for <strong className="text-slate-800">Continuous Integration</strong> and <strong className="text-slate-800">Continuous Delivery/Deployment</strong>. It's a method of automating the process of building, testing, and deploying your software.
            </p>
            <p className="mt-3">
              Think of it like a factory assembly line for your code:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 my-5 sm:my-6">
              {[
                { emoji: "🧑‍💻", color: "border-blue-400 bg-blue-50",     title: "Without CI/CD",      desc: "Developer writes code → manually tests → manually builds → manually uploads to server. Slow, error-prone, nerve-wracking." },
                { emoji: "⚙️",  color: "border-yellow-400 bg-yellow-50", title: "With CI",             desc: "Every code push automatically triggers tests. If tests fail, you're notified immediately. No broken code sneaks through." },
                { emoji: "🚀",  color: "border-[#238636] bg-green-50",   title: "With CI/CD",          desc: "After tests pass, code automatically deploys to staging or production. Ship features in minutes, not days!" },
              ].map((c) => (
                <div key={c.title} className={`border-l-4 rounded-r-xl p-3 sm:p-4 ${c.color}`}>
                  <span className="text-xl sm:text-2xl block mb-1.5">{c.emoji}</span>
                  <h3 className="font-black text-slate-800 mb-1 text-sm">{c.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>

            <Callout type="info">
              According to the <strong>2023 State of DevOps Report</strong>, high-performing teams using CI/CD deploy code <strong>208 times more frequently</strong> and have <strong>7x lower change failure rates</strong> than teams that don't. CI/CD isn't just nice-to-have — it's a superpower.
            </Callout>
          </Section>

          {/* 2. The Problem it Solves */}
          <Section id="the-problem-it-solves" title="The Problem CI/CD Solves 😩">
            <p>
              Before CI/CD, teams faced a dreaded moment called <strong className="text-slate-800">"Integration Hell"</strong>. Here's the story:
            </p>

            <div className="my-5 space-y-3 sm:space-y-4">
              {[
                { step: 1, emoji: "👨‍💻", title: "Developers work in isolation",     desc: "Alice works on feature A for 2 weeks. Bob works on feature B for 2 weeks. Neither tests together." },
                { step: 2, emoji: "📅", title: "Merge day arrives",                 desc: 'Both push their code at the same time. The "merge" is a disaster — tons of conflicts, broken code everywhere.' },
                { step: 3, emoji: "🔥", title: "Integration Hell begins",           desc: "Fixing the merge takes another week. The release is delayed. Everyone is stressed. Clients are unhappy." },
                { step: 4, emoji: "🔄", title: "CI/CD prevents all of this",       desc: "With CI, every push is integrated and tested immediately. Problems are caught in minutes, not weeks. No more \"merge hell\"." },
              ].map(({ step, emoji, title, desc }) => (
                <div key={step} className="flex gap-3 sm:gap-4 bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-sm">
                  <StepBadge number={step} />
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-800 text-sm mb-0.5">{emoji} {title}</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Callout type="tip">
              The rule of thumb in CI/CD is: <strong>commit small, commit often</strong>. Instead of one giant merge after 2 weeks, push small changes every day. Each change is tested automatically, so you always know your code works.
            </Callout>
          </Section>

          {/* 3. CI vs CD vs CD */}
          <Section id="ci-vs-cd-vs-cd" title="CI vs CD vs CD — What's the Difference? 🤔">
            <p>
              These three terms sound similar but mean different things. Here's a clear breakdown:
            </p>

            <div className="my-5 space-y-3 sm:space-y-4">
              {[
                {
                  abbr: "CI",
                  full: "Continuous Integration",
                  color: "border-blue-500 bg-blue-50",
                  textColor: "text-blue-800",
                  badgeColor: "bg-blue-500",
                  emoji: "🔗",
                  simple: "Automatically merge and test code as soon as developers push it.",
                  detail: "Every time a developer pushes code to Git, an automated system pulls that code, builds it, and runs all the tests. If anything breaks, the team is notified immediately — before the broken code affects anyone else.",
                },
                {
                  abbr: "CD",
                  full: "Continuous Delivery",
                  color: "border-yellow-500 bg-yellow-50",
                  textColor: "text-yellow-800",
                  badgeColor: "bg-yellow-500",
                  emoji: "📦",
                  simple: "After CI passes, code is automatically prepared and ready to deploy — but a human approves the final step.",
                  detail: "The deployment package is automatically built and tested in a staging environment. A human (usually a team lead or product manager) then clicks a button to release it to production. You're always \"deployment-ready\".",
                },
                {
                  abbr: "CD",
                  full: "Continuous Deployment",
                  color: "border-[#238636] bg-green-50",
                  textColor: "text-emerald-800",
                  badgeColor: "bg-[#238636]",
                  emoji: "🚀",
                  simple: "Every code change that passes tests is automatically deployed to production. Zero human involvement.",
                  detail: "The ultimate automation — no human clicks needed. If all tests pass, the code goes live automatically. Companies like Netflix, Amazon, and Google deploy hundreds of times per day using this approach.",
                },
              ].map(({ abbr, full, color, textColor, badgeColor, emoji, simple, detail }) => (
                <div key={abbr} className={`border-l-4 rounded-r-xl p-4 sm:p-5 ${color}`}>
                  <div className="flex items-start gap-3 mb-2">
                    <span className={`text-white text-xs font-black px-2.5 py-1 rounded-lg flex-shrink-0 ${badgeColor}`}>{abbr}</span>
                    <div>
                      <p className={`font-black text-sm sm:text-base ${textColor}`}>{emoji} {full}</p>
                      <p className={`text-xs sm:text-sm font-semibold ${textColor} mt-0.5`}>{simple}</p>
                    </div>
                  </div>
                  <p className={`text-xs sm:text-sm ${textColor} leading-relaxed opacity-80 mt-2`}>{detail}</p>
                </div>
              ))}
            </div>

            <Callout type="note">
              Most companies start with <strong>CI + Continuous Delivery</strong> (human approval to deploy). Once they trust their test suite, they graduate to <strong>Continuous Deployment</strong> (fully automatic). Both are valid depending on your team's needs.
            </Callout>
          </Section>

          {/* 4. The Pipeline */}
          <Section id="the-pipeline" title="The CI/CD Pipeline 🏭">
            <p>
              A <strong className="text-slate-800">pipeline</strong> is the series of automated steps your code goes through from "developer pushes code" to "code is live in production". Think of it as an assembly line in a factory:
            </p>

            {/* Pipeline visual */}
            <div className="my-6 sm:my-8">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-start justify-start sm:justify-center gap-0 overflow-x-auto pb-2">
                <PipelineStage
                  icon={<GitBranch />}
                  stage="Step 1"
                  label="Code Push"
                  desc="Dev pushes to Git"
                />
                <PipelineStage
                  icon={<Package />}
                  stage="Step 2"
                  label="Build"
                  desc="Compile & bundle code"
                />
                <PipelineStage
                  icon={<TestTube />}
                  stage="Step 3"
                  label="Test"
                  desc="Run all automated tests"
                />
                <PipelineStage
                  icon={<Shield />}
                  stage="Step 4"
                  label="Security"
                  desc="Scan for vulnerabilities"
                />
                <PipelineStage
                  icon={<Server />}
                  stage="Step 5"
                  label="Staging"
                  desc="Deploy to test env"
                />
                <PipelineStage
                  icon={<Rocket />}
                  stage="Step 6"
                  label="Production"
                  desc="Go live! 🎉"
                  isLast
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-5">
              {[
                { icon: <GitBranch />, title: "Source Stage",   desc: "Triggered the moment code is pushed to a branch. The pipeline begins automatically — no human action needed." },
                { icon: <Package />,  title: "Build Stage",    desc: "Compiles code, installs dependencies (npm install, pip install), and bundles assets into a deployable artifact." },
                { icon: <TestTube />, title: "Test Stage",     desc: "Runs unit tests, integration tests, and end-to-end tests. If any test fails, the pipeline stops and alerts the team." },
                { icon: <Shield />,   title: "Security Stage", desc: "Scans code for known vulnerabilities using tools like Snyk, Trivy, or SonarQube. Catch security issues before production." },
                { icon: <Server />,   title: "Staging Stage",  desc: "Deploys to a staging environment (a copy of production) for final validation, QA testing, and stakeholder review." },
                { icon: <Rocket />,   title: "Deploy Stage",   desc: "The grand finale — code goes to production. Can be automatic (CD) or require a manual approval button click." },
              ].map((card) => (
                <FeatureCard key={card.title} {...card} />
              ))}
            </div>
          </Section>

          {/* 5. Your First Pipeline */}
          <Section id="your-first-pipeline" title="Your First Pipeline — GitHub Actions 🛠️">
            <p>
              Let's build a real, working CI/CD pipeline using <strong className="text-slate-800">GitHub Actions</strong> — the most beginner-friendly CI/CD tool, built right into GitHub. You don't need to install anything!
            </p>

            <div className="my-4 sm:my-5 space-y-3 sm:space-y-4">
              {[
                { n: 1, text: 'In your GitHub repository, create a folder called .github/workflows/' },
                { n: 2, text: 'Inside that folder, create a file called ci.yml (the name doesn\'t matter, but .yml is required)' },
                { n: 3, text: 'Paste the code below into that file and push it to GitHub' },
                { n: 4, text: 'Go to the "Actions" tab in your repository — you\'ll see your pipeline running! 🎉' },
              ].map(({ n, text }) => (
                <div key={n} className="flex gap-3 items-start bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-sm">
                  <StepBadge number={n} />
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>

            <CodeBlock
              language="yaml"
              filename=".github/workflows/ci.yml"
              code={`# This is your CI/CD pipeline configuration
# It runs automatically every time you push code to GitHub

name: CI Pipeline         # Name shown in GitHub Actions tab

on:                        # WHEN should this pipeline run?
  push:                    # Run on every push...
    branches: [ main ]     # ...but only to the 'main' branch
  pull_request:            # Also run on Pull Requests
    branches: [ main ]

jobs:                      # WHAT should the pipeline do?

  build-and-test:          # Name of this job
    runs-on: ubuntu-latest # Use a fresh Ubuntu virtual machine

    steps:                 # List of steps to run in order

      # Step 1: Download your code onto the virtual machine
      - name: Checkout code
        uses: actions/checkout@v4

      # Step 2: Install Node.js (change version as needed)
      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'     # Cache npm packages for speed

      # Step 3: Install project dependencies
      - name: Install dependencies
        run: npm ci        # 'npm ci' is safer than 'npm install' in CI

      # Step 4: Run your tests
      - name: Run tests
        run: npm test

      # Step 5: Build for production
      - name: Build
        run: npm run build

      # If ANY step fails, the pipeline stops and GitHub notifies you!`}
            />

            <Callout type="tip">
              After pushing this file, go to your GitHub repo → click the <strong>Actions</strong> tab → watch your pipeline run in real time! Green checkmark = success ✅. Red X = something failed ❌ and you'll see exactly which step and why.
            </Callout>
          </Section>

          {/* 6. GitHub Actions */}
          <Section id="github-actions" title="GitHub Actions Deep Dive 🐙">
            <p>
              GitHub Actions uses <strong className="text-slate-800">YAML</strong> files to define pipelines. Let's understand the key concepts:
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm my-5">
              <table className="w-full text-xs sm:text-sm min-w-[420px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">Term</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">What it means</th>
                    <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-left font-semibold">Real-world analogy</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Workflow",  "The entire pipeline (the .yml file)",               "A recipe book"],
                    ["Event",    "What triggers the pipeline (push, PR, schedule)",    "A kitchen timer going off"],
                    ["Job",      "A group of steps that run on one machine",           "One chef's assigned task"],
                    ["Step",     "A single action or command",                         "One line of the recipe"],
                    ["Action",   "A reusable, pre-built step (uses: ...)",             "A kitchen appliance"],
                    ["Runner",   "The virtual machine that runs the pipeline",         "The kitchen itself"],
                    ["Secret",   "Encrypted variables (API keys, passwords)",          "A locked spice cabinet"],
                    ["Artifact", "Files saved from the pipeline (build output)",       "The finished dish"],
                  ].map(([term, meaning, analogy], i) => (
                    <tr key={term} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 font-mono text-xs text-[#238636] font-bold">{term}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-slate-600">{meaning}</td>
                      <td className="px-3 sm:px-4 py-2 sm:py-2.5 text-slate-400 italic text-xs">{analogy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>Here's a more advanced pipeline with multiple jobs running in parallel:</p>
            <CodeBlock
              language="yaml"
              filename=".github/workflows/full-pipeline.yml"
              code={`name: Full CI/CD Pipeline

on:
  push:
    branches: [ main ]

jobs:

  # Job 1: Run tests (runs first)
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm test

  # Job 2: Check code quality (runs in PARALLEL with 'test')
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lint     # Check code style / formatting

  # Job 3: Deploy (runs AFTER test AND lint both pass)
  deploy:
    runs-on: ubuntu-latest
    needs: [test, lint]       # ← Wait for both jobs above to succeed
    if: github.ref == 'refs/heads/main'  # Only deploy from main branch
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to production
        run: |
          echo "All tests passed! Deploying to production..."
          # Your deploy script goes here
          # e.g., SSH to server, push to Heroku, deploy to AWS, etc.
        env:
          DEPLOY_KEY: \${{ secrets.DEPLOY_KEY }}  # Use GitHub Secrets for passwords`}
            />

            <Callout type="warning">
              <strong>Never hardcode passwords, API keys, or tokens in your YAML files!</strong> Anyone can see your repository. Always use <strong>GitHub Secrets</strong> (Settings → Secrets and variables → Actions) and reference them as <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">{`\${{ secrets.MY_SECRET }}`}</code>.
            </Callout>
          </Section>

          {/* 7. Docker in CI/CD */}
          <Section id="docker-in-ci-cd" title="Docker in CI/CD 🐳">
            <p>
              Docker makes your CI/CD pipeline <strong className="text-slate-800">consistent and reproducible</strong>. The same Docker container runs locally, in CI, and in production — eliminating the dreaded "it works on my machine" problem.
            </p>

            <CodeBlock
              language="dockerfile"
              filename="Dockerfile"
              code={`# Step 1: Start with a Node.js base image
FROM node:20-alpine

# Step 2: Set the working directory inside the container
WORKDIR /app

# Step 3: Copy package files and install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Step 4: Copy the rest of the application code
COPY . .

# Step 5: Build the application
RUN npm run build

# Step 6: Tell Docker which port your app uses
EXPOSE 3000

# Step 7: Start the application
CMD ["node", "dist/index.js"]`}
            />

            <p>Now add a step to your GitHub Actions pipeline to build and push the Docker image:</p>
            <CodeBlock
              language="yaml"
              filename=".github/workflows/docker-pipeline.yml"
              code={`name: Build and Push Docker Image

on:
  push:
    branches: [ main ]

jobs:
  docker:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      # Log in to Docker Hub
      - name: Login to Docker Hub
        uses: docker/login-action@v3
        with:
          username: \${{ secrets.DOCKERHUB_USERNAME }}
          password: \${{ secrets.DOCKERHUB_TOKEN }}

      # Build the Docker image and push it to Docker Hub
      - name: Build and push Docker image
        uses: docker/build-push-action@v5
        with:
          context: .
          push: true
          tags: |
            yourusername/myapp:latest
            yourusername/myapp:\${{ github.sha }}   # Tag with commit hash too`}
            />

            <Callout type="info">
              Tagging images with the Git commit SHA (<code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">github.sha</code>) is a best practice. If something breaks in production, you can trace it back to the exact commit that caused it — and roll back to the previous image instantly.
            </Callout>
          </Section>

          {/* 8. Popular Tools */}
          <Section id="popular-tools" title="Popular CI/CD Tools 🛠️">
            <p>
              Plenty of tools can run your pipelines. Here are the most widely used:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-5">
              <ToolCard
                emoji="🐙"
                name="GitHub Actions"
                tagline="Built into GitHub — free to start"
                bestFor="Open source projects, GitHub repos, beginners"
                color="border-slate-800"
              />
              <ToolCard
                emoji="🦊"
                name="GitLab CI/CD"
                tagline="Built into GitLab — powerful & flexible"
                bestFor="Self-hosted teams, enterprise, complex pipelines"
                color="border-orange-500"
              />
              <ToolCard
                emoji="🔵"
                name="Jenkins"
                tagline="The veteran — massively customizable"
                bestFor="Large enterprises, complex multi-team pipelines"
                color="border-blue-600"
              />
              <ToolCard
                emoji="⭕"
                name="CircleCI"
                tagline="Fast, Docker-native CI/CD"
                bestFor="Startups that need speed and Docker support"
                color="border-green-500"
              />
              <ToolCard
                emoji="🔺"
                name="AWS CodePipeline"
                tagline="Tightly integrated with AWS services"
                bestFor="Teams already on AWS infrastructure"
                color="border-yellow-500"
              />
              <ToolCard
                emoji="▲"
                name="Vercel / Netlify"
                tagline="Zero-config CI/CD for frontend apps"
                bestFor="React, Next.js, Vue apps — instant deploy on push"
                color="border-purple-500"
              />
            </div>

            <Callout type="tip">
              <strong>Which tool should you start with?</strong> If your code is already on GitHub, start with <strong>GitHub Actions</strong> — it's free, requires zero setup, and integrates perfectly with your existing workflow. You can always switch later.
            </Callout>
          </Section>

          {/* 9. Best Practices */}
          <Section id="best-practices" title="CI/CD Best Practices ✅">
            <p>
              Follow these principles and your pipelines will be fast, reliable, and maintainable:
            </p>

            <div className="my-5 space-y-3">
              {[
                { icon: <Clock />,       title: "Keep pipelines fast (under 10 minutes)",   desc: "Long pipelines kill developer productivity. Parallelize jobs, cache dependencies, and split large test suites. If CI takes 30 minutes, developers stop running it." },
                { icon: <GitBranch />,   title: "Commit small, commit often",               desc: "Push small changes daily rather than giant changes weekly. Smaller changes are easier to test, review, and roll back if something goes wrong." },
                { icon: <Shield />,      title: "Never store secrets in code",               desc: "Use environment variables and secret managers (GitHub Secrets, AWS SSM, HashiCorp Vault). Exposed keys in git repos are a massive security risk." },
                { icon: <TestTube />,    title: "Test at every stage",                       desc: "Unit tests → integration tests → end-to-end tests → security scans. Each layer catches different bugs. More tests = more confidence." },
                { icon: <RefreshCw />,   title: "Make rollbacks easy",                       desc: "Always be able to deploy the previous version instantly. Tag Docker images with commit SHAs. Keep previous deployments available. When something breaks at 2am, rollback in 30 seconds." },
                { icon: <AlertCircle />, title: "Monitor and alert",                         desc: "Set up notifications (Slack, email, PagerDuty) for pipeline failures. Add monitoring to production (Datadog, Sentry). Know about problems before users do." },
                { icon: <Settings />,    title: "Treat infrastructure as code",              desc: "Store your pipeline YAML, Dockerfiles, and deployment configs in Git alongside your application code. Version control everything." },
                { icon: <Cloud />,       title: "Use staging environments",                  desc: "Always test in an environment identical to production before going live. Never deploy directly from dev to production — always go through staging first." },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex gap-3 bg-white border border-slate-200 rounded-xl p-3 sm:p-4 shadow-sm">
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-50 text-[#238636] flex items-center justify-center flex-shrink-0 mt-0.5 [&>svg]:w-3.5 [&>svg]:h-3.5 sm:[&>svg]:w-4 sm:[&>svg]:h-4">
                    {icon}
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-slate-800 mb-0.5">{title}</h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Did You Know */}
          <div className="bg-emerald-50 border border-[#238636] rounded-2xl p-4 sm:p-6 mb-10 sm:mb-12">
            <h3 className="text-sm sm:text-base font-bold text-emerald-900 mb-3 sm:mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#238636]" />
              Fun CI/CD Facts 🚀
            </h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {[
                "Amazon deploys code to production every 11.7 seconds on average. That's over 7,000 deployments per day — all automated with CI/CD.",
                "Netflix has a system called 'Chaos Monkey' that randomly kills production servers to test that their CI/CD pipeline and infrastructure can recover automatically.",
                "The term 'Continuous Integration' was coined by Grady Booch in 1991, but became mainstream when Martin Fowler popularized it in 2000.",
                "GitHub Actions was launched in 2019 and quickly became the most popular CI/CD platform, with over 50,000 actions available in the GitHub Marketplace.",
                "Without CI/CD, the average software team takes 2-4 weeks to go from a committed feature to production. With CI/CD, that shrinks to hours or even minutes.",
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-sm text-emerald-800">
                  <span className="text-[#238636] mt-0.5 flex-shrink-0">⚡</span>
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
                "✅ What CI/CD is and the real problem it solves",
                "✅ The difference between CI, Continuous Delivery, and Continuous Deployment",
                "✅ How a CI/CD pipeline works — all 6 stages explained",
                "✅ How to write your first GitHub Actions pipeline (.yml file)",
                "✅ How jobs, steps, events, runners, and secrets work",
                "✅ How to build and push Docker images in a pipeline",
                "✅ The 6 most popular CI/CD tools and when to use each",
                "✅ 8 CI/CD best practices used by top engineering teams",
              ].map((item) => (
                <p key={item} className="text-xs sm:text-sm text-slate-600">{item}</p>
              ))}
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="flex justify-between items-center pt-5 sm:pt-6 border-t border-slate-200 mb-10 sm:mb-12">
            <button
              onClick={() => navigate("/cicd-home")}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-600 font-medium hover:bg-slate-50 hover:shadow-sm transition-all"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              CI/CD HOME
            </button>
            <span className="text-xs text-slate-400 font-medium">1 / 8</span>
            <button
              onClick={() => navigate("/what-is-ci")}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#238636] text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-[#2ea043] shadow-md shadow-green-100 transition-all"
            >
              What is CI
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* CTA Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-[#238636]" />
                </div>
                <h3 className="font-black text-slate-800 text-sm sm:text-base">Pipeline Playground</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5 leading-relaxed">
                Build and test CI/CD pipelines in our interactive sandbox — no GitHub account needed to get started.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#238636] hover:bg-[#2ea043] text-white rounded-xl text-xs sm:text-sm font-bold transition-all">
                Open Pipeline Sandbox
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Book className="w-4 h-4 sm:w-5 sm:h-5 text-[#238636]" />
                </div>
                <h3 className="font-black text-slate-800 text-sm sm:text-base">Interview Prep</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5 leading-relaxed">
                50+ CI/CD interview questions covering pipelines, GitHub Actions, Docker, deployment strategies, and DevOps culture.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#238636] hover:bg-[#2ea043] text-white rounded-xl text-xs sm:text-sm font-bold transition-all">
                Start Interview Prep
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-8 sm:mt-10">
            W3Dev Tutorials · Learn to Code, Better. 🚀
          </p>
        </div>
      </main>

      <style>{`
        @media (min-width: 480px) {
          .xs\\:inline  { display: inline;  }
          .xs\\:hidden  { display: none;    }
        }
        code, pre { font-family: 'JetBrains Mono','Fira Code','Consolas',monospace; }
        pre  { margin: 0; }
        html { scroll-behavior: smooth; }
        aside::-webkit-scrollbar       { width: 4px; }
        aside::-webkit-scrollbar-thumb { background: #238636; border-radius: 99px; }
      `}</style>
    </div>
  );
};

export default CICDIntroPage;