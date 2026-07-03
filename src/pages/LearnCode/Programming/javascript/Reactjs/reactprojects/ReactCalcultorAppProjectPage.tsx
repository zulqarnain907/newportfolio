import { useState } from "react";
import { ChevronRight, ChevronLeft, Home, Play, Copy, Check,  Calculator } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface CodeBlockProps { code: string; language?: "bash" | "jsx" | "javascript"; }

const CodeBlock = ({ code, language = "jsx" }: CodeBlockProps) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const handleCopy = () => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const handleTryItYourself = () => { navigate("/all-compilers", { state: { code, language: "React JS" } }); };
  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl my-6">
      <div className="bg-slate-800 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500" /><div className="w-3 h-3 rounded-full bg-yellow-400" /><div className="w-3 h-3 rounded-full bg-green-400" /></div>
          <span className="text-xs text-slate-400 font-mono uppercase tracking-widest ml-2">{language}</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleCopy} className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all ${copied ? "bg-green-500/20 border-green-500/40 text-green-400" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"}`}>{copied ? <Check size={12} /> : <Copy size={12} />}{copied ? "Copied!" : "Copy"}</button>
          {language === "jsx" && <button onClick={handleTryItYourself} className="flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-500 px-3 py-1.5 rounded-md shadow-lg hover:opacity-90 transition-opacity"><Play size={12} fill="white" /> Try it Yourself »</button>}
        </div>
      </div>
      <div className="bg-slate-900 p-5 overflow-x-auto"><pre className="text-slate-300 font-mono text-sm leading-7 whitespace-pre-wrap break-words"><code>{code}</code></pre></div>
    </div>
  );
};

const InfoCard = ({ icon: Icon, iconBg, iconColor, title, children }: { icon: React.ElementType; iconBg: string; iconColor: string; title: string; children: React.ReactNode }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg">
    <div className="flex items-start gap-3"><div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg} flex-shrink-0`}><Icon size={20} color={iconColor} /></div>
    <div className="flex-1"><h3 className="font-bold text-base text-slate-900 mb-1.5">{title}</h3><div className="text-slate-600 text-sm leading-relaxed">{children}</div></div>
  </div>
</div>
);

const ReactCalcultorAppProjectPage = () => {
  const navigate = useNavigate();

  const projectOverview = `// Calculator App Project - Build a functional calculator
// Features: Basic operations, clear, delete, decimal

// Technologies:
// - React hooks (useState)
// - Event handling
// - Math operations
// - Keyboard support`;

  const basicCalculator = `// Calculator Component
import { useState } from 'react';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);

  const handleNumber = (num) => {
    if (display === '0') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperation = (op) => {
    setPreviousValue(Number(display));
    setOperation(op);
    setDisplay('0');
  };

  const calculate = () => {
    const current = Number(display);
    let result = 0;

    switch (operation) {
      case '+':
        result = previousValue + current;
        break;
      case '-':
        result = previousValue - current;
        break;
      case '×':
        result = previousValue * current;
        break;
      case '÷':
        result = previousValue / current;
        break;
    }

    setDisplay(String(result));
    setOperation(null);
    setPreviousValue(null);
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
  };

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="buttons">
        <button onClick={clear}>C</button>
        <button onClick={() => handleOperation('+')}>+</button>
        <button onClick={() => handleOperation('-')}>-</button>
        <button onClick={() => handleNumber('1')}>1</button>
        <button onClick={() => handleNumber('2')}>2</button>
        <button onClick={calculate}>=</button>
      </div>
    </div>
  );
}`;

  const projectFeatures = `// Key Features to Implement:

// 1. Number buttons (0-9)
const handleNumber = (num) => {
  setDisplay(display + num);
};

// 2. Operations (+, -, ×, ÷)
const handleOperation = (op) => {
  setOperation(op);
  setPreviousValue(Number(display));
  setDisplay('0');
};

// 3. Calculate result
const calculate = () => {
  switch (operation) {
    case '+': return prev + current;
    case '-': return prev - current;
    case '×': return prev * current;
    case '÷': return prev / current;
  }
};

// 4. Clear button
const clear = () => {
  setDisplay('0');
  setPreviousValue(null);
};

// 5. Decimal point
const handleDecimal = () => {
  if (!display.includes('.')) {
    setDisplay(display + '.');
  }
};

// 6. Keyboard support
useEffect(() => {
  const handleKeyPress = (e) => {
    if (e.key >= '0' && e.key <= '9') handleNumber(e.key);
    if (e.key === 'Enter') calculate();
  };
  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, []);`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} /><ChevronRight size={12} /><span className="text-slate-600">React</span><ChevronRight size={12} /><span className="text-emerald-600 font-semibold">Projects</span>
          </div>
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Projects</button>
            <button onClick={() => navigate("/React/react-weather-app")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">Project</span>
              <span className="text-slate-400 text-xs">React › Calculator</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">Calculator App Project</h1>
            <p className="text-slate-700 text-base leading-relaxed">Build a fully functional calculator with basic arithmetic operations. Practice state management and event handling.</p>
          </div>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Project Overview</h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">This project teaches you state management, event handling, and basic math operations in React.</p>
              <CodeBlock code={projectOverview} language="jsx" />
              <InfoCard icon={Calculator} iconBg="bg-orange-100" iconColor="#ea580c" title="Skills Learned">
                useState, event handling, math operations, conditional rendering, keyboard events
              </InfoCard>
            </div>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Main Component</h2>
            <CodeBlock code={basicCalculator} language="jsx" />
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Key Features</h2>
            <CodeBlock code={projectFeatures} language="jsx" />
          </section>
          <div className="flex justify-between items-center gap-4">
            <button onClick={() => navigate("/React/react-weather-app")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Previous</button>
            <button onClick={() => navigate("/React/react-todo-app")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactCalcultorAppProjectPage;