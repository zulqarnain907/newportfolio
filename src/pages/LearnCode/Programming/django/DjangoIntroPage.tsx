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
  Shield,
  Package,
  Terminal,
  Database,
  Layers,
  BookOpen,
  Lightbulb,
  HelpCircle,
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";


// ─── Sidebar Data ─────────────────────────────────────────────────────────────

const sidebarSections: SidebarSection[] = [
  {
    title: "Django Tutorial",
    items: [
      "Django HOME",
      "Django Introduction",
      "Django Getting Started",
      "Django Create Project",
      "Django Create App",
      "Django Views",
      "Django URLs",
      "Django Templates",
      "Django Models",
      "Django Admin",
      "Django Forms",
      "Django Static Files",
      "Django Media Files",
      "Django Migrations",
      "Django QuerySets",
      "Django ORM",
    ],
  },
  {
    title: "Django Advanced",
    items: [
      "Django REST Framework",
      "Django Authentication",
      "Django Permissions",
      "Django Middleware",
      "Django Signals",
      "Django Custom Managers",
      "Django Class-Based Views",
      "Django Generic Views",
      "Django Testing",
      "Django Caching",
      "Django Email",
      "Django Celery",
    ],
  },
  {
    title: "Django Deployment",
    items: [
      "Django Settings",
      "Django PostgreSQL",
      "Django MySQL",
      "Django Gunicorn",
      "Django Nginx",
      "Django Docker",
      "Django Heroku",
      "Django AWS",
    ],
  },
];

// ─── Syntax Highlighter ───────────────────────────────────────────────────────

function highlight(src: string): string {
  return src
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/(#.*)/g, '<span style="color:#6A9955">$1</span>')
    .replace(
      /("""[\s\S]*?"""|\'\'\'[\s\S]*?\'\'\')/g,
      '<span style="color:#6A9955">$&</span>'
    )
    .replace(
      /(["'])(?:(?!\1)[^\\]|\\.)*?\1/g,
      '<span style="color:#CE9178">$&</span>'
    )
    .replace(
      /\b(import|from|return|def|class|if|else|elif|for|while|in|not|and|or|True|False|None|pass|break|continue|try|except|finally|with|as|raise|lambda|yield|async|await|self|super)\b/g,
      '<span style="color:#569CD6;font-weight:600">$1</span>'
    )
    .replace(
      /\b(models|views|urls|forms|admin|settings|CharField|IntegerField|TextField|BooleanField|DateField|ForeignKey|ManyToManyField|HttpResponse|render|redirect|get_object_or_404|path|include|CASCADE)\b/g,
      '<span style="color:#DCDCAA;font-weight:600">$1</span>'
    )
    .replace(
      /(@[a-zA-Z_]+)/g,
      '<span style="color:#C586C0;font-weight:700">$1</span>'
    );
}

// ─── Code Block ───────────────────────────────────────────────────────────────

interface CodeBlockProps {
  code: string;
  language?: string;
  showTryIt?: boolean;
  filename?: string;
}

function CodeBlock({ code, language = "python", showTryIt = false, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="dj-code-block">
      <div className="dj-code-top">
        <div className="dj-dots-row">
          <span className="dj-dot dj-red" />
          <span className="dj-dot dj-yellow" />
          <span className="dj-dot dj-green" />
          {filename && <span className="dj-filename">{filename}</span>}
          <span className="dj-lang-pill">{language.toUpperCase()}</span>
        </div>
        <button onClick={copy} className={`dj-copy-btn${copied ? " dj-copied" : ""}`}>
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="dj-code-body">
        <pre><code dangerouslySetInnerHTML={{ __html: highlight(code) }} /></pre>
      </div>
      {showTryIt && (
        <div className="dj-code-footer">
          <button className="dj-run-btn">
            <Play size={12} fill="white" /> Run it »
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Terminal Block ───────────────────────────────────────────────────────────

function TerminalBlock({ lines, title = "Terminal" }: { lines: string[]; title?: string }) {
  return (
    <div className="dj-terminal">
      <div className="dj-terminal-top">
        <span className="dj-dot dj-red" />
        <span className="dj-dot dj-yellow" />
        <span className="dj-dot dj-green" />
        <span className="dj-terminal-label">{title}</span>
      </div>
      <div className="dj-terminal-body">
        {lines.map((line, i) => (
          <div key={i} className="dj-terminal-line">
            {line.startsWith("#") ? (
              <span className="dj-comment">{line}</span>
            ) : (
              <>
                <span className="dj-prompt">$ </span>
                <span className="dj-cmd">{line}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Beginner Tip Box ─────────────────────────────────────────────────────────

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="dj-tip">
      <div className="dj-tip-icon"><Lightbulb size={16} color="#ca8a04" /></div>
      <div className="dj-tip-body">{children}</div>
    </div>
  );
}

// ─── Did You Know Box ─────────────────────────────────────────────────────────

function WhatDoesItMean({ term, meaning }: { term: string; meaning: string }) {
  return (
    <div className="dj-meaning">
      <HelpCircle size={15} color="#7c3aed" />
      <div>
        <span className="dj-meaning-term">"{term}" means: </span>
        <span className="dj-meaning-text">{meaning}</span>
      </div>
    </div>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="dj-feature-card">
      <div className="dj-feature-icon">{icon}</div>
      <div className="dj-feature-title">{title}</div>
      <div className="dj-feature-desc">{desc}</div>
    </div>
  );
}

// ─── Step Item ────────────────────────────────────────────────────────────────

function Step({ num, title, desc, cmd }: { num: number; title: string; desc: string; cmd?: string }) {
  return (
    <div className="dj-step">
      <div className="dj-step-num">{num}</div>
      <div className="dj-step-content">
        <div className="dj-step-title">{title}</div>
        <div className="dj-step-desc">{desc}</div>
        {cmd && <span className="dj-step-cmd">{cmd}</span>}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const DjangoIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Django Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Code Samples ─────────────────────────────────────────────────────────

  const codeView = `# views.py — This is where your page logic lives
from django.http import HttpResponse

# A "view" is just a Python function that returns a web page
def home(request):
    return HttpResponse("Hello! Welcome to my Django site 👋")`;

  const codeUrl = `# urls.py — This tells Django: "which URL should show which page?"
from django.urls import path
from . import views

urlpatterns = [
    # When someone visits  /  show the home view
    path('', views.home, name='home'),
]`;

  const codeTemplate = `<!-- templates/home.html — This is your HTML page -->
<!DOCTYPE html>
<html>
<head>
    <title>My Django Site</title>
</head>
<body>
    <!-- {{ name }} is replaced by real data from your view -->
    <h1>Hello, {{ name }}! 👋</h1>

    {% if is_logged_in %}
        <p>Welcome back! You are logged in.</p>
    {% else %}
        <p>Please log in to continue.</p>
    {% endif %}
</body>
</html>`;

  const codeModel = `# models.py — This is your database table in Python!
from django.db import models

# Think of this as creating a table called "Article"
class Article(models.Model):
    title   = models.CharField(max_length=200)   # text, max 200 chars
    content = models.TextField()                  # long text
    created = models.DateField(auto_now_add=True) # auto date

    # This shows the title when you print an Article object
    def __str__(self):
        return self.title`;

  const codeViewWithTemplate = `# views.py — Send data to your HTML template
from django.shortcuts import render
from .models import Article

def home(request):
    articles = Article.objects.all()  # get ALL articles from DB

    # Pass data to the template as a "context" dictionary
    return render(request, 'home.html', {
        'name': 'Ali',
        'articles': articles,
    })`;

  const codeAdmin = `# admin.py — Register your model to see it in admin panel
from django.contrib import admin
from .models import Article

# Now Article will appear in /admin dashboard
admin.site.register(Article)`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Fira+Code:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .dj-page {
          font-family: 'Nunito', sans-serif;
          background: #fdf8ff;
          min-height: 100vh;
          margin-top: 96px;
        }
        .dj-layout { display: flex; position: relative; align-items: flex-start; }

        /* ── FAB ── */
        .dj-fab {
          position: fixed; right: 20px; bottom: 24px;
          z-index: 60; width: 52px; height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7c3aed, #6d28d9);
          color: #fff; border: none;
          display: none; align-items: center; justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 24px #7c3aed55;
          transition: transform .15s;
        }
        .dj-fab:active { transform: scale(.92); }
        @media (max-width: 1023px) { .dj-fab { display: flex; } }

        /* ── Main ── */
        .dj-main { flex: 1; min-width: 0; padding: 32px 0 80px; }
        .dj-inner { max-width: 860px; margin: 0 auto; padding: 0 24px; }

        /* ── Breadcrumb ── */
        .dj-breadcrumb {
          display: flex; align-items: center; gap: 6px;
          font-size: 13px; color: #a3a3a3;
          margin-bottom: 22px; flex-wrap: wrap;
        }
        .dj-breadcrumb-active { color: #7c3aed; font-weight: 800; }

        /* ── Nav ── */
        .dj-nav-row {
          display: flex; justify-content: space-between;
          align-items: center; margin-bottom: 30px; gap: 12px;
        }
        .dj-nav-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 20px; border-radius: 8px;
          font-size: 13.5px; font-weight: 800;
          cursor: pointer; transition: all .15s;
          font-family: 'Nunito', sans-serif; white-space: nowrap;
        }
        .dj-btn-outline {
          background: #fff; color: #404040;
          border: 1.5px solid #d4d4d4;
          box-shadow: 0 1px 4px #0000000a;
        }
        .dj-btn-outline:hover { background: #f5f3ff; border-color: #c4b5fd; }
        .dj-btn-filled {
          background: linear-gradient(135deg, #7c3aed, #6d28d9);
          color: #fff; border: none;
          box-shadow: 0 3px 12px #7c3aed40;
        }
        .dj-btn-filled:hover { opacity: .92; transform: translateY(-1px); }

        /* ── Hero ── */
        .dj-hero {
          background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 60%, #ddd6fe 100%);
          border: 1.5px solid #c4b5fd;
          border-radius: 18px;
          padding: 34px 38px;
          margin-bottom: 40px;
          position: relative; overflow: hidden;
        }
        .dj-hero::before {
          content: '';
          position: absolute; top: -60px; right: -60px;
          width: 220px; height: 220px;
          background: radial-gradient(circle, #7c3aed1a 0%, transparent 70%);
          border-radius: 50%;
        }
        .dj-hero-version {
          position: absolute; top: 28px; right: 32px;
          background: #fff; border: 1.5px solid #c4b5fd;
          border-radius: 10px; padding: 7px 16px;
          font-size: 12px; font-weight: 800; color: #7c3aed;
        }
        @media (max-width: 600px) { .dj-hero-version { display: none; } }
        .dj-hero-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: #7c3aed; color: #fff;
          font-size: 11px; font-weight: 900;
          letter-spacing: .07em; text-transform: uppercase;
          padding: 4px 14px; border-radius: 20px; margin-bottom: 14px;
        }
        .dj-hero h1 {
          font-size: clamp(26px, 5vw, 38px);
          font-weight: 900; color: #3b0764;
          line-height: 1.2; margin-bottom: 14px;
        }
        .dj-hero p {
          color: #5b21b6; font-size: 15.5px;
          line-height: 1.8; max-width: 640px;
        }
        .dj-hero-emoji {
          position: absolute; bottom: 20px; right: 36px;
          font-size: 64px; opacity: .18;
          user-select: none;
        }
        @media (max-width: 600px) { .dj-hero-emoji { display: none; } }

        /* ── Section ── */
        .dj-section { margin-bottom: 44px; }
        .dj-section-title {
          display: flex; align-items: center; gap: 10px;
          font-size: 21px; font-weight: 900;
          color: #1a1a2e; margin-bottom: 6px;
        }
        .dj-section-bar {
          width: 4px; height: 26px;
          background: linear-gradient(180deg, #7c3aed, #a78bfa);
          border-radius: 4px; flex-shrink: 0;
        }
        .dj-section-subtitle {
          color: #525252; font-size: 14.5px;
          line-height: 1.7; margin-bottom: 14px;
        }

        /* ── Features Grid ── */
        .dj-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 14px;
        }
        .dj-feature-card {
          background: #fff; border: 1.5px solid #ede9fe;
          border-radius: 14px; padding: 18px;
          box-shadow: 0 2px 8px #7c3aed08;
          transition: transform .2s, box-shadow .2s, border-color .2s;
          cursor: default;
        }
        .dj-feature-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 28px #7c3aed14;
          border-color: #c4b5fd;
        }
        .dj-feature-icon { color: #7c3aed; margin-bottom: 10px; }
        .dj-feature-title { font-weight: 800; color: #1a1a2e; font-size: 14px; margin-bottom: 5px; }
        .dj-feature-desc { color: #737373; font-size: 13px; line-height: 1.5; }

        /* ── Prose Card ── */
        .dj-prose-card {
          background: #fff; border: 1.5px solid #ede9fe;
          border-radius: 14px; padding: 22px 28px;
          font-size: 15px; color: #3f3f46;
          line-height: 1.85; box-shadow: 0 2px 8px #7c3aed08;
        }
        .dj-prose-card p { margin-bottom: 14px; }
        .dj-prose-card p:last-child { margin-bottom: 0; }
        .dj-prose-card strong { color: #3b0764; }

        /* ── Code Block ── */
        .dj-code-block {
          border-radius: 14px; overflow: hidden;
          border: 1.5px solid #e5e5e5;
          box-shadow: 0 4px 24px #0000000d;
          margin-top: 14px;
        }
        .dj-code-top {
          background: #1e1b2e;
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
        }
        .dj-dots-row { display: flex; align-items: center; gap: 7px; }
        .dj-dot { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
        .dj-red { background: #ff5f57; }
        .dj-yellow { background: #febc2e; }
        .dj-green { background: #28c840; }
        .dj-filename {
          margin-left: 10px; color: #a78bfa;
          font-size: 12px; font-family: 'Fira Code', monospace;
        }
        .dj-lang-pill {
          margin-left: 6px;
          background: #7c3aed22; color: #c4b5fd;
          font-size: 10.5px; font-family: 'Fira Code', monospace;
          padding: 2px 8px; border-radius: 4px;
          font-weight: 700; letter-spacing: .04em;
        }
        .dj-copy-btn {
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 6px; padding: 4px 11px;
          color: #a3a3a3; cursor: pointer;
          font-size: 12px; display: flex; align-items: center; gap: 5px;
          transition: all .15s; font-family: 'Nunito', sans-serif;
        }
        .dj-copy-btn:hover { background: rgba(255,255,255,.16); color: #fff; }
        .dj-copy-btn.dj-copied { background: #16a34a22; border-color: #16a34a55; color: #4ade80; }
        .dj-code-body {
          background: #0d1117;
          padding: 20px 24px; overflow-x: auto;
        }
        .dj-code-body pre {
          font-family: 'Fira Code', monospace;
          font-size: 13.5px; line-height: 1.8;
          color: #d4d4d4; margin: 0;
        }
        .dj-code-footer {
          background: #f9f5ff; border-top: 1.5px solid #ede9fe;
          padding: 10px 16px; display: flex; justify-content: flex-end;
        }
        .dj-run-btn {
          background: linear-gradient(135deg, #7c3aed, #6d28d9);
          color: #fff; border: none; border-radius: 7px;
          padding: 7px 18px; font-weight: 800; font-size: 13px;
          cursor: pointer; display: flex; align-items: center; gap: 6px;
          font-family: 'Nunito', sans-serif;
          box-shadow: 0 2px 8px #7c3aed40;
          transition: opacity .15s, transform .15s;
        }
        .dj-run-btn:hover { opacity: .9; transform: translateY(-1px); }

        /* ── Terminal ── */
        .dj-terminal {
          border-radius: 14px; overflow: hidden;
          border: 1.5px solid #e5e5e5;
          box-shadow: 0 4px 24px #0000000d;
          margin-top: 14px;
        }
        .dj-terminal-top {
          background: #1e1b2e;
          display: flex; align-items: center; gap: 7px;
          padding: 10px 16px;
        }
        .dj-terminal-label {
          margin-left: 8px; color: #6d28d9;
          font-size: 12px; font-family: 'Fira Code', monospace;
        }
        .dj-terminal-body {
          background: #111; padding: 18px 24px;
          font-family: 'Fira Code', monospace;
          font-size: 13.5px; line-height: 2;
        }
        .dj-terminal-line { display: flex; align-items: baseline; }
        .dj-prompt { color: #a78bfa; margin-right: 6px; user-select: none; }
        .dj-cmd { color: #e2e8f0; }
        .dj-comment { color: #6A9955; font-style: italic; }

        /* ── Tip Box ── */
        .dj-tip {
          display: flex; gap: 12px; align-items: flex-start;
          background: #fffbeb; border: 1.5px solid #fde68a;
          border-radius: 12px; padding: 14px 18px;
          margin-top: 14px;
        }
        .dj-tip-icon { flex-shrink: 0; margin-top: 2px; }
        .dj-tip-body { font-size: 14px; color: #78350f; line-height: 1.7; }
        .dj-tip-body strong { color: #92400e; }

        /* ── Meaning Box ── */
        .dj-meaning {
          display: flex; gap: 10px; align-items: flex-start;
          background: #f5f3ff; border: 1.5px solid #ddd6fe;
          border-radius: 10px; padding: 12px 16px;
          margin-top: 10px; font-size: 13.5px;
        }
        .dj-meaning-term { font-weight: 800; color: #5b21b6; }
        .dj-meaning-text { color: #4c1d95; line-height: 1.6; }

        /* ── MVT Diagram ── */
        .dj-mvt {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px; margin-top: 14px;
        }
        @media (max-width: 560px) { .dj-mvt { grid-template-columns: 1fr; } }
        .dj-mvt-card {
          border-radius: 14px; padding: 20px 18px;
          text-align: center;
        }
        .dj-mvt-model { background: linear-gradient(135deg, #f0fdf4, #dcfce7); border: 1.5px solid #bbf7d0; }
        .dj-mvt-view  { background: linear-gradient(135deg, #eff6ff, #dbeafe); border: 1.5px solid #93c5fd; }
        .dj-mvt-tmpl  { background: linear-gradient(135deg, #fff7ed, #ffedd5); border: 1.5px solid #fed7aa; }
        .dj-mvt-emoji { font-size: 30px; margin-bottom: 8px; }
        .dj-mvt-label { font-weight: 900; font-size: 16px; margin-bottom: 6px; }
        .dj-mvt-model .dj-mvt-label { color: #14532d; }
        .dj-mvt-view  .dj-mvt-label { color: #1e3a8a; }
        .dj-mvt-tmpl  .dj-mvt-label { color: #7c2d12; }
        .dj-mvt-desc { font-size: 13px; line-height: 1.5; }
        .dj-mvt-model .dj-mvt-desc { color: #166534; }
        .dj-mvt-view  .dj-mvt-desc { color: #1d4ed8; }
        .dj-mvt-tmpl  .dj-mvt-desc { color: #9a3412; }
        .dj-mvt-arrow {
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; color: #a78bfa;
          margin: 0 -4px;
        }
        @media (max-width: 560px) { .dj-mvt-arrow { transform: rotate(90deg); margin: -4px 0; } }

        /* ── Flow Steps (Request flow) ── */
        .dj-flow {
          display: flex; align-items: center;
          gap: 0; flex-wrap: wrap;
          margin-top: 14px;
        }
        .dj-flow-step {
          background: #fff; border: 1.5px solid #ede9fe;
          border-radius: 10px; padding: 12px 16px;
          text-align: center; flex: 1; min-width: 110px;
          box-shadow: 0 2px 8px #7c3aed08;
        }
        .dj-flow-step-num {
          width: 26px; height: 26px; border-radius: 50%;
          background: linear-gradient(135deg, #7c3aed, #a78bfa);
          color: #fff; font-weight: 900; font-size: 13px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 8px;
        }
        .dj-flow-step-title { font-weight: 800; font-size: 13px; color: #3b0764; }
        .dj-flow-step-desc { font-size: 12px; color: #737373; margin-top: 3px; line-height: 1.4; }
        .dj-flow-arrow { font-size: 20px; color: #c4b5fd; padding: 0 6px; flex-shrink: 0; }
        @media (max-width: 640px) {
          .dj-flow { flex-direction: column; }
          .dj-flow-arrow { transform: rotate(90deg); }
          .dj-flow-step { width: 100%; }
        }

        /* ── Install Steps ── */
        .dj-steps { display: flex; flex-direction: column; }
        .dj-step {
          display: flex; gap: 16px;
          padding-bottom: 22px; position: relative;
        }
        .dj-step:not(:last-child)::before {
          content: ''; position: absolute;
          left: 17px; top: 36px; width: 2px; bottom: 0;
          background: #ddd6fe;
        }
        .dj-step-num {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #7c3aed, #a78bfa);
          color: #fff; display: flex; align-items: center; justify-content: center;
          font-weight: 900; font-size: 14px; flex-shrink: 0;
          box-shadow: 0 3px 10px #7c3aed44;
        }
        .dj-step-content { flex: 1; padding-top: 6px; }
        .dj-step-title { font-weight: 800; color: #1a1a2e; font-size: 15px; margin-bottom: 4px; }
        .dj-step-desc { color: #737373; font-size: 14px; line-height: 1.6; }
        .dj-step-cmd {
          display: inline-block;
          background: #1e1b2e; color: #c4b5fd;
          font-family: 'Fira Code', monospace; font-size: 12.5px;
          padding: 4px 12px; border-radius: 6px; margin-top: 8px;
        }

        /* ── Note Box ── */
        .dj-note {
          background: linear-gradient(135deg, #fefce8, #fef9c3);
          border: 1.5px solid #fde68a;
          border-radius: 14px; padding: 20px 24px;
        }
        .dj-note-title {
          display: flex; align-items: center; gap: 8px;
          font-weight: 900; font-size: 15px;
          color: #78350f; margin-bottom: 12px;
        }
        .dj-note ul { padding-left: 20px; color: #92400e; font-size: 14px; line-height: 2.2; }
        .dj-note li strong { color: #78350f; }

        /* ── Table ── */
        .dj-table-wrap {
          overflow-x: auto; border-radius: 14px;
          border: 1.5px solid #ede9fe;
          box-shadow: 0 2px 8px #7c3aed08;
        }
        .dj-table { width: 100%; border-collapse: collapse; background: #fff; font-size: 14px; }
        .dj-table th {
          background: #3b0764; color: #fff;
          padding: 13px 18px; text-align: left;
          font-weight: 900; font-size: 13px;
        }
        .dj-table td {
          padding: 12px 18px;
          border-bottom: 1px solid #f5f3ff;
          color: #404040; vertical-align: top;
          line-height: 1.6;
        }
        .dj-table tr:last-child td { border-bottom: none; }
        .dj-table tr:nth-child(even) td { background: #faf5ff; }
        .dj-badge {
          display: inline-block; border-radius: 5px;
          padding: 2px 9px; font-size: 12px; font-weight: 800;
        }
        .dj-badge-purple { background: #ede9fe; color: #6d28d9; }
        .dj-badge-green  { background: #dcfce7; color: #15803d; }
        .dj-badge-blue   { background: #dbeafe; color: #1d4ed8; }

        /* ── Bottom Cards ── */
        .dj-cards-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 18px; margin-top: 14px;
        }
        @media (max-width: 560px) { .dj-cards-grid { grid-template-columns: 1fr; } }
        .dj-card-dark {
          background: linear-gradient(135deg, #1e1b2e, #2d1b69);
          border-radius: 16px; padding: 26px;
          box-shadow: 0 4px 24px #1e1b2e30;
          transition: transform .2s, box-shadow .2s;
        }
        .dj-card-dark:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #1e1b2e44; }
        .dj-card-light {
          background: linear-gradient(135deg, #f5f3ff, #ede9fe);
          border: 1.5px solid #c4b5fd;
          border-radius: 16px; padding: 26px;
          box-shadow: 0 4px 20px #7c3aed10;
          transition: transform .2s, box-shadow .2s;
        }
        .dj-card-light:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #7c3aed22; }
        .dj-card-emoji { font-size: 28px; margin-bottom: 10px; }
        .dj-card-title-dark  { font-weight: 900; color: #fff; font-size: 16px; margin-bottom: 8px; }
        .dj-card-title-light { font-weight: 900; color: #3b0764; font-size: 16px; margin-bottom: 8px; }
        .dj-card-desc-dark  { color: #a78bfa; font-size: 13.5px; line-height: 1.55; margin-bottom: 18px; }
        .dj-card-desc-light { color: #5b21b6; font-size: 13.5px; line-height: 1.55; margin-bottom: 18px; }
        .dj-card-btn {
          border: none; border-radius: 8px; padding: 9px 20px;
          font-weight: 800; font-size: 13px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'Nunito', sans-serif; transition: opacity .15s;
        }
        .dj-card-btn:hover { opacity: .88; }
        .dj-btn-violet { background: #7c3aed; color: #fff; }
        .dj-btn-dark   { background: #1e1b2e; color: #e9d5ff; }

        /* ── Divider ── */
        .dj-divider {
          border: none; border-top: 1.5px dashed #ddd6fe;
          margin: 8px 0 40px;
        }

        code.dj-inline {
          background: #f5f3ff; color: #6d28d9;
          font-family: 'Fira Code', monospace;
          font-size: 13px; padding: 2px 7px; border-radius: 5px;
        }
      `}</style>

      <div className="dj-page">
        <div className="dj-layout">

          {/* ── Sidebar ─────────────────────────────────────────────────── */}
          <Sidebar
            sections={sidebarSections}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            activeItem={activeItem}
            onItemClick={(item) => setActiveItem(item)}
            title="Django Tutorial"
            icon={<Code className="w-5 h-5" />}
            accentBgClass="bg-[#7c3aed]"
          />

          {/* ── Mobile FAB ──────────────────────────────────────────────── */}
          <button className="dj-fab top-14 left-0" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* ── Main ────────────────────────────────────────────────────── */}
          <main className="dj-main">
            <div className="dj-inner">

              {/* Breadcrumb */}
              <nav className="dj-breadcrumb">
                <Home size={14} />
                <ChevronRight size={13} />
                <span>Django</span>
                <ChevronRight size={13} />
                <span className="dj-breadcrumb-active">Introduction</span>
              </nav>

              {/* Nav */}
              <div className="dj-nav-row">
                <button className="dj-nav-btn dj-btn-outline"><ChevronLeft size={15} /> Django HOME</button>
                <button className="dj-nav-btn dj-btn-filled">Next <ChevronRight size={15} /></button>
              </div>

              {/* ── Hero ──────────────────────────────────────────────── */}
              <div className="dj-hero">
                <span className="dj-hero-version">Django 5.x</span>
                <div className="dj-hero-badge"><BookOpen size={12} /> Beginner Friendly</div>
                <h1>Django Introduction</h1>
                <p>
                  Django is a <strong>free, open-source web framework written in Python</strong>.
                  It helps you build websites super fast — without having to write everything from scratch.
                  Think of it as a <strong>ready-made toolkit</strong> for building websites with Python!
                </p>
                <div className="dj-hero-emoji">🐍</div>
              </div>

              {/* ── What is Django (beginner) ──────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Wait… What exactly IS Django?
                </h2>
                <p className="dj-section-subtitle">Don't worry — let's explain it in the simplest way possible 👇</p>
                <div className="dj-prose-card">
                  <p>
                    Imagine you want to build a website like Instagram or a blog. You'd need to handle
                    a <strong>lot</strong> of things — saving data to a database, showing pages to users,
                    handling logins, etc. Doing all that from zero takes months!
                  </p>
                  <p>
                    <strong>Django does all the hard stuff for you.</strong> It gives you ready-made
                    tools so you can focus on <em>what makes your site unique</em> — not on boring
                    boilerplate code.
                  </p>
                  <p>
                    Django was created in 2003 by <strong>Adrian Holovaty and Simon Willison</strong> while
                    working at a newspaper. They needed to build web apps <em>really fast</em> and
                    Django was their solution. It was released to the public in 2005 and is now maintained
                    by the <strong>Django Software Foundation</strong>.
                  </p>
                </div>
                <TipBox>
                  <strong>🎯 Simple Analogy:</strong> Django is like a <strong>house-building kit</strong>.
                  Instead of making bricks yourself, Django gives you all the bricks, windows, doors, and
                  tools already made. You just put them together the way you want!
                </TipBox>
              </section>

              <hr className="dj-divider" />

              {/* ── Who uses Django ───────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Who Uses Django?
                </h2>
                <p className="dj-section-subtitle">
                  Big companies trust Django. Here are some famous websites built with it:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12 }}>
                  {[
                    { emoji: "📸", name: "Instagram", note: "World's biggest photo app" },
                    { emoji: "🎸", name: "Disqus", note: "Used on millions of blogs" },
                    { emoji: "🚀", name: "Mozilla", note: "Firefox browser website" },
                    { emoji: "🌍", name: "National Geographic", note: "Famous magazine site" },
                    { emoji: "🎓", name: "Coursera", note: "Online learning platform" },
                    { emoji: "🏥", name: "US Govt Sites", note: "Government web portals" },
                  ].map((item) => (
                    <div key={item.name} style={{
                      background: "#fff", border: "1.5px solid #ede9fe",
                      borderRadius: 12, padding: "16px 14px", textAlign: "center",
                      boxShadow: "0 2px 8px #7c3aed08",
                    }}>
                      <div style={{ fontSize: 28, marginBottom: 6 }}>{item.emoji}</div>
                      <div style={{ fontWeight: 800, color: "#3b0764", fontSize: 14 }}>{item.name}</div>
                      <div style={{ color: "#a78bfa", fontSize: 12, marginTop: 3 }}>{item.note}</div>
                    </div>
                  ))}
                </div>
              </section>

              <hr className="dj-divider" />

              {/* ── Why Django ────────────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Why Should YOU Learn Django?
                </h2>
                <div className="dj-features-grid">
                  <FeatureCard icon={<Zap size={20} />}     title="Super Fast to Build" desc="Django includes login, admin panel, database tools — all built in!" />
                  <FeatureCard icon={<Shield size={20} />}  title="Very Secure"          desc="Protects against hacking, SQL injection & more — automatically" />
                  <FeatureCard icon={<Database size={20} />} title="Database Magic"      desc="Write Python code instead of SQL to talk to your database" />
                  <FeatureCard icon={<Layers size={20} />}  title="Free Admin Panel"     desc="Manage all your data via a beautiful UI — zero extra code" />
                  <FeatureCard icon={<Globe size={20} />}   title="Scales Big"           desc="Works for small blogs AND apps with millions of users" />
                  <FeatureCard icon={<Package size={20} />} title="Batteries Included"   desc='Django`s motto everything you need comes pre-packaged' />
                  <FeatureCard icon={<Terminal size={20} />} title="Python Based"        desc="If you know Python, you already know 50% of Django!" />
                  <FeatureCard icon={<BookOpen size={20} />} title="Best Docs Ever"      desc="Django has the most beginner-friendly documentation online" />
                </div>
              </section>

              <hr className="dj-divider" />

              {/* ── MVT Pattern ───────────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Django's MVT Pattern — How It's Organized
                </h2>
                <p className="dj-section-subtitle">
                  Django uses something called <strong>MVT</strong>. Don't panic — it just means Django splits your code into 3 clean parts:
                </p>

                <div className="dj-mvt">
                  <div className="dj-mvt-card dj-mvt-model">
                    <div className="dj-mvt-emoji">🗄️</div>
                    <div className="dj-mvt-label">Model</div>
                    <div className="dj-mvt-desc">Your <strong>database</strong>. Defines what data you store — like users, posts, products.</div>
                  </div>
                  <div className="dj-flow-arrow" style={{ display: "flex", alignItems: "center", fontSize: 24 }}>→</div>
                  <div className="dj-mvt-card dj-mvt-view">
                    <div className="dj-mvt-emoji">⚙️</div>
                    <div className="dj-mvt-label">View</div>
                    <div className="dj-mvt-desc">Your <strong>logic</strong>. Gets data from the Model and decides what to show the user.</div>
                  </div>
                  <div className="dj-flow-arrow" style={{ display: "flex", alignItems: "center", fontSize: 24 }}>→</div>
                  <div className="dj-mvt-card dj-mvt-tmpl">
                    <div className="dj-mvt-emoji">🖼️</div>
                    <div className="dj-mvt-label">Template</div>
                    <div className="dj-mvt-desc">Your <strong>HTML page</strong>. What the user actually sees in their browser.</div>
                  </div>
                </div>

                <WhatDoesItMean
                  term="MVT"
                  meaning="Model-View-Template. It's just a way to keep your code organized in 3 separate files so it doesn't become a messy spaghetti mess 🍝"
                />
              </section>

              <hr className="dj-divider" />

              {/* ── How a request works ───────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  What Happens When Someone Visits Your Site?
                </h2>
                <p className="dj-section-subtitle">
                  Here's exactly what Django does step-by-step when a user opens your website:
                </p>
                <div className="dj-flow">
                  {[
                    { n: 1, title: "Browser Sends Request", desc: 'User types "mysite.com"' },
                    { n: 2, title: "URLs.py", desc: "Django checks which view to call" },
                    { n: 3, title: "Views.py", desc: "Logic runs, fetches DB data" },
                    { n: 4, title: "Template", desc: "HTML is filled with data" },
                    { n: 5, title: "Browser Shows Page", desc: "User sees the final page!" },
                  ].map((s, i, arr) => (
                    <>
                      <div key={s.n} className="dj-flow-step">
                        <div className="dj-flow-step-num">{s.n}</div>
                        <div className="dj-flow-step-title">{s.title}</div>
                        <div className="dj-flow-step-desc">{s.desc}</div>
                      </div>
                      {i < arr.length - 1 && <div className="dj-flow-arrow">→</div>}
                    </>
                  ))}
                </div>
              </section>

              <hr className="dj-divider" />

              {/* ── First View ────────────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Your First Django View
                </h2>
                <p className="dj-section-subtitle">
                  A <strong>view</strong> is just a Python function. It receives a request from the browser and returns a response. That's it!
                </p>
                <CodeBlock code={codeView} language="python" filename="views.py" showTryIt />
                <WhatDoesItMean
  term="HttpResponse"
  meaning="It's Django's way of saying 'send this text/HTML back to the browser'. Think of it as Django writing a reply letter to the user's browser."
/>
              </section>

              {/* ── URLs ──────────────────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Connecting URLs to Views
                </h2>
                <p className="dj-section-subtitle">
                  Django needs to know: <em>"When someone visits this URL, which view should I call?"</em> That's what <strong>urls.py</strong> is for!
                </p>
                <CodeBlock code={codeUrl} language="python" filename="urls.py" />
                <TipBox>
                  <strong>Think of urls.py like a restaurant menu!</strong> The URL is the dish name
                  ("I want the homepage"), and the view is the chef who prepares it. The menu just
                  maps one to the other 🍽️
                </TipBox>
              </section>

              <hr className="dj-divider" />

              {/* ── Template ──────────────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Templates — Your HTML Pages
                </h2>
                <p className="dj-section-subtitle">
                  Templates are just HTML files, but with <strong>special Django tags</strong> that let you show Python data inside HTML.
                </p>
                <CodeBlock code={codeTemplate} language="html" filename="home.html" />
                <WhatDoesItMean
                  term="{{ name }}"
                  meaning="Double curly braces mean 'put a Python variable here'. So {{ name }} becomes 'Ali' (or whatever name you pass from the view)."
                />
                <WhatDoesItMean
                  term="{% if %}"
                  meaning="Curly brace with % means Django logic tags — like if/else conditions, for loops etc. inside your HTML."
                />
              </section>

              <hr className="dj-divider" />

              {/* ── Model ─────────────────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Models — Your Database in Python
                </h2>
                <p className="dj-section-subtitle">
                  Instead of writing SQL like <code className="dj-inline">CREATE TABLE articles...</code>,
                  Django lets you write a <strong>Python class</strong> and it creates the table for you automatically!
                </p>
                <CodeBlock code={codeModel} language="python" filename="models.py" />
                <TipBox>
                  <strong>No SQL needed!</strong> Django reads your Python class and automatically creates
                  the database table. Each <strong>field</strong> (like <code style={{ background: "#fef9c3", padding: "1px 5px", borderRadius: 4 }}>CharField</code>) becomes a column in the table.
                </TipBox>
              </section>

              {/* ── View with Template ────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Sending Database Data to a Template
                </h2>
                <p className="dj-section-subtitle">
                  Now let's <strong>combine</strong> the View + Model + Template together. Here's how a real view fetches articles from the database and shows them on a page:
                </p>
                <CodeBlock code={codeViewWithTemplate} language="python" filename="views.py" showTryIt />
                <WhatDoesItMean
  term="Article.objects.all()"
  meaning="This is Django's ORM (Object Relational Mapper). It's how you talk to the database in Python. 'Give me ALL the articles' — no SQL required!"
/>
              </section>

              <hr className="dj-divider" />

              {/* ── Admin ─────────────────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  The Django Admin Panel 🎉
                </h2>
                <p className="dj-section-subtitle">
                  This is one of Django's <strong>most loved features</strong>. With just 2 lines of code,
                  you get a <strong>complete admin dashboard</strong> to manage all your data!
                </p>
                <CodeBlock code={codeAdmin} language="python" filename="admin.py" />
                <TipBox>
                  After this, visit <strong>/admin</strong> in your browser and you'll see a beautiful
                  dashboard where you can add, edit, and delete Articles — with <strong>zero extra HTML or CSS!</strong>
                  Django built it all for you 🤯
                </TipBox>
              </section>

              <hr className="dj-divider" />

              {/* ── Django vs Others ──────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Django vs Other Frameworks
                </h2>
                <p className="dj-section-subtitle">Wondering how Django compares? Here's a simple breakdown:</p>
                <div className="dj-table-wrap">
                  <table className="dj-table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Django 🐍</th>
                        <th>Flask 🌶️</th>
                        <th>Express (Node) 🟢</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Language</strong></td>
                        <td>Python</td>
                        <td>Python</td>
                        <td>JavaScript</td>
                      </tr>
                      <tr>
                        <td><strong>Type</strong></td>
                        <td><span className="dj-badge dj-badge-purple">Full Framework</span></td>
                        <td><span className="dj-badge dj-badge-green">Micro Framework</span></td>
                        <td><span className="dj-badge dj-badge-blue">Minimal Framework</span></td>
                      </tr>
                      <tr>
                        <td><strong>Admin Panel</strong></td>
                        <td>✅ Built-in (free!)</td>
                        <td>❌ You build it</td>
                        <td>❌ You build it</td>
                      </tr>
                      <tr>
                        <td><strong>Database ORM</strong></td>
                        <td>✅ Built-in</td>
                        <td>❌ Add manually</td>
                        <td>❌ Add manually</td>
                      </tr>
                      <tr>
                        <td><strong>Best For</strong></td>
                        <td>Full websites, APIs</td>
                        <td>Small / simple apps</td>
                        <td>Real-time apps</td>
                      </tr>
                      <tr>
                        <td><strong>Learning Curve</strong></td>
                        <td>Medium</td>
                        <td>Easy</td>
                        <td>Medium</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <hr className="dj-divider" />

              {/* ── Install Steps ─────────────────────────────────── */}
              <section className="dj-section">
                <h2 className="dj-section-title">
                  <span className="dj-section-bar" />
                  Install Django in 5 Easy Steps
                </h2>
                <p className="dj-section-subtitle">Follow these steps in order — each one takes less than a minute:</p>
                <div className="dj-steps">
                  <Step num={1} title="Make sure Python is installed" desc="Django needs Python 3.8+. Check your version in terminal:" cmd="python --version" />
                  <Step num={2} title="Create a virtual environment" desc="A virtual environment keeps your project's packages separate from other projects. It's good practice!" cmd="python -m venv myenv" />
                  <Step num={3} title="Activate the virtual environment" desc="On Windows: myenv\\Scripts\\activate — On Mac/Linux use the command below:" cmd="source myenv/bin/activate" />
                  <Step num={4} title="Install Django" desc="Now install Django using pip (Python's package installer):" cmd="pip install django" />
                  <Step num={5} title="Create your first project!" desc="This creates all the Django files you need automatically:" cmd="django-admin startproject mysite" />
                </div>
                <TerminalBlock
                  title="Run Your Django Project"
                  lines={[
                    "cd mysite",
                    "python manage.py runserver",
                    "# Open http://127.0.0.1:8000 in your browser 🎉",
                  ]}
                />
                <TipBox>
                  When you see <strong>"The install worked successfully! Congratulations."</strong> in your browser — you've done it! Your first Django project is running 🎊
                </TipBox>
              </section>

              <hr className="dj-divider" />

              {/* ── Did You Know ──────────────────────────────────── */}
              <section className="dj-section">
                <div className="dj-note">
                  <div className="dj-note-title">
                    <CheckCircle size={17} color="#d97706" /> Cool Facts About Django
                  </div>
                  <ul>
                    <li>Django's name comes from <strong>Django Reinhardt</strong> — a famous jazz guitarist 🎸</li>
                    <li>The Django mascot is a <strong>pony 🐴</strong> — fans often say "I want a pony" when requesting features</li>
                    <li>Django has a <strong>"Don't Repeat Yourself" (DRY)</strong> philosophy — write code once, use everywhere</li>
                    <li><strong>Instagram</strong> was built with Django and scaled to <strong>1 billion users</strong> without switching frameworks</li>
                    <li>Django has over <strong>77,000 stars</strong> on GitHub and a massive global community</li>
                    <li>A fresh Django project gives you a <strong>working admin panel</strong> in under 5 minutes — no other framework does this!</li>
                  </ul>
                </div>
              </section>

              {/* ── Bottom Nav ────────────────────────────────────── */}
              <div className="dj-nav-row" style={{ marginBottom: 40 }}>
                <button className="dj-nav-btn dj-btn-outline"><ChevronLeft size={15} /> Django HOME</button>
                <button className="dj-nav-btn dj-btn-filled">Next <ChevronRight size={15} /></button>
              </div>

              {/* ── Bottom Cards ──────────────────────────────────── */}
              <div className="dj-cards-grid">
                <div className="dj-card-dark">
                  <div className="dj-card-emoji">🛠️</div>
                  <div className="dj-card-title-dark">Practice Django</div>
                  <div className="dj-card-desc-dark">Build a real blog, to-do app, or REST API step by step</div>
                  <button className="dj-card-btn dj-btn-violet">
                    Start Practice <ArrowRight size={14} />
                  </button>
                </div>
                <div className="dj-card-light">
                  <div className="dj-card-emoji">🎯</div>
                  <div className="dj-card-title-light">Django Interview Prep</div>
                  <div className="dj-card-desc-light">ORM, middleware, signals — top Django interview questions</div>
                  <button className="dj-card-btn dj-btn-dark">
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

export default DjangoIntroPage;