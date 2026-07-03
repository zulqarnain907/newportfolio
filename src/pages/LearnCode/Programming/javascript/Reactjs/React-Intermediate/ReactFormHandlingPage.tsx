import { useState } from "react";
import { ChevronRight, ChevronLeft, Home, Play, Copy, Check, FileText } from "lucide-react";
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
    <div className="flex items-start gap-3">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg} flex-shrink-0`}><Icon size={20} color={iconColor} /></div>
      <div className="flex-1"><h3 className="font-bold text-base text-slate-900 mb-1.5">{title}</h3><div className="text-slate-600 text-sm leading-relaxed">{children}</div></div>
    </div>
  </div>
);

const ReactFormHandlingPage = () => {
  const navigate = useNavigate();

  const basicForm = `// Controlled Components - Form inputs controlled by React
import { useState } from 'react';

function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
      />
      <button type="submit">Submit</button>
    </form>
  );
}`;

  const multipleInputs = `// Handling multiple inputs efficiently
function Form() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  return (
    <input
      name="name"
      value={formData.name}
      onChange={handleChange}
    />
  );
}`;

  const formValidation = `// Basic form validation
function Form() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (value) => {
    if (!value.includes('@')) {
      return 'Email must contain @';
    }
    return '';
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setError(validateEmail(value));
  };

  return (
    <div>
      <input value={email} onChange={handleChange} />
      {error && <p className="error">{error}</p>}
    </div>
  );
}`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} /><ChevronRight size={12} /><span className="text-slate-600">React</span><ChevronRight size={12} /><span className="text-emerald-600 font-semibold">Form Handling</span>
          </div>
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> useReducer</button>
            <button onClick={() => navigate("/React/react-custom-hooks")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">Tutorial</span>
              <span className="text-slate-400 text-xs">React › Forms</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">Form Handling in React</h1>
            <p className="text-slate-700 text-base leading-relaxed">Learn how to build forms in React using controlled components, handle user input, and validate form data.</p>
          </div>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Controlled Components</h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">In React, form inputs are "controlled" - their value is controlled by React state. This makes it easy to validate and process form data.</p>
              <CodeBlock code={basicForm} language="jsx" />
              <InfoCard icon={FileText} iconBg="bg-blue-100" iconColor="#2563eb" title="Key Concept">
                Controlled components mean the React state is the "single source of truth" for form values. The input's value comes from state, and changes update state.
              </InfoCard>
            </div>
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Multiple Inputs</h2>
            <CodeBlock code={multipleInputs} language="jsx" />
          </section>
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2"><span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />Form Validation</h2>
            <CodeBlock code={formValidation} language="jsx" />
          </section>
          <div className="flex justify-between items-center gap-4">
            <button onClick={() => navigate("/React/react-use-reducer")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"><ChevronLeft size={15} /> Previous</button>
            <button onClick={() => navigate("/React/react-custom-hooks")} className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700">Next <ChevronRight size={15} /></button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactFormHandlingPage;