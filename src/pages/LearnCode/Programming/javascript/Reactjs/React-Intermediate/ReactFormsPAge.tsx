import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Copy,
  Check,
  Play,
  AlertCircle,
  Info,
  BookOpen,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
} from "lucide-react";

// ─── Code Block ────────────────────────────────────────────────────────────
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
      .replace(/(\/\/.*)/g, '<span class="text-green-400">$1</span>')
      .replace(/(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g, '<span class="text-amber-300">$&</span>')
      .replace(
        /\b(import|export|default|from|return|const|let|var|function|if|else|true|false|null|useState|onChange|onSubmit|onBlur|onFocus|value|name|type|checked|selected|placeholder|required|disabled|e|event|preventDefault)\b/g,
        '<span class="text-pink-400 font-semibold">$1</span>'
      )
      .replace(/(&lt;\/?[A-Za-z][A-Za-z0-9.]*)/g, '<span class="text-sky-300">$1</span>');

  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl my-5">
      <div className="bg-slate-800 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-400" />
          <span className="w-3 h-3 rounded-full bg-green-400" />
          <span className="ml-3 text-slate-400 text-xs font-mono uppercase tracking-widest">{language}</span>
        </div>
        <button
          onClick={copy}
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all cursor-pointer
            ${copied ? "bg-green-500/20 border-green-500/40 text-green-400" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"}`}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="bg-slate-950 px-6 py-5 overflow-x-auto">
        <pre className="m-0 font-mono text-sm leading-7">
          <code className="text-slate-300" dangerouslySetInnerHTML={{ __html: highlight(code) }} />
        </pre>
      </div>
      <div className="bg-slate-900 border-t border-slate-700 px-4 py-2.5 flex justify-end">
        <button className="flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-pink-600 to-rose-500 px-4 py-2 rounded-lg shadow-lg shadow-pink-900/40 hover:opacity-90 transition-opacity cursor-pointer">
          <Play size={12} fill="white" /> Try it Yourself »
        </button>
      </div>
    </div>
  );
}

