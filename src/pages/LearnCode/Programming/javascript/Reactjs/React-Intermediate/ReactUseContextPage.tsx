import { useState, useContext, createContext } from "react";
import type { ReactNode } from "react";

// ─── 1. Create a Context ───────────────────────────────────────────────────
interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

interface UserContextType {
  user: { name: string; role: string } | null;
  login: (name: string, role: string) => void;
  logout: () => void;
}

interface CounterContextType {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
const UserContext = createContext<UserContextType | undefined>(undefined);
const CounterContext = createContext<CounterContextType | undefined>(undefined);

// ─── 2. Custom Hooks ──────────────────────────────────────────────────────
// function useTheme() {
//   const context = useContext(ThemeContext);
//   if (!context) throw new Error("useTheme must be used within ThemeProvider");
//   return context;
// }

function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
}

function useCounter() {
  const context = useContext(CounterContext);
  if (!context) throw new Error("useCounter must be used within CounterProvider");
  return context;
}

// ─── 3. Providers ────────────────────────────────────────────────────────
function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const login = (name: string, role: string) => setUser({ name, role });
  const logout = () => setUser(null);
  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

function CounterProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(0);
  return (
    <CounterContext.Provider value={{ count, increment, decrement, reset }}>
      {children}
    </CounterContext.Provider>
  );
}

// ─── Code Block ───────────────────────────────────────────────────────────
function CodeBlock({ code, language = "tsx" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative rounded-xl bg-slate-900 mt-3 mb-5 overflow-hidden border border-slate-700">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <span className="text-xs font-mono text-slate-400 tracking-widest uppercase">{language}</span>
        <button
          onClick={handleCopy}
          className="text-xs px-3 py-1 rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white transition-colors font-mono"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
        <code className="font-mono text-slate-100">{code}</code>
      </pre>
    </div>
  );
}

// ─── Step Badge ───────────────────────────────────────────────────────────
function StepBadge({ step }: { step: number }) {
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-violet-600 text-white text-sm font-bold mr-3 flex-shrink-0">
      {step}
    </span>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────
function Section({
  title,
  subtitle,
  children,
  step,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  step?: number;
}) {
  return (
    <section className="mb-14">
      <div className="flex items-center mb-2">
        {step && <StepBadge step={step} />}
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      </div>
      {subtitle && <p className="text-slate-500 mb-5 ml-11 text-base">{subtitle}</p>}
      <div className={step ? "ml-11" : ""}>{children}</div>
    </section>
  );
}

// ─── Callout ──────────────────────────────────────────────────────────────
function Callout({ type, children }: { type: "tip" | "warning" | "info"; children: ReactNode }) {
  const styles = {
    tip: "bg-emerald-50 border-emerald-400 text-emerald-800",
    warning: "bg-amber-50 border-amber-400 text-amber-800",
    info: "bg-violet-50 border-violet-400 text-violet-800",
  };
  const icons = { tip: "💡", warning: "⚠️", info: "ℹ️" };
  return (
    <div className={`border-l-4 rounded-r-xl px-4 py-3 mb-5 flex gap-3 ${styles[type]}`}>
      <span className="text-lg flex-shrink-0">{icons[type]}</span>
      <p className="text-sm leading-relaxed m-0">{children}</p>
    </div>
  );
}

// ─── Demo: Counter ────────────────────────────────────────────────────────
function CounterDisplay() {
  const { count } = useCounter();
  return (
    <div className="flex flex-col items-center justify-center py-6">
      <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">Current Count</p>
      <span
        className={`text-6xl font-black tabular-nums transition-all duration-300 ${
          count > 0 ? "text-violet-600" : count < 0 ? "text-rose-500" : "text-slate-700"
        }`}
      >
        {count}
      </span>
    </div>
  );
}

function CounterControls() {
  const { increment, decrement, reset } = useCounter();
  return (
    <div className="flex items-center justify-center gap-3 pb-4">
      <button
        onClick={decrement}
        className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 font-bold text-xl transition-colors"
      >
        −
      </button>
      <button
        onClick={reset}
        className="px-4 py-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 text-sm font-semibold transition-colors"
      >
        Reset
      </button>
      <button
        onClick={increment}
        className="w-10 h-10 rounded-full bg-violet-100 text-violet-600 hover:bg-violet-200 font-bold text-xl transition-colors"
      >
        +
      </button>
    </div>
  );
}

function CounterDemo() {
  return (
    <CounterProvider>
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-400"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
          <span className="w-3 h-3 rounded-full bg-green-400"></span>
          <span className="ml-2 text-xs text-slate-500 font-mono">Live Demo — Counter Context</span>
        </div>
        <CounterDisplay />
        <CounterControls />
        <p className="text-center text-xs text-slate-400 pb-4">
          CounterDisplay and CounterControls are separate components sharing state via context
        </p>
      </div>
    </CounterProvider>
  );
}

// ─── Demo: User Auth ──────────────────────────────────────────────────────
function UserStatus() {
  const { user, logout } = useUser();
  if (!user)
    return (
      <p className="text-slate-500 text-sm italic">No user logged in. Try logging in below.</p>
    );
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold text-sm">
        {user.name.charAt(0)}
      </div>
      <div>
        <p className="font-semibold text-slate-800">{user.name}</p>
        <p className="text-xs text-slate-500">{user.role}</p>
      </div>
      <button
        onClick={logout}
        className="ml-auto text-xs px-3 py-1 rounded-lg bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors font-semibold"
      >
        Logout
      </button>
    </div>
  );
}

function LoginForm() {
  const { user, login } = useUser();
  const [name, setName] = useState("");
  const [role, setRole] = useState("Developer");
  if (user) return null;
  return (
    <div className="mt-4 flex gap-2 flex-wrap">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        className="border border-slate-200 rounded-lg px-3 py-2 text-sm flex-1 min-w-0 focus:outline-none focus:ring-2 focus:ring-violet-400"
      />
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-400"
      >
        <option>Developer</option>
        <option>Designer</option>
        <option>Admin</option>
      </select>
      <button
        onClick={() => name && login(name, role)}
        className="px-4 py-2 rounded-lg bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-colors"
      >
        Login
      </button>
    </div>
  );
}

function UserAuthDemo() {
  return (
    <UserProvider>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-xs uppercase tracking-widest text-slate-500 mb-4 font-semibold">
          Live Demo — User Context
        </p>
        <UserStatus />
        <LoginForm />
      </div>
    </UserProvider>
  );
}

// ─── When to Use vs Not Use ───────────────────────────────────────────────
function ComparisonCard({
  label,
  color,
  items,
}: {
  label: string;
  color: "green" | "red";
  items: string[];
}) {
  const cls =
    color === "green"
      ? "bg-emerald-50 border-emerald-200"
      : "bg-rose-50 border-rose-200";
  const textCls = color === "green" ? "text-emerald-700" : "text-rose-700";
  const dotCls = color === "green" ? "bg-emerald-500" : "bg-rose-500";
  return (
    <div className={`rounded-xl border p-4 ${cls}`}>
      <p className={`font-bold text-sm mb-3 ${textCls}`}>{label}</p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
            <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${dotCls}`}></span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Breadcrumb / Progress ────────────────────────────────────────────────
function TopicProgress({ steps }: { steps: string[] }) {
  return (
    <div className="flex items-center gap-1 flex-wrap mb-10">
      {steps.map((s, i) => (
        <span key={s} className="flex items-center gap-1">
          <span className="text-xs px-2 py-1 rounded-full bg-violet-100 text-violet-700 font-semibold">
            {s}
          </span>
          {i < steps.length - 1 && <span className="text-slate-300 text-sm">›</span>}
        </span>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────
export default function ReactUseContextPage() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-slate-50">
        {/* Hero */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-3xl mx-auto px-6 py-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-violet-600 bg-violet-100 px-3 py-1 rounded-full mb-4">
              React Hooks Series
            </span>
            <h1 className="text-4xl font-black text-slate-900 mb-4 leading-tight">
              Understanding{" "}
              <span className="text-violet-600 font-black">useContext</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              Share state across your component tree without passing props at every level.
              Learn how to create contexts, provide values, and consume them with clean custom hooks.
            </p>
            <div className="flex items-center gap-6 mt-6 text-sm text-slate-500">
              <span>⏱ ~15 min read</span>
              <span>🧩 Intermediate</span>
              <span>⚛️ React 18+</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-6 py-12">
          <TopicProgress
            steps={[
              "What is Context",
              "createContext",
              "Provider",
              "useContext",
              "Custom Hooks",
              "Live Demos",
              "Best Practices",
            ]}
          />

          {/* ── What is Context ── */}
          <Section
            title="What is Context?"
            subtitle="The problem it solves and when to reach for it"
          >
            <p className="text-slate-700 leading-relaxed mb-4">
              Imagine you have user data — name, avatar, role — that's needed deep inside
              your component tree: inside a header, a sidebar, a notification badge, and
              a settings panel. Passing this through every intermediate component as props
              is called <strong>prop drilling</strong>, and it makes your code fragile and
              verbose.
            </p>
            <p className="text-slate-700 leading-relaxed mb-5">
              <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">
                useContext
              </code>{" "}
              solves this by creating a{" "}
              <em>global data channel</em> — any component inside the Provider can read
              the value directly, without intermediate components even knowing it exists.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-2">
              <ComparisonCard
                label="Without Context (prop drilling)"
                color="red"
                items={[
                  "Pass user prop through 4+ components",
                  "Components receive props they don't use",
                  "Hard to refactor — changing shape breaks chain",
                  "Tedious and error-prone",
                ]}
              />
              <ComparisonCard
                label="With useContext"
                color="green"
                items={[
                  "Any component reads data directly",
                  "Intermediate components untouched",
                  "Single source of truth",
                  "Easy to update value in one place",
                ]}
              />
            </div>
          </Section>

          {/* ── Step 1: createContext ── */}
          <Section step={1} title="Create the context" subtitle="Use createContext() to define your data shape">
            <p className="text-slate-700 leading-relaxed mb-3">
              First, define a TypeScript interface for your context value, then create the
              context with a{" "}
              <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">
                undefined
              </code>{" "}
              default. The default only applies when a component is rendered outside a Provider.
            </p>
            <CodeBlock
              code={`import { createContext } from "react";

// 1. Define the shape of your context value
interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

// 2. Create the context
//    Pass undefined as default — we'll guard against this later
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);`}
            />
            <Callout type="info">
              Passing <code>undefined</code> as the default forces consumers to exist inside a Provider.
              Combined with a custom hook guard (Step 4), this gives you a helpful runtime error
              instead of a silent bug.
            </Callout>
          </Section>

          {/* ── Step 2: Provider ── */}
          <Section step={2} title="Create a Provider component" subtitle="Wrap your tree to supply the value">
            <p className="text-slate-700 leading-relaxed mb-3">
              The Provider component holds the actual state and exposes it to all children.
              Think of it as the "store" — it manages state and passes the current value down.
            </p>
            <CodeBlock
              code={`import { useState, ReactNode } from "react";

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  // ThemeContext.Provider makes the value available to all children
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Wrap your app (or sub-tree) with the Provider
export default function App() {
  return (
    <ThemeProvider>
      <Header />
      <Main />
      <Footer />
    </ThemeProvider>
  );
}`}
            />
            <Callout type="tip">
              You can nest multiple Providers. It's common to have a ThemeProvider, UserProvider,
              and FeatureFlagProvider all wrapping your app — each responsible for its own slice of
              global state.
            </Callout>
          </Section>

          {/* ── Step 3: useContext ── */}
          <Section step={3} title="Consume with useContext" subtitle="Read the value from any component in the tree">
            <p className="text-slate-700 leading-relaxed mb-3">
              Any component inside the Provider can now call{" "}
              <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">
                useContext(ThemeContext)
              </code>{" "}
              to read the current value. When the context value changes, every component
              consuming it will re-render automatically.
            </p>
            <CodeBlock
              code={`import { useContext } from "react";

function ThemeToggleButton() {
  // Directly consume the context — no props needed!
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("ThemeToggleButton must be inside ThemeProvider");
  }

  const { theme, toggleTheme } = context;

  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}`}
            />
          </Section>

          {/* ── Step 4: Custom Hook ── */}
          <Section step={4} title="Wrap it in a custom hook" subtitle="The cleanest pattern — encapsulate the guard and the access">
            <p className="text-slate-700 leading-relaxed mb-3">
              Instead of calling{" "}
              <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">
                useContext(ThemeContext)
              </code>{" "}
              and checking for <code>undefined</code> in every component, create a named
              custom hook. This is the idiomatic React pattern used in production codebases.
            </p>
            <CodeBlock
              code={`// Custom hook — put this in the same file as your context
function useTheme() {
  const context = useContext(ThemeContext);

  // Guard: throw a helpful error if used outside Provider
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context; // TypeScript now knows this is ThemeContextType (not undefined)
}

// ─── Usage in any component ───────────────────────────────────
function Header() {
  const { theme, toggleTheme } = useTheme(); // Clean, typed, safe

  return (
    <header className={theme === "dark" ? "bg-slate-900" : "bg-white"}>
      <button onClick={toggleTheme}>Toggle theme</button>
    </header>
  );
}`}
            />
            <Callout type="tip">
              Custom hooks give your context a clear public API. They also make it trivial to add
              selectors, memoization, or other logic later — without touching every consumer.
            </Callout>
          </Section>

          {/* ── Live Demos ── */}
          <Section title="Live Demos" subtitle="Interact with real context implementations below">
            <h3 className="text-base font-bold text-slate-700 mb-2">Demo 1 — Counter Context</h3>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed">
              Two unrelated components (<code>CounterDisplay</code> and <code>CounterControls</code>)
              share state through{" "}
              <code className="bg-violet-100 text-violet-800 px-1.5 py-0.5 rounded text-sm font-mono">
                CounterContext
              </code>
              . Neither knows about the other — they only talk to the context.
            </p>
            <CounterDemo />

            <h3 className="text-base font-bold text-slate-700 mt-8 mb-2">Demo 2 — User Auth Context</h3>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed">
              A classic auth pattern — login state and user data stored in context, readable
              anywhere in the tree. Type a name, pick a role, and click Login.
            </p>
            <UserAuthDemo />
          </Section>

          {/* ── Full Example ── */}
          <Section title="Putting it all together" subtitle="The complete pattern in one file">
            <CodeBlock
              code={`// context/UserContext.tsx
import { createContext, useContext, useState, ReactNode } from "react";

// 1. Type
interface UserContextType {
  user: { name: string; role: string } | null;
  login: (name: string, role: string) => void;
  logout: () => void;
}

// 2. Create
const UserContext = createContext<UserContextType | undefined>(undefined);

// 3. Custom hook
export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be inside UserProvider");
  return ctx;
}

// 4. Provider
export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserContextType["user"]>(null);

  return (
    <UserContext.Provider
      value={{
        user,
        login: (name, role) => setUser({ name, role }),
        logout: () => setUser(null),
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

// ─── Usage ───────────────────────────────────────────────────────────────
// app.tsx
import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <UserProvider>
      <Navbar />    {/* can call useUser() */}
      <Profile />   {/* can call useUser() */}
      <Settings />  {/* can call useUser() */}
    </UserProvider>
  );
}`}
            />
          </Section>

          {/* ── When to use vs not ── */}
          <Section title="When to use Context — and when not to">
            <div className="grid grid-cols-2 gap-4 mb-5">
              <ComparisonCard
                label="Good use cases"
                color="green"
                items={[
                  "Theme (light/dark mode)",
                  "Auth — current user & session",
                  "Locale & i18n settings",
                  "Feature flags",
                  "Shopping cart / UI-level shared state",
                ]}
              />
              <ComparisonCard
                label="Consider alternatives"
                color="red"
                items={[
                  "High-frequency updates (use Zustand/Redux)",
                  "Server state (use React Query / SWR)",
                  "State needed by only 1-2 components",
                  "Complex derived state logic",
                  "Very large datasets",
                ]}
              />
            </div>
            <Callout type="warning">
              Every component that calls <code>useContext</code> will re-render when the context
              value changes. For high-frequency updates (e.g. mouse position), this can hurt
              performance. In those cases prefer Zustand, Jotai, or React Query.
            </Callout>
          </Section>

          {/* ── Common Mistakes ── */}
          <Section title="Common mistakes & fixes">
            <div className="space-y-5">
              {[
                {
                  mistake: "Forgetting to wrap with Provider",
                  fix: "Your context value will be undefined. The custom hook guard throws a clear error to help you catch this immediately.",
                  code: `// ❌ Will throw: useUser must be inside UserProvider
function App() {
  return <Profile />; // No UserProvider wrapping it!
}

// ✅ Correct
function App() {
  return <UserProvider><Profile /></UserProvider>;
}`,
                },
                {
                  mistake: "Putting everything in one giant context",
                  fix: "Split contexts by concern. Unrelated state changes cause unnecessary re-renders across all consumers.",
                  code: `// ❌ One huge context — any change re-renders all consumers
const AppContext = createContext({ user, theme, cart, settings });

// ✅ Separate contexts — components only re-render for relevant changes
const UserContext = createContext<...>(undefined);
const ThemeContext = createContext<...>(undefined);
const CartContext = createContext<...>(undefined);`,
                },
                {
                  mistake: "Creating context inside a component",
                  fix: "Always call createContext() at the module level, never inside a component or function.",
                  code: `// ❌ New context object on every render — broken!
function MyProvider({ children }) {
  const MyContext = createContext(undefined); // DON'T DO THIS
  ...
}

// ✅ Module level — created once
const MyContext = createContext<MyContextType | undefined>(undefined);

function MyProvider({ children }) { ... }`,
                },
              ].map(({ mistake, fix, code }) => (
                <div
                  key={mistake}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                >
                  <div className="px-4 pt-4 pb-2">
                    <p className="font-bold text-slate-800 text-sm">❌ Mistake: {mistake}</p>
                    <p className="text-slate-600 text-sm mt-1">{fix}</p>
                  </div>
                  <CodeBlock code={code} />
                </div>
              ))}
            </div>
          </Section>

          {/* ── Cheat Sheet ── */}
          <Section title="Quick reference cheat sheet">
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-violet-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold text-violet-800">Step</th>
                    <th className="text-left px-4 py-3 font-semibold text-violet-800">API</th>
                    <th className="text-left px-4 py-3 font-semibold text-violet-800">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1", "createContext(undefined)", "Define the context object"],
                    ["2", "<Context.Provider value={...}>", "Supply the value to the tree"],
                    ["3", "useContext(Context)", "Read the value in a component"],
                    ["4", "Custom hook + guard", "Clean API + runtime error on misuse"],
                  ].map(([step, api, purpose], i) => (
                    <tr
                      key={step}
                      className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}
                    >
                      <td className="px-4 py-3 font-bold text-violet-600">{step}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-700">{api}</td>
                      <td className="px-4 py-3 text-slate-600">{purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* ── Footer ── */}
          <div className="border-t border-slate-200 pt-10 mt-8 text-center">
            <p className="text-slate-400 text-sm">
              React Hooks Series · useContext · Built with React 18 + TypeScript + Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}