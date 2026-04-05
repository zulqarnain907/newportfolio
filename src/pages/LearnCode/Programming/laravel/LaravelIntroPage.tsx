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
    title: "Laravel Tutorial",
    items: [
      "Laravel HOME",
      "Laravel Introduction",
      "Laravel Getting Started",
      "Laravel Installation",
      "Laravel Directory Structure",
      "Laravel Routing",
      "Laravel Controllers",
      "Laravel Views & Blade",
      "Laravel Models",
      "Laravel Migrations",
      "Laravel Eloquent ORM",
      "Laravel Relationships",
      "Laravel Middleware",
      "Laravel Authentication",
      "Laravel Forms & Validation",
      "Laravel File Storage",
      "Laravel Mail",
      "Laravel Queues",
      "Laravel Events",
      "Laravel Artisan CLI",
    ],
  },
  {
    title: "Laravel Advanced",
    items: [
      "Laravel API Resources",
      "Laravel Sanctum",
      "Laravel Passport",
      "Laravel Broadcasting",
      "Laravel Notifications",
      "Laravel Caching",
      "Laravel Testing",
      "Laravel Service Container",
      "Laravel Service Providers",
      "Laravel Facades",
      "Laravel Collections",
      "Laravel Localization",
    ],
  },
  {
    title: "Laravel Ecosystem",
    items: [
      "Laravel Livewire",
      "Laravel Inertia.js",
      "Laravel Nova",
      "Laravel Horizon",
      "Laravel Telescope",
      "Laravel Vapor",
      "Laravel Forge",
      "Laravel Deployment",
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
      /(\/\*[\s\S]*?\*\/)/g,
      '<span style="color:#6A9955">$&</span>'
    )
    .replace(
      /(["'])(?:(?!\1)[^\\]|\\.)*?\1/g,
      '<span style="color:#CE9178">$&</span>'
    )
    .replace(
      /\b(echo|return|function|class|extends|new|if|else|elseif|foreach|for|while|use|namespace|public|private|protected|static|array|true|false|null|throw|try|catch|finally|abstract|interface|implements|yield|match)\b/g,
      '<span style="color:#569CD6;font-weight:600">$1</span>'
    )
    .replace(
      /(\$[a-zA-Z_][a-zA-Z0-9_]*)/g,
      '<span style="color:#9CDCFE">$1</span>'
    )
    .replace(
      /\b(Route|Controller|Model|View|Blade|DB|Auth|Request|Response|Artisan|Schema|Migration|Eloquent|Collection|User|Post|Product|redirect|back|view|response|request|validate|make|create|find|where|all|first|save|delete|update|with|paginate|orderBy|hasMany|belongsTo|hasOne|belongsToMany|middleware|group|prefix|name|get|post|put|patch|delete|resource|apiResource|abort|session|config|env|storage|Mail|Queue|Event|dispatch|fire|listen|cache|Log|Hash|Str|Carbon|Validator)\b/g,
      '<span style="color:#DCDCAA;font-weight:600">$1</span>'
    )
    .replace(
      /(@[a-zA-Z]+(\([^)]*\))?)/g,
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

function CodeBlock({ code, language = "php", showTryIt = false, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="lv-code-block">
      <div className="lv-code-top">
        <div className="lv-dots-row">
          <span className="lv-dot lv-red" />
          <span className="lv-dot lv-yellow" />
          <span className="lv-dot lv-green" />
          {filename && <span className="lv-filename">{filename}</span>}
          <span className="lv-lang-pill">{language.toUpperCase()}</span>
        </div>
        <button onClick={copy} className={`lv-copy-btn${copied ? " lv-copied" : ""}`}>
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="lv-code-body">
        <pre><code dangerouslySetInnerHTML={{ __html: highlight(code) }} /></pre>
      </div>
      {showTryIt && (
        <div className="lv-code-footer">
          <button className="lv-run-btn">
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
    <div className="lv-terminal">
      <div className="lv-terminal-top">
        <span className="lv-dot lv-red" />
        <span className="lv-dot lv-yellow" />
        <span className="lv-dot lv-green" />
        <span className="lv-terminal-label">{title}</span>
      </div>
      <div className="lv-terminal-body">
        {lines.map((line, i) => (
          <div key={i} className="lv-terminal-line">
            {line.startsWith("#") ? (
              <span className="lv-comment">{line}</span>
            ) : (
              <>
                <span className="lv-prompt">$ </span>
                <span className="lv-cmd">{line}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tip Box ─────────────────────────────────────────────────────────────────

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="lv-tip">
      <div className="lv-tip-icon"><Lightbulb size={16} color="#b45309" /></div>
      <div className="lv-tip-body">{children}</div>
    </div>
  );
}

// ─── Meaning Box ─────────────────────────────────────────────────────────────

function WhatDoesItMean({ term, meaning }: { term: string; meaning: string }) {
  return (
    <div className="lv-meaning">
      <HelpCircle size={15} color="#e11d48" />
      <div>
        <span className="lv-meaning-term">"{term}" means: </span>
        <span className="lv-meaning-text">{meaning}</span>
      </div>
    </div>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="lv-feature-card">
      <div className="lv-feature-icon">{icon}</div>
      <div className="lv-feature-title">{title}</div>
      <div className="lv-feature-desc">{desc}</div>
    </div>
  );
}

// ─── Step ─────────────────────────────────────────────────────────────────────

function Step({ num, title, desc, cmd }: { num: number; title: string; desc: string; cmd?: string }) {
  return (
    <div className="lv-step">
      <div className="lv-step-num">{num}</div>
      <div className="lv-step-content">
        <div className="lv-step-title">{title}</div>
        <div className="lv-step-desc">{desc}</div>
        {cmd && <span className="lv-step-cmd">{cmd}</span>}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const LaravelIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Laravel Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Code Samples ─────────────────────────────────────────────────────────

  const codeHelloRoute = `<?php
// routes/web.php — This file handles ALL your website URLs

use Illuminate\\Support\\Facades\\Route;

// When someone visits "/" (homepage), show "Hello Laravel!"
Route::get('/', function () {
    return 'Hello Laravel! 🎉';
});

// When someone visits "/about", call the AboutController
Route::get('/about', [AboutController::class, 'index']);`;

  const codeController = `<?php
// app/Http/Controllers/PostController.php
// A controller handles the logic for a group of pages

namespace App\\Http\\Controllers;

use App\\Models\\Post;
use Illuminate\\Http\\Request;

class PostController extends Controller
{
    // Show all blog posts
    public function index()
    {
        $posts = Post::all(); // Get ALL posts from database

        // Pass posts to the "posts/index" blade template
        return view('posts.index', ['posts' => $posts]);
    }

    // Show a single post
    public function show($id)
    {
        $post = Post::find($id); // Find post by its ID
        return view('posts.show', compact('post'));
    }
}`;

  const codeBladeTemplate = `{{-- resources/views/posts/index.blade.php --}}
{{-- This is a Blade template — Laravel's HTML template system --}}

<!DOCTYPE html>
<html>
<head>
    <title>My Blog</title>
</head>
<body>
    <h1>All Blog Posts</h1>

    {{-- Loop through each post and show it --}}
    @foreach($posts as $post)
        <div class="post">
            <h2>{{ $post->title }}</h2>
            <p>{{ $post->body }}</p>
        </div>
    @endforeach

    {{-- Show a message if there are no posts --}}
    @if($posts->isEmpty())
        <p>No posts yet. Write your first one! ✍️</p>
    @endif
</body>
</html>`;

  const codeModel = `<?php
// app/Models/Post.php
// A Model = your database table in PHP class form

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Post extends Model
{
    // These fields can be mass-assigned (bulk saved)
    protected $fillable = ['title', 'body', 'user_id'];

    // One Post BELONGS TO one User
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // One Post can have many Comments
    public function comments()
    {
        return $this->hasMany(Comment::class);
    }
}`;

  const codeMigration = `<?php
// database/migrations/2024_01_01_create_posts_table.php
// A migration = instructions for creating a database table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Create the "posts" table with these columns
        Schema::create('posts', function (Blueprint $table) {
            $table->id();                        // Auto ID column
            $table->string('title');             // Title (short text)
            $table->text('body');                // Body (long text)
            $table->foreignId('user_id')         // Which user wrote it
                  ->constrained()
                  ->onDelete('cascade');
            $table->timestamps();               // created_at, updated_at
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('posts'); // Undo: delete the table
    }
};`;

  const codeEloquent = `<?php
// Eloquent ORM — talk to your database using PHP, not SQL!

// Get ALL posts
$posts = Post::all();

// Get posts where title contains "Laravel"
$posts = Post::where('title', 'like', '%Laravel%')->get();

// Get the newest 5 posts
$recent = Post::orderBy('created_at', 'desc')->take(5)->get();

// Create a new post
$post = Post::create([
    'title' => 'My First Post',
    'body'  => 'Hello World from Laravel!',
    'user_id' => 1,
]);

// Update a post
Post::find(1)->update(['title' => 'Updated Title']);

// Delete a post
Post::find(1)->delete();`;

  const codeValidation = `<?php
// Validation — check user input BEFORE saving to database

public function store(Request $request)
{
    // Laravel validates the form data automatically
    $validated = $request->validate([
        'title' => 'required|min:3|max:200', // must have, min 3 chars
        'body'  => 'required|min:10',        // must have, min 10 chars
        'email' => 'required|email|unique:users', // valid email, unique
    ]);

    // If validation passes, save to database
    Post::create($validated);

    // Redirect back with a success message
    return redirect('/posts')->with('success', 'Post created! 🎉');
}`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Fira+Code:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .lv-page {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #fff8f8;
          min-height: 100vh;
          margin-top: 96px;
        }
        .lv-layout { display: flex; position: relative; align-items: flex-start; }

        /* ── FAB ── */
        .lv-fab {
          position: fixed; right: 20px; bottom: 24px;
          z-index: 60; width: 52px; height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #e11d48, #be123c);
          color: #fff; border: none;
          display: none; align-items: center; justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 24px #e11d4855;
          transition: transform .15s;
        }
        .lv-fab:active { transform: scale(.92); }
        @media (max-width: 1023px) { .lv-fab { display: flex; } }

        /* ── Main ── */
        .lv-main { flex: 1; min-width: 0; padding: 32px 0 80px; }
        .lv-inner { max-width: 860px; margin: 0 auto; padding: 0 24px; }

        /* ── Breadcrumb ── */
        .lv-breadcrumb {
          display: flex; align-items: center; gap: 6px;
          font-size: 13px; color: #a3a3a3;
          margin-bottom: 22px; flex-wrap: wrap;
        }
        .lv-breadcrumb-active { color: #e11d48; font-weight: 800; }

        /* ── Nav ── */
        .lv-nav-row {
          display: flex; justify-content: space-between;
          align-items: center; margin-bottom: 30px; gap: 12px;
        }
        .lv-nav-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 20px; border-radius: 8px;
          font-size: 13.5px; font-weight: 800;
          cursor: pointer; transition: all .15s;
          font-family: 'Plus Jakarta Sans', sans-serif;
          white-space: nowrap;
        }
        .lv-btn-outline {
          background: #fff; color: #404040;
          border: 1.5px solid #e5e5e5;
          box-shadow: 0 1px 4px #0000000a;
        }
        .lv-btn-outline:hover { background: #fff1f2; border-color: #fda4af; }
        .lv-btn-filled {
          background: linear-gradient(135deg, #e11d48, #be123c);
          color: #fff; border: none;
          box-shadow: 0 3px 12px #e11d4840;
        }
        .lv-btn-filled:hover { opacity: .92; transform: translateY(-1px); }

        /* ── Hero ── */
        .lv-hero {
          background: linear-gradient(135deg, #fff1f2 0%, #ffe4e6 55%, #fecdd3 100%);
          border: 1.5px solid #fda4af;
          border-radius: 18px;
          padding: 34px 38px;
          margin-bottom: 40px;
          position: relative; overflow: hidden;
        }
        .lv-hero::before {
          content: '';
          position: absolute; top: -60px; right: -60px;
          width: 220px; height: 220px;
          background: radial-gradient(circle, #e11d481a 0%, transparent 70%);
          border-radius: 50%;
        }
        .lv-hero::after {
          content: '';
          position: absolute; bottom: -40px; left: 10%;
          width: 160px; height: 160px;
          background: radial-gradient(circle, #fb718518 0%, transparent 70%);
          border-radius: 50%;
        }
        .lv-hero-version {
          position: absolute; top: 28px; right: 32px;
          background: #fff; border: 1.5px solid #fda4af;
          border-radius: 10px; padding: 7px 16px;
          font-size: 12px; font-weight: 800; color: #e11d48;
        }
        @media (max-width: 600px) { .lv-hero-version { display: none; } }
        .lv-hero-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: #e11d48; color: #fff;
          font-size: 11px; font-weight: 900;
          letter-spacing: .07em; text-transform: uppercase;
          padding: 4px 14px; border-radius: 20px; margin-bottom: 14px;
        }
        .lv-hero h1 {
          font-size: clamp(26px, 5vw, 38px);
          font-weight: 900; color: #881337;
          line-height: 1.2; margin-bottom: 14px;
        }
        .lv-hero p {
          color: #9f1239; font-size: 15.5px;
          line-height: 1.8; max-width: 640px;
        }
        .lv-hero-logo {
          position: absolute; bottom: 16px; right: 36px;
          font-size: 72px; opacity: .15; user-select: none;
        }
        @media (max-width: 600px) { .lv-hero-logo { display: none; } }

        /* ── Section ── */
        .lv-section { margin-bottom: 44px; }
        .lv-section-title {
          display: flex; align-items: center; gap: 10px;
          font-size: 21px; font-weight: 900;
          color: #1a1a1a; margin-bottom: 8px;
        }
        .lv-section-bar {
          width: 4px; height: 26px;
          background: linear-gradient(180deg, #e11d48, #fb7185);
          border-radius: 4px; flex-shrink: 0;
        }
        .lv-section-subtitle {
          color: #525252; font-size: 14.5px;
          line-height: 1.7; margin-bottom: 14px;
        }

        /* ── Features ── */
        .lv-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(158px, 1fr));
          gap: 14px;
        }
        .lv-feature-card {
          background: #fff; border: 1.5px solid #ffe4e6;
          border-radius: 14px; padding: 18px;
          box-shadow: 0 2px 8px #e11d4808;
          transition: transform .2s, box-shadow .2s, border-color .2s;
          cursor: default;
        }
        .lv-feature-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 28px #e11d4814;
          border-color: #fda4af;
        }
        .lv-feature-icon { color: #e11d48; margin-bottom: 10px; }
        .lv-feature-title { font-weight: 800; color: #1a1a1a; font-size: 14px; margin-bottom: 5px; }
        .lv-feature-desc { color: #737373; font-size: 13px; line-height: 1.5; }

        /* ── Prose Card ── */
        .lv-prose-card {
          background: #fff; border: 1.5px solid #ffe4e6;
          border-radius: 14px; padding: 22px 28px;
          font-size: 15px; color: #3f3f46;
          line-height: 1.85; box-shadow: 0 2px 8px #e11d4808;
        }
        .lv-prose-card p { margin-bottom: 14px; }
        .lv-prose-card p:last-child { margin-bottom: 0; }
        .lv-prose-card strong { color: #881337; }

        /* ── Code Block ── */
        .lv-code-block {
          border-radius: 14px; overflow: hidden;
          border: 1.5px solid #e5e5e5;
          box-shadow: 0 4px 24px #0000000d;
          margin-top: 14px;
        }
        .lv-code-top {
          background: #1a0a0f;
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
        }
        .lv-dots-row { display: flex; align-items: center; gap: 7px; }
        .lv-dot { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
        .lv-red    { background: #ff5f57; }
        .lv-yellow { background: #febc2e; }
        .lv-green  { background: #28c840; }
        .lv-filename {
          margin-left: 10px; color: #fda4af;
          font-size: 12px; font-family: 'Fira Code', monospace;
        }
        .lv-lang-pill {
          margin-left: 6px;
          background: #e11d4820; color: #fda4af;
          font-size: 10.5px; font-family: 'Fira Code', monospace;
          padding: 2px 8px; border-radius: 4px;
          font-weight: 700; letter-spacing: .04em;
        }
        .lv-copy-btn {
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 6px; padding: 4px 11px;
          color: #a3a3a3; cursor: pointer;
          font-size: 12px; display: flex; align-items: center; gap: 5px;
          transition: all .15s; font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .lv-copy-btn:hover { background: rgba(255,255,255,.16); color: #fff; }
        .lv-copy-btn.lv-copied { background: #16a34a22; border-color: #16a34a55; color: #4ade80; }
        .lv-code-body {
          background: #0d1117;
          padding: 20px 24px; overflow-x: auto;
        }
        .lv-code-body pre {
          font-family: 'Fira Code', monospace;
          font-size: 13.5px; line-height: 1.8;
          color: #d4d4d4; margin: 0;
        }
        .lv-code-footer {
          background: #fff5f5; border-top: 1.5px solid #ffe4e6;
          padding: 10px 16px; display: flex; justify-content: flex-end;
        }
        .lv-run-btn {
          background: linear-gradient(135deg, #e11d48, #be123c);
          color: #fff; border: none; border-radius: 7px;
          padding: 7px 18px; font-weight: 800; font-size: 13px;
          cursor: pointer; display: flex; align-items: center; gap: 6px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          box-shadow: 0 2px 8px #e11d4840;
          transition: opacity .15s, transform .15s;
        }
        .lv-run-btn:hover { opacity: .9; transform: translateY(-1px); }

        /* ── Terminal ── */
        .lv-terminal {
          border-radius: 14px; overflow: hidden;
          border: 1.5px solid #e5e5e5;
          box-shadow: 0 4px 24px #0000000d;
          margin-top: 14px;
        }
        .lv-terminal-top {
          background: #1a0a0f;
          display: flex; align-items: center; gap: 7px;
          padding: 10px 16px;
        }
        .lv-terminal-label {
          margin-left: 8px; color: #fb7185;
          font-size: 12px; font-family: 'Fira Code', monospace;
        }
        .lv-terminal-body {
          background: #111; padding: 18px 24px;
          font-family: 'Fira Code', monospace;
          font-size: 13.5px; line-height: 2;
        }
        .lv-terminal-line { display: flex; align-items: baseline; }
        .lv-prompt { color: #fb7185; margin-right: 6px; user-select: none; }
        .lv-cmd { color: #e2e8f0; }
        .lv-comment { color: #6A9955; font-style: italic; }

        /* ── Tip Box ── */
        .lv-tip {
          display: flex; gap: 12px; align-items: flex-start;
          background: #fffbeb; border: 1.5px solid #fde68a;
          border-radius: 12px; padding: 14px 18px;
          margin-top: 14px;
        }
        .lv-tip-icon { flex-shrink: 0; margin-top: 2px; }
        .lv-tip-body { font-size: 14px; color: #78350f; line-height: 1.7; }
        .lv-tip-body strong { color: #92400e; }

        /* ── Meaning Box ── */
        .lv-meaning {
          display: flex; gap: 10px; align-items: flex-start;
          background: #fff1f2; border: 1.5px solid #fda4af;
          border-radius: 10px; padding: 12px 16px;
          margin-top: 10px; font-size: 13.5px;
        }
        .lv-meaning-term { font-weight: 800; color: #be123c; }
        .lv-meaning-text { color: #881337; line-height: 1.6; }

        /* ── MVC Diagram ── */
        .lv-mvc {
          display: grid;
          grid-template-columns: 1fr auto 1fr auto 1fr;
          gap: 10px; margin-top: 14px; align-items: center;
        }
        @media (max-width: 580px) {
          .lv-mvc { grid-template-columns: 1fr; }
          .lv-mvc-arrow { transform: rotate(90deg); text-align: center; }
        }
        .lv-mvc-card {
          border-radius: 14px; padding: 20px 16px; text-align: center;
        }
        .lv-mvc-m { background: linear-gradient(135deg, #f0fdf4, #dcfce7); border: 1.5px solid #86efac; }
        .lv-mvc-v { background: linear-gradient(135deg, #fff1f2, #ffe4e6); border: 1.5px solid #fda4af; }
        .lv-mvc-c { background: linear-gradient(135deg, #eff6ff, #dbeafe); border: 1.5px solid #93c5fd; }
        .lv-mvc-emoji { font-size: 28px; margin-bottom: 8px; }
        .lv-mvc-label { font-weight: 900; font-size: 16px; margin-bottom: 6px; }
        .lv-mvc-m .lv-mvc-label { color: #14532d; }
        .lv-mvc-v .lv-mvc-label { color: #881337; }
        .lv-mvc-c .lv-mvc-label { color: #1e3a8a; }
        .lv-mvc-desc { font-size: 12.5px; line-height: 1.5; }
        .lv-mvc-m .lv-mvc-desc { color: #166534; }
        .lv-mvc-v .lv-mvc-desc { color: #9f1239; }
        .lv-mvc-c .lv-mvc-desc { color: #1d4ed8; }
        .lv-mvc-arrow { font-size: 22px; color: #fda4af; text-align: center; }

        /* ── Request Flow ── */
        .lv-flow {
          display: flex; align-items: stretch;
          gap: 0; flex-wrap: wrap;
          margin-top: 14px; gap: 6px;
        }
        .lv-flow-step {
          background: #fff; border: 1.5px solid #ffe4e6;
          border-radius: 12px; padding: 14px 14px;
          text-align: center; flex: 1; min-width: 100px;
          box-shadow: 0 2px 8px #e11d4808;
        }
        .lv-flow-step-num {
          width: 26px; height: 26px; border-radius: 50%;
          background: linear-gradient(135deg, #e11d48, #fb7185);
          color: #fff; font-weight: 900; font-size: 13px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 8px;
        }
        .lv-flow-step-title { font-weight: 800; font-size: 12.5px; color: #881337; }
        .lv-flow-step-desc { font-size: 11.5px; color: #737373; margin-top: 3px; line-height: 1.4; }
        .lv-flow-arrow { font-size: 18px; color: #fda4af; display: flex; align-items: center; flex-shrink: 0; }
        @media (max-width: 640px) {
          .lv-flow { flex-direction: column; }
          .lv-flow-arrow { transform: rotate(90deg); justify-content: center; }
          .lv-flow-step { width: 100%; }
        }

        /* ── Companies ── */
        .lv-companies {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 12px;
        }
        .lv-company-card {
          background: #fff; border: 1.5px solid #ffe4e6;
          border-radius: 12px; padding: 16px 12px; text-align: center;
          box-shadow: 0 2px 8px #e11d4808;
          transition: transform .2s, border-color .2s;
        }
        .lv-company-card:hover { transform: translateY(-2px); border-color: #fda4af; }
        .lv-company-emoji { font-size: 26px; margin-bottom: 6px; }
        .lv-company-name { font-weight: 800; color: #881337; font-size: 13.5px; }
        .lv-company-note { color: #fb7185; font-size: 11.5px; margin-top: 3px; }

        /* ── Artisan Commands ── */
        .lv-artisan-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 12px; margin-top: 14px;
        }
        .lv-artisan-card {
          background: #1a0a0f; border-radius: 12px;
          padding: 16px 18px;
          border: 1.5px solid #3f0a1a;
        }
        .lv-artisan-cmd {
          font-family: 'Fira Code', monospace;
          font-size: 13px; color: #fb7185;
          margin-bottom: 6px; font-weight: 600;
        }
        .lv-artisan-desc {
          font-size: 12.5px; color: #a3a3a3; line-height: 1.5;
        }

        /* ── Install Steps ── */
        .lv-steps { display: flex; flex-direction: column; }
        .lv-step {
          display: flex; gap: 16px;
          padding-bottom: 22px; position: relative;
        }
        .lv-step:not(:last-child)::before {
          content: ''; position: absolute;
          left: 17px; top: 36px; width: 2px; bottom: 0;
          background: #fecdd3;
        }
        .lv-step-num {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #e11d48, #fb7185);
          color: #fff; display: flex; align-items: center; justify-content: center;
          font-weight: 900; font-size: 14px; flex-shrink: 0;
          box-shadow: 0 3px 10px #e11d4844;
        }
        .lv-step-content { flex: 1; padding-top: 6px; }
        .lv-step-title { font-weight: 800; color: #1a1a1a; font-size: 15px; margin-bottom: 4px; }
        .lv-step-desc { color: #737373; font-size: 14px; line-height: 1.6; }
        .lv-step-cmd {
          display: inline-block;
          background: #1a0a0f; color: #fda4af;
          font-family: 'Fira Code', monospace; font-size: 12.5px;
          padding: 4px 12px; border-radius: 6px; margin-top: 8px;
        }

        /* ── Table ── */
        .lv-table-wrap {
          overflow-x: auto; border-radius: 14px;
          border: 1.5px solid #ffe4e6;
          box-shadow: 0 2px 8px #e11d4808;
        }
        .lv-table { width: 100%; border-collapse: collapse; background: #fff; font-size: 14px; }
        .lv-table th {
          background: #881337; color: #fff;
          padding: 13px 18px; text-align: left;
          font-weight: 900; font-size: 13px;
        }
        .lv-table td {
          padding: 12px 18px;
          border-bottom: 1px solid #fff1f2;
          color: #404040; vertical-align: top;
          line-height: 1.6;
        }
        .lv-table tr:last-child td { border-bottom: none; }
        .lv-table tr:nth-child(even) td { background: #fff8f8; }
        .lv-badge {
          display: inline-block; border-radius: 5px;
          padding: 2px 9px; font-size: 12px; font-weight: 800;
        }
        .lv-badge-red    { background: #ffe4e6; color: #be123c; }
        .lv-badge-green  { background: #dcfce7; color: #15803d; }
        .lv-badge-blue   { background: #dbeafe; color: #1d4ed8; }
        .lv-badge-orange { background: #ffedd5; color: #c2410c; }

        /* ── Note Box ── */
        .lv-note {
          background: linear-gradient(135deg, #fefce8, #fef9c3);
          border: 1.5px solid #fde68a;
          border-radius: 14px; padding: 20px 24px;
        }
        .lv-note-title {
          display: flex; align-items: center; gap: 8px;
          font-weight: 900; font-size: 15px;
          color: #78350f; margin-bottom: 12px;
        }
        .lv-note ul { padding-left: 20px; color: #92400e; font-size: 14px; line-height: 2.3; }
        .lv-note li strong { color: #78350f; }

        /* ── Bottom Cards ── */
        .lv-cards-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 18px; margin-top: 14px;
        }
        @media (max-width: 560px) { .lv-cards-grid { grid-template-columns: 1fr; } }
        .lv-card-dark {
          background: linear-gradient(135deg, #1a0a0f, #3f0a1a);
          border-radius: 16px; padding: 26px;
          box-shadow: 0 4px 24px #1a0a0f30;
          transition: transform .2s, box-shadow .2s;
        }
        .lv-card-dark:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #1a0a0f44; }
        .lv-card-light {
          background: linear-gradient(135deg, #fff1f2, #ffe4e6);
          border: 1.5px solid #fda4af;
          border-radius: 16px; padding: 26px;
          box-shadow: 0 4px 20px #e11d4810;
          transition: transform .2s, box-shadow .2s;
        }
        .lv-card-light:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #e11d4822; }
        .lv-card-emoji { font-size: 28px; margin-bottom: 10px; }
        .lv-card-title-dark  { font-weight: 900; color: #fff; font-size: 16px; margin-bottom: 8px; }
        .lv-card-title-light { font-weight: 900; color: #881337; font-size: 16px; margin-bottom: 8px; }
        .lv-card-desc-dark   { color: #fda4af; font-size: 13.5px; line-height: 1.55; margin-bottom: 18px; }
        .lv-card-desc-light  { color: #be123c; font-size: 13.5px; line-height: 1.55; margin-bottom: 18px; }
        .lv-card-btn {
          border: none; border-radius: 8px; padding: 9px 20px;
          font-weight: 800; font-size: 13px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'Plus Jakarta Sans', sans-serif; transition: opacity .15s;
        }
        .lv-card-btn:hover { opacity: .88; }
        .lv-btn-rose { background: #e11d48; color: #fff; }
        .lv-btn-dark { background: #1a0a0f; color: #fda4af; }

        /* ── Divider ── */
        .lv-divider {
          border: none; border-top: 1.5px dashed #fecdd3;
          margin: 8px 0 40px;
        }

        .lv-inline-code {
          background: #fff1f2; color: #be123c;
          font-family: 'Fira Code', monospace;
          font-size: 13px; padding: 2px 7px; border-radius: 5px;
        }
      `}</style>

      <div className="lv-page">
        <div className="lv-layout">

          {/* ── Sidebar ─────────────────────────────────────────────────── */}
          <Sidebar
            sections={sidebarSections}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            activeItem={activeItem}
            onItemClick={(item) => setActiveItem(item)}
            title="Laravel Tutorial"
            icon={<Code className="w-5 h-5" />}
            accentBgClass="bg-[#e11d48]"
          />

          {/* ── Mobile FAB ──────────────────────────────────────────────── */}
          <button className="lv-fab top-14 left-0" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* ── Main ────────────────────────────────────────────────────── */}
          <main className="lv-main">
            <div className="lv-inner">

              {/* Breadcrumb */}
              <nav className="lv-breadcrumb">
                <Home size={14} />
                <ChevronRight size={13} />
                <span>Laravel</span>
                <ChevronRight size={13} />
                <span className="lv-breadcrumb-active">Introduction</span>
              </nav>

              {/* Nav */}
              <div className="lv-nav-row">
                <button className="lv-nav-btn lv-btn-outline"><ChevronLeft size={15} /> Laravel HOME</button>
                <button className="lv-nav-btn lv-btn-filled">Next <ChevronRight size={15} /></button>
              </div>

              {/* ── Hero ──────────────────────────────────────────────── */}
              <div className="lv-hero">
                <span className="lv-hero-version">Laravel 11.x</span>
                <div className="lv-hero-badge"><BookOpen size={12} /> Beginner Friendly</div>
                <h1>Laravel Introduction</h1>
                <p>
                  Laravel is a <strong>free, open-source PHP web framework</strong> that makes building websites fun and easy.
                  It gives you all the tools you need — routing, database, authentication, emails — all
                  packed in one beautiful framework. <strong>No more starting from scratch!</strong>
                </p>
                <div className="lv-hero-logo">🔴</div>
              </div>

              {/* ── What is Laravel ───────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  So… What exactly is Laravel?
                </h2>
                <p className="lv-section-subtitle">Let's explain it in the simplest way possible 👇</p>
                <div className="lv-prose-card">
                  <p>
                    Imagine you want to build a website — like an online shop, a blog, or a booking system.
                    You'd need to handle user logins, database queries, sending emails, file uploads… that's
                    <strong> hundreds of hours</strong> of work from scratch!
                  </p>
                  <p>
                    <strong>Laravel does all that hard stuff for you.</strong> It's like a super-powered
                    starter kit for PHP websites. You just focus on your idea — Laravel handles everything else behind the scenes.
                  </p>
                  <p>
                    Laravel was created by <strong>Taylor Otwell</strong> in 2011. He wanted to build a
                    framework that was elegant, readable, and enjoyable to use. Today, Laravel is the
                    <strong> #1 most popular PHP framework</strong> in the world with millions of developers using it.
                  </p>
                </div>
                <TipBox>
                  <strong>🎯 Real-world analogy:</strong> Building a website without Laravel is like building
                  a house by making your own bricks, glass, and cement from scratch. Laravel is like going
                  to IKEA — everything is ready, you just <strong>put it together your way</strong>! 🏠
                </TipBox>
              </section>

              <hr className="lv-divider" />

              {/* ── Who uses Laravel ──────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Famous Products Built with Laravel
                </h2>
                <p className="lv-section-subtitle">Real companies use Laravel for their real products every day:</p>
                <div className="lv-companies">
                  {[
                    { emoji: "🎵", name: "Laracasts",    note: "Biggest PHP learning site" },
                    { emoji: "🛒", name: "Shopify Apps", note: "Many apps use Laravel" },
                    { emoji: "📰", name: "BBC",          note: "News platform features" },
                    { emoji: "🎮", name: "Twitch Tools", note: "Dev tools & dashboards" },
                    { emoji: "✈️",  name: "Bookaway",    note: "Travel booking platform" },
                    { emoji: "🏥", name: "Cliniko",      note: "Medical booking software" },
                  ].map((item) => (
                    <div key={item.name} className="lv-company-card">
                      <div className="lv-company-emoji">{item.emoji}</div>
                      <div className="lv-company-name">{item.name}</div>
                      <div className="lv-company-note">{item.note}</div>
                    </div>
                  ))}
                </div>
              </section>

              <hr className="lv-divider" />

              {/* ── Why Laravel ───────────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Why Should YOU Learn Laravel?
                </h2>
                <div className="lv-features-grid">
                  <FeatureCard icon={<Zap size={20} />}      title="Build Super Fast"       desc="Routing, auth, DB, mail — all ready out of the box" />
                  <FeatureCard icon={<Code size={20} />}     title="Beautiful Syntax"       desc="PHP code that reads like English — very clean and elegant" />
                  <FeatureCard icon={<Shield size={20} />}   title="Secure by Default"      desc="CSRF protection, hashed passwords, SQL injection guard built in" />
                  <FeatureCard icon={<Database size={20} />} title="Eloquent ORM"           desc="Talk to your database with simple PHP — no raw SQL needed" />
                  <FeatureCard icon={<Terminal size={20} />} title="Artisan CLI"            desc="Magical command-line tool that generates code for you instantly" />
                  <FeatureCard icon={<Layers size={20} />}   title="Blade Templates"        desc="Smart HTML templates with loops, conditions — no extra learning" />
                  <FeatureCard icon={<Package size={20} />}  title="Huge Ecosystem"         desc="Livewire, Inertia, Telescope, Horizon — tools for everything" />
                  <FeatureCard icon={<Globe size={20} />}    title="World's Biggest Community" desc="Millions of developers, tons of tutorials, packages & help" />
                </div>
              </section>

              <hr className="lv-divider" />

              {/* ── MVC ───────────────────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Laravel's MVC Pattern — How It's Organized
                </h2>
                <p className="lv-section-subtitle">
                  Laravel uses <strong>MVC</strong> (Model-View-Controller). It splits your code into 3 clean parts so things don't get messy:
                </p>
                <div className="lv-mvc">
                  <div className="lv-mvc-card lv-mvc-m">
                    <div className="lv-mvc-emoji">🗄️</div>
                    <div className="lv-mvc-label">Model</div>
                    <div className="lv-mvc-desc">Your <strong>database</strong>. Stores and retrieves data — users, posts, products etc.</div>
                  </div>
                  <div className="lv-mvc-arrow">→</div>
                  <div className="lv-mvc-card lv-mvc-c">
                    <div className="lv-mvc-emoji">⚙️</div>
                    <div className="lv-mvc-label">Controller</div>
                    <div className="lv-mvc-desc">Your <strong>brain</strong>. Receives requests, talks to Model, then sends data to View.</div>
                  </div>
                  <div className="lv-mvc-arrow">→</div>
                  <div className="lv-mvc-card lv-mvc-v">
                    <div className="lv-mvc-emoji">🖼️</div>
                    <div className="lv-mvc-label">View</div>
                    <div className="lv-mvc-desc">Your <strong>HTML page</strong>. What the user sees. Uses Blade templates.</div>
                  </div>
                </div>
                <WhatDoesItMean
                  term="MVC"
                  meaning="Model-View-Controller. It's just a way to organize your code into 3 separate folders so your project stays clean and doesn't become impossible to understand later."
                />
              </section>

              <hr className="lv-divider" />

              {/* ── Request Flow ──────────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  What Happens When Someone Opens Your Site?
                </h2>
                <p className="lv-section-subtitle">
                  Here's exactly what Laravel does, step by step, every time someone visits a page:
                </p>
                <div className="lv-flow">
                  {[
                    { n: 1, title: "Browser Request",  desc: 'User visits "myshop.com/products"' },
                    { n: 2, title: "routes/web.php",   desc: "Laravel checks which controller to call" },
                    { n: 3, title: "Controller",       desc: "Fetches products from database" },
                    { n: 4, title: "Blade Template",   desc: "HTML is built with the data" },
                    { n: 5, title: "Browser Shows Page", desc: "User sees the products list! 🎉" },
                  ].map((s, i, arr) => (
                    <>
                      <div key={s.n} className="lv-flow-step">
                        <div className="lv-flow-step-num">{s.n}</div>
                        <div className="lv-flow-step-title">{s.title}</div>
                        <div className="lv-flow-step-desc">{s.desc}</div>
                      </div>
                      {i < arr.length - 1 && <div className="lv-flow-arrow">→</div>}
                    </>
                  ))}
                </div>
              </section>

              <hr className="lv-divider" />

              {/* ── Routes ────────────────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Step 1 — Routing: Tell Laravel Which Page to Show
                </h2>
                <p className="lv-section-subtitle">
                  A <strong>route</strong> is simply a rule: "When someone visits <em>this URL</em>, run <em>this code</em>." All routes live in <code className="lv-inline-code">routes/web.php</code>.
                </p>
                <CodeBlock code={codeHelloRoute} language="php" filename="routes/web.php" showTryIt />
                <WhatDoesItMean
                  term="Route::get('/', ...)"
                  meaning="This tells Laravel: when someone sends a GET request to '/' (the homepage), run this function and return the result to the browser."
                />
                <TipBox>
                  <strong>Routes are like a front desk receptionist!</strong> Every visitor (URL request)
                  walks in, and the receptionist (routes/web.php) checks their destination and sends them
                  to the right department (controller or function). 🏢
                </TipBox>
              </section>

              {/* ── Controllers ───────────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Step 2 — Controllers: Your Page's Brain
                </h2>
                <p className="lv-section-subtitle">
                  A <strong>controller</strong> is a PHP class that handles what should happen for a group of pages.
                  Think of it as the "manager" of a section of your website.
                </p>
                <CodeBlock code={codeController} language="php" filename="PostController.php" />
                <WhatDoesItMean
                  term="return view('posts.index', [...])"
                  meaning="This tells Laravel: load the Blade template file at resources/views/posts/index.blade.php, and pass it this data."
                />
              </section>

              <hr className="lv-divider" />

              {/* ── Blade Templates ───────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Step 3 — Blade Templates: Your HTML Pages
                </h2>
                <p className="lv-section-subtitle">
                  <strong>Blade</strong> is Laravel's template system. It's normal HTML, but with
                  special tags that let you show PHP variables and use if/foreach — super easy!
                </p>
                <CodeBlock code={codeBladeTemplate} language="html" filename="posts/index.blade.php" />
                <WhatDoesItMean
                  term="{{ $post->title }}"
                  meaning="Double curly braces print a PHP variable safely. Laravel auto-escapes it to prevent XSS attacks. It's just like echo but safer!"
                />
                <WhatDoesItMean
                  term="@foreach / @if"
                  meaning="These are Blade directives — shortcuts for PHP foreach and if statements. They make templates much cleaner to read than mixing raw PHP tags in HTML."
                />
              </section>

              <hr className="lv-divider" />

              {/* ── Models & Eloquent ─────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Step 4 — Models: Your Database in PHP
                </h2>
                <p className="lv-section-subtitle">
                  A <strong>Model</strong> represents a table in your database. Instead of writing SQL,
                  you write simple PHP. Each row in the table becomes a PHP object!
                </p>
                <CodeBlock code={codeModel} language="php" filename="app/Models/Post.php" />
                <TipBox>
                  <strong>No SQL needed!</strong> When you create a Model, Laravel automatically knows
                  it connects to the <code style={{ background: "#fef9c3", padding: "1px 5px", borderRadius: 4 }}>posts</code> table
                  (plural of "Post"). You never have to write <em>SELECT * FROM posts</em> again — Laravel does it for you!
                </TipBox>
              </section>

              {/* ── Migrations ────────────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Migrations: Create Database Tables with PHP
                </h2>
                <p className="lv-section-subtitle">
                  Instead of logging into phpMyAdmin to create tables, Laravel lets you
                  define your database structure in <strong>PHP files called migrations</strong>.
                  Run one command and your table is created!
                </p>
                <CodeBlock code={codeMigration} language="php" filename="create_posts_table.php" />
                <TerminalBlock
                  title="Run Migration"
                  lines={[
                    "php artisan migrate",
                    "# Laravel creates the 'posts' table in your database ✅",
                  ]}
                />
                <WhatDoesItMean
                  term="php artisan migrate"
                  meaning="This command runs all your migration files and creates or updates your database tables. It's like pressing 'Apply' on all your database changes at once."
                />
              </section>

              <hr className="lv-divider" />

              {/* ── Eloquent ──────────────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Eloquent ORM — Database Made Simple
                </h2>
                <p className="lv-section-subtitle">
                  <strong>Eloquent</strong> is Laravel's database query system. You write PHP code that
                  reads like plain English — and it automatically converts it to the right SQL query.
                </p>
                <CodeBlock code={codeEloquent} language="php" showTryIt />
                <WhatDoesItMean
                  term="ORM"
                  meaning="Object Relational Mapper. It's a tool that maps (connects) your PHP objects to database rows. One Post object = one row in the posts table."
                />
              </section>

              {/* ── Validation ────────────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Form Validation — Check Input Before Saving
                </h2>
                <p className="lv-section-subtitle">
                  Before saving user data to the database, always <strong>validate it</strong>.
                  Laravel makes this incredibly simple — one array and it handles everything!
                </p>
                <CodeBlock code={codeValidation} language="php" filename="PostController.php" />
                <TipBox>
                  <strong>If validation fails</strong>, Laravel automatically redirects the user back
                  to the form and shows error messages next to each field —
                  <strong> without you writing any extra code!</strong> 🎉
                </TipBox>
              </section>

              <hr className="lv-divider" />

              {/* ── Artisan Commands ──────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Artisan — Laravel's Magic Command Tool ✨
                </h2>
                <p className="lv-section-subtitle">
                  <strong>Artisan</strong> is Laravel's built-in command-line tool. Instead of creating
                  files manually, you type one command and Laravel generates the whole file for you!
                </p>
                <div className="lv-artisan-grid">
                  {[
                    { cmd: "php artisan make:controller PostController", desc: "Creates a new Controller file" },
                    { cmd: "php artisan make:model Post -m",             desc: "Creates a Model + Migration file together" },
                    { cmd: "php artisan make:migration create_posts_table", desc: "Creates a new Migration file" },
                    { cmd: "php artisan migrate",                        desc: "Runs all migrations (creates tables)" },
                    { cmd: "php artisan migrate:rollback",               desc: "Undo the last migration" },
                    { cmd: "php artisan serve",                          desc: "Starts the local development server" },
                    { cmd: "php artisan route:list",                     desc: "Shows all registered routes" },
                    { cmd: "php artisan tinker",                         desc: "Interactive PHP console to test queries" },
                  ].map((item) => (
                    <div key={item.cmd} className="lv-artisan-card">
                      <div className="lv-artisan-cmd">{item.cmd}</div>
                      <div className="lv-artisan-desc">{item.desc}</div>
                    </div>
                  ))}
                </div>
                <WhatDoesItMean
                  term="Artisan"
                  meaning="Artisan is named after the idea of a skilled craftsperson. It's like having an assistant who can instantly create any file or run any task for you with a single command."
                />
              </section>

              <hr className="lv-divider" />

              {/* ── Laravel vs Others ─────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Laravel vs Other PHP Frameworks
                </h2>
                <p className="lv-section-subtitle">Wondering how Laravel compares? Here's a simple side-by-side:</p>
                <div className="lv-table-wrap">
                  <table className="lv-table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Laravel 🔴</th>
                        <th>Symfony ⚙️</th>
                        <th>CodeIgniter 🔵</th>
                        <th>WordPress 🟦</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Type</strong></td>
                        <td><span className="lv-badge lv-badge-red">Full Framework</span></td>
                        <td><span className="lv-badge lv-badge-blue">Full Framework</span></td>
                        <td><span className="lv-badge lv-badge-green">Lightweight</span></td>
                        <td><span className="lv-badge lv-badge-orange">CMS</span></td>
                      </tr>
                      <tr>
                        <td><strong>Learning Curve</strong></td>
                        <td>Easy–Medium</td>
                        <td>Steep</td>
                        <td>Easy</td>
                        <td>Easy</td>
                      </tr>
                      <tr>
                        <td><strong>ORM (Database)</strong></td>
                        <td>✅ Eloquent ORM</td>
                        <td>✅ Doctrine ORM</td>
                        <td>⚠️ Basic</td>
                        <td>❌ Custom queries</td>
                      </tr>
                      <tr>
                        <td><strong>Auth System</strong></td>
                        <td>✅ Built-in</td>
                        <td>✅ Built-in</td>
                        <td>❌ Manual</td>
                        <td>✅ Built-in</td>
                      </tr>
                      <tr>
                        <td><strong>Best For</strong></td>
                        <td>All web apps</td>
                        <td>Enterprise apps</td>
                        <td>Simple small apps</td>
                        <td>Blogs & sites</td>
                      </tr>
                      <tr>
                        <td><strong>Developer Joy</strong></td>
                        <td>⭐⭐⭐⭐⭐</td>
                        <td>⭐⭐⭐</td>
                        <td>⭐⭐⭐</td>
                        <td>⭐⭐⭐</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <hr className="lv-divider" />

              {/* ── Install Steps ─────────────────────────────────────── */}
              <section className="lv-section">
                <h2 className="lv-section-title">
                  <span className="lv-section-bar" />
                  Install Laravel in 5 Easy Steps
                </h2>
                <p className="lv-section-subtitle">Follow these steps in order — you'll have a running Laravel app in under 10 minutes! ⚡</p>
                <div className="lv-steps">
                  <Step
                    num={1}
                    title="Install PHP (8.2+)"
                    desc="Laravel needs PHP 8.2 or newer. You can use XAMPP, Laragon (Windows), or Homebrew (Mac) to install PHP easily."
                    cmd="php --version"
                  />
                  <Step
                    num={2}
                    title="Install Composer"
                    desc="Composer is PHP's package manager — like npm for JavaScript. Download it from getcomposer.org. It's free!"
                    cmd="composer --version"
                  />
                  <Step
                    num={3}
                    title="Create a New Laravel Project"
                    desc='Run this one command and Composer downloads and sets up everything for you. Replace "my-app" with your project name.'
                    cmd="composer create-project laravel/laravel my-app"
                  />
                  <Step
                    num={4}
                    title="Go into Your Project Folder"
                    desc="Navigate into the folder that was just created."
                    cmd="cd my-app"
                  />
                  <Step
                    num={5}
                    title="Start the Development Server"
                    desc="Laravel has a built-in server. Run this command and open the URL it shows!"
                    cmd="php artisan serve"
                  />
                </div>
                <TerminalBlock
                  title="Full Setup — Copy & Paste This!"
                  lines={[
                    "composer create-project laravel/laravel my-app",
                    "cd my-app",
                    "php artisan serve",
                    "# Open http://127.0.0.1:8000 in your browser 🎉",
                    "# You should see the Laravel welcome page!",
                  ]}
                />
                <TipBox>
                  <strong>Tip for Windows users:</strong> Use <strong>Laragon</strong> (free download at
                  laragon.dev) — it installs PHP, MySQL, and Composer all at once, with a beautiful GUI.
                  It's the easiest way to set up Laravel on Windows!
                </TipBox>
              </section>

              <hr className="lv-divider" />

              {/* ── Did You Know ──────────────────────────────────────── */}
              <section className="lv-section">
                <div className="lv-note">
                  <div className="lv-note-title">
                    <CheckCircle size={17} color="#d97706" /> Cool Facts About Laravel
                  </div>
                  <ul>
                    <li>Laravel is the <strong>#1 most starred PHP framework</strong> on GitHub with 77,000+ stars</li>
                    <li>The creator <strong>Taylor Otwell</strong> built it in 2011 because he wasn't happy with CodeIgniter</li>
                    <li>Laravel's mascot is an <strong>elephant 🐘</strong> (same as PHP) and its color is red</li>
                    <li>Laravel has a paid service called <strong>Laravel Forge</strong> that deploys your app to any server in 1 click</li>
                    <li><strong>Laracasts</strong> (laracasts.com) has 2,000+ free video lessons specifically for Laravel</li>
                    <li>Laravel ships with <strong>PHPUnit testing</strong> built in — you can write tests from day one</li>
                    <li>A new Laravel project has <strong>zero login code</strong> to write — run one command to get full auth!</li>
                  </ul>
                </div>
              </section>

              {/* ── Bottom Nav ────────────────────────────────────────── */}
              <div className="lv-nav-row" style={{ marginBottom: 40 }}>
                <button className="lv-nav-btn lv-btn-outline"><ChevronLeft size={15} /> Laravel HOME</button>
                <button className="lv-nav-btn lv-btn-filled">Next <ChevronRight size={15} /></button>
              </div>

              {/* ── Bottom Cards ──────────────────────────────────────── */}
              <div className="lv-cards-grid">
                <div className="lv-card-dark">
                  <div className="lv-card-emoji">🛠️</div>
                  <div className="lv-card-title-dark">Practice Laravel</div>
                  <div className="lv-card-desc-dark">Build a real blog, REST API, or e-commerce site step by step</div>
                  <button className="lv-card-btn lv-btn-rose">
                    Start Practice <ArrowRight size={14} />
                  </button>
                </div>
                <div className="lv-card-light">
                  <div className="lv-card-emoji">🎯</div>
                  <div className="lv-card-title-light">Laravel Interview Prep</div>
                  <div className="lv-card-desc-light">Service Container, Facades, Events — top questions at top companies</div>
                  <button className="lv-card-btn lv-btn-dark">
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

export default LaravelIntroPage;