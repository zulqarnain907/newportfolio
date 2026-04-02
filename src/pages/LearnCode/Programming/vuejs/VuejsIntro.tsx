import { useState, useEffect, useRef } from "react";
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
  Zap,
  Layers,
  RefreshCw,
  ArrowRight,
  ExternalLink,
  Star,
  Terminal,
  Globe,
  Code2,
  CheckCircle2,
  Info,
  Lightbulb,
  AlertTriangle,
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────
interface SidebarSection {
  title: string;
  items: string[];
}

// ─── Sidebar data ───────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Vue Tutorial",
    items: [
      "Vue HOME",
      "Vue Introduction",
      "Vue Directives",
      "Vue v-bind",
      "Vue v-if / v-show",
      "Vue v-for",
      "Vue Events",
      "Vue Forms",
      "Vue Computed",
      "Vue Watchers",
      "Vue Methods",
      "Vue CSS Binding",
      "Vue Animations",
      "Vue Templates",
    ],
  },
  {
    title: "Vue Components",
    items: [
      "Components Intro",
      "Component Props",
      "Component Emits",
      "Component Slots",
      "Component Provide/Inject",
      "Dynamic Components",
      "Async Components",
    ],
  },
  {
    title: "Vue Router",
    items: [
      "Router Intro",
      "Router Dynamic",
      "Router Redirect",
      "Router Guards",
      "Router Meta",
      "Nested Routes",
    ],
  },
  {
    title: "Pinia / Vuex",
    items: [
      "Pinia Intro",
      "Pinia State",
      "Pinia Getters",
      "Pinia Actions",
      "Vuex (Legacy)",
    ],
  },
  {
    title: "Composition API",
    items: [
      "Setup Function",
      "Reactive & Ref",
      "Lifecycle Hooks",
      "Composables",
      "Script Setup",
    ],
  },
  {
    title: "Vue Build Tools",
    items: ["Vite Setup", "Vue CLI", "SFC (.vue files)", "TypeScript + Vue"],
  },
];

// ─── CodeBlock ──────────────────────────────────────────────────────────────
const CodeBlock = ({
  code,
  language = "vue",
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

  const langColors: Record<string, string> = {
    vue: "text-emerald-400",
    html: "text-orange-400",
    bash: "text-sky-400",
    javascript: "text-yellow-400",
    js: "text-yellow-400",
  };

  return (
    <div className="my-6 rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-white">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1e2433] border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-2 ml-2">
            <span className={`text-xs font-bold font-mono uppercase tracking-widest ${langColors[language] ?? "text-slate-400"}`}>
              {language}
            </span>
            {filename && (
              <>
                <span className="text-slate-600">·</span>
                <span className="text-xs text-slate-400 font-mono">{filename}</span>
              </>
            )}
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2.5 py-1.5 rounded-lg hover:bg-slate-700"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          <span>{copied ? "Copied!" : "Copy"}</span>
        </button>
      </div>

      {/* Code */}
      <div className="bg-[#13192a] px-6 py-5 overflow-x-auto">
        <pre className="text-sm font-mono leading-7">
          <code className="text-slate-200 whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Try it bar */}
      <div className="flex items-center justify-between bg-slate-50 border-t border-slate-200 px-4 py-2.5">
        <span className="text-xs text-slate-400 italic">
          Click "Try it" to run this code live
        </span>
        <button className="flex items-center gap-2 text-xs font-semibold bg-[#41b883] hover:bg-[#33a06f] text-white px-4 py-1.5 rounded-lg transition-all shadow-sm hover:shadow-md active:scale-95">
          <Play className="w-3.5 h-3.5" />
          Try it Yourself »
        </button>
      </div>
    </div>
  );
};

// ─── Callout ────────────────────────────────────────────────────────────────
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
    note:    { bg: "bg-[#fffde7]", border: "border-[#f9a825]", icon: <Lightbulb className="w-4 h-4" />, color: "text-amber-700",  label: "Note"    },
    tip:     { bg: "bg-[#e8f5e9]", border: "border-[#41b883]", icon: <CheckCircle2 className="w-4 h-4" />, color: "text-emerald-700", label: "Tip" },
    warning: { bg: "bg-[#fff3e0]", border: "border-[#ef6c00]", icon: <AlertTriangle className="w-4 h-4" />, color: "text-orange-700", label: "Warning" },
    info:    { bg: "bg-[#e3f2fd]", border: "border-[#1976d2]", icon: <Info className="w-4 h-4" />, color: "text-blue-700",  label: "Info"    },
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

// ─── Section ────────────────────────────────────────────────────────────────
const Section = ({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section id={id} className="mb-12 scroll-mt-24">
    <h2 className="text-2xl font-black mb-4 text-slate-900 flex items-center gap-3">
      <span className="w-1.5 h-8 rounded-full bg-[#41b883] flex-shrink-0" />
      {title}
    </h2>
    <div className="text-slate-600 leading-8 text-[0.95rem]">{children}</div>
  </section>
);

// ─── Sidebar component ──────────────────────────────────────────────────────
const Sidebar = ({
  sections,
  isOpen,
  onClose,
  activeItem,
  onItemClick,
}: {
  sections: SidebarSection[];
  isOpen: boolean;
  onClose: () => void;
  activeItem: string;
  onItemClick: (item: string) => void;
}) => (
  <aside
    className={`
      fixed top-0 left-0 h-full w-64 bg-white z-40 overflow-y-auto shadow-2xl
      transition-transform duration-300 ease-in-out
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
      lg:translate-x-0 lg:shadow-none lg:border-r lg:border-slate-200
    `}
    style={{ paddingTop: "5rem", paddingBottom: "2rem" }}
  >
    {/* Header */}
    <div className="px-5 pb-4 mb-2 border-b border-slate-100">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-[#41b883] flex items-center justify-center">
          <span className="text-white font-black text-xs">V</span>
        </div>
        <div>
          <p className="text-xs font-black text-slate-800 uppercase tracking-wide">Vue.js</p>
          <p className="text-xs text-slate-400">Tutorial</p>
        </div>
      </div>
    </div>

    {/* Close btn (mobile) */}
    <button
      onClick={onClose}
      className="absolute top-5 right-4 lg:hidden p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
    >
      <X className="w-4 h-4" />
    </button>

    {sections.map((sec) => (
      <div key={sec.title} className="mb-2">
        <p className="px-5 pt-4 pb-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400">
          {sec.title}
        </p>
        <ul>
          {sec.items.map((item) => (
            <li key={item}>
              <button
                onClick={() => {
                  onItemClick(item);
                  onClose();
                }}
                className={`
                  w-full text-left px-5 py-2 text-sm flex items-center gap-2.5 transition-all duration-150 group
                  ${
                    activeItem === item
                      ? "bg-[#41b883] text-white font-semibold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:pl-6"
                  }
                `}
              >
                <ChevronRight
                  className={`w-3 h-3 flex-shrink-0 transition-all duration-200
                  ${activeItem === item ? "opacity-100 rotate-90" : "opacity-0 group-hover:opacity-60"}`}
                />
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </aside>
);

// ─── Feature pill ────────────────────────────────────────────────────────────
const FeaturePill = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3.5 py-1.5 text-sm text-slate-600 shadow-sm hover:shadow-md hover:border-[#41b883] hover:text-[#41b883] transition-all cursor-default">
    <span className="text-[#41b883]">{icon}</span>
    {label}
  </div>
);

// ─── Stat card ───────────────────────────────────────────────────────────────
const StatCard = ({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color: string;
}) => (
  <div className="flex-1 min-w-[100px] bg-white border border-slate-200 rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
    <p className={`text-2xl font-black ${color}`}>{value}</p>
    <p className="text-xs text-slate-500 mt-1 leading-snug">{label}</p>
  </div>
);

// ─── Main Page ───────────────────────────────────────────────────────────────
const VueJsIntroduction = () => {
  const [activeItem, setActiveItem] = useState("Vue Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const mainRef = useRef<HTMLDivElement>(null);

  // Reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setReadProgress(total > 0 ? Math.round((scrolled / total) * 100) : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const tocItems = [
    "What is Vue.js?",
    "Why Use Vue?",
    "Installation",
    "Hello World",
    "Reactive Data",
    "Directives",
    "Components",
    "Vue vs React vs Angular",
  ];

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif" }}>

      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-slate-200">
        <div
          className="h-full bg-gradient-to-r from-[#41b883] to-[#34495e] transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        sections={sidebarSections}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={setActiveItem}
      />

      {/* Mobile FAB */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-6 right-6 lg:hidden z-50 flex items-center gap-2 px-4 py-3 bg-[#41b883] text-white rounded-2xl shadow-xl hover:bg-[#33a06f] active:scale-95 transition-all"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        <span className="text-xs font-bold">Menu</span>
      </button>

      {/* Main */}
      <main ref={mainRef} className="lg:ml-64 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12">

          {/* Breadcrumb */}
          <nav className="flex items-center flex-wrap gap-1.5 text-xs text-slate-400 mb-6" aria-label="Breadcrumb">
            <Home className="w-3.5 h-3.5" />
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#41b883] cursor-pointer transition-colors">Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#41b883] cursor-pointer transition-colors">Vue.js</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-700 font-semibold">Introduction</span>
          </nav>

          {/* Top nav */}
          <div className="flex justify-between items-center mb-8">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:shadow-sm font-medium transition-all">
              <ChevronLeft className="w-4 h-4" />
              Vue HOME
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#41b883] text-white rounded-xl text-sm font-semibold hover:bg-[#33a06f] shadow-md shadow-emerald-100 transition-all">
              Next Topic
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* ═══ Hero Banner ═══════════════════════════════════════════════════ */}
          <div className="relative bg-gradient-to-br from-[#0d2b1f] via-[#113a2a] to-[#1a4a35] rounded-3xl p-8 sm:p-10 mb-10 overflow-hidden shadow-2xl">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#41b883]/10 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-48 h-48 rounded-full bg-[#34495e]/20 translate-y-1/2 pointer-events-none" />

            {/* Vue logo badge */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-[#41b883] flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-xl">V</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest font-bold text-emerald-400">Tutorial</span>
                <span className="block text-xs text-slate-400">Vue 3 · Composition API</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-3 leading-tight">
              Vue.js{" "}
              <span className="text-[#41b883]">Introduction</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
              Vue.js is a progressive JavaScript framework for building user interfaces. Designed to be incrementally adoptable, it's powerful enough for sophisticated single-page applications.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 mb-7">
              <FeaturePill icon={<Zap className="w-3.5 h-3.5" />} label="Reactive" />
              <FeaturePill icon={<Layers className="w-3.5 h-3.5" />} label="Component-Based" />
              <FeaturePill icon={<RefreshCw className="w-3.5 h-3.5" />} label="Two-Way Binding" />
              <FeaturePill icon={<Globe className="w-3.5 h-3.5" />} label="Virtual DOM" />
              <FeaturePill icon={<Star className="w-3.5 h-3.5" />} label="Open Source" />
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-3">
              <StatCard value="4.6M+" label="Weekly npm downloads" color="text-[#41b883]" />
              <StatCard value="46k+"  label="GitHub Stars"         color="text-yellow-500" />
              <StatCard value="v3.5"  label="Latest Version"       color="text-sky-500"   />
              <StatCard value="2014"  label="Created by Evan You"  color="text-purple-500"/>
            </div>
          </div>

          {/* TOC */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-10 shadow-sm">
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">On This Page</p>
            <div className="flex flex-wrap gap-2">
              {tocItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="text-xs text-slate-500 hover:text-[#41b883] hover:bg-emerald-50 border border-slate-200 hover:border-[#41b883] rounded-full px-3 py-1.5 transition-all font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* ═══ Note banner ═══════════════════════════════════════════════════ */}
          <div className="bg-[#fffde7] border-l-4 border-[#f9a825] p-4 rounded-r-xl mb-10 flex gap-3">
            <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              <strong>Note:</strong> This page contains code examples. They are explained in more detail in the following chapters.
            </p>
          </div>

          {/* ════════════════════════════════════════════════════════════════
              SECTIONS
          ════════════════════════════════════════════════════════════════ */}

          <Section id="what-is-vue-js" title="What is Vue.js?">
            <p>
              Vue.js (pronounced like <em>"view"</em>) is a{" "}
              <strong className="text-slate-800">progressive JavaScript framework</strong> for building user interfaces and single-page applications. It was created by{" "}
              <strong className="text-slate-800">Evan You</strong> in 2014 after working at Google with AngularJS.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 my-6">
              {[
                { emoji: "🏗️", color: "border-orange-400 bg-orange-50", title: "HTML", desc: "Defines the structure and content of web pages" },
                { emoji: "🎨", color: "border-blue-400 bg-blue-50",   title: "CSS",  desc: "Controls the layout and visual styling"          },
                { emoji: "⚡", color: "border-[#41b883] bg-emerald-50", title: "Vue.js", desc: "Powers dynamic behavior and interactivity"   },
              ].map((c) => (
                <div key={c.title} className={`border-l-4 rounded-r-xl p-4 ${c.color}`}>
                  <span className="text-2xl mb-2 block">{c.emoji}</span>
                  <h3 className="font-black text-slate-800 mb-1">{c.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>

            <Callout type="tip">
              Vue can be used as a simple{" "}
              <code className="bg-white border border-slate-200 px-1.5 py-0.5 rounded font-mono text-xs">{"<script>"}</code>{" "}
              tag with zero build step, or scaled up to a full SPA with Vite + Vue Router + Pinia.
            </Callout>
          </Section>

          <Section id="why-use-vue" title="Why Use Vue?">
            <p>
              Vue strikes a balance between Angular's structure and React's simplicity. Here's why developers love it:
            </p>

            <div className="grid sm:grid-cols-2 gap-4 my-5">
              {[
                { icon: <Zap />,     title: "Gentle Learning Curve",    desc: "Easy to pick up if you know HTML, CSS, and basic JS."       },
                { icon: <Layers />,  title: "Component Architecture",   desc: "Build encapsulated, reusable UI pieces."                    },
                { icon: <RefreshCw />, title: "Reactive System",        desc: "DOM updates automatically when data changes."               },
                { icon: <Code2 />,   title: "Single File Components",   desc: "HTML, CSS, and JS together in one clean .vue file."         },
                { icon: <Terminal />, title: "Excellent Tooling",       desc: "Vite dev server, Vue DevTools, TypeScript support."         },
                { icon: <Globe />,   title: "Flexible & Scalable",      desc: "From small widgets to enterprise-scale applications."       },
              ].map((card) => (
                <div
                  key={card.title}
                  className="flex gap-3 bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span className="w-9 h-9 rounded-lg bg-emerald-50 text-[#41b883] flex items-center justify-center flex-shrink-0 [&>svg]:w-4 [&>svg]:h-4">
                    {card.icon}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 mb-0.5">{card.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="installation" title="Installation">
            <p>There are three ways to get started with Vue:</p>

            <h3 className="text-lg font-bold text-slate-800 mt-5 mb-2">1. CDN (no build step)</h3>
            <p className="mb-1">Add this script tag to any HTML file:</p>
            <CodeBlock
              language="html"
              filename="index.html"
              code={`<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>`}
            />

            <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">2. Vite (recommended for projects)</h3>
            <CodeBlock
              language="bash"
              code={`npm create vue@latest my-app
cd my-app
npm install
npm run dev`}
            />

            <h3 className="text-lg font-bold text-slate-800 mt-6 mb-2">3. Vue CLI (legacy)</h3>
            <CodeBlock
              language="bash"
              code={`npm install -g @vue/cli
vue create my-app
cd my-app
npm run serve`}
            />

            <Callout type="info">
              <strong>Vite</strong> is the officially recommended build tool for new Vue 3 projects. It provides instant server start and lightning-fast HMR (Hot Module Replacement).
            </Callout>
          </Section>

          <Section id="hello-world" title="Hello World">
            <p>
              The simplest possible Vue app using the{" "}
              <strong className="text-slate-800">Options API</strong>:
            </p>
            <CodeBlock
              language="vue"
              filename="App.vue"
              code={`<template>
  <div>
    <h1>{{ message }}</h1>
    <button @click="greet">Click Me</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      message: "Hello, Vue! 👋",
    };
  },
  methods: {
    greet() {
      this.message = "You clicked the button!";
    },
  },
};
</script>

<style scoped>
h1 { color: #41b883; }
button { background: #41b883; color: white; padding: 8px 16px; border: none; border-radius: 8px; cursor: pointer; }
</style>`}
            />

            <p className="mt-4">Same example using the modern <strong className="text-slate-800">Composition API + Script Setup</strong>:</p>
            <CodeBlock
              language="vue"
              filename="App.vue"
              code={`<template>
  <div>
    <h1>{{ message }}</h1>
    <button @click="greet">Click Me</button>
  </div>
</template>

<script setup>
import { ref } from "vue";

const message = ref("Hello, Vue! 👋");

function greet() {
  message.value = "You clicked the button!";
}
</script>`}
            />
            <Callout type="tip">
              <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">{"<script setup>"}</code> is the recommended syntax in Vue 3 — less boilerplate, better TypeScript support, and slightly better performance.
            </Callout>
          </Section>

          <Section id="reactive-data" title="Reactive Data">
            <p>Vue's reactivity system automatically tracks dependencies and updates the DOM when data changes.</p>

            <CodeBlock
              language="vue"
              filename="Counter.vue"
              code={`<template>
  <div class="counter">
    <p>Count: <strong>{{ count }}</strong></p>
    <p>Doubled: <strong>{{ doubled }}</strong></p>

    <button @click="count++">Increment</button>
    <button @click="count--">Decrement</button>
    <button @click="count = 0">Reset</button>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// ref() for primitives
const count = ref(0);

// computed() auto-updates when count changes
const doubled = computed(() => count.value * 2);
</script>`}
            />

            <div className="bg-white border border-slate-200 rounded-xl p-5 mt-5 shadow-sm">
              <h4 className="font-bold text-slate-800 text-sm mb-3">Key Reactivity Primitives</h4>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { api: "ref()",      use: "Primitive values (string, number, boolean)" },
                  { api: "reactive()", use: "Objects and arrays"                         },
                  { api: "computed()", use: "Derived/calculated values"                  },
                ].map((r) => (
                  <div key={r.api} className="bg-slate-50 rounded-lg p-3">
                    <code className="text-xs font-bold text-[#41b883] font-mono">{r.api}</code>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{r.use}</p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section id="directives" title="Directives">
            <p>
              Vue directives are special <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs">v-</code> prefixed attributes that tell Vue to do something with the DOM element.
            </p>

            <CodeBlock
              language="vue"
              filename="Directives.vue"
              code={`<template>
  <div>
    <!-- v-bind: bind an attribute dynamically -->
    <img :src="imageUrl" :alt="imageAlt" />

    <!-- v-if / v-else: conditional rendering -->
    <p v-if="isLoggedIn">Welcome back, {{ username }}!</p>
    <p v-else>Please log in.</p>

    <!-- v-for: list rendering -->
    <ul>
      <li v-for="item in items" :key="item.id">
        {{ item.name }}
      </li>
    </ul>

    <!-- v-model: two-way binding -->
    <input v-model="searchQuery" placeholder="Search..." />
    <p>You typed: {{ searchQuery }}</p>

    <!-- v-on / @: event handling -->
    <button @click="handleClick">Click me</button>
    <button @mouseover="handleHover">Hover me</button>
  </div>
</template>`}
            />

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mt-5">
              <table className="w-full text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Directive</th>
                    <th className="px-4 py-3 text-left font-semibold">Shorthand</th>
                    <th className="px-4 py-3 text-left font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["v-bind",  ":",         "Bind HTML attribute to data"],
                    ["v-on",    "@",         "Listen to DOM events"],
                    ["v-model", "—",         "Two-way data binding"],
                    ["v-if",    "—",         "Conditionally render element"],
                    ["v-show",  "—",         "Toggle CSS display property"],
                    ["v-for",   "—",         "Render list of items"],
                    ["v-slot",  "#",         "Named / scoped slots"],
                  ].map(([dir, short, purpose], i) => (
                    <tr key={dir} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-4 py-2.5 font-mono text-xs text-[#41b883] font-bold">{dir}</td>
                      <td className="px-4 py-2.5 font-mono text-xs text-slate-400">{short}</td>
                      <td className="px-4 py-2.5 text-slate-600">{purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="components" title="Components">
            <p>
              Vue apps are built from <strong className="text-slate-800">components</strong> — self-contained, reusable pieces of UI with their own template, logic, and styles.
            </p>

            <CodeBlock
              language="vue"
              filename="UserCard.vue"
              code={`<!-- Child component: UserCard.vue -->
<template>
  <div class="card">
    <img :src="avatar" :alt="name" />
    <h2>{{ name }}</h2>
    <p>{{ bio }}</p>
    <button @click="$emit('follow', name)">Follow</button>
  </div>
</template>

<script setup>
defineProps({
  name:   { type: String, required: true },
  avatar: { type: String, required: true },
  bio:    { type: String, default: "No bio yet." },
});

defineEmits(["follow"]);
</script>`}
            />
            <CodeBlock
              language="vue"
              filename="App.vue"
              code={`<!-- Parent component: App.vue -->
<template>
  <UserCard
    name="Evan You"
    avatar="https://example.com/avatar.jpg"
    bio="Creator of Vue.js"
    @follow="onFollow"
  />
</template>

<script setup>
import UserCard from "./UserCard.vue";

function onFollow(name) {
  console.log(\`Now following \${name}\`);
}
</script>`}
            />
          </Section>

          <Section id="vue-vs-react-vs-angular" title="Vue vs React vs Angular">
            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
              <table className="w-full text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Feature</th>
                    <th className="px-4 py-3 text-center font-semibold text-[#41b883]">Vue</th>
                    <th className="px-4 py-3 text-center font-semibold text-sky-400">React</th>
                    <th className="px-4 py-3 text-center font-semibold text-red-400">Angular</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Type",           "Framework",   "Library",    "Full Framework"],
                    ["Learning Curve", "Low ⭐",      "Medium",     "High"],
                    ["Templating",     "HTML-based",  "JSX",        "HTML + Directives"],
                    ["State Mgmt",     "Pinia",       "Redux/Zustand", "NgRx / Services"],
                    ["TypeScript",     "Optional",    "Optional",   "Built-in"],
                    ["Maintained by",  "Evan You",    "Meta",       "Google"],
                    ["Bundle Size",    "~22 KB",      "~42 KB",     "~130 KB+"],
                  ].map(([feat, vue, react, ng], i) => (
                    <tr key={feat} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-4 py-2.5 font-medium text-slate-700">{feat}</td>
                      <td className="px-4 py-2.5 text-center text-[#41b883] font-semibold">{vue}</td>
                      <td className="px-4 py-2.5 text-center text-slate-500">{react}</td>
                      <td className="px-4 py-2.5 text-center text-slate-500">{ng}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* ═══ Did You Know ═══════════════════════════════════════════════ */}
          <div className="bg-[#e8f5e9] border border-[#41b883] rounded-2xl p-6 mb-12">
            <h3 className="text-base font-bold text-emerald-800 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#41b883]" />
              Did You Know?
            </h3>
            <ul className="space-y-3">
              {[
                "Vue is used by Alibaba, GitLab, Grammarly, Adobe, and many other large companies.",
                "Evan You initially built Vue as a personal project to extract the parts he liked most from AngularJS.",
                "Vue 3 introduced the Composition API, Fragments, Teleport, and a 41% smaller bundle than Vue 2.",
                "The Vue mascot is a green square logo — the color (#41b883) is officially called 'Vue Green'.",
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2.5 text-sm text-emerald-800">
                  <span className="text-[#41b883] mt-0.5 flex-shrink-0">✓</span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          {/* ═══ Bottom Nav ════════════════════════════════════════════════ */}
          <div className="flex justify-between items-center pt-6 border-t border-slate-200 mb-12">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 font-medium hover:bg-slate-50 hover:shadow-sm transition-all">
              <ChevronLeft className="w-4 h-4" />
              Vue HOME
            </button>
            <span className="text-xs text-slate-400 font-medium">1 / 14</span>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-[#41b883] text-white rounded-xl text-sm font-bold hover:bg-[#33a06f] shadow-md shadow-emerald-100 transition-all">
              Vue Directives
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* ═══ CTA Cards ════════════════════════════════════════════════ */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Play className="w-5 h-5 text-[#41b883]" />
                </div>
                <h3 className="font-black text-slate-800 text-base">Test Yourself</h3>
              </div>
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                Practice with our interactive Vue compiler — write, run, and see results instantly.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#41b883] hover:bg-[#33a06f] text-white rounded-xl text-sm font-bold transition-all shadow-sm hover:shadow-md">
                Open Vue Compiler
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Book className="w-5 h-5 text-[#41b883]" />
                </div>
                <h3 className="font-black text-slate-800 text-base">Interview Prep</h3>
              </div>
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                50+ curated Vue.js interview questions with detailed answers for all levels.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#41b883] hover:bg-[#33a06f] text-white rounded-xl text-sm font-bold transition-all shadow-sm hover:shadow-md">
                Start Interview Prep
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-10">
            W3Dev Tutorials · Learn to Code, Better.
          </p>
        </div>
      </main>

      <style>{`
        aside::-webkit-scrollbar { width: 4px; }
        aside::-webkit-scrollbar-track { background: transparent; }
        aside::-webkit-scrollbar-thumb { background: #41b883; border-radius: 99px; }
        code, pre { font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace; }
        pre { margin: 0; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
};

export default VueJsIntroduction;