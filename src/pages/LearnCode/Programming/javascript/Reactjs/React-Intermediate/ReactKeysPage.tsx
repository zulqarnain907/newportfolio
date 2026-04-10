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
  Key,
  RefreshCw,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// PRIMITIVES
// ─────────────────────────────────────────────────────────────────────────────
const CopyButton: React.FC<{ code: string }> = ({ code }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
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
    <span className="w-1 h-6 rounded-full bg-indigo-500 flex-shrink-0" />
    {children}
  </h2>
);

type CalloutType = "note" | "tip" | "warning";
const Callout: React.FC<{ type: CalloutType; children: React.ReactNode }> = ({ type, children }) => {
  const map = {
    note:    { bg: "bg-blue-50",   border: "border-blue-200",   text: "text-blue-800",   icon: <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />,           label: "Note" },
    tip:     { bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-800", icon: <Lightbulb className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />,    label: "Tip" },
    warning: { bg: "bg-amber-50",  border: "border-amber-200",  text: "text-amber-800",  icon: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />, label: "Warning" },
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
  <code className="bg-gray-100 text-gray-800 text-[13px] font-mono px-1.5 py-0.5 rounded-md border border-gray-200">{children}</code>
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
          {headers.map((h) => <th key={h} className="px-4 py-3 text-left font-semibold text-gray-700">{h}</th>)}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {rows.map((row, i) => (
          <tr key={i} className="hover:bg-gray-50 transition-colors">
            {row.map((cell, j) => (
              <td key={j} className={`px-4 py-3 text-gray-700 ${j === 0 ? "font-mono text-xs text-indigo-600 font-semibold" : ""}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: INDEX VS ID KEY BUG DEMO
// ─────────────────────────────────────────────────────────────────────────────
const KeyBugDemo: React.FC = () => {
  const initialItems = [
    { id: "a1", name: "Alice" },
    { id: "b2", name: "Bob" },
    { id: "c3", name: "Carol" },
  ];

  const [indexItems, setIndexItems]   = useState(initialItems);
  const [idItems, setIdItems]         = useState(initialItems);
  const [indexInputs, setIndexInputs] = useState<Record<number, string>>({});
  const [idInputs, setIdInputs]       = useState<Record<string, string>>({});

  const addToFront = (
    setter: React.Dispatch<React.SetStateAction<typeof initialItems>>
  ) => {
    setter((prev) => [{ id: `new-${Date.now()}`, name: "New Person" }, ...prev]);
  };

  const removeFirst = (
    setter: React.Dispatch<React.SetStateAction<typeof initialItems>>
  ) => {
    setter((prev) => prev.slice(1));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <Key className="w-4 h-4 text-indigo-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: Index Key vs ID Key — Spot the Bug</span>
      </div>
      <div className="p-5">
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
          Type something in the inputs below. Then click <strong>"Add to Front"</strong> or{" "}
          <strong>"Remove First"</strong> and watch what happens to the text you typed.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Index keys — buggy */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold px-2 py-1 rounded-full bg-red-100 text-red-700 border border-red-200">❌ key=index (buggy)</span>
            </div>
            <div className="flex gap-2 mb-3">
              <button onClick={() => addToFront(setIndexItems)}
                className="flex-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 transition-colors">
                + Add to Front
              </button>
              <button onClick={() => removeFirst(setIndexItems)}
                className="flex-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 transition-colors">
                Remove First
              </button>
            </div>
            <div className="space-y-2">
              {indexItems.map((item, index) => (
                <div key={index} className="flex items-center gap-2 bg-gray-50 rounded-lg p-2 border border-gray-200">
                  <span className="text-xs font-mono text-gray-400 w-5">#{index}</span>
                  <span className="text-sm font-medium text-gray-700 w-20 flex-shrink-0">{item.name}</span>
                  <input
                    value={indexInputs[index] ?? ""}
                    onChange={(e) => setIndexInputs({ ...indexInputs, [index]: e.target.value })}
                    placeholder="Type here..."
                    className="flex-1 text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ID keys — correct */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-100 text-green-700 border border-green-200">✅ key=id (correct)</span>
            </div>
            <div className="flex gap-2 mb-3">
              <button onClick={() => addToFront(setIdItems)}
                className="flex-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 transition-colors">
                + Add to Front
              </button>
              <button onClick={() => removeFirst(setIdItems)}
                className="flex-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 transition-colors">
                Remove First
              </button>
            </div>
            <div className="space-y-2">
              {idItems.map((item) => (
                <div key={item.id} className="flex items-center gap-2 bg-gray-50 rounded-lg p-2 border border-gray-200">
                  <span className="text-xs font-mono text-gray-400 w-5 truncate">{item.id.slice(0, 2)}</span>
                  <span className="text-sm font-medium text-gray-700 w-20 flex-shrink-0">{item.name}</span>
                  <input
                    value={idInputs[item.id] ?? ""}
                    onChange={(e) => setIdInputs({ ...idInputs, [item.id]: e.target.value })}
                    placeholder="Type here..."
                    className="flex-1 text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3">
          <p className="text-xs text-indigo-800 leading-relaxed">
            <span className="font-bold">What to observe: </span>
            With index keys, typed text "sticks" to the position (index 0, 1, 2) not the person.
            Add a new item to the front and the text shifts down incorrectly. With ID keys, typed
            text follows its person correctly because React matches by stable ID.
          </p>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: HOW REACT RECONCILES — VISUAL DIFF
// ─────────────────────────────────────────────────────────────────────────────
const ReconciliationDemo: React.FC = () => {
  const [scenario, setScenario] = useState<"add-end" | "add-start" | "reorder">("add-end");

  const scenarios = {
    "add-end": {
      label: "Add to End",
      before: [{ key: "a", label: "Alice" }, { key: "b", label: "Bob" }],
      after:  [{ key: "a", label: "Alice" }, { key: "b", label: "Bob" }, { key: "c", label: "Carol" }],
      desc: "React matches existing keys a and b — only creates new node for c. ✅ Efficient.",
    },
    "add-start": {
      label: "Add to Start",
      before: [{ key: "a", label: "Alice" }, { key: "b", label: "Bob" }],
      after:  [{ key: "c", label: "Carol" }, { key: "a", label: "Alice" }, { key: "b", label: "Bob" }],
      desc: "React matches keys a and b — moves them, only creates new node for c. ✅ Efficient with stable keys.",
    },
    "reorder": {
      label: "Reorder Items",
      before: [{ key: "a", label: "Alice" }, { key: "b", label: "Bob" }, { key: "c", label: "Carol" }],
      after:  [{ key: "c", label: "Carol" }, { key: "a", label: "Alice" }, { key: "b", label: "Bob" }],
      desc: "All three keys exist in both lists — React reorders DOM nodes, no recreation needed. ✅ Very efficient.",
    },
  };

  const s = scenarios[scenario];
  const afterKeys = new Set(s.after.map((i) => i.key));
  const beforeKeys = new Set(s.before.map((i) => i.key));

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <RefreshCw className="w-4 h-4 text-indigo-500" />
        <span className="text-sm font-bold text-gray-800">Interactive: How React Reconciles with Keys</span>
      </div>
      <div className="p-5">
        {/* scenario selector */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {(Object.keys(scenarios) as (keyof typeof scenarios)[]).map((key) => (
            <button key={key} onClick={() => setScenario(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border-2 transition-all ${scenario === key ? "bg-indigo-500 text-white border-indigo-500 shadow-sm" : "bg-white border-gray-200 text-gray-600 hover:border-indigo-300"}`}>
              {scenarios[key].label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* before */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Before</p>
            <div className="space-y-1.5">
              {s.before.map((item) => (
                <div key={item.key} className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-all ${afterKeys.has(item.key) ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-700 line-through"}`}>
                  <span className="font-mono text-xs opacity-60">key="{item.key}"</span>
                  <span>{item.label}</span>
                  {!afterKeys.has(item.key) && <span className="ml-auto text-xs font-bold text-red-500">removed</span>}
                </div>
              ))}
            </div>
          </div>

          {/* after */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">After</p>
            <div className="space-y-1.5">
              {s.after.map((item) => (
                <div key={item.key} className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-all ${beforeKeys.has(item.key) ? "bg-green-50 border-green-200 text-green-800" : "bg-blue-50 border-blue-200 text-blue-800"}`}>
                  <span className="font-mono text-xs opacity-60">key="{item.key}"</span>
                  <span>{item.label}</span>
                  {!beforeKeys.has(item.key) && <span className="ml-auto text-xs font-bold text-blue-500">new ✨</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* explanation */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3">
          <p className="text-sm text-indigo-800 leading-relaxed">{s.desc}</p>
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
                <span className="text-indigo-600 font-bold mr-2">Q{qIdx + 1}.</span>{q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls = "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all ";
                if (!isRevealed) cls += selected[qIdx] === oIdx ? "border-indigo-400 bg-indigo-50 text-indigo-800 font-medium" : "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-gray-700";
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
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${selected[qIdx] !== null ? "bg-indigo-500 hover:bg-indigo-600 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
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
const ReactKeysPage: React.FC = () => {

  const basicKey = `// Every item in a .map() needs a key prop
function FruitList() {
  const fruits = ["Apple", "Banana", "Mango"];

  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
        //  ↑ key tells React which DOM node belongs to which item
      ))}
    </ul>
  );
}`;

  const keyWithObjects = `const users = [
  { id: 101, name: "Sara" },
  { id: 102, name: "Ali"  },
  { id: 103, name: "Riya" },
];

function UserList() {
  return (
    <ul>
      {users.map((user) => (
        // ✅ Use a stable unique ID from your data
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}`;

  const whyNotIndex = `// ── BEFORE: items = ["Alice", "Bob", "Carol"]
// React's internal map:
//   key=0 → Alice
//   key=1 → Bob
//   key=2 → Carol

// ── AFTER: Remove "Alice" → items = ["Bob", "Carol"]
// React sees:
//   key=0 → Bob    (was Alice — React thinks Bob's node changed)
//   key=1 → Carol  (was Bob  — React thinks Carol's node changed)
//   key=2 → (gone)

// React destroys and recreates nodes unnecessarily.
// Any state (like typed text) in those nodes is LOST.

// ── With stable IDs ───────────────────────────────────
//   key="id-2" → Bob    (same node, just moved up)
//   key="id-3" → Carol  (same node, just moved up)
//   key="id-1" → (removed)   ← only this node is destroyed`;

  const indexKeyRules = `// ✅ Safe to use index when ALL THREE conditions are met:

// 1. The list is static — items are NEVER reordered
// 2. Items are NEVER added or removed from the middle
// 3. List items have NO local state (no inputs, checkboxes, animations)

// Example of a safe static list:
const tabs = ["Overview", "Details", "Reviews"];
tabs.map((tab, i) => <TabButton key={i} label={tab} />)

// ❌ NOT safe — items can be reordered or removed:
const [todos, setTodos] = useState(["Buy milk", "Walk dog"]);
todos.map((todo, i) => <TodoItem key={i} text={todo} />)
// If user deletes "Buy milk", "Walk dog" gets key=0 → state bug!`;

  const generatingKeys = `// ── Option 1: Database / API ID (best)
users.map((user) => <UserCard key={user.id} />)

// ── Option 2: Slug or unique string field
posts.map((post) => <PostCard key={post.slug} />)

// ── Option 3: Composite key (combine fields for uniqueness)
orderItems.map((item) => (
  <OrderItem key={\`\${item.orderId}-\${item.productId}\`} item={item} />
))

// ── Option 4: UUID when creating new items (client-side)
import { v4 as uuidv4 } from 'uuid';

const addItem = () => {
  setItems((prev) => [...prev, { id: uuidv4(), name: "New Item" }]);
};
// Now each new item gets a stable unique key immediately

// ── ❌ Anti-pattern: Math.random() as key
items.map((item) => (
  <li key={Math.random()}>{item}</li>  // new key every render = full re-mount!
))`;

  const keyOnComponent = `// key goes on the outermost element returned by .map()
// NOT inside the child component

// ✅ Correct — key on the component tag in the parent
function TodoList({ todos }) {
  return (
    <div>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
        // key is on <TodoItem> here in the parent, NOT inside TodoItem
      ))}
    </div>
  );
}

// ✅ Also correct — key on a plain element
todos.map((todo) => (
  <li key={todo.id}>
    <span>{todo.title}</span>
  </li>
))

// ❌ Wrong — key inside the child component definition
function TodoItem({ todo }) {
  return (
    // You CANNOT access key as a prop inside the component
    <li key={todo.id}>{todo.title}</li>  // key here does nothing!
  );
}`;

  const keyForReset = `// Advanced: using key to FORCE a component to fully reset

// This is useful when you want a component to unmount and
// remount fresh when a critical piece of data changes.

function ProfileEditor({ userId }: { userId: number }) {
  return (
    // When userId changes, React destroys the old form
    // and creates a completely fresh one — state is reset
    <UserForm key={userId} userId={userId} />
  );
}

// Without key, React would re-render UserForm and try to
// update it in place — the old form values might linger.

// Another example: reset a video player when the src changes
<VideoPlayer key={videoId} src={videoUrl} />`;

  const keyInFragment = `// When mapping to a Fragment, key goes on the Fragment
// Use React.Fragment explicitly (not <>) since <> can't take props

import { Fragment } from 'react';

function DefinitionList({ items }) {
  return (
    <dl>
      {items.map((item) => (
        // key on Fragment — not on <dt> or <dd>
        <Fragment key={item.id}>
          <dt>{item.term}</dt>
          <dd>{item.definition}</dd>
        </Fragment>
      ))}
    </dl>
  );
}`;

  const doCode = `// ✅ Use stable database IDs
items.map((item) => (
  <Card key={item.id} item={item} />
))

// ✅ Use composite key when no single unique field exists
rows.map((row) => (
  <Row key={\`\${row.userId}-\${row.productId}\`} row={row} />
))

// ✅ Use key on Fragment when returning multiple elements
items.map((item) => (
  <Fragment key={item.id}>
    <dt>{item.term}</dt>
    <dd>{item.desc}</dd>
  </Fragment>
))

// ✅ Use key to intentionally reset component state
<Form key={selectedUserId} userId={selectedUserId} />`;

  const dontCode = `// ❌ Never use Math.random() — new key every render!
items.map((item) => (
  <Card key={Math.random()} item={item} />
))

// ❌ Don't use index for dynamic lists
items.map((item, i) => (
  <Card key={i} item={item} />   // breaks on reorder/delete
))

// ❌ Don't try to read key as a prop inside the component
function Card({ key, item }) {   // key is NOT passed as prop!
  console.log(key);              // always undefined
}

// ❌ Don't put key inside the child — put it in the parent's map
function Card({ item }) {
  return <li key={item.id}>...</li>;  // does nothing here
}`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What is the primary purpose of the key prop in React lists?",
      options: [
        "To add a CSS class to the element",
        "To help React identify which items changed, were added, or removed during re-renders",
        "To give the element a unique HTML id attribute",
        "To prevent the component from re-rendering",
      ],
      correctIndex: 1,
      explanation: "The key prop is React's way of tracking list items across renders. It tells React which DOM node corresponds to which data item, enabling efficient updates without recreating everything.",
    },
    {
      question: "Why is using array index as key dangerous for dynamic lists?",
      options: [
        "Indexes are not valid JavaScript values",
        "React doesn't accept numbers as keys",
        "When items are reordered or removed, indexes shift — React mismatches nodes and loses component state",
        "Using index makes the list render slower",
      ],
      correctIndex: 2,
      explanation: "When items are deleted or reordered, all indexes after the change shift. React thinks different items are at each position and wrongly reuses DOM nodes, causing state (like typed inputs) to appear on the wrong items.",
    },
    {
      question: "Where exactly should the key prop be placed?",
      options: [
        "Inside the child component's return statement",
        "On the outermost element in the .map() call in the parent",
        "On every element inside the list item",
        "In the child component's props interface",
      ],
      correctIndex: 1,
      explanation: "The key prop must be on the outermost element returned by .map() in the parent — not inside the child component. React manages keys at the parent level and the child cannot access key as a prop.",
    },
    {
      question: "How can you use key to intentionally reset a component's state?",
      options: [
        "Set key to null to clear state",
        "Change the key value — React will unmount the old instance and mount a fresh one",
        "Set key to undefined",
        "Use key={0} to reset to initial state",
      ],
      correctIndex: 1,
      explanation: "When a key changes, React treats it as a completely different component — it unmounts the old one (losing all state) and mounts a fresh new one. This is useful for resetting forms or players when switching between items.",
    },
    {
      question: "What should you use as a key when your data has no unique ID?",
      options: [
        "Math.random()",
        "The item's index in the array",
        "A composite key combining two or more fields that together are unique, or generate a UUID when the item is created",
        "The item's name or label",
      ],
      correctIndex: 2,
      explanation: "A composite key like `${userId}-${productId}` combines fields that together are unique. Alternatively generate a stable UUID (with uuid library) when creating items. Math.random() is wrong — it creates a new key every render causing full remounts.",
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
          <span className="text-indigo-600 font-semibold">React Keys</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next<ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* hero */}
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-indigo-700 bg-indigo-100 border border-indigo-200 px-3 py-1 rounded-full mb-3 uppercase">Tutorial</span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">React Keys</h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            The <IC>key</IC> prop is one of React's most misunderstood concepts. Understanding
            keys — why they exist, how React uses them internally, and what happens when
            you get them wrong — makes you a significantly better React developer.
          </p>
          <div className="flex flex-wrap gap-2">
            {["What is key?", "Why Not Index?", "Reconciliation", "Stable IDs", "Composite Keys", "Key to Reset State", "Fragments + Key"].map((tag) => (
              <span key={tag} className="text-xs font-medium bg-white border border-indigo-200 text-indigo-700 px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        {/* what is key */}
        <SectionHeading>What is the key Prop?</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The <IC>key</IC> prop is a special attribute that tells React how to match
          list items between renders. When your list changes — items are added, removed,
          or reordered — React uses keys to figure out the <em>minimum</em> number of DOM
          changes needed. Without keys, React falls back to a slow, error-prone comparison.
        </p>

        <CodeBlock filename="FruitList.jsx" code={basicKey} />

        <Callout type="note">
          <IC>key</IC> is not a regular prop — you cannot access it inside the component
          as <IC>props.key</IC>. It is purely for React's internal use. If you need the
          ID inside the component, pass it as a separate prop too.
        </Callout>

        {/* key with objects */}
        <SectionHeading>Using Unique IDs as Keys</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The best key is a <strong>stable, unique ID</strong> that comes from your data —
          usually a database primary key. This gives React a permanent identity for each
          item that doesn't change when the array is reordered or filtered.
        </p>

        <CodeBlock filename="UserList.jsx" code={keyWithObjects} />

        {/* reconciliation visual */}
        <SectionHeading>How React Uses Keys — Reconciliation</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          React's reconciliation algorithm compares the <em>previous</em> list to the{" "}
          <em>new</em> list using keys. With stable keys, React moves existing DOM nodes
          instead of destroying and recreating them — preserving state and improving
          performance. Use the demo below to see it in action:
        </p>

        <ReconciliationDemo />

        {/* why not index */}
        <SectionHeading>Why Array Index is a Dangerous Key</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          When you use the array index as a key, React maps positions to nodes — not
          data items to nodes. As soon as items shift positions (by deletion, insertion,
          or sorting), React misidentifies which node belongs to which item and produces
          incorrect output.
        </p>

        <CodeBlock filename="why-not-index.js" code={whyNotIndex} />

        {/* interactive bug demo */}
        <KeyBugDemo />

        {/* index rules */}
        <SectionHeading>When Index Keys Are Acceptable</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Index keys are not always wrong. There is a narrow scenario where they are safe —
          but all three conditions must be true simultaneously:
        </p>

        <CodeBlock filename="index-key-rules.js" code={indexKeyRules} />

        <ComparisonTable
          headers={["Scenario", "Index key safe?", "Why"]}
          rows={[
            ["Static navigation tabs", "✅ Yes", "Never reordered, no local state"],
            ["Todo list (add/delete)", "❌ No", "Items added/removed from middle"],
            ["Sortable table rows", "❌ No", "Items reorder when user clicks sort"],
            ["Read-only static list", "✅ Yes", "No mutations, no item state"],
            ["List with input fields", "❌ No", "Input state attached to wrong item after reorder"],
            ["Paginated results (full replace)", "⚠️ Sometimes", "Only if entire list replaces — not filtered"],
          ]}
        />

        {/* generating keys */}
        <SectionHeading>How to Generate Good Keys</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          When your data doesn't have a convenient unique ID, here are proven strategies
          for creating stable keys — from composite keys to UUID generation:
        </p>

        <CodeBlock filename="key-strategies.ts" code={generatingKeys} />

        <Callout type="warning">
          Never use <IC>Math.random()</IC> as a key. It generates a new value on every
          render, so React treats every item as a completely new component and fully
          remounts the entire list — destroying all state and performing far more DOM
          work than necessary.
        </Callout>

        {/* where to put key */}
        <SectionHeading>Where to Put the key Prop</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The <IC>key</IC> prop belongs on the <strong>outermost element</strong> inside
          the <IC>.map()</IC> call — in the <em>parent</em> component, not inside the
          child component's render. A common mistake is placing it inside the child, where
          it has no effect.
        </p>

        <CodeBlock filename="key-placement.jsx" code={keyOnComponent} />

        {/* key to reset */}
        <SectionHeading>Advanced: Using key to Reset Component State</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Here's a powerful pattern most beginners don't know: you can deliberately change
          a component's <IC>key</IC> to <strong>force it to fully reset</strong>. When a
          key changes, React unmounts the old instance and mounts a completely fresh one —
          all state is cleared. This is cleaner than manually resetting every piece of state.
        </p>

        <CodeBlock filename="KeyReset.tsx" code={keyForReset} />

        <Callout type="tip">
          This pattern is incredibly useful for forms. Instead of writing <IC>useEffect</IC>{" "}
          logic to reset all fields when a user changes, just pass <IC>key={`{userId}`}</IC>{" "}
          to your form component — it will remount fresh automatically.
        </Callout>

        {/* fragment key */}
        <SectionHeading>Keys on Fragments</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          When each list item renders multiple sibling elements (like a <IC>&lt;dt&gt;</IC>{" "}
          and <IC>&lt;dd&gt;</IC> pair), wrap them in a Fragment and put the key on the
          Fragment. You must use the explicit <IC>{"<Fragment>"}</IC> syntax — the
          shorthand <IC>&lt;&gt;</IC> doesn't accept props.
        </p>

        <CodeBlock filename="DefinitionList.tsx" code={keyInFragment} />

        {/* do / don't */}
        <SectionHeading>Common Mistakes</SectionHeading>
        <DoDont doCode={doCode} dontCode={dontCode} />

        {/* quick reference */}
        <SectionHeading>Quick Reference</SectionHeading>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">React Keys Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["key={item.id}", "Best practice — stable unique ID from data"],
              ["key={`${a}-${b}`}", "Composite key when no single unique field exists"],
              ["key={uuidv4()}", "Generate stable UUID when creating new items (store in state/data)"],
              ["key={index}", "Only for truly static lists with no state and no mutations"],
              ["key={Math.random()}", "❌ Never — recreates every item on every render"],
              ["<Fragment key={id}>", "Key on Fragment when each item renders sibling elements"],
              ["<Form key={userId}>", "Change key to intentionally reset component state"],
              ["props.key", "❌ Not accessible — pass id as separate prop if needed inside child"],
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
          5 questions on React Keys — including tricky edge cases.
        </p>
        <QuizWidget questions={quizQuestions} />

        {/* next steps */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          You now have a deep understanding of keys. The next topics build on lists
          and rendering — learn how to conditionally show or hide elements in React.
        </p>
        <div className="bg-gradient-to-br from-gray-50 to-indigo-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">Up next in this series:</p>
          <div className="space-y-2">
            {[
              ["React Conditionals", "if/else, ternary, &&, and switch patterns for conditional rendering"],
              ["React Forms", "Controlled inputs, form submission, and validation patterns"],
              ["React Events", "onClick, onChange, and the full event system in React"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all cursor-pointer">
                <ChevronRight className="w-4 h-4 text-indigo-400 flex-shrink-0" />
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
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next<ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReactKeysPage;