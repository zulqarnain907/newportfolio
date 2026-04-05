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
  Palette,
} from "lucide-react";
import type { SidebarSection } from "../../../../../components/section/SideBarSection";
import { Button } from "../../../../../components/ui/button";
import Sidebar from "../../../../../components/section/SideBarSection";


// ─── Accent colour — CSS blue/purple ─────────────────────────────────────────
const ACCENT = "#264de4";
const ACCENT_LIGHT = "#f0f3ff";

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "CSS Tutorial",
    items: [
      "CSS HOME",
      "CSS Introduction",
      "CSS Syntax",
      "CSS Selectors",
      "CSS How To",
      "CSS Comments",
      "CSS Colors",
      "CSS Backgrounds",
      "CSS Borders",
      "CSS Margins",
      "CSS Padding",
      "CSS Height & Width",
      "CSS Box Model",
      "CSS Outline",
      "CSS Text",
      "CSS Fonts",
      "CSS Icons",
      "CSS Links",
      "CSS Lists",
      "CSS Tables",
      "CSS Display",
      "CSS Max-width",
      "CSS Position",
      "CSS Z-index",
      "CSS Overflow",
      "CSS Float",
      "CSS Inline-block",
      "CSS Align",
      "CSS Combinators",
      "CSS Pseudo-class",
      "CSS Pseudo-element",
      "CSS Opacity",
      "CSS Navigation Bar",
      "CSS Dropdowns",
      "CSS Image Gallery",
      "CSS Image Sprites",
      "CSS Attr Selectors",
      "CSS Forms",
      "CSS Counters",
      "CSS Website Layout",
      "CSS Units",
      "CSS Specificity",
      "CSS !important",
      "CSS Math Functions",
    ],
  },
  {
    title: "CSS Advanced",
    items: [
      "CSS Rounded Corners",
      "CSS Border Images",
      "CSS Backgrounds",
      "CSS Colors",
      "CSS Color Keywords",
      "CSS Gradients",
      "CSS Shadows",
      "CSS Text Effects",
      "CSS Web Fonts",
      "CSS 2D Transforms",
      "CSS 3D Transforms",
      "CSS Transitions",
      "CSS Animations",
      "CSS Tooltips",
      "CSS Style Images",
      "CSS Image Reflection",
      "CSS object-fit",
      "CSS object-position",
      "CSS Masking",
      "CSS Buttons",
      "CSS Pagination",
      "CSS Multiple Columns",
      "CSS User Interface",
      "CSS Variables",
      "CSS Box Sizing",
      "CSS Media Queries",
      "CSS Flexbox",
      "CSS Grid",
    ],
  },
  {
    title: "CSS Flexbox",
    items: [
      "Flexbox Intro",
      "Flex Container",
      "Flex Items",
      "Flex Responsive",
    ],
  },
  {
    title: "CSS Grid",
    items: [
      "Grid Intro",
      "Grid Container",
      "Grid Item",
    ],
  },
  {
    title: "CSS Responsive",
    items: [
      "RWD Intro",
      "RWD Viewport",
      "RWD Grid View",
      "RWD Media Queries",
      "RWD Images",
      "RWD Videos",
      "RWD Frameworks",
      "RWD Templates",
    ],
  },
  {
    title: "CSS References",
    items: [
      "CSS Reference",
      "CSS Selectors",
      "CSS Functions",
      "CSS Sound Reference",
      "CSS Web Safe Fonts",
      "CSS Animatable",
      "CSS Units",
      "CSS Px-Em Converter",
      "CSS Colors",
      "CSS Color Values",
      "CSS Default Values",
      "CSS Entities",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeInline = `<!-- Inline CSS — style applied directly on the HTML element -->
<!-- Use sparingly, only for one-off styles -->

<h1 style="color: blue; font-size: 32px;">Hello, World!</h1>

<p style="background-color: yellow; padding: 10px;">
  This paragraph has a yellow background.
</p>`;

const codeInternal = `<!-- Internal CSS — style tag inside the <head> of the HTML page -->
<!-- Good for single-page styles -->

<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background-color: #f5f5f5;
      font-family: Arial, sans-serif;
    }

    h1 {
      color: #264de4;    /* blue heading */
      font-size: 2rem;
    }

    p {
      color: #555;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <h1>Welcome!</h1>
  <p>This page uses internal CSS.</p>
</body>
</html>`;

const codeExternal = `/* styles.css — a separate CSS file */
/* Link it in HTML with: <link rel="stylesheet" href="styles.css"> */

/* This targets ALL <h1> elements on the page */
h1 {
  color: #264de4;
  font-size: 2rem;
  text-align: center;
}

/* This targets elements with class="card" */
.card {
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* This targets the element with id="header" */
#header {
  background-color: #264de4;
  color: white;
  padding: 16px;
}`;

const codeSyntax = `/* CSS Syntax:  selector { property: value; } */

/* 1. Element selector — targets all <p> tags */
p {
  color: #333;
  font-size: 16px;
  line-height: 1.6;
}

/* 2. Class selector — targets elements with class="highlight" */
.highlight {
  background-color: yellow;
  font-weight: bold;
}

/* 3. ID selector — targets the element with id="logo" */
#logo {
  width: 120px;
  height: auto;
}

/* 4. Group selector — style multiple elements the same way */
h1, h2, h3 {
  font-family: Georgia, serif;
  color: #111;
}

/* 5. Descendant selector — <a> tags INSIDE a .navbar only */
.navbar a {
  color: white;
  text-decoration: none;
}`;

const codeColors = `/* CSS supports many ways to write colours */

p {
  /* Named colour */
  color: tomato;

  /* Hex code — most common */
  color: #264de4;

  /* RGB — Red, Green, Blue (0–255) */
  color: rgb(38, 77, 228);

  /* RGBA — same as RGB + Alpha (opacity 0.0 to 1.0) */
  color: rgba(38, 77, 228, 0.5);   /* 50% transparent */

  /* HSL — Hue, Saturation, Lightness */
  color: hsl(228, 74%, 52%);
}

/* Background colours work the same way */
body {
  background-color: #f0f3ff;
}

div {
  background-color: rgba(0, 0, 0, 0.1);  /* 10% black overlay */
}`;

const codeBoxModel = `/* Every HTML element is a rectangular box */
/* The CSS Box Model has 4 layers from inside to outside: */

.box {
  /* 1. Content — the actual text or image */
  width: 200px;
  height: 100px;

  /* 2. Padding — space INSIDE the border (between content & border) */
  padding: 20px;          /* all sides */
  padding: 10px 20px;     /* top/bottom  left/right */
  padding: 10px 20px 15px 5px;  /* top right bottom left */

  /* 3. Border — the visible line around the element */
  border: 2px solid #264de4;
  border-radius: 8px;     /* rounded corners */

  /* 4. Margin — space OUTSIDE the border (between elements) */
  margin: 16px;
  margin: 0 auto;         /* horizontally centre the element */
}`;

const codeFlexbox = `/* Flexbox — the easiest way to arrange items in a row or column */

.container {
  display: flex;              /* turn on flexbox */
  flex-direction: row;        /* arrange children left → right (default) */
  justify-content: center;    /* centre horizontally */
  align-items: center;        /* centre vertically */
  gap: 16px;                  /* space between items */
  flex-wrap: wrap;            /* wrap to next line if no space */
}

/* Each child item */
.item {
  flex: 1;                    /* grow equally to fill space */
  min-width: 200px;           /* but never smaller than 200px */
  padding: 20px;
  background-color: #eef;
  border-radius: 8px;
}

/* Common flex patterns */
.space-between { justify-content: space-between; }  /* spread out */
.column        { flex-direction: column; }           /* stack vertically */
.center-both   { justify-content: center; align-items: center; }`;

const codeGrid = `/* CSS Grid — best for 2D layouts (rows AND columns) */

.grid-container {
  display: grid;

  /* 3 equal-width columns */
  grid-template-columns: 1fr 1fr 1fr;

  /* Or use repeat() shorthand */
  grid-template-columns: repeat(3, 1fr);

  /* Responsive columns — auto-fill as many 200px columns as fit */
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));

  gap: 16px;                  /* space between grid cells */
}

/* Make an item span 2 columns */
.wide-item {
  grid-column: span 2;
}

/* Make an item span 3 rows */
.tall-item {
  grid-row: span 3;
}`;

const codeResponsive = `/* Media Queries — apply different styles at different screen sizes */

/* Default styles (mobile first) */
.container {
  padding: 16px;
  font-size: 14px;
}

/* Tablet — screens 768px and wider */
@media (min-width: 768px) {
  .container {
    padding: 32px;
    font-size: 16px;
  }
}

/* Desktop — screens 1024px and wider */
@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 48px;
  }
}

/* Common breakpoints */
/* 480px  — large phones     */
/* 768px  — tablets          */
/* 1024px — small desktops   */
/* 1280px — large desktops   */`;

const codeVariables = `/* CSS Variables (Custom Properties) */
/* Define them once, use everywhere */

/* Define variables in :root so they are global */
:root {
  --primary-color:   #264de4;
  --secondary-color: #ff6b6b;
  --text-color:      #333333;
  --bg-color:        #f5f5f5;
  --border-radius:   8px;
  --spacing-sm:      8px;
  --spacing-md:      16px;
  --spacing-lg:      32px;
}

/* Use them with var() */
button {
  background-color: var(--primary-color);
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--border-radius);
}

h1 {
  color: var(--text-color);
  margin-bottom: var(--spacing-lg);
}

/* Change a variable for dark mode! */
@media (prefers-color-scheme: dark) {
  :root {
    --text-color: #ffffff;
    --bg-color:   #1a1a1a;
  }
}`;

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl sm:text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span
        className="w-2 h-8 mr-3 rounded shrink-0"
        style={{ backgroundColor: ACCENT }}
      />
      {children}
    </h2>
  );
}

function CodeBlock({
  id,
  code,
  label = "Example",
  showTryIt = true,
  copiedId,
  onCopy,
}: {
  id: string;
  code: string;
  label?: string;
  showTryIt?: boolean;
  copiedId: string | null;
  onCopy: (code: string, id: string) => void;
}) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-3 sm:px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-xs sm:text-sm font-bold text-gray-900 truncate mr-2">
          {label}
        </span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onCopy(code, id)}
          className="h-8 text-gray-700 hover:text-gray-900 shrink-0"
        >
          {copiedId === id ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
      <div
        className="bg-white p-4 sm:p-6 overflow-x-auto"
        style={{ borderLeft: `4px solid ${ACCENT}` }}
      >
        <pre className="text-xs sm:text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>
      {showTryIt && (
        <div className="bg-[#E7E9EB] px-3 sm:px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
            style={{ backgroundColor: ACCENT }}
          >
            <Play className="w-4 h-4 mr-2" />
            Try it Yourself »
          </Button>
        </div>
      )}
    </div>
  );
}

function TipBox({
  emoji = "💡",
  title = "Tip",
  color = "yellow",
  children,
}: {
  emoji?: string;
  title?: string;
  color?: "yellow" | "blue" | "green" | "red";
  children: React.ReactNode;
}) {
  const map = {
    yellow: { bg: "bg-[#ffffcc]", border: "border-[#ffeb3b]" },
    blue:   { bg: "bg-[#eef4fb]", border: "border-[#264de4]" },
    green:  { bg: "bg-[#f0f9eb]", border: "border-[#6db33f]" },
    red:    { bg: "bg-[#fff0f0]", border: "border-[#e53e3e]" },
  };
  const s = map[color];
  return (
    <div className={`${s.bg} border-l-4 ${s.border} p-4 rounded my-6`}>
      <p className="text-xs sm:text-sm m-0 text-gray-800">
        <strong>
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

function ExplainTable({
  rows,
}: {
  rows: { keyword: string; meaning: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold">
        🔍 What each part means
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ keyword, meaning }) => (
          <div
            key={keyword}
            className="flex flex-col sm:flex-row gap-2 px-3 sm:px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start whitespace-nowrap">
              {keyword}
            </code>
            <span className="text-xs sm:text-sm text-gray-600">
              → {meaning}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepCard({
  step,
  title,
  desc,
}: {
  step: number;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-[#E7E9EB] rounded-lg border-l-4 border-gray-400">
      <div
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm shrink-0"
        style={{ backgroundColor: ACCENT }}
      >
        {step}
      </div>
      <div>
        <p className="font-bold text-gray-900 mb-0.5 text-sm sm:text-base">
          {title}
        </p>
        <p className="text-xs sm:text-sm text-gray-600 m-0">{desc}</p>
      </div>
    </div>
  );
}

// ─── Live preview swatch ──────────────────────────────────────────────────────
function ColourSwatch({
  hex,
  name,
  text = "white",
}: {
  hex: string;
  name: string;
  text?: string;
}) {
  return (
    <div
      className="rounded-lg p-3 sm:p-4 flex flex-col items-center justify-center text-center"
      style={{ backgroundColor: hex, color: text }}
    >
      <p className="font-bold text-xs sm:text-sm m-0">{name}</p>
      <p className="text-xs opacity-80 m-0 font-mono">{hex}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const CSSIntroPage = () => {
  const [activeItem, setActiveItem] = useState("CSS Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cbp = { copiedId, onCopy: handleCopy };

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">

        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ───────────────────────────────────────────────────────── */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={(item) => setActiveItem(item)}
          title="CSS Tutorial"
          icon={<Palette className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#264de4]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-14 lg:hidden z-50 p-3 text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          style={{ backgroundColor: ACCENT }}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        {/* ── Main Content ──────────────────────────────────────────────────── */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>Web Development</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>CSS</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                CSS HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Next Topic
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                CSS Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Make your web pages beautiful — colours, fonts, layouts and more!
              </p>

              {/* Version badge */}
              <div
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-6 text-white"
                style={{ backgroundColor: ACCENT }}
              >
                <Palette className="w-4 h-4" />
                CSS3 · The language of web design
              </div>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    No prior experience needed. If you know a little bit of
                    HTML, you are ready to start CSS. Every concept is explained
                    with plain English and live examples you can try yourself.
                  </p>
                </div>
              </div>

              {/* ── What is CSS ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is CSS? 🎨</SectionHeading>
                <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">CSS</strong> stands for{" "}
                    <strong className="text-gray-900">
                      Cascading Style Sheets
                    </strong>
                    . It is the language used to{" "}
                    <strong className="text-gray-900">
                      control the look and feel
                    </strong>{" "}
                    of a web page — colours, fonts, spacing, layout, and
                    animations.
                  </p>
                  <p>
                    While{" "}
                    <strong className="text-gray-900">HTML</strong> gives the
                    page its <em>structure</em> (headings, paragraphs, buttons),
                    CSS gives it its <em>style</em> — making it visually
                    attractive and easy to use.
                  </p>
                  <p>
                    CSS is one of the{" "}
                    <strong className="text-gray-900">
                      3 core languages every web developer must know
                    </strong>
                    , alongside HTML and JavaScript.
                  </p>
                </div>

                {/* HTML vs CSS vs JS analogy */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏠</span> Real-world analogy — Building a House
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { lang: "HTML", role: "The structure", desc: "Walls, floors, and roof — the skeleton of the house.", color: "border-orange-400 bg-orange-50" },
                      { lang: "CSS",  role: "The decoration", desc: "Paint, wallpaper, furniture — making it look beautiful.", color: "border-blue-400 bg-blue-50" },
                      { lang: "JS",   role: "The behaviour", desc: "Lights, doors, appliances — making things work and move.", color: "border-yellow-400 bg-yellow-50" },
                    ].map(({ lang, role, desc, color }) => (
                      <div key={lang} className={`p-3 rounded-lg border-l-4 ${color}`}>
                        <p className="font-bold text-gray-900 text-sm mb-0.5">{lang}</p>
                        <p className="text-xs font-semibold text-gray-700 mb-1">{role}</p>
                        <p className="text-xs text-gray-600 m-0">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* What CSS does */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[360px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Without CSS 😢", "With CSS 🎨"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Black text on white background only", "Any colour combination you can imagine"],
                        ["Browser default font (Times New Roman)", "Any font — Google Fonts, custom fonts"],
                        ["Elements stacked top to bottom", "Side by side, grids, or any layout"],
                        ["All text the same size", "Beautiful typographic hierarchy"],
                        ["No spacing or breathing room", "Precise margin and padding control"],
                        ["No visual feedback on interaction", "Hover effects, transitions, animations"],
                      ].map(([without, with_]) => (
                        <tr key={without} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs sm:text-sm">{without}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-800 font-medium text-xs sm:text-sm">{with_}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── 3 Ways to add CSS ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>3 Ways to Add CSS to HTML 📎</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-5">
                  There are three ways to include CSS in a web page. Each has
                  its own use case:
                </p>

                {/* Method cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  {[
                    {
                      num: "1",
                      name: "Inline CSS",
                      when: "Quick one-off style on a single element",
                      pro: "No extra files needed",
                      con: "Hard to maintain, overrides everything",
                      color: "border-orange-400 bg-orange-50",
                    },
                    {
                      num: "2",
                      name: "Internal CSS",
                      when: "Styles for a single HTML page",
                      pro: "All in one file",
                      con: "Can't share styles across pages",
                      color: "border-blue-400 bg-blue-50",
                    },
                    {
                      num: "3",
                      name: "External CSS",
                      when: "Styles shared across many pages",
                      pro: "One file controls the whole site",
                      con: "Requires a separate .css file",
                      color: "border-green-500 bg-green-50",
                    },
                  ].map(({ num, name, when, pro, con, color }) => (
                    <div key={name} className={`p-4 rounded-lg border-l-4 ${color}`}>
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs mb-2"
                        style={{ backgroundColor: ACCENT }}
                      >
                        {num}
                      </div>
                      <p className="font-bold text-gray-900 text-sm mb-2">{name}</p>
                      <p className="text-xs text-gray-600 mb-2">
                        <strong>Use when:</strong> {when}
                      </p>
                      <p className="text-xs text-green-700 mb-1">✅ {pro}</p>
                      <p className="text-xs text-red-600 m-0">❌ {con}</p>
                    </div>
                  ))}
                </div>

                {/* Inline */}
                <p className="text-xs sm:text-sm font-bold text-gray-800 mb-2">
                  Method 1 — Inline CSS (style attribute):
                </p>
                <CodeBlock id="inline" code={codeInline} label="Inline CSS" {...cbp} />

                {/* Internal */}
                <p className="text-xs sm:text-sm font-bold text-gray-800 mb-2">
                  Method 2 — Internal CSS (style tag in head):
                </p>
                <CodeBlock id="internal" code={codeInternal} label="Internal CSS" {...cbp} />

                {/* External */}
                <p className="text-xs sm:text-sm font-bold text-gray-800 mb-2">
                  Method 3 — External CSS (separate .css file) ✅ Recommended:
                </p>
                <CodeBlock id="external" code={codeExternal} label="styles.css — External stylesheet" {...cbp} />

                <TipBox emoji="✅" title="Best practice" color="green">
                  Always use <strong>External CSS</strong> for real projects.
                  One stylesheet controls the look of your entire website. When
                  you change one colour, it updates everywhere automatically.
                </TipBox>
              </section>

              {/* ── CSS Syntax & Selectors ──────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>CSS Syntax &amp; Selectors 🎯</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  CSS is written as{" "}
                  <strong className="text-gray-900">rules</strong>. Each rule
                  has a{" "}
                  <strong className="text-gray-900">selector</strong> (what to
                  style) and a{" "}
                  <strong className="text-gray-900">declaration block</strong>{" "}
                  (how to style it):
                </p>

                {/* Anatomy diagram */}
                <div className="my-6 rounded-lg overflow-hidden border border-gray-200">
                  <div className="bg-gray-800 text-white px-4 py-2 text-xs sm:text-sm font-bold">
                    🔬 Anatomy of a CSS Rule
                  </div>
                  <div className="bg-gray-50 p-4 sm:p-6 overflow-x-auto">
                    <div className="font-mono text-xs sm:text-sm min-w-[300px]">
                      <div className="flex flex-wrap gap-x-1">
                        <span
                          className="font-bold px-1 rounded"
                          style={{ color: ACCENT, backgroundColor: "#eef0ff" }}
                        >
                          h1
                        </span>
                        <span className="text-gray-700"> {"{"}</span>
                      </div>
                      <div className="ml-4 sm:ml-8 mt-1 space-y-1">
                        <div className="flex flex-wrap gap-x-1 items-center">
                          <span className="text-red-600">color</span>
                          <span className="text-gray-700">:</span>
                          <span className="text-green-700">blue</span>
                          <span className="text-gray-700">;</span>
                          <span className="text-gray-400 text-xs ml-2">← property: value;</span>
                        </div>
                        <div className="flex flex-wrap gap-x-1 items-center">
                          <span className="text-red-600">font-size</span>
                          <span className="text-gray-700">:</span>
                          <span className="text-green-700">24px</span>
                          <span className="text-gray-700">;</span>
                        </div>
                      </div>
                      <div className="text-gray-700">{"}"}</div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs">
                      <span>
                        <span
                          className="font-bold px-1 rounded"
                          style={{ color: ACCENT, backgroundColor: "#eef0ff" }}
                        >
                          h1
                        </span>{" "}
                        = Selector (what to style)
                      </span>
                      <span>
                        <span className="text-red-600 font-bold">color</span> = Property
                      </span>
                      <span>
                        <span className="text-green-700 font-bold">blue</span> = Value
                      </span>
                    </div>
                  </div>
                </div>

                <CodeBlock id="syntax" code={codeSyntax} label="CSS Selectors — 5 types" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "p { }",          meaning: "Element selector — targets ALL <p> tags on the page."                              },
                    { keyword: ".highlight { }",  meaning: "Class selector — targets any element with class='highlight'. Starts with a dot." },
                    { keyword: "#logo { }",       meaning: "ID selector — targets ONE element with id='logo'. Starts with a #."              },
                    { keyword: "h1, h2, h3 { }",  meaning: "Group selector — applies the same styles to multiple selectors at once."         },
                    { keyword: ".navbar a { }",   meaning: "Descendant selector — targets <a> tags that are inside a .navbar element."       },
                  ]}
                />

                {/* Selector specificity */}
                <p className="text-xs sm:text-sm font-bold text-gray-800 mb-3">
                  ⚡ Selector Specificity — which rule wins when there's a conflict?
                </p>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[340px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Selector Type", "Example", "Specificity Score", "Priority"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900 whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Inline style",   'style="color:red"', "1000", "🥇 Highest"],
                        ["ID selector",    "#header",           "100",  "🥈 High"   ],
                        ["Class selector", ".card",             "10",   "🥉 Medium" ],
                        ["Element selector","h1, p",            "1",    "4th Lowest"],
                        ["Universal",      "* { }",             "0",    "5th Lowest"],
                      ].map(([type, ex, score, priority]) => (
                        <tr key={type} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-medium text-gray-900 text-xs sm:text-sm">{type}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-600 whitespace-nowrap">{ex}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-xs sm:text-sm" style={{ color: ACCENT }}>{score}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-700">{priority}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Colours ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>CSS Colours 🌈</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  CSS supports many formats for writing colours. The most
                  common is the{" "}
                  <strong className="text-gray-900">hex code</strong> (like{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">#ff0000</code>{" "}
                  for red):
                </p>

                {/* Live colour swatches */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  <ColourSwatch hex="#264de4" name="CSS Blue"   text="white" />
                  <ColourSwatch hex="#ff6b6b" name="Coral Red"  text="white" />
                  <ColourSwatch hex="#2ecc71" name="Emerald"    text="white" />
                  <ColourSwatch hex="#f39c12" name="Orange"     text="white" />
                  <ColourSwatch hex="#9b59b6" name="Purple"     text="white" />
                  <ColourSwatch hex="#1abc9c" name="Turquoise"  text="white" />
                  <ColourSwatch hex="#34495e" name="Dark Slate" text="white" />
                  <ColourSwatch hex="#ecf0f1" name="Cloud"      text="#333"  />
                </div>

                <CodeBlock id="colors" code={codeColors} label="CSS Color formats" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "color: tomato",              meaning: "Named colour — CSS knows 140+ colour names like red, blue, coral, salmon."      },
                    { keyword: "color: #264de4",             meaning: "Hex code — 6 hex digits: 2 for red, 2 for green, 2 for blue. Most widely used."  },
                    { keyword: "color: rgb(38, 77, 228)",    meaning: "RGB — each number is 0–255 for red, green, blue."                                },
                    { keyword: "color: rgba(38, 77, 228, 0.5)", meaning: "RGBA — same as RGB but the 4th value (0.0–1.0) controls transparency."       },
                    { keyword: "color: hsl(228, 74%, 52%)", meaning: "HSL — Hue (0–360°), Saturation (%), Lightness (%). Great for colour themes."     },
                  ]}
                />
              </section>

              {/* ── Box Model ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>The CSS Box Model 📦</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Every element on a web page is a rectangular box. The{" "}
                  <strong className="text-gray-900">Box Model</strong> describes
                  the four layers of that box from the inside out:
                </p>

                {/* Box Model visual */}
                <div className="my-6 flex items-center justify-center">
                  <div className="relative w-full max-w-sm sm:max-w-md">
                    {/* Margin */}
                    <div
                      className="rounded-xl p-3 sm:p-4 text-center text-xs font-bold text-gray-700"
                      style={{ backgroundColor: "#fef9c3", border: "2px dashed #eab308" }}
                    >
                      <p className="m-0 mb-2 text-yellow-700">MARGIN — space outside the border</p>
                      {/* Border */}
                      <div
                        className="rounded-lg p-3 sm:p-4 text-center text-xs font-bold"
                        style={{ backgroundColor: "#fde8d8", border: "4px solid #f97316" }}
                      >
                        <p className="m-0 mb-2 text-orange-700">BORDER — the visible line</p>
                        {/* Padding */}
                        <div
                          className="rounded-md p-3 sm:p-4 text-center text-xs font-bold"
                          style={{ backgroundColor: "#d1fae5", border: "2px solid #10b981" }}
                        >
                          <p className="m-0 mb-2 text-green-700">PADDING — space inside the border</p>
                          {/* Content */}
                          <div
                            className="rounded p-2 sm:p-3 text-center text-xs font-bold text-white"
                            style={{ backgroundColor: ACCENT }}
                          >
                            CONTENT
                            <br />
                            <span className="opacity-75">Your text or image</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <CodeBlock id="boxmodel" code={codeBoxModel} label="CSS Box Model" {...cbp} />

                <TipBox emoji="💡" title="box-sizing tip" color="blue">
                  By default, padding and border are added{" "}
                  <em>on top of</em> the width you set. Add{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">
                    box-sizing: border-box;
                  </code>{" "}
                  to make padding and border fit{" "}
                  <em>inside</em> the width. This is almost always what you
                  want — most developers apply it to everything with{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">
                    * {"{"} box-sizing: border-box; {"}"}
                  </code>
                </TipBox>
              </section>

              {/* ── Flexbox ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Flexbox — Easy Row &amp; Column Layouts 📐</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  <strong className="text-gray-900">Flexbox</strong> is a CSS
                  layout system that makes it easy to arrange items in a{" "}
                  <strong className="text-gray-900">row or column</strong>, space
                  them out, and align them — even if you don't know their exact
                  size:
                </p>

                {/* Live flexbox demo */}
                <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gray-800 text-white px-4 py-2 text-xs sm:text-sm font-bold">
                    👁️ Live example — display: flex with gap
                  </div>
                  <div className="p-4 bg-gray-50">
                    <div className="flex flex-wrap gap-3 justify-center">
                      {["Item 1", "Item 2", "Item 3", "Item 4"].map((item) => (
                        <div
                          key={item}
                          className="px-4 py-3 rounded-lg text-white text-xs sm:text-sm font-bold text-center min-w-[80px]"
                          style={{ backgroundColor: ACCENT }}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 text-center mt-2 m-0">
                      flex container with gap: 12px and justify-content: center
                    </p>
                  </div>
                </div>

                <CodeBlock id="flexbox" code={codeFlexbox} label="CSS Flexbox" {...cbp} />

                {/* Flex properties quick ref */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Property", "Values", "What it does"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["display",          "flex",                           "Turn on flexbox"                       ],
                        ["flex-direction",   "row | column",                   "Arrange items left→right or top→bottom"],
                        ["justify-content",  "center | space-between | flex-end","Align items horizontally"            ],
                        ["align-items",      "center | flex-start | stretch",   "Align items vertically"               ],
                        ["gap",              "any length (px, rem…)",           "Space between items"                  ],
                        ["flex-wrap",        "wrap | nowrap",                   "Wrap items onto next line if needed"  ],
                        ["flex",             "1 | 2 | 0 1 auto…",              "How much space an item takes up"       ],
                      ].map(([prop, vals, desc]) => (
                        <tr key={prop} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs whitespace-nowrap" style={{ color: ACCENT }}>{prop}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-600 whitespace-nowrap hidden sm:table-cell">{vals}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm">{desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── CSS Grid ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>CSS Grid — 2D Layouts 🗂️</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  While Flexbox handles one direction (row <em>or</em> column),{" "}
                  <strong className="text-gray-900">CSS Grid</strong> handles
                  both at the same time — perfect for page layouts, card
                  grids, and dashboards:
                </p>

                {/* Live grid demo */}
                <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gray-800 text-white px-4 py-2 text-xs sm:text-sm font-bold">
                    👁️ Live example — grid-template-columns: repeat(3, 1fr)
                  </div>
                  <div className="p-4 bg-gray-50">
                    <div className="grid grid-cols-3 gap-3">
                      {["1", "2", "3", "4", "5", "6"].map((n) => (
                        <div
                          key={n}
                          className="p-3 sm:p-4 rounded-lg text-white text-xs sm:text-sm font-bold text-center"
                          style={{ backgroundColor: n === "1" ? ACCENT : `${ACCENT}99` }}
                        >
                          Item {n}
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 text-center mt-2 m-0">
                      3 equal columns with gap: 12px
                    </p>
                  </div>
                </div>

                <CodeBlock id="grid" code={codeGrid} label="CSS Grid" {...cbp} />

                <TipBox emoji="💡" title="Flexbox vs Grid — which to use?" color="blue">
                  Use <strong>Flexbox</strong> for one-dimensional layouts
                  (a row of buttons, a nav bar, a card's inner content). Use{" "}
                  <strong>Grid</strong> for two-dimensional layouts (a page
                  layout with header/sidebar/main, a photo gallery, a
                  dashboard). They work great together!
                </TipBox>
              </section>

              {/* ── Media Queries ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Responsive Design with Media Queries 📱
                </SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  <strong className="text-gray-900">Responsive design</strong>{" "}
                  means your website looks great on all screen sizes — phone,
                  tablet, and desktop.{" "}
                  <strong className="text-gray-900">Media queries</strong> let
                  you apply different CSS rules depending on the screen width:
                </p>
                <CodeBlock id="responsive" code={codeResponsive} label="Media Queries — responsive CSS" {...cbp} />

                {/* Breakpoints visual */}
                <div className="my-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { icon: "📱", label: "Mobile",  size: "< 768px",   note: "Default styles" },
                    { icon: "📟", label: "Tablet",  size: "≥ 768px",   note: "@media (min-width: 768px)" },
                    { icon: "💻", label: "Laptop",  size: "≥ 1024px",  note: "@media (min-width: 1024px)" },
                    { icon: "🖥️", label: "Desktop", size: "≥ 1280px",  note: "@media (min-width: 1280px)" },
                  ].map(({ icon, label, size, note }) => (
                    <div
                      key={label}
                      className="p-3 rounded-lg border border-gray-200 bg-gray-50 text-center hover:bg-white hover:shadow-sm transition-all"
                    >
                      <p className="text-2xl sm:text-3xl mb-1">{icon}</p>
                      <p className="font-bold text-gray-900 text-xs sm:text-sm mb-0.5">{label}</p>
                      <p className="font-mono text-xs text-gray-500 mb-1">{size}</p>
                      <p className="text-xs text-gray-400 m-0 leading-tight">{note}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="💡" title="Mobile-first is best" color="green">
                  Always write your default styles for{" "}
                  <strong>mobile</strong> first (no media query), then use{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">
                    min-width
                  </code>{" "}
                  media queries to add styles for larger screens. This is
                  called "mobile-first" design and is the industry standard.
                </TipBox>
              </section>

              {/* ── CSS Variables ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>CSS Variables — Reusable Values 🔁</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  <strong className="text-gray-900">CSS Variables</strong>{" "}
                  (also called custom properties) let you store a value once
                  and reuse it everywhere. Change the variable — and it updates
                  across your whole stylesheet instantly:
                </p>
                <CodeBlock id="variables" code={codeVariables} label="CSS Variables" {...cbp} />

                <TipBox emoji="🌙" title="Dark mode for free!" color="blue">
                  CSS Variables make dark mode trivially easy. Define colours
                  as variables, then override just the variable values inside a
                  <code className="bg-gray-200 px-1 rounded text-xs mx-1">
                    @media (prefers-color-scheme: dark)
                  </code>
                  block. Every element that uses{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">var()</code>{" "}
                  automatically switches — no extra code needed!
                </TipBox>
              </section>

              {/* ── Common CSS Properties ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Most Used CSS Properties 📋</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Property", "Example value", "What it controls"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900 whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["color",            "#333",                 "Text colour"                        ],
                        ["background-color", "#f5f5f5",              "Background fill colour"             ],
                        ["font-size",        "16px / 1rem",          "Text size"                          ],
                        ["font-family",      "'Arial', sans-serif",  "Typeface / font"                    ],
                        ["font-weight",      "bold / 700",           "Bold or thin text"                  ],
                        ["text-align",       "center / left / right","Horizontal text alignment"          ],
                        ["margin",           "16px / 0 auto",        "Space outside the element"          ],
                        ["padding",          "12px 24px",            "Space inside the element"           ],
                        ["border",           "1px solid #ccc",       "Visible border line"                ],
                        ["border-radius",    "8px / 50%",            "Rounded corners"                    ],
                        ["width / height",   "200px / 100%",         "Element dimensions"                 ],
                        ["display",          "flex / grid / block",  "How the element is displayed"       ],
                        ["position",         "relative / absolute",  "How the element is positioned"      ],
                        ["opacity",          "0.5",                  "Transparency (0 = invisible, 1 = solid)"],
                        ["cursor",           "pointer",              "Mouse cursor style on hover"        ],
                        ["transition",       "all 0.3s ease",        "Smooth animation between states"    ],
                        ["box-shadow",       "0 2px 8px #0002",      "Drop shadow behind element"         ],
                        ["overflow",         "hidden / scroll",      "What happens when content overflows"],
                      ].map(([prop, val, desc]) => (
                        <tr key={prop} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs whitespace-nowrap" style={{ color: ACCENT }}>{prop}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-600 whitespace-nowrap hidden sm:table-cell">{val}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm">{desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Step by step ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>How to Learn CSS — Step by Step 🪜</SectionHeading>
                <div className="space-y-3">
                  <StepCard step={1} title="Learn HTML first"             desc="CSS styles HTML elements. You need to know basic HTML (headings, paragraphs, divs) before CSS." />
                  <StepCard step={2} title="Link a CSS file"               desc='Create styles.css and add <link rel="stylesheet" href="styles.css"> in your HTML <head>.' />
                  <StepCard step={3} title="Style elements & classes"      desc="Practice element selectors (h1, p) and class selectors (.card) to target specific elements." />
                  <StepCard step={4} title="Master the Box Model"          desc="Understand content, padding, border, and margin — this is the foundation of all layouts." />
                  <StepCard step={5} title="Learn Flexbox"                 desc="Use display: flex to build navigation bars, card rows, and centered layouts easily." />
                  <StepCard step={6} title="Learn CSS Grid"                desc="Use display: grid for page layouts, image galleries, and complex two-dimensional designs." />
                  <StepCard step={7} title="Add Media Queries"             desc="Make your design responsive with @media queries — mobile first, then tablet, then desktop." />
                  <StepCard step={8} title="Use CSS Variables"             desc="Define colours and spacing as variables for a consistent, easy-to-maintain stylesheet." />
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-4 sm:p-6"
                  style={{ backgroundColor: ACCENT_LIGHT, borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle
                      className="w-4 h-4 sm:w-5 sm:h-5 mr-2 shrink-0"
                      style={{ color: ACCENT }}
                    />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "CSS was first proposed by Håkon Wium Lie in 1994 and became a W3C recommendation in 1996.",
                      "The word 'Cascading' in CSS refers to the priority system — more specific rules win over general ones.",
                      "CSS3 is not one single specification — it is split into many separate modules like Flexbox, Grid, Animations, and Colours.",
                      "There are over 500 CSS properties in the CSS specification — but you only need to know about 30 for 90% of design work.",
                      "CSS Grid was originally proposed by Microsoft and shipped in IE 10 in 2012, years before other browsers.",
                      "Tailwind CSS, Bootstrap, and Material UI are all built on top of regular CSS — learning CSS makes all of them easier.",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span
                          className="mr-2 font-bold shrink-0"
                          style={{ color: ACCENT }}
                        >
                          ✓
                        </span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ── Bottom Navigation ────────────────────────────────────────── */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  CSS HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-4 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-sm sm:text-lg text-gray-900">
                      Practice in the CSS Editor
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Write and preview CSS in real time — see your styles applied
                    instantly without any setup. Perfect for beginners!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open CSS Editor
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-4 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-sm sm:text-lg text-gray-900">
                      CSS Interview Preparation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your next frontend interview with common CSS
                    questions and clear, beginner-friendly answers.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Interview Preparation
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

export default CSSIntroPage;