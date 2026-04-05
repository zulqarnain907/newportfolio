import { useState } from "react";

import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Book,
  Code,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Tag,
  FileCode,
  Globe,
  Layers,
} from "lucide-react";

import { Button } from "../../../../../components/ui/button";
import type { SidebarSection } from "../../../../../components/section/SideBarSection";
import Sidebar from "../../../../../components/section/SideBarSection";

// ─── Sidebar data ─────────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "HTML Tutorial",
    items: [
      "HTML HOME", "HTML Introduction", "HTML Editors", "HTML Basic",
      "HTML Elements", "HTML Attributes", "HTML Headings", "HTML Paragraphs",
      "HTML Styles", "HTML Formatting", "HTML Quotations", "HTML Comments",
      "HTML Colors", "HTML CSS", "HTML Links", "HTML Images", "HTML Favicon",
      "HTML Page Title", "HTML Tables", "HTML Lists", "HTML Block & Inline",
      "HTML Div", "HTML Classes", "HTML Id", "HTML Iframes", "HTML JavaScript",
      "HTML File Paths", "HTML Head", "HTML Layout", "HTML Responsive",
      "HTML Computercode", "HTML Semantics", "HTML Style Guide", "HTML Entities",
      "HTML Symbols", "HTML Emojis", "HTML Charsets", "HTML URL Encode",
      "HTML vs. XHTML",
    ],
  },
  {
    title: "HTML Forms",
    items: [
      "HTML Forms", "HTML Form Attributes", "HTML Form Elements",
      "HTML Input Types", "HTML Input Attributes", "HTML Input Form Attributes",
    ],
  },
  {
    title: "HTML Media",
    items: ["HTML Media", "HTML Video", "HTML Audio", "HTML Plug-ins", "HTML YouTube"],
  },
  {
    title: "HTML APIs",
    items: ["HTML Geolocation", "HTML Drag/Drop", "HTML Web Storage", "HTML Web Workers", "HTML SSE"],
  },
  {
    title: "HTML Graphics",
    items: ["HTML Canvas", "HTML SVG"],
  },
];

// ─── Code examples ────────────────────────────────────────────────────────────
const examples = {
  basic: {
    label: "Basic HTML Document",
    code: `<!DOCTYPE html>
<html>
<head>
  <title>My First Page</title>
</head>
<body>

  <h1>Hello, World!</h1>
  <p>This is my first HTML page.</p>

</body>
</html>`,
  },
  heading: {
    label: "HTML Headings",
    code: `<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>`,
  },
  paragraph: {
    label: "HTML Paragraph",
    code: `<p>My first paragraph.</p>`,
  },
  link: {
    label: "HTML Link",
    code: `<a href="https://www.example.com">Visit Example</a>`,
  },
  image: {
    label: "HTML Image",
    code: `<img src="image.jpg" alt="My Image" width="500" height="300">`,
  },
};

// ─── Live preview mini-renderer ───────────────────────────────────────────────
function LivePreview({ html }: { html: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-b-lg p-5 text-gray-800 font-serif min-h-[60px]">
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

// ─── Code block component ─────────────────────────────────────────────────────
function CodeBlock({
  code,
  label = "Example",
  preview,
}: {
  code: string;
  label?: string;
  preview?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="bg-[#E7E9EB] px-4 sm:px-5 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 border-b border-gray-300">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 sm:w-5 sm:h-5 text-[#04AA6D]" />
          <span className="text-sm sm:text-base font-bold text-gray-800">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          {preview && (
            <button
              onClick={() => setShowPreview((p) => !p)}
              className="text-xs sm:text-sm px-3 py-1.5 rounded-full border border-gray-300 text-gray-600 hover:border-[#04AA6D] hover:text-[#04AA6D] transition-colors"
            >
              {showPreview ? "Hide Preview" : "Show Preview"}
            </button>
          )}
          <button
            onClick={copy}
            className="p-2 rounded hover:bg-gray-200 text-gray-500 hover:text-gray-800 transition-colors"
            title="Copy code"
          >
            {copied ? (
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#04AA6D]" />
            ) : (
              <Copy className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Code */}
      <div className="bg-[#1e1e2e] p-4 sm:p-6 overflow-x-auto">
        <pre className="text-xs sm:text-sm md:text-base leading-6 sm:leading-7">
          <code>
            {code.split("\n").map((line, i) => (
              <div key={i} className="flex">
                <span className="select-none text-gray-500 text-right pr-3 sm:pr-5 w-8 sm:w-10 shrink-0 text-xs mt-0.5">
                  {i + 1}
                </span>
                <span className="text-gray-100">{renderHtmlLine(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Preview */}
      {preview && showPreview && <LivePreview html={preview} />}

      {/* Footer */}
      <div className="bg-[#E7E9EB] px-4 sm:px-5 py-3 sm:py-4 border-t border-gray-300 flex items-center gap-3 flex-wrap">
        <Button
          size="default"
          className="font-mono bg-[#04AA6D] hover:bg-[#039960] text-white border-0 text-sm sm:text-base"
        >
          <Play className="w-4 h-4 mr-2" />
          Try it Yourself »
        </Button>
        <span className="text-xs sm:text-sm text-gray-500">Run this code in the editor →</span>
      </div>
    </div>
  );
}

// ─── Syntax highlighter (simple HTML tokeniser) ───────────────────────────────
function renderHtmlLine(line: string) {
  const parts: { text: string; color: string }[] = [];
  const regex =
    /(<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<\/[a-zA-Z][^>]*>|<[a-zA-Z][^>]*>|"[^"]*"|'[^']*'|=[^<\s"']+)/g;

  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > last) {
      parts.push({ text: line.slice(last, match.index), color: "#cdd6f4" });
    }
    const m = match[0];
    if (m.startsWith("<!--")) parts.push({ text: m, color: "#6c7086" });
    else if (m.startsWith("<!DOCTYPE")) parts.push({ text: m, color: "#cba6f7" });
    else if (m.startsWith("</")) parts.push({ text: m, color: "#89b4fa" });
    else if (m.startsWith("<")) parts.push({ text: m, color: "#89dceb" });
    else if (m.startsWith('"') || m.startsWith("'"))
      parts.push({ text: m, color: "#a6e3a1" });
    else parts.push({ text: m, color: "#f38ba8" });

    last = match.index + m.length;
  }
  if (last < line.length) parts.push({ text: line.slice(last), color: "#cdd6f4" });

  return parts.map((p, i) => (
    <span key={i} style={{ color: p.color }}>
      {p.text}
    </span>
  ));
}

// ─── Section heading component ────────────────────────────────────────────────
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 flex items-center text-gray-900 group">
      <span className="w-1.5 h-6 sm:h-8 bg-[#04AA6D] mr-3 rounded-full group-hover:h-8 sm:group-hover:h-10 transition-all duration-200" />
      {children}
    </h2>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
const HTMLIntroPage = () => {
  const [activeItem, setActiveItem] = useState("HTML Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="mt-20 sm:mt-24">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

        .html-page { font-family: 'DM Sans', sans-serif; }
        .html-page code, .html-page pre { font-family: 'DM Mono', monospace; }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-12px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .slide-in { animation: slideIn .4s ease both; }

        .tag-pill {
          display: inline-flex; align-items: center; gap: 6px;
          background: #e8f5e9; color: #2e7d32;
          border: 1px solid #a5d6a7;
          border-radius: 8px; padding: 4px 12px;
          font-family: 'DM Mono', monospace; font-size: 13px;
          font-weight: 500;
        }
        
        @media (min-width: 640px) {
          .tag-pill {
            font-size: 14px;
            padding: 4px 14px;
          }
        }

        .concept-card {
          border: 1.5px solid #e5e7eb;
          border-radius: 14px;
          padding: 20px;
          background: white;
          transition: border-color .2s, box-shadow .2s, transform .2s;
        }
        .concept-card:hover {
          border-color: #04AA6D;
          box-shadow: 0 6px 24px rgba(4,170,109,.1);
          transform: translateY(-2px);
        }

        aside::-webkit-scrollbar { width: 4px; }
        aside::-webkit-scrollbar-track { background: transparent; }
        aside::-webkit-scrollbar-thumb { background: #04AA6D; border-radius: 3px; }

        .highlight-note {
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          border-left: 4px solid #04AA6D;
          border-radius: 0 10px 10px 0;
        }
        .highlight-tip {
          background: linear-gradient(135deg, #fffbeb 0%, #fef9c3 100%);
          border-left: 4px solid #f59e0b;
          border-radius: 0 10px 10px 0;
        }

        .anatomy-box {
          display: inline-flex; align-items: stretch;
          border: 2px solid #04AA6D; border-radius: 10px;
          overflow: hidden; font-family: 'DM Mono', monospace; font-size: 14px;
        }
        .anatomy-part {
          padding: 8px 12px; background: #f0fdf4; color: #166534; font-weight: 600;
        }
        .anatomy-content {
          padding: 8px 14px; background: white; color: #374151; border-left: 2px dashed #86efac;
        }
        .anatomy-close {
          padding: 8px 12px; background: #f0fdf4; color: #166534; font-weight: 600;
          border-left: 2px dashed #86efac;
        }
      `}</style>

      <div className="html-page mt-8 sm:mt-12 flex relative">
        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black/40 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <Sidebar
          sections={sidebarSections}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={(item) => setActiveItem(item)}
          title="HTML Tutorial"
          icon={<Code className="w-5 h-5 text-[#04AA6D]" />}
          accentBgClass="bg-[#04AA6D]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-14 lg:hidden z-50 p-4 bg-[#04AA6D] text-white rounded-full shadow-xl hover:bg-[#039960] hover:scale-110 transition-all active:scale-95"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Main content */}
        <main className="flex-1 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>HTML</span>
              <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="text-gray-900 font-semibold">Introduction</span>
            </nav>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8 sm:mb-10">
              <Button
                variant="outline"
                size="default"
                className="font-mono text-xs sm:text-sm bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#039960] hover:text-white rounded-lg px-3 sm:px-4"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1" />
                HTML HOME
              </Button>
              <Button
                variant="outline"
                size="default"
                className="font-mono text-xs sm:text-sm bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#039960] hover:text-white rounded-lg px-3 sm:px-4"
              >
                Next Topic
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1" />
              </Button>
            </div>

            {/* ── Page title ──────────────────────────────────────────────── */}
            <article>
              <div className="slide-in mb-3 sm:mb-4 flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="tag-pill">
                  <Tag className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> 
                  <span className="text-xs sm:text-sm">HTML</span>
                </span>
                <span className="text-xs sm:text-sm text-gray-400">· Chapter 1</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
                HTML Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-8 sm:mb-10 max-w-2xl leading-relaxed">
                HTML is the standard markup language for creating web pages. Learn what HTML is,
                how it works, and see your first working HTML document.
              </p>

              {/* Info note */}
              <div className="highlight-note p-4 sm:p-5 mb-10 sm:mb-12">
                <p className="text-sm sm:text-base text-gray-700 m-0 leading-relaxed">
                  <strong>💡 Note:</strong> This page contains introductory examples. Each concept
                  will be explained in detail in later chapters.
                </p>
              </div>

              {/* ── What is HTML ──────────────────────────────────────────── */}
              <section className="mb-12 sm:mb-16">
                <SectionHeading>What is HTML?</SectionHeading>
                <div className="space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base mb-8">
                  <p>
                    <strong className="text-gray-900">HTML</strong> stands for{" "}
                    <strong className="text-gray-900">H</strong>yper{" "}
                    <strong className="text-gray-900">T</strong>ext{" "}
                    <strong className="text-gray-900">M</strong>arkup{" "}
                    <strong className="text-gray-900">L</strong>anguage.
                  </p>
                  <p>HTML is the standard markup language for creating Web pages.</p>
                  <p>HTML describes the structure of a Web page using a series of <strong className="text-gray-900">elements</strong>.</p>
                  <p>HTML elements tell the browser how to display content using <strong className="text-gray-900">tags</strong>.</p>
                  <p>HTML elements label pieces of content — "this is a heading," "this is a paragraph," "this is a link," and so on.</p>
                </div>

                {/* 3-pillar grid */}
                <div className="grid sm:grid-cols-3 gap-5 mb-8">
                  {[
                    { icon: <Tag className="w-5 h-5 sm:w-6 sm:h-6" />, color: "orange", label: "HTML", desc: "Defines the structure and meaning of web content" },
                    { icon: <Layers className="w-5 h-5 sm:w-6 sm:h-6" />, color: "blue", label: "CSS", desc: "Controls the visual presentation and layout" },
                    { icon: <Code className="w-5 h-5 sm:w-6 sm:h-6" />, color: "yellow", label: "JavaScript", desc: "Adds interactivity and dynamic behaviour" },
                  ].map(({ icon, color, label, desc }) => (
                    <div
                      key={label}
                      className={`concept-card border-t-4 ${
                        color === "orange" ? "border-t-orange-400" :
                        color === "blue"   ? "border-t-blue-400" :
                                             "border-t-yellow-400"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                        color === "orange" ? "bg-orange-50 text-orange-600" :
                        color === "blue"   ? "bg-blue-50 text-blue-600" :
                                             "bg-yellow-50 text-yellow-600"
                      }`}>
                        {icon}
                      </div>
                      <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">{label}</h3>
                      <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Anatomy of an element ─────────────────────────────────── */}
              <section className="mb-12 sm:mb-16">
                <SectionHeading>Anatomy of an HTML Element</SectionHeading>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
                  An HTML element is defined by a <strong className="text-gray-900">start tag</strong>,
                  some content, and an <strong className="text-gray-900">end tag</strong>:
                </p>

                {/* Visual anatomy */}
                <div className="overflow-x-auto mb-8">
                  <div className="flex items-stretch gap-0 w-fit mx-auto min-w-[280px]">
                    <div className="flex flex-col items-center">
                      <div className="anatomy-part rounded-tl-xl text-xs sm:text-sm">&lt;h1&gt;</div>
                      <span className="text-xs text-gray-400 mt-2 font-mono">Start tag</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="anatomy-content text-xs sm:text-sm">My First Heading</div>
                      <span className="text-xs text-gray-400 mt-2 font-mono">Content</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="anatomy-close rounded-tr-xl text-xs sm:text-sm">&lt;/h1&gt;</div>
                      <span className="text-xs text-gray-400 mt-2 font-mono">End tag</span>
                    </div>
                  </div>
                </div>

                <div className="highlight-tip p-4 sm:p-5 mb-6">
                  <p className="text-sm sm:text-base text-gray-700 m-0 leading-relaxed">
                    <strong>⚠️ Note:</strong> Some HTML elements have no content (like{" "}
                    <code className="bg-amber-100 px-2 py-0.5 rounded text-amber-900 text-xs sm:text-sm">&lt;br&gt;</code>).
                    These are called <strong>empty elements</strong> and do not have an end tag.
                  </p>
                </div>
              </section>

              {/* ── A Simple HTML Document ────────────────────────────────── */}
              <section className="mb-12 sm:mb-16">
                <SectionHeading>A Simple HTML Document</SectionHeading>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                  Below is a complete, minimal HTML page. Every part has a specific purpose:
                </p>

                <CodeBlock
                  code={examples.basic.code}
                  label="Example — Simple HTML Document"
                  preview={`<h1>Hello, World!</h1><p>This is my first HTML page.</p>`}
                />

                {/* Explain each line */}
                <div className="rounded-xl border border-gray-200 overflow-hidden">
                  <div className="bg-gray-50 px-4 sm:px-5 py-3 sm:py-4 border-b border-gray-200">
                    <span className="text-sm sm:text-base font-semibold text-gray-700">Line-by-line explanation</span>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {[
                      { tag: "<!DOCTYPE html>", desc: "Declares the document type — tells browsers this is an HTML5 page." },
                      { tag: "<html>", desc: "The root element. Every other element is a descendant of this." },
                      { tag: "<head>", desc: "A container for meta-information (title, links, scripts). Not displayed on the page." },
                      { tag: "<title>", desc: "Defines the document title shown in the browser tab." },
                      { tag: "<body>", desc: "Contains all visible page content — headings, paragraphs, images, links, etc." },
                      { tag: "<h1>", desc: "The main heading. Browsers display headings in a large, bold font." },
                      { tag: "<p>", desc: "A paragraph of text. Browsers add a blank line before and after paragraphs." },
                    ].map(({ tag, desc }) => (
                      <div key={tag} className="flex flex-col sm:flex-row sm:items-start gap-3 px-4 sm:px-5 py-3 sm:py-4 hover:bg-gray-50 transition-colors">
                        <code className="tag-pill shrink-0 self-start">{tag}</code>
                        <p className="text-sm sm:text-base text-gray-600 m-0 leading-relaxed">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ── HTML Headings ─────────────────────────────────────────── */}
              <section className="mb-12 sm:mb-16">
                <SectionHeading>HTML Headings</SectionHeading>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                  HTML headings are defined with the{" "}
                  <code className="tag-pill">&lt;h1&gt;</code> to{" "}
                  <code className="tag-pill">&lt;h6&gt;</code> tags.{" "}
                  <code className="tag-pill">&lt;h1&gt;</code> is the most important heading;{" "}
                  <code className="tag-pill">&lt;h6&gt;</code> is the least important.
                </p>

                <CodeBlock
                  code={examples.heading.code}
                  label="Example — Headings"
                  preview={`<h1>Heading 1</h1><h2>Heading 2</h2><h3>Heading 3</h3>`}
                />
              </section>

              {/* ── HTML Paragraphs ───────────────────────────────────────── */}
              <section className="mb-12 sm:mb-16">
                <SectionHeading>HTML Paragraphs</SectionHeading>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                  HTML paragraphs are defined with the{" "}
                  <code className="tag-pill">&lt;p&gt;</code> tag:
                </p>

                <CodeBlock
                  code={examples.paragraph.code}
                  label="Example — Paragraph"
                  preview={`<p>My first paragraph.</p>`}
                />
              </section>

              {/* ── HTML Links ────────────────────────────────────────────── */}
              <section className="mb-12 sm:mb-16">
                <SectionHeading>HTML Links</SectionHeading>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                  HTML links are defined with the{" "}
                  <code className="tag-pill">&lt;a&gt;</code> tag. The link's destination
                  is specified in the <code className="tag-pill">href</code> attribute.
                  Attributes provide additional information about HTML elements.
                </p>

                <CodeBlock
                  code={examples.link.code}
                  label="Example — Link"
                  preview={`<a href="https://www.example.com">Visit Example</a>`}
                />
              </section>

              {/* ── HTML Images ───────────────────────────────────────────── */}
              <section className="mb-12 sm:mb-16">
                <SectionHeading>HTML Images</SectionHeading>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                  HTML images are defined with the{" "}
                  <code className="tag-pill">&lt;img&gt;</code> tag. The source file,
                  alternative text, width, and height are provided as attributes:
                </p>

                <CodeBlock
                  code={examples.image.code}
                  label="Example — Image"
                />

                <div className="highlight-tip p-4 sm:p-5 mt-6">
                  <p className="text-sm sm:text-base text-gray-700 m-0 leading-relaxed">
                    <strong>💡 Tip:</strong> The <code className="bg-amber-100 px-2 py-0.5 rounded text-amber-900 text-xs sm:text-sm">alt</code> attribute
                    is important for accessibility and is shown when an image cannot be loaded. Always include it.
                  </p>
                </div>
              </section>

              {/* ── Did You Know ──────────────────────────────────────────── */}
              <section className="mb-12 sm:mb-16">
                <div className="rounded-xl border border-[#04AA6D] bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] p-5 sm:p-6 md:p-8">
                  <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-5 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#04AA6D] mr-2 sm:mr-3" />
                    Did You Know?
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    {[
                      "HTML stands for HyperText Markup Language.",
                      "HTML was created by Tim Berners-Lee in 1991.",
                      "The current HTML standard is HTML5, maintained by WHATWG.",
                      "HTML is not case-sensitive, but lowercase is the convention.",
                      "Browsers don't display HTML tags — they use them to render content.",
                      "An HTML file is just a plain text file saved with a .html extension.",
                    ].map((fact) => (
                      <div key={fact} className="flex items-start gap-2 text-sm sm:text-base text-gray-700">
                        <span className="text-[#04AA6D] mt-0.5 shrink-0">✓</span>
                        <span className="leading-relaxed">{fact}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ── Bottom navigation ─────────────────────────────────────── */}
              <div className="flex justify-between items-center pt-6 sm:pt-8 border-t border-gray-200 mb-12 sm:mb-16">
                <Button className="font-mono text-sm sm:text-base bg-[#04AA6D] hover:bg-[#039960] text-white border-0 rounded-lg px-4 sm:px-6 py-2 sm:py-2.5">
                  <ChevronLeft className="w-4 h-4 mr-1.5" />
                  HTML HOME
                </Button>
                <Button className="font-mono text-sm sm:text-base bg-[#04AA6D] hover:bg-[#039960] text-white border-0 rounded-lg px-4 sm:px-6 py-2 sm:py-2.5">
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>

              {/* ── CTA cards ─────────────────────────────────────────────── */}
              <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                <div className="rounded-xl border border-[#fde68a] bg-gradient-to-br from-[#fffbeb] to-[#fef9c3] p-5 sm:p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      <Globe className="w-6 h-6 sm:w-7 sm:h-7 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">HTML Compiler</h3>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 mb-5 leading-relaxed">
                    Write HTML and see the result instantly in our live browser-based compiler.
                  </p>
                  <Button className="w-full font-mono text-sm sm:text-base bg-[#04AA6D] hover:bg-[#039960] text-white border-0 rounded-lg py-2.5">
                    Open HTML Compiler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="rounded-xl border border-[#fde68a] bg-gradient-to-br from-[#fffbeb] to-[#fef9c3] p-5 sm:p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      <Book className="w-6 h-6 sm:w-7 sm:h-7 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">HTML Interview Prep</h3>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 mb-5 leading-relaxed">
                    Curated HTML interview questions with detailed explanations to ace your next interview.
                  </p>
                  <Button className="w-full font-mono text-sm sm:text-base bg-[#04AA6D] hover:bg-[#039960] text-white border-0 rounded-lg py-2.5">
                    Start Interview Prep
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </article>
          </div>
        </main>
      </div>
    </div>
  );
};

export default HTMLIntroPage;