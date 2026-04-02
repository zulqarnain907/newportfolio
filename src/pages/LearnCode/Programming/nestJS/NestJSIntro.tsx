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
  Layers,
  Shield,
  Zap,
  Code2,
  GitBranch,
  Package,
  Server,
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";

// ─── Sidebar data ─────────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "NestJS Tutorial",
    items: [
      "NestJS HOME",
      "NestJS Introduction",
      "NestJS Installation",
      "NestJS Architecture",
      "NestJS Controllers",
      "NestJS Providers",
      "NestJS Modules",
      "NestJS Middleware",
      "NestJS Pipes",
      "NestJS Guards",
      "NestJS Interceptors",
      "NestJS Exception Filters",
      "NestJS Decorators",
      "NestJS Config",
    ],
  },
  {
    title: "Database",
    items: [
      "TypeORM Integration",
      "Prisma Integration",
      "Mongoose / MongoDB",
      "Database Migrations",
      "Repository Pattern",
    ],
  },
  {
    title: "Authentication",
    items: [
      "JWT Auth",
      "Passport.js",
      "OAuth2 / Social Login",
      "Role-Based Guards",
      "Session Auth",
    ],
  },
  {
    title: "Advanced Topics",
    items: [
      "Microservices",
      "WebSockets",
      "GraphQL",
      "CQRS Pattern",
      "Task Scheduling",
      "File Uploads",
      "Caching",
      "Rate Limiting",
    ],
  },
  {
    title: "Testing",
    items: [
      "Unit Testing",
      "E2E Testing",
      "Test Utilities",
      "Mocking Providers",
    ],
  },
  {
    title: "Deployment",
    items: [
      "Docker Setup",
      "Environment Variables",
      "Swagger / OpenAPI",
      "Logging",
      "Health Checks",
    ],
  },
];

// ─── CodeBlock ────────────────────────────────────────────────────────────────
const CodeBlock = ({
  code,
  language = "typescript",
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
    typescript: "text-[#e4304f]",
    bash:       "text-sky-400",
    json:       "text-yellow-400",
    javascript: "text-yellow-300",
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

      {/* Code */}
      <div className="bg-[#0d0d1a] px-6 py-5 overflow-x-auto">
        <pre className="text-sm font-mono leading-7">
          <code className="text-slate-200 whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Try it */}
      <div className="flex items-center justify-between bg-[#111122] border-t border-slate-700 px-4 py-2.5">
        <span className="text-xs text-slate-500 italic">Run this in your NestJS project</span>
        <button className="flex items-center gap-2 text-xs font-semibold bg-[#e4304f] hover:bg-[#c5213e] text-white px-4 py-1.5 rounded-lg transition-all shadow-sm active:scale-95">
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
  <section id={id} className="mb-12 scroll-mt-24">
    <h2 className="text-2xl font-black mb-4 text-slate-900 flex items-center gap-3">
      <span className="w-1.5 h-8 rounded-full bg-[#e4304f] flex-shrink-0" />
      {title}
    </h2>
    <div className="text-slate-600 leading-8 text-[0.95rem]">{children}</div>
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
    <span className="w-9 h-9 rounded-lg bg-red-50 text-[#e4304f] flex items-center justify-center flex-shrink-0 [&>svg]:w-4 [&>svg]:h-4">
      {icon}
    </span>
    <div>
      <h4 className="text-sm font-bold text-slate-800 mb-0.5">{title}</h4>
      <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

// ─── Stat Card ────────────────────────────────────────────────────────────────
const StatCard = ({ value, label, color }: { value: string; label: string; color: string }) => (
  <div className="flex-1 min-w-[100px] bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-4 text-center">
    <p className={`text-2xl font-black ${color}`}>{value}</p>
    <p className="text-xs text-slate-300 mt-1 leading-snug">{label}</p>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
const NestJsIntro = () => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState("NestJS Introduction");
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
    "What is NestJS?",
    "Why Use NestJS?",
    "Installation",
    "Project Structure",
    "First Controller",
    "Providers & Services",
    "Modules",
    "NestJS vs Express",
  ];

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" }}>

      {/* Reading progress */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-slate-200">
        <div
          className="h-full bg-gradient-to-r from-[#e4304f] to-[#ff6b6b] transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Sidebar (uses your existing component) */}
      <Sidebar
        sections={sidebarSections}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeItem={activeItem}
        onItemClick={(item) => {
          setActiveItem(item);
          // navigate is already called inside Sidebar via useNavigate
        }}
        title="NestJS Tutorial"
        icon={<Server className="w-5 h-5 text-[#e4304f]" />}
        accentBgClass="bg-[#e4304f]"
        loading={false}
      />

      {/* Mobile FAB */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-6 right-6 lg:hidden z-50 flex items-center gap-2 px-4 py-3 bg-[#e4304f] text-white rounded-2xl shadow-xl hover:bg-[#c5213e] active:scale-95 transition-all"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        <span className="text-xs font-bold">Menu</span>
      </button>

      {/* Main content — offset by sidebar width on lg */}
      <main className="lg:ml-72 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12">

          {/* Breadcrumb */}
          <nav className="flex items-center flex-wrap gap-1.5 text-xs text-slate-400 mb-6">
            <Home className="w-3.5 h-3.5" />
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#e4304f] cursor-pointer transition-colors">Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-[#e4304f] cursor-pointer transition-colors">NestJS</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-700 font-semibold">Introduction</span>
          </nav>

          {/* Top prev/next */}
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={() => navigate("/nestjs-home")}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 hover:shadow-sm font-medium transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              NestJS HOME
            </button>
            <button
              onClick={() => navigate("/nestjs-installation")}
              className="flex items-center gap-2 px-4 py-2 bg-[#e4304f] text-white rounded-xl text-sm font-semibold hover:bg-[#c5213e] shadow-md shadow-red-100 transition-all"
            >
              Next Topic
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* ══════════ HERO BANNER ══════════ */}
          <div className="relative bg-gradient-to-br from-[#0a0a1a] via-[#1a0a14] to-[#2a0a18] rounded-3xl p-8 sm:p-10 mb-10 overflow-hidden shadow-2xl">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#e4304f]/10 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-1/3 w-52 h-52 rounded-full bg-[#e4304f]/5 translate-y-1/2 pointer-events-none" />
            <div className="absolute top-1/2 left-0 w-32 h-32 rounded-full bg-white/5 -translate-x-1/2 pointer-events-none" />

            {/* Badge */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-[#e4304f] flex items-center justify-center shadow-lg shadow-red-900/50">
                <span className="text-white font-black text-lg">N</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest font-bold text-[#e4304f]">Tutorial</span>
                <span className="block text-xs text-slate-400">NestJS · Node.js · TypeScript</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-3 leading-tight">
              NestJS{" "}
              <span className="text-[#e4304f]">Introduction</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
              NestJS is a progressive Node.js framework for building efficient, reliable, and scalable server-side applications — powered by TypeScript and inspired by Angular.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 mb-7">
              {[
                { icon: <Shield className="w-3.5 h-3.5" />, label: "TypeScript First" },
                { icon: <Layers className="w-3.5 h-3.5" />, label: "Modular Architecture" },
                { icon: <Zap className="w-3.5 h-3.5" />,    label: "Dependency Injection" },
                { icon: <GitBranch className="w-3.5 h-3.5" />, label: "Decorators" },
                { icon: <Package className="w-3.5 h-3.5" />,   label: "Built-in CLI" },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1.5 text-sm text-slate-200 hover:border-[#e4304f] hover:text-white transition-all cursor-default">
                  <span className="text-[#e4304f]">{icon}</span>
                  {label}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-3">
              <StatCard value="7M+"   label="Weekly npm downloads" color="text-[#e4304f]" />
              <StatCard value="67k+"  label="GitHub Stars"          color="text-yellow-400" />
              <StatCard value="v10"   label="Latest Version"        color="text-sky-400"   />
              <StatCard value="2017"  label="By Kamil Myśliwiec"    color="text-purple-400"/>
            </div>
          </div>

          {/* Note banner */}
          <div className="bg-[#fffde7] border-l-4 border-yellow-400 p-4 rounded-r-xl mb-8 flex gap-3">
            <Lightbulb className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-yellow-800 leading-relaxed">
              <strong>Note:</strong> This page contains code examples that are explained in more detail in later chapters. Basic knowledge of TypeScript is recommended.
            </p>
          </div>

          {/* TOC */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-10 shadow-sm">
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">On This Page</p>
            <div className="flex flex-wrap gap-2">
              {tocItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="text-xs text-slate-500 hover:text-[#e4304f] hover:bg-red-50 border border-slate-200 hover:border-[#e4304f] rounded-full px-3 py-1.5 transition-all font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* ══════════ SECTIONS ══════════ */}

          <Section id="what-is-nestjs" title="What is NestJS?">
            <p>
              NestJS is a <strong className="text-slate-800">framework for building Node.js server-side applications</strong>. It is built with TypeScript (but also supports pure JavaScript) and combines elements from Object-Oriented Programming, Functional Programming, and Functional Reactive Programming.
            </p>
            <p className="mt-3">
              Under the hood, NestJS uses <strong className="text-slate-800">Express</strong> by default (and can optionally be configured to use <strong className="text-slate-800">Fastify</strong>). It provides a level of abstraction above these common frameworks, but also exposes their APIs directly, giving developers the freedom to use the vast number of third-party modules available.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 my-6">
              {[
                { emoji: "🏗️", color: "border-orange-400 bg-orange-50", title: "Controller",  desc: "Handles incoming requests & returns responses" },
                { emoji: "⚙️", color: "border-blue-400 bg-blue-50",    title: "Provider",    desc: "Business logic, services, repositories, helpers" },
                { emoji: "📦", color: "border-red-400 bg-red-50",      title: "Module",      desc: "Groups related controllers and providers" },
              ].map((c) => (
                <div key={c.title} className={`border-l-4 rounded-r-xl p-4 ${c.color}`}>
                  <span className="text-2xl mb-2 block">{c.emoji}</span>
                  <h3 className="font-black text-slate-800 mb-1">{c.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>

            <Callout type="tip">
              NestJS is heavily inspired by <strong>Angular</strong>. If you've used Angular before, the module system, decorators, and dependency injection will feel very familiar.
            </Callout>
          </Section>

          <Section id="why-use-nestjs" title="Why Use NestJS?">
            <p>
              While Express is minimal and flexible, large applications often lack clear structure. NestJS solves this with strong opinions about architecture:
            </p>

            <div className="grid sm:grid-cols-2 gap-4 my-5">
              <FeatureCard icon={<Shield />}    title="TypeScript Native"         desc="Full TypeScript support out of the box with decorators and type safety." />
              <FeatureCard icon={<Layers />}    title="Modular Architecture"      desc="Organize code into reusable, testable modules with clear boundaries." />
              <FeatureCard icon={<Zap />}       title="Dependency Injection"      desc="Built-in IoC container makes testing and swapping providers effortless." />
              <FeatureCard icon={<Code2 />}     title="Decorator-Based"           desc="Clean, expressive code using @Controller, @Get, @Injectable and more." />
              <FeatureCard icon={<Terminal />}  title="Powerful CLI"              desc="Scaffold controllers, services, modules and more with one command." />
              <FeatureCard icon={<GitBranch />} title="Extensible Ecosystem"      desc="First-class support for GraphQL, WebSockets, Microservices, and more." />
            </div>
          </Section>

          <Section id="installation" title="Installation">
            <p>Install the NestJS CLI globally:</p>
            <CodeBlock language="bash" code={`npm install -g @nestjs/cli`} />

            <p>Create a new project:</p>
            <CodeBlock language="bash" code={`nest new my-nest-app\ncd my-nest-app\nnpm run start:dev`} />

            <p>Your app will be running at <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs text-[#e4304f]">http://localhost:3000</code></p>

            <Callout type="info">
              During <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">nest new</code>, the CLI will ask you to choose between <strong>npm</strong>, <strong>yarn</strong>, and <strong>pnpm</strong> as your package manager.
            </Callout>

            <p className="mt-4">Or install packages manually in an existing project:</p>
            <CodeBlock language="bash" code={`npm install @nestjs/core @nestjs/common rxjs reflect-metadata`} />
          </Section>

          <Section id="project-structure" title="Project Structure">
            <p>A freshly generated NestJS project looks like this:</p>
            <CodeBlock
              language="bash"
              filename="my-nest-app/"
              code={`my-nest-app/
├── src/
│   ├── app.controller.ts      # Root controller
│   ├── app.controller.spec.ts # Controller unit test
│   ├── app.module.ts          # Root module
│   ├── app.service.ts         # Root service / provider
│   └── main.ts                # Entry point (NestFactory)
├── test/
│   └── app.e2e-spec.ts        # End-to-end test
├── nest-cli.json
├── tsconfig.json
└── package.json`}
            />

            <Callout type="note">
              <code className="bg-white/60 border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">main.ts</code> is the application entry point. It uses <code className="bg-white/60 border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">NestFactory.create()</code> to bootstrap the app.
            </Callout>
          </Section>

          <Section id="first-controller" title="First Controller">
            <p>
              Controllers handle incoming <strong className="text-slate-800">HTTP requests</strong> and return responses. Use the <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs text-[#e4304f]">@Controller()</code> decorator to define one:
            </p>

            <CodeBlock
              language="typescript"
              filename="cats.controller.ts"
              code={`import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';

@Controller('cats')                        // Route prefix: /cats
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  @Get()                                   // GET /cats
  findAll() {
    return this.catsService.findAll();
  }

  @Get(':id')                              // GET /cats/:id
  findOne(@Param('id') id: string) {
    return this.catsService.findOne(+id);
  }

  @Post()                                  // POST /cats
  create(@Body() createCatDto: CreateCatDto) {
    return this.catsService.create(createCatDto);
  }

  @Delete(':id')                           // DELETE /cats/:id
  remove(@Param('id') id: string) {
    return this.catsService.remove(+id);
  }
}`}
            />

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mt-5">
              <table className="w-full text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Decorator</th>
                    <th className="px-4 py-3 text-left font-semibold">HTTP Method</th>
                    <th className="px-4 py-3 text-left font-semibold">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["@Get()",    "GET",    "Retrieve resource(s)"],
                    ["@Post()",   "POST",   "Create a new resource"],
                    ["@Put()",    "PUT",    "Replace a resource"],
                    ["@Patch()",  "PATCH",  "Partially update a resource"],
                    ["@Delete()", "DELETE", "Remove a resource"],
                  ].map(([dec, method, desc], i) => (
                    <tr key={dec} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-4 py-2.5 font-mono text-xs text-[#e4304f] font-bold">{dec}</td>
                      <td className="px-4 py-2.5 font-mono text-xs text-slate-500">{method}</td>
                      <td className="px-4 py-2.5 text-slate-600">{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="providers-services" title="Providers & Services">
            <p>
              <strong className="text-slate-800">Providers</strong> are the backbone of NestJS. Services, repositories, factories — any class annotated with <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs text-[#e4304f]">@Injectable()</code> can be injected as a dependency.
            </p>

            <CodeBlock
              language="typescript"
              filename="cats.service.ts"
              code={`import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';

export interface Cat {
  id:   number;
  name: string;
  age:  number;
  breed: string;
}

@Injectable()
export class CatsService {
  private cats: Cat[] = [];

  findAll(): Cat[] {
    return this.cats;
  }

  findOne(id: number): Cat {
    const cat = this.cats.find(c => c.id === id);
    if (!cat) throw new NotFoundException(\`Cat #\${id} not found\`);
    return cat;
  }

  create(createCatDto: CreateCatDto): Cat {
    const cat = { id: Date.now(), ...createCatDto };
    this.cats.push(cat);
    return cat;
  }

  remove(id: number): void {
    const index = this.cats.findIndex(c => c.id === id);
    if (index === -1) throw new NotFoundException(\`Cat #\${id} not found\`);
    this.cats.splice(index, 1);
  }
}`}
            />

            <Callout type="tip">
              NestJS's DI container handles instantiation. You never call <code className="bg-white border border-slate-200 px-1 py-0.5 rounded font-mono text-xs">new CatsService()</code> yourself — just declare it in the constructor and NestJS injects it automatically.
            </Callout>
          </Section>

          <Section id="modules" title="Modules">
            <p>
              Every NestJS application has at least one module — the <strong className="text-slate-800">root module</strong>. Modules group related code and define what is shared with the rest of the app.
            </p>

            <CodeBlock
              language="typescript"
              filename="cats.module.ts"
              code={`import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller';
import { CatsService }    from './cats.service';

@Module({
  controllers: [CatsController],  // handles routes
  providers:   [CatsService],     // business logic
  exports:     [CatsService],     // expose to other modules
})
export class CatsModule {}`}
            />

            <CodeBlock
              language="typescript"
              filename="app.module.ts"
              code={`import { Module }      from '@nestjs/common';
import { CatsModule }  from './cats/cats.module';
import { AppController } from './app.controller';
import { AppService }    from './app.service';

@Module({
  imports:     [CatsModule],      // import feature modules here
  controllers: [AppController],
  providers:   [AppService],
})
export class AppModule {}`}
            />
          </Section>

          <Section id="nestjs-vs-express" title="NestJS vs Express">
            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
              <table className="w-full text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Feature</th>
                    <th className="px-4 py-3 text-center font-semibold text-[#e4304f]">NestJS</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-300">Express</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Architecture",     "Opinionated (MVC)",   "Unopinionated"],
                    ["Language",         "TypeScript native",    "JS (TS optional)"],
                    ["DI Container",     "✅ Built-in",          "❌ Manual"],
                    ["Decorators",       "✅ Core feature",      "❌ Not built-in"],
                    ["Modularity",       "✅ Module system",     "Manual setup"],
                    ["Testing",          "✅ Testing utilities", "Manual setup"],
                    ["Learning Curve",   "Steeper",              "Low"],
                    ["Best For",         "Large-scale APIs",     "Small / flexible apps"],
                  ].map(([feat, nest, exp], i) => (
                    <tr key={feat} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-4 py-2.5 font-medium text-slate-700">{feat}</td>
                      <td className="px-4 py-2.5 text-center text-[#e4304f] font-semibold">{nest}</td>
                      <td className="px-4 py-2.5 text-center text-slate-500">{exp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Did You Know */}
          <div className="bg-red-50 border border-[#e4304f] rounded-2xl p-6 mb-12">
            <h3 className="text-base font-bold text-red-800 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#e4304f]" />
              Did You Know?
            </h3>
            <ul className="space-y-3">
              {[
                "NestJS is the most starred Node.js framework on GitHub, surpassing Koa and Hapi.",
                "NestJS uses RxJS Observables internally, giving you powerful async stream support natively.",
                "Kamil Myśliwiec built NestJS while searching for a Node.js framework that felt as structured as Angular.",
                "NestJS supports HTTP, WebSockets, gRPC, and message brokers (Kafka, Redis, RabbitMQ) in the same project.",
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2.5 text-sm text-red-800">
                  <span className="text-[#e4304f] mt-0.5 flex-shrink-0">✓</span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom nav */}
          <div className="flex justify-between items-center pt-6 border-t border-slate-200 mb-12">
            <button
              onClick={() => navigate("/nestjs-home")}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 font-medium hover:bg-slate-50 hover:shadow-sm transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              NestJS HOME
            </button>
            <span className="text-xs text-slate-400 font-medium">1 / 14</span>
            <button
              onClick={() => navigate("/nestjs-installation")}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#e4304f] text-white rounded-xl text-sm font-bold hover:bg-[#c5213e] shadow-md shadow-red-100 transition-all"
            >
              Installation
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* CTA Cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Play className="w-5 h-5 text-[#e4304f]" />
                </div>
                <h3 className="font-black text-slate-800 text-base">Test Yourself</h3>
              </div>
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                Practice with our interactive NestJS compiler — write, run, and see results instantly in the browser.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#e4304f] hover:bg-[#c5213e] text-white rounded-xl text-sm font-bold transition-all shadow-sm hover:shadow-md">
                Open NestJS Compiler
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#FFF9C4] border border-yellow-300 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Book className="w-5 h-5 text-[#e4304f]" />
                </div>
                <h3 className="font-black text-slate-800 text-base">Interview Prep</h3>
              </div>
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                50+ curated NestJS interview questions covering architecture, DI, guards, and more.
              </p>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#e4304f] hover:bg-[#c5213e] text-white rounded-xl text-sm font-bold transition-all shadow-sm hover:shadow-md">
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
        code, pre { font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace; }
        pre { margin: 0; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
};

export default NestJsIntro;