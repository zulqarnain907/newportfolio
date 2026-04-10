import { useState } from "react";
import {
  ChevronRight, ChevronLeft, Home,  ArrowRight,
  Copy, Check, Zap, Recycle, Users,  Layers, 
} from "lucide-react";

// ─── CodeBlock Component (reused from example) ────────────────────────────────

function CodeBlock({ code, language = "jsx" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlight = (src: string) =>
    src
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/(\/\/.*|\/\*[\s\S]*?\*\/)/g, '<span >$1</span>')
      .replace(/(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g, '<span >$&</span>')
      .replace(
        /\b(import|export|default|from|return|const|let|var|function|class|extends|new|if|else|for|while|of|in|async|await|true|false|null|undefined|useState)\b/g,
        '<span >$1</span>'
      )
      .replace(/(&lt;\/?[A-Za-z][A-Za-z0-9.]*)/g, '<span >$1</span>')
      .replace(/\b([a-zA-Z]+)(?==)/g, '<span >$1</span>');

  return (
    <div style={{ borderRadius: 12, overflow: "hidden", border: "1.5px solid #e2e8f0", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", marginTop: 16, marginBottom: 16 }}>
      <div style={{ background: "#1e293b", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px" }}>
        <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
          <span style={{ marginLeft: 8, color: "#94a3b8", fontSize: 12, fontFamily: "monospace" }}>{language.toUpperCase()}</span>
        </div>
        <button
          onClick={copy}
          style={{ background: copied ? "#22c55e22" : "#ffffff18", border: "1px solid #ffffff22", borderRadius: 6, padding: "4px 10px", color: copied ? "#22c55e" : "#94a3b8", cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div style={{ background: "#0d1117", padding: "20px 24px", overflowX: "auto" }}>
        <pre style={{ margin: 0, fontFamily: "'Fira Code', monospace", fontSize: 14, lineHeight: 1.7 }}>
          <code style={{ color: "#d4d4d4" }} dangerouslySetInnerHTML={{ __html: highlight(code) }} />
        </pre>
      </div>
    </div>
  );
}

// ─── ReactHomePage Component ──────────────────────────────────────────────────

const ReactHomePage = () => {
  // Counter example state
  const [count, setCount] = useState(0);
  
  const NAV_BTN: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "8px 18px", borderRadius: 8, border: "1.5px solid #e2e8f0",
    background: "#fff", color: "#334155", fontWeight: 600, fontSize: 14,
    cursor: "pointer", transition: "all .15s", boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
  };

  const counterExampleCode = `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}`;

  const whyReactCards = [
    { icon: <Layers size={20} />, title: "Component-Based", desc: "Build encapsulated components that manage their own state" },
    { icon: <Zap size={20} />, title: "Fast (Virtual DOM)", desc: "Virtual DOM for optimal rendering performance" },
    { icon: <Recycle size={20} />, title: "Reusable Code", desc: "Write once, use everywhere — components are reusable" },
    { icon: <Users size={20} />, title: "Large Community", desc: "Millions of developers, thousands of libraries" },
  ];

  const whatYouWillLearn = [
    "Components - The building blocks of React apps",
    "Props - Passing data between components",
    "State - Managing dynamic data",
    "Hooks - useEffect, useContext, useReducer & more",
    "Routing - Navigate between pages with React Router",
  ];

  return (
    <div style={{ padding: "32px 0 64px", background: "#f8fafc", minHeight: "100vh" }}>
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 28px" }}>

        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#94a3b8", marginBottom: 24 }}>
          <Home size={14} />
          <ChevronRight size={13} />
          <span style={{ color: "#64748b" }}>React</span>
          <ChevronRight size={13} />
          <span style={{ color: "#059669", fontWeight: 600 }}>Home</span>
        </div>

        {/* Top Navigation Buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 32 }}>
          <button style={NAV_BTN}>
            <ChevronLeft size={15} /> Previous
          </button>
          <button style={{ ...NAV_BTN, background: "#059669", color: "#fff", border: "1.5px solid #059669", boxShadow: "0 2px 8px rgba(5,150,105,0.2)" }}>
            Next <ChevronRight size={15} />
          </button>
        </div>

        {/* Hero Section with Gradient */}
        <div style={{ 
          background: "linear-gradient(135deg, #d1fae5 0%, #e0f2fe 50%, #f0f9ff 100%)", 
          border: "1.5px solid #a7f3d0", 
          borderRadius: 14, 
          padding: "32px 36px", 
          marginBottom: 36,
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span style={{ background: "#059669", color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", padding: "4px 12px", borderRadius: 20, textTransform: "uppercase" }}>
              Tutorial
            </span>
          </div>
          <h1 style={{ fontSize: 38, fontWeight: 800, color: "#0f172a", margin: "0 0 12px", lineHeight: 1.2 }}>
            React Tutorial
          </h1>
          <p style={{ color: "#334155", fontSize: 16, margin: 0, lineHeight: 1.7 }}>
            React is a <strong>JavaScript library</strong> for building user interfaces. 
            It lets you create interactive, fast, and scalable web applications using <strong>reusable components</strong>.
            Perfect for beginners and professionals alike!
          </p>
        </div>

        {/* Section: What is React? */}
        <section style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 4, height: 24, background: "#059669", borderRadius: 4, display: "inline-block" }} />
            What is React?
          </h2>
          <div style={{ background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 14, padding: "22px 26px", color: "#475569", fontSize: 15, lineHeight: 1.8, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
            <p style={{ margin: "0 0 12px" }}>
              <strong>React</strong> is a free and open-source front-end JavaScript library for building user interfaces based on components. 
              It was created by <strong>Jordan Walke</strong>, a software engineer at Meta (Facebook), and is maintained by Meta and a community of individual developers and companies.
            </p>
            <p style={{ margin: 0 }}>
              React allows developers to build large web applications that can change data without reloading the page. 
              It's fast, scalable, and simple. You can think of React as the "V" (View) in the MVC (Model-View-Controller) architecture.
            </p>
          </div>
        </section>

        {/* Section: Why Learn React? - 4 Cards */}
        <section style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 4, height: 24, background: "#059669", borderRadius: 4, display: "inline-block" }} />
            Why Learn React?
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            {whyReactCards.map((card) => (
              <div key={card.title} style={{ 
                background: "#fff", 
                border: "1.5px solid #e2e8f0", 
                borderRadius: 14, 
                padding: "18px 20px", 
                boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
                transition: "transform 0.2s, box-shadow 0.2s"
              }}>
                <div style={{ color: "#059669", marginBottom: 10 }}>{card.icon}</div>
                <div style={{ fontWeight: 700, color: "#0f172a", fontSize: 16, marginBottom: 6 }}>{card.title}</div>
                <div style={{ color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>{card.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: What You Will Learn - Bullet List */}
        <section style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 4, height: 24, background: "#059669", borderRadius: 4, display: "inline-block" }} />
            What You Will Learn
          </h2>
          <div style={{ 
            background: "#fff", 
            border: "1.5px solid #e2e8f0", 
            borderRadius: 14, 
            padding: "20px 28px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
          }}>
            <ul style={{ margin: 0, paddingLeft: 24, color: "#475569", fontSize: 15, lineHeight: 2.2 }}>
              {whatYouWillLearn.map((item, idx) => (
                <li key={idx} style={{ marginBottom: 4 }}>
                  <strong style={{ color: "#059669" }}>✓</strong> {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section: Simple Example - useState Counter */}
        <section style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 4, height: 24, background: "#059669", borderRadius: 4, display: "inline-block" }} />
            Simple Example
          </h2>
          <p style={{ color: "#64748b", fontSize: 14, marginBottom: 16 }}>
            Here's a simple counter using React's useState hook:
          </p>
          
          {/* Live Demo */}
          <div style={{ 
            background: "#fff", 
            border: "1.5px solid #e2e8f0", 
            borderRadius: 14, 
            padding: "24px",
            marginBottom: 20,
            textAlign: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
          }}>
            <h3 style={{ fontSize: 18, marginBottom: 16, color: "#0f172a" }}>Live Demo:</h3>
            <div style={{ fontSize: 32, fontWeight: 800, color: "#059669", marginBottom: 20 }}>
              Count: {count}
            </div>
            <button
              onClick={() => setCount(count + 1)}
              style={{
                background: "linear-gradient(135deg, #059669, #10b981)",
                color: "#fff",
                border: "none",
                borderRadius: 10,
                padding: "10px 24px",
                fontSize: 16,
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(5,150,105,0.3)"
              }}
            >
              Click Me
            </button>
            <button
              onClick={() => setCount(0)}
              style={{
                background: "#f1f5f9",
                color: "#475569",
                border: "1px solid #e2e8f0",
                borderRadius: 10,
                padding: "10px 24px",
                fontSize: 16,
                fontWeight: 600,
                cursor: "pointer",
                marginLeft: 12
              }}
            >
              Reset
            </button>
          </div>
          
          <CodeBlock code={counterExampleCode} language="jsx" />
        </section>

        {/* Section: Next Steps */}
        <section style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 4, height: 24, background: "#059669", borderRadius: 4, display: "inline-block" }} />
            Next Steps
          </h2>
          <div style={{ 
            background: "linear-gradient(135deg, #eff6ff, #eef2ff)", 
            border: "1.5px solid #bfdbfe", 
            borderRadius: 14, 
            padding: "24px 28px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
          }}>
            <p style={{ color: "#1e40af", fontSize: 15, lineHeight: 1.7, margin: "0 0 16px" }}>
              🚀 Ready to continue your React journey? Here's what to do next:
            </p>
            <ol style={{ margin: 0, paddingLeft: 24, color: "#1e3a8a", fontSize: 14, lineHeight: 2 }}>
              <li>Set up your development environment (Node.js + npm)</li>
              <li>Create your first React app using <code style={{ background: "#e0e7ff", padding: "2px 6px", borderRadius: 4 }}>create-react-app</code> or <code style={{ background: "#e0e7ff", padding: "2px 6px", borderRadius: 4 }}>Vite</code></li>
              <li>Learn about JSX - the syntax extension for React</li>
              <li>Master the core concepts: Components, Props, State, and Hooks</li>
              <li>Build real-world projects to practice your skills</li>
            </ol>
          </div>
        </section>

        {/* Bottom Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 40 }}>
          {/* Practice Card */}
          <div style={{ 
            background: "linear-gradient(135deg, #0f172a, #1e293b)", 
            borderRadius: 14, 
            padding: 24, 
            boxShadow: "0 8px 24px rgba(15,23,42,0.15)",
            border: "1px solid #334155"
          }}>
            <div style={{ fontSize: 28, marginBottom: 12 }}>💻</div>
            <h3 style={{ fontWeight: 800, color: "#fff", margin: "0 0 8px", fontSize: 18 }}>Practice React</h3>
            <p style={{ color: "#94a3b8", fontSize: 13, margin: "0 0 20px", lineHeight: 1.5 }}>
              Hands-on exercises and coding challenges to reinforce what you learn
            </p>
            <button style={{ 
              background: "#3b82f6", 
              color: "#fff", 
              border: "none", 
              borderRadius: 10, 
              padding: "10px 20px", 
              fontWeight: 700, 
              fontSize: 13, 
              cursor: "pointer", 
              display: "flex", 
              alignItems: "center", 
              gap: 8,
              width: "100%",
              justifyContent: "center"
            }}>
              Start Practice <ArrowRight size={14} />
            </button>
          </div>

          {/* Interview Prep Card */}
          <div style={{ 
            background: "linear-gradient(135deg, #fffbeb, #fef3c7)", 
            border: "1.5px solid #fde68a", 
            borderRadius: 14, 
            padding: 24,
            boxShadow: "0 8px 24px rgba(245,158,11,0.1)"
          }}>
            <div style={{ fontSize: 28, marginBottom: 12 }}>🎯</div>
            <h3 style={{ fontWeight: 800, color: "#92400e", margin: "0 0 8px", fontSize: 18 }}>Interview Prep</h3>
            <p style={{ color: "#b45309", fontSize: 13, margin: "0 0 20px", lineHeight: 1.5 }}>
              Top React interview questions, answers, and coding tips
            </p>
            <button style={{ 
              background: "#d97706", 
              color: "#fff", 
              border: "none", 
              borderRadius: 10, 
              padding: "10px 20px", 
              fontWeight: 700, 
              fontSize: 13, 
              cursor: "pointer", 
              display: "flex", 
              alignItems: "center", 
              gap: 8,
              width: "100%",
              justifyContent: "center"
            }}>
              Get Started <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #e2e8f0", paddingTop: 32 }}>
          <button style={NAV_BTN}>
            <ChevronLeft size={15} /> Previous
          </button>
          <button style={{ ...NAV_BTN, background: "#059669", color: "#fff", border: "1.5px solid #059669", boxShadow: "0 2px 8px rgba(5,150,105,0.2)" }}>
            Next <ChevronRight size={15} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReactHomePage;