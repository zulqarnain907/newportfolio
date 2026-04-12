import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Zap,
  Globe,
  Server,
  Package,
  Terminal,
  Database,
  GitBranch,
  Cpu,
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";


// ─── Sidebar Data ─────────────────────────────────────────────────────────────

const sidebarSections: SidebarSection[] = [
  {
    title: "Node.js Basics",
    items: [
      "Node.js HOME",
      "What is Node.js?",
      "Why Learn Node.js?",
      "Install Node.js",
      "VS Code Setup",
      "First Node.js Program",
      "REPL",
      "Modules",
      "CommonJS vs ES Modules",
      "Nodemon"
    ],
  },

  {
    title: "Node.js Core Modules",
    items: [
      "HTTP Module",
      "File System (fs)",
      "Path Module",
      "OS Module",
      "Events",
      "Event Emitter",
      "Streams",
      "Buffers",
      "Process",
      "Timers",
      "Crypto"
    ],
  },

  {
    title: "NPM & Packages",
    items: [
      "What is NPM?",
      "package.json",
      "Install Packages",
      "Dependencies",
      "Dev Dependencies",
      "Semantic Versioning"
    ],
  },

  {
    title: "Express.js",
    items: [
      "What is Express.js?",
      "Install Express.js",
      "Create Server",
      "Routing",
      "Middleware",
      "Request Object",
      "Response Object",
      "Static Files",
      "Error Handling",
      "MVC Pattern"
    ],
  },

  {
    title: "REST API Development",
    items: [
      "REST API Intro",
      "CRUD Operations",
      "GET API",
      "POST API",
      "PUT API",
      "DELETE API",
      "Postman Testing",
      "Validation"
    ],
  },

  {
    title: "Databases",
    items: [
      "MongoDB with Node.js",
      "Mongoose",
      "MySQL with Node.js",
      "PostgreSQL with Node.js",
      "Prisma ORM"
    ],
  },

  {
    title: "Authentication & Security",
    items: [
      "Register/Login API",
      "JWT Authentication",
      "bcrypt Password Hashing",
      "Protected Routes",
      "Role Based Access",
      "CORS",
      "Helmet"
    ],
  },

  

  {
    title: "Advanced Backend",
    items: [
      "WebSockets",
      "GraphQL",
      "Redis Caching",
      "Microservices",
      "Queues",
      "Docker",
      "Testing",
      "Debugging"
    ],
  },

  {
    title: "Projects",
    items: [
      "Todo API",
      "Blog Backend",
      "E-commerce Backend",
      "Chat App Backend",
      "URL Shortener",
      "Auth System"
    ],
  },

  {
    title: "Interview Preparation",
    items: [
      "Node.js Interview Questions",
      "Express.js Questions",
      "JWT Questions",
      "Event Loop Questions",
      "Coding Challenges"
    ],
  },
];
// ─── Syntax Highlighter ───────────────────────────────────────────────────────

function highlight(src: string): string {
  return src
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/(\/\/.*)/g, '<span style="color:#6A9955">$1</span>')
    .replace(
      /(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g,
      '<span style="color:#CE9178">$&</span>'
    )
    .replace(
      /\b(require|module|exports|import|export|default|from|return|const|let|var|function|class|extends|new|if|else|for|while|of|in|async|await|true|false|null|undefined|throw|try|catch|finally)\b/g,
      '<span "">$1</span>'
    )
    .replace(
      /\b(console|process|Buffer|__dirname|__filename|setTimeout|setInterval|Promise|JSON|Math|Object|Array)\b/g,
      '<span style="color:#DCDCAA">$1</span>'
    )
    .replace(
      /\b([A-Z][a-zA-Z0-9]*)\b(?=\()/g,
      '<span style="color:#4EC9B0">$1</span>'
    );
}

// ─── Code Block Component ─────────────────────────────────────────────────────

interface CodeBlockProps {
  code: string;
  language?: string;
  showTryIt?: boolean;
  label?: string;
}

function CodeBlock({ code, language = "javascript", showTryIt = true, label }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="nd-code-block">
      <div className="nd-code-top">
        <div className="nd-dots">
          <span className="nd-dot nd-red" />
          <span className="nd-dot nd-yellow" />
          <span className="nd-dot nd-green" />
          {label && <span className="nd-file-label">{label}</span>}
          <span className="nd-lang-tag">{language.toUpperCase()}</span>
        </div>
        <button onClick={copy} className={`nd-copy-btn${copied ? " nd-copied" : ""}`}>
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <div className="nd-code-body">
        <pre>
          <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />
        </pre>
      </div>

      {showTryIt && (
        <div className="nd-code-footer">
          <button className="nd-try-btn">
            <Play size={12} fill="white" /> Run it »
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="nd-feature-card">
      <div className="nd-feature-icon">{icon}</div>
      <div className="nd-feature-title">{title}</div>
      <div className="nd-feature-desc">{desc}</div>
    </div>
  );
}

// ─── Inline Terminal Block ────────────────────────────────────────────────────

function TerminalBlock({ lines }: { lines: string[] }) {
  return (
    <div className="nd-terminal">
      <div className="nd-terminal-top">
        <span className="nd-dot nd-red" />
        <span className="nd-dot nd-yellow" />
        <span className="nd-dot nd-green" />
        <span className="nd-terminal-label">Terminal</span>
      </div>
      <div className="nd-terminal-body">
        {lines.map((line, i) => (
          <div key={i} className="nd-terminal-line">
            <span className="nd-prompt">$ </span>
            <span className="nd-cmd">{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const NodejsIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Node.js Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Code Samples ─────────────────────────────────────────────────────────

  const codeHello = `// hello.js
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, World! from Node.js');
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});`;

  const codeModules = `// math.js — create a module
function add(a, b) { return a + b; }
function multiply(a, b) { return a * b; }

module.exports = { add, multiply };

// app.js — use the module
const math = require('./math');

console.log(math.add(5, 3));       // 8
console.log(math.multiply(4, 7));  // 28`;

  const codeAsync = `// Async / Await with Promises
const fs = require('fs').promises;

async function readFile() {
  try {
    const data = await fs.readFile('data.txt', 'utf8');
    console.log('File content:', data);
  } catch (err) {
    console.error('Error reading file:', err.message);
  }
}

readFile();`;

  const codeExpress = `// Express.js — minimal REST API
const express = require('express');
const app = express();

app.use(express.json());

app.get('/api/users', (req, res) => {
  res.json([{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]);
});

app.post('/api/users', (req, res) => {
  const { name } = req.body;
  res.status(201).json({ id: 3, name });
});

app.listen(3000, () => console.log('API running on port 3000'));`;

  const codeEvents = `const EventEmitter = require('events');
const emitter = new EventEmitter();

// Register a listener
emitter.on('data', (payload) => {
  console.log('Received:', payload);
});

// Emit the event
emitter.emit('data', { id: 1, message: 'Hello Events!' });`;

  return (
    <>
      {/* ── Global Styles ──────────────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .nd-page {
          font-family: 'Sora', sans-serif;
          background: #f0fdf4;
          min-height: 100vh;
          margin-top: 96px;
        }

        .nd-layout {
          display: flex;
          position: relative;
          align-items: flex-start;
        }

        /* ── Mobile FAB ── */
        .nd-fab {
          position: fixed;
          right: 20px;
          bottom: 24px;
          z-index: 60;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(135deg, #16a34a, #15803d);
          color: #fff;
          border: none;
          display: none;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 24px #16a34a55;
          transition: transform .15s;
        }
        .nd-fab:active { transform: scale(.93); }
        @media (max-width: 1023px) { .nd-fab { display: flex; } }

        /* ── Main ── */
        .nd-main {
          flex: 1;
          min-width: 0;
          padding: 32px 0 80px;
        }
        .nd-inner {
          max-width: 850px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* ── Breadcrumb ── */
        .nd-breadcrumb {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: #a3a3a3;
          margin-bottom: 22px;
          flex-wrap: wrap;
        }
        .nd-breadcrumb-active { color: #16a34a; font-weight: 700; }

        /* ── Nav ── */
        .nd-nav-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          gap: 12px;
        }
        .nd-nav-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 20px;
          border-radius: 8px;
          font-size: 13.5px;
          font-weight: 700;
          cursor: pointer;
          transition: all .15s;
          font-family: 'Sora', sans-serif;
          white-space: nowrap;
        }
        .nd-btn-outline {
          background: #fff;
          color: #404040;
          border: 1.5px solid #d4d4d4;
          box-shadow: 0 1px 4px #0000000a;
        }
        .nd-btn-outline:hover { background: #f5f5f5; border-color: #a3a3a3; }
        .nd-btn-filled {
          background: linear-gradient(135deg, #16a34a, #15803d);
          color: #fff;
          border: none;
          box-shadow: 0 3px 12px #16a34a40;
        }
        .nd-btn-filled:hover { opacity: .92; transform: translateY(-1px); }

        /* ── Hero ── */
        .nd-hero {
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 60%, #d1fae5 100%);
          border: 1.5px solid #bbf7d0;
          border-radius: 16px;
          padding: 32px 36px;
          margin-bottom: 40px;
          position: relative;
          overflow: hidden;
        }
        .nd-hero::before {
          content: '';
          position: absolute;
          top: -50px; right: -50px;
          width: 200px; height: 200px;
          background: radial-gradient(circle, #16a34a1a 0%, transparent 70%);
          border-radius: 50%;
        }
        .nd-hero::after {
          content: '';
          position: absolute;
          bottom: -30px; left: 20%;
          width: 120px; height: 120px;
          background: radial-gradient(circle, #4ade8018 0%, transparent 70%);
          border-radius: 50%;
        }
        .nd-hero-version {
          position: absolute;
          top: 28px; right: 32px;
          background: #fff;
          border: 1.5px solid #bbf7d0;
          border-radius: 10px;
          padding: 7px 16px;
          font-size: 12px;
          font-weight: 700;
          color: #16a34a;
        }
        @media (max-width: 600px) { .nd-hero-version { display: none; } }
        .nd-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #16a34a;
          color: #fff;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .07em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 20px;
          margin-bottom: 14px;
        }
        .nd-hero h1 {
          font-size: clamp(26px, 5vw, 38px);
          font-weight: 800;
          color: #14532d;
          line-height: 1.2;
          margin-bottom: 14px;
        }
        .nd-hero p {
          color: #166534;
          font-size: 15.5px;
          line-height: 1.75;
          max-width: 620px;
        }

        /* ── Section ── */
        .nd-section { margin-bottom: 42px; }
        .nd-section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 21px;
          font-weight: 800;
          color: #171717;
          margin-bottom: 16px;
        }
        .nd-section-bar {
          width: 4px; height: 24px;
          background: linear-gradient(180deg, #16a34a, #4ade80);
          border-radius: 4px;
          flex-shrink: 0;
        }
        .nd-subtitle {
          color: #525252;
          font-size: 14px;
          margin-bottom: 4px;
          line-height: 1.6;
        }

        /* ── Features Grid ── */
        .nd-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(155px, 1fr));
          gap: 14px;
        }
        .nd-feature-card {
          background: #fff;
          border: 1.5px solid #e5e5e5;
          border-radius: 12px;
          padding: 18px;
          box-shadow: 0 2px 8px #0000000a;
          transition: transform .2s, box-shadow .2s, border-color .2s;
          cursor: default;
        }
        .nd-feature-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 28px #16a34a14;
          border-color: #bbf7d0;
        }
        .nd-feature-icon { color: #16a34a; margin-bottom: 10px; }
        .nd-feature-title { font-weight: 700; color: #171717; font-size: 14px; margin-bottom: 5px; }
        .nd-feature-desc { color: #737373; font-size: 13px; line-height: 1.5; }

        /* ── Prose Card ── */
        .nd-prose-card {
          background: #fff;
          border: 1.5px solid #e5e5e5;
          border-radius: 12px;
          padding: 22px 26px;
          font-size: 15px;
          color: #404040;
          line-height: 1.85;
          box-shadow: 0 2px 8px #0000000a;
        }
        .nd-prose-card p { margin-bottom: 12px; }
        .nd-prose-card p:last-child { margin-bottom: 0; }
        .nd-prose-card strong { color: #171717; }

        /* ── Code Block ── */
        .nd-code-block {
          border-radius: 12px;
          overflow: hidden;
          border: 1.5px solid #e5e5e5;
          box-shadow: 0 4px 24px #0000000d;
          margin-top: 14px;
        }
        .nd-code-top {
          background: #1c1917;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
        }
        .nd-dots { display: flex; align-items: center; gap: 7px; }
        .nd-dot {
          width: 11px; height: 11px;
          border-radius: 50%; display: inline-block;
        }
        .nd-red { background: #ff5f57; }
        .nd-yellow { background: #febc2e; }
        .nd-green { background: #28c840; }
        .nd-file-label {
          margin-left: 10px;
          color: #a8a29e;
          font-size: 12px;
          font-family: 'Fira Code', monospace;
        }
        .nd-lang-tag {
          margin-left: 6px;
          background: #16a34a22;
          color: #4ade80;
          font-size: 10.5px;
          font-family: 'Fira Code', monospace;
          padding: 2px 7px;
          border-radius: 4px;
          font-weight: 600;
          letter-spacing: .04em;
        }
        .nd-copy-btn {
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 6px;
          padding: 4px 11px;
          color: #a3a3a3;
          cursor: pointer;
          font-size: 12px;
          display: flex;
          align-items: center;
          gap: 5px;
          transition: all .15s;
          font-family: 'Sora', sans-serif;
        }
        .nd-copy-btn:hover { background: rgba(255,255,255,.16); color: #fff; }
        .nd-copy-btn.nd-copied { background: #16a34a22; border-color: #16a34a55; color: #4ade80; }
        .nd-code-body {
          background: #0d1117;
          padding: 20px 24px;
          overflow-x: auto;
        }
        .nd-code-body pre {
          font-family: 'Fira Code', monospace;
          font-size: 13.5px;
          line-height: 1.75;
          color: #d4d4d4;
          margin: 0;
        }
        .nd-code-footer {
          background: #f9fafb;
          border-top: 1.5px solid #e5e5e5;
          padding: 10px 16px;
          display: flex;
          justify-content: flex-end;
        }
        .nd-try-btn {
          background: linear-gradient(135deg, #16a34a, #15803d);
          color: #fff;
          border: none;
          border-radius: 7px;
          padding: 7px 18px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: 'Sora', sans-serif;
          box-shadow: 0 2px 8px #16a34a40;
          transition: opacity .15s, transform .15s;
        }
        .nd-try-btn:hover { opacity: .9; transform: translateY(-1px); }

        /* ── Terminal ── */
        .nd-terminal {
          border-radius: 12px;
          overflow: hidden;
          border: 1.5px solid #e5e5e5;
          box-shadow: 0 4px 24px #0000000d;
          margin-top: 14px;
        }
        .nd-terminal-top {
          background: #1c1917;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 10px 16px;
        }
        .nd-terminal-label {
          margin-left: 8px;
          color: #78716c;
          font-size: 12px;
          font-family: 'Fira Code', monospace;
        }
        .nd-terminal-body {
          background: #111;
          padding: 18px 24px;
          font-family: 'Fira Code', monospace;
          font-size: 13.5px;
          line-height: 2;
        }
        .nd-terminal-line { display: flex; align-items: baseline; }
        .nd-prompt { color: #4ade80; margin-right: 6px; user-select: none; }
        .nd-cmd { color: #e2e8f0; }

        /* ── Event Loop Callout ── */
        .nd-callout {
          background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
          border: 1.5px solid #bae6fd;
          border-radius: 12px;
          padding: 20px 24px;
        }
        .nd-callout-title {
          font-weight: 800;
          font-size: 15px;
          color: #0c4a6e;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .nd-callout ul {
          padding-left: 18px;
          color: #075985;
          font-size: 14px;
          line-height: 2.1;
        }
        .nd-callout li strong { color: #0c4a6e; }

        /* ── Note ── */
        .nd-note {
          background: linear-gradient(135deg, #fefce8, #fef9c3);
          border: 1.5px solid #fde68a;
          border-radius: 12px;
          padding: 18px 22px;
        }
        .nd-note-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 800;
          font-size: 15px;
          color: #78350f;
          margin-bottom: 10px;
        }
        .nd-note ul {
          padding-left: 18px;
          color: #92400e;
          font-size: 14px;
          line-height: 2.1;
        }
        .nd-note li strong { color: #78350f; }

        /* ── Table ── */
        .nd-table-wrap {
          overflow-x: auto;
          border-radius: 12px;
          border: 1.5px solid #e5e5e5;
          box-shadow: 0 2px 8px #0000000a;
        }
        .nd-table {
          width: 100%;
          border-collapse: collapse;
          background: #fff;
          font-size: 14px;
        }
        .nd-table th {
          background: #14532d;
          color: #fff;
          padding: 12px 16px;
          text-align: left;
          font-weight: 700;
          font-size: 13px;
        }
        .nd-table td {
          padding: 11px 16px;
          border-bottom: 1px solid #f5f5f5;
          color: #404040;
          vertical-align: top;
        }
        .nd-table tr:last-child td { border-bottom: none; }
        .nd-table tr:nth-child(even) td { background: #f9fafb; }
        .nd-badge {
          display: inline-block;
          border-radius: 5px;
          padding: 2px 9px;
          font-size: 12px;
          font-weight: 700;
        }
        .nd-badge-green { background: #dcfce7; color: #15803d; }
        .nd-badge-blue  { background: #dbeafe; color: #1d4ed8; }
        .nd-badge-gray  { background: #f4f4f5; color: #52525b; }

        /* ── Steps ── */
        .nd-steps { display: flex; flex-direction: column; }
        .nd-step {
          display: flex;
          gap: 16px;
          padding-bottom: 22px;
          position: relative;
        }
        .nd-step:not(:last-child)::before {
          content: '';
          position: absolute;
          left: 17px; top: 36px;
          width: 2px; bottom: 0;
          background: #bbf7d0;
        }
        .nd-step-num {
          width: 36px; height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #16a34a, #4ade80);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 14px;
          flex-shrink: 0;
          box-shadow: 0 3px 10px #16a34a44;
        }
        .nd-step-content { flex: 1; padding-top: 6px; }
        .nd-step-title { font-weight: 700; color: #171717; font-size: 15px; margin-bottom: 4px; }
        .nd-step-desc { color: #737373; font-size: 13.5px; line-height: 1.55; }
        .nd-step-tag {
          display: inline-block;
          background: #14532d;
          color: #bbf7d0;
          font-family: 'Fira Code', monospace;
          font-size: 12px;
          padding: 2px 10px;
          border-radius: 5px;
          margin-top: 6px;
        }

        /* ── Bottom Cards ── */
        .nd-cards-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          margin-top: 14px;
        }
        @media (max-width: 560px) { .nd-cards-grid { grid-template-columns: 1fr; } }

        .nd-card-dark {
          background: linear-gradient(135deg, #171717, #262626);
          border-radius: 14px;
          padding: 24px;
          box-shadow: 0 4px 20px #17171722;
          transition: transform .2s, box-shadow .2s;
        }
        .nd-card-dark:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #17171733; }

        .nd-card-green {
          background: linear-gradient(135deg, #f0fdf4, #dcfce7);
          border: 1.5px solid #bbf7d0;
          border-radius: 14px;
          padding: 24px;
          box-shadow: 0 4px 20px #16a34a10;
          transition: transform .2s, box-shadow .2s;
        }
        .nd-card-green:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #16a34a20; }

        .nd-card-emoji { font-size: 26px; margin-bottom: 10px; }
        .nd-card-title-dark { font-weight: 800; color: #fff; font-size: 16px; margin-bottom: 8px; }
        .nd-card-title-green { font-weight: 800; color: #14532d; font-size: 16px; margin-bottom: 8px; }
        .nd-card-desc-dark { color: #a3a3a3; font-size: 13px; line-height: 1.55; margin-bottom: 18px; }
        .nd-card-desc-green { color: #166534; font-size: 13px; line-height: 1.55; margin-bottom: 18px; }

        .nd-card-btn {
          border: none;
          border-radius: 8px;
          padding: 8px 18px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'Sora', sans-serif;
          transition: opacity .15s;
        }
        .nd-card-btn:hover { opacity: .88; }
        .nd-btn-blue { background: #3b82f6; color: #fff; }
        .nd-btn-green-dark { background: #16a34a; color: #fff; }

        /* ── Divider ── */
        .nd-divider {
          border: none;
          border-top: 1.5px dashed #d4d4d4;
          margin: 8px 0 40px;
        }
      `}</style>

      <div className="nd-page">
        <div className="nd-layout">

          {/* ── Sidebar ───────────────────────────────────────────────────── */}
          <Sidebar
            sections={sidebarSections}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            activeItem={activeItem}
            onItemClick={(item) => setActiveItem(item)}
            title="Node.js Tutorial"
            icon={<Server className="w-5 h-5" />}
            accentBgClass="bg-[#16a34a]"
          />

          {/* ── Mobile FAB ────────────────────────────────────────────────── */}
          <button
            className="nd-fab left-0 top-14"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* ── Main Content ──────────────────────────────────────────────── */}
          <main className="nd-main">
            <div className="nd-inner">

              {/* Breadcrumb */}
              <nav className="nd-breadcrumb" aria-label="Breadcrumb">
                <Home size={14} />
                <ChevronRight size={13} />
                <span>Node.js</span>
                <ChevronRight size={13} />
                <span className="nd-breadcrumb-active">Introduction</span>
              </nav>

              {/* Top Nav */}
              <div className="nd-nav-row">
                <button className="nd-nav-btn nd-btn-outline">
                  <ChevronLeft size={15} /> Node.js HOME
                </button>
                <button className="nd-nav-btn nd-btn-filled">
                  Next <ChevronRight size={15} />
                </button>
              </div>

              {/* ── Hero ──────────────────────────────────────────────────── */}
              <div className="nd-hero">
                <span className="nd-hero-version">Node.js v20 LTS</span>
                <div className="nd-hero-badge">
                  <Server size={12} /> Tutorial
                </div>
                <h1>Node.js Introduction</h1>
                <p>
                  Node.js is a <strong>cross-platform, open-source JavaScript runtime</strong> built on Chrome's V8 engine. It lets you run JavaScript on the server — outside the browser — to build fast, scalable network applications.
                </p>
              </div>

              {/* ── What is Node.js ───────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  What is Node.js?
                </h2>
                <div className="nd-prose-card">
                  <p>
                    Node.js was created by <strong>Ryan Dahl</strong> in 2009. It was built to solve the "C10K problem" — how to handle 10,000 concurrent connections efficiently. Traditional server environments like PHP or Apache create a new thread per request, while Node.js handles everything on a <strong>single thread</strong> using an event loop.
                  </p>
                  <p>
                    Node.js uses an <strong>event-driven, non-blocking I/O model</strong> which makes it perfect for real-time apps, APIs, streaming services, and microservices. It's maintained by the <strong>OpenJS Foundation</strong> and has one of the largest ecosystems via <strong>npm</strong>.
                  </p>
                  <p>
                    Companies like <strong>Netflix, LinkedIn, Uber, PayPal, and NASA</strong> use Node.js in production because of its performance and developer productivity.
                  </p>
                </div>
              </section>

              <hr className="nd-divider" />

              {/* ── Why Node.js ───────────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  Why Use Node.js?
                </h2>
                <div className="nd-features-grid">
                  <FeatureCard icon={<Zap size={20} />}    title="Non-blocking I/O"    desc="Handles thousands of concurrent requests without blocking" />
                  <FeatureCard icon={<Terminal size={20} />} title="JavaScript Everywhere" desc="Same language on frontend and backend" />
                  <FeatureCard icon={<Package size={20} />} title="npm Ecosystem"       desc="2M+ packages ready to install in seconds" />
                  <FeatureCard icon={<Cpu size={20} />}    title="V8 Engine"           desc="Google's blazing-fast JS execution engine" />
                  <FeatureCard icon={<Database size={20} />} title="Real-time Ready"   desc="WebSockets, chat apps, live dashboards built easy" />
                  <FeatureCard icon={<Globe size={20} />}  title="Cross-platform"      desc="Runs on Windows, macOS, and Linux identically" />
                  <FeatureCard icon={<GitBranch size={20} />} title="Microservices"    desc="Lightweight — ideal for service-oriented architectures" />
                  <FeatureCard icon={<Server size={20} />} title="Active LTS"          desc="Long-term support releases with guaranteed stability" />
                </div>
              </section>

              <hr className="nd-divider" />

              {/* ── Event Loop Callout ────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  How Node.js Works
                </h2>
                <div className="nd-callout">
                  <div className="nd-callout-title">
                    <Cpu size={17} color="#0284c7" /> The Event Loop — Node's Superpower
                  </div>
                  <ul>
                    <li>Node.js runs on a <strong>single-threaded event loop</strong></li>
                    <li>I/O operations (file, DB, network) are <strong>delegated to the OS</strong> asynchronously</li>
                    <li>When I/O completes, a <strong>callback is queued</strong> and executed on the event loop</li>
                    <li>This avoids thread context-switching and scales to <strong>millions of connections</strong></li>
                    <li>Under the hood, libuv provides the <strong>thread pool</strong> for truly async I/O</li>
                  </ul>
                </div>
              </section>

              <hr className="nd-divider" />

              {/* ── First HTTP Server ─────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  Your First Node.js Server
                </h2>
                <p className="nd-subtitle">
                  Node.js has a built-in <strong>http</strong> module — no need to install anything:
                </p>
                <CodeBlock code={codeHello} language="javascript" label="hello.js" />
              </section>

              {/* ── Run in Terminal ───────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  Run Your File
                </h2>
                <p className="nd-subtitle">Open your terminal and run:</p>
                <TerminalBlock lines={["node hello.js"]} />
                <p className="nd-subtitle" style={{ marginTop: 12 }}>
                  Then open <strong>http://localhost:3000</strong> in your browser. You'll see <em>Hello, World! from Node.js</em>.
                </p>
              </section>

              <hr className="nd-divider" />

              {/* ── Modules ───────────────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  Node.js Modules (CommonJS)
                </h2>
                <p className="nd-subtitle">
                  Node.js uses <strong>CommonJS</strong> module system by default — <code style={{ background: "#f4f4f5", padding: "1px 6px", borderRadius: 4, fontSize: 13 }}>require()</code> to import and <code style={{ background: "#f4f4f5", padding: "1px 6px", borderRadius: 4, fontSize: 13 }}>module.exports</code> to export:
                </p>
                <CodeBlock code={codeModules} language="javascript" />
              </section>

              {/* ── Async / Await ─────────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  Async / Await in Node.js
                </h2>
                <p className="nd-subtitle">
                  Handle asynchronous operations cleanly using <strong>async/await</strong> — built on top of Promises:
                </p>
                <CodeBlock code={codeAsync} language="javascript" />
              </section>

              <hr className="nd-divider" />

              {/* ── Express ───────────────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  Express.js — The Most Popular Framework
                </h2>
                <p className="nd-subtitle">
                  Install Express: <code style={{ background: "#f4f4f5", padding: "1px 6px", borderRadius: 4, fontSize: 13 }}>npm install express</code> — then build a REST API in minutes:
                </p>
                <CodeBlock code={codeExpress} language="javascript" label="server.js" />
              </section>

              {/* ── Events ────────────────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  Event Emitter
                </h2>
                <p className="nd-subtitle">
                  Node.js has a built-in <strong>EventEmitter</strong> class — the backbone of its event-driven architecture:
                </p>
                <CodeBlock code={codeEvents} language="javascript" />
              </section>

              <hr className="nd-divider" />

              {/* ── Node vs Browser ───────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  Node.js vs Browser JavaScript
                </h2>
                <div className="nd-table-wrap">
                  <table className="nd-table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Node.js</th>
                        <th>Browser JS</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Environment</strong></td>
                        <td>Server / CLI</td>
                        <td>Browser tab</td>
                      </tr>
                      <tr>
                        <td><strong>DOM Access</strong></td>
                        <td><span className="nd-badge nd-badge-gray">❌ No DOM</span></td>
                        <td><span className="nd-badge nd-badge-green">✅ Full DOM</span></td>
                      </tr>
                      <tr>
                        <td><strong>File System</strong></td>
                        <td><span className="nd-badge nd-badge-green">✅ fs module</span></td>
                        <td><span className="nd-badge nd-badge-gray">❌ Sandboxed</span></td>
                      </tr>
                      <tr>
                        <td><strong>Module System</strong></td>
                        <td>CommonJS / ESM</td>
                        <td>ESM (import/export)</td>
                      </tr>
                      <tr>
                        <td><strong>Global Object</strong></td>
                        <td><code>global</code></td>
                        <td><code>window</code></td>
                      </tr>
                      <tr>
                        <td><strong>Networking</strong></td>
                        <td><span className="nd-badge nd-badge-green">✅ Raw TCP/UDP</span></td>
                        <td><span className="nd-badge nd-badge-blue">Fetch / XHR</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <hr className="nd-divider" />

              {/* ── Install Steps ─────────────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  Getting Started in 4 Steps
                </h2>
                <div className="nd-steps">
                  {[
                    { title: "Download Node.js", desc: "Go to nodejs.org and download the LTS version (v20+). The installer also includes npm.", cmd: "# Check after install" },
                    { title: "Verify Installation", desc: "Open your terminal and check that Node and npm are installed correctly.", cmd: "node -v && npm -v" },
                    { title: "Create your first file", desc: 'Create a file called app.js and add: console.log("Hello Node.js!")', cmd: "touch app.js" },
                    { title: "Run it!", desc: "Execute your file with the node command and see the output in your terminal.", cmd: "node app.js" },
                  ].map((step, i) => (
                    <div className="nd-step" key={i}>
                      <div className="nd-step-num">{i + 1}</div>
                      <div className="nd-step-content">
                        <div className="nd-step-title">{step.title}</div>
                        <div className="nd-step-desc">{step.desc}</div>
                        <span className="nd-step-tag">{step.cmd}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <hr className="nd-divider" />

              {/* ── npm install commands ──────────────────────────────────── */}
              <section className="nd-section">
                <h2 className="nd-section-title">
                  <span className="nd-section-bar" />
                  Common npm Commands
                </h2>
                <TerminalBlock
                  lines={[
                    "npm init -y                    # create package.json",
                    "npm install express            # install a package",
                    "npm install -D nodemon         # dev dependency",
                    "npm run start                  # run start script",
                    "npm list                       # list installed packages",
                    "npm uninstall express          # remove a package",
                  ]}
                />
              </section>

              <hr className="nd-divider" />

              {/* ── Did You Know ──────────────────────────────────────────── */}
              <section className="nd-section">
                <div className="nd-note">
                  <div className="nd-note-title">
                    <CheckCircle size={17} color="#d97706" /> Did You Know?
                  </div>
                  <ul>
                    <li>Node.js can handle <strong>over 1 million concurrent connections</strong> on a single server</li>
                    <li><strong>npm</strong> is the world's largest software registry with 2M+ packages</li>
                    <li>Node.js v18+ has a built-in <strong>fetch API</strong> — no need for axios for simple requests</li>
                    <li>Node.js <strong>20 LTS</strong> introduced the native test runner — no Jest needed for basics</li>
                    <li><strong>Deno</strong> and <strong>Bun</strong> are modern Node.js alternatives, but Node has 15+ years of ecosystem lead</li>
                  </ul>
                </div>
              </section>

              {/* ── Bottom Nav ────────────────────────────────────────────── */}
              <div className="nd-nav-row" style={{ marginBottom: 40 }}>
                <button className="nd-nav-btn nd-btn-outline">
                  <ChevronLeft size={15} /> Node.js HOME
                </button>
                <button className="nd-nav-btn nd-btn-filled">
                  Next <ChevronRight size={15} />
                </button>
              </div>

              {/* ── Bottom Cards ──────────────────────────────────────────── */}
              <div className="nd-cards-grid">
                <div className="nd-card-dark">
                  <div className="nd-card-emoji">🚀</div>
                  <div className="nd-card-title-dark">Practice Node.js</div>
                  <div className="nd-card-desc-dark">Build real mini-projects — HTTP servers, REST APIs, CLI tools</div>
                  <button className="nd-card-btn nd-btn-blue">
                    Start Practice <ArrowRight size={14} />
                  </button>
                </div>

                <div className="nd-card-green">
                  <div className="nd-card-emoji">🎯</div>
                  <div className="nd-card-title-green">Node.js Interview Prep</div>
                  <div className="nd-card-desc-green">Event loop, streams, clustering — top questions asked at FAANG</div>
                  <button className="nd-card-btn nd-btn-green-dark">
                    Start <ExternalLink size={14} />
                  </button>
                </div>
              </div>

            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default NodejsIntroPage;