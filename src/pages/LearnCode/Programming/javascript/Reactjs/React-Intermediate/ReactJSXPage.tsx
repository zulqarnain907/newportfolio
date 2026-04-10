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
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// COPY BUTTON
// ─────────────────────────────────────────────────────────────────────────────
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
      {copied ? (
        <Check className="w-3.5 h-3.5 text-green-400" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// CODE BLOCK
// ─────────────────────────────────────────────────────────────────────────────
interface CodeBlockProps {
  filename: string;
  code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ filename, code }) => (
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

// ─────────────────────────────────────────────────────────────────────────────
// SECTION HEADING  (left accent bar — same as screenshot)
// ─────────────────────────────────────────────────────────────────────────────
const SectionHeading: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900 mt-12 mb-3">
    <span className="w-1 h-6 rounded-full bg-emerald-500 flex-shrink-0" />
    {children}
  </h2>
);

// const SubHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
//   <h3 className="text-base font-bold text-gray-800 mt-6 mb-2">{children}</h3>
// );

// ─────────────────────────────────────────────────────────────────────────────
// CALLOUT BOXES
// ─────────────────────────────────────────────────────────────────────────────
type CalloutType = "note" | "tip" | "warning";

const Callout: React.FC<{ type: CalloutType; children: React.ReactNode }> = ({
  type,
  children,
}) => {
  const styles: Record<CalloutType, { bg: string; border: string; text: string; icon: React.ReactNode; label: string }> = {
    note: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-800",
      icon: <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />,
      label: "Note",
    },
    tip: {
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      text: "text-emerald-800",
      icon: <Lightbulb className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />,
      label: "Tip",
    },
    warning: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      text: "text-amber-800",
      icon: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />,
      label: "Warning",
    },
  };
  const s = styles[type];
  return (
    <div className={`flex items-start gap-3 ${s.bg} border ${s.border} rounded-xl px-4 py-3 my-4 text-sm ${s.text} leading-relaxed`}>
      {s.icon}
      <div>
        <span className="font-semibold">{s.label}: </span>
        {children}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INLINE CODE
// ─────────────────────────────────────────────────────────────────────────────
const IC: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <code className="bg-gray-100 text-gray-800 text-[13px] font-mono px-1.5 py-0.5 rounded-md border border-gray-200">
    {children}
  </code>
);

// ─────────────────────────────────────────────────────────────────────────────
// DO / DON'T BLOCK
// ─────────────────────────────────────────────────────────────────────────────
const DoDont: React.FC<{ doCode: string; dontCode: string }> = ({
  doCode,
  dontCode,
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
    {/* DO */}
    <div className="rounded-xl overflow-hidden border border-green-300 shadow-sm">
      <div className="flex items-center gap-2 px-4 py-2 bg-green-600">
        <CheckCircle2 className="w-4 h-4 text-white" />
        <span className="text-xs font-semibold text-white tracking-wide uppercase">
          Do
        </span>
      </div>
      <pre className="bg-gray-900 p-4 overflow-x-auto text-sm leading-7">
        <code className="font-mono text-green-300 whitespace-pre">{doCode}</code>
      </pre>
    </div>
    {/* DON'T */}
    <div className="rounded-xl overflow-hidden border border-red-300 shadow-sm">
      <div className="flex items-center gap-2 px-4 py-2 bg-red-600">
        <XCircle className="w-4 h-4 text-white" />
        <span className="text-xs font-semibold text-white tracking-wide uppercase">
          Don't
        </span>
      </div>
      <pre className="bg-gray-900 p-4 overflow-x-auto text-sm leading-7">
        <code className="font-mono text-red-300 whitespace-pre">{dontCode}</code>
      </pre>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// QUIZ WIDGET
// ─────────────────────────────────────────────────────────────────────────────
interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QuizWidget: React.FC<{ questions: QuizQuestion[] }> = ({ questions }) => {
  const [selected, setSelected] = useState<(number | null)[]>(
    Array(questions.length).fill(null)
  );
  const [revealed, setRevealed] = useState<boolean[]>(
    Array(questions.length).fill(false)
  );

  const handleSelect = (qIdx: number, oIdx: number) => {
    if (revealed[qIdx]) return;
    const newSel = [...selected];
    newSel[qIdx] = oIdx;
    setSelected(newSel);
  };

  const handleReveal = (qIdx: number) => {
    if (selected[qIdx] === null) return;
    const newRev = [...revealed];
    newRev[qIdx] = true;
    setRevealed(newRev);
  };

  return (
    <div className="my-6 space-y-6">
      {questions.map((q, qIdx) => {
        const isRevealed = revealed[qIdx];
        const isCorrect = selected[qIdx] === q.correctIndex;
        return (
          <div
            key={qIdx}
            className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="bg-gray-50 border-b border-gray-100 px-5 py-3">
              <p className="text-sm font-semibold text-gray-800">
                <span className="text-emerald-600 font-bold mr-2">
                  Q{qIdx + 1}.
                </span>
                {q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let btnClass =
                  "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all duration-150 ";
                if (!isRevealed) {
                  btnClass +=
                    selected[qIdx] === oIdx
                      ? "border-emerald-400 bg-emerald-50 text-emerald-800 font-medium"
                      : "border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50 text-gray-700";
                } else {
                  if (oIdx === q.correctIndex) {
                    btnClass +=
                      "border-green-400 bg-green-50 text-green-800 font-medium";
                  } else if (selected[qIdx] === oIdx) {
                    btnClass +=
                      "border-red-300 bg-red-50 text-red-700 line-through";
                  } else {
                    btnClass += "border-gray-100 text-gray-400";
                  }
                }
                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelect(qIdx, oIdx)}
                    className={btnClass}
                  >
                    <span className="font-mono text-xs mr-2 opacity-60">
                      {String.fromCharCode(65 + oIdx)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
            {!isRevealed ? (
              <div className="px-5 pb-4">
                <button
                  onClick={() => handleReveal(qIdx)}
                  disabled={selected[qIdx] === null}
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${
                    selected[qIdx] !== null
                      ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Check Answer
                </button>
              </div>
            ) : (
              <div
                className={`mx-5 mb-4 px-4 py-3 rounded-xl text-sm ${
                  isCorrect
                    ? "bg-green-50 border border-green-200 text-green-800"
                    : "bg-red-50 border border-red-200 text-red-800"
                }`}
              >
                <span className="font-bold mr-1">
                  {isCorrect ? "✅ Correct!" : "❌ Incorrect."}
                </span>
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// COMPARISON TABLE
// ─────────────────────────────────────────────────────────────────────────────
const ComparisonTable: React.FC<{
  headers: string[];
  rows: string[][];
}> = ({ headers, rows }) => (
  <div className="overflow-x-auto my-5 rounded-xl border border-gray-200 shadow-sm">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-gray-50 border-b border-gray-200">
          {headers.map((h) => (
            <th
              key={h}
              className="px-4 py-3 text-left font-semibold text-gray-700"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {rows.map((row, i) => (
          <tr key={i} className="hover:bg-gray-50 transition-colors">
            {row.map((cell, j) => (
              <td
                key={j}
                className={`px-4 py-3 text-gray-700 ${
                  j === 0 ? "font-mono text-xs text-emerald-700 font-medium" : ""
                }`}
              >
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
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
const ReactJSXPage: React.FC = () => {
  // ── all code snippets ──────────────────────────────────────────────────────

  const basicJSX = `const element = <h1>Hello, World!</h1>;`;

  const jsxUnderHood = `// JSX
const element = <h1 className="title">Hello</h1>;

// What Babel compiles it to (under the hood)
const element = React.createElement(
  'h1',
  { className: 'title' },
  'Hello'
);`;

  const jsxInComponent = `// App.jsx
function App() {
  return (
    <div>
      <h1>Welcome to LearnHub</h1>
      <p>Start learning React today.</p>
    </div>
  );
}

export default App;`;

  const jsxExpressions = `function Greeting() {
  const name = "Zara";
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? "Good morning" : "Good evening";

  return (
    <div>
      <h2>{greeting}, {name}!</h2>
      <p>Today is {new Date().toDateString()}</p>
      <p>2 + 2 = {2 + 2}</p>
    </div>
  );
}`;

  const jsxAttributes = `// JSX uses camelCase for attributes
const element = (
  <input
    type="text"
    className="input-field"   // not class
    tabIndex={1}               // numbers in {}
    onClick={handleClick}      // event handlers
    placeholder="Enter name"
  />
);`;

  const jsxSelfClosing = `// Self-closing tags MUST end with />
const good = <img src="photo.jpg" alt="photo" />;
const good2 = <br />;
const good3 = <input type="text" />;

// HTML allows omitting /> but JSX does NOT
const bad = <img src="photo.jpg">;   // ❌ SyntaxError`;

  const jsxOneRoot = `// ✅ One root element (wrapped in a div)
return (
  <div>
    <h1>Title</h1>
    <p>Paragraph</p>
  </div>
);

// ✅ Or use a Fragment — renders no extra DOM node
return (
  <>
    <h1>Title</h1>
    <p>Paragraph</p>
  </>
);

// ❌ Two sibling roots — SyntaxError!
return (
  <h1>Title</h1>
  <p>Paragraph</p>
);`;

  const jsxConditional = `function StatusBadge({ isOnline }: { isOnline: boolean }) {
  return (
    <span>
      {isOnline ? (
        <span className="badge green">Online</span>
      ) : (
        <span className="badge red">Offline</span>
      )}
    </span>
  );
}`;

  const jsxList = `const fruits = ["Apple", "Banana", "Mango"];

function FruitList() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>   // key is required!
      ))}
    </ul>
  );
}`;

  const jsxStyleInline = `// Inline styles use a JS object with camelCase properties
function Card() {
  const styles = {
    backgroundColor: "#f0fdf4",
    padding: "16px",
    borderRadius: "12px",
    fontWeight: "bold",
  };

  return <div style={styles}>Styled card!</div>;
}`;

  const doCode = `// ✅ className (correct JSX attribute)
<div className="container">
  <img src="logo.png" alt="logo" />
  <input type="text" onChange={handleChange} />
</div>`;

  const dontCode = `// ❌ class (HTML attribute — won't work in JSX)
<div class="container">
  <img src="logo.png">          {/* missing /> */}
  <input type="text" onchange={handleChange} />
</div>`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What does JSX stand for?",
      options: [
        "Java Syntax Extension",
        "JavaScript XML",
        "JSON XML Extension",
        "JavaScript Extra",
      ],
      correctIndex: 1,
      explanation:
        "JSX stands for JavaScript XML. It lets you write HTML-like syntax inside JavaScript files.",
    },
    {
      question:
        "Which of the following is the correct way to add a CSS class in JSX?",
      options: [
        '<div class="box">',
        "<div style='box'>",
        '<div className="box">',
        '<div classList="box">',
      ],
      correctIndex: 2,
      explanation:
        'In JSX, you must use className instead of class because class is a reserved keyword in JavaScript.',
    },
    {
      question: "How do you embed a JavaScript expression inside JSX?",
      options: [
        "Using double quotes: \"expression\"",
        "Using double curly braces: {{ expression }}",
        "Using curly braces: { expression }",
        "Using angle brackets: <expression>",
      ],
      correctIndex: 2,
      explanation:
        "Single curly braces { } are used to embed any valid JavaScript expression directly inside JSX.",
    },
    {
      question: "What must every JSX element have if it has no children?",
      options: [
        "A closing tag like </br>",
        'A class attribute: class=""',
        "A self-closing slash: />",
        "Nothing special is needed",
      ],
      correctIndex: 2,
      explanation:
        "JSX requires self-closing tags to end with /> — for example <img /> or <input /> — unlike regular HTML.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── sticky top nav ──────────────────────────────────────────────── */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
        <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>
        {/* breadcrumb */}
        <span className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400 font-mono">
          React
          <ChevronRight className="w-3 h-3" />
          <span className="text-emerald-600 font-semibold">Intro to JSX</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-emerald-500 hover:bg-emerald-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* ── page body ───────────────────────────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* ── hero card ─────────────────────────────────────────────────── */}
        <div className="bg-gradient-to-br from-teal-50 to-emerald-50 border border-emerald-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-emerald-700 bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full mb-3 uppercase">
            Tutorial
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
            Intro to JSX
          </h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            JSX is a syntax extension for JavaScript that lets you write
            HTML-like code inside your JS files. It is the backbone of every
            React component you will ever build.
          </p>
          {/* what you'll learn chips */}
          <div className="flex flex-wrap gap-2">
            {[
              "What JSX is",
              "Expressions in JSX",
              "Attributes & camelCase",
              "Conditionals & Lists",
              "Fragments",
              "Common mistakes",
            ].map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium bg-white border border-emerald-200 text-emerald-700 px-2.5 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ── what is JSX ───────────────────────────────────────────────── */}
        <SectionHeading>What is JSX?</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          JSX stands for <strong>JavaScript XML</strong>. It allows you to
          write HTML-like syntax directly inside a <IC>.jsx</IC> or <IC>.tsx</IC>{" "}
          file. JSX is <em>not</em> valid JavaScript on its own — tools like{" "}
          <strong>Babel</strong> compile it into regular{" "}
          <IC>React.createElement()</IC> calls before the browser sees it.
        </p>

        <CodeBlock filename="App.jsx" code={basicJSX} />

        <Callout type="note">
          JSX looks like HTML but it is actually JavaScript. Every JSX element
          becomes a <IC>React.createElement()</IC> call under the hood.
        </Callout>

        {/* ── under the hood ────────────────────────────────────────────── */}
        <SectionHeading>JSX Under the Hood</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          When you write JSX, Babel transforms it into plain JavaScript before
          it runs. You never need to write <IC>React.createElement</IC>{" "}
          yourself — JSX is just a cleaner way to express the same thing.
        </p>

        <CodeBlock filename="App.jsx" code={jsxUnderHood} />

        <Callout type="tip">
          You do NOT need to import React in every file anymore (React 17+).
          The new JSX transform handles it automatically.
        </Callout>

        {/* ── JSX in a component ────────────────────────────────────────── */}
        <SectionHeading>JSX Inside a Component</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Every React component returns JSX. The JSX describes what the UI
          should look like. Wrap multi-line JSX in parentheses <IC>()</IC> to
          avoid automatic semicolon insertion issues.
        </p>

        <CodeBlock filename="App.jsx" code={jsxInComponent} />

        {/* ── expressions ───────────────────────────────────────────────── */}
        <SectionHeading>Embedding JavaScript Expressions</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Use single curly braces <IC>{"{ }"}</IC> to embed <em>any valid
          JavaScript expression</em> inside JSX — variables, ternaries, function
          calls, arithmetic, and more.
        </p>

        <CodeBlock filename="Greeting.jsx" code={jsxExpressions} />

        <Callout type="warning">
          You can only embed <strong>expressions</strong> (things that produce a
          value) inside <IC>{"{ }"}</IC>. Statements like <IC>if</IC>,{" "}
          <IC>for</IC>, or <IC>while</IC> are NOT allowed directly inside JSX.
          Use a ternary or move the logic above the <IC>return</IC>.
        </Callout>

        {/* ── attributes ────────────────────────────────────────────────── */}
        <SectionHeading>JSX Attributes & camelCase</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          JSX attributes look like HTML attributes but follow{" "}
          <strong>camelCase</strong> naming because they map to JavaScript DOM
          properties — not HTML strings.
        </p>

        <ComparisonTable
          headers={["HTML Attribute", "JSX Attribute", "Why it changed"]}
          rows={[
            ["class", "className", "class is a reserved JS keyword"],
            ["for", "htmlFor", "for is a reserved JS keyword"],
            ["tabindex", "tabIndex", "camelCase DOM property name"],
            ["onclick", "onClick", "camelCase event handler"],
            ["onchange", "onChange", "camelCase event handler"],
            ["stroke-width", "strokeWidth", "Hyphenated → camelCase"],
          ]}
        />

        <CodeBlock filename="Form.jsx" code={jsxAttributes} />

        {/* ── self-closing ──────────────────────────────────────────────── */}
        <SectionHeading>Self-Closing Tags</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          In HTML, void elements like <IC>&lt;img&gt;</IC>,{" "}
          <IC>&lt;input&gt;</IC>, and <IC>&lt;br&gt;</IC> do not need a closing
          tag. In JSX, <strong>every tag must be explicitly closed</strong> —
          either with a separate closing tag or a self-closing slash.
        </p>

        <CodeBlock filename="Elements.jsx" code={jsxSelfClosing} />

        {/* ── one root element ──────────────────────────────────────────── */}
        <SectionHeading>One Root Element Rule</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          A JSX expression must have exactly <strong>one root element</strong>.
          If you need to return multiple elements side-by-side without adding an
          extra DOM node, wrap them in a <strong>Fragment</strong> — written as{" "}
          <IC>&lt;&gt;…&lt;/&gt;</IC>.
        </p>

        <CodeBlock filename="App.jsx" code={jsxOneRoot} />

        <Callout type="tip">
          Fragments are great for table rows or list items where adding an extra{" "}
          <IC>&lt;div&gt;</IC> would break the HTML structure.
        </Callout>

        {/* ── conditional rendering ─────────────────────────────────────── */}
        <SectionHeading>Conditional Rendering in JSX</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Use the <strong>ternary operator</strong> <IC>condition ? a : b</IC>{" "}
          for if-else inside JSX, or the <strong>short-circuit</strong>{" "}
          <IC>condition && element</IC> pattern to render something only when a
          condition is true.
        </p>

        <CodeBlock filename="StatusBadge.jsx" code={jsxConditional} />

        {/* ── lists ─────────────────────────────────────────────────────── */}
        <SectionHeading>Rendering Lists</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Use <IC>.map()</IC> to turn an array into JSX elements. Each item{" "}
          <strong>must have a unique <IC>key</IC> prop</strong> so React can
          efficiently update the list when it changes.
        </p>

        <CodeBlock filename="FruitList.jsx" code={jsxList} />

        <Callout type="warning">
          Never use the array <IC>index</IC> as a key if the list can be
          reordered or filtered — use a stable unique ID from your data instead.
        </Callout>

        {/* ── inline styles ─────────────────────────────────────────────── */}
        <SectionHeading>Inline Styles in JSX</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Inline styles in JSX are written as a <strong>JavaScript object</strong>{" "}
          with camelCase property names, not a CSS string. Pass the object to the{" "}
          <IC>style</IC> prop using double curly braces{" "}
          <IC>{"style={{ ... }}"}</IC> — the outer braces are JSX expression
          syntax, the inner braces are the object literal.
        </p>

        <CodeBlock filename="Card.jsx" code={jsxStyleInline} />

        {/* ── DO / DON'T ────────────────────────────────────────────────── */}
        <SectionHeading>Common Mistakes</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-1">
          These are the most frequent JSX errors beginners make. Compare the
          correct and incorrect versions side-by-side:
        </p>

        <DoDont doCode={doCode} dontCode={dontCode} />

        {/* ── quick reference ───────────────────────────────────────────── */}
        <SectionHeading>Quick Reference</SectionHeading>

        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">JSX Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["{ expression }", "Embed any JS expression"],
              ["className", "Use instead of HTML class"],
              ["htmlFor", "Use instead of HTML for"],
              ["/>", "Self-close every tag"],
              ["<>…</>", "Fragment — no extra DOM node"],
              [".map() + key", "Render lists"],
              ["style={{ }}", "Inline styles as JS object"],
              ["condition && <El>", "Render only when true"],
              ["a ? b : c", "Ternary for if/else rendering"],
            ].map(([code, desc]) => (
              <li
                key={code}
                className="flex items-center gap-4 px-5 py-3 text-sm hover:bg-gray-50 transition-colors"
              >
                <IC>{code}</IC>
                <span className="text-gray-600">{desc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── quiz ──────────────────────────────────────────────────────── */}
        <SectionHeading>Test Your Knowledge</SectionHeading>
        <p className="text-gray-600 text-[15px] mb-1">
          Answer these questions to check how well you understand JSX. Select an
          option and hit <strong>Check Answer</strong>.
        </p>

        <QuizWidget questions={quizQuestions} />

        {/* ── next steps ────────────────────────────────────────────────── */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          Now that you understand JSX, you're ready to explore how React
          components are structured — including how props and state make your UI
          dynamic and interactive.
        </p>

        <div className="bg-gradient-to-br from-gray-50 to-emerald-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">
            Up next in this series:
          </p>
          <div className="space-y-2">
            {[
              ["Component Structure", "Learn how to break UI into reusable pieces"],
              ["Props and State", "Pass data into components and handle changes"],
              ["React Elements", "Understand the building blocks of React UI"],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-emerald-200 hover:shadow-md transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── bottom nav ────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between mt-12">
          <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 px-4 py-2 rounded-lg transition-colors shadow-sm">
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

export default ReactJSXPage;