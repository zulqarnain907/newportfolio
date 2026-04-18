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
  Clock,
  Zap,
} from "lucide-react";
import { Button } from "../../../../../../components/ui/button";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#61DAFB"; // React's signature blue

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeWhatIsLazyLoading = `// Traditional import (loads immediately)
import HeavyComponent from './HeavyComponent';

// Lazy loading (loads only when needed)
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

// Difference:
// - Traditional: Downloaded and parsed immediately
// - Lazy: Downloaded only when the component is rendered`;

const codeLazyWithSuspense = `import { lazy, Suspense, useState } from 'react';

// Define lazy component
const AnalyticsChart = lazy(() => import('./AnalyticsChart'));
const DataTable = lazy(() => import('./DataTable'));
const PDFViewer = lazy(() => import('./PDFViewer'));

function Dashboard() {
  const [showChart, setShowChart] = useState(false);
  const [showTable, setShowTable] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowChart(true)}>
        Show Analytics
      </button>
      <button onClick={() => setShowTable(true)}>
        Show Data
      </button>
      
      {/* Multiple Suspense boundaries for granular loading */}
      {showChart && (
        <Suspense fallback={<ChartSkeleton />}>
          <AnalyticsChart />
        </Suspense>
      )}
      
      {showTable && (
        <Suspense fallback={<TableSkeleton />}>
          <DataTable />
        </Suspense>
      )}
    </div>
  );
}

// Custom skeleton components
function ChartSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-64 bg-gray-200 rounded"></div>
    </div>
  );
}`;

const codeNestedSuspense = `import { lazy, Suspense } from 'react';

// Deep nesting of lazy components
const Grandchild = lazy(() => import('./Grandchild'));
const Child = lazy(() => import('./Child'));
const Parent = lazy(() => import('./Parent'));

// Nested Suspense works automatically!
function App() {
  return (
    <Suspense fallback={<RootLoader />}>
      <Parent>
        <Suspense fallback={<ChildLoader />}>
          <Child>
            <Suspense fallback={<GrandchildLoader />}>
              <Grandchild />
            </Suspense>
          </Child>
        </Suspense>
      </Parent>
    </Suspense>
  );
}

// Suspense boundaries can be at any level
function BetterApproach() {
  return (
    <>
      {/* Top-level fallback for initial load */}
      <Suspense fallback={<PageLoader />}>
        <LazyLayout />
      </Suspense>
      
      {/* Granular fallbacks for interactive sections */}
      <Suspense fallback={<CommentsSkeleton />}>
        <LazyComments />
      </Suspense>
      
      <Suspense fallback={<SidebarSkeleton />}>
        <LazySidebar />
      </Suspense>
    </>
  );
}`;

const codeAdvancedPatterns = `// 1. Lazy loading with retry on failure
function lazyWithRetry(importFunc, retries = 3) {
  return new Promise((resolve, reject) => {
    const attempt = (remaining) => {
      importFunc()
        .then(resolve)
        .catch((error) => {
          if (remaining === 0) {
            reject(error);
          } else {
            console.log(\`Retrying, \${remaining} attempts left\`);
            setTimeout(() => attempt(remaining - 1), 1000);
          }
        });
    };
    attempt(retries);
  });
}

const ReliableComponent = lazy(() => 
  lazyWithRetry(() => import('./HeavyComponent'), 3)
);

// 2. Prefetching on interaction
function PrefetchOnHover() {
  const [Component, setComponent] = useState(null);
  
  const handleMouseEnter = () => {
    // Preload the component on hover
    import('./ExpensiveComponent').then(module => {
      setComponent(() => module.default);
    });
  };
  
  const handleClick = () => {
    if (!Component) {
      import('./ExpensiveComponent').then(module => {
        setComponent(() => module.default);
      });
    }
  };
  
  return (
    <div>
      <button
        onMouseEnter={handleMouseEnter}
        onClick={handleClick}
      >
        Load Component
      </button>
      {Component && <Component />}
    </div>
  );
}

// 3. Priority loading
function PriorityLoading() {
  const [priorityComponent, setPriorityComponent] = useState(null);
  const [secondaryComponent, setSecondaryComponent] = useState(null);
  
  useEffect(() => {
    // Load critical component immediately
    import('./CriticalComponent').then(module => {
      setPriorityComponent(() => module.default);
    });
    
    // Load secondary component after critical is done
    setTimeout(() => {
      import('./SecondaryComponent').then(module => {
        setSecondaryComponent(() => module.default);
      });
    }, 100);
  }, []);
  
  return (
    <>
      {priorityComponent && priorityComponent}
      {secondaryComponent && secondaryComponent}
    </>
  );
}

// 4. Batch loading multiple components
function loadMultipleComponents() {
  return Promise.all([
    import('./ComponentA'),
    import('./ComponentB'),
    import('./ComponentC'),
  ]).then(([a, b, c]) => ({
    ComponentA: a.default,
    ComponentB: b.default,
    ComponentC: c.default,
  }));
}

const BatchLoaded = lazy(() => 
  loadMultipleComponents().then(modules => ({
    default: () => (
      <>
        <modules.ComponentA />
        <modules.ComponentB />
        <modules.ComponentC />
      </>
    )
  }))
);`;

const codeRouteLazyLoading = `import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Lazy load all route components
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Profile = lazy(() => import('./pages/Profile'));
const Admin = lazy(() => import('./pages/Admin')); // Only admins see this

function AppRouter() {
  return (
    <BrowserRouter>
      {/* Single Suspense for all routes */}
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
          
          {/* Admin routes (only loaded if user is admin) */}
          <Route path="/admin/*" element={
            <RequireAuth adminOnly>
              <Admin />
            </RequireAuth>
          } />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

function RouteLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
        <p className="text-gray-600">Loading page...</p>
      </div>
    </div>
  );
}`;

const codeThirdPartyLazy = `// 1. Lazy load heavy libraries
const HeavyChart = lazy(() => 
  import('chart.js').then(module => ({
    default: () => {
      // Use the library
      return <canvas ref={canvasRef} />;
    }
  }))
);

// 2. Lazy load with library initialization
let editorPromise = null;

function getEditor() {
  if (!editorPromise) {
    editorPromise = import('monaco-editor');
  }
  return editorPromise;
}

const CodeEditor = lazy(() => 
  getEditor().then(module => ({
    default: () => {
      // Editor component using monaco
      return <div ref={editorRef} />;
    }
  }))
);

// 3. Dynamic library loading based on feature flag
const loadAnalytics = async () => {
  if (process.env.NODE_ENV === 'production') {
    const analytics = await import('./analytics');
    analytics.init('PROD_KEY');
    return analytics;
  }
  // Return mock in development
  return { track: () => console.log('Mock track') };
};

// 4. Conditional library loading
async function loadPDFViewer() {
  if (window.innerWidth > 768) {
    // Desktop: load full-featured viewer
    return import('@react-pdf-viewer/core');
  } else {
    // Mobile: load lighter version
    return import('./MobilePDFViewer');
  }
}

const PDFViewer = lazy(() => 
  loadPDFViewer().then(module => ({
    default: module.PDFViewer
  }))
);`;

const codeLoadingStates = `// 1. Skeleton screens (best UX)
function ProductSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-48 bg-gray-200 rounded"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      <div className="h-10 bg-gray-200 rounded"></div>
    </div>
  );
}

// 2. Progress indicator
function LoadingProgress() {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => Math.min(prev + 10, 90));
    }, 100);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="w-full">
      <div className="h-1 bg-gray-200 rounded">
        <div 
          className="h-full rounded transition-all duration-300"
          style={{ width: \`\${progress}%\`, backgroundColor: ACCENT }}
        />
      </div>
      <p className="text-sm text-gray-600 mt-2">Loading... {progress}%</p>
    </div>
  );
}

// 3. Delayed loading (avoid flash of loading for fast connections)
function DelayedFallback({ children, delay = 200 }) {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);
  
  return show ? children : null;
}

// Usage
<Suspense fallback={
  <DelayedFallback>
    <LoadingSpinner />
  </DelayedFallback>
}>
  <LazyComponent />
</Suspense>

// 4. Custom Suspense with timeout
class TimeoutSuspense extends React.Component {
  state = { timedOut: false };
  
  componentDidMount() {
    this.timer = setTimeout(() => {
      this.setState({ timedOut: true });
    }, this.props.timeout);
  }
  
  componentWillUnmount() {
    clearTimeout(this.timer);
  }
  
  render() {
    if (this.state.timedOut) {
      return this.props.fallback;
    }
    return <Suspense fallback={this.props.fallback}>
      {this.props.children}
    </Suspense>;
  }
}`;

const codePerformanceMonitoring = `// 1. Track chunk loading performance
function LazyWithTracking(importFunc, componentName) {
  return lazy(() => {
    const startTime = performance.now();
    
    return importFunc().then(module => {
      const endTime = performance.now();
      console.log(\`\${componentName} loaded in \${endTime - startTime}ms\`);
      
      // Send to analytics
      if (window.gtag) {
        window.gtag('event', 'chunk_loaded', {
          component: componentName,
          load_time: endTime - startTime,
        });
      }
      
      return module;
    });
  });
}

const TrackedComponent = LazyWithTracking(
  () => import('./HeavyComponent'),
  'HeavyComponent'
);

// 2. Monitor chunk cache hits
const chunkCache = new Map();

function CachedLazy(importFunc, key) {
  return lazy(() => {
    if (chunkCache.has(key)) {
      console.log(\`Chunk \${key} served from cache\`);
      return Promise.resolve(chunkCache.get(key));
    }
    
    return importFunc().then(module => {
      chunkCache.set(key, module);
      return module;
    });
  });
}

// 3. React DevTools profiler integration
import { Profiler } from 'react';

function onRenderCallback(
  id,
  phase,
  actualDuration,
  baseDuration,
  startTime,
  commitTime
) {
  console.log(\`\${id} \${phase} took \${actualDuration}ms\`);
}

<Profiler id="LazyComponent" onRender={onRenderCallback}>
  <Suspense fallback={<Loading />}>
    <LazyComponent />
  </Suspense>
</Profiler>

// 4. Web Vitals monitoring
import { onCLS, onFID, onLCP } from 'web-vitals';

function sendToAnalytics({ name, value }) {
  console.log(\`\${name}: \${value}\`);
  // Send to your analytics service
}

onCLS(sendToAnalytics);
onFID(sendToAnalytics);
onLCP(sendToAnalytics);`;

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
const ReactLazyLoadingPage = () => {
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
              <span className="text-gray-900 font-medium">Lazy Loading</span>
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
                Code Splitting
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
                React Lazy Loading
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Load components on demand to dramatically improve initial load
                performance! ⚡
              </p>

              {/* Info banner */}
              <div className="flex items-start gap-3 bg-[#eef4fb] border-l-4 border-blue-400 p-4 rounded my-6">
                <Clock className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    What is Lazy Loading?
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Lazy loading defers loading of non-critical resources until
                    they're actually needed. In React, this means components are
                    only loaded (downloaded and parsed) when they're about to be rendered.
                  </p>
                </div>
              </div>

              {/* ── What is Lazy Loading ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Understanding Lazy Loading 🎯</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    In a typical React app, all components are imported upfront.
                    This means users download the entire application before
                    seeing anything — even code they might never use.
                  </p>
                  <p>
                    <strong className="text-gray-900">React.lazy()</strong> changes this by
                    allowing you to define components that are loaded dynamically.
                    Combined with <strong className="text-gray-900">Suspense</strong>, you can
                    show fallback UI while the component loads.
                  </p>
                </div>

                <CodeBlock id="whatis" code={codeWhatIsLazyLoading} label="Lazy Loading vs Traditional Import" {...cbp} />

                <TipBox emoji="🎯" title="When to Use Lazy Loading" color="green">
                  Use lazy loading for: large components below the fold, modals/dialogs,
                  admin panels, rarely-used features, and route-based page components.
                  Don't lazy load critical above-the-fold content!
                </TipBox>
              </section>

              {/* ── Basic Usage ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Basic Usage with Suspense ⚛️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Every lazy-loaded component must be wrapped in a{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">Suspense</code>{" "}
                  boundary, which shows a fallback UI while loading.
                </p>

                <CodeBlock id="basic" code={codeLazyWithSuspense} label="Lazy Loading with Suspense" {...cbp} />
              </section>

              {/* ── Nested Suspense ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Nested Suspense Boundaries 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  You can nest Suspense boundaries to show different loading
                  states at different levels of your component tree.
                </p>

                <CodeBlock id="nested" code={codeNestedSuspense} label="Nested Suspense Example" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  {[
                    { 
                      title: "Single Boundary", 
                      desc: "One loader for everything. Simple but less granular.",
                      icon: "📦" 
                    },
                    { 
                      title: "Multiple Boundaries", 
                      desc: "Independent loading states. Better UX for complex pages.",
                      icon: "🎯" 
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

              {/* ── Advanced Patterns ────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Advanced Lazy Loading Patterns 🔧</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Beyond basic usage, there are several patterns to optimize
                  lazy loading behavior.
                </p>

                <CodeBlock id="advanced" code={codeAdvancedPatterns} label="Advanced Patterns" {...cbp} />
              </section>

              {/* ── Route-Based Lazy Loading ─────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Route-Based Lazy Loading 🗺️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  The most impactful lazy loading strategy — only load the code
                  for the page the user is currently viewing.
                </p>

                <CodeBlock id="route" code={codeRouteLazyLoading} label="Route-Based Lazy Loading" {...cbp} />

                <TipBox emoji="📈" title="Performance Impact" color="blue">
                  Route-based lazy loading typically reduces initial bundle size
                  by 50-80% and improves Time-to-Interactive by 2-5x!
                </TipBox>
              </section>

              {/* ── Third-Party Library Lazy Loading ──────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Lazy Loading Third-Party Libraries 📚</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Heavy libraries (charting, editors, PDF viewers) are perfect
                  candidates for lazy loading.
                </p>

                <CodeBlock id="thirdparty" code={codeThirdPartyLazy} label="Third-Party Library Lazy Loading" {...cbp} />
              </section>

              {/* ── Loading States ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Loading States & Skeletons 💫</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Good loading states prevent layout shift and improve perceived
                  performance. Skeleton screens are the gold standard.
                </p>

                <CodeBlock id="loading" code={codeLoadingStates} label="Loading State Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                  {[
                    { type: "Spinner", best: "Quick loads (< 200ms)" },
                    { type: "Skeleton", best: "Medium loads (200-1000ms)" },
                    { type: "Progress", best: "Slow loads (> 1000ms)" },
                  ].map(({ type, best }) => (
                    <div
                      key={type}
                      className="bg-gray-50 p-3 rounded-lg text-center"
                    >
                      <p className="font-bold text-gray-900 text-sm">{type}</p>
                      <p className="text-xs text-gray-600">{best}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Performance Monitoring ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Performance Monitoring 📊</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Track how your lazy loading is performing to identify issues
                  and optimize further.
                </p>

                <CodeBlock id="monitoring" code={codePerformanceMonitoring} label="Performance Monitoring" {...cbp} />
              </section>

              {/* ── Best Practices ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Best Practices ✅</SectionHeading>
                <div className="space-y-3">
                  {[
                    { 
                      practice: "Start with route-based splitting", 
                      reason: "Gives biggest performance improvement with least effort",
                      icon: "🗺️" 
                    },
                    { 
                      practice: "Use skeleton screens over spinners", 
                      reason: "Better perceived performance and prevents layout shift",
                      icon: "🦴" 
                    },
                    { 
                      practice: "Preload on hover for interactive elements", 
                      reason: "Eliminates loading delay when user clicks",
                      icon: "🖱️" 
                    },
                    { 
                      practice: "Add error boundaries for chunk failures", 
                      reason: "Handle network errors gracefully without crashing",
                      icon: "🛡️" 
                    },
                    { 
                      practice: "Monitor chunk sizes regularly", 
                      reason: "Prevent bundle bloat over time",
                      icon: "📊" 
                    },
                    { 
                      practice: "Use webpack magic comments", 
                      reason: "Control chunk naming and prefetching behavior",
                      icon: "✨" 
                    },
                  ].map(({ practice, reason, icon }) => (
                    <div
                      key={practice}
                      className="bg-green-50 border-l-4 border-green-400 p-4 rounded-lg"
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-xl shrink-0">{icon}</div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{practice}</p>
                          <p className="text-xs text-gray-700 mt-1">{reason}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Common Mistakes ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Common Mistakes to Avoid ⚠️</SectionHeading>
                <div className="space-y-3">
                  {[
                    { 
                      mistake: "Lazy loading everything", 
                      fix: "Critical above-the-fold content should load immediately",
                      severity: "yellow" 
                    },
                    { 
                      mistake: "Single Suspense for entire app", 
                      fix: "Use multiple boundaries for granular loading states",
                      severity: "yellow" 
                    },
                    { 
                      mistake: "No error boundaries", 
                      fix: "Always wrap lazy components in error boundaries",
                      severity: "red" 
                    },
                    { 
                      mistake: "Poor fallback UX", 
                      fix: "Use meaningful loading states, not just 'Loading...'",
                      severity: "red" 
                    },
                    { 
                      mistake: "Not prefetching", 
                      fix: "Use prefetch for components user will likely click",
                      severity: "yellow" 
                    },
                  ].map(({ mistake, fix, severity }) => (
                    <div
                      key={mistake}
                      className={`p-4 rounded-lg border-l-4 ${
                        severity === "red" ? "border-red-400 bg-red-50" : "border-yellow-400 bg-yellow-50"
                      }`}
                    >
                      <p className="font-bold text-gray-900 text-sm mb-1">❌ {mistake}</p>
                      <p className="text-xs text-gray-700">✅ {fix}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Framework Comparison ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Framework Comparison 🔄</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[400px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Framework</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Lazy Loading Method</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">SSR Support</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["React (CRA)", "React.lazy() + Suspense", "❌ No"],
                        ["Next.js", "next/dynamic", "✅ Yes"],
                        ["Gatsby", "loadable-components", "✅ Yes"],
                        ["Remix", "clientLoader + lazy", "✅ Yes"],
                        ["Vite + React", "React.lazy() + Suspense", "⚠️ Partial"],
                      ].map((row) => (
                        <tr key={row[0]} className="bg-white hover:bg-gray-50">
                          {row.map((cell, i) => (
                            <td key={i} className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <TipBox emoji="🚀" title="Next.js Alternative" color="blue">
                  For SSR applications, use <code className="bg-gray-200 px-1 rounded">next/dynamic</code>:
                  <br />
                  <code className="text-xs">const Component = dynamic(() =&gt; import('./Component'))</code>
                </TipBox>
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
                      "React.lazy components are only loaded once — subsequent renders use cached version.",
                      "Suspense can also be used for data fetching (still experimental in React 18).",
                      "The 'Suspense' name comes from the feeling of suspense while waiting for something to load.",
                      "Facebook uses lazy loading extensively — their main site loads over 1000 chunks!",
                      "Code splitting + lazy loading + HTTP/2 can improve performance by 3-5x.",
                      "Lazy loading works with any module system (webpack, Rollup, Vite, Parcel).",
                      "The React team is working on 'React Server Components' which can lazy load on the server!",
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
                  Code Splitting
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
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Zap className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Audit Your App
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Use Lighthouse or Web Vitals to measure your current
                    performance and identify lazy loading opportunities.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Learn About Web Vitals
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
                    Explore code splitting with webpack magic comments, prefetching,
                    and preloading strategies.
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

export default ReactLazyLoadingPage;