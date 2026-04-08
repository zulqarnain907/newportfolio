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
  Terminal,
  Package,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// ─── Inline Sidebar (no external import) ────────────────────────────────────
const sidebarSections = [
  {
    title: "React Tutorial",
    items: [
      "React HOME","React Introduction","React Getting Started","React ES6",
      "React Render HTML","React JSX","React Components","React Class Components",
      "React Function Components","React Props","React State","React Lifecycle",
      "React Events","React Forms","React Router","React Hooks","React useState",
      "React useEffect","React useContext","React useRef","React useMemo",
      "React useCallback","React Conditional Rendering","React Lists","React Keys",
      "React Styling","React CSS","React Sass","React Bootstrap","React Tailwind",
    ],
  },
  {
    title: "Advanced React",
    items: [
      "React Performance","React Code Splitting","React Lazy Loading","React Suspense",
      "React Error Boundaries","React Context API","React Portals","React Refs",
      "React ForwardRef","React Custom Hooks",
    ],
  },
  {
    title: "React Ecosystem",
    items: [
      "React Redux","React Toolkit","React Query","React Axios","React Testing",
      "React Jest","React Deployment",
    ],
  },
];

// ─── Syntax Highlighter (CSS-class based, no external lib) ──────────────────
function CodeBlock({ code, language = "bash" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  
  // Simple tokenizer for bash/jsx
  const highlight = (src: string) => {
    if (language === "bash") {
      const commands = /\b(npm|npx|yarn|node|cd|mkdir|create-react-app|vite|npm run dev|npm start)\b/g;
      const flags = /(--\w+|-[\w])/g;
      const strings = /["'`][^"']*["'`]/g;
      
      return src
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(commands, '<span style="color:#4EC9B0;font-weight:600">$1</span>')
        .replace(flags, '<span style="color:#CE9178">$1</span>')
        .replace(strings, '<span style="color:#CE9178">$&</span>');
    }
    
    const keywords = /\b(import|export|default|from|return|const|let|var|function|class|extends|new|if|else|for|while|of|in|async|await|true|false|null|undefined)\b/g;
    const strings = /(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g;
    const comments = /(\/\/.*|\/\*[\s\S]*?\*\/)/g;
    const jsxAttr = /\b([a-zA-Z]+)(?==)/g;

    return src
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(comments,   '<span style="color:#6A9955">$1</span>')
      .replace(strings,    '<span style="color:#CE9178">$&</span>')
      .replace(keywords,   '<span style="color:#569CD6;font-weight:600">$1</span>')
      .replace(/(&lt;\/?[A-Za-z][A-Za-z0-9.]*)/g, '<span style="color:#4EC9B0">$1</span>')
      .replace(jsxAttr,    '<span style="color:#9CDCFE">$1</span>');
  };

  return (
    <div style={{
      borderRadius: 10,
      overflow: "hidden",
      border: "1px solid #e2e8f0",
      boxShadow: "0 4px 24px 0 rgba(0,0,0,0.07)",
      marginTop: 16,
      marginBottom: 16,
    }}>
      <div style={{
        background: "#1e293b",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 16px",
      }}>
        <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
          <span style={{ marginLeft: 8, color: "#94a3b8", fontSize: 12, fontFamily: "monospace" }}>{language.toUpperCase()}</span>
        </div>
        <button
          onClick={copy}
          title="Copy"
          style={{
            background: copied ? "#22c55e22" : "#ffffff18",
            border: "1px solid #ffffff22",
            borderRadius: 6,
            padding: "4px 10px",
            color: copied ? "#22c55e" : "#94a3b8",
            cursor: "pointer",
            fontSize: 12,
            display: "flex",
            alignItems: "center",
            gap: 5,
            transition: "all .2s",
          }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <div style={{
        background: "#0d1117",
        padding: "20px 24px",
        overflowX: "auto",
      }}>
        <pre style={{ margin: 0, fontFamily: "'Fira Code', 'Cascadia Code', monospace", fontSize: 14, lineHeight: 1.7 }}>
          <code
            style={{ color: "#d4d4d4" }}
            dangerouslySetInnerHTML={{ __html: highlight(code) }}
          />
        </pre>
      </div>

      <div style={{
        background: "#f8fafc",
        borderTop: "1px solid #e2e8f0",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
      }}>
        <button style={{
          background: "linear-gradient(135deg, #059669, #10b981)",
          color: "#fff",
          border: "none",
          borderRadius: 7,
          padding: "7px 18px",
          fontWeight: 600,
          fontSize: 13,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 6,
          boxShadow: "0 2px 8px #10b98140",
          transition: "opacity .15s",
        }}>
          <Play size={14} fill="white" /> Try it Yourself »
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

  const ReactGettingStartedPage = () => {
  const [activeItem, setActiveItem] = useState("React Getting Started");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate()
  const formatPath = (item: string) =>
  item.toLowerCase().replace(/\s+/g, "-");
  

  const installCommands = `# Using npm
npm create vite@latest my-react-app -- --template react

# Navigate to project
cd my-react-app

# Install dependencies
npm install

# Start development server
npm run dev`;

  const npmCommands = `# Using create-react-app (legacy)
npx create-react-app my-app
cd my-app
npm start`;

  const appCode = `function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>Welcome to my first React app</p>
    </div>
  );
}

export default App;`;

  const folderStructure = `my-react-app/
├── node_modules/
├── public/
│   ├── index.html
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js`;

  const NAV_BTN: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "8px 18px", borderRadius: 7, border: "1.5px solid #e2e8f0",
    background: "#fff", color: "#334155", fontWeight: 600, fontSize: 14,
    cursor: "pointer", transition: "all .15s",
    boxShadow: "0 1px 4px #0001",
  };

  const SECTION_STYLE: React.CSSProperties = {
    marginBottom: 36,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');

        * { box-sizing: border-box; }

        body, #root { font-family: 'Plus Jakarta Sans', sans-serif; }

        .sidebar-link {
          display: block;
          padding: 7px 14px;
          border-radius: 7px;
          font-size: 13.5px;
          color: #475569;
          text-decoration: none;
          cursor: pointer;
          transition: background .13s, color .13s;
          line-height: 1.4;
        }
        .sidebar-link:hover { background: #f1f5f9; color: #0ea5e9; }
        .sidebar-link.active { background: #ecfdf5; color: #059669; font-weight: 700; }

        .nav-btn:hover { background: #f1f5f9 !important; border-color: #cbd5e1 !important; }

        .card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #0000000f !important; }
        .card { transition: transform .2s, box-shadow .2s; }

        @media (max-width: 1024px) {
          .sidebar-panel { transform: translateX(-100%); transition: transform .25s; }
          .sidebar-panel.open { transform: translateX(0); }
        }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Plus Jakarta Sans', sans-serif", marginTop: 96 }}>
       <div className="flex flex-col lg:flex-row relative">

          {sidebarOpen && (
            <div
              onClick={() => setSidebarOpen(false)}
              style={{
                position: "fixed", inset: 0, background: "#00000040",
                zIndex: 40, display: "block",
              }}
            />
          )}

          <aside
            className={`sidebar-panel${sidebarOpen ? " open" : ""}`}
            style={{
              width: 256, flexShrink: 0, height: "calc(100vh - 96px)",
              position: "sticky", top: 96, overflowY: "auto",
              background: "#fff", borderRight: "1px solid #e2e8f0",
              padding: "20px 10px",
              zIndex: 50,
            }}
          >
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "6px 12px 16px",
              borderBottom: "1px solid #f1f5f9", marginBottom: 10,
            }}>
              <span style={{
                background: "#059669", borderRadius: 8,
                width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Code size={15} color="#fff" />
              </span>
              <span style={{ fontWeight: 800, fontSize: 14, color: "#0f172a" }}>React Tutorial</span>
            </div>

            {sidebarSections.map((sec) => (
              <div key={sec.title} style={{ marginBottom: 18 }}>
                <div style={{
                  fontSize: 10.5, fontWeight: 800, letterSpacing: "0.1em",
                  color: "#94a3b8", textTransform: "uppercase",
                  padding: "0 14px", marginBottom: 4,
                }}>
                  {sec.title}
                </div>
                {sec.items.map((item) => (
                  <span
                    key={item}
                    className={`sidebar-link${activeItem === item ? " active" : ""}`}
                      onClick={() => {
  setActiveItem(item);
  setSidebarOpen(false);

  const path = formatPath(item);
  navigate( `/react/${path}`);
}}
                  >
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </aside>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}

            className="fixed top-14 z-50 w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg lg:hidden"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <main style={{ flex: 1, minWidth: 0, padding: "32px 0 64px" }}>
            <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 28px" }}>

              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#94a3b8", marginBottom: 24 }}>
                <Home size={14} />
                <ChevronRight size={13} />
                <span style={{ color: "#64748b" }}>React</span>
                <ChevronRight size={13} />
                <span style={{ color: "#059669", fontWeight: 600 }}>Getting Started</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 32 }}>
                <button className="nav-btn" style={NAV_BTN}><ChevronLeft size={15} /> React Introduction</button>
                <button className="nav-btn" style={{ ...NAV_BTN, background: "#059669", color: "#fff", border: "1.5px solid #059669", boxShadow: "0 2px 10px #05966940" }}>
                  Next <ChevronRight size={15} />
                </button>
              </div>

              <div style={{
                background: "linear-gradient(135deg, #ecfdf5 0%, #eff6ff 100%)",
                border: "1.5px solid #d1fae5",
                borderRadius: 14,
                padding: "28px 32px",
                marginBottom: 36,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{
                    background: "#059669", color: "#fff",
                    fontSize: 11, fontWeight: 700, letterSpacing: "0.06em",
                    padding: "3px 10px", borderRadius: 20, textTransform: "uppercase",
                  }}>Tutorial</span>
                  <span style={{ color: "#94a3b8", fontSize: 13 }}>React › Getting Started</span>
                </div>
                <h1 style={{ fontSize: 36, fontWeight: 800, color: "#0f172a", margin: "0 0 10px", lineHeight: 1.2 }}>
                  React Getting Started
                </h1>
                <p style={{ color: "#475569", fontSize: 16, margin: 0, lineHeight: 1.7 }}>
                  Learn how to set up a React development environment from scratch — including prerequisites, project creation, and running your first React application.
                </p>
              </div>

              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Prerequisites
                </h2>
                <div style={{
                  background: "#fff", border: "1.5px solid #e2e8f0",
                  borderRadius: 12, padding: "20px 24px",
                  boxShadow: "0 2px 8px #0000000a",
                }}>
                  <p style={{ margin: "0 0 16px", color: "#334155", fontSize: 15, lineHeight: 1.7 }}>
                    Before you start learning React, make sure you have:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: 20, color: "#475569", fontSize: 14, lineHeight: 2 }}>
                    <li><strong>Node.js</strong> version 14.0 or higher installed (<a href="#" style={{ color: "#059669" }}>nodejs.org</a>)</li>
                    <li><strong>npm</strong> (comes with Node.js) or <strong>yarn</strong> package manager</li>
                    <li>A code editor — <strong>VS Code</strong> is highly recommended</li>
                    <li>Basic knowledge of <strong>HTML, CSS, and JavaScript (ES6+)</strong></li>
                  </ul>
                </div>
              </section>

              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Create Your First React App
                </h2>
                <div style={{
                  background: "#fff", border: "1.5px solid #e2e8f0",
                  borderRadius: 12, padding: "20px 24px",
                  marginBottom: 20,
                }}>
                  <p style={{ margin: "0 0 12px", color: "#334155", fontSize: 15, lineHeight: 1.7 }}>
                    The recommended way to start building a new React app is using <strong>Vite</strong> — a modern build tool that gives you a lightning-fast development experience.
                  </p>
                </div>
                <CodeBlock code={installCommands} language="bash" />
              </section>

              <section style={SECTION_STYLE}>
                <div style={{
                  background: "#f0fdf4",
                  borderLeft: "4px solid #059669",
                  borderRadius: 10,
                  padding: "16px 20px",
                  marginBottom: 24,
                }}>
                  <h3 style={{ fontWeight: 700, fontSize: 14, color: "#065f46", margin: "0 0 8px", display: "flex", alignItems: "center", gap: 8 }}>
                    <Sparkles size={16} /> What just happened?
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, color: "#065f46", lineHeight: 1.6 }}>
                    Vite created a modern React project with hot module replacement (HMR), fast refresh, and optimized production builds. 
                    Your app will automatically reload when you make changes!
                  </p>
                </div>
              </section>

              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Project Structure
                </h2>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 12 }}>
                  Here's what your React project looks like:
                </p>
                <CodeBlock code={folderStructure} language="bash" />
              </section>

              <section style={SECTION_STYLE}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 4, height: 22, background: "#059669", borderRadius: 4, display: "inline-block" }} />
                  Your First React Component
                </h2>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 0 }}>
                  Open <code style={{ background: "#f1f5f9", padding: "2px 6px", borderRadius: 5 }}>src/App.jsx</code> and start editing:
                </p>
                <CodeBlock code={appCode} language="jsx" />
              </section>

              <section style={SECTION_STYLE}>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                  gap: 20,
                }}>
                  <div className="card" style={{
                    background: "#fff",
                    border: "1.5px solid #e2e8f0",
                    borderRadius: 12,
                    padding: "20px",
                  }}>
                    <div style={{ background: "#e0f2fe", width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                      <Terminal size={20} color="#0284c7" />
                    </div>
                    <h3 style={{ fontWeight: 700, fontSize: 15, color: "#0f172a", margin: "0 0 6px" }}>npm vs yarn</h3>
                    <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                      Both work great! npm comes with Node.js, yarn offers faster installs. Choose what you're comfortable with.
                    </p>
                  </div>

                  <div className="card" style={{
                    background: "#fff",
                    border: "1.5px solid #e2e8f0",
                    borderRadius: 12,
                    padding: "20px",
                  }}>
                    <div style={{ background: "#fef3c7", width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                      <Package size={20} color="#d97706" />
                    </div>
                    <h3 style={{ fontWeight: 700, fontSize: 15, color: "#0f172a", margin: "0 0 6px" }}>Alternative: CRA</h3>
                    <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.5, margin: "0 0 12px" }}>
                      create-react-app is still an option, but Vite is faster and recommended for new projects.
                    </p>
                    <button style={{
                      background: "transparent",
                      border: "1px solid #e2e8f0",
                      borderRadius: 6,
                      padding: "6px 12px",
                      fontSize: 12,
                      cursor: "pointer",
                      color: "#475569",
                    }} onClick={() => navigator.clipboard.writeText(npmCommands)}>
                      Show command
                    </button>
                  </div>

                  <div className="card" style={{
                    background: "#fff",
                    border: "1.5px solid #e2e8f0",
                    borderRadius: 12,
                    padding: "20px",
                  }}>
                    <div style={{ background: "#dcfce7", width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                      <Play size={20} color="#16a34a" />
                    </div>
                    <h3 style={{ fontWeight: 700, fontSize: 15, color: "#0f172a", margin: "0 0 6px" }}>npm scripts</h3>
                    <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                      <code>npm run dev</code> — start dev server<br />
                      <code>npm run build</code> — production build<br />
                      <code>npm run preview</code> — preview build locally
                    </p>
                  </div>
                </div>
              </section>

              <section style={SECTION_STYLE}>
                <div style={{
                  background: "linear-gradient(135deg, #fef2f2, #fee2e2)",
                  border: "1.5px solid #fecaca",
                  borderRadius: 12,
                  padding: "20px 24px",
                }}>
                  <h3 style={{ fontWeight: 800, fontSize: 16, color: "#991b1b", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
                    <CheckCircle size={17} color="#dc2626" /> Common Issues & Solutions
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: 20, color: "#7f1d1d", fontSize: 14, lineHeight: 2 }}>
                    <li><strong>"npm not found"</strong> → Install Node.js from nodejs.org</li>
                    <li><strong>"command not found: vite"</strong> → Run <code>npm install</code> first</li>
                    <li><strong>Port 5173 already in use</strong> → Vite will automatically use next available port</li>
                    <li><strong>ESLint errors</strong> → Install VS Code ESLint extension</li>
                  </ul>
                </div>
              </section>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 40 }}>
                <button className="nav-btn" style={NAV_BTN}><ChevronLeft size={15} /> React Introduction</button>
                <button className="nav-btn" style={{ ...NAV_BTN, background: "#059669", color: "#fff", border: "1.5px solid #059669", boxShadow: "0 2px 10px #05966940" }}>
                  Next <ChevronRight size={15} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card" style={{
                  background: "linear-gradient(135deg, #0f172a, #1e3a5f)",
                  borderRadius: 14, padding: "24px 24px",
                  boxShadow: "0 4px 20px #0f172a22",
                }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>💻</div>
                  <h3 style={{ fontWeight: 800, color: "#fff", margin: "0 0 8px", fontSize: 16 }}>Practice React</h3>
                  <p style={{ color: "#94a3b8", fontSize: 13, margin: "0 0 16px", lineHeight: 1.5 }}>Hands-on exercises to reinforce what you learn</p>
                  <button style={{
                    background: "#3b82f6", color: "#fff", border: "none",
                    borderRadius: 8, padding: "8px 18px", fontWeight: 700,
                    fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                  }}>
                    Start Practice <ArrowRight size={14} />
                  </button>
                </div>

                <div className="card" style={{
                  background: "linear-gradient(135deg, #fffbeb, #fef3c7)",
                  border: "1.5px solid #fde68a",
                  borderRadius: 14, padding: "24px 24px",
                  boxShadow: "0 4px 20px #d9770610",
                }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>🎯</div>
                  <h3 style={{ fontWeight: 800, color: "#92400e", margin: "0 0 8px", fontSize: 16 }}>React Interview Prep</h3>
                  <p style={{ color: "#b45309", fontSize: 13, margin: "0 0 16px", lineHeight: 1.5 }}>Top React interview questions & answers</p>
                  <button style={{
                    background: "#d97706", color: "#fff", border: "none",
                    borderRadius: 8, padding: "8px 18px", fontWeight: 700,
                    fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                  }}>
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

export default ReactGettingStartedPage;