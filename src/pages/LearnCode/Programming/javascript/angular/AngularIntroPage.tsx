import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Code,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Zap,
  Globe,
  Layers,
  Shield,
  GitBranch,
  Box,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../../components/section/SideBarSection";


// ─── Sidebar Data ─────────────────────────────────────────────────────────────

const sidebarSections: SidebarSection[] = [
  {
    title: "Angular Tutorial",
    items: [
      "Angular HOME",
      "Angular Introduction",
      "Angular Getting Started",
      "Angular CLI",
      "Angular Modules",
      "Angular Components",
      "Angular Templates",
      "Angular Directives",
      "Angular Pipes",
      "Angular Services",
      "Angular Dependency Injection",
      "Angular Routing",
      "Angular Forms",
      "Angular Reactive Forms",
      "Angular HTTP Client",
      "Angular Observables",
      "Angular RxJS",
      "Angular Lifecycle Hooks",
      "Angular Input Output",
      "Angular ViewChild",
      "Angular ContentChild",
      "Angular Guards",
      "Angular Interceptors",
      "Angular Lazy Loading",
      "Angular Animations",
    ],
  },
  {
    title: "Advanced Angular",
    items: [
      "Angular Change Detection",
      "Angular OnPush Strategy",
      "Angular Signals",
      "Angular Standalone Components",
      "Angular State Management",
      "Angular NgRx",
      "Angular Testing",
      "Angular Unit Tests",
      "Angular E2E Tests",
      "Angular Performance",
    ],
  },
  {
    title: "Angular Ecosystem",
    items: [
      "Angular Material",
      "Angular CDK",
      "Angular PWA",
      "Angular SSR",
      "Angular Universal",
      "Angular Firebase",
      "Angular Deployment",
    ],
  },
];

// ─── Syntax Highlighter ───────────────────────────────────────────────────────

function highlight(src: string): string {
  return src
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(
      /(\/\/.*|\/\*[\s\S]*?\*\/)/g,
      '<span style="color:#6A9955">$1</span>'
    )
    .replace(
      /(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g,
      '<span style="color:#CE9178">$&</span>'
    )
    .replace(
      /\b(import|export|default|from|return|const|let|var|function|class|extends|new|if|else|for|while|of|in|async|await|true|false|null|undefined|@|decorator)\b/g,
      '<span style="color:#569CD6;font-weight:600">$1</span>'
    )
    .replace(
      /(@[A-Za-z]+)/g,
      '<span style="color:#DCDCAA;font-weight:700">$1</span>'
    )
    .replace(
      /(&lt;\/?[A-Za-z][A-Za-z0-9.-]*)/g,
      '<span style="color:#4EC9B0">$1</span>'
    );
}

// ─── Code Block Component ─────────────────────────────────────────────────────

interface CodeBlockProps {
  code: string;
  language?: string;
  showTryIt?: boolean;
}

function CodeBlock({ code, language = "typescript", showTryIt = true }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="ang-code-block">
      {/* Top bar */}
      <div className="ang-code-top">
        <div className="ang-dots">
          <span className="ang-dot red" />
          <span className="ang-dot yellow" />
          <span className="ang-dot green" />
          <span className="ang-lang">{language.toUpperCase()}</span>
        </div>
        <button onClick={copy} className={`ang-copy-btn${copied ? " copied" : ""}`}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code area */}
      <div className="ang-code-body">
        <pre>
          <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />
        </pre>
      </div>

      {/* Try it */}
      {showTryIt && (
        <div className="ang-code-footer">
          <button className="ang-try-btn">
            <Play size={13} fill="white" /> Try it Yourself »
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

function FeatureCard({ icon, title, desc }: FeatureCardProps) {
  return (
    <div className="ang-feature-card">
      <div className="ang-feature-icon">{icon}</div>
      <div className="ang-feature-title">{title}</div>
      <div className="ang-feature-desc">{desc}</div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const AngularIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Angular Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Code samples ──────────────────────────────────────────────────────────

  const codeComponent = `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`<h1>Hello, {{ title }}!</h1>\`,
})
export class AppComponent {
  title = 'My Angular App';
}`;

  const codeModule = `import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule],
  bootstrap: [AppComponent],
})
export class AppModule {}`;

  const codeTemplate = `<!-- Angular Template Syntax -->
<div *ngIf="isLoggedIn">
  <p>Welcome, {{ username }}!</p>
  <ul>
    <li *ngFor="let item of items">{{ item }}</li>
  </ul>
</div>

<button (click)="toggleLogin()">Toggle Login</button>
<input [(ngModel)]="username" placeholder="Enter name" />`;

  const codeService = `import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DataService {
  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('/api/users');
  }
}`;

  return (
    <>
      {/* ── Global Styles ──────────────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .ang-page {
          font-family: 'DM Sans', sans-serif;
          background: #f4f4f5;
          min-height: 100vh;
          margin-top: 96px;
        }

        .ang-layout {
          display: flex;
          position: relative;
          align-items: flex-start;
        }

        /* ── Mobile FAB ── */
        .ang-fab {
          position: fixed;
          right: 20px;
          bottom: 24px;
          z-index: 60;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(135deg, #dd0031, #c3002f);
          color: #fff;
          border: none;
          display: none;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 24px #dd003166;
          transition: transform .15s;
        }
        .ang-fab:active { transform: scale(.93); }
        @media (max-width: 1023px) { .ang-fab { display: flex; } }

        /* ── Main ── */
        .ang-main {
          flex: 1;
          min-width: 0;
          padding: 32px 0 80px;
        }

        .ang-inner {
          max-width: 840px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* ── Breadcrumb ── */
        .ang-breadcrumb {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: #a1a1aa;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }
        .ang-breadcrumb-current {
          color: #dd0031;
          font-weight: 700;
        }

        /* ── Nav buttons ── */
        .ang-nav-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          gap: 12px;
        }

        .ang-nav-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 20px;
          border-radius: 8px;
          font-size: 13.5px;
          font-weight: 700;
          cursor: pointer;
          transition: all .15s;
          font-family: 'DM Sans', sans-serif;
          white-space: nowrap;
        }
        .ang-nav-btn-outline {
          background: #fff;
          color: #3f3f46;
          border: 1.5px solid #e4e4e7;
          box-shadow: 0 1px 4px #0000000a;
        }
        .ang-nav-btn-outline:hover { background: #fafafa; border-color: #d4d4d8; }
        .ang-nav-btn-filled {
          background: linear-gradient(135deg, #dd0031, #c3002f);
          color: #fff;
          border: none;
          box-shadow: 0 3px 12px #dd003140;
        }
        .ang-nav-btn-filled:hover { opacity: .92; transform: translateY(-1px); }

        /* ── Page Header ── */
        .ang-hero {
          background: linear-gradient(135deg, #fff1f2 0%, #fff5f5 60%, #fef2f2 100%);
          border: 1.5px solid #fecdd3;
          border-radius: 16px;
          padding: 32px 36px;
          margin-bottom: 40px;
          position: relative;
          overflow: hidden;
        }
        .ang-hero::before {
          content: '';
          position: absolute;
          top: -40px; right: -40px;
          width: 180px; height: 180px;
          background: radial-gradient(circle, #dd003118 0%, transparent 70%);
          border-radius: 50%;
        }
        .ang-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #dd0031;
          color: #fff;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .07em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 20px;
          margin-bottom: 14px;
        }
        .ang-hero h1 {
          font-size: clamp(26px, 5vw, 38px);
          font-weight: 800;
          color: #18181b;
          line-height: 1.2;
          margin-bottom: 14px;
        }
        .ang-hero p {
          color: #52525b;
          font-size: 15.5px;
          line-height: 1.75;
          max-width: 620px;
        }
        .ang-hero-version {
          position: absolute;
          top: 28px; right: 32px;
          background: #fff;
          border: 1.5px solid #fecdd3;
          border-radius: 10px;
          padding: 8px 16px;
          font-size: 12px;
          font-weight: 700;
          color: #dd0031;
        }
        @media (max-width: 600px) { .ang-hero-version { display: none; } }

        /* ── Sections ── */
        .ang-section { margin-bottom: 40px; }

        .ang-section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 22px;
          font-weight: 800;
          color: #18181b;
          margin-bottom: 16px;
        }
        .ang-section-bar {
          width: 4px;
          height: 24px;
          background: linear-gradient(180deg, #dd0031, #ff6b6b);
          border-radius: 4px;
          flex-shrink: 0;
        }

        /* ── Feature Cards ── */
        .ang-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 14px;
        }
        .ang-feature-card {
          background: #fff;
          border: 1.5px solid #e4e4e7;
          border-radius: 12px;
          padding: 18px;
          box-shadow: 0 2px 8px #0000000a;
          transition: transform .2s, box-shadow .2s, border-color .2s;
          cursor: default;
        }
        .ang-feature-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 28px #dd003112;
          border-color: #fecdd3;
        }
        .ang-feature-icon {
          color: #dd0031;
          margin-bottom: 10px;
        }
        .ang-feature-title {
          font-weight: 700;
          color: #18181b;
          font-size: 14px;
          margin-bottom: 5px;
        }
        .ang-feature-desc {
          color: #71717a;
          font-size: 13px;
          line-height: 1.5;
        }

        /* ── Prose card ── */
        .ang-prose-card {
          background: #fff;
          border: 1.5px solid #e4e4e7;
          border-radius: 12px;
          padding: 22px 26px;
          font-size: 15px;
          color: #3f3f46;
          line-height: 1.8;
          box-shadow: 0 2px 8px #0000000a;
        }
        .ang-prose-card p { margin-bottom: 12px; }
        .ang-prose-card p:last-child { margin-bottom: 0; }
        .ang-prose-card strong { color: #18181b; }

        /* ── Code Block ── */
        .ang-code-block {
          border-radius: 12px;
          overflow: hidden;
          border: 1.5px solid #e4e4e7;
          box-shadow: 0 4px 24px #0000000d;
          margin-top: 14px;
        }
        .ang-code-top {
          background: #1c1c1e;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
        }
        .ang-dots { display: flex; align-items: center; gap: 7px; }
        .ang-dot {
          width: 11px; height: 11px; border-radius: 50%; display: inline-block;
        }
        .ang-dot.red { background: #ff5f57; }
        .ang-dot.yellow { background: #febc2e; }
        .ang-dot.green { background: #28c840; }
        .ang-lang {
          margin-left: 10px;
          color: #71717a;
          font-size: 11.5px;
          font-family: 'Fira Code', monospace;
          letter-spacing: .04em;
        }
        .ang-copy-btn {
          background: rgba(255,255,255,.1);
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 6px;
          padding: 4px 11px;
          color: #a1a1aa;
          cursor: pointer;
          font-size: 12px;
          display: flex;
          align-items: center;
          gap: 5px;
          transition: all .15s;
          font-family: 'DM Sans', sans-serif;
        }
        .ang-copy-btn:hover { background: rgba(255,255,255,.17); color: #fff; }
        .ang-copy-btn.copied { background: #16a34a22; border-color: #16a34a55; color: #22c55e; }
        .ang-code-body {
          background: #0d1117;
          padding: 20px 24px;
          overflow-x: auto;
        }
        .ang-code-body pre {
          font-family: 'Fira Code', monospace;
          font-size: 13.5px;
          line-height: 1.75;
          color: #d4d4d4;
          margin: 0;
        }
        .ang-code-footer {
          background: #f9f9fb;
          border-top: 1.5px solid #e4e4e7;
          padding: 10px 16px;
          display: flex;
          justify-content: flex-end;
        }
        .ang-try-btn {
          background: linear-gradient(135deg, #dd0031, #c3002f);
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
          font-family: 'DM Sans', sans-serif;
          box-shadow: 0 2px 8px #dd003140;
          transition: opacity .15s, transform .15s;
        }
        .ang-try-btn:hover { opacity: .9; transform: translateY(-1px); }

        /* ── Note / Callout ── */
        .ang-note {
          background: linear-gradient(135deg, #fef9c3, #fef3c7);
          border: 1.5px solid #fde68a;
          border-radius: 12px;
          padding: 18px 22px;
        }
        .ang-note-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 800;
          font-size: 15px;
          color: #92400e;
          margin-bottom: 10px;
        }
        .ang-note ul {
          padding-left: 18px;
          color: #78350f;
          font-size: 14px;
          line-height: 2;
        }
        .ang-note li strong { color: #92400e; }

        /* ── Comparison Table ── */
        .ang-table-wrap { overflow-x: auto; border-radius: 12px; border: 1.5px solid #e4e4e7; box-shadow: 0 2px 8px #0000000a; }
        .ang-table { width: 100%; border-collapse: collapse; background: #fff; font-size: 14px; }
        .ang-table th {
          background: #18181b;
          color: #fff;
          padding: 12px 16px;
          text-align: left;
          font-weight: 700;
          font-size: 13px;
        }
        .ang-table td {
          padding: 11px 16px;
          border-bottom: 1px solid #f4f4f5;
          color: #3f3f46;
          vertical-align: top;
        }
        .ang-table tr:last-child td { border-bottom: none; }
        .ang-table tr:nth-child(even) td { background: #fafafa; }
        .ang-badge-red {
          display: inline-block;
          background: #fee2e2; color: #b91c1c;
          border-radius: 5px; padding: 2px 8px;
          font-size: 12px; font-weight: 700;
        }
        .ang-badge-blue {
          display: inline-block;
          background: #dbeafe; color: #1d4ed8;
          border-radius: 5px; padding: 2px 8px;
          font-size: 12px; font-weight: 700;
        }
        .ang-badge-green {
          display: inline-block;
          background: #dcfce7; color: #15803d;
          border-radius: 5px; padding: 2px 8px;
          font-size: 12px; font-weight: 700;
        }

        /* ── Bottom Cards ── */
        .ang-cards-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          margin-top: 14px;
        }
        @media (max-width: 560px) { .ang-cards-grid { grid-template-columns: 1fr; } }

        .ang-card-dark {
          background: linear-gradient(135deg, #18181b, #27272a);
          border-radius: 14px;
          padding: 24px;
          box-shadow: 0 4px 20px #18181b20;
          transition: transform .2s, box-shadow .2s;
        }
        .ang-card-dark:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #18181b30; }

        .ang-card-warm {
          background: linear-gradient(135deg, #fff1f2, #fff5f5);
          border: 1.5px solid #fecdd3;
          border-radius: 14px;
          padding: 24px;
          box-shadow: 0 4px 20px #dd003110;
          transition: transform .2s, box-shadow .2s;
        }
        .ang-card-warm:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #dd003120; }

        .ang-card-emoji { font-size: 24px; margin-bottom: 10px; }
        .ang-card-title-dark { font-weight: 800; color: #fff; font-size: 16px; margin-bottom: 8px; }
        .ang-card-title-warm { font-weight: 800; color: #9f1239; font-size: 16px; margin-bottom: 8px; }
        .ang-card-desc-dark { color: #a1a1aa; font-size: 13px; line-height: 1.5; margin-bottom: 16px; }
        .ang-card-desc-warm { color: #be185d; font-size: 13px; line-height: 1.5; margin-bottom: 16px; }

        .ang-card-btn-blue {
          background: #3b82f6; color: #fff;
          border: none; border-radius: 8px;
          padding: 8px 18px; font-weight: 700;
          font-size: 13px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'DM Sans', sans-serif;
          transition: opacity .15s;
        }
        .ang-card-btn-blue:hover { opacity: .88; }

        .ang-card-btn-red {
          background: #dd0031; color: #fff;
          border: none; border-radius: 8px;
          padding: 8px 18px; font-weight: 700;
          font-size: 13px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'DM Sans', sans-serif;
          transition: opacity .15s;
        }
        .ang-card-btn-red:hover { opacity: .88; }

        /* ── Steps ── */
        .ang-steps { display: flex; flex-direction: column; gap: 0; }
        .ang-step {
          display: flex;
          gap: 16px;
          padding-bottom: 20px;
          position: relative;
        }
        .ang-step:not(:last-child)::before {
          content: '';
          position: absolute;
          left: 17px; top: 36px;
          width: 2px;
          bottom: 0;
          background: #fecdd3;
        }
        .ang-step-num {
          width: 36px; height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #dd0031, #ff6b6b);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800; font-size: 14px;
          flex-shrink: 0;
          box-shadow: 0 3px 10px #dd003140;
        }
        .ang-step-content { flex: 1; padding-top: 6px; }
        .ang-step-title { font-weight: 700; color: #18181b; font-size: 15px; margin-bottom: 4px; }
        .ang-step-desc { color: #71717a; font-size: 13.5px; line-height: 1.5; }

        /* ── Section divider ── */
        .ang-divider {
          border: none;
          border-top: 1.5px dashed #e4e4e7;
          margin: 10px 0 40px;
        }
      `}</style>

      <div className="ang-page">
        <div className="ang-layout">

          {/* ── Sidebar ───────────────────────────────────────────────────── */}
          <Sidebar
            sections={sidebarSections}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            activeItem={activeItem}
            onItemClick={(item) => setActiveItem(item)}
            title="Angular Tutorial"
            icon={<Code className="w-5 h-5" />}
            accentBgClass="bg-[#dd0031]"
          />

          {/* ── Mobile FAB ────────────────────────────────────────────────── */}
          <button
            className="ang-fab left-0 top-14"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* ── Main Content ──────────────────────────────────────────────── */}
          <main className="ang-main">
            <div className="ang-inner">

              {/* Breadcrumb */}
              <nav className="ang-breadcrumb" aria-label="Breadcrumb">
                <Home size={14} />
                <ChevronRight size={13} />
                <span>Angular</span>
                <ChevronRight size={13} />
                <span className="ang-breadcrumb-current">Introduction</span>
              </nav>

              {/* Top Nav */}
              <div className="ang-nav-row">
                <button className="ang-nav-btn ang-nav-btn-outline">
                  <ChevronLeft size={15} /> Angular HOME
                </button>
                <button className="ang-nav-btn ang-nav-btn-filled">
                  Next <ChevronRight size={15} />
                </button>
              </div>

              {/* ── Hero Header ─────────────────────────────────────── */}
              <div className="ang-hero">
                <span className="ang-hero-version">Angular v17+</span>
                <div className="ang-hero-badge">
                  <Code size={12} /> Tutorial
                </div>
                <h1>Angular Introduction</h1>
                <p>
                  Angular is a <strong>TypeScript-based open-source web framework</strong> developed and maintained by Google. It's a complete solution for building scalable, enterprise-grade single-page applications.
                </p>
              </div>

              {/* ── Why Angular ──────────────────────────────────────── */}
              <section className="ang-section">
                <h2 className="ang-section-title">
                  <span className="ang-section-bar" />
                  Why Use Angular?
                </h2>
                <div className="ang-features-grid">
                  <FeatureCard icon={<Shield size={20} />} title="TypeScript First" desc="Built-in type safety catches bugs before runtime" />
                  <FeatureCard icon={<Layers size={20} />} title="Opinionated MVC" desc="Clear architecture for large team projects" />
                  <FeatureCard icon={<Zap size={20} />} title="Two-Way Binding" desc="Sync UI and data model automatically" />
                  <FeatureCard icon={<Box size={20} />} title="Built-in DI" desc="Powerful dependency injection out-of-the-box" />
                  <FeatureCard icon={<GitBranch size={20} />} title="RxJS & Observables" desc="Reactive async programming patterns" />
                  <FeatureCard icon={<Globe size={20} />} title="Google Backed" desc="Long-term support and active maintenance" />
                </div>
              </section>

              <hr className="ang-divider" />

              {/* ── What is Angular ──────────────────────────────────── */}
              <section className="ang-section">
                <h2 className="ang-section-title">
                  <span className="ang-section-bar" />
                  What is Angular?
                </h2>
                <div className="ang-prose-card">
                  <p>
                    Angular (not to be confused with AngularJS) is a <strong>complete rewrite</strong> released in 2016. It uses <strong>TypeScript</strong> as its primary language and follows a component-based architecture.
                  </p>
                  <p>
                    Unlike React (a UI library) or Vue (progressive framework), Angular is a <strong>full MVC framework</strong> — it includes routing, HTTP client, forms, animations, and testing utilities out of the box.
                  </p>
                  <p>
                    Angular is widely used in <strong>enterprise applications</strong>, fintech, healthcare, and any project that benefits from strong conventions and scalable architecture.
                  </p>
                </div>
              </section>

              <hr className="ang-divider" />

              {/* ── Angular vs Others ────────────────────────────────── */}
              <section className="ang-section">
                <h2 className="ang-section-title">
                  <span className="ang-section-bar" />
                  Angular vs React vs Vue
                </h2>
                <div className="ang-table-wrap">
                  <table className="ang-table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Angular</th>
                        <th>React</th>
                        <th>Vue</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Type</strong></td>
                        <td><span className="ang-badge-red">Full Framework</span></td>
                        <td><span className="ang-badge-blue">UI Library</span></td>
                        <td><span className="ang-badge-green">Progressive FW</span></td>
                      </tr>
                      <tr>
                        <td><strong>Language</strong></td>
                        <td>TypeScript</td>
                        <td>JavaScript / JSX</td>
                        <td>JavaScript / SFC</td>
                      </tr>
                      <tr>
                        <td><strong>Data Binding</strong></td>
                        <td>Two-way</td>
                        <td>One-way</td>
                        <td>Two-way</td>
                      </tr>
                      <tr>
                        <td><strong>Learning Curve</strong></td>
                        <td>Steep</td>
                        <td>Moderate</td>
                        <td>Gentle</td>
                      </tr>
                      <tr>
                        <td><strong>Maintained by</strong></td>
                        <td>Google</td>
                        <td>Meta</td>
                        <td>Community</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <hr className="ang-divider" />

              {/* ── First Component ──────────────────────────────────── */}
              <section className="ang-section">
                <h2 className="ang-section-title">
                  <span className="ang-section-bar" />
                  Your First Angular Component
                </h2>
                <p style={{ color: "#52525b", fontSize: 14, marginBottom: 2 }}>
                  Every Angular app is built from <strong>Components</strong>. Here's the simplest one:
                </p>
                <CodeBlock code={codeComponent} language="typescript" />
              </section>

              {/* ── NgModule ─────────────────────────────────────────── */}
              <section className="ang-section">
                <h2 className="ang-section-title">
                  <span className="ang-section-bar" />
                  NgModule — The App's Root
                </h2>
                <p style={{ color: "#52525b", fontSize: 14, marginBottom: 2 }}>
                  Angular apps are organized into <strong>NgModules</strong> that group related components together:
                </p>
                <CodeBlock code={codeModule} language="typescript" />
              </section>

              <hr className="ang-divider" />

              {/* ── Template Syntax ──────────────────────────────────── */}
              <section className="ang-section">
                <h2 className="ang-section-title">
                  <span className="ang-section-bar" />
                  Angular Template Syntax
                </h2>
                <p style={{ color: "#52525b", fontSize: 14, marginBottom: 2 }}>
                  Angular templates use special directives and binding syntax:
                </p>
                <CodeBlock code={codeTemplate} language="html" />
              </section>

              {/* ── Services ─────────────────────────────────────────── */}
              <section className="ang-section">
                <h2 className="ang-section-title">
                  <span className="ang-section-bar" />
                  Services & Dependency Injection
                </h2>
                <p style={{ color: "#52525b", fontSize: 14, marginBottom: 2 }}>
                  Services are singleton classes used for shared logic — injected automatically via Angular's DI system:
                </p>
                <CodeBlock code={codeService} language="typescript" />
              </section>

              <hr className="ang-divider" />

              {/* ── Getting Started Steps ────────────────────────────── */}
              <section className="ang-section">
                <h2 className="ang-section-title">
                  <span className="ang-section-bar" />
                  Getting Started in 4 Steps
                </h2>
                <div className="ang-steps">
                  {[
                    { title: "Install Node.js & npm", desc: "Angular CLI requires Node.js 18+. Download from nodejs.org." },
                    { title: "Install Angular CLI", desc: 'Run: npm install -g @angular/cli — this gives you the "ng" command globally.' },
                    { title: "Create a new project", desc: 'Run: ng new my-app — the CLI will prompt you for routing and stylesheet format.' },
                    { title: "Serve your app", desc: 'Run: cd my-app && ng serve — open http://localhost:4200 in your browser.' },
                  ].map((step, i) => (
                    <div className="ang-step" key={i}>
                      <div className="ang-step-num">{i + 1}</div>
                      <div className="ang-step-content">
                        <div className="ang-step-title">{step.title}</div>
                        <div className="ang-step-desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <hr className="ang-divider" />

              {/* ── Did You Know ─────────────────────────────────────── */}
              <section className="ang-section">
                <div className="ang-note">
                  <div className="ang-note-title">
                    <CheckCircle size={17} color="#d97706" /> Did You Know?
                  </div>
                  <ul>
                    <li>Angular uses <strong>Zones (zone.js)</strong> for automatic change detection</li>
                    <li>Angular <strong>v17</strong> introduced standalone components as default — no NgModule needed!</li>
                    <li>Angular has a dedicated <strong>DevTools</strong> Chrome extension for debugging</li>
                    <li>Angular's new <strong>Signals API</strong> offers a fine-grained reactivity model</li>
                    <li>Google uses Angular internally for <strong>Google Cloud Console, Google Ads, Firebase Console</strong></li>
                  </ul>
                </div>
              </section>

              {/* ── Bottom Nav ───────────────────────────────────────── */}
              <div className="ang-nav-row" style={{ marginBottom: 40 }}>
                <button className="ang-nav-btn ang-nav-btn-outline">
                  <ChevronLeft size={15} /> Angular HOME
                </button>
                <button className="ang-nav-btn ang-nav-btn-filled">
                  Next <ChevronRight size={15} />
                </button>
              </div>

              {/* ── Bottom Cards ─────────────────────────────────────── */}
              <div className="ang-cards-grid">
                <div className="ang-card-dark">
                  <div className="ang-card-emoji">💻</div>
                  <div className="ang-card-title-dark">Practice Angular</div>
                  <div className="ang-card-desc-dark">Hands-on coding exercises to reinforce your Angular knowledge</div>
                  <button className="ang-card-btn-blue">
                    Start Practice <ArrowRight size={14} />
                  </button>
                </div>

                <div className="ang-card-warm">
                  <div className="ang-card-emoji">🎯</div>
                  <div className="ang-card-title-warm">Angular Interview Prep</div>
                  <div className="ang-card-desc-warm">Top Angular interview questions asked at top companies</div>
                  <button className="ang-card-btn-red">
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

export default AngularIntroPage;