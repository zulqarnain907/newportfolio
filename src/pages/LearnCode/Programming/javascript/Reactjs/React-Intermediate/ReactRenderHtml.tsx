import React, { useState } from "react";
import { Copy, Check, ChevronLeft, ChevronRight } from "lucide-react";

// ── tiny reusable copy button ──────────────────────────────────────────────
const CopyButton: React.FC<{ code: string }> = ({ code }) => {
  const [copied, setCopied] = useState(false);
  const handle = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handle}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white text-xs transition-all duration-150"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
};

// ── code block ────────────────────────────────────────────────────────────
interface CodeBlockProps {
  filename: string;
  code: string;
  language?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ filename, code }) => (
  <div className="rounded-xl overflow-hidden border border-gray-700 my-4">
    {/* header bar */}
    <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
      <span className="text-xs font-mono text-gray-400">{filename}</span>
      <CopyButton code={code} />
    </div>
    {/* code */}
    <pre className="bg-gray-900 p-4 overflow-x-auto text-sm leading-relaxed">
      <code className="font-mono text-gray-100 whitespace-pre">{code}</code>
    </pre>
  </div>
);

// ── section heading with left accent bar ─────────────────────────────────
const SectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900 mt-10 mb-3">
    <span className="w-1 h-6 rounded-full bg-emerald-500 flex-shrink-0" />
    {children}
  </h2>
);

// ── info / note box ───────────────────────────────────────────────────────
const NoteBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 my-4 text-sm text-blue-800 leading-relaxed">
    <span className="font-semibold">Note: </span>{children}
  </div>
);

// ── inline code ───────────────────────────────────────────────────────────
const IC: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <code className="bg-gray-100 text-gray-800 text-[13px] font-mono px-1.5 py-0.5 rounded-md border border-gray-200">
    {children}
  </code>
);

// ═════════════════════════════════════════════════════════════════════════
//  MAIN PAGE
// ═════════════════════════════════════════════════════════════════════════
const ReactRenderHtmlPage: React.FC = () => {
  // ── code snippets ──
  const indexJsCode = `// index.js
import ReactDOM from 'react-dom/client';
import App from './App';

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<App />);`;

  const indexHtmlCode = `<!DOCTYPE html>
<html>
  <head>
    <title>My React App</title>
  </head>
  <body>
    <div id="root"></div>
    <script src="/static/js/bundle.js"></script>
  </body>
</html>`;

  const oldIndexJsCode = `// old_index.js
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(<App />, document.getElementById('root'));`;

  const multipleRootsCode = `// You can have multiple roots in one page
const root1 = ReactDOM.createRoot(document.getElementById('root1'));
const root2 = ReactDOM.createRoot(document.getElementById('root2'));

root1.render(<App />);
root2.render(<Dashboard />);`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── top nav bar ── */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-emerald-500 hover:bg-emerald-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* ── page body ── */}
      <div className="max-w-3xl mx-auto px-5 py-8 pb-20">

        {/* ── hero card ── */}
        <div className="bg-gradient-to-br from-teal-50 to-emerald-50 border border-emerald-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-emerald-700 bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full mb-3 uppercase">
            Tutorial
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
            React Render HTML
          </h1>
          <p className="text-gray-600 leading-relaxed">
            React's goal is to render HTML in a web page. This is achieved by creating elements and
            telling React where to display them.
          </p>
        </div>

        {/* ── section 1 ── */}
        <SectionHeading>What is ReactDOM.createRoot()?</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The <IC>createRoot()</IC> method is used to create a root for your React application. It
          specifies the container element (like a <IC>div</IC>) where React will draw its user
          interface.
        </p>

        <CodeBlock filename="index.js" code={indexJsCode} />

        <p className="text-gray-700 leading-relaxed text-[15px]">
          The <IC>index.html</IC> can be used to define a Root in a page before the React app
          loads. The container element becomes React's controlled zone.
        </p>

        {/* ── section 2 ── */}
        <SectionHeading>The index.html File</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          A standard <IC>index.html</IC> file is required. It serves as the container for the React
          application, often called <IC>'root'</IC>.
        </p>

        <CodeBlock filename="index.html" code={indexHtmlCode} />

        {/* ── section 3: alternative ── */}
        <SectionHeading>Alternative Method: root.render() direct usage</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          In some older React versions, you might see <IC>root.render()</IC> used directly on a
          pre-existing root. However, using <IC>createRoot</IC> is the standard for React 18 and
          later for more improved performance.
        </p>

        <CodeBlock filename="old_index.js" code={oldIndexJsCode} />

        <NoteBox>
          This old method does not enable concurrent features in React 18.
        </NoteBox>

        {/* ── section 4: multiple roots ── */}
        <SectionHeading>Multiple Roots</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          You can create multiple roots in a single HTML page. This is useful when embedding React
          components into an existing non-React application — each root is independent.
        </p>

        <CodeBlock filename="index.js" code={multipleRootsCode} />

        {/* ── key points summary ── */}
        <div className="mt-10 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">Key Points</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["createRoot()", "Creates a React root attached to a DOM node."],
              ["root.render()", "Renders your React component tree into the root."],
              ["index.html", "Must contain a <div id=\"root\"> as the entry point."],
              ["React 18+", "Always prefer createRoot over the legacy ReactDOM.render."],
            ].map(([term, desc]) => (
              <li key={term} className="flex items-start gap-3 px-5 py-3 text-sm">
                <IC>{term}</IC>
                <span className="text-gray-600 leading-relaxed">{desc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── next steps ── */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          Now that you understand how to render a basic component, explore the next topic to learn
          about React elements.
        </p>

        <div className="bg-gray-100 border border-gray-200 rounded-xl px-5 py-4 text-sm text-gray-600 leading-relaxed">
          A full-width section with a summary — explore the next topic to learn about React
          elements.
        </div>

        {/* ── bottom prev / next ── */}
        <div className="flex items-center justify-between mt-12">
          <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 px-4 py-2 rounded-lg transition-colors">
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-emerald-500 hover:bg-emerald-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReactRenderHtmlPage;