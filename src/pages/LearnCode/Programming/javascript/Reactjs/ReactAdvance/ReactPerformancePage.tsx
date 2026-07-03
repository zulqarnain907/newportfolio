import { useState } from "react";
import { ChevronRight, ChevronLeft, Home, Play, Copy, Check } from "lucide-react";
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


const ReactPerformancePage = () => {
  const navigate = useNavigate();

  const performanceTips = `// React Performance Optimization Tips

// 1. Use React.memo for component memoization
const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{data}</div>;
});

// 2. Use useMemo for expensive calculations
const filteredData = useMemo(() => {
  return data.filter(item => item.active);
}, [data]);

// 3. Use useCallback for functions
const handleClick = useCallback(() => {
  console.log('Clicked');
}, []);

// 4. Code splitting with React.lazy
const LazyComponent = React.lazy(() => import('./HeavyComponent'));

// 5. Virtualization for long lists
import { FixedSizeList } from 'react-window';`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} /><ChevronRight size={12} /><span className="text-slate-600">React</span><ChevronRight size={12} /><span className="text-emerald-600 font-semibold">Performance</span>
          </div>
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Advanced</button>
            <button onClick={() => navigate("/React/react-code-splitting")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">Advanced</span>
              <span className="text-slate-400 text-xs">React › Performance</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">React Performance Optimization</h1>
            <p className="text-slate-700 text-base leading-relaxed">Learn advanced techniques to optimize your React app's performance and make it faster.</p>
          </div>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Performance Tips</h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">React is fast by default, but these techniques can help when you need to optimize:</p>
              <CodeBlock code={performanceTips} language="jsx" />
            </div>
          </section>
          <div className="flex justify-between items-center gap-4">
            <button onClick={() => navigate("/React/react-use-query")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Previous</button>
            <button onClick={() => navigate("/React/react-code-splitting")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactPerformancePage;