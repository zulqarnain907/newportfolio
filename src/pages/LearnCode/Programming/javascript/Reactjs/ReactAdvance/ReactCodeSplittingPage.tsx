import { useState } from "react";

import {
  ChevronRight,
  ChevronLeft,
  Home,
  Book,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  Package,
  Zap,
} from "lucide-react";
import { Button } from "../../../../../../components/layout/button";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#61DAFB"; // React's signature blue

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeWhyCodeSplitting = `// Without code splitting - one giant bundle
// Everything loaded upfront, even code user might never need
import { AdminPanel } from './AdminPanel';
import { UserDashboard } from './UserDashboard';
import { Analytics } from './Analytics';

// Result: Large initial bundle, slow first paint
// User downloads 500KB+ even if they're just visiting the homepage`;

const codeDynamicImport = `// Dynamic import syntax (returns a Promise)
import("./math").then(math => {
  console.log(math.add(2, 3));
});

// Using async/await
async function loadModule() {
  const math = await import("./math");
  console.log(math.add(2, 3));
}`;

const codeReactLazyBasic = `// 1. Using React.lazy() for dynamic imports
import { lazy, Suspense } from 'react';

// This component will be loaded only when rendered
const AdminPanel = lazy(() => import('./AdminPanel'));
const UserDashboard = lazy(() => import('./UserDashboard'));

function App() {
  const [showAdmin, setShowAdmin] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowAdmin(true)}>
        Load Admin Panel
      </button>
      
      {/* 2. Wrap lazy components with Suspense */}
      <Suspense fallback={<div>Loading...</div>}>
        {showAdmin && <AdminPanel />}
      </Suspense>
    </div>
  );
}`;

const codeNamedExports = `// For named exports, you need to re-export as default
// Component file: components/Button.js
export const Button = () => { ... };
export const Input = () => { ... };

// Solution 1: Create an intermediate module
// intermediate.js
export { Button as default } from './Button';

// Solution 2: Use dynamic import with destructuring
const Button = lazy(() => 
  import('./Button').then(module => ({ default: module.Button }))
);

// Solution 3: Default export wrapper
// ButtonWrapper.js
import { Button } from './Button';
export default Button;`;

const codeRouteBasedSplitting = `import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Lazy load route components
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<GlobalLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

function GlobalLoader() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
        <p>Loading page...</p>
      </div>
    </div>
  );
}`;

const codeWebpackMagicComments = `// Webpack supports magic comments for chunk naming
const AdminPanel = lazy(() => 
  import(/* webpackChunkName: "admin-panel" */ './AdminPanel')
);

// Prefetch (loads after initial load, when browser idle)
const Profile = lazy(() => 
  import(/* webpackPrefetch: true */ './Profile')
);

// Preload (loads immediately in parallel with parent)
const CriticalComponent = lazy(() => 
  import(/* webpackPreload: true */ './CriticalComponent')
);

// Multiple comments
const Analytics = lazy(() => 
  import(
    /* webpackChunkName: "analytics" */
    /* webpackPrefetch: true */
    './Analytics'
  )
);`;

const codeErrorBoundary = `import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Chunk loading failed:', error, errorInfo);
    // Log to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-container">
          <h2>Something went wrong loading this component</h2>
          <button onClick={() => window.location.reload()}>
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Usage with lazy loading
const LazyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner />}>
        <LazyComponent />
      </Suspense>
    </ErrorBoundary>
  );
}`;

const codeManualChunks = `// webpack.config.js (or craco/config-overrides)
module.exports = {
  optimization: {
    splitChunks: {
      chunks: 'all',
      cacheGroups: {
        // Split vendor chunks
        vendor: {
          test: /[\\\\/]node_modules[\\\\/]/,
          name: 'vendors',
          priority: 10,
        },
        // Split React ecosystem
        react: {
          test: /[\\\\/]node_modules[\\\\/](react|react-dom|react-router-dom)[\\\\/]/,
          name: 'react-vendor',
          priority: 20,
        },
        // Split large libraries
        charts: {
          test: /[\\\\/]node_modules[\\\\/](chart.js|d3)[\\\\/]/,
          name: 'charts',
          priority: 30,
        },
      },
    },
  },
};

// Vite configuration
// vite.config.js
export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['@mui/material', '@emotion/react'],
          'utils': ['lodash', 'date-fns'],
        },
      },
    },
  },
};`;

const codeBundleAnalyzer = `// Install bundle analyzer
// npm install --save-dev webpack-bundle-analyzer

// webpack.config.js
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

module.exports = {
  plugins: [
    new BundleAnalyzerPlugin({
      analyzerMode: 'static', // Generates report.html
      openAnalyzer: true,      // Opens in browser
      reportFilename: 'bundle-report.html',
    })
  ]
};

// For Create React App (craco.config.js)
module.exports = {
  webpack: {
    plugins: {
      add: [
        new BundleAnalyzerPlugin({
          analyzerMode: 'static',
        })
      ]
    }
  }
};

// Run build with stats
// npm run build -- --stats
// npx webpack-bundle-analyzer build/bundle-stats.json`;

const codePerformanceTips = `// 1. Route-based splitting (most common)
const routes = [
  { path: '/', component: lazy(() => import('./Home')) },
  { path: '/about', component: lazy(() => import('./About')) },
];

// 2. Component-based splitting (for heavy modals/dialogs)
const HeavyChart = lazy(() => import('./HeavyChart'));

function Dashboard() {
  const [showChart, setShowChart] = useState(false);
  
  return (
    <>
      <button onClick={() => setShowChart(true)}>
        Show Analytics
      </button>
      {showChart && (
        <Suspense fallback={<ChartSkeleton />}>
          <HeavyChart />
        </Suspense>
      )}
    </>
  );
}

// 3. Library splitting (load on demand)
const loadMoment = async () => {
  const moment = await import('moment');
  return moment.default;
};

// 4. Prefetch on hover
<button
  onMouseEnter={() => {
    import('./HeavyComponent'); // Prefetch on hover
  }}
  onClick={() => setShowComponent(true)}
>
  Load Component
</button>

// 5. Priority loading with preload
<link rel="preload" href="/critical-chunk.js" as="script" />`;

// ─── Reusable Sub-components ──────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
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
  copiedId,
  onCopy,
}: {
  id: string;
  code: string;
  label?: string;
  copiedId: string | null;
  onCopy: (code: string, id: string) => void;
}) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onCopy(code, id)}
          className="h-8 text-gray-700 hover:text-gray-900"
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
    blue:   { bg: "bg-[#eef4fb]", border: "border-[#3776ab]" },
    green:  { bg: "bg-[#f0f9eb]", border: "border-[#6db33f]" },
    red:    { bg: "bg-[#fff0f0]", border: "border-[#e53e3e]" },
  };
  const s = map[color];
  return (
    <div className={`${s.bg} border-l-4 ${s.border} p-4 rounded my-6`}>
      <p className="text-sm m-0 text-gray-800">
        <strong>
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const ReactCodeSplittingPage = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cbp = { copiedId, onCopy: handleCopy };

  return (
    <div className="mt-24">
      <div className="mt-12">
        {/* ── Main Content ──────────────────────────────────────────────────── */}
        <main className="bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>React</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Code Splitting</span>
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
                React HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Lazy Loading
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                React Code Splitting
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Split your code into smaller chunks to improve performance and
                load times! 🚀
              </p>

              {/* Info banner */}
              <div className="flex items-start gap-3 bg-[#eef4fb] border-l-4 border-blue-400 p-4 rounded my-6">
                <Package className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    What is Code Splitting?
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Code splitting is a technique that breaks your JavaScript bundle
                    into smaller chunks that can be loaded on demand. Instead of
                    downloading everything upfront, users only download what they need.
                  </p>
                </div>
              </div>

              {/* ── Why Code Splitting ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Code Splitting? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    Modern React applications can grow to hundreds of kilobytes
                    (or even megabytes!) of JavaScript. Without code splitting,
                    users have to download <strong className="text-gray-900">everything</strong>{" "}
                    before they can interact with your app.
                  </p>
                  <p>
                    This leads to <strong className="text-gray-900">poor performance</strong> on
                    slow connections, especially on mobile devices. Code splitting
                    solves this by creating multiple bundles that are loaded only
                    when needed.
                  </p>
                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                  {[
                    { value: "50-80%", label: "Reduction in initial bundle size", icon: "📦" },
                    { value: "2-5x", label: "Faster time-to-interactive", icon: "⚡" },
                    { value: "100%", label: "Better user experience", icon: "🎯" },
                  ].map(({ value, label, icon }) => (
                    <div
                      key={label}
                      className="bg-[#E7E9EB] p-4 rounded-lg text-center"
                    >
                      <div className="text-2xl mb-1">{icon}</div>
                      <div className="text-xl font-bold" style={{ color: ACCENT }}>
                        {value}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{label}</p>
                    </div>
                  ))}
                </div>

                <CodeBlock id="why" code={codeWhyCodeSplitting} label="Without Code Splitting" {...cbp} />
              </section>

              {/* ── Dynamic Imports ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Dynamic Imports — The Foundation 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Code splitting is built on JavaScript's{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">import()</code> syntax,
                  which returns a Promise. This tells the bundler to create a
                  separate chunk.
                </p>

                <CodeBlock id="dynamic" code={codeDynamicImport} label="Dynamic Import Syntax" {...cbp} />

                <TipBox emoji="📝" title="Note" color="blue">
                  Dynamic imports work out of the box with Create React App,
                  Next.js, Vite, and most modern React frameworks!
                </TipBox>
              </section>

              {/* ── React.lazy and Suspense ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>React.lazy + Suspense — The React Way ⚛️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  React provides <code className="bg-gray-200 px-2 py-1 rounded text-sm">React.lazy()</code>{" "}
                  and <code className="bg-gray-200 px-2 py-1 rounded text-sm">Suspense</code> as a
                  built-in way to code-split components.
                </p>

                <CodeBlock id="lazybasic" code={codeReactLazyBasic} label="React.lazy Basic Usage" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  {[
                    { 
                      title: "React.lazy()", 
                      desc: "Takes a function that returns a dynamic import. Returns a component you can render.",
                      color: "border-blue-400" 
                    },
                    { 
                      title: "Suspense", 
                      desc: "Wraps lazy components and shows a fallback UI while loading.",
                      color: "border-green-400" 
                    },
                    { 
                      title: "Fallback", 
                      desc: "Any React component (spinner, skeleton, etc.) shown during loading.",
                      color: "border-yellow-400" 
                    },
                  ].map(({ title, desc, color }) => (
                    <div
                      key={title}
                      className={`p-3 rounded-lg border-l-4 ${color} bg-gray-50`}
                    >
                      <p className="font-bold text-gray-900 text-sm mb-1">{title}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Named Exports ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Handling Named Exports 📤</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">React.lazy()</code> only
                  works with default exports. Here's how to work with named exports.
                </p>

                <CodeBlock id="namedexports" code={codeNamedExports} label="Named Exports Solutions" {...cbp} />
              </section>

              {/* ── Route-Based Splitting ────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Route-Based Code Splitting 🗺️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  The most common and effective pattern is splitting by routes.
                  Users only download the code for pages they visit.
                </p>

                <CodeBlock id="routebased" code={codeRouteBasedSplitting} label="Route-Based Splitting Example" {...cbp} />

                <TipBox emoji="🎯" title="Best Practice" color="green">
                  Start with route-based splitting — it gives the biggest
                  performance improvement with minimal effort. Then add
                  component-based splitting for heavy modals or conditional features.
                </TipBox>
              </section>

              {/* ── Magic Comments ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Webpack Magic Comments ✨</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  When using webpack, you can add magic comments to control
                  chunk names, prefetching, and preloading.
                </p>

                <CodeBlock id="magic" code={codeWebpackMagicComments} label="Magic Comments Example" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[340px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Comment", "Purpose", "Timing"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["webpackChunkName", "Names the chunk", "Build time"],
                        ["webpackPrefetch", "Loads when browser idle", "After initial load"],
                        ["webpackPreload", "Loads in parallel with parent", "Immediately"],
                        ["webpackMode: 'lazy'", "Standard lazy loading", "On demand"],
                        ["webpackMode: 'lazy-once'", "Loads once across chunks", "First time needed"],
                      ].map(([comment, purpose, timing]) => (
                        <tr key={comment} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs" style={{ color: ACCENT }}>{comment}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{purpose}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{timing}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Error Boundaries ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Error Boundaries — Graceful Failures 🛡️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  When a lazy-loaded chunk fails (network error, server error),
                  you need an error boundary to handle it gracefully.
                </p>

                <CodeBlock id="errorboundary" code={codeErrorBoundary} label="Error Boundary Example" {...cbp} />
              </section>

              {/* ── Manual Chunk Configuration ───────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Manual Chunk Configuration ⚙️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  For advanced control, you can configure your bundler to split
                  chunks automatically based on patterns.
                </p>

                <CodeBlock id="manual" code={codeManualChunks} label="Manual Chunk Configuration" {...cbp} />
              </section>

              {/* ── Bundle Analysis ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Analyzing Your Bundle 📊</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Before optimizing, you need to understand what's in your bundle.
                  Bundle analyzers show you exactly where your bytes are going.
                </p>

                <CodeBlock id="analyzer" code={codeBundleAnalyzer} label="Bundle Analyzer Setup" {...cbp} />

                <TipBox emoji="🔍" title="Analysis Tools" color="blue">
                  Popular options: <strong>webpack-bundle-analyzer</strong>,{" "}
                  <strong>@next/bundle-analyzer</strong> (for Next.js),{" "}
                  <strong>vite-bundle-visualizer</strong> (for Vite), and{" "}
                  <strong>source-map-explorer</strong>.
                </TipBox>
              </section>

              {/* ── Performance Tips ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Performance Optimization Tips 💡</SectionHeading>
                <CodeBlock id="tips" code={codePerformanceTips} label="Advanced Techniques" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  {[
                    { 
                      title: "Prefetch on Hover", 
                      desc: "Load components when user hovers, before clicking.",
                      icon: "🖱️" 
                    },
                    { 
                      title: "Progressive Loading", 
                      desc: "Load critical content first, then less important features.",
                      icon: "📈" 
                    },
                    { 
                      title: "Group Related Chunks", 
                      desc: "Keep related components together for efficient loading.",
                      icon: "📁" 
                    },
                    { 
                      title: "Monitor Regularly", 
                      desc: "Bundle sizes change over time. Monitor them in CI/CD.",
                      icon: "📊" 
                    },
                  ].map(({ title, desc, icon }) => (
                    <div
                      key={title}
                      className="bg-gray-50 p-3 rounded-lg flex items-start gap-3"
                    >
                      <div className="text-xl shrink-0">{icon}</div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm mb-0.5">{title}</p>
                        <p className="text-xs text-gray-600 m-0">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Common Pitfalls ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Common Pitfalls to Avoid ⚠️</SectionHeading>
                <div className="space-y-3">
                  {[
                    { 
                      problem: "Over-splitting", 
                      solution: "Splitting too many small chunks increases HTTP requests. Bundle size matters, but so does request count.",
                      severity: "yellow" 
                    },
                    { 
                      problem: "Missing Suspense", 
                      solution: "Always wrap lazy components in Suspense. Forgetting causes runtime errors.",
                      severity: "red" 
                    },
                    { 
                      problem: "No Error Boundary", 
                      solution: "Network failures happen. Without error boundaries, your whole app crashes.",
                      severity: "red" 
                    },
                    { 
                      problem: "Server-Side Rendering", 
                      solution: "React.lazy doesn't work with SSR. Use loadable-components or Next.js dynamic imports.",
                      severity: "yellow" 
                    },
                  ].map(({ problem, solution, severity }) => (
                    <div
                      key={problem}
                      className={`p-4 rounded-lg border-l-4 ${
                        severity === "red" ? "border-red-400 bg-red-50" : "border-yellow-400 bg-yellow-50"
                      }`}
                    >
                      <p className="font-bold text-gray-900 text-sm mb-1">{problem}</p>
                      <p className="text-xs text-gray-700 m-0">{solution}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Framework Specific ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Framework-Specific Solutions 🎯</SectionHeading>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      framework: "Next.js",
                      solution: "next/dynamic",
                      example: "const Component = dynamic(() => import('./Component'))",
                      color: "border-black"
                    },
                    {
                      framework: "Gatsby",
                      solution: "loadable-components",
                      example: "const Component = loadable(() => import('./Component'))",
                      color: "border-purple-400"
                    },
                    {
                      framework: "Remix",
                      solution: "lazy loading via clientLoader",
                      example: "export const clientLoader = async () => {...}",
                      color: "border-blue-400"
                    },
                    {
                      framework: "Vite",
                      solution: "import.meta.glob",
                      example: "const modules = import.meta.glob('./**/*.js')",
                      color: "border-yellow-400"
                    },
                  ].map(({ framework, solution, example, color }) => (
                    <div
                      key={framework}
                      className={`p-4 rounded-lg border-l-4 ${color} bg-gray-50`}
                    >
                      <p className="font-bold text-gray-900 text-sm">{framework}</p>
                      <p className="text-xs text-gray-600 mt-1">
                        <span className="font-mono">{solution}</span>
                      </p>
                      <pre className="text-xs bg-gray-100 p-2 rounded mt-2 overflow-x-auto">
                        <code>{example}</code>
                      </pre>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-4 sm:p-6"
                  style={{ backgroundColor: "#fff8ee", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "Code splitting was popularized by webpack and is now a standard feature in all major bundlers.",
                      "Facebook uses extremely aggressive code splitting on their main site, loading over 1000 chunks!",
                      "HTTP/2 multiplexing makes many small chunks more efficient than one large chunk.",
                      "React.lazy was introduced in React 16.6 (October 2018) as an official solution.",
                      "The Suspense component was originally designed for data fetching, not just code splitting.",
                      "YouTube loads only 2% of their JavaScript on initial page load — the rest is code-split!",
                      "Code splitting combined with compression (gzip/brotli) can reduce bundle size by 90%+.",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span className="mr-2 font-bold shrink-0" style={{ color: ACCENT }}>✓</span>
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
                  React HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Lazy Loading
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Zap className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Measure Your Bundle Size
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Run bundle analysis on your current project to see where you
                    can make the biggest improvements.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Learn About Bundle Analysis
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Advanced Patterns
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Explore advanced code splitting techniques like component
                    co-location, chunk grouping, and priority loading.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Read Advanced Guide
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

export default ReactCodeSplittingPage;