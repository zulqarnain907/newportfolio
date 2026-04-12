import React, { useState } from "react";
import {
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  AlertTriangle,
  Info,
  CheckCircle2,
  XCircle,
  Globe,
  RefreshCw,
  Layers,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// PRIMITIVES
// ─────────────────────────────────────────────────────────────────────────────
const CopyButton: React.FC<{ code: string }> = ({ code }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white text-xs transition-all"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
};

const CodeBlock: React.FC<{ filename: string; code: string }> = ({ filename, code }) => (
  <div className="rounded-xl overflow-hidden border border-gray-700 my-5 shadow-md">
    <div className="flex items-center justify-between px-4 py-2.5 bg-gray-800 border-b border-gray-700">
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/60" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <span className="w-3 h-3 rounded-full bg-green-500/60" />
        </div>
        <span className="text-xs font-mono text-gray-400 ml-1">{filename}</span>
      </div>
      <CopyButton code={code} />
    </div>
    <pre className="bg-gray-900 p-5 overflow-x-auto text-sm leading-7">
      <code className="font-mono text-gray-100 whitespace-pre">{code}</code>
    </pre>
  </div>
);

const SectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900 mt-12 mb-3">
    <span className="w-1 h-6 rounded-full bg-blue-500 flex-shrink-0" />
    {children}
  </h2>
);

type CalloutType = "note" | "tip" | "warning";
const Callout: React.FC<{ type: CalloutType; children: React.ReactNode }> = ({ type, children }) => {
  const map = {
    note: {
      bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-800",
      icon: <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />, label: "Note",
    },
    tip: {
      bg: "bg-sky-50", border: "border-sky-200", text: "text-sky-800",
      icon: <Lightbulb className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />, label: "Tip",
    },
    warning: {
      bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800",
      icon: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />, label: "Warning",
    },
  };
  const s = map[type];
  return (
    <div className={`flex items-start gap-3 ${s.bg} border ${s.border} rounded-xl px-4 py-3 my-4 text-sm ${s.text} leading-relaxed`}>
      {s.icon}
      <div><span className="font-semibold">{s.label}: </span>{children}</div>
    </div>
  );
};

const IC: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <code className="bg-gray-100 text-gray-800 text-[13px] font-mono px-1.5 py-0.5 rounded-md border border-gray-200">
    {children}
  </code>
);

const DoDont: React.FC<{ doCode: string; dontCode: string }> = ({ doCode, dontCode }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
    <div className="rounded-xl overflow-hidden border border-green-300 shadow-sm">
      <div className="flex items-center gap-2 px-4 py-2 bg-green-600">
        <CheckCircle2 className="w-4 h-4 text-white" />
        <span className="text-xs font-semibold text-white tracking-wide uppercase">Do</span>
      </div>
      <pre className="bg-gray-900 p-4 overflow-x-auto text-sm leading-7">
        <code className="font-mono text-green-300 whitespace-pre">{doCode}</code>
      </pre>
    </div>
    <div className="rounded-xl overflow-hidden border border-red-300 shadow-sm">
      <div className="flex items-center gap-2 px-4 py-2 bg-red-600">
        <XCircle className="w-4 h-4 text-white" />
        <span className="text-xs font-semibold text-white tracking-wide uppercase">Don't</span>
      </div>
      <pre className="bg-gray-900 p-4 overflow-x-auto text-sm leading-7">
        <code className="font-mono text-red-300 whitespace-pre">{dontCode}</code>
      </pre>
    </div>
  </div>
);

const ComparisonTable: React.FC<{ headers: string[]; rows: string[][] }> = ({ headers, rows }) => (
  <div className="overflow-x-auto my-5 rounded-xl border border-gray-200 shadow-sm">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-gray-50 border-b border-gray-200">
          {headers.map((h) => (
            <th key={h} className="px-4 py-3 text-left font-semibold text-gray-700">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {rows.map((row, i) => (
          <tr key={i} className="hover:bg-gray-50 transition-colors">
            {row.map((cell, j) => (
              <td key={j} className={`px-4 py-3 text-gray-700 ${j === 0 ? "font-mono text-xs text-blue-700 font-semibold" : ""}`}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: HTTP METHOD EXPLORER
// ─────────────────────────────────────────────────────────────────────────────
const HttpMethodExplorer: React.FC = () => {
  const [active, setActive] = useState<number | null>(0);

  const methods = [
    {
      method: "GET",
      color: "bg-green-100 border-green-400 text-green-800",
      dot: "bg-green-500",
      purpose: "Fetch / Read data from the server. Does not modify anything.",
      axios: "axios.get('/api/users')",
      example: `// Fetch a list of users
const { data } = await axios.get('/api/users');

// Fetch a single user by ID
const { data } = await axios.get(\`/api/users/\${id}\`);

// With query params
const { data } = await axios.get('/api/users', {
  params: { role: 'admin', page: 1 },
  // Sends: GET /api/users?role=admin&page=1
});`,
    },
    {
      method: "POST",
      color: "bg-blue-100 border-blue-400 text-blue-800",
      dot: "bg-blue-500",
      purpose: "Create a new resource on the server. Sends a request body.",
      axios: "axios.post('/api/users', data)",
      example: `// Create a new user
const { data } = await axios.post('/api/users', {
  name: 'Sara Ahmed',
  email: 'sara@example.com',
  role: 'admin',
});

// data contains the newly created user
console.log(data.id);  // server-assigned ID`,
    },
    {
      method: "PUT",
      color: "bg-amber-100 border-amber-400 text-amber-800",
      dot: "bg-amber-500",
      purpose: "Replace an entire resource. All fields must be included.",
      axios: "axios.put('/api/users/1', fullObject)",
      example: `// Replace the entire user object
const { data } = await axios.put(\`/api/users/\${id}\`, {
  name: 'Sara Ahmed',    // must include ALL fields
  email: 'sara@new.com',
  role: 'superadmin',
});`,
    },
    {
      method: "PATCH",
      color: "bg-purple-100 border-purple-400 text-purple-800",
      dot: "bg-purple-500",
      purpose: "Partially update a resource. Only send the fields you want to change.",
      axios: "axios.patch('/api/users/1', partialData)",
      example: `// Update only the email — other fields stay unchanged
const { data } = await axios.patch(\`/api/users/\${id}\`, {
  email: 'newemail@example.com',
  // name, role, etc. remain untouched on server
});`,
    },
    {
      method: "DELETE",
      color: "bg-red-100 border-red-400 text-red-800",
      dot: "bg-red-500",
      purpose: "Remove a resource from the server permanently.",
      axios: "axios.delete('/api/users/1')",
      example: `// Delete a user by ID
await axios.delete(\`/api/users/\${id}\`);

// Some APIs return the deleted object
const { data } = await axios.delete(\`/api/users/\${id}\`);
console.log(data.deletedId);`,
    },
  ];

  const active_ = active !== null ? methods[active] : null;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Globe className="w-4 h-4 text-blue-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: HTTP Methods with Axios</span>
        <span className="ml-auto text-xs text-gray-400">Click a method</span>
      </div>
      <div className="p-5">
        {/* method tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          {methods.map((m, i) => (
            <button
              key={m.method}
              onClick={() => setActive(active === i ? null : i)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold border-2 transition-all ${
                active === i ? `${m.color} shadow-sm` : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              {m.method}
            </button>
          ))}
        </div>

        {active_ && (
          <div className="space-y-3">
            <div className={`${active_.color} border rounded-xl px-4 py-3`}>
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-2 h-2 rounded-full ${active_.dot}`} />
                <span className="text-xs font-bold uppercase tracking-wide">{active_.method}</span>
              </div>
              <p className="text-sm leading-relaxed">{active_.purpose}</p>
            </div>
            <div className="bg-gray-900 rounded-xl overflow-hidden">
              <div className="px-4 py-2 bg-gray-800 border-b border-gray-700">
                <span className="text-xs font-mono text-gray-400">{active_.axios}</span>
              </div>
              <pre className="p-4 overflow-x-auto text-sm leading-7">
                <code className="font-mono text-gray-100 whitespace-pre">{active_.example}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: INTERCEPTOR FLOW VISUALIZER
// ─────────────────────────────────────────────────────────────────────────────
const InterceptorFlow: React.FC = () => {
  const [step, setStep] = useState(0);

  const steps = [
    { label: "Component calls API function", icon: "⚛️", side: "client", desc: "Your React component calls a function like getUsers() or createPost()." },
    { label: "Request Interceptor fires", icon: "🔒", side: "interceptor", desc: "Axios request interceptor runs first — adds Authorization header, logs the request, or transforms data." },
    { label: "Request hits the server", icon: "🌐", side: "server", desc: "The actual HTTP request is sent to your backend API." },
    { label: "Server responds", icon: "📦", side: "server", desc: "Server processes the request and sends back a response (200 OK, 201 Created, 404 Not Found, etc.)" },
    { label: "Response Interceptor fires", icon: "🔁", side: "interceptor", desc: "Axios response interceptor runs — unwraps data, handles 401 (refresh token), or catches errors globally." },
    { label: "Data arrives in component", icon: "✅", side: "client", desc: "Your component receives the clean, processed data — ready to render." },
  ];

  const sideColors = {
    client: "bg-blue-50 border-blue-200 text-blue-800",
    interceptor: "bg-purple-50 border-purple-200 text-purple-800",
    server: "bg-green-50 border-green-200 text-green-800",
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <RefreshCw className="w-4 h-4 text-blue-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: Axios Interceptor Flow</span>
        <span className="ml-auto text-xs text-gray-400">Click Next to walk through</span>
      </div>
      <div className="p-5">
        {/* progress dots */}
        <div className="flex items-center gap-1.5 mb-5">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`h-2 rounded-full transition-all ${i === step ? "w-6 bg-blue-500" : "w-2 bg-gray-200 hover:bg-gray-300"}`}
            />
          ))}
        </div>

        {/* current step */}
        <div className={`border rounded-xl p-4 mb-4 transition-all ${sideColors[steps[step].side as keyof typeof sideColors]}`}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{steps[step].icon}</span>
            <span className="text-sm font-bold">Step {step + 1}: {steps[step].label}</span>
            <span className={`ml-auto text-xs font-semibold px-2 py-0.5 rounded-full ${
              steps[step].side === "client" ? "bg-blue-200 text-blue-700" :
              steps[step].side === "interceptor" ? "bg-purple-200 text-purple-700" :
              "bg-green-200 text-green-700"
            }`}>{steps[step].side}</span>
          </div>
          <p className="text-sm leading-relaxed">{steps[step].desc}</p>
        </div>

        {/* all steps mini view */}
        <div className="flex flex-col gap-1 mb-4">
          {steps.map((s, i) => (
            <div
              key={i}
              onClick={() => setStep(i)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer transition-all text-xs ${
                i === step ? "bg-blue-50 border border-blue-200" :
                i < step ? "text-gray-400" : "text-gray-400 hover:bg-gray-50"
              }`}
            >
              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${
                i < step ? "bg-green-500 text-white" :
                i === step ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-500"
              }`}>{i < step ? "✓" : i + 1}</span>
              <span className={i === step ? "font-semibold text-blue-800" : ""}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-40 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />Back
          </button>
          <button
            onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
            disabled={step === steps.length - 1}
            className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-40 transition-all"
          >
            Next<ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: AXIOS VS FETCH COMPARISON
// ─────────────────────────────────────────────────────────────────────────────
const AxiosVsFetch: React.FC = () => {
  const [view, setView] = useState<"axios" | "fetch">("fetch");

  const comparisons = [
    {
      task: "Basic GET request",
      fetch: `const res = await fetch('/api/users');
if (!res.ok) throw new Error('Failed');  // must check manually!
const data = await res.json();           // must parse manually!`,
      axios: `const { data } = await axios.get('/api/users');
// auto-throws on non-2xx, auto-parses JSON ✅`,
    },
    {
      task: "POST with JSON body",
      fetch: `const res = await fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },  // must set manually
  body: JSON.stringify({ name: 'Sara' }),            // must stringify
});
const data = await res.json();`,
      axios: `const { data } = await axios.post('/api/users', {
  name: 'Sara',
  // headers set automatically, body serialized automatically ✅
});`,
    },
    {
      task: "Request with auth header",
      fetch: `const res = await fetch('/api/profile', {
  headers: {
    'Authorization': \`Bearer \${token}\`,
    'Content-Type': 'application/json',
  },
});`,
      axios: `// Set once in interceptor — applies to ALL requests
axiosInstance.interceptors.request.use((config) => {
  config.headers.Authorization = \`Bearer \${token}\`;
  return config;
});`,
    },
    {
      task: "Request cancellation",
      fetch: `const controller = new AbortController();
fetch('/api/data', { signal: controller.signal });
controller.abort();`,
      axios: `const controller = new AbortController();
axios.get('/api/data', { signal: controller.signal });
controller.abort();
// Both work the same — axios just adds a cleaner CancelToken API too`,
    },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Layers className="w-4 h-4 text-blue-500" />
        <span className="text-sm font-bold text-gray-800">Side-by-Side: Axios vs Fetch</span>
      </div>
      <div className="p-5">
        <div className="flex gap-2 mb-5">
          <button onClick={() => setView("fetch")}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${view === "fetch" ? "bg-gray-700 text-white border-gray-700" : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"}`}>
            fetch() — built-in
          </button>
          <button onClick={() => setView("axios")}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${view === "axios" ? "bg-blue-500 text-white border-blue-500" : "bg-white border-gray-200 text-gray-600 hover:border-blue-200"}`}>
            axios — library
          </button>
        </div>
        <div className="space-y-4">
          {comparisons.map((c) => (
            <div key={c.task}>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{c.task}</p>
              <div className="bg-gray-900 rounded-xl overflow-hidden">
                <div className={`px-3 py-1.5 border-b border-gray-700 flex items-center gap-2 ${view === "axios" ? "bg-blue-900/40" : "bg-gray-800"}`}>
                  <span className={`text-xs font-bold ${view === "axios" ? "text-blue-300" : "text-gray-400"}`}>
                    {view === "axios" ? "Axios" : "fetch()"}
                  </span>
                </div>
                <pre className="p-4 overflow-x-auto text-sm leading-7">
                  <code className={`font-mono whitespace-pre ${view === "axios" ? "text-blue-200" : "text-gray-300"}`}>
                    {view === "axios" ? c.axios : c.fetch}
                  </code>
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// QUIZ
// ─────────────────────────────────────────────────────────────────────────────
interface QuizQuestion { question: string; options: string[]; correctIndex: number; explanation: string; }

const QuizWidget: React.FC<{ questions: QuizQuestion[] }> = ({ questions }) => {
  const [selected, setSelected] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [revealed, setRevealed] = useState<boolean[]>(Array(questions.length).fill(false));

  return (
    <div className="my-6 space-y-6">
      {questions.map((q, qIdx) => {
        const isRevealed = revealed[qIdx];
        const isCorrect = selected[qIdx] === q.correctIndex;
        return (
          <div key={qIdx} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-gray-50 border-b border-gray-100 px-5 py-3">
              <p className="text-sm font-semibold text-gray-800">
                <span className="text-blue-500 font-bold mr-2">Q{qIdx + 1}.</span>{q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls = "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all ";
                if (!isRevealed) cls += selected[qIdx] === oIdx ? "border-blue-400 bg-blue-50 text-blue-800 font-medium" : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 text-gray-700";
                else if (oIdx === q.correctIndex) cls += "border-green-400 bg-green-50 text-green-800 font-medium";
                else if (selected[qIdx] === oIdx) cls += "border-red-300 bg-red-50 text-red-700 line-through";
                else cls += "border-gray-100 text-gray-400";
                return (
                  <button key={oIdx} onClick={() => { if (!isRevealed) { const s = [...selected]; s[qIdx] = oIdx; setSelected(s); } }} className={cls}>
                    <span className="font-mono text-xs mr-2 opacity-60">{String.fromCharCode(65 + oIdx)}.</span>{opt}
                  </button>
                );
              })}
            </div>
            {!isRevealed ? (
              <div className="px-5 pb-4">
                <button onClick={() => { if (selected[qIdx] !== null) { const r = [...revealed]; r[qIdx] = true; setRevealed(r); } }}
                  disabled={selected[qIdx] === null}
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${selected[qIdx] !== null ? "bg-blue-500 hover:bg-blue-600 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
                  Check Answer
                </button>
              </div>
            ) : (
              <div className={`mx-5 mb-4 px-4 py-3 rounded-xl text-sm ${isCorrect ? "bg-green-50 border border-green-200 text-green-800" : "bg-red-50 border border-red-200 text-red-800"}`}>
                <span className="font-bold mr-1">{isCorrect ? "✅ Correct!" : "❌ Incorrect."}</span>{q.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
const ReactAxiosTutorialPage: React.FC = () => {

  const installCode = `# npm
npm install axios

# yarn
yarn add axios

# pnpm
pnpm add axios`;

  const basicGet = `import axios from 'axios';
import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

function UserList() {
  const [users, setUsers]     = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    // axios.get() returns a promise
    // response.data is already parsed JSON — no .json() needed!
    axios.get<User[]>('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error)   return <p>Error: {error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name} — {user.email}</li>
      ))}
    </ul>
  );
}`;

  const asyncAwaitGet = `import axios from 'axios';
import { useState, useEffect } from 'react';

function PostList() {
  const [posts, setPosts]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    // Using async/await inside useEffect
    const fetchPosts = async () => {
      try {
        const response = await axios.get('/api/posts');
        setPosts(response.data);
      } catch (err) {
        // axios wraps the error — access details via err.response
        if (axios.isAxiosError(err)) {
          setError(err.response?.data?.message ?? err.message);
        } else {
          setError('An unexpected error occurred');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error)   return <p className="text-red-500">Error: {error}</p>;
  return <PostGrid posts={posts} />;
}`;

  const axiosInstanceCode = `// api/axiosInstance.ts
// Create ONE configured instance — import and use everywhere

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'https://api.example.com',
  timeout: 10000,                                 // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// ── Request interceptor — runs before every request ──────────
api.interceptors.request.use(
  (config) => {
    // Attach auth token automatically
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor — runs after every response ─────────
api.interceptors.response.use(
  (response) => response,   // pass through successful responses

  (error) => {
    if (error.response?.status === 401) {
      // Token expired — redirect to login
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }

    if (error.response?.status === 403) {
      console.error('Access denied');
    }

    if (error.response?.status >= 500) {
      console.error('Server error — please try again later');
    }

    return Promise.reject(error);
  }
);

export default api;`;

  const apiServiceLayer = `// api/userService.ts
// Centralize all API calls — components don't call axios directly

import api from './axiosInstance';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}

export interface CreateUserDto {
  name: string;
  email: string;
  role: User['role'];
}

// ── GET all users ─────────────────────────────────────────────
export const getUsers = async (): Promise<User[]> => {
  const { data } = await api.get<User[]>('/users');
  return data;
};

// ── GET single user ───────────────────────────────────────────
export const getUserById = async (id: number): Promise<User> => {
  const { data } = await api.get<User>(\`/users/\${id}\`);
  return data;
};

// ── POST create user ──────────────────────────────────────────
export const createUser = async (payload: CreateUserDto): Promise<User> => {
  const { data } = await api.post<User>('/users', payload);
  return data;
};

// ── PATCH update user ─────────────────────────────────────────
export const updateUser = async (
  id: number,
  payload: Partial<CreateUserDto>
): Promise<User> => {
  const { data } = await api.patch<User>(\`/users/\${id}\`, payload);
  return data;
};

// ── DELETE user ───────────────────────────────────────────────
export const deleteUser = async (id: number): Promise<void> => {
  await api.delete(\`/users/\${id}\`);
};`;

  const usingServiceLayer = `// components/UserManagement.tsx
// Components only import from the service — never from axios directly

import { useState, useEffect } from 'react';
import { getUsers, createUser, deleteUser, User, CreateUserDto } from '../api/userService';

function UserManagement() {
  const [users, setUsers]     = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  // Fetch on mount
  useEffect(() => {
    const load = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Create new user
  const handleCreate = async (formData: CreateUserDto) => {
    try {
      const newUser = await createUser(formData);
      setUsers((prev) => [...prev, newUser]);
    } catch (err: any) {
      setError(err.response?.data?.message ?? err.message);
    }
  };

  // Delete a user
  const handleDelete = async (id: number) => {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}
      <UserForm onSubmit={handleCreate} />
      <UserTable users={users} onDelete={handleDelete} />
    </div>
  );
}`;

  const errorHandlingFull = `import axios from 'axios';

async function fetchWithFullErrorHandling(url: string) {
  try {
    const { data } = await axios.get(url);
    return data;

  } catch (error) {

    if (axios.isAxiosError(error)) {
      // ── The request was made and server responded ──────────
      if (error.response) {
        const status = error.response.status;
        const message = error.response.data?.message ?? 'Unknown error';

        if (status === 400) throw new Error(\`Bad request: \${message}\`);
        if (status === 401) throw new Error('Unauthorized — please log in');
        if (status === 403) throw new Error('Forbidden — you lack permission');
        if (status === 404) throw new Error('Resource not found');
        if (status === 422) throw new Error(\`Validation failed: \${message}\`);
        if (status >= 500) throw new Error('Server error — try again later');

        throw new Error(\`Request failed with status \${status}\`);
      }

      // ── Request was made but no response received ──────────
      if (error.request) {
        throw new Error('No response from server — check your connection');
      }

      // ── Something went wrong setting up the request ────────
      throw new Error(\`Request setup error: \${error.message}\`);
    }

    // ── Non-Axios error ─────────────────────────────────────
    throw error;
  }
}`;

  const cancelRequest = `import axios from 'axios';
import { useEffect, useState } from 'react';

function SearchResults({ query }: { query: string }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) return;

    // Create an AbortController for this request
    const controller = new AbortController();

    const search = async () => {
      try {
        const { data } = await axios.get('/api/search', {
          params: { q: query },
          signal: controller.signal,   // link to controller
        });
        setResults(data);
      } catch (err) {
        // Ignore cancellation errors — they are expected
        if (!axios.isCancel(err)) {
          console.error('Search failed:', err);
        }
      }
    };

    search();

    // Cleanup: cancel the request if query changes or component unmounts
    return () => controller.abort();
  }, [query]);  // runs every time query changes

  return <ResultList results={results} />;
}`;

  const fileUpload = `import axios from 'axios';
import { useState } from 'react';

function FileUploader() {
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', 'uploads');

    setUploading(true);

    try {
      const { data } = await axios.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',  // required for file upload
        },
        // Track upload progress
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / (progressEvent.total ?? 1)
          );
          setProgress(percent);
        },
      });

      console.log('Uploaded:', data.url);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input type="file" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} />
      {uploading && (
        <div className="progress-bar">
          <div style={{ width: \`\${progress}%\` }} />
          <span>{progress}%</span>
        </div>
      )}
    </div>
  );
}`;

  const parallelRequests = `import axios from 'axios';

// Fetch multiple endpoints simultaneously — faster than sequential!
async function loadDashboard(userId: number) {
  try {
    // axios.all is just Promise.all — both work the same
    const [userRes, postsRes, statsRes] = await Promise.all([
      axios.get(\`/api/users/\${userId}\`),
      axios.get(\`/api/users/\${userId}/posts\`),
      axios.get(\`/api/users/\${userId}/stats\`),
    ]);

    return {
      user:  userRes.data,
      posts: postsRes.data,
      stats: statsRes.data,
    };
  } catch (error) {
    // If ANY request fails, the whole Promise.all rejects
    throw error;
  }
}

// In a component:
function Dashboard({ userId }: { userId: number }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    loadDashboard(userId).then(setData).catch(console.error);
  }, [userId]);

  return data ? <DashboardContent {...data} /> : <Spinner />;
}`;

  const withReactQuery = `// Best of both worlds: Axios for the HTTP layer + React Query for caching
import axios from 'axios';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from './api/axiosInstance';  // your configured instance

// ── Fetching with useQuery + axios ────────────────────────────
function UserProfile({ userId }: { userId: number }) {
  const { data: user, isLoading, isError } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => api.get(\`/users/\${userId}\`).then((r) => r.data),
  });

  if (isLoading) return <Spinner />;
  if (isError)   return <ErrorMessage />;
  return <Profile user={user} />;
}

// ── Mutations with useMutation + axios ────────────────────────
function UpdateProfileForm({ user }: { user: User }) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (updates: Partial<User>) =>
      api.patch(\`/users/\${user.id}\`, updates).then((r) => r.data),

    onSuccess: (updatedUser) => {
      // Update the cache with new data
      queryClient.setQueryData(['user', user.id], updatedUser);
    },
  });

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      mutation.mutate({ name: 'New Name' });
    }}>
      <button disabled={mutation.isPending}>
        {mutation.isPending ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
}`;

  const doCode = `// ✅ Create a configured axios instance — use everywhere
const api = axios.create({ baseURL: '/api', timeout: 10000 });

// ✅ Centralize all endpoints in a service layer
export const getUser = (id: number) =>
  api.get<User>(\`/users/\${id}\`).then((r) => r.data);

// ✅ Use axios.isAxiosError() to check error type
if (axios.isAxiosError(err)) {
  console.log(err.response?.status);
}

// ✅ Cancel requests in useEffect cleanup
return () => controller.abort();`;

  const dontCode = `// ❌ Don't import axios directly in every component
import axios from 'axios';  // in 20 different components
// Use your configured instance instead

// ❌ Don't swallow errors silently
try {
  const { data } = await axios.get('/api/users');
} catch (e) {}  // completely ignored — user sees nothing

// ❌ Don't forget to check response.data
const response = await axios.get('/api/users');
console.log(response);       // logs the full response object
console.log(response.data);  // this is your actual data ✅

// ❌ Don't skip cleanup — causes memory leak & stale state
useEffect(() => {
  axios.get('/api').then(setData);
  // missing: return () => controller.abort();
}, []);`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What does axios.get() return that makes it different from fetch()?",
      options: [
        "A plain string of the response body",
        "A Response object — you must call .json() to parse it",
        "A response object where .data already contains the parsed JSON — no .json() call needed",
        "A Promise that resolves to undefined",
      ],
      correctIndex: 2,
      explanation: "Axios automatically parses the JSON response body and places it in response.data. With fetch(), you must manually call response.json() to parse the body, and also manually check response.ok to detect errors.",
    },
    {
      question: "What is the purpose of creating an Axios instance with axios.create()?",
      options: [
        "It makes requests faster by caching responses",
        "It lets you set a baseURL, default headers, timeout, and interceptors once — applied to all requests from that instance",
        "It is required to use interceptors",
        "It creates a separate Axios version for each component",
      ],
      correctIndex: 1,
      explanation: "axios.create() returns a new Axios instance pre-configured with your settings — baseURL, timeout, headers, etc. You import and use this instance everywhere so you never repeat configuration and can add interceptors in one place.",
    },
    {
      question: "What are Axios interceptors used for?",
      options: [
        "To speed up HTTP requests by caching results",
        "To cancel in-flight requests",
        "To run code before every request (e.g., add auth token) or after every response (e.g., handle 401 globally)",
        "To convert XML responses to JSON",
      ],
      correctIndex: 2,
      explanation: "Interceptors are middleware that run on every request or response. Request interceptors commonly add Authorization headers. Response interceptors commonly handle global errors like 401 (redirect to login) or 500 (show error toast).",
    },
    {
      question: "How do you cancel an Axios request when a React component unmounts?",
      options: [
        "Call axios.cancel() in the useEffect cleanup",
        "Create an AbortController, pass its signal to the request config, and call controller.abort() in the useEffect cleanup function",
        "Set a timeout of 0 on the request",
        "Import CancelToken from axios and use it",
      ],
      correctIndex: 1,
      explanation: "Create an AbortController, pass signal: controller.signal to the axios config, then return () => controller.abort() from useEffect. This cancels the request if the component unmounts or the effect re-runs, preventing stale state updates.",
    },
    {
      question: "When using axios.isAxiosError(err), what does it tell you?",
      options: [
        "The request was successful",
        "The error came from the server returning a 500 status",
        "The error is an Axios error (network error, timeout, or non-2xx response) — giving you access to err.response, err.request, and err.message",
        "The error is a JavaScript syntax error",
      ],
      correctIndex: 2,
      explanation: "axios.isAxiosError() is a type guard that confirms the error came from Axios. It gives you access to err.response (server responded with error), err.request (no response received), and other Axios-specific properties for precise error handling.",
    },
    {
      question: "What is the correct way to upload a file with Axios?",
      options: [
        "Pass the file directly as the request body: axios.post('/upload', file)",
        "Convert the file to base64 first, then send as JSON",
        "Use FormData, append the file, and set Content-Type to multipart/form-data",
        "Use axios.put() — POST doesn't support file uploads",
      ],
      correctIndex: 2,
      explanation: "File uploads require FormData. Create a FormData instance, append your file with formData.append('file', file), then post it with Content-Type: multipart/form-data. Axios can also track upload progress via the onUploadProgress callback.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* sticky nav */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
        <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition-colors">
          <ChevronLeft className="w-4 h-4" />Previous
        </button>
        <span className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400 font-mono">
          React <ChevronRight className="w-3 h-3" />
          <span className="text-blue-600 font-semibold">Axios</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-blue-500 hover:bg-blue-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next<ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* hero */}
        <div className="bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-blue-700 bg-blue-100 border border-blue-200 px-3 py-1 rounded-full mb-3 uppercase">Tutorial</span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">Axios in React</h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            Axios is the most popular HTTP client for React. It makes API calls
            cleaner, handles JSON automatically, supports interceptors for auth
            and error handling, and works perfectly alongside React Query. Master
            it from first request to production-ready patterns.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Installation", "GET/POST/PATCH/DELETE", "axios.create()", "Interceptors", "Service Layer", "Error Handling", "Cancellation", "File Upload", "Parallel Requests", "Axios + React Query"].map((tag) => (
              <span key={tag} className="text-xs font-medium bg-white border border-blue-200 text-blue-700 px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        {/* install */}
        <SectionHeading>Installation</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Axios is a third-party library — install it with your package manager.
          It works in the browser and Node.js with the same API.
        </p>

        <CodeBlock filename="terminal" code={installCode} />

        <Callout type="note">
          Axios is not built into React or the browser. It must be installed
          separately. Alternatively, the browser has the built-in{" "}
          <IC>fetch()</IC> API — but Axios offers significant advantages you'll
          see throughout this tutorial.
        </Callout>

        {/* axios vs fetch */}
        <SectionHeading>Why Axios over fetch()?</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Both <IC>fetch()</IC> and Axios make HTTP requests, but Axios does a
          lot more automatically. Toggle between them below to see the difference
          for common tasks:
        </p>

        <AxiosVsFetch />

        <ComparisonTable
          headers={["Feature", "fetch()", "Axios"]}
          rows={[
            ["JSON parsing", "Manual — res.json()", "Automatic — response.data"],
            ["Error on 4xx/5xx", "Must check res.ok manually", "Throws automatically ✅"],
            ["Request timeout", "Not built-in", "timeout option ✅"],
            ["Interceptors", "Not supported", "request & response interceptors ✅"],
            ["Upload progress", "Not built-in", "onUploadProgress callback ✅"],
            ["TypeScript support", "Basic", "Full generics: axios.get<T>() ✅"],
            ["Request cancellation", "AbortController", "AbortController (same) ✅"],
            ["Bundle size", "0 kb (built-in)", "~14 kb minified + gzipped"],
          ]}
        />

        {/* basic GET */}
        <SectionHeading>Basic GET Request</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The simplest Axios usage — fetch data when a component mounts. The
          response body is automatically parsed as JSON and available at{" "}
          <IC>response.data</IC>.
        </p>

        <CodeBlock filename="UserList.tsx" code={basicGet} />

        {/* async await */}
        <SectionHeading>Async / Await Pattern</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Most developers prefer <IC>async/await</IC> over <IC>.then()</IC>
          chaining — it reads more like synchronous code and pairs cleanly with{" "}
          <IC>try/catch/finally</IC>. Use <IC>axios.isAxiosError()</IC> to access
          Axios-specific error details.
        </p>

        <CodeBlock filename="PostList.tsx" code={asyncAwaitGet} />

        {/* http methods */}
        <SectionHeading>All HTTP Methods</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Axios has a method for every HTTP verb. Click each one below to see
          its purpose and a real usage example:
        </p>

        <HttpMethodExplorer />

        {/* axios instance */}
        <SectionHeading>axios.create() — Your Configured Instance</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The single most important Axios pattern: create one configured instance
          with your <IC>baseURL</IC>, default headers, and timeout. This is where
          you add interceptors for auth tokens and global error handling. Import
          this instance everywhere — never import raw <IC>axios</IC> in your
          components.
        </p>

        <CodeBlock filename="api/axiosInstance.ts" code={axiosInstanceCode} />

        {/* interceptor flow */}
        <InterceptorFlow />

        <Callout type="tip">
          The response interceptor's 401 handler is one of the most valuable
          patterns in production apps. It automatically redirects the user to
          login whenever their token expires — from any API call, anywhere in
          the app, with zero extra code in your components.
        </Callout>

        {/* service layer */}
        <SectionHeading>Service Layer — Centralise Your API Calls</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Rather than calling Axios directly inside components, put all your API
          functions in a <strong>service layer</strong> — one file per resource
          (users, posts, products). Components import from the service; they
          never touch Axios directly. This makes testing, refactoring, and
          error handling far easier.
        </p>

        <CodeBlock filename="api/userService.ts" code={apiServiceLayer} />
        <CodeBlock filename="components/UserManagement.tsx" code={usingServiceLayer} />

        <Callout type="tip">
          Notice how <IC>UserManagement.tsx</IC> has zero <IC>axios</IC> imports
          — it only imports typed functions from the service. If your backend URL
          changes, you update one file. If you switch from Axios to fetch, your
          components don't change at all.
        </Callout>

        {/* error handling */}
        <SectionHeading>Error Handling in Depth</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Axios errors fall into three categories: the server responded with an
          error status, the request was sent but no response came back, or the
          request couldn't be set up at all. Handle each case specifically for
          the best user experience.
        </p>

        <CodeBlock filename="errorHandling.ts" code={errorHandlingFull} />

        <ComparisonTable
          headers={["Error type", "error.response", "error.request", "Common cause"]}
          rows={[
            ["Server error", "✅ present", "✅ present", "4xx / 5xx status — server rejected request"],
            ["No response", "❌ undefined", "✅ present", "Network timeout, server down, CORS"],
            ["Setup error", "❌ undefined", "❌ undefined", "Bad config, invalid URL format"],
          ]}
        />

        {/* cancellation */}
        <SectionHeading>Cancelling Requests</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          When a component unmounts or a search query changes, you should cancel
          any in-flight requests to prevent <em>stale state updates</em> —
          setting state on an unmounted component. Use the native{" "}
          <IC>AbortController</IC> API, which Axios fully supports.
        </p>

        <CodeBlock filename="SearchResults.tsx" code={cancelRequest} />

        <Callout type="warning">
          Without cancellation, a fast typist can trigger multiple requests. If
          an earlier request resolves after a later one, your UI shows stale
          results. Always cancel requests in the <IC>useEffect</IC> cleanup.
        </Callout>

        {/* file upload */}
        <SectionHeading>File Uploads with Progress Tracking</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Axios makes file uploads straightforward with <IC>FormData</IC> and
          provides an <IC>onUploadProgress</IC> callback for tracking upload
          percentage — something <IC>fetch()</IC> cannot do natively.
        </p>

        <CodeBlock filename="FileUploader.tsx" code={fileUpload} />

        {/* parallel */}
        <SectionHeading>Parallel Requests with Promise.all</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          When you need data from multiple endpoints, fire all requests
          simultaneously with <IC>Promise.all</IC>. This is much faster than
          making requests sequentially — all three complete in the time of the
          slowest single request.
        </p>

        <CodeBlock filename="dashboard.ts" code={parallelRequests} />

        {/* with react query */}
        <SectionHeading>Axios + React Query — The Dream Combo</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Axios and React Query complement each other perfectly. Axios handles
          the HTTP layer — authentication, headers, error parsing. React Query
          handles caching, background refetching, and loading states. Use them
          together for the cleanest data-fetching architecture in React.
        </p>

        <CodeBlock filename="UserProfile.tsx" code={withReactQuery} />

        <Callout type="tip">
          This is the recommended production pattern: <IC>axios.create()</IC>{" "}
          for your API instance + service layer functions as{" "}
          <IC>queryFn</IC> + React Query for caching and state. Your components
          stay completely clean — no loading flags, no error state, no
          <IC>useEffect</IC>.
        </Callout>

        {/* do / don't */}
        <SectionHeading>Common Mistakes</SectionHeading>
        <DoDont doCode={doCode} dontCode={dontCode} />

        {/* quick reference */}
        <SectionHeading>Quick Reference</SectionHeading>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">Axios Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["axios.get<T>(url, config?)", "Fetch data — response.data is T"],
              ["axios.post<T>(url, body)", "Create resource — body auto-serialised"],
              ["axios.patch<T>(url, partial)", "Partial update — send only changed fields"],
              ["axios.put<T>(url, full)", "Full replace — send complete object"],
              ["axios.delete(url)", "Remove resource"],
              ["axios.create({ baseURL, timeout })", "Create configured instance — use everywhere"],
              ["instance.interceptors.request.use(fn)", "Run code before every request (e.g., add token)"],
              ["instance.interceptors.response.use(ok, err)", "Handle every response (e.g., 401 redirect)"],
              ["axios.isAxiosError(err)", "Type guard — check if error is from Axios"],
              ["err.response?.status", "HTTP status code (404, 401, 500…)"],
              ["err.response?.data", "Server error body / validation messages"],
              ["signal: controller.signal", "Cancel request via AbortController"],
              ["onUploadProgress: (e) => {}", "Track file upload percentage"],
              ["Promise.all([req1, req2])", "Fire multiple requests simultaneously"],
            ].map(([code, desc]) => (
              <li key={code} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-5 py-3 text-sm hover:bg-gray-50 transition-colors">
                <IC>{code}</IC>
                <span className="text-gray-600">{desc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* quiz */}
        <SectionHeading>Test Your Knowledge</SectionHeading>
        <p className="text-gray-600 text-[15px] mb-1">
          6 questions covering Axios fundamentals and real-world patterns.
        </p>
        <QuizWidget questions={quizQuestions} />

        {/* next steps */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          You now have a complete picture of Axios in React. Pair it with{" "}
          <strong>React Query</strong> for caching and state management, or dive
          into <strong>useMutation</strong> for handling POST/PUT/DELETE with
          optimistic updates.
        </p>
        <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">Up next in this series:</p>
          <div className="space-y-2">
            {[
              ["useMutation — React Query", "POST, PATCH, DELETE with optimistic updates and cache invalidation"],
              ["React Router", "Client-side navigation, route params, and protected routes"],
              ["React Forms & Validation", "Controlled inputs, react-hook-form, and Zod schema validation"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-blue-200 hover:shadow-md transition-all cursor-pointer">
                <ChevronRight className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* bottom nav */}
        <div className="flex items-center justify-between mt-12">
          <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 px-4 py-2 rounded-lg transition-colors shadow-sm">
            <ChevronLeft className="w-4 h-4" />Previous
          </button>
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next<ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReactAxiosTutorialPage;