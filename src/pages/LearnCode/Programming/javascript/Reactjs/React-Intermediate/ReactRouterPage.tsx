import { useState } from "react";

import {
  Home,

  Info,
  Phone,
 
  Copy,
  Check,
  ExternalLink,
  BookOpen,
  Zap,
  Shield,
  Rocket,
  Code2,
  CheckCircle,
  LayoutDashboard,
} from "lucide-react";

// ─── Reusable Components ──────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span className="w-2 h-8 mr-3 rounded shrink-0 bg-orange-500" />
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
      <div className="bg-gray-100 px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <button
          onClick={() => onCopy(code, id)}
          className="h-8 px-2 rounded text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-colors flex items-center gap-1 text-sm"
        >
          {copiedId === id ? (
            <>
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-green-500">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="bg-white p-4 sm:p-6 overflow-x-auto border-l-4 border-l-orange-500">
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
  bgColor = "yellow",
  children,
}: {
  emoji?: string;
  title?: string;
  bgColor?: "yellow" | "blue" | "green" | "red" | "purple";
  children: React.ReactNode;
}) {
  const colorMap = {
    yellow: "bg-yellow-50 border-yellow-400",
    blue: "bg-blue-50 border-blue-400",
    green: "bg-green-50 border-green-400",
    red: "bg-red-50 border-red-400",
    purple: "bg-purple-50 border-purple-400",
  };
  
  return (
    <div className={`${colorMap[bgColor]} border-l-4 p-4 rounded my-6`}>
      <p className="text-sm text-gray-800">
        <strong className="font-semibold">
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

function ComparisonTable({ data }: { data: { feature: string; react: string; traditional: string }[] }) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-3 text-sm font-bold">
        📊 React Router vs Traditional Routing
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-4 py-3 font-bold text-gray-900">Feature</th>
              <th className="text-left px-4 py-3 font-bold text-gray-900">React Router</th>
              <th className="text-left px-4 py-3 font-bold text-gray-900">Traditional (Server)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((row, idx) => (
              <tr key={idx} className="bg-white hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-700 font-medium">{row.feature}</td>
                <td className="px-4 py-3 text-gray-600">{row.react}</td>
                <td className="px-4 py-3 text-gray-600">{row.traditional}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Main Page Component ──────────────────────────────────────────────────────

const ReactRoutePage = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);


  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cbp = { copiedId, onCopy: handleCopy };

  // Sample navigation items for the demo
  const navItems = [
    { path: "/", name: "Home", icon: Home },
    { path: "/about", name: "About", icon: Info },
    { path: "/contact", name: "Contact", icon: Phone },
    { path: "/dashboard", name: "Dashboard", icon: LayoutDashboard },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-6">
            <Rocket className="w-5 h-5" />
            <span className="text-sm font-medium">React Router v6</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Master React Router
          </h1>
          <p className="text-xl opacity-95 max-w-2xl mx-auto">
            Learn how to navigate between pages in your React app — 
            just like a real website, but faster and smoother!
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        
        {/* ── What is React Router ───────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>What is React Router? 🤔</SectionHeading>
          
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong className="text-gray-900">React Router</strong> is a library that lets you 
              add <strong className="text-gray-900">navigation</strong> to your React app. 
              Think of it as the GPS for your app — it tells React which component to show 
              when someone clicks a link or types a URL.
            </p>
            
            <div className="bg-blue-50 rounded-lg p-6 my-6 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Why do we need it?
              </h3>
              <p className="text-blue-800 text-sm">
                Normal websites reload the whole page when you click a link. 
                React apps are <strong>Single Page Applications (SPAs)</strong> — 
                they load once and then change content without refreshing. 
                React Router makes this magic happen!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
              {[
                { emoji: "⚡", title: "Fast Navigation", desc: "No page reloads — instant transitions!" },
                { emoji: "🔗", title: "Deep Linking", desc: "Users can bookmark and share specific pages" },
                { emoji: "📱", title: "Mobile Friendly", desc: "Smooth animations like native apps" },
              ].map((item) => (
                <div key={item.title} className="bg-gray-100 rounded-lg p-4 text-center hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-2">{item.emoji}</div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Installation ───────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Installation 📦</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            First, you need to install React Router in your project. Open your 
            terminal and run:
          </p>

          <div className="bg-gray-900 rounded-lg p-4 my-4">
            <pre className="text-green-400 font-mono text-sm overflow-x-auto">
              <code>{`npm install react-router-dom`}</code>
            </pre>
          </div>

          <TipBox emoji="💡" title="Pro Tip" bgColor="blue">
            Make sure you're in your React project folder before running this command!
            React Router DOM is the web version (for browsers). There's also 
            react-router-native for mobile apps.
          </TipBox>
        </section>

        {/* ── Basic Setup ────────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Basic Setup — Your First Router 🚀</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Let's set up routing in your app. You need to wrap your app with 
            <code className="bg-gray-200 px-2 py-1 rounded text-sm mx-1">BrowserRouter</code>.
          </p>

          <CodeBlock
            id="setup"
            code={`// App.jsx or main.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;`}
            label="Basic Setup Example"
            {...cbp}
          />

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 my-4">
            <p className="text-green-800 text-sm flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <span>
                <strong className="font-semibold">What's happening?</strong><br />
                <code className="bg-green-100 px-1 rounded">BrowserRouter</code> keeps your UI in sync with the URL.
                <code className="bg-green-100 px-1 rounded mx-1">Routes</code> holds all your route definitions.
                <code className="bg-green-100 px-1 rounded">Route</code> connects a URL path to a component.
              </span>
            </p>
          </div>
        </section>

        {/* ── Link and NavLink ───────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Navigation — Link & NavLink 🔗</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Instead of <code className="bg-gray-200 px-2 py-1 rounded text-sm">&lt;a href="..."&gt;</code>, 
            use <code className="bg-gray-200 px-2 py-1 rounded text-sm">&lt;Link&gt;</code> or{" "}
            <code className="bg-gray-200 px-2 py-1 rounded text-sm">&lt;NavLink&gt;</code>. 
            They prevent page reloads and provide smooth navigation!
          </p>

          <CodeBlock
            id="links"
            code={`import { Link, NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="nav">
      {/* Link - simple navigation */}
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      
      {/* NavLink - knows when it's active */}
      <NavLink 
        to="/dashboard"
        className={({ isActive }) => 
          isActive ? 'active-link' : 'normal-link'
        }
      >
        Dashboard
      </NavLink>
      
      {/* NavLink with style object */}
      <NavLink
        to="/profile"
        style={({ isActive }) => ({
          color: isActive ? 'orange' : 'gray'
        })}
      >
        Profile
      </NavLink>
    </nav>
  );
}`}
            label="Link and NavLink Examples"
            {...cbp}
          />

          <div className="bg-gray-100 rounded-lg p-6 my-6">
            <p className="font-bold text-gray-900 mb-3">🎨 Live Preview — Try clicking these:</p>
            <div className="flex flex-wrap gap-3">
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2 text-sm"
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </a>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3">
              (Demo links — they don't actually navigate since this is a tutorial page)
            </p>
          </div>

          <TipBox emoji="🎯" title="Link vs NavLink" bgColor="yellow">
            Use <strong>Link</strong> for basic navigation. Use <strong>NavLink</strong> when you need 
            to know if the link is active (like highlighting the current page in a navigation bar).
          </TipBox>
        </section>

        {/* ── Nested Routes ──────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Nested Routes — Pages Inside Pages 📁</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Sometimes you want a layout that stays the same while the content 
            changes. That's where <strong className="text-gray-900">nested routes</strong> and{" "}
            <code className="bg-gray-200 px-2 py-1 rounded text-sm">&lt;Outlet /&gt;</code> come in!
          </p>

          <CodeBlock
            id="nested"
            code={`// DashboardLayout.jsx
import { Outlet, NavLink } from 'react-router-dom';

function DashboardLayout() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <NavLink to="profile">Profile</NavLink>
        <NavLink to="settings">Settings</NavLink>
        <NavLink to="orders">My Orders</NavLink>
      </aside>
      
      <main className="content">
        <Outlet />  {/* Child routes render here! */}
      </main>
    </div>
  );
}

// App.jsx
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Parent route with layout */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          {/* Child routes */}
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="orders" element={<Orders />} />
          {/* Index route (default child) */}
          <Route index element={<DashboardHome />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}`}
            label="Nested Routes Example"
            {...cbp}
          />

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 my-4">
            <p className="text-purple-800 text-sm">
              <strong className="font-semibold">📌 Index Route:</strong> The <code>index</code> route 
              shows when the parent path matches exactly (<code>/dashboard</code>). 
              It's like a default child route!
            </p>
          </div>
        </section>

        {/* ── Dynamic Routes ─────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Dynamic Routes — URLs with Variables 🎲</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            What if you have a blog with hundreds of posts? You don't want to 
            create a route for each one. Use <strong className="text-gray-900">dynamic segments</strong> 
            with <code className="bg-gray-200 px-2 py-1 rounded text-sm">:parameter</code>!
          </p>

          <CodeBlock
            id="dynamic"
            code={`// App.jsx
<Route path="/blog/:postId" element={<BlogPost />} />
<Route path="/user/:userId" element={<UserProfile />} />

// BlogPost.jsx
import { useParams } from 'react-router-dom';

function BlogPost() {
  const { postId } = useParams();  // Get the parameter from URL
  
  return (
    <div>
      <h1>Blog Post #{postId}</h1>
      <p>Loading post with ID: {postId}</p>
    </div>
  );
}

// With multiple parameters
<Route path="/category/:categoryId/product/:productId" element={<Product />} />

function Product() {
  const { categoryId, productId } = useParams();
  
  return (
    <div>
      <p>Category: {categoryId}</p>
      <p>Product: {productId}</p>
    </div>
  );
}`}
            label="Dynamic Routes Example"
            {...cbp}
          />

          <TipBox emoji="🎯" title="Real World Example" bgColor="green">
            When a user visits <code>/blog/42</code>, React Router extracts <code>42</code> 
            as the <code>postId</code>. You can then fetch that specific post from your API!
          </TipBox>
        </section>

        {/* ── Navigation Programmatically ────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Programmatic Navigation — useNavigate 🎮</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Sometimes you need to navigate after an action (like after submitting 
            a form). Use the <code className="bg-gray-200 px-2 py-1 rounded text-sm">useNavigate</code> hook!
          </p>

          <CodeBlock
            id="navigate"
            code={`import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Try to login
    const success = await loginUser(formData);
    
    if (success) {
      // Go to dashboard after successful login
      navigate('/dashboard');
    } else {
      // Stay on login page, show error
      alert('Login failed!');
    }
  };
  
  const goBack = () => {
    navigate(-1);  // Go back one page in history
  };
  
  const goForward = () => {
    navigate(1);   // Go forward one page
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <button type="submit">Login</button>
      <button type="button" onClick={goBack}>Go Back</button>
    </form>
  );
}

// Replace current history entry (no back button)
navigate('/home', { replace: true });

// With state (data passed to the new page)
navigate('/profile', { state: { userId: 123, fromLogin: true } });`}
            label="useNavigate Examples"
            {...cbp}
          />

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 my-4">
            <p className="text-yellow-800 text-sm flex items-start gap-2">
              <span className="text-lg">⚠️</span>
              <span>
                <strong className="font-semibold">Important!</strong> Always use <code>navigate()</code> 
                after async operations (like API calls). Don't navigate before knowing if the action succeeded!
              </span>
            </p>
          </div>
        </section>

        {/* ── URL Parameters and Query Strings ───────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>URL Parameters & Query Strings 🔍</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Besides dynamic parameters, you can also read{" "}
            <strong className="text-gray-900">query parameters</strong> (like <code>?search=hello&amp;page=2</code>).
          </p>

          <CodeBlock
            id="query"
            code={`import { useParams, useSearchParams, useLocation } from 'react-router-dom';

function ProductsPage() {
  // 1. Dynamic parameters: /products/electronics
  const { category } = useParams();
  
  // 2. Query parameters: ?search=laptop&sort=price
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search');  // "laptop"
  const sort = searchParams.get('sort');      // "price"
  
  // Update query params
  const handleFilter = () => {
    setSearchParams({ search: 'phone', sort: 'rating' });
  };
  
  // 3. Full location object
  const location = useLocation();
  console.log(location.pathname);   // "/products/electronics"
  console.log(location.search);     // "?search=laptop&sort=price"
  console.log(location.state);      // Any state passed during navigation
  
  return (
    <div>
      <h1>Category: {category}</h1>
      <p>Searching for: {search}</p>
      <p>Sorted by: {sort}</p>
      <button onClick={handleFilter}>Filter Products</button>
    </div>
  );
}`}
            label="URL Parameters Example"
            {...cbp}
          />

          <TipBox emoji="💡" title="When to use what?" bgColor="blue">
            <strong>useParams</strong> → For resource IDs (like <code>/user/123</code>)<br />
            <strong>useSearchParams</strong> → For filters, sorting, pagination (<code>?page=2&amp;sort=asc</code>)<br />
            <strong>useLocation.state</strong> → For passing temporary data between pages (not visible in URL)
          </TipBox>
        </section>

        {/* ── Protected Routes ───────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Protected Routes — Authentication Guard 🔒</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Want to prevent unauthorized users from accessing certain pages? 
            Create a <strong className="text-gray-900">Protected Route</strong> component!
          </p>

          <CodeBlock
            id="protected"
            code={`// ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute({ isAllowed, redirectPath = '/login', children }) {
  if (!isAllowed) {
    // User not authorized — redirect to login
    return <Navigate to={redirectPath} replace />;
  }
  
  // User authorized — show the page
  return children ? children : <Outlet />;
}

// App.jsx
function App() {
  const { user } = useAuth();  // Your auth logic
  
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected routes with layout */}
        <Route element={<ProtectedRoute isAllowed={!!user} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        
        {/* Or wrap individual routes */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute isAllowed={user?.role === 'admin'}>
              <AdminPanel />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}`}
            label="Protected Routes Example"
            {...cbp}
          />

          <div className="bg-red-50 border border-red-200 rounded-lg p-4 my-4">
            <p className="text-red-800 text-sm flex items-start gap-2">
              <Shield className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <span>
                <strong className="font-semibold">Security Note:</strong> Client-side protection is for UX only!
                Always validate authentication on your backend as well.
              </span>
            </p>
          </div>
        </section>

        {/* ── 404 Not Found Page ─────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>404 Page — Handle Missing Routes ❓</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            When someone visits a URL that doesn't exist, show them a friendly 
            "Page Not Found" message. Just add a <code className="bg-gray-200 px-2 py-1 rounded text-sm">path="*"</code> route!
          </p>

          <CodeBlock
            id="notfound"
            code={`// App.jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />
  
  {/* Catch-all route — matches any unknown URL */}
  <Route path="*" element={<NotFound />} />
</Routes>

// NotFound.jsx
import { Link, useLocation } from 'react-router-dom';

function NotFound() {
  const location = useLocation();
  
  return (
    <div className="text-center py-12">
      <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h2>
      <p className="text-gray-600 mb-6">
        The page <code className="bg-gray-100 px-2 py-1 rounded">{location.pathname}</code> doesn't exist.
      </p>
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
      >
        <Home className="w-4 h-4" />
        Go Back Home
      </Link>
    </div>
  );
}`}
            label="404 Page Example"
            {...cbp}
          />
        </section>

        {/* ── Lazy Loading ───────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Lazy Loading — Faster App Startup ⚡</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            For large apps, load pages only when needed. This makes your initial 
            load much faster! Use <code className="bg-gray-200 px-2 py-1 rounded text-sm">React.lazy()</code> and{" "}
            <code className="bg-gray-200 px-2 py-1 rounded text-sm">&lt;Suspense&gt;</code>.
          </p>

          <CodeBlock
            id="lazy"
            code={`import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Lazy load components
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

function LoadingSpinner() {
  return <div className="text-center py-12">Loading...</div>;
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}`}
            label="Lazy Loading Example"
            {...cbp}
          />

          <TipBox emoji="🚀" title="Performance Tip" bgColor="green">
            Lazy loading is great for routes that aren't visited immediately 
            (admin panels, settings pages, user profiles). Your main pages (Home, Login) 
            can load normally for the best experience!
          </TipBox>
        </section>

        {/* ── Complete Working Example ───────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Complete Working Example 🎯</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Here's a complete, ready-to-use React Router setup with all the 
            features we've learned:
          </p>

          <CodeBlock
            id="complete"
            code={`// App.jsx — Complete working example
import { BrowserRouter, Routes, Route, Link, NavLink, Outlet, useNavigate, useParams, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';

// Layout Component
function Layout() {
  return (
    <div>
      <nav className="bg-gray-800 text-white p-4">
        <div className="container mx-auto flex gap-4">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-orange-400' : 'text-white'}>
            Home
          </NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'text-orange-400' : 'text-white'}>
            About
          </NavLink>
          <NavLink to="/dashboard" className={({isActive}) => isActive ? 'text-orange-400' : 'text-white'}>
            Dashboard
          </NavLink>
        </div>
      </nav>
      
      <main className="container mx-auto p-4">
        <Outlet />
      </main>
    </div>
  );
}

// Dashboard Layout (nested routes)
function DashboardLayout() {
  return (
    <div className="flex gap-4">
      <aside className="w-48 bg-gray-100 p-4 rounded">
        <NavLink to="profile" className="block py-2">Profile</NavLink>
        <NavLink to="settings" className="block py-2">Settings</NavLink>
      </aside>
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}

// Page Components
function Home() { return <h1>🏠 Home Page</h1>; }
function About() { return <h1>📖 About Us</h1>; }
function Profile() { return <h1>👤 User Profile</h1>; }
function Settings() { return <h1>⚙️ Settings</h1>; }

function DashboardHome() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>📊 Dashboard</h1>
      <button onClick={() => navigate('/about')} className="bg-blue-500 text-white px-4 py-2 rounded">
        Go to About
      </button>
    </div>
  );
}

// Blog Post (dynamic route)
function BlogPost() {
  const { id } = useParams();
  return <h1>📝 Blog Post #{id}</h1>;
}

// Protected Route
function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem('user');
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

function Login() {
  const navigate = useNavigate();
  const handleLogin = () => {
    localStorage.setItem('user', 'demo');
    navigate('/dashboard');
  };
  return (
    <div>
      <h1>🔐 Login</h1>
      <button onClick={handleLogin} className="bg-green-500 text-white px-4 py-2 rounded">
        Login (Demo)
      </button>
    </div>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="login" element={<Login />} />
          <Route path="blog/:id" element={<BlogPost />} />
          
          <Route path="dashboard" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<DashboardHome />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          
          <Route path="*" element={<h1 className="text-center text-2xl mt-10">404 - Page Not Found</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;`}
            label="Complete Working Example"
            {...cbp}
          />
        </section>

        {/* ── Comparison Table ───────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>React Router vs Traditional Routing ⚖️</SectionHeading>
          
          <ComparisonTable
            data={[
              {
                feature: "Page Reload",
                react: "❌ No reload — smooth transition",
                traditional: "✅ Full page reload"
              },
              {
                feature: "Speed",
                react: "⚡ Instant navigation",
                traditional: "🐢 Slower (waiting for server)"
              },
              {
                feature: "Animation",
                react: "✅ Easy to add transitions",
                traditional: "❌ Difficult"
              },
              {
                feature: "State Preservation",
                react: "✅ State stays between pages",
                traditional: "❌ State is lost"
              },
              {
                feature: "SEO",
                react: "⚠️ Requires SSR (Next.js)",
                traditional: "✅ Built-in"
              },
              {
                feature: "Learning Curve",
                react: "🟢 Easy after learning React",
                traditional: "🟢 Very simple"
              }
            ]}
          />
        </section>

        {/* ── Common Pitfalls ────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Common Mistakes to Avoid ⚠️</SectionHeading>
          
          <div className="space-y-4">
            {[
              {
                mistake: "Forgetting BrowserRouter",
                fix: "Wrap your entire app with <BrowserRouter> at the root level",
                icon: "🔴"
              },
              {
                mistake: "Using <a href> instead of <Link>",
                fix: "<Link to='/page'> instead of <a href='/page'> — prevents full reloads!",
                icon: "🔗"
              },
              {
                mistake: "Missing index route",
                fix: "Add <Route index element={<Home />} /> for parent paths like /dashboard",
                icon: "📌"
              },
              {
                mistake: "Not handling 404",
                fix: "Always add <Route path='*' element={<NotFound />} /> at the end",
                icon: "❓"
              },
              {
                mistake: "Forgetting Outlet in nested routes",
                fix: "Parent routes need <Outlet /> to render child components",
                icon: "📤"
              },
              {
                mistake: "Navigating before async operation",
                fix: "Wait for API calls to complete before calling navigate()",
                icon: "⏳"
              }
            ].map((item) => (
              <div key={item.mistake} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">❌ {item.mistake}</p>
                    <p className="text-green-700 text-sm">✅ {item.fix}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Quick Reference ────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { hook: "useNavigate()", purpose: "Navigate programmatically", example: "const navigate = useNavigate(); navigate('/home')" },
              { hook: "useParams()", purpose: "Get URL parameters", example: "const { id } = useParams();" },
              { hook: "useLocation()", purpose: "Get current URL info", example: "const location = useLocation();" },
              { hook: "useSearchParams()", purpose: "Read/update query string", example: "const [params, setParams] = useSearchParams();" },
              { hook: "useMatch()", purpose: "Check if path matches", example: "const match = useMatch('/about');" },
              { component: "<Link to='/page'>", purpose: "Basic navigation link", example: "Link that doesn't reload page" },
              { component: "<NavLink to='/page'>", purpose: "Link with active state", example: "Knows when it's the current page" },
              { component: "<Outlet />", purpose: "Render child routes", example: "Used in parent layouts" },
              { component: "<Navigate to='/page' />", purpose: "Redirect", example: "Replace or push new location" },
            ].map((item) => (
              <div key={item.hook || item.component} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <code className="text-orange-600 font-mono text-sm font-bold">
                  {item.hook || item.component}
                </code>
                <p className="text-gray-700 text-sm mt-1 font-medium">{item.purpose}</p>
                <p className="text-gray-500 text-xs mt-1 font-mono">{item.example}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Did You Know ───────────────────────────────────────────────────── */}
        <section className="mb-12">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
              <CheckCircle className="w-5 h-5 mr-2 text-orange-500" />
              Did You Know?
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {[
                "React Router v6 (released in 2021) is 60% smaller than v5!",
                "The <Routes> component automatically picks the best match — no need to use 'exact' anymore!",
                "You can have multiple <Routes> components in your app for code splitting.",
                "React Router works with React Native for mobile apps too!",
                "The library was originally created by Ryan Florence and Michael Jackson (not the singer 😄).",
                "You can use 'useBlocker' to prevent users from leaving unsaved forms (great for editors!).",
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Practice Exercises ─────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Practice Exercises 🎯</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "Exercise 1: Blog Routes",
                task: "Create routes for /blog, /blog/:id, and /blog/category/:category",
                difficulty: "Easy"
              },
              {
                title: "Exercise 2: Auth Flow",
                task: "Implement login → protected dashboard → logout with redirect",
                difficulty: "Medium"
              },
              {
                title: "Exercise 3: Search Feature",
                task: "Use useSearchParams to filter a product list",
                difficulty: "Medium"
              },
              {
                title: "Exercise 4: Nested Dashboard",
                task: "Create a dashboard with 3 nested pages and an index route",
                difficulty: "Easy"
              },
              {
                title: "Exercise 5: Breadcrumbs",
                task: "Build dynamic breadcrumbs based on current route",
                difficulty: "Hard"
              },
              {
                title: "Exercise 6: Modal Routes",
                task: "Show a modal when URL matches /photo/:id without changing page",
                difficulty: "Hard"
              }
            ].map((exercise) => (
              <div key={exercise.title} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 text-sm">{exercise.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded ${
                    exercise.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                    exercise.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{exercise.task}</p>
              </div>
            ))}
          </div>
          
          <TipBox emoji="💪" title="Pro Tip" bgColor="purple">
            Start with the easy exercises and work your way up. The best way to learn 
            React Router is to build something real — even a simple blog or portfolio!
          </TipBox>
        </section>

        {/* ── Next Steps ─────────────────────────────────────────────────────── */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-3">Ready to Build Amazing Apps? 🚀</h2>
            <p className="mb-6 opacity-95">
              You now know everything you need to add navigation to your React apps!
              Start building and experiment with different routing patterns.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a 
                href="https://reactrouter.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Official Documentation
                <ExternalLink className="w-4 h-4" />
              </a>
              <a 
                href="https://github.com/remix-run/react-router" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-800 transition-colors"
              >
                <Code2 className="w-4 h-4" />
                GitHub Repository
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ReactRoutePage;