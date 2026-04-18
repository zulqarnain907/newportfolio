// ReactGettingStartedPage.tsx
import { useState, useCallback, memo } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  Terminal,
  Package,
  Sparkles,
  Rocket,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// ============================================================================
// TYPES
// ============================================================================

interface CodeBlockProps {
  code: string;
  language?: "bash" | "jsx" | "javascript";
}

// ============================================================================
// COMPONENTS
// ============================================================================

/**
 * CodeBlock Component - Displays syntax-highlighted code with copy functionality
 * Memoized to prevent unnecessary re-renders
 */
const CodeBlock = memo(({ code, language = "bash" }: CodeBlockProps) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  const handleTryItYourself = useCallback(() => {
    navigate("/all-compilers", { state: { code, language:"React JS" } });
  }, [navigate, code, language]);

  // Simple syntax highlighting for demonstration
  const highlightedCode = code; // In production, use a library like prismjs or highlight.js

  return (
    <div className="rounded-lg overflow-hidden border border-slate-200 shadow-md my-4">
      {/* Header with window controls */}
      <div className="bg-slate-800 flex items-center justify-between px-4 py-2.5">
        <div className="flex gap-1.5 items-center">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
          <span className="ml-2 text-slate-400 text-xs font-mono">
            {language.toUpperCase()}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs transition-all ${
            copied
              ? "bg-green-500/20 text-green-500 border border-green-500/30"
              : "bg-white/10 text-slate-400 border border-white/20 hover:bg-white/20"
          }`}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code content */}
   <div className="bg-[#0d1117] p-3 sm:p-5 overflow-x-auto max-w-full">
      <pre className="m-0 font-mono text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words">
          <code className="text-slate-300">{highlightedCode}</code>
        </pre>
      </div>

      {/* Footer with Try It Yourself button (only for JSX) */}
      {language === "jsx" && (
        <div className="bg-slate-50 border-t border-slate-200 px-4 py-2.5 flex justify-end">
          <button
            onClick={handleTryItYourself}
            className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white px-4 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 hover:from-emerald-700 hover:to-emerald-600 transition-all"
          >
            <Play size={14} fill="white" /> Try it Yourself »
          </button>
        </div>
      )}
    </div>
  );
});

CodeBlock.displayName = "CodeBlock";

/**
 * Navigation Button Component - Reusable button for prev/next navigation
 */
const NavButton = ({
  children,
  onClick,
  isPrimary = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  isPrimary?: boolean;
}) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all ${
      isPrimary
        ? "bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700"
        : "bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"
    }`}
  >
    {children}
  </button>
);

/**
 * InfoCard Component - For tips and additional information
 */
const InfoCard = ({
  icon: Icon,
  iconBg,
  iconColor,
  title,
  children,
}: {
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="bg-white border border-slate-200 rounded-xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg">
    <div
      className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${iconBg}`}
    >
      <Icon size={20} color={iconColor} />
    </div>
    <h3 className="font-bold text-base text-slate-900 mb-1.5">{title}</h3>
    <div className="text-slate-600 text-sm leading-relaxed">{children}</div>
  </div>
);

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ReactGettingStartedPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ==========================================================================
  // CODE EXAMPLES
  // ==========================================================================

  // ✅ VITE SETUP (RECOMMENDED)
  const viteSetupCommands = `# Step 1: Create a new Vite React app (RECOMMENDED)
npm create vite@latest my-react-app -- --template react

# Step 2: Navigate to project folder
cd my-react-app

# Step 3: Install dependencies
npm install

# Step 4: Start development server
npm run dev

# Your app will run at http://localhost:5173 ✨`;

  // 📦 CREATE REACT APP (LEGACY)
  const craSetupCommands = `# Alternative: Create React App (slower, legacy)
npx create-react-app my-app
cd my-app
npm start

# Note: CRA is slower and no longer recommended for new projects`;

  const appCode = `function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="text-center p-8">
      <h1 className="text-3xl font-bold text-emerald-600">
        Hello, React!
      </h1>
      <p className="text-slate-600 mt-2">
        Welcome to my first React app
      </p>
      <button 
        onClick={() => setCount(count + 1)}
        className="mt-4 px-4 py-2 bg-emerald-500 text-white rounded-lg"
      >
        Clicked {count} times
      </button>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));`;

  const folderStructure = `my-react-app/
├── node_modules/        # Dependencies (don't touch)
├── public/              # Static assets
│   └── vite.svg
├── src/                 # Your source code ✨
│   ├── assets/          # Images, fonts, etc.
│   ├── App.jsx          # Main component
│   ├── App.css          # Styles
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── .gitignore           # Git ignore rules
├── index.html           # HTML template
├── package.json         # Project metadata & scripts
├── README.md            # Project documentation
└── vite.config.js       # Vite configuration`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/25 z-40 lg:hidden"
        />
      )}

      {/* Main Content */}
      <main className="py-8 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* ===== BREADCRUMB ===== */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} />
            <ChevronRight size={12} />
            <span className="text-slate-600">React</span>
            <ChevronRight size={12} />
            <span className="text-emerald-600 font-semibold">
              Getting Started
            </span>
          </div>

          {/* ===== TOP NAVIGATION ===== */}
          <div className="flex justify-between mb-8">
            <NavButton>
              <ChevronLeft size={15} /> React Introduction
            </NavButton>
            <NavButton isPrimary>
              Next <ChevronRight size={15} />
            </NavButton>
          </div>

          {/* ===== HERO SECTION ===== */}
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">
                Tutorial
              </span>
              <span className="text-slate-400 text-xs">React › Getting Started</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
              React Getting Started
            </h1>
            <p className="text-slate-700 text-base leading-relaxed">
              Learn how to set up a React development environment from scratch — including prerequisites,
              project creation, and running your first React application.
            </p>
          </div>

          {/* ===== PREREQUISITES ===== */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Prerequisites
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                Before you start learning React, make sure you have:
              </p>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>
                    <strong>Node.js</strong> version 18.0 or higher installed (
                    <a href="#" className="text-emerald-600 hover:underline">
                      nodejs.org
                    </a>
                    )
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>
                    <strong>npm</strong> (comes with Node.js) or <strong>yarn</strong> package manager
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>
                    A code editor — <strong>VS Code</strong> is highly recommended
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>
                    Basic knowledge of <strong>HTML, CSS, and JavaScript (ES6+)</strong>
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* ===== CREATE REACT APP - VITE (RECOMMENDED) ===== */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Create Your First React App
            </h2>

            {/* Vite Recommendation Banner */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-600 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <Rocket size={20} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-emerald-800 text-sm flex items-center gap-2">
                    <Sparkles size={14} /> Recommended: Vite
                  </h3>
                  <p className="text-emerald-700 text-sm leading-relaxed mt-1">
                    Vite is the modern, faster way to build React apps. It offers:
                    lightning-fast startup, hot module replacement (HMR), and optimized builds.
                  </p>
                </div>
              </div>
            </div>

            <CodeBlock code={viteSetupCommands} language="bash" />

            {/* What just happened? */}
            <div className="bg-emerald-50 border-l-4 border-emerald-600 rounded-lg p-4 mt-6">
              <h4 className="font-bold text-emerald-800 text-sm flex items-center gap-2 mb-2">
                <Sparkles size={14} /> What just happened?
              </h4>
              <p className="text-emerald-700 text-sm leading-relaxed">
                Vite created a modern React project with hot module replacement (HMR),
                fast refresh, and optimized production builds. Your app will automatically
                reload when you make changes!
              </p>
            </div>
          </section>

          {/* ===== CREATE REACT APP - CRA (LEGACY) ===== */}
          <section className="mb-9">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <Package size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-bold text-amber-800 text-sm mb-2">
                    Alternative: Create React App (Legacy)
                  </h3>
                  <p className="text-amber-700 text-sm mb-3">
                    Create React App (CRA) was the standard way before Vite. It's still
                    functional but much slower. We recommend using Vite for new projects.
                  </p>
                  <CodeBlock code={craSetupCommands} language="bash" />
                  <p className="text-amber-600 text-xs mt-3 flex items-center gap-1">
                    <AlertCircle size={12} /> CRA can take 2-3 minutes to initialize
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ===== PROJECT STRUCTURE ===== */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Project Structure
            </h2>
            <p className="text-slate-500 text-sm mb-3">
              Here's what your React project looks like:
            </p>
            <CodeBlock code={folderStructure} language="bash" />
          </section>

          {/* ===== FIRST COMPONENT ===== */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-2 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Your First React Component
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Open <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm">src/App.jsx</code>{" "}
              and start editing:
            </p>
            <CodeBlock code={appCode} language="jsx" />
          </section>

          {/* ===== HELPFUL CARDS ===== */}
          <section className="mb-9">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <InfoCard
                icon={Terminal}
                iconBg="bg-sky-100"
                iconColor="#0284c7"
                title="npm vs yarn"
              >
                Both work great! npm comes with Node.js, yarn offers faster installs.
                Choose what you're comfortable with.
              </InfoCard>

              <InfoCard
                icon={Package}
                iconBg="bg-amber-100"
                iconColor="#d97706"
                title="npm scripts"
              >
                <code className="block text-xs">npm run dev</code> — start dev server
                <br />
                <code className="block text-xs mt-1">npm run build</code> — production build
                <br />
                <code className="block text-xs mt-1">npm run preview</code> — preview build
              </InfoCard>

              <InfoCard
                icon={Play}
                iconBg="bg-emerald-100"
                iconColor="#16a34a"
                title="Need help?"
              >
                Check the{" "}
                <a href="#" className="text-emerald-600 hover:underline">
                  React Docs
                </a>{" "}
                or search Stack Overflow for common issues.
              </InfoCard>
            </div>
          </section>

          {/* ===== COMMON ISSUES ===== */}
          <section className="mb-9">
            <div className="bg-red-50 border border-red-200 rounded-xl p-5">
              <h3 className="font-extrabold text-red-800 text-base flex items-center gap-2 mb-3">
                <CheckCircle size={17} color="#dc2626" /> Common Issues & Solutions
              </h3>
              <ul className="space-y-2 text-red-800 text-sm">
                <li className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>
                    <strong>"npm not found"</strong> → Install Node.js from nodejs.org
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>
                    <strong>"command not found: vite"</strong> → Run <code>npm install</code> first
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>
                    <strong>Port 5173 already in use</strong> → Vite will automatically use next available port
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">•</span>
                  <span>
                    <strong>ESLint errors</strong> → Install VS Code ESLint extension
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* ===== BOTTOM NAVIGATION ===== */}
          <div className="flex justify-between mb-10">
            <NavButton>
              <ChevronLeft size={15} /> React Introduction
            </NavButton>
            <NavButton isPrimary>
              Next <ChevronRight size={15} />
            </NavButton>
          </div>

          {/* ===== BOTTOM CARDS ===== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Practice Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl">
              <div className="text-2xl mb-2">💻</div>
              <h3 className="font-extrabold text-white text-base mb-2">
                Practice React
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed mb-4">
                Hands-on exercises to reinforce what you learn
              </p>
              <button className="bg-blue-500 text-white rounded-lg px-5 py-2 text-xs font-bold flex items-center gap-1.5 hover:bg-blue-600 transition-all">
                Start Practice <ArrowRight size={14} />
              </button>
            </div>

            {/* Interview Card */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200 rounded-xl p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="text-2xl mb-2">🎯</div>
              <h3 className="font-extrabold text-amber-800 text-base mb-2">
                React Interview Prep
              </h3>
              <p className="text-amber-700 text-xs leading-relaxed mb-4">
                Top React interview questions & answers
              </p>
              <button className="bg-amber-600 text-white rounded-lg px-5 py-2 text-xs font-bold flex items-center gap-1.5 hover:bg-amber-700 transition-all">
                Start <ExternalLink size={14} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactGettingStartedPage;