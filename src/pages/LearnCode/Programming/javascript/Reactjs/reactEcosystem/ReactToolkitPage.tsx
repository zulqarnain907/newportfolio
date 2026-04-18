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
  Layers,
  Zap,
  Package,
  GitBranch,
  Terminal,
  Settings,
  ArrowRight,
  CheckCircle,
  XCircle,
  RotateCcw,
  PlusCircle,
  Trash2,
  Edit3,
} from "lucide-react";

// ─── Code Block ────────────────────────────────────────────────────────────
function CodeBlock({
  code,
  language = "jsx",
  filename,
}: {
  code: string;
  language?: string;
  filename?: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const highlight = (src: string) =>
    src
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/(\/\/.*)/g, '<span class="text-green-400">$1</span>')
      .replace(
        /(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g,
        '<span class="text-amber-300">$&</span>'
      )
      .replace(
        /\b(import|export|default|from|return|const|let|var|function|async|await|if|else|switch|case|break|true|false|null|undefined|new|class|extends|type|interface|typeof|keyof|createSlice|configureStore|createAsyncThunk|createEntityAdapter|createSelector|createReducer|createAction|nanoid|PayloadAction|EntityState|useSelector|useDispatch|Provider|initialState|reducers|extraReducers|builder|addCase|addMatcher|addDefaultCase|fulfilled|pending|rejected|state|action|payload|entities|ids|selectAll|selectById|selectIds|selectTotal|getInitialState|upsertOne|addOne|addMany|removeOne|removeMany|updateOne|setAll)\b/g,
        '<span class="text-teal-300 font-semibold">$1</span>'
      )
      .replace(
        /(&lt;\/?[A-Za-z][A-Za-z0-9.]*)/g,
        '<span class="text-sky-300">$1</span>'
      );

  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl my-5">
      {/* Header */}
      <div className="bg-slate-800 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-400" />
          <span className="w-3 h-3 rounded-full bg-green-400" />
          {filename ? (
            <span className="ml-3 text-slate-400 text-xs font-mono flex items-center gap-1.5">
              <span className="text-teal-400">📄</span> {filename}
            </span>
          ) : (
            <span className="ml-3 text-slate-400 text-xs font-mono uppercase tracking-widest">
              {language}
            </span>
          )}
        </div>
        <button
          onClick={copy}
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all duration-200 cursor-pointer
            ${copied
              ? "bg-green-500/20 border-green-500/40 text-green-400"
              : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
            }`}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code */}
      <div className="bg-slate-950 px-6 py-5 overflow-x-auto">
        <pre className="m-0 font-mono text-sm leading-7">
          <code
            className="text-slate-300"
            dangerouslySetInnerHTML={{ __html: highlight(code) }}
          />
        </pre>
      </div>

      {/* Footer */}
      <div className="bg-slate-900 border-t border-slate-700 px-4 py-2.5 flex justify-end">
        <button className="flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-teal-600 to-cyan-500 px-4 py-2 rounded-lg shadow-lg shadow-teal-900/40 hover:opacity-90 transition-opacity cursor-pointer">
          <Play size={12} fill="white" /> Try it Yourself »
        </button>
      </div>
    </div>
  );
}

// ─── Tip Box ───────────────────────────────────────────────────────────────
function TipBox({
  children,
  type = "info",
}: {
  children: React.ReactNode;
  type?: "info" | "warning" | "success" | "error";
}) {
  const map = {
    info:    { cls: "bg-sky-950/50 border-sky-500/30",       icon: <Info size={15} className="text-sky-400 shrink-0 mt-0.5" />,       label: "💡 Good to Know" },
    warning: { cls: "bg-amber-950/50 border-amber-500/30",   icon: <AlertCircle size={15} className="text-amber-400 shrink-0 mt-0.5" />, label: "⚠️ Watch Out" },
    success: { cls: "bg-teal-950/50 border-teal-500/30",     icon: <Check size={15} className="text-teal-400 shrink-0 mt-0.5" />,       label: "✅ Best Practice" },
    error:   { cls: "bg-rose-950/50 border-rose-500/30",     icon: <XCircle size={15} className="text-rose-400 shrink-0 mt-0.5" />,     label: "🚫 Common Mistake" },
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

// ─── Section Heading ───────────────────────────────────────────────────────
function SH({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-xl font-extrabold text-white mb-4 mt-2">
      <span className="w-1 h-6 bg-teal-400 rounded-full inline-block" />
      {icon && <span className="text-teal-400">{icon}</span>}
      {children}
    </h2>
  );
}


// ─── Feature Card ──────────────────────────────────────────────────────────
function FeatureCard({
  icon,
  title,
  desc,
  tag,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  tag: string;
}) {
  return (
    <div className="bg-slate-800/60 border border-teal-500/20 rounded-xl p-4 hover:-translate-y-0.5 transition-transform duration-200">
      <div className="flex items-start gap-3">
        <span className="w-9 h-9 rounded-lg bg-teal-500/15 text-teal-400 flex items-center justify-center shrink-0">
          {icon}
        </span>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="font-bold text-white text-sm">{title}</p>
            <span className="text-xs bg-teal-500/15 text-teal-400 border border-teal-500/25 px-2 py-0.5 rounded-full font-mono">
              {tag}
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Live Todo Demo (Simulates RTK createSlice + CRUD) ─────────────────────
function TodoDemo() {
  type Todo = { id: number; text: string; done: boolean };
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Learn Redux Toolkit basics", done: true },
    { id: 2, text: "Create my first slice", done: false },
    { id: 3, text: "Connect store to React", done: false },
  ]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [actionLog, setActionLog] = useState<{ action: string; color: string }[]>([]);
  let nextId = Math.max(0, ...todos.map((t) => t.id)) + 1;

  const log = (action: string, color: string) =>
    setActionLog((prev) => [{ action, color }, ...prev].slice(0, 6));

  const addTodo = () => {
    if (!input.trim()) return;
    const newTodo = { id: nextId++, text: input.trim(), done: false };
    setTodos((prev) => [...prev, newTodo]);
    log(`addTodo({ id: ${newTodo.id}, text: "${newTodo.text}" })`, "text-teal-300");
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
    const todo = todos.find((t) => t.id === id);
    log(`toggleTodo(${id}) → done: ${!todo?.done}`, "text-sky-300");
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    log(`deleteTodo(${id})`, "text-rose-300");
  };

  const saveEdit = (id: number) => {
    if (!editText.trim()) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: editText.trim() } : t))
    );
    log(`updateTodo({ id: ${id}, text: "${editText.trim()}" })`, "text-amber-300");
    setEditId(null);
    setEditText("");
  };

  const clearDone = () => {
    const count = todos.filter((t) => t.done).length;
    setTodos((prev) => prev.filter((t) => !t.done));
    log(`clearCompleted() — removed ${count} item(s)`, "text-slate-400");
  };

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle size={14} className="text-teal-400" />
          <span className="text-sm font-bold text-white">RTK-Style Todo App — Live Demo</span>
        </div>
        <span className="text-xs text-slate-500">
          {doneCount}/{todos.length} done
        </span>
      </div>

      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Left: Todo UI */}
        <div className="space-y-3">
          {/* Input */}
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              placeholder="Add a new task…"
              className="flex-1 px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-600 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
            />
            <button
              onClick={addTodo}
              className="px-3 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white transition-colors cursor-pointer shrink-0"
            >
              <PlusCircle size={18} />
            </button>
          </div>

          {/* Todo list */}
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {todos.length === 0 && (
              <p className="text-slate-500 text-xs text-center py-4 italic">
                No todos yet. Add one above!
              </p>
            )}
            {todos.map((todo) => (
              <div
                key={todo.id}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all duration-150
                  ${todo.done
                    ? "bg-teal-500/5 border-teal-500/20"
                    : "bg-slate-900/60 border-slate-700"
                  }`}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all cursor-pointer
                    ${todo.done
                      ? "bg-teal-500 border-teal-500"
                      : "border-slate-600 hover:border-teal-400"
                    }`}
                >
                  {todo.done && <Check size={11} className="text-white" />}
                </button>

                {editId === todo.id ? (
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveEdit(todo.id);
                      if (e.key === "Escape") setEditId(null);
                    }}
                    autoFocus
                    className="flex-1 bg-slate-800 border border-teal-400 rounded-lg px-2 py-0.5 text-xs text-white focus:outline-none"
                  />
                ) : (
                  <span
                    className={`flex-1 text-sm ${todo.done ? "line-through text-slate-500" : "text-slate-200"}`}
                  >
                    {todo.text}
                  </span>
                )}

                <div className="flex items-center gap-1 shrink-0">
                  {editId === todo.id ? (
                    <>
                      <button
                        onClick={() => saveEdit(todo.id)}
                        className="text-teal-400 hover:text-teal-300 cursor-pointer"
                      >
                        <Check size={14} />
                      </button>
                      <button
                        onClick={() => setEditId(null)}
                        className="text-slate-500 hover:text-slate-300 cursor-pointer"
                      >
                        <XCircle size={14} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditId(todo.id);
                          setEditText(todo.text);
                        }}
                        className="text-slate-500 hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                      >
                        <Trash2 size={13} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-slate-500">
              {todos.filter((t) => !t.done).length} remaining
            </span>
            {doneCount > 0 && (
              <button
                onClick={clearDone}
                className="text-xs text-slate-500 hover:text-rose-400 transition-colors cursor-pointer flex items-center gap-1"
              >
                <Trash2 size={11} /> Clear done
              </button>
            )}
          </div>
        </div>

        {/* Right: Action log */}
        <div className="bg-slate-950 rounded-xl p-4 border border-slate-700">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 font-bold">
            📋 Dispatched Actions
          </p>
          {actionLog.length === 0 ? (
            <p className="text-slate-600 text-xs italic">
              Interact with the todos to dispatch actions…
            </p>
          ) : (
            <div className="space-y-2">
              {actionLog.map((entry, i) => (
                <div
                  key={i}
                  className={`text-xs font-mono rounded-lg px-3 py-2 ${
                    i === 0
                      ? "bg-teal-500/10 border border-teal-500/20"
                      : "bg-slate-800/50 text-slate-500"
                  }`}
                >
                  {i === 0 && (
                    <span className="text-teal-500 font-bold text-xs mr-1">
                      LATEST
                    </span>
                  )}
                  <span className={i === 0 ? entry.color : "text-slate-500"}>
                    {entry.action}
                  </span>
                </div>
              ))}
            </div>
          )}
          <button
            onClick={() => setActionLog([])}
            className="mt-3 text-xs text-slate-600 hover:text-slate-400 transition-colors cursor-pointer flex items-center gap-1"
          >
            <RotateCcw size={10} /> Clear log
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── RTK vs Old Redux Comparison ──────────────────────────────────────────
function BeforeAfterComparison() {
  const [view, setView] = useState<"before" | "after">("before");

  const beforeCode = `// ❌ Old Redux — way too much boilerplate!

// 1. Manually define action types (strings — easy to typo)
const INCREMENT = "counter/INCREMENT";
const DECREMENT = "counter/DECREMENT";
const INCREMENT_BY_AMOUNT = "counter/INCREMENT_BY_AMOUNT";

// 2. Manually write action creators
function increment() {
  return { type: INCREMENT };
}
function decrement() {
  return { type: DECREMENT };
}
function incrementByAmount(amount) {
  return { type: INCREMENT_BY_AMOUNT, payload: amount };
}

// 3. Manually write reducer with switch/case
function counterReducer(state = { count: 0 }, action) {
  switch (action.type) {
    case INCREMENT:
      return { ...state, count: state.count + 1 }; // must spread!
    case DECREMENT:
      return { ...state, count: state.count - 1 };
    case INCREMENT_BY_AMOUNT:
      return { ...state, count: state.count + action.payload };
    default:
      return state;
  }
}

// 4. Manually create store
import { createStore } from "redux";
const store = createStore(counterReducer);`;

  const afterCode = `// ✅ Redux Toolkit — all of the above in ONE slice!
import { createSlice, configureStore } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 0 },
  reducers: {
    increment: (state) => { state.count += 1; },   // no spread needed!
    decrement: (state) => { state.count -= 1; },
    incrementByAmount: (state, action) => {
      state.count += action.payload;
    },
  },
});

// Actions auto-generated! No typos possible.
export const { increment, decrement, incrementByAmount } = counterSlice.actions;

// Store setup in one line
const store = configureStore({ reducer: { counter: counterSlice.reducer } });`;

  return (
    <div className="my-5">
      <div className="flex gap-2 mb-0">
        <button
          onClick={() => setView("before")}
          className={`flex-1 py-2.5 text-sm font-bold rounded-t-xl border-b-0 border transition-all cursor-pointer
            ${view === "before"
              ? "bg-rose-500/15 border-rose-500/30 text-rose-300"
              : "bg-slate-800/60 border-slate-700 text-slate-500 hover:text-slate-300"
            }`}
        >
          ❌ Old Redux (lots of code)
        </button>
        <button
          onClick={() => setView("after")}
          className={`flex-1 py-2.5 text-sm font-bold rounded-t-xl border-b-0 border transition-all cursor-pointer
            ${view === "after"
              ? "bg-teal-500/15 border-teal-500/30 text-teal-300"
              : "bg-slate-800/60 border-slate-700 text-slate-500 hover:text-slate-300"
            }`}
        >
          ✅ Redux Toolkit (much shorter)
        </button>
      </div>
      <div className="rounded-b-xl rounded-tr-xl overflow-hidden border border-slate-700">
        <div className="bg-slate-950 px-6 py-5 overflow-x-auto">
          <pre className="m-0 font-mono text-sm leading-7">
            <code
              className="text-slate-300"
              dangerouslySetInnerHTML={{
                __html: (view === "before" ? beforeCode : afterCode)
                  .replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;")
                  .replace(/(\/\/.*)/g, '<span class="text-green-400">$1</span>')
                  .replace(/(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g, '<span class="text-amber-300">$&</span>')
                  .replace(
                    /\b(import|export|const|function|return|switch|case|default|createSlice|configureStore|state|action)\b/g,
                    '<span class="text-teal-300 font-semibold">$1</span>'
                  ),
              }}
            />
          </pre>
        </div>
      </div>
      {view === "after" && (
        <p className="text-xs text-center text-teal-400 mt-3 font-semibold">
          🎉 Same functionality. About 60% less code. Zero chance of action type typos.
        </p>
      )}
    </div>
  );
}

// ─── Entity Adapter Visualizer ─────────────────────────────────────────────
function EntityAdapterViz() {
  type User = { id: number; name: string; role: string };
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Alice", role: "Admin" },
    { id: 2, name: "Bob", role: "Editor" },
    { id: 3, name: "Charlie", role: "Viewer" },
  ]);
  const [nextId, setNextId] = useState(4);

  const addUser = () => {
    const names = ["Diana", "Ethan", "Fiona", "George"];
    const roles = ["Admin", "Editor", "Viewer"];
    const newUser = {
      id: nextId,
      name: names[Math.floor(Math.random() * names.length)],
      role: roles[Math.floor(Math.random() * roles.length)],
    };
    setUsers((prev) => [...prev, newUser]);
    setNextId((n) => n + 1);
  };

  const removeUser = (id: number) => setUsers((prev) => prev.filter((u) => u.id !== id));

  // Show normalized structure
  const normalized = {
    ids: users.map((u) => u.id),
    entities: Object.fromEntries(users.map((u) => [u.id, u])),
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700 flex items-center justify-between">
        <span className="text-sm font-bold text-white">
          🗂️ createEntityAdapter — Normalized State Visualizer
        </span>
        <button
          onClick={addUser}
          className="flex items-center gap-1.5 text-xs font-bold text-white bg-teal-600 hover:bg-teal-500 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <PlusCircle size={12} /> Add User
        </button>
      </div>

      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* User cards */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Users (click ✕ to remove)
          </p>
          {users.map((u) => (
            <div
              key={u.id}
              className="flex items-center gap-3 bg-slate-900/60 border border-slate-700 rounded-xl px-3 py-2.5"
            >
              <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-400 text-xs font-bold flex items-center justify-center shrink-0">
                {u.id}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{u.name}</p>
                <p className="text-xs text-slate-500">{u.role}</p>
              </div>
              <button
                onClick={() => removeUser(u.id)}
                className="text-slate-600 hover:text-rose-400 transition-colors cursor-pointer"
              >
                <XCircle size={15} />
              </button>
            </div>
          ))}
        </div>

        {/* Normalized state */}
        <div className="bg-slate-950 rounded-xl p-4 border border-slate-700 overflow-auto">
          <p className="text-xs font-bold text-teal-400 uppercase tracking-wider mb-3">
            📦 Normalized State (what Redux stores)
          </p>
          <pre className="text-xs font-mono text-slate-300 leading-relaxed whitespace-pre-wrap">
            {JSON.stringify(normalized, null, 2)}
          </pre>
        </div>
      </div>
      <div className="px-5 pb-4">
        <p className="text-xs text-slate-500 leading-relaxed">
          💡 Notice how entities are stored as a <strong className="text-slate-300">lookup object by ID</strong> — not an array.
          This makes finding, updating, and deleting items by ID extremely fast — O(1) instead of O(n).
        </p>
      </div>
    </div>
  );
}

// ─── createSelector Visualizer ─────────────────────────────────────────────
function SelectorDemo() {
  const [items] = useState([
    { id: 1, name: "Apple", category: "fruit", price: 1.5 },
    { id: 2, name: "Banana", category: "fruit", price: 0.8 },
    { id: 3, name: "Carrot", category: "vegetable", price: 0.6 },
    { id: 4, name: "Broccoli", category: "vegetable", price: 1.2 },
    { id: 5, name: "Mango", category: "fruit", price: 2.5 },
  ]);
  const [filter, setFilter] = useState<"all" | "fruit" | "vegetable">("all");
  const [, setRenderCount] = useState(0);
  const [memoCount, setMemoCount] = useState(0);

  const filtered =
    filter === "all" ? items : items.filter((i) => i.category === filter);
  const total = filtered.reduce((s, i) => s + i.price, 0);

  const handleFilter = (f: "all" | "fruit" | "vegetable") => {
    setFilter(f);
    setRenderCount((c) => c + 1);
    if (f !== filter) setMemoCount((c) => c + 1);
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700">
        <span className="text-sm font-bold text-white">
          🔍 createSelector — Memoized Selector Demo
        </span>
      </div>
      <div className="p-5">
        <div className="flex gap-2 mb-4">
          {(["all", "fruit", "vegetable"] as const).map((f) => (
            <button
              key={f}
              onClick={() => handleFilter(f)}
              className={`flex-1 py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer
                ${filter === f
                  ? "bg-teal-500 text-white shadow-lg shadow-teal-900/30"
                  : "bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-white"
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-2 mb-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-slate-900/60 border border-slate-700 rounded-lg px-3 py-2"
            >
              <span className="text-sm text-slate-200">{item.name}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500 capitalize px-2 py-0.5 bg-slate-800 rounded-full">
                  {item.category}
                </span>
                <span className="text-sm font-bold text-teal-400">
                  ${item.price.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-slate-900 rounded-xl p-3 border border-slate-700 text-center">
            <p className="text-xs text-slate-500 mb-1">Items shown</p>
            <p className="text-xl font-extrabold text-teal-400">{filtered.length}</p>
          </div>
          <div className="bg-slate-900 rounded-xl p-3 border border-slate-700 text-center">
            <p className="text-xs text-slate-500 mb-1">Total</p>
            <p className="text-xl font-extrabold text-teal-400">${total.toFixed(2)}</p>
          </div>
          <div className="bg-slate-900 rounded-xl p-3 border border-slate-700 text-center">
            <p className="text-xs text-slate-500 mb-1">Recalculated</p>
            <p className="text-xl font-extrabold text-cyan-400">{memoCount}x</p>
          </div>
        </div>
        <p className="text-xs text-slate-500 mt-3 text-center">
          Without memoization, clicking the same filter would wastefully recalculate every time.
          createSelector skips recalculation when inputs haven't changed.
        </p>
      </div>
    </div>
  );
}

// ─── Quiz ──────────────────────────────────────────────────────────────────
function QuizSection() {
  const questions = [
    {
      q: "What problem does Redux Toolkit solve compared to plain Redux?",
      options: [
        "It makes Redux run faster",
        "It removes the need for reducers",
        "It eliminates the boilerplate — no manual action types, action creators, or switch statements",
      ],
      answer: 2,
      explanation:
        "RTK's createSlice auto-generates action types and action creators from your reducer functions. What used to take 50+ lines now takes ~15.",
    },
    {
      q: "Inside a createSlice reducer, you write state.count += 1 directly. Why is this safe?",
      options: [
        "React automatically copies state before updates",
        "Redux Toolkit uses Immer under the hood, which converts mutations to immutable updates",
        "Redux now allows state mutation",
      ],
      answer: 1,
      explanation:
        "RTK wraps reducers with Immer. You write mutating code but Immer produces a new immutable state object. Plain Redux still requires spreading.",
    },
    {
      q: "What is createAsyncThunk used for?",
      options: [
        "Creating synchronous reducers",
        "Handling async operations like API calls, with auto-generated pending/fulfilled/rejected action types",
        "Caching selector results",
      ],
      answer: 1,
      explanation:
        "createAsyncThunk wraps an async function and dispatches pending → fulfilled OR rejected automatically. Use extraReducers to handle each state.",
    },
    {
      q: "What does createEntityAdapter give you for free?",
      options: [
        "API integration and auto-fetching",
        "Built-in CRUD reducers (addOne, removeOne, updateOne…) and selectors for normalized state",
        "A UI component for displaying lists",
      ],
      answer: 1,
      explanation:
        "createEntityAdapter provides pre-built reducers and selectors for entities stored in { ids: [], entities: {} } format — perfect for lists of items.",
    },
    {
      q: "When should you use createSelector?",
      options: [
        "Always — it's required by Redux Toolkit",
        "When your selector does expensive computation and you want to avoid recalculating when inputs haven't changed",
        "Only for async selectors",
      ],
      answer: 1,
      explanation:
        "createSelector memoizes the result. If the input state hasn't changed, it returns the cached result instead of recalculating — great for filtering, sorting, and aggregating.",
    },
  ];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  return (
    <div className="space-y-5">
      {questions.map((q, qi) => (
        <div
          key={qi}
          className="bg-slate-800/60 border border-slate-700 rounded-xl p-5"
        >
          <p className="text-sm font-semibold text-white mb-3">
            Q{qi + 1}. {q.q}
          </p>
          <div className="space-y-2">
            {q.options.map((opt, oi) => {
              const selected = answers[qi] === oi;
              const revealed = answers[qi] !== undefined;
              const correct = oi === q.answer;
              let cls =
                "border-slate-600 text-slate-400 hover:border-slate-500 hover:text-slate-200";
              if (revealed && correct)
                cls = "border-teal-500 bg-teal-500/10 text-teal-300";
              else if (revealed && selected && !correct)
                cls = "border-rose-500 bg-rose-500/10 text-rose-300";
              return (
                <button
                  key={oi}
                  disabled={revealed}
                  onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                  className={`w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all cursor-pointer disabled:cursor-default ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {answers[qi] !== undefined && (
            <div
              className={`mt-3 text-xs p-3 rounded-lg leading-relaxed ${
                answers[qi] === q.answer
                  ? "bg-teal-500/10 text-teal-300"
                  : "bg-rose-500/10 text-rose-300"
              }`}
            >
              {answers[qi] === q.answer ? "✅ Correct! " : "❌ Not quite. "}
              {q.explanation}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
const ReactToolkitTutorilPage = () => {

  // ── Code snippets ──────────────────────────────────────────────────────

  const installCode = `# Install Redux Toolkit + React-Redux
npm install @reduxjs/toolkit react-redux

# Create a new React app pre-configured with RTK
npx create-react-app my-app --template redux

# Or with Vite (faster):
npm create vite@latest my-app -- --template react
cd my-app && npm install @reduxjs/toolkit react-redux`;

  const folderStructure = `src/
├── app/
│   └── store.js           ← configureStore lives here
├── features/
│   ├── counter/
│   │   ├── counterSlice.js  ← createSlice for counter
│   │   └── Counter.jsx      ← React component
│   ├── todos/
│   │   ├── todosSlice.js    ← createSlice for todos
│   │   └── TodoList.jsx
│   └── users/
│       ├── usersSlice.js    ← createSlice for users
│       └── UserList.jsx
└── index.js               ← Provider wraps App here`;

  const createSliceDeepCode = `import { createSlice } from "@reduxjs/toolkit";

const todosSlice = createSlice({
  name: "todos",                       // prefix for action types
  initialState: {
    items: [],
    filter: "all",                     // "all" | "active" | "done"
    status: "idle",                    // "idle" | "loading" | "error"
  },

  reducers: {
    // Simple reducer — no payload
    clearAll: (state) => {
      state.items = [];
    },

    // Reducer with payload
    addTodo: (state, action) => {
      state.items.push({
        id: Date.now(),
        text: action.payload,          // what was passed in
        done: false,
      });
    },

    // Reducer with complex payload
    toggleTodo: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) todo.done = !todo.done; // safe mutation with Immer!
    },

    setFilter: (state, action) => {
      state.filter = action.payload;   // "all" | "active" | "done"
    },
  },
});

// ✅ Export action creators (auto-generated)
export const { addTodo, toggleTodo, clearAll, setFilter } = todosSlice.actions;

// ✅ Export reducer
export default todosSlice.reducer;`;

  const prepareCallbackCode = `// Use 'prepare' when you need to generate data inside the action creator
const postsSlice = createSlice({
  name: "posts",
  initialState: [],
  reducers: {
    addPost: {
      // 'reducer' handles the state update
      reducer: (state, action) => {
        state.push(action.payload);
      },
      // 'prepare' transforms the input BEFORE it becomes payload
      prepare: (title, content) => ({
        payload: {
          id: nanoid(),            // auto-generate a unique ID!
          createdAt: new Date().toISOString(),
          title,
          content,
        },
      }),
    },
  },
});

// Usage — pass title and content, ID is added automatically:
dispatch(addPost("My Title", "Post body text…"));`;

  const asyncThunkDeepCode = `import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 1️⃣ Define the async thunk
// First arg: action name prefix
// Second arg: async function (receives payload arg + thunkAPI)
export const fetchTodos = createAsyncThunk(
  "todos/fetchTodos",                   // action name
  async (userId, thunkAPI) => {
    try {
      const response = await fetch(\`/api/todos?user=\${userId}\`);
      if (!response.ok) throw new Error("Server error");
      return await response.json();     // becomes action.payload on success
    } catch (error) {
      // Return a known error value instead of throwing
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 2️⃣ Handle all 3 states in extraReducers
const todosSlice = createSlice({
  name: "todos",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},

  extraReducers: (builder) => {
    builder
      // 🟡 PENDING — request started
      .addCase(fetchTodos.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      // 🟢 FULFILLED — request succeeded
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;   // data from API
      })
      // 🔴 REJECTED — request failed
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;   // error message
      });
  },
});`;

  const thunkUsageCode = `// Using the async thunk in a component
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchTodos } from "./todosSlice";

function TodoList({ userId }) {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector(state => state.todos);

  useEffect(() => {
    // Dispatch the thunk — it handles pending/fulfilled/rejected
    dispatch(fetchTodos(userId));
  }, [userId]);

  if (status === "loading") return <p>Loading todos…</p>;
  if (status === "failed")  return <p>Error: {error}</p>;

  return (
    <ul>
      {items.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}`;

  const entityAdapterCode = `import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

// 1️⃣ Create the adapter
const usersAdapter = createEntityAdapter({
  // Optional: specify how to get an entity's ID
  selectId: (user) => user.id,
  // Optional: sort entities when stored
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

// 2️⃣ Use it in a slice
const usersSlice = createSlice({
  name: "users",
  // getInitialState() creates { ids: [], entities: {} }
  initialState: usersAdapter.getInitialState({
    status: "idle",  // You can add extra state fields too!
  }),

  reducers: {
    // ✅ Free CRUD reducers from the adapter:
    addUser:    usersAdapter.addOne,       // add one user
    addUsers:   usersAdapter.addMany,      // add multiple
    updateUser: usersAdapter.updateOne,    // update by id
    removeUser: usersAdapter.removeOne,    // delete by id
    setUsers:   usersAdapter.setAll,       // replace all
  },
});

// 3️⃣ Export auto-generated selectors
export const {
  selectAll: selectAllUsers,      // returns array
  selectById: selectUserById,     // selectUserById(state, id)
  selectIds: selectUserIds,       // returns ids array
  selectTotal: selectUserCount,   // returns count
} = usersAdapter.getSelectors(state => state.users);`;

  const createSelectorCode = `import { createSelector } from "@reduxjs/toolkit"; // or from "reselect"

// Input selectors — these are simple
const selectItems = state => state.shop.items;
const selectFilter = state => state.shop.filter;

// ✅ Memoized selector — only recalculates when inputs change
export const selectFilteredItems = createSelector(
  [selectItems, selectFilter],   // input selectors
  (items, filter) => {           // result function (expensive work here)
    console.log("Recalculating filtered items…");
    if (filter === "all") return items;
    return items.filter(item => item.category === filter);
  }
);

// Derived data selector — total price
export const selectTotal = createSelector(
  [selectFilteredItems],
  (items) => items.reduce((sum, item) => sum + item.price, 0)
);

// In your component:
function Shop() {
  const items = useSelector(selectFilteredItems); // memoized!
  const total = useSelector(selectTotal);          // memoized!
  // ...
}`;

  const rtqQueryCode = `// RTK Query — automatic data fetching & caching
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// 1️⃣ Define your API
export const postsApi = createApi({
  reducerPath: "postsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({

    // GET /posts
    getPosts: builder.query({
      query: () => "/posts",
    }),

    // GET /posts/:id
    getPost: builder.query({
      query: (id) => \`/posts/\${id}\`,
    }),

    // POST /posts
    addPost: builder.mutation({
      query: (newPost) => ({
        url: "/posts",
        method: "POST",
        body: newPost,
      }),
    }),
  }),
});

// 2️⃣ Auto-generated hooks — use them in components!
export const {
  useGetPostsQuery,
  useGetPostQuery,
  useAddPostMutation,
} = postsApi;`;

  const rtqUsageCode = `// Using RTK Query hooks in a component
function PostsList() {
  // ✅ Automatic loading, caching, and re-fetching!
  const { data: posts, isLoading, isError } = useGetPostsQuery();

  if (isLoading) return <p>Loading…</p>;
  if (isError)   return <p>Something went wrong!</p>;

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}

function AddPostForm() {
  const [addPost, { isLoading }] = useAddPostMutation();

  const handleSubmit = async (data) => {
    await addPost(data);  // auto-invalidates cache & refetches
  };
  // ...
}`;

  const middlewareCode = `// Adding custom middleware to RTK store
import { configureStore } from "@reduxjs/toolkit";

// Simple logger middleware
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Dispatching:", action.type);
  const result = next(action);
  console.log("New state:", store.getState());
  return result;
};

const store = configureStore({
  reducer: { counter: counterReducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(loggerMiddleware), // add after default middleware
      // .prepend(myMiddleware)  // or add before
});
// Note: RTK includes redux-thunk middleware by default`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body, #root { font-family: 'Plus Jakarta Sans', sans-serif; background: #060d14; }
        .font-mono { font-family: 'Fira Code', monospace; }

        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .shimmer-text {
          background: linear-gradient(90deg, #2dd4bf, #67e8f9, #a5f3fc, #2dd4bf);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s linear infinite;
        }
      `}</style>

      <div
        className="min-h-screen bg-slate-950 text-slate-100"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="max-w-3xl mx-auto px-5 py-10 pb-24">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <Home size={13} />
            <ChevronRight size={12} />
            <span>React</span>
            <ChevronRight size={12} />
            <span>Redux</span>
            <ChevronRight size={12} />
            <span className="text-teal-400 font-semibold">Redux Toolkit</span>
          </div>

          {/* Nav */}
          <div className="flex justify-between mb-8">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
              <ChevronLeft size={15} /> Redux Intro
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-600 border border-teal-600 text-white text-sm font-semibold hover:bg-teal-500 transition-colors cursor-pointer shadow-lg shadow-teal-900/30">
              RTK Query <ChevronRight size={15} />
            </button>
          </div>

          {/* Hero */}
          <div className="rounded-2xl border border-teal-500/20 bg-gradient-to-br from-slate-900 via-teal-950/30 to-slate-900 p-7 mb-8 relative overflow-hidden">
            {/* Decorative glow */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold bg-teal-500/15 text-teal-400 border border-teal-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
                  Deep Dive
                </span>
                <span className="text-slate-500 text-xs">Redux Toolkit › Full Tutorial</span>
              </div>
              <h1 className="text-3xl font-extrabold mb-3 leading-tight">
                <span className="shimmer-text">Redux Toolkit</span>{" "}
                <span className="text-white">— Full Tutorial</span>
              </h1>
              <p className="text-slate-400 text-base leading-relaxed">
                Redux Toolkit (RTK) is the <strong className="text-white">official, recommended</strong> way
                to write Redux. It packs{" "}
                <span className="text-teal-400 font-semibold">createSlice</span>,{" "}
                <span className="text-teal-400 font-semibold">createAsyncThunk</span>,{" "}
                <span className="text-teal-400 font-semibold">createEntityAdapter</span>,{" "}
                <span className="text-teal-400 font-semibold">createSelector</span>, and{" "}
                <span className="text-teal-400 font-semibold">RTK Query</span> into one toolkit that
                eliminates almost all the old Redux boilerplate.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-2 mt-5">
                {[
                  { icon: <Layers size={12} />, label: "createSlice" },
                  { icon: <Zap size={12} />, label: "createAsyncThunk" },
                  { icon: <Package size={12} />, label: "createEntityAdapter" },
                  { icon: <GitBranch size={12} />, label: "createSelector" },
                  { icon: <Terminal size={12} />, label: "RTK Query" },
                  { icon: <Settings size={12} />, label: "Middleware" },
                ].map((p) => (
                  <span
                    key={p.label}
                    className="flex items-center gap-1.5 text-xs font-semibold bg-teal-500/10 border border-teal-500/20 text-teal-300 px-3 py-1.5 rounded-lg"
                  >
                    {p.icon} {p.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* What's in RTK */}
          <section className="mb-8">
            <SH icon={<Package size={18} />}>What's Inside Redux Toolkit?</SH>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              RTK bundles several powerful utilities. You already know{" "}
              <code className="text-teal-300 bg-teal-500/10 px-1 rounded text-xs">createSlice</code> and{" "}
              <code className="text-teal-300 bg-teal-500/10 px-1 rounded text-xs">configureStore</code>{" "}
              from the Redux intro. This tutorial goes deeper into all of them:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FeatureCard
                icon={<Layers size={16} />}
                title="createSlice"
                tag="core"
                desc="Auto-generates action creators and action types from your reducer functions. The heart of RTK."
              />
              <FeatureCard
                icon={<Zap size={16} />}
                title="createAsyncThunk"
                tag="async"
                desc="Handles async operations (API calls) with auto-generated pending/fulfilled/rejected actions."
              />
              <FeatureCard
                icon={<Package size={16} />}
                title="createEntityAdapter"
                tag="collections"
                desc="Pre-built CRUD reducers and selectors for managing lists of items in normalized format."
              />
              <FeatureCard
                icon={<GitBranch size={16} />}
                title="createSelector"
                tag="performance"
                desc="Memoized selectors — only recalculate derived data when the relevant state changes."
              />
              <FeatureCard
                icon={<Terminal size={16} />}
                title="RTK Query"
                tag="data fetching"
                desc="Full data fetching and caching solution. Auto-generates hooks for queries and mutations."
              />
              <FeatureCard
                icon={<Settings size={16} />}
                title="configureStore"
                tag="setup"
                desc="Sets up the store with sensible defaults — DevTools, thunk middleware, and more."
              />
            </div>
          </section>

          {/* Before / After */}
          <section className="mb-8">
            <SH icon={<ArrowRight size={18} />}>RTK vs Old Redux — Side by Side</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              See how much code RTK saves. Toggle between the old way and the RTK way:
            </p>
            <BeforeAfterComparison />
          </section>

          {/* Install */}
          <section className="mb-8">
            <SH icon={<Terminal size={18} />}>Installation & Project Setup</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              RTK comes with a create-react-app template pre-wired with the store, a counter slice, and the Provider.
              Or install it manually into any existing React project:
            </p>
            <CodeBlock code={installCode} language="bash" />
            <TipBox type="success">
              If you use the <code className="bg-slate-800 text-teal-300 px-1 rounded text-xs">--template redux</code> flag
              with CRA, you get a fully working Redux project out of the box — store, slice, and Provider already set up.
              Great starting point!
            </TipBox>
          </section>

          {/* Folder Structure */}
          <section className="mb-8">
            <SH icon={<Layers size={18} />}>Recommended Folder Structure</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              RTK recommends organizing code by <strong className="text-white">feature</strong> — each feature gets its
              own folder with the slice file and the React components that use it:
            </p>
            <CodeBlock code={folderStructure} language="text" filename="project structure" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: "app/store.js", desc: "One store for the whole app. Import all slice reducers here." },
                { label: "features/counter/", desc: "Everything related to the counter feature — slice + component together." },
                { label: "counterSlice.js", desc: "The slice: initialState, reducers, exported actions, async thunks." },
                { label: "Counter.jsx", desc: "The React component — uses useSelector and useDispatch to connect to the slice." },
              ].map((item) => (
                <div key={item.label} className="bg-slate-800/60 border border-slate-700 rounded-xl p-3">
                  <code className="text-teal-300 text-xs font-mono font-bold block mb-1">{item.label}</code>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* createSlice Deep Dive */}
          <section className="mb-8">
            <SH icon={<Layers size={18} />}>createSlice — Deep Dive</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              You already know the basics. Now let's see more realistic usage — multiple reducers,
              payloads, and the Immer pattern:
            </p>
            <CodeBlock code={createSliceDeepCode} language="jsx" filename="features/todos/todosSlice.js" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
              {[
                { key: "name", desc: 'Prefix for all action types — e.g., "todos/addTodo"' },
                { key: "initialState", desc: "The starting value of this slice of state" },
                { key: "reducers", desc: "Object of reducer functions — each becomes an action creator" },
              ].map((item) => (
                <div key={item.key} className="bg-slate-800/60 border border-teal-500/15 rounded-xl p-3 text-center">
                  <code className="text-teal-300 text-xs font-mono font-bold block mb-1">{item.key}</code>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* prepare callback */}
            <p className="text-slate-400 text-sm mt-6 mb-3 leading-relaxed">
              <strong className="text-white">The prepare callback</strong> lets you generate data (like IDs or timestamps)
              inside the action creator before it reaches the reducer:
            </p>
            <CodeBlock code={prepareCallbackCode} language="jsx" filename="features/posts/postsSlice.js" />
            <TipBox type="info">
              <code className="bg-slate-800 text-teal-300 px-1 rounded text-xs">nanoid()</code> is built into RTK —
              it generates a short, unique random ID. Perfect for generating entity IDs without installing a separate library.
            </TipBox>
          </section>

          {/* createAsyncThunk Deep Dive */}
          <section className="mb-8">
            <SH icon={<Zap size={18} />}>createAsyncThunk — Deep Dive</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Almost every real app fetches data from an API. <code className="text-teal-300 bg-teal-500/10 px-1 rounded text-xs">createAsyncThunk</code> handles
              this cleanly — it dispatches <strong className="text-white">pending</strong> when the request starts,
              <strong className="text-white"> fulfilled</strong> on success, and <strong className="text-white">rejected</strong> on failure:
            </p>
            <CodeBlock code={asyncThunkDeepCode} language="jsx" filename="features/todos/todosSlice.js" />
            <CodeBlock code={thunkUsageCode} language="jsx" filename="features/todos/TodoList.jsx" />

            {/* Status flow */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 mt-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Request Status Flow</p>
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  { label: "idle", color: "bg-slate-600 text-slate-200", desc: "Before any request" },
                  { icon: <ArrowRight size={12} />, arrow: true },
                  { label: "loading", color: "bg-amber-500/80 text-white", desc: "Request in progress" },
                  { icon: <ArrowRight size={12} />, arrow: true },
                  { label: "succeeded", color: "bg-teal-500/80 text-white", desc: "Data arrived" },
                ].map((item, i) =>
                  "arrow" in item ? (
                    <ArrowRight key={i} size={12} className="text-slate-600 shrink-0" />
                  ) : (
                    <div key={i} className="text-center">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${item.color}`}>
                        {item.label}
                      </span>
                      <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                    </div>
                  )
                )}
                <div className="w-full flex items-center gap-2 mt-2">
                  <ArrowRight size={12} className="text-slate-600 ml-[76px]" />
                  <div className="text-center">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-500/80 text-white">failed</span>
                    <p className="text-xs text-slate-500 mt-1">Request errored</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* createEntityAdapter */}
          <section className="mb-8">
            <SH icon={<Package size={18} />}>createEntityAdapter — Manage Lists Easily</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              When your slice manages a <strong className="text-white">list of items</strong> (users, posts, products),{" "}
              <code className="text-teal-300 bg-teal-500/10 px-1 rounded text-xs">createEntityAdapter</code> gives you
              pre-built CRUD reducers and selectors for free — stored in a fast, normalized format:
            </p>
            <CodeBlock code={entityAdapterCode} language="jsx" filename="features/users/usersSlice.js" />

            <TipBox type="info">
              <strong className="text-white">Normalized state</strong> means instead of storing items as an array{" "}
              <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">[{"{id:1}"}, {"{id:2}"}]</code>,
              they're stored as a lookup object{" "}
              <code className="bg-slate-800 text-teal-300 px-1 rounded text-xs">{"{1: {…}, 2: {…}}"}</code>.
              Finding item #247 takes one lookup instead of scanning the whole array!
            </TipBox>

            <p className="text-slate-400 text-sm mb-3">
              See normalized state in action — add and remove users and watch how Redux stores them:
            </p>
            <EntityAdapterViz />
          </section>

          {/* createSelector */}
          <section className="mb-8">
            <SH icon={<GitBranch size={18} />}>createSelector — Memoized Selectors</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              When you filter, sort, or aggregate data from the store, it can be expensive to recalculate every render.
              <code className="text-teal-300 bg-teal-500/10 px-1 rounded text-xs ml-1">createSelector</code> caches
              the result — it only recalculates when the <strong className="text-white">input state actually changes</strong>:
            </p>
            <CodeBlock code={createSelectorCode} language="jsx" filename="features/shop/shopSlice.js" />
            <p className="text-slate-400 text-sm mb-3">Try clicking the same filter twice — notice it doesn't recalculate:</p>
            <SelectorDemo />
          </section>

          {/* RTK Query */}
          <section className="mb-8">
            <SH icon={<Terminal size={18} />}>RTK Query — Data Fetching Made Easy</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              RTK Query is an optional add-on that handles <strong className="text-white">all your data fetching and caching</strong>.
              You define your API endpoints once — RTK Query auto-generates hooks, handles loading states,
              caches responses, and even refetches stale data automatically:
            </p>
            <CodeBlock code={rtqQueryCode} language="jsx" filename="services/postsApi.js" />
            <CodeBlock code={rtqUsageCode} language="jsx" filename="features/posts/PostsList.jsx" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {[
                { emoji: "⚡", title: "Auto-generated hooks", desc: "useGetPostsQuery() and useAddPostMutation() are created from your endpoint definitions — no manual work." },
                { emoji: "💾", title: "Automatic caching", desc: "RTK Query caches responses. The same query won't hit the network again until the cache expires." },
                { emoji: "🔄", title: "Background refetching", desc: "Stale data is automatically re-fetched when you re-focus the window or reconnect to the internet." },
                { emoji: "📊", title: "Loading states built-in", desc: "isLoading, isFetching, isError, isSuccess — all ready to use without any extra state management." },
              ].map((item) => (
                <div key={item.title} className="bg-slate-800/60 border border-teal-500/15 rounded-xl p-4">
                  <p className="text-lg mb-1">{item.emoji}</p>
                  <p className="font-bold text-white text-sm mb-1">{item.title}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <TipBox type="success">
              <strong className="text-white">Should I use RTK Query or createAsyncThunk?</strong><br />
              Use <strong className="text-white">RTK Query</strong> when you're fetching and caching server data (REST APIs, GraphQL).
              Use <strong className="text-white">createAsyncThunk</strong> for one-off async operations that don't fit the query/mutation pattern.
            </TipBox>
          </section>

          {/* Middleware */}
          <section className="mb-8">
            <SH icon={<Settings size={18} />}>Custom Middleware</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Middleware sits between dispatching an action and the reducer receiving it.
              RTK includes <strong className="text-white">redux-thunk</strong> by default.
              You can add your own — like a logger that prints every action to the console:
            </p>
            <CodeBlock code={middlewareCode} language="jsx" filename="app/store.js" />
            <TipBox type="warning">
              <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">getDefaultMiddleware()</code> includes
              thunk and a serializability checker. Always spread it with{" "}
              <code className="bg-slate-800 text-teal-300 px-1 rounded text-xs">.concat()</code> so you don't
              accidentally remove the defaults!
            </TipBox>
          </section>

          {/* Live Todo Demo */}
          <section className="mb-8">
            <SH icon={<CheckCircle size={18} />}>Full RTK-Style Todo App — Live</SH>
            <p className="text-slate-400 text-sm mb-2 leading-relaxed">
              This demo uses the exact patterns from createSlice — add, toggle, edit, delete, and clear.
              Watch the dispatched actions in the log:
            </p>
            <TodoDemo />
          </section>

          {/* Step-by-step recap */}
          <section className="mb-8">
            <SH>The Complete RTK Setup — Quick Recap</SH>
            <div className="space-y-4">
              {[
                { n: 1, label: "Install", code: "npm install @reduxjs/toolkit react-redux" },
                { n: 2, label: "Create a slice", code: "createSlice({ name, initialState, reducers })" },
                { n: 3, label: "Configure the store", code: "configureStore({ reducer: { mySlice: myReducer } })" },
                { n: 4, label: "Wrap app with Provider", code: "<Provider store={store}><App /></Provider>" },
                { n: 5, label: "Read with useSelector", code: "const value = useSelector(state => state.mySlice.value)" },
                { n: 6, label: "Write with useDispatch", code: "dispatch(myAction())" },
              ].map((step) => (
                <div key={step.n} className="flex items-center gap-4 bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3">
                  <span className="w-7 h-7 rounded-full bg-teal-500 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    {step.n}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white mb-0.5">{step.label}</p>
                    <code className="text-xs text-teal-300 font-mono truncate block">{step.code}</code>
                  </div>
                  <CheckCircle size={15} className="text-teal-500 shrink-0" />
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
            <div className="bg-gradient-to-br from-teal-950/40 to-slate-900 border border-teal-500/20 rounded-2xl p-6">
              <h3 className="font-extrabold text-white text-lg mb-4 flex items-center gap-2">
                <BookOpen size={18} className="text-teal-400" /> What You Learned
              </h3>
              <ul className="space-y-3">
                {[
                  "Redux Toolkit eliminates boilerplate — createSlice auto-generates action types and action creators.",
                  "Immer is built into RTK reducers — you can write state.value++ safely instead of spreading.",
                  "createAsyncThunk handles API calls with automatic pending/fulfilled/rejected states.",
                  "createEntityAdapter provides free CRUD reducers and selectors for managing collections.",
                  "createSelector memoizes derived data — only recalculates when inputs change.",
                  "RTK Query is a complete data fetching and caching solution — it auto-generates hooks for you.",
                  "Always use getDefaultMiddleware().concat() to add middleware — never replace the defaults.",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="text-teal-400 font-bold shrink-0">{i + 1}.</span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Bottom Nav */}
          <div className="flex justify-between mb-10">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
              <ChevronLeft size={15} /> Redux Intro
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-600 border border-teal-600 text-white text-sm font-semibold hover:bg-teal-500 transition-colors cursor-pointer shadow-lg shadow-teal-900/30">
              RTK Query <ChevronRight size={15} />
            </button>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">💻</div>
              <h3 className="font-extrabold text-white text-base mb-2">
                Practice RTK
              </h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                Build a full-stack-style blog app using createSlice, createAsyncThunk, and RTK Query.
              </p>
              <button className="flex items-center gap-2 text-xs font-bold text-white bg-teal-600 px-4 py-2 rounded-lg hover:bg-teal-500 transition-colors cursor-pointer">
                Start Practice →
              </button>
            </div>
            <div className="bg-gradient-to-br from-amber-950/40 to-slate-900 border border-amber-500/20 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">🎯</div>
              <h3 className="font-extrabold text-amber-100 text-base mb-2">
                Interview Prep
              </h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                RTK interview questions — Immer, memoization, RTK Query, entity adapters and more.
              </p>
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

export default ReactToolkitTutorilPage;