import { useState } from "react";

import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Book,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Layers,
} from "lucide-react";
import { Button } from "../../../../../components/ui/button";
import Sidebar from "../../../../../components/section/SideBarSection";


const NextJsIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Next.js Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // ─── Sidebar sections ───────────────────────────────────────────────────────
  const sidebarSections = [
    {
      title: "Next.js Tutorial",
      items: [
        "Next.js HOME",
        "Next.js Introduction",
        "Next.js Installation",
        "Next.js Project Structure",
        "Next.js Pages & Routing",
        "Next.js App Router",
        "Next.js Pages Router",
        "Next.js Layouts",
        "Next.js Linking & Navigating",
        "Next.js Images",
        "Next.js Fonts",
        "Next.js Metadata",
        "Next.js CSS Modules",
        "Next.js Tailwind CSS",
        "Next.js Sass",
      ],
    },
    {
      title: "Data Fetching",
      items: [
        "Server Components",
        "Client Components",
        "fetch() in Next.js",
        "Static Rendering",
        "Dynamic Rendering",
        "Streaming",
        "Server Actions",
      ],
    },
    {
      title: "Routing",
      items: [
        "File-based Routing",
        "Dynamic Routes",
        "Nested Routes",
        "Route Groups",
        "Parallel Routes",
        "Intercepting Routes",
        "Route Handlers",
        "Middleware",
      ],
    },
    {
      title: "Rendering",
      items: [
        "Server-Side Rendering",
        "Static Site Generation",
        "Incremental Static Regen",
        "Edge Runtime",
        "React Server Components",
      ],
    },
    {
      title: "API Routes",
      items: [
        "API Routes Intro",
        "API Request Helpers",
        "API Response Helpers",
        "Dynamic API Routes",
        "Edge API Routes",
      ],
    },
    {
      title: "Optimizations",
      items: [
        "Image Optimization",
        "Font Optimization",
        "Script Optimization",
        "Lazy Loading",
        "Analytics",
        "OpenTelemetry",
        "Instrumentation",
      ],
    },
    {
      title: "Configuration",
      items: [
        "next.config.js",
        "Environment Variables",
        "Absolute Imports",
        "MDX",
        "Custom Server",
        "Draft Mode",
        "Content Security Policy",
      ],
    },
    {
      title: "Deployment",
      items: [
        "Deploy to Vercel",
        "Self-hosting",
        "Static Exports",
        "Docker Deployment",
      ],
    },
  ];

  // ─── Code snippets ───────────────────────────────────────────────────────────
  const codeInstall = `npx create-next-app@latest my-app
cd my-app
npm run dev`;

  const codePageComponent = `// app/page.tsx
export default function HomePage() {
  return (
    <main>
      <h1>Hello, Next.js!</h1>
      <p>Welcome to my Next.js app.</p>
    </main>
  );
}`;

  const codeFetch = `// app/posts/page.tsx  –  Server Component (default)
async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();
  return (
    <ul>
      {posts.slice(0, 5).map((p: any) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
}`;

  const codeDynamic = `// app/blog/[slug]/page.tsx
export default function BlogPost({
  params,
}: {
  params: { slug: string };
}) {
  return <h1>Post: {params.slug}</h1>;
}`;

  // ─── Reusable CodeBlock ───────────────────────────────────────────────────────
  const CodeBlock = ({
    id,
    code,
    label = "Example",
    showTryIt = true,
  }: {
    id: string;
    code: string;
    label?: string;
    showTryIt?: boolean;
  }) => (
    <div className="my- rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => copyCode(code, id)}
          className="h-8 text-gray-700 hover:text-gray-900"
        >
          {copiedId === id ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
      <div className="bg-white p-6 border-l-4 border-green-500 overflow-x-auto">
        <pre className="text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>
      {showTryIt && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono bg-[#000000] hover:bg-[#1a1a1a] text-white border-0"
          >
            <Play className="w-4 h-4 mr-2" />
            Try it Yourself »
          </Button>
        </div>
      )}
    </div>
  );

  // ─── Section heading ──────────────────────────────────────────────────────────
  const SectionHeading = ({ children }: { children: React.ReactNode }) => (
    <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span className="w-2 h-8 bg-black mr-3 rounded"></span>
      {children}
    </h2>
  );

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={(item) => setActiveItem(item)}
          title="Next.js Tutorial"
          icon={<Layers className="w-5 h-5 text-black" />}
          accentBgClass="bg-black"
        />

        {/* Mobile Sidebar Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-14 lg:hidden z-50 p-3 bg-black text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? (
            <X className="size-4" />
          ) : (
            <Menu className="size-4" />
          )}
        </button>

        {/* ── Main Content ────────────────────────────────────────────────────── */}
        <main className="flex-1 w-full max-w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)] overflow-x-hidden">  <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-4 h-4" />
              <span>Next.js</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono bg-black text-white border-black hover:bg-gray-800 hover:text-white"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Next.js HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono bg-black text-white border-black hover:bg-gray-800 hover:text-white"
              >
                Next Topic
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ─────────────────────────────────────────────────────── */}
            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">
                Next.js Introduction
              </h1>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> This page gives an overview of
                  Next.js. Detailed topics are covered in later chapters.
                </p>
              </div>

              {/* ── What is Next.js ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Next.js?</SectionHeading>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Next.js is an open-source{" "}
                    <strong className="text-gray-900">React framework</strong>{" "}
                    built by Vercel that enables you to build full-stack web
                    applications.
                  </p>
                  <p>
                    It provides features like{" "}
                    <strong className="text-gray-900">
                      Server-Side Rendering (SSR)
                    </strong>
                    ,{" "}
                    <strong className="text-gray-900">
                      Static Site Generation (SSG)
                    </strong>
                    , and{" "}
                    <strong className="text-gray-900">
                      Incremental Static Regeneration (ISR)
                    </strong>{" "}
                    out of the box.
                  </p>
                  <p>
                    Next.js is used by some of the world's largest websites and
                    is one of the{" "}
                    <strong className="text-gray-900">
                      most popular React frameworks
                    </strong>{" "}
                    in use today.
                  </p>
                </div>
              </section>

              {/* ── Why Next.js ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Use Next.js?</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Next.js solves many common problems faced by React developers:
                </p>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    {
                      emoji: "⚡",
                      title: "Performance",
                      desc: "Automatic code splitting, image optimisation, and edge caching.",
                      border: "border-yellow-500",
                    },
                    {
                      emoji: "🔍",
                      title: "SEO",
                      desc: "Server-rendered HTML means search engines index your content easily.",
                      border: "border-blue-500",
                    },
                    {
                      emoji: "📁",
                      title: "File Routing",
                      desc: "Create routes by adding files — no router config needed.",
                      border: "border-gray-800",
                    },
                    {
                      emoji: "🌐",
                      title: "Full-Stack",
                      desc: "Write API routes and server actions alongside your UI code.",
                      border: "border-green-500",
                    },
                    {
                      emoji: "🖼️",
                      title: "Image Opt.",
                      desc: "Built-in <Image> component with lazy loading and WebP conversion.",
                      border: "border-purple-500",
                    },
                    {
                      emoji: "🔡",
                      title: "Font Opt.",
                      desc: "Zero layout shift font loading via next/font.",
                      border: "border-red-500",
                    },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-sm text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Installation ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Getting Started</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The easiest way to start a new Next.js project is with{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    create-next-app
                  </code>
                  . Run the following commands in your terminal:
                </p>
                <CodeBlock id="install" code={codeInstall} label="Terminal" showTryIt={false} />
                <div className="bg-[#d9eee1] border-l-4 border-black p-4 rounded my-6">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> The CLI will ask you to choose
                    TypeScript, ESLint, Tailwind CSS, and the App Router — all
                    recommended for new projects.
                  </p>
                </div>
              </section>

              {/* ── Pages & Routing ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Pages &amp; File-based Routing</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  In Next.js every file inside the{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    app/
                  </code>{" "}
                  directory that exports a React component automatically becomes
                  a route. No extra configuration required:
                </p>

                {/* Routing diagram */}
                <div className="my-6 bg-[#E7E9EB] rounded-lg p-6 border border-gray-300 overflow-x-auto">
                  <table className="w-full text-sm text-gray-800 min-w-[320px]">
                    <thead>
                      <tr className="border-b border-gray-400">
                        <th className="text-left pb-2 font-bold">File path</th>
                        <th className="text-left pb-2 font-bold">URL route</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-300">
                      {[
                        ["app/page.tsx", "/"],
                        ["app/about/page.tsx", "/about"],
                        ["app/blog/page.tsx", "/blog"],
                        ["app/blog/[slug]/page.tsx", "/blog/:slug"],
                        ["app/api/hello/route.ts", "/api/hello"],
                      ].map(([file, route]) => (
                        <tr key={file}>
                          <td className="py-2 pr-4 font-mono text-xs text-gray-700">
                            {file}
                          </td>
                          <td className="py-2 font-mono text-xs text-black font-semibold">
                            {route}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="text-gray-700 leading-relaxed mb-4">
                  A simple page component looks like this:
                </p>
                <CodeBlock id="page" code={codePageComponent} />
              </section>

              {/* ── Data Fetching ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Data Fetching in Server Components</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  By default every component in the{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    app/
                  </code>{" "}
                  directory is a{" "}
                  <strong className="text-gray-900">React Server Component</strong>
                  . This means you can{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    await
                  </code>{" "}
                  data directly inside the component — no{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">
                    useEffect
                  </code>{" "}
                  needed:
                </p>
                <CodeBlock id="fetch" code={codeFetch} />
              </section>

              {/* ── Dynamic Routes ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Dynamic Routes</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Wrap a folder name in square brackets to create a dynamic
                  segment. The value is passed to your component via the{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    params
                  </code>{" "}
                  prop:
                </p>
                <CodeBlock id="dynamic" code={codeDynamic} />
              </section>

              {/* ── App Router vs Pages Router ───────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>App Router vs Pages Router</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Next.js offers two routing systems. New projects should use
                  the <strong className="text-gray-900">App Router</strong>
                  (introduced in Next.js 13).
                </p>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-sm min-w-[500px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">
                          Feature
                        </th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">
                          App Router
                        </th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">
                          Pages Router
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Directory", "app/", "pages/"],
                        ["React Server Components", "✅ Yes", "❌ No"],
                        ["Layouts", "Nested layouts", "Custom _app.tsx"],
                        ["Data fetching", "fetch() / async components", "getServerSideProps / getStaticProps"],
                        ["Streaming", "✅ Built-in", "❌ No"],
                        ["Recommended for new apps", "✅ Yes", "Legacy support"],
                      ].map(([feature, app, pages]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-900">
                            {feature}
                          </td>
                          <td className="px-4 py-3 text-gray-700">{app}</td>
                          <td className="px-4 py-3 text-gray-700">{pages}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div className="bg-[#d9eee1] border border-black rounded-lg p-6">
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 text-black mr-2" />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none">
                    {[
                      "Next.js was first released in October 2016 by Vercel (formerly ZEIT).",
                      "Next.js 13 introduced the App Router with React Server Components support.",
                      "Companies like TikTok, Twitch, Hulu, and Nike use Next.js in production.",
                      "Next.js automatically splits your JavaScript bundle per page for faster loads.",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span className="text-black mr-2 font-bold">✓</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ── Bottom Navigation ─────────────────────────────────────────── */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button className="font-mono bg-black hover:bg-gray-800 text-white border-0">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Next.js HOME
                </Button>
                <Button className="font-mono bg-black hover:bg-gray-800 text-white border-0">
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ─────────────────────────────────────────────────── */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4 shrink-0">
                      <Play className="w-6 h-6 text-black" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      Test Yourself With Next.js Compiler
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Practice what you've learned with interactive exercises and
                    real-time code execution.
                  </p>
                  <Button className="w-full font-mono bg-black hover:bg-gray-800 text-white border-0">
                    Start Practice with Next.js Compiler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4 shrink-0">
                      <Book className="w-6 h-6 text-black" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      Next.js Interview Preparation
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Prepare for your next Next.js interview with curated
                    questions and detailed explanations.
                  </p>
                  <Button className="w-full font-mono bg-black hover:bg-gray-800 text-white border-0">
                    Start Interview Preparation
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </article>
          </div>
        </main>
      </div>

      <style>{`
        aside::-webkit-scrollbar { width: 6px; }
        aside::-webkit-scrollbar-track { background: transparent; }
        aside::-webkit-scrollbar-thumb { background: #000; border-radius: 3px; }
        aside::-webkit-scrollbar-thumb:hover { background: #333; }
        code { font-family: 'Consolas', 'Monaco', 'Courier New', monospace; }
        pre { margin: 0; }
      `}</style>
    </div>
  );
};

export default NextJsIntroPage;