// ─── Tip Box ───────────────────────────────────────────────────────────────
function TipBox({ children, type = "info" }: { children: React.ReactNode; type?: "info" | "warning" | "success" }) {
  const map = {
    info:    { cls: "bg-sky-950/50 border-sky-500/30",     icon: <Info size={15} className="text-sky-400 shrink-0 mt-0.5" />,     label: "💡 Good to Know" },
    warning: { cls: "bg-amber-950/50 border-amber-500/30", icon: <AlertCircle size={15} className="text-amber-400 shrink-0 mt-0.5" />, label: "⚠️ Watch Out" },
    success: { cls: "bg-pink-950/50 border-pink-500/30",   icon: <Check size={15} className="text-pink-400 shrink-0 mt-0.5" />,   label: "✅ Best Practice" },
  };
  const { cls, icon, label } = map[type];
  return (
    <div className={`flex gap-3 p-4 rounded-xl border ${cls} my-5`}>
      {icon}
      <div>
        <p className="text-xs font-bold text-slate-300 mb-1 uppercase tracking-wider">{label}</p>
        <div className="text-sm text-slate-400 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

function SH({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-xl font-extrabold text-white mb-4 mt-2">
      <span className="w-1 h-6 bg-pink-400 rounded-full inline-block" />
      {children}
    </h2>
  );
}

// ─── Live Controlled Input Demo ────────────────────────────────────────────
function ControlledDemo() {
  const [value, setValue] = useState("");
  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700">
        <span className="text-sm font-bold text-white">🎮 Controlled Input — Live Demo</span>
      </div>
      <div className="p-5 space-y-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type something..."
          className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-600 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-pink-400 transition-colors"
        />
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-slate-900 rounded-xl p-3 border border-slate-700">
            <p className="text-xs text-slate-500 mb-1">Characters</p>
            <p className="text-xl font-extrabold text-pink-400">{value.length}</p>
          </div>
          <div className="bg-slate-900 rounded-xl p-3 border border-slate-700">
            <p className="text-xs text-slate-500 mb-1">Words</p>
            <p className="text-xl font-extrabold text-pink-400">{value.trim() ? value.trim().split(/\s+/).length : 0}</p>
          </div>
          <div className="bg-slate-900 rounded-xl p-3 border border-slate-700">
            <p className="text-xs text-slate-500 mb-1">UPPERCASE</p>
            <p className="text-sm font-extrabold text-pink-400 truncate">{value.toUpperCase() || "—"}</p>
          </div>
        </div>
        <p className="text-xs text-slate-500 text-center">
          React knows the value at every keystroke. This is a <strong className="text-slate-300">controlled input</strong>.
        </p>
      </div>
    </div>
  );
}

// ─── Full Live Sign-Up Form Demo ───────────────────────────────────────────
function SignupFormDemo() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "developer", agree: false });
  const [showPass, setShowPass] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validate = (f = form) => {
    const e: Record<string, string> = {};
    if (!f.name.trim()) e.name = "Name is required";
    else if (f.name.trim().length < 2) e.name = "Name must be at least 2 characters";
    if (!f.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(f.email)) e.email = "Please enter a valid email";
    if (!f.password) e.password = "Password is required";
    else if (f.password.length < 6) e.password = "Password must be at least 6 characters";
    if (!f.agree) e.agree = "You must agree to the terms";
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const newVal = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    const newForm = { ...form, [name]: newVal };
    setForm(newForm);
    if (touched[name]) setErrors(validate(newForm));
  };

  const handleBlur = (name: string) => {
    setTouched(t => ({ ...t, [name]: true }));
    setErrors(validate());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, password: true, role: true, agree: true };
    setTouched(allTouched);
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  };

  const passwordStrength = () => {
    const p = form.password;
    if (!p) return { score: 0, label: "", color: "" };
    if (p.length < 4) return { score: 1, label: "Weak", color: "bg-red-500" };
    if (p.length < 6) return { score: 2, label: "Fair", color: "bg-amber-400" };
    if (p.length < 10 || !/[A-Z]/.test(p) || !/[0-9]/.test(p)) return { score: 3, label: "Good", color: "bg-blue-400" };
    return { score: 4, label: "Strong", color: "bg-emerald-400" };
  };
  const strength = passwordStrength();

  const FieldError = ({ name }: { name: string }) =>
    touched[name] && errors[name] ? (
      <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
        <XCircle size={11} /> {errors[name]}
      </p>
    ) : null;

  const FieldOk = ({ name, value }: { name: string; value: string | boolean }) =>
    touched[name] && !errors[name] && value ? (
      <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
        <CheckCircle size={11} /> Looks good!
      </p>
    ) : null;

  if (submitted) {
    return (
      <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-2xl p-8 text-center my-5">
        <div className="text-4xl mb-3">🎉</div>
        <h3 className="text-lg font-extrabold text-white mb-2">Form Submitted!</h3>
        <p className="text-slate-400 text-sm mb-4">Here's what React captured:</p>
        <div className="bg-slate-900 rounded-xl p-4 text-left font-mono text-xs text-emerald-300 mb-4">
          {JSON.stringify({ ...form, password: "••••••" }, null, 2)}
        </div>
        <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", password: "", role: "developer", agree: false }); setTouched({}); setErrors({}); }}
          className="text-sm font-bold text-white bg-pink-600 px-5 py-2.5 rounded-lg hover:bg-pink-500 transition-colors cursor-pointer">
          Try Again
        </button>
      </div>
    );
  }

  const inputCls = (name: string) =>
    `w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border text-white text-sm placeholder-slate-500 focus:outline-none transition-colors
     ${touched[name] && errors[name] ? "border-rose-500 focus:border-rose-400" : touched[name] && !errors[name] ? "border-emerald-500 focus:border-emerald-400" : "border-slate-600 focus:border-pink-400"}`;

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700">
        <span className="text-sm font-bold text-white">🎮 Live Sign-Up Form — Try It!</span>
      </div>
      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        {/* Name */}
        <div>
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 block">Full Name</label>
          <div className="relative">
            <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input name="name" value={form.name} onChange={handleChange} onBlur={() => handleBlur("name")}
              placeholder="John Doe" className={inputCls("name")} />
          </div>
          <FieldError name="name" /><FieldOk name="name" value={form.name} />
        </div>

        {/* Email */}
        <div>
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 block">Email Address</label>
          <div className="relative">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input name="email" type="email" value={form.email} onChange={handleChange} onBlur={() => handleBlur("email")}
              placeholder="john@example.com" className={inputCls("email")} />
          </div>
          <FieldError name="email" /><FieldOk name="email" value={form.email} />
        </div>

        {/* Password */}
        <div>
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 block">Password</label>
          <div className="relative">
            <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input name="password" type={showPass ? "text" : "password"} value={form.password}
              onChange={handleChange} onBlur={() => handleBlur("password")}
              placeholder="Min 6 characters" className={`${inputCls("password")} pr-10`} />
            <button type="button" onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer">
              {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {/* Strength bar */}
          {form.password && (
            <div className="mt-2">
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength.score ? strength.color : "bg-slate-700"}`} />
                ))}
              </div>
              <p className={`text-xs ${strength.score >= 3 ? "text-emerald-400" : "text-amber-400"}`}>
                Password strength: {strength.label}
              </p>
            </div>
          )}
          <FieldError name="password" />
        </div>

        {/* Role select */}
        <div>
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 block">Your Role</label>
          <select name="role" value={form.role} onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-600 text-white text-sm focus:outline-none focus:border-pink-400 transition-colors cursor-pointer">
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="student">Student</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Agree */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" name="agree" checked={form.agree}
              onChange={handleChange} onBlur={() => handleBlur("agree")}
              className="mt-1 w-4 h-4 rounded accent-pink-500 cursor-pointer" />
            <span className="text-sm text-slate-400">
              I agree to the <span className="text-pink-400 underline cursor-pointer">Terms of Service</span> and{" "}
              <span className="text-pink-400 underline cursor-pointer">Privacy Policy</span>
            </span>
          </label>
          <FieldError name="agree" />
        </div>

        <button type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 text-white font-bold text-sm hover:opacity-90 transition-opacity cursor-pointer shadow-lg shadow-pink-900/30">
          Create Account →
        </button>
      </form>
    </div>
  );
}

// ─── Quiz ──────────────────────────────────────────────────────────────────
function QuizSection() {
  const questions = [
    {
      q: "What is a 'controlled input' in React?",
      options: [
        "An input that validates itself automatically",
        "An input whose value is managed by React state",
        "An input that can't be edited by the user",
      ],
      answer: 1,
      explanation: "A controlled input has its value set by state (value={name}) and updates state on change (onChange). React is in full control.",
    },
    {
      q: "Why do we call e.preventDefault() on form submit?",
      options: [
        "To validate the form fields",
        "To prevent the page from reloading (default browser behavior)",
        "To clear all input fields",
      ],
      answer: 1,
      explanation: "Browsers reload the page on form submit by default. e.preventDefault() stops that so React can handle the submission instead.",
    },
    {
      q: "You have 10 inputs in a form. What's the best way to manage their state?",
      options: [
        "10 separate useState calls, one per field",
        "One useState with an object holding all field values",
        "No state needed — use refs",
      ],
      answer: 1,
      explanation: "One state object (e.g., {name, email, password}) is much cleaner. Update it with {...formData, [e.target.name]: e.target.value}.",
    },
    {
      q: "What's the difference between controlled and uncontrolled inputs?",
      options: [
        "Controlled = state manages value. Uncontrolled = DOM manages value (via ref).",
        "Controlled inputs use class components. Uncontrolled use hooks.",
        "There's no real difference in React.",
      ],
      answer: 0,
      explanation: "Controlled: React state owns the value. Uncontrolled: the DOM owns the value, you read it via useRef. React recommends controlled for most cases.",
    },
  ];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  return (
    <div className="space-y-5">
      {questions.map((q, qi) => (
        <div key={qi} className="bg-slate-800/60 border border-slate-700 rounded-xl p-5">
          <p className="text-sm font-semibold text-white mb-3">Q{qi + 1}. {q.q}</p>
          <div className="space-y-2">
            {q.options.map((opt, oi) => {
              const selected = answers[qi] === oi;
              const revealed = answers[qi] !== undefined;
              const correct = oi === q.answer;
              let cls = "border-slate-600 text-slate-400 hover:border-slate-500 hover:text-slate-200";
              if (revealed && correct) cls = "border-pink-500 bg-pink-500/10 text-pink-300";
              else if (revealed && selected && !correct) cls = "border-rose-600 bg-rose-600/10 text-rose-400";
              return (
                <button key={oi} disabled={revealed}
                  onClick={() => setAnswers(a => ({ ...a, [qi]: oi }))}
                  className={`w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all cursor-pointer disabled:cursor-default ${cls}`}>
                  {opt}
                </button>
              );
            })}
          </div>
          {answers[qi] !== undefined && (
            <div className={`mt-3 text-xs p-3 rounded-lg ${answers[qi] === q.answer ? "bg-pink-500/10 text-pink-300" : "bg-rose-600/10 text-rose-400"}`}>
              {answers[qi] === q.answer ? "✅ Correct! " : "❌ Not quite. "}{q.explanation}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
const ReactFormsPage = () => {

  const uncontrolledCode = `// ❌ UNCONTROLLED — React doesn't know the value
function BadForm() {
  function handleSubmit(e) {
    e.preventDefault();
    // You have to manually dig into the DOM to get value
    const name = document.getElementById("name").value;
    console.log(name);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input id="name" type="text" />
      <button type="submit">Submit</button>
    </form>
  );
}`;

  const controlledCode = `// ✅ CONTROLLED — React always knows the value
import { useState } from "react";

function GoodForm() {
  const [name, setName] = useState(""); // React owns the value

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Name:", name); // Always up to date!
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}               // React sets the value
        onChange={(e) => setName(e.target.value)} // React updates on change
        placeholder="Your name"
      />
      <button type="submit">Submit</button>
    </form>
  );
}`;

  const multipleFieldsCode = `import { useState } from "react";

function SignupForm() {
  // 💡 One object for ALL fields — much cleaner!
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // One handler for ALL inputs using e.target.name
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,   // keep all existing values
      [name]: value, // update only the changed field
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitted:", formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name"     value={formData.name}     onChange={handleChange} placeholder="Name" />
      <input name="email"    value={formData.email}    onChange={handleChange} placeholder="Email" />
      <input name="password" value={formData.password} onChange={handleChange} placeholder="Password" type="password" />
      <button type="submit">Sign Up</button>
    </form>
  );
}`;

  const selectCode = `function RoleSelector() {
  const [role, setRole] = useState("student");

  return (
    <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
    >
      <option value="student">Student</option>
      <option value="developer">Developer</option>
      <option value="designer">Designer</option>
    </select>
  );
}`;

  const checkboxCode = `function NewsletterSignup() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <label>
      <input
        type="checkbox"
        checked={subscribed} // use 'checked' not 'value'
        onChange={(e) => setSubscribed(e.target.checked)} // use e.target.checked
      />
      Subscribe to newsletter
    </label>
  );
}`;

  const validationCode = `function ValidatedForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function validate(value) {
    if (!value) return "Email is required";
    if (!value.includes("@")) return "Please enter a valid email";
    return ""; // no error
  }

  function handleChange(e) {
    const value = e.target.value;
    setEmail(value);
    setError(validate(value)); // validate as user types
  }

  function handleBlur() {
    setError(validate(email)); // also validate on blur
  }

  return (
    <div>
      <input
        value={email}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder="your@email.com"
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}`;

  const refCode = `import { useRef } from "react";

// Uncontrolled input using ref
// Use this only for simple cases like file inputs
function FileUpload() {
  const fileRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    const file = fileRef.current.files[0];
    console.log("Selected file:", file.name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" ref={fileRef} /> {/* uncontrolled */}
      <button type="submit">Upload</button>
    </form>
  );
}`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body, #root { font-family: 'Plus Jakarta Sans', sans-serif; background: #0b0f1a; }
        .font-mono { font-family: 'Fira Code', monospace; }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <div className="max-w-3xl mx-auto px-5 py-10 pb-24">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <Home size={13} /><ChevronRight size={12} /><span>React</span><ChevronRight size={12} />
            <span className="text-pink-400 font-semibold">Forms</span>
          </div>

          {/* Nav */}
          <div className="flex justify-between mb-8">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
              <ChevronLeft size={15} /> Previous
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-pink-600 border border-pink-600 text-white text-sm font-semibold hover:bg-pink-500 transition-colors cursor-pointer shadow-lg shadow-pink-900/30">
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* Hero */}
          <div className="rounded-2xl border border-pink-500/20 bg-gradient-to-br from-slate-900 via-pink-950/20 to-slate-900 p-7 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold bg-pink-500/15 text-pink-400 border border-pink-500/30 px-3 py-1 rounded-full uppercase tracking-wider">Tutorial</span>
              <span className="text-slate-500 text-xs">React › Forms</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white mb-3 leading-tight">React Forms</h1>
            <p className="text-slate-400 text-base leading-relaxed">
              Forms are how users talk to your app — login forms, signup forms, search boxes, settings pages.
              React has a smart way to handle them using <span className="text-pink-400 font-semibold">controlled inputs</span>,
              where React always knows exactly what the user typed.
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              {["Controlled Inputs", "Multiple Fields", "Validation", "Checkboxes & Selects", "Form Submission"].map(tag => (
                <span key={tag} className="text-xs font-semibold bg-pink-500/10 border border-pink-500/20 text-pink-300 px-3 py-1.5 rounded-lg">{tag}</span>
              ))}
            </div>
          </div>

          {/* Real life analogy */}
          <section className="mb-8">
            <SH>Think of it like a Paper Form 📄</SH>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 text-sm text-slate-300 leading-relaxed">
              <p className="mb-4">
                When you fill out a paper form, you write your name, address, etc. Then you hand the form to someone who reads it.
                React forms work the same way:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { emoji: "✏️", title: "User Types", desc: "User fills in the input fields — name, email, password" },
                  { emoji: "📋", title: "React Stores It", desc: "State keeps track of every value as the user types" },
                  { emoji: "📬", title: "On Submit", desc: "React reads from state and sends the data wherever it needs to go" },
                ].map(item => (
                  <div key={item.title} className="bg-slate-900/60 rounded-xl p-4 border border-slate-700 text-center">
                    <div className="text-2xl mb-1">{item.emoji}</div>
                    <p className="font-bold text-white text-sm">{item.title}</p>
                    <p className="text-slate-400 text-xs leading-relaxed mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Controlled vs Uncontrolled */}
          <section className="mb-8">
            <SH>Controlled vs Uncontrolled Inputs</SH>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              There are two ways to handle form inputs in React. The big question is:
              <strong className="text-white"> who controls the value?</strong>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className="bg-rose-950/30 border border-rose-500/20 rounded-xl p-4">
                <p className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2">❌ Uncontrolled</p>
                <p className="text-xs text-slate-400 leading-relaxed mb-3">The DOM (browser) controls the value. React doesn't know what's in the input until you ask it.</p>
                <ul className="text-xs text-slate-500 space-y-1">
                  <li>• Harder to validate in real-time</li>
                  <li>• Hard to pre-fill with data</li>
                  <li>• Hard to reset programmatically</li>
                </ul>
              </div>
              <div className="bg-pink-950/30 border border-pink-500/20 rounded-xl p-4">
                <p className="text-xs font-bold text-pink-400 uppercase tracking-wider mb-2">✅ Controlled (recommended)</p>
                <p className="text-xs text-slate-400 leading-relaxed mb-3">React state controls the value. React always knows exactly what the user typed, instantly.</p>
                <ul className="text-xs text-slate-500 space-y-1">
                  <li>• Validate as the user types</li>
                  <li>• Pre-fill with existing data</li>
                  <li>• Reset easily by clearing state</li>
                </ul>
              </div>
            </div>
            <CodeBlock code={uncontrolledCode} language="jsx" />
            <CodeBlock code={controlledCode} language="jsx" />
          </section>

          {/* Live Demo */}
          <section className="mb-8">
            <SH>Try It — Controlled Input Live Demo 🎮</SH>
            <p className="text-slate-400 text-sm mb-2">Type in the box and watch React track every change instantly:</p>
            <ControlledDemo />
            <TipBox type="info">
              Notice how React <strong className="text-white">instantly</strong> knows the character count, word count, and uppercase version
              — because state updates on every keystroke. That's the power of controlled inputs!
            </TipBox>
          </section>

          {/* Multiple Fields */}
          <section className="mb-8">
            <SH>Handling Multiple Fields</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Most forms have more than one input. Instead of creating a separate <code className="bg-slate-800 text-pink-300 px-1 rounded text-xs">useState</code> for each field,
              use <strong className="text-white">one state object</strong> with all the values together.
              The trick is using <code className="bg-slate-800 text-pink-300 px-1 rounded text-xs">e.target.name</code> to know which field changed:
            </p>
            <CodeBlock code={multipleFieldsCode} language="jsx" />
            <TipBox type="success">
              <code className="bg-slate-800 text-pink-300 px-1 rounded text-xs">[name]: value</code> uses the input's <strong className="text-white">name attribute</strong> as
              the key. This one handler works for <em>all</em> inputs — no need to write separate onChange functions for each!
            </TipBox>
          </section>

          {/* Select & Checkbox */}
          <section className="mb-8">
            <SH>Dropdowns and Checkboxes</SH>
            <p className="text-slate-400 text-sm mb-2">Not all inputs are text boxes. Here's how to handle the common ones:</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              {[
                { emoji: "📝", label: "Text Input", code: 'value={text}\nonChange={(e) => setText(e.target.value)}' },
                { emoji: "📋", label: "Textarea", code: 'value={bio}\nonChange={(e) => setBio(e.target.value)}' },
                { emoji: "🔽", label: "Select (Dropdown)", code: 'value={role}\nonChange={(e) => setRole(e.target.value)}' },
                { emoji: "☑️", label: "Checkbox", code: 'checked={agreed}\nonChange={(e) => setAgreed(e.target.checked)}' },
                { emoji: "🔘", label: "Radio Button", code: 'checked={gender === "male"}\nonChange={(e) => setGender(e.target.value)}' },
                { emoji: "📁", label: "File Input", code: 'onChange={(e) => setFile(e.target.files[0])}' },
              ].map(item => (
                <div key={item.label} className="bg-slate-800/60 border border-slate-700 rounded-xl p-3">
                  <p className="text-xs font-bold text-white mb-2">{item.emoji} {item.label}</p>
                  <code className="text-xs text-pink-300 font-mono whitespace-pre leading-relaxed">{item.code}</code>
                </div>
              ))}
            </div>

            <p className="text-slate-400 text-sm font-semibold mb-2 mt-4">Select (Dropdown):</p>
            <CodeBlock code={selectCode} language="jsx" />
            <p className="text-slate-400 text-sm font-semibold mb-2">Checkbox:</p>
            <CodeBlock code={checkboxCode} language="jsx" />
            <TipBox type="warning">
              Checkboxes use <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">checked</code> (not <code className="bg-slate-800 text-rose-300 px-1 rounded text-xs">value</code>)
              and <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">e.target.checked</code> (not <code className="bg-slate-800 text-rose-300 px-1 rounded text-xs">e.target.value</code>).
              This is one of the most common mistakes beginners make!
            </TipBox>
          </section>

          {/* Validation */}
          <section className="mb-8">
            <SH>Form Validation ✅</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Validation means checking that the user's input is correct before submitting.
              Since React knows the value at every keystroke, you can show errors <strong className="text-white">as the user types</strong>:
            </p>
            <CodeBlock code={validationCode} language="jsx" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              {[
                { title: "Validate on change", desc: "Show errors as user types. Great for passwords, emails." },
                { title: "Validate on blur", desc: "Show errors when user leaves a field. Less aggressive." },
                { title: "Validate on submit", desc: "Show all errors when user tries to submit. Classic pattern." },
                { title: "Disable submit button", desc: "Keep the button disabled until all fields are valid." },
              ].map(item => (
                <div key={item.title} className="bg-slate-800/60 border border-slate-700 rounded-xl p-3">
                  <p className="text-sm font-bold text-pink-300 mb-1">{item.title}</p>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Uncontrolled with Ref */}
          <section className="mb-8">
            <SH>When to Use Refs (Uncontrolled)</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Mostly you should use controlled inputs. But <code className="bg-slate-800 text-pink-300 px-1 rounded text-xs">useRef</code> (uncontrolled)
              is fine for things like <strong className="text-white">file uploads</strong> where you just need the value once on submit:
            </p>
            <CodeBlock code={refCode} language="jsx" />
            <TipBox type="info">
              <strong className="text-white">Rule of thumb:</strong> Use controlled inputs (useState) for most things.
              Use refs only for file inputs or integrating with non-React libraries.
            </TipBox>
          </section>

          {/* Full Form Demo */}
          <section className="mb-8">
            <SH>Full Example — Real Sign-Up Form 🚀</SH>
            <p className="text-slate-400 text-sm mb-2 leading-relaxed">
              Here's a complete sign-up form with real-time validation, password strength meter, and all input types.
              Fill it in and click Submit:
            </p>
            <SignupFormDemo />
          </section>

          {/* Common Mistakes */}
          <section className="mb-8">
            <SH>Common Form Mistakes 🚫</SH>
            <div className="space-y-3">
              {[
                {
                  mistake: "Forgetting e.preventDefault()",
                  problem: "Page reloads on submit and you lose all the data",
                  fix: "Always call e.preventDefault() as the first line of your handleSubmit function",
                },
                {
                  mistake: "Using e.target.checked for text inputs",
                  problem: "e.target.checked is for checkboxes. Text inputs use e.target.value",
                  fix: "Use e.target.value for text/email/password. Use e.target.checked for checkboxes.",
                },
                {
                  mistake: "Forgetting name attributes with one handler",
                  problem: "If you use one handler for all inputs, the name attribute must match the state key",
                  fix: 'Make sure name="email" matches the key in your state object {email: ""}',
                },
                {
                  mistake: "Mutating state directly",
                  problem: "setFormData.email = value doesn't trigger a re-render",
                  fix: "Always use the setter: setFormData({...formData, email: value})",
                },
              ].map((item) => (
                <div key={item.mistake} className="bg-slate-800/60 border border-rose-500/20 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-rose-400 text-lg shrink-0">❌</span>
                    <div>
                      <p className="font-bold text-white text-sm mb-1">{item.mistake}</p>
                      <p className="text-xs text-slate-400 mb-1"><strong className="text-rose-300">Problem:</strong> {item.problem}</p>
                      <p className="text-xs text-slate-400"><strong className="text-emerald-300">Fix:</strong> {item.fix}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quiz */}
          <section className="mb-8">
            <SH>Test Yourself 🧠</SH>
            <QuizSection />
          </section>

          {/* Summary */}
          <section className="mb-8">
            <div className="bg-gradient-to-br from-pink-950/40 to-slate-900 border border-pink-500/20 rounded-2xl p-6">
              <h3 className="font-extrabold text-white text-lg mb-4 flex items-center gap-2">
                <BookOpen size={18} className="text-pink-400" /> What You Learned
              </h3>
              <ul className="space-y-3">
                {[
                  "Controlled inputs: value={state} + onChange={setter}. React always knows the value.",
                  "Always call e.preventDefault() to stop page reload on form submit.",
                  "Use one state object for multiple fields. Update with {...form, [name]: value}.",
                  "Checkboxes use checked={bool} and e.target.checked — not value.",
                  "Validate on change (live) or on blur (when user leaves field) or on submit.",
                  "Use useRef for file inputs or non-React libraries. Use useState for everything else.",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="text-pink-400 font-bold shrink-0">{i + 1}.</span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Bottom Nav */}
          <div className="flex justify-between mb-10">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
              <ChevronLeft size={15} /> Previous
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-pink-600 border border-pink-600 text-white text-sm font-semibold hover:bg-pink-500 transition-colors cursor-pointer shadow-lg shadow-pink-900/30">
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">💻</div>
              <h3 className="font-extrabold text-white text-base mb-2">Practice Forms</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">Build a complete login form, search bar, and multi-step wizard with validation.</p>
              <button className="flex items-center gap-2 text-xs font-bold text-white bg-pink-600 px-4 py-2 rounded-lg hover:bg-pink-500 transition-colors cursor-pointer">
                Start Practice →
              </button>
            </div>
            <div className="bg-gradient-to-br from-amber-950/40 to-slate-900 border border-amber-500/20 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">🎯</div>
              <h3 className="font-extrabold text-amber-100 text-base mb-2">Interview Prep</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">React forms interview questions — controlled vs uncontrolled, validation patterns and more.</p>
              <button className="flex items-center gap-2 text-xs font-bold text-white bg-amber-600 px-4 py-2 rounded-lg hover:bg-amber-500 transition-colors cursor-pointer">
                Start Prep →
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default ReactFormsPage;