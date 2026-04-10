// ReactStylingPage.tsx (Complete corrected version)
import React, { useState, useCallback, } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  CheckCircle,
  
  Copy,
  Check,
  Palette,
  Code,
  FileText,
  Box,

  AlertCircle,
  Star,
  Zap,
  BookOpen,

  ExternalLink,
  Paintbrush,

  Monitor,
  Smartphone,
  Tablet,

  Moon,
  Sun,

  Award,

  Wind,
} from "lucide-react";

// ============================================================================
// TYPES
// ============================================================================

interface CodeBlockProps {
  code: string;
  language?: "bash" | "jsx" | "javascript" | "tsx" | "css";
  showTryIt?: boolean;
}

interface StyleDemoProps {
  title: string;
  description: string;
  children: React.ReactNode;
  code: string;
}

// ============================================================================
// CODE BLOCK COMPONENT
// ============================================================================

const CodeBlock = React.memo(({ code, language = "jsx", showTryIt = false }: CodeBlockProps) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  const handleTryItYourself = useCallback(() => {
    navigate("/all-compilers", { state: { code, language } });
  }, [navigate, code, language]);

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md my-5 transition-all hover:shadow-lg">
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
      <div className="bg-[#0d1117] p-5 overflow-x-auto">
        <pre className="m-0 font-mono text-sm leading-relaxed">
          <code className="text-slate-300 whitespace-pre">{code}</code>
        </pre>
      </div>
      {showTryIt && (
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

// ============================================================================
// TIP BOX COMPONENT
// ============================================================================

const TipBox = ({ 
  children, 
  type = "tip" 
}: { 
  children: React.ReactNode; 
  type?: "tip" | "warning" | "info" | "success" 
}) => {
  const styles = {
    tip: "bg-emerald-50 border-emerald-200 text-emerald-800",
    warning: "bg-amber-50 border-amber-200 text-amber-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
    success: "bg-green-50 border-green-200 text-green-800",
  };
  
  const icons = {
    tip: <Star size={16} />,
    warning: <AlertCircle size={16} />,
    info: <AlertCircle size={16} />,
    success: <CheckCircle size={16} />,
  };

  return (
    <div className={`rounded-lg border-l-4 p-4 my-5 ${styles[type]}`}>
      <div className="flex items-start gap-2">
        <div className="flex-shrink-0 mt-0.5">{icons[type]}</div>
        <div className="text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
};

// ============================================================================
// STYLE DEMO COMPONENT
// ============================================================================

const StyleDemo = ({ title, description, children, code }: StyleDemoProps) => {
  const [showCode, setShowCode] = useState(false);
  
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
      <div className="p-6">
        <h3 className="font-bold text-lg text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 text-sm mb-4">{description}</p>
        
        {/* Demo Area */}
        <div className="bg-slate-50 rounded-lg p-6 mb-4 border border-slate-200">
          {children}
        </div>
        
        {/* Code Toggle Button */}
        <button
          onClick={() => setShowCode(!showCode)}
          className="flex items-center gap-2 text-sm text-emerald-600 hover:text-emerald-700 transition mb-3"
        >
          <Code size={16} />
          {showCode ? "Hide Code" : "View Code"}
        </button>
        
        {/* Code Display */}
        {showCode && (
          <div className="mt-3">
            <CodeBlock code={code} language="jsx" />
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ReactStylingPage = () => {
  const navigate = useNavigate();
  const [activeStyleMethod, setActiveStyleMethod] = useState<"inline" | "css" | "module" | "tailwind">("tailwind");
  const [buttonState, setButtonState] = useState<"default" | "hover" | "active" | "disabled">("default");
  const [cardStyle, setCardStyle] = useState<"simple" | "gradient" | "neumorphic" | "glass">("simple");
  const [isDarkPreview, setIsDarkPreview] = useState(false);
  const [animationActive, setAnimationActive] = useState(false);

  // Code Examples (Corrected)
  const inlineStylesExample = `// Inline Styles in React
function InlineStyleButton() {
  const buttonStyle = {
    backgroundColor: '#10b981',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  };

  const handleMouseEnter = (e) => {
    e.target.style.backgroundColor = '#059669';
    e.target.style.transform = 'scale(1.05)';
  };

  const handleMouseLeave = (e) => {
    e.target.style.backgroundColor = '#10b981';
    e.target.style.transform = 'scale(1)';
  };

  return (
    <button
      style={buttonStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      Inline Styled Button
    </button>
  );
}`;

  const cssStylesExample = `/* styles.css */
.button {
  background-color: #10b981;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.button:hover {
  background-color: #059669;
  transform: scale(1.05);
}

.button:active {
  transform: scale(0.98);
}

// Component.jsx
import './styles.css';

function CSSButton() {
  return <button className="button">CSS Styled Button</button>;
}`;

  const cssModulesExample = `/* Button.module.css */
.button {
  background-color: #10b981;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.button:hover {
  background-color: #059669;
  transform: scale(1.05);
}

.primary {
  background-color: #3b82f6;
}

.primary:hover {
  background-color: #2563eb;
}

// Button.jsx
import styles from './Button.module.css';

function Button({ variant = 'default' }) {
  return (
    <button 
      className={\`\${styles.button} \${variant === 'primary' ? styles.primary : ''}\`}
    >
      CSS Modules Button
    </button>
  );
}`;

  const tailwindExample = `// Tailwind CSS (Recommended)
function TailwindButton() {
  return (
    <button className="
      bg-emerald-500 
      text-white 
      px-6 
      py-3 
      rounded-lg 
      text-base 
      cursor-pointer 
      transition-all 
      duration-300 
      shadow-md 
      hover:bg-emerald-600 
      hover:scale-105 
      active:scale-95
    ">
      Tailwind Styled Button
    </button>
  );
}`;

//   const styledComponentsExample = `// Styled Components (External Library)
// import styled from 'styled-components';

// const StyledButton = styled.button\`
//   background-color: #10b981;
//   color: white;
//   padding: 12px 24px;
//   border-radius: 8px;
//   border: none;
//   font-size: 16px;
//   cursor: pointer;
//   transition: all 0.3s ease;
//   box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  
//   &:hover {
//     background-color: #059669;
//     transform: scale(1.05);
//   }
  
//   &:active {
//     transform: scale(0.98);
//   }
// \`;

// function StyledComponentsButton() {
//   return <StyledButton>Styled Components Button</StyledButton>;
// }`;

  const responsiveDesignExample = `// Responsive Design with Tailwind
function ResponsiveCard() {
  return (
    <div className="
      w-full 
      max-w-sm 
      md:max-w-md 
      lg:max-w-lg 
      mx-auto 
      p-4 
      md:p-6 
      lg:p-8
      bg-white 
      rounded-xl 
      shadow-lg
    ">
      <h2 className="
        text-xl 
        md:text-2xl 
        lg:text-3xl 
        font-bold 
        text-slate-800 
        mb-2
      ">
        Responsive Title
      </h2>
      <p className="
        text-sm 
        md:text-base 
        text-slate-600
      ">
        This content responds to screen size!
      </p>
      <div className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        lg:grid-cols-3 
        gap-4 
        mt-4
      ">
        <div className="bg-blue-100 p-3 rounded">Item 1</div>
        <div className="bg-green-100 p-3 rounded">Item 2</div>
        <div className="bg-purple-100 p-3 rounded">Item 3</div>
      </div>
    </div>
  );
}`;

  const conditionalStylesExample = `// Conditional Styling
function ConditionalButton({ isPrimary, isDisabled, size = 'medium' }) {
  // Method 1: Template literals
  const buttonClasses = \`
    rounded-lg font-semibold transition-all
    \${isPrimary ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}
    \${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    \${size === 'small' ? 'px-3 py-1 text-sm' : size === 'large' ? 'px-8 py-3 text-lg' : 'px-6 py-2 text-base'}
  \`;
  
  // Method 2: Style object
  const buttonStyle = {
    backgroundColor: isPrimary ? '#10b981' : '#e2e8f0',
    color: isPrimary ? 'white' : '#334155',
    opacity: isDisabled ? 0.5 : 1,
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    padding: size === 'small' ? '8px 16px' : size === 'large' ? '12px 32px' : '10px 24px',
  };
  
  return (
    <button 
      className={buttonClasses}
      style={buttonStyle}
      disabled={isDisabled}
    >
      Conditional Button
    </button>
  );
}`;

  const animationExamples = `// Animations in React
import { useState } from 'react';

function AnimatedBox() {
  const [isAnimated, setIsAnimated] = useState(false);
  
  return (
    <div className="space-y-4">
      <div 
        className={
          w-32 h-32 bg-emerald-500 rounded-lg
          transition-all duration-500 ease-in-out
          \${isAnimated ? 'translate-x-32 rotate-45 scale-150' : 'translate-x-0 rotate-0 scale-100'}
        \`}
      />
      <button
        onClick={() => setIsAnimated(!isAnimated)}
        className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600"
      >
        Toggle Animation
      </button>
    </div>
  );
}

// CSS Keyframes Animation - Add to your global CSS:

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.8; }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.animate-pulse-custom {
  animation: pulse 2s ease-in-out infinite;
}

.animate-spin-custom {
  animation: spin 1s linear infinite;
}`;

  const themeExample = `// Theme Switching with Context
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  const themes = {
    light: {
      background: '#f8fafc',
      text: '#0f172a',
      card: '#ffffff',
      border: '#e2e8f0',
    },
    dark: {
      background: '#0f172a',
      text: '#f8fafc',
      card: '#1e293b',
      border: '#334155',
    },
  };
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme, colors: themes[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemedComponent() {
  const { colors } = useContext(ThemeContext);
  
  return (
    <div style={{ 
      backgroundColor: colors.background, 
      color: colors.text,
      padding: '20px',
      borderRadius: '8px'
    }}>
      <div style={{ backgroundColor: colors.card, border: \`1px solid \${colors.border}\` }}>
        Themed Content
      </div>
    </div>
  );
}`;

  return (
    <div className={`min-h-screen font-sans py-8 pb-16 transition-colors duration-300 ${isDarkPreview ? "bg-slate-900" : "bg-slate-50"}`}>
      <div className="max-w-5xl mx-auto px-7">
        
        {/* ===== BREADCRUMB ===== */}
        <div className={`flex items-center gap-1.5 text-xs mb-6 ${isDarkPreview ? "text-slate-500" : "text-slate-400"}`}>
          <Home size={14} className={isDarkPreview ? "text-slate-500" : ""} />
          <ChevronRight size={12} />
          <span className={isDarkPreview ? "text-slate-400" : "text-slate-600"}>React</span>
          <ChevronRight size={12} />
          <span className="text-emerald-600 font-semibold">Styling</span>
        </div>

        {/* ===== TOP NAVIGATION ===== */}
        <div className="flex justify-between mb-8">
          <button 
            onClick={() => navigate("/react/context")}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all"
          >
            <ChevronLeft size={15} /> useContext
          </button>
          <button 
            onClick={() => navigate("/react/forms")}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-emerald-600 bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-all shadow-md"
          >
            Forms <ChevronRight size={15} />
          </button>
        </div>

        {/* ===== HERO SECTION ===== */}
        <div className={`bg-gradient-to-br from-emerald-50 via-cyan-50 to-white border border-emerald-100 rounded-2xl p-8 mb-10 ${isDarkPreview ? "bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700" : ""}`}>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">
              Styling Guide
            </span>
            <span className={`text-xs ${isDarkPreview ? "text-slate-500" : "text-slate-400"}`}>React › Styling</span>
          </div>
          <div className="flex items-start gap-3 mb-4">
            <Paintbrush size={32} className="text-emerald-600 flex-shrink-0 mt-1" />
            <div>
              <h1 className={`text-3xl md:text-4xl font-extrabold mb-3 leading-tight ${isDarkPreview ? "text-white" : "text-slate-900"}`}>
                Styling in React
              </h1>
              <p className={`text-base leading-relaxed ${isDarkPreview ? "text-slate-300" : "text-slate-700"}`}>
                Learn the different ways to style your React components - from traditional CSS to modern 
                solutions like <strong className="text-emerald-600">Tailwind CSS</strong>, 
                <strong className="text-emerald-600"> CSS Modules</strong>, and 
                <strong className="text-emerald-600"> Styled Components</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* ===== STYLING METHODS OVERVIEW ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkPreview ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Styling Methods Comparison
          </h2>
          
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <button
              onClick={() => setActiveStyleMethod("inline")}
              className={`p-4 rounded-xl border-2 transition-all ${
                activeStyleMethod === "inline"
                  ? "border-emerald-500 bg-emerald-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <Code size={24} className="mx-auto mb-2 text-emerald-600" />
              <h3 className="font-semibold text-slate-900">Inline Styles</h3>
              <p className="text-xs text-slate-500 mt-1">JavaScript objects</p>
            </button>
            
            <button
              onClick={() => setActiveStyleMethod("css")}
              className={`p-4 rounded-xl border-2 transition-all ${
                activeStyleMethod === "css"
                  ? "border-emerald-500 bg-emerald-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <FileText size={24} className="mx-auto mb-2 text-emerald-600" />
              <h3 className="font-semibold text-slate-900">Regular CSS</h3>
              <p className="text-xs text-slate-500 mt-1">.css files</p>
            </button>
            
            <button
              onClick={() => setActiveStyleMethod("module")}
              className={`p-4 rounded-xl border-2 transition-all ${
                activeStyleMethod === "module"
                  ? "border-emerald-500 bg-emerald-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <Box size={24} className="mx-auto mb-2 text-emerald-600" />
              <h3 className="font-semibold text-slate-900">CSS Modules</h3>
              <p className="text-xs text-slate-500 mt-1">Scoped CSS</p>
            </button>
            
            <button
              onClick={() => setActiveStyleMethod("tailwind")}
              className={`p-4 rounded-xl border-2 transition-all ${
                activeStyleMethod === "tailwind"
                  ? "border-emerald-500 bg-emerald-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <Wind size={24} className="mx-auto mb-2 text-emerald-600" />
              <h3 className="font-semibold text-slate-900">Tailwind CSS</h3>
              <p className="text-xs text-slate-500 mt-1">Utility-first</p>
            </button>
          </div>
          
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            {activeStyleMethod === "inline" && (
              <>
                <h3 className="font-bold text-lg text-slate-900 mb-3">Inline Styles</h3>
                <p className="text-slate-600 mb-4">
                  Inline styles use JavaScript objects to apply styles directly to elements. 
                  Great for dynamic styles but can become hard to maintain for large components.
                </p>
                <div className="bg-slate-50 rounded-lg p-6 mb-4">
                  <button
                    style={{
                      backgroundColor: '#10b981',
                      color: 'white',
                      padding: '12px 24px',
                      borderRadius: '8px',
                      border: 'none',
                      fontSize: '16px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#059669';
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#10b981';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    Inline Styled Button
                  </button>
                </div>
                <CodeBlock code={inlineStylesExample} language="jsx" showTryIt />
              </>
            )}
            
            {activeStyleMethod === "css" && (
              <>
                <h3 className="font-bold text-lg text-slate-900 mb-3">Regular CSS</h3>
                <p className="text-slate-600 mb-4">
                  Traditional CSS files imported into components. Simple and familiar, 
                  but styles are global and can conflict.
                </p>
                <div className="bg-slate-50 rounded-lg p-6 mb-4">
                  <button className="px-6 py-3 bg-emerald-500 text-white rounded-lg text-base cursor-pointer transition-all duration-300 shadow-md hover:bg-emerald-600 hover:scale-105 active:scale-95">
                    CSS Styled Button
                  </button>
                </div>
                <CodeBlock code={cssStylesExample} language="jsx" showTryIt />
              </>
            )}
            
            {activeStyleMethod === "module" && (
              <>
                <h3 className="font-bold text-lg text-slate-900 mb-3">CSS Modules</h3>
                <p className="text-slate-600 mb-4">
                  CSS Modules scope styles locally to the component, preventing conflicts. 
                  Great for medium to large applications.
                </p>
                <div className="bg-slate-50 rounded-lg p-6 mb-4">
                  <button className="px-6 py-3 bg-blue-500 text-white rounded-lg text-base cursor-pointer transition-all duration-300 shadow-md hover:bg-blue-600 hover:scale-105">
                    CSS Modules Button
                  </button>
                </div>
                <CodeBlock code={cssModulesExample} language="jsx" showTryIt />
              </>
            )}
            
            {activeStyleMethod === "tailwind" && (
              <>
                <h3 className="font-bold text-lg text-slate-900 mb-3">Tailwind CSS (Recommended)</h3>
                <p className="text-slate-600 mb-4">
                  Utility-first CSS framework that provides low-level utility classes. 
                  Fast, consistent, and highly customizable.
                </p>
                <div className="bg-slate-50 rounded-lg p-6 mb-4">
                  <button className="bg-purple-500 text-white px-6 py-3 rounded-lg text-base cursor-pointer transition-all duration-300 shadow-md hover:bg-purple-600 hover:scale-105 active:scale-95">
                    Tailwind Button
                  </button>
                </div>
                <CodeBlock code={tailwindExample} language="jsx" showTryIt />
              </>
            )}
          </div>
        </section>

        {/* ===== INTERACTIVE STYLE DEMOS ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkPreview ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Interactive Style Demos
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Button States Demo */}
            <StyleDemo
              title="Button States"
              description="See how different button states affect styling"
              code={conditionalStylesExample}
            >
              <div className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  <button
                    className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
                    onClick={() => setButtonState("default")}
                  >
                    Default
                  </button>
                  <button
                    className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition"
                    onMouseEnter={() => setButtonState("hover")}
                    onMouseLeave={() => setButtonState("default")}
                  >
                    Hover Me
                  </button>
                  <button
                    className="px-4 py-2 bg-emerald-500 text-white rounded-lg opacity-50 cursor-not-allowed"
                    disabled
                  >
                    Disabled
                  </button>
                </div>
                <div className="p-4 bg-slate-100 rounded-lg text-center">
                  <p className="text-sm text-slate-600">Current State: <strong>{buttonState}</strong></p>
                </div>
              </div>
            </StyleDemo>
            
            {/* Card Styles Demo */}
            <StyleDemo
              title="Card Design Variations"
              description="Different card styling approaches"
              code={themeExample}
            >
              <div className="space-y-4">
                <div className="flex gap-2 flex-wrap mb-3">
                  <button
                    onClick={() => setCardStyle("simple")}
                    className={`px-3 py-1 rounded text-sm ${cardStyle === "simple" ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-700"}`}
                  >
                    Simple
                  </button>
                  <button
                    onClick={() => setCardStyle("gradient")}
                    className={`px-3 py-1 rounded text-sm ${cardStyle === "gradient" ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-700"}`}
                  >
                    Gradient
                  </button>
                  <button
                    onClick={() => setCardStyle("neumorphic")}
                    className={`px-3 py-1 rounded text-sm ${cardStyle === "neumorphic" ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-700"}`}
                  >
                    Neumorphic
                  </button>
                  <button
                    onClick={() => setCardStyle("glass")}
                    className={`px-3 py-1 rounded text-sm ${cardStyle === "glass" ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-700"}`}
                  >
                    Glassmorphism
                  </button>
                </div>
                
                <div className={`
                  p-6 rounded-xl transition-all duration-300
                  ${cardStyle === "simple" && "bg-white border border-slate-200 shadow-sm"}
                  ${cardStyle === "gradient" && "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg"}
                  ${cardStyle === "neumorphic" && "bg-slate-300 shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]"}
                  ${cardStyle === "glass" && "bg-white/20 backdrop-blur-md border border-white/30 shadow-xl"}
                `}>
                  <h4 className="font-bold mb-2">Dynamic Card</h4>
                  <p className="text-sm">This card changes style based on your selection!</p>
                </div>
              </div>
            </StyleDemo>
          </div>
        </section>

        {/* ===== RESPONSIVE DESIGN ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkPreview ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Responsive Design
          </h2>
          
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-5">
            <div className="flex items-center gap-4 mb-4 justify-center">
              <Monitor size={20} className="text-slate-400" />
              <Smartphone size={20} className="text-slate-400" />
              <Tablet size={20} className="text-slate-400" />
            </div>
            
            <div className="w-full max-w-sm md:max-w-md lg:max-w-lg mx-auto p-4 md:p-6 lg:p-8 bg-white rounded-xl shadow-lg border border-slate-200">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-800 mb-2">
                Responsive Title
              </h2>
              <p className="text-sm md:text-base text-slate-600">
                This content responds to screen size! Resize your browser window to see it change.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                <div className="bg-blue-100 p-3 rounded text-center text-sm">Item 1</div>
                <div className="bg-green-100 p-3 rounded text-center text-sm">Item 2</div>
                <div className="bg-purple-100 p-3 rounded text-center text-sm">Item 3</div>
              </div>
            </div>
            
            <TipBox type="tip">
              <strong>💡 Responsive Design Tip:</strong> Use Tailwind's responsive prefixes 
              (<code>sm:</code>, <code>md:</code>, <code>lg:</code>, <code>xl:</code>) to create 
              mobile-first designs that work on all screen sizes!
            </TipBox>
          </div>
          
          <CodeBlock code={responsiveDesignExample} language="jsx" showTryIt />
        </section>

        {/* ===== ANIMATIONS ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkPreview ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Animations & Transitions
          </h2>
          
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-5">
            <div className="space-y-6">
              <div className="text-center">
                <div 
                  className={`w-32 h-32 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg mx-auto transition-all duration-500 ease-in-out ${
                    animationActive ? 'translate-x-20 rotate-45 scale-150' : 'translate-x-0 rotate-0 scale-100'
                  }`}
                />
                <button
                  onClick={() => setAnimationActive(!animationActive)}
                  className="mt-4 px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
                >
                  {animationActive ? 'Reset' : 'Animate!'}
                </button>
              </div>
              
              <div className="flex gap-4 justify-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full animate-pulse"></div>
                <div className="w-12 h-12 bg-green-500 rounded-lg animate-bounce"></div>
                <div className="w-12 h-12 bg-purple-500 rounded-full animate-spin"></div>
                <div className="w-12 h-12 bg-red-500 rounded-lg animate-ping"></div>
              </div>
            </div>
            
            <TipBox type="info">
              <strong>🎨 Animation Tips:</strong> Use <code>transition-all</code> for smooth property changes, 
              <code>duration-300</code> for timing, and <code>ease-in-out</code> for natural movement!
            </TipBox>
          </div>
          
          <CodeBlock code={animationExamples} language="jsx" showTryIt />
        </section>

        {/* ===== THEME SWITCHING ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkPreview ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Theme Switching
          </h2>
          
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Palette size={20} className="text-emerald-600" />
                <span className="font-semibold">Theme Preview</span>
              </div>
              <button
                onClick={() => setIsDarkPreview(!isDarkPreview)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 transition"
              >
                {isDarkPreview ? <Sun size={16} /> : <Moon size={16} />}
                {isDarkPreview ? "Light Mode" : "Dark Mode"}
              </button>
            </div>
            
            <div className={`p-6 rounded-xl transition-all duration-300 ${isDarkPreview ? "bg-slate-800" : "bg-slate-100"}`}>
              <div className={`p-4 rounded-lg border ${isDarkPreview ? "bg-slate-700 border-slate-600" : "bg-white border-slate-200"}`}>
                <h3 className={`font-bold mb-2 ${isDarkPreview ? "text-white" : "text-slate-900"}`}>
                  Themed Content
                </h3>
                <p className={`text-sm ${isDarkPreview ? "text-slate-300" : "text-slate-600"}`}>
                  This content changes with the theme! Context API makes theme switching easy across your entire app.
                </p>
              </div>
            </div>
          </div>
          
          <CodeBlock code={themeExample} language="jsx" showTryIt />
        </section>

        {/* ===== BEST PRACTICES ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkPreview ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Best Practices & Performance
          </h2>
          
          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-emerald-600 mb-3 flex items-center gap-2">
                <CheckCircle size={18} /> DO's
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>✓ Use Tailwind CSS for new projects</li>
                <li>✓ Keep styles consistent with a design system</li>
                <li>✓ Use CSS Modules for component-scoped styles</li>
                <li>✓ Implement responsive design from the start</li>
                <li>✓ Use CSS variables for theming</li>
                <li>✓ Optimize animations with <code>will-change</code></li>
              </ul>
            </div>
            
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-rose-600 mb-3 flex items-center gap-2">
                <AlertCircle size={18} /> DON'Ts
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>❌ Don't use inline styles for complex components</li>
                <li>❌ Avoid !important in CSS</li>
                <li>❌ Don't create deeply nested selectors</li>
                <li>❌ Avoid animating properties that trigger layout (width, height)</li>
                <li>❌ Don't ignore mobile-first design</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ===== PERFORMANCE TIPS ===== */}
        <section className="mb-10">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
            <div className="flex items-start gap-3">
              <Zap size={24} className="text-blue-600 flex-shrink-0" />
              <div>
                <h3 className="font-extrabold text-blue-900 text-lg mb-2">
                  Performance Optimization Tips
                </h3>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li>• Use <code>React.memo()</code> to prevent unnecessary re-renders of styled components</li>
                  <li>• Extract complex styles into separate CSS files</li>
                  <li>• Use CSS-in-JS libraries with caution (they add runtime overhead)</li>
                  <li>• Prefer CSS animations over JavaScript animations for better performance</li>
                  <li>• Use <code>will-change</code> property for elements you plan to animate</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===== PRACTICE EXERCISES ===== */}
        <section className="mb-10">
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
            <div className="flex items-start gap-3">
              <Award size={24} className="text-emerald-600 flex-shrink-0" />
              <div>
                <h3 className="font-extrabold text-emerald-900 text-lg mb-2">
                  Practice Exercises 🎯
                </h3>
                <p className="text-emerald-800 text-sm mb-3">
                  Try these exercises to master React styling:
                </p>
                <ul className="space-y-2 text-sm text-emerald-800">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">1.</span>
                    <span>Create a responsive navigation bar that collapses on mobile</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">2.</span>
                    <span>Build an animated modal that fades in and scales up</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">3.</span>
                    <span>Create a card component with hover effects and transitions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">4.</span>
                    <span>Implement a dark/light theme switcher using Context API</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===== QUICK REFERENCE ===== */}
        <section className="mb-10">
          <div className="bg-slate-900 rounded-xl p-6 text-white">
            <h3 className="font-extrabold text-lg mb-3 flex items-center gap-2">
              <FileText size={20} /> Styling Methods Quick Reference
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-emerald-400 font-semibold mb-2">Inline Styles</p>
                <p className="text-slate-300 text-xs">Best for: Dynamic styles, quick prototypes</p>
                <code className="block text-xs mt-1 text-slate-400">style=
                    {/* {{ color: 'red' }} */}

                </code>
              </div>
              <div>
                <p className="text-emerald-400 font-semibold mb-2">Regular CSS</p>
                <p className="text-slate-300 text-xs">Best for: Small projects, global styles</p>
                <code className="block text-xs mt-1 text-slate-400">import './styles.css'</code>
              </div>
              <div>
                <p className="text-emerald-400 font-semibold mb-2">CSS Modules</p>
                <p className="text-slate-300 text-xs">Best for: Medium-large apps, scoped styles</p>
                <code className="block text-xs mt-1 text-slate-400">import styles from './styles.module.css'</code>
              </div>
              <div>
                <p className="text-emerald-400 font-semibold mb-2">Tailwind CSS</p>
                <p className="text-slate-300 text-xs">Best for: All projects (recommended)</p>
                <code className="block text-xs mt-1 text-slate-400">className="bg-blue-500"</code>
              </div>
            </div>
          </div>
        </section>

        {/* ===== BOTTOM NAVIGATION ===== */}
        <div className="flex justify-between mt-8 pt-6 border-t border-slate-200">
          <button 
            onClick={() => navigate("/react/context")}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all"
          >
            <ChevronLeft size={15} /> useContext
          </button>
          <div className="flex gap-3">
            <button 
              onClick={() => window.open("https://tailwindcss.com/docs", "_blank")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm hover:bg-slate-50 transition-all"
            >
              <ExternalLink size={14} /> Tailwind Docs
            </button>
            <button 
              onClick={() => navigate("/react/forms")}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-emerald-600 bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-all shadow-md"
            >
              Forms <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* ===== BOTTOM RESOURCE CARDS ===== */}
        <div className="grid md:grid-cols-2 gap-5 mt-8">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={20} />
              <h3 className="font-extrabold">Ready to Build Forms?</h3>
            </div>
            <p className="text-emerald-100 text-sm mb-3">
              Learn how to handle form inputs, validation, and submissions in React!
            </p>
            <button 
              onClick={() => navigate("/react/forms")}
              className="bg-white text-emerald-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-emerald-50 transition"
            >
              Learn Form Handling →
            </button>
          </div>
          
          <div className="bg-white border-2 border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <ExternalLink size={18} className="text-slate-600" />
              <h3 className="font-extrabold text-slate-900">Additional Resources</h3>
            </div>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>🎨 <a href="#" className="text-emerald-600 hover:underline">Tailwind CSS Official Docs</a></li>
              <li>📖 <a href="#" className="text-emerald-600 hover:underline">CSS Modules Guide</a></li>
              <li>💻 <a href="#" className="text-emerald-600 hover:underline">Styled Components Documentation</a></li>
              <li>🎥 <a href="#" className="text-emerald-600 hover:underline">Video: Advanced CSS in React</a></li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReactStylingPage;