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
  Package,
  Send,
  RefreshCw,
  Database,
  ArrowRight,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  Zap,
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
        /\b(import|export|default|from|return|const|let|var|function|if|else|true|false|null|undefined|switch|case|break|createSlice|configureStore|createStore|useSelector|useDispatch|Provider|reducer|reducers|initialState|actions|state|action|payload|type|dispatch)\b/g,
        '<span class="text-orange-400 font-semibold">$1</span>'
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
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all duration-200 cursor-pointer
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
        <button className="flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-orange-600 to-amber-500 px-4 py-2 rounded-lg shadow-lg shadow-orange-900/40 hover:opacity-90 transition-opacity cursor-pointer">
          <Play size={12} fill="white" /> Try it Yourself »
        </button>
      </div>
    </div>
  );
}

// ─── Tip Box ───────────────────────────────────────────────────────────────
function TipBox({ children, type = "info" }: { children: React.ReactNode; type?: "info" | "warning" | "success" }) {
  const map = {
    info:    { cls: "bg-sky-950/50 border-sky-500/30",       icon: <Info size={15} className="text-sky-400 shrink-0 mt-0.5" />,       label: "💡 Good to Know" },
    warning: { cls: "bg-amber-950/50 border-amber-500/30",   icon: <AlertCircle size={15} className="text-amber-400 shrink-0 mt-0.5" />, label: "⚠️ Watch Out" },
    success: { cls: "bg-orange-950/50 border-orange-500/30", icon: <Check size={15} className="text-orange-400 shrink-0 mt-0.5" />,     label: "✅ Best Practice" },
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
      <span className="w-1 h-6 bg-orange-400 rounded-full inline-block" />
      {children}
    </h2>
  );
}

// ─── Redux Flow Diagram ─────────────────────────────────────────────────────
function ReduxFlowDiagram() {
  const [step, setStep] = useState(0);
  const steps = [
    { id: 0, label: "1. User clicks button", detail: 'The user clicks "Add to Cart". Something needs to happen!' },
    { id: 1, label: "2. dispatch(action)", detail: 'dispatch({ type: "cart/addItem", payload: item }) is called. This sends a message to the store.' },
    { id: 2, label: "3. Reducer runs", detail: "The reducer receives the current state and the action. It creates a brand new state with the item added." },
    { id: 3, label: "4. Store updates", detail: "The store saves the new state. It's the single source of truth for your whole app." },
    { id: 4, label: "5. UI re-renders", detail: "useSelector detects the state changed. React re-renders only the components that need to update." },
  ];

  const nodes = [
    { icon: <Zap size={18} />, label: "UI Component", color: "border-orange-500/60 bg-orange-500/10 text-orange-300", active: step === 0 || step === 4 },
    { icon: <Send size={18} />, label: "dispatch(action)", color: "border-amber-500/60 bg-amber-500/10 text-amber-300", active: step === 1 },
    { icon: <RefreshCw size={18} />, label: "Reducer", color: "border-yellow-500/60 bg-yellow-500/10 text-yellow-300", active: step === 2 },
    { icon: <Database size={18} />, label: "Store", color: "border-emerald-500/60 bg-emerald-500/10 text-emerald-300", active: step === 3 },
  ];

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700 flex items-center justify-between">
        <span className="text-sm font-bold text-white">🔄 Redux Data Flow — Step by Step</span>
        <span className="text-xs text-slate-500">Click steps to follow the flow</span>
      </div>

      <div className="p-5">
        {/* Node diagram */}
        <div className="flex items-center justify-between gap-1 mb-6 flex-wrap gap-y-3">
          {nodes.map((node, i) => (
            <div key={i} className="flex items-center gap-1">
              <button
                onClick={() => setStep(i === 0 && step === 4 ? 4 : i)}
                className={`flex flex-col items-center gap-2 px-3 py-3 rounded-xl border-2 transition-all duration-300 cursor-pointer min-w-[80px]
                  ${node.active ? node.color + " shadow-lg scale-105" : "border-slate-700 bg-slate-800/60 text-slate-500 hover:border-slate-600"}`}
              >
                <span className={node.active ? "" : "opacity-40"}>{node.icon}</span>
                <span className="text-xs font-bold text-center leading-tight">{node.label}</span>
              </button>
              {i < nodes.length - 1 && (
                <ArrowRight size={16} className={`shrink-0 transition-colors duration-300 ${step > i ? "text-orange-400" : "text-slate-700"}`} />
              )}
            </div>
          ))}
          {/* Loop arrow back */}
          <div className="w-full flex justify-center mt-1">
            <div className={`text-xs font-semibold px-3 py-1 rounded-full transition-colors duration-300 ${step === 4 ? "text-orange-400 bg-orange-500/10 border border-orange-500/30" : "text-slate-600"}`}>
              ↩ useSelector triggers re-render
            </div>
          </div>
        </div>

        {/* Step buttons */}
        <div className="grid grid-cols-5 gap-1.5 mb-4">
          {steps.map((s) => (
            <button
              key={s.id}
              onClick={() => setStep(s.id)}
              className={`text-xs font-bold py-2 px-1 rounded-lg text-center transition-all duration-200 cursor-pointer
                ${step === s.id ? "bg-orange-500 text-white shadow-lg shadow-orange-900/40" : "bg-slate-800 text-slate-500 hover:bg-slate-700 hover:text-slate-300"}`}
            >
              Step {s.id + 1}
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <div className="bg-slate-900 rounded-xl p-4 border border-slate-700 min-h-[60px]">
          <p className="text-xs font-bold text-orange-400 mb-1 uppercase tracking-wider">{steps[step].label}</p>
          <p className="text-sm text-slate-300 leading-relaxed">{steps[step].detail}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Live Redux-like Counter Demo ──────────────────────────────────────────
function ReduxCounterDemo() {
  // Simulated Redux store with useReducer
  const initialState = { count: 0, history: [] as string[] };

  type State = { count: number; history: string[] };
  type Action =
    | { type: "INCREMENT" }
    | { type: "DECREMENT" }
    | { type: "INCREMENT_BY_5" }
    | { type: "RESET" };

  function counterReducer(state: State, action: Action): State {
    switch (action.type) {
      case "INCREMENT":
        return { count: state.count + 1, history: [`dispatch({ type: "INCREMENT" }) → ${state.count + 1}`, ...state.history].slice(0, 5) };
      case "DECREMENT":
        return { count: state.count - 1, history: [`dispatch({ type: "DECREMENT" }) → ${state.count - 1}`, ...state.history].slice(0, 5) };
      case "INCREMENT_BY_5":
        return { count: state.count + 5, history: [`dispatch({ type: "INCREMENT_BY_5" }) → ${state.count + 5}`, ...state.history].slice(0, 5) };
      case "RESET":
        return { count: 0, history: [`dispatch({ type: "RESET" }) → 0`, ...state.history].slice(0, 5) };
      default:
        return state;
    }
  }

 

 

  // Actually just use useReducer pattern manually with useState
  const [storeState, setStoreState] = useState(initialState);
  const dispatchAction = (action: Action) => {
    setStoreState(prev => counterReducer(prev, action));
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700 flex items-center gap-2">
        <Database size={14} className="text-orange-400" />
        <span className="text-sm font-bold text-white">Redux-style Counter — Live Demo</span>
        <span className="ml-auto text-xs text-slate-500">useReducer simulates Redux</span>
      </div>

      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Store display */}
        <div className="space-y-4">
          <div className="bg-slate-900 rounded-xl p-4 border border-emerald-500/20 text-center">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1 font-bold">🏪 Store State</p>
            <p className="text-5xl font-extrabold text-orange-400 my-2">{storeState.count}</p>
            <p className="text-xs text-slate-600 font-mono">{"{ count: "}{storeState.count}{" }"}</p>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => dispatchAction({ type: "INCREMENT" })}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <Plus size={15} /> +1
            </button>
            <button
              onClick={() => dispatchAction({ type: "DECREMENT" })}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <Minus size={15} /> -1
            </button>
            <button
              onClick={() => dispatchAction({ type: "INCREMENT_BY_5" })}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <Plus size={15} /> +5
            </button>
            <button
              onClick={() => dispatchAction({ type: "RESET" })}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-600 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <RefreshCw size={14} /> Reset
            </button>
          </div>
        </div>

        {/* Action log */}
        <div className="bg-slate-950 rounded-xl p-4 border border-slate-700">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 font-bold">📋 Action Log</p>
          {storeState.history.length === 0 ? (
            <p className="text-slate-600 text-xs italic">No actions dispatched yet…</p>
          ) : (
            <div className="space-y-2">
              {storeState.history.map((entry, i) => (
                <div key={i} className={`text-xs font-mono rounded-lg px-3 py-2 ${i === 0 ? "bg-orange-500/15 text-orange-300 border border-orange-500/20" : "bg-slate-800/60 text-slate-500"}`}>
                  {i === 0 && <span className="text-orange-500 font-bold mr-1">LATEST</span>}
                  {entry}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Live Shopping Cart Demo ───────────────────────────────────────────────
function ShoppingCartDemo() {
  type CartItem = { id: number; name: string; price: number; qty: number };
  type CartState = { items: CartItem[]; total: number };
  type CartAction =
    | { type: "ADD_ITEM"; payload: Omit<CartItem, "qty"> }
    | { type: "REMOVE_ITEM"; payload: number }
    | { type: "INCREMENT_QTY"; payload: number }
    | { type: "DECREMENT_QTY"; payload: number };

  const products = [
    { id: 1, name: "React T-Shirt", price: 25, emoji: "👕" },
    { id: 2, name: "Redux Mug", price: 15, emoji: "☕" },
    { id: 3, name: "JS Sticker Pack", price: 8, emoji: "🎨" },
    { id: 4, name: "Dev Hoodie", price: 55, emoji: "🧥" },
  ];

  function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
      case "ADD_ITEM": {
        const exists = state.items.find(i => i.id === action.payload.id);
        const items = exists
          ? state.items.map(i => i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i)
          : [...state.items, { ...action.payload, qty: 1 }];
        return { items, total: items.reduce((s, i) => s + i.price * i.qty, 0) };
      }
      case "REMOVE_ITEM": {
        const items = state.items.filter(i => i.id !== action.payload);
        return { items, total: items.reduce((s, i) => s + i.price * i.qty, 0) };
      }
      case "INCREMENT_QTY": {
        const items = state.items.map(i => i.id === action.payload ? { ...i, qty: i.qty + 1 } : i);
        return { items, total: items.reduce((s, i) => s + i.price * i.qty, 0) };
      }
      case "DECREMENT_QTY": {
        const items = state.items
          .map(i => i.id === action.payload ? { ...i, qty: i.qty - 1 } : i)
          .filter(i => i.qty > 0);
        return { items, total: items.reduce((s, i) => s + i.price * i.qty, 0) };
      }
      default: return state;
    }
  }

  // Clean approach
  const [cartState, setCartState] = useState<CartState>({ items: [], total: 0 });
  const dispatchToCart = (action: CartAction) => setCartState(prev => cartReducer(prev, action));

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700 flex items-center gap-2">
        <ShoppingCart size={14} className="text-orange-400" />
        <span className="text-sm font-bold text-white">Shopping Cart — Redux Pattern Demo</span>
        <span className="ml-auto flex items-center gap-1 text-xs text-slate-400">
          <ShoppingCart size={12} /> {cartState.items.reduce((s, i) => s + i.qty, 0)} items · <span className="text-orange-400 font-bold">${cartState.total}</span>
        </span>
      </div>

      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Products */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">🛍️ Products</p>
          <div className="space-y-2">
            {products.map(p => {
              const inCart = cartState.items.find(i => i.id === p.id);
              return (
                <div key={p.id} className="flex items-center gap-3 bg-slate-900/60 border border-slate-700 rounded-xl px-3 py-2.5">
                  <span className="text-xl">{p.emoji}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">{p.name}</p>
                    <p className="text-xs text-slate-500">${p.price}</p>
                  </div>
                  <button
                    onClick={() => dispatchToCart({ type: "ADD_ITEM", payload: { id: p.id, name: p.name, price: p.price } })}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer
                      ${inCart ? "bg-orange-500/20 text-orange-300 border border-orange-500/30" : "bg-orange-600 text-white hover:bg-orange-500"}`}
                  >
                    {inCart ? `+1 (${inCart.qty})` : "Add"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">🛒 Cart</p>
          {cartState.items.length === 0 ? (
            <div className="bg-slate-900/60 border border-slate-700 rounded-xl p-6 text-center">
              <ShoppingCart size={28} className="text-slate-600 mx-auto mb-2" />
              <p className="text-sm text-slate-500">Cart is empty. Add some items!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {cartState.items.map(item => (
                <div key={item.id} className="bg-slate-900/60 border border-slate-700 rounded-xl px-3 py-2.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                    <button
                      onClick={() => dispatchToCart({ type: "REMOVE_ITEM", payload: item.id })}
                      className="text-slate-600 hover:text-rose-400 transition-colors cursor-pointer ml-2 shrink-0"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button onClick={() => dispatchToCart({ type: "DECREMENT_QTY", payload: item.id })}
                        className="w-6 h-6 rounded-md bg-slate-700 hover:bg-slate-600 text-white flex items-center justify-center cursor-pointer transition-colors">
                        <Minus size={11} />
                      </button>
                      <span className="text-sm font-bold text-white w-4 text-center">{item.qty}</span>
                      <button onClick={() => dispatchToCart({ type: "INCREMENT_QTY", payload: item.id })}
                        className="w-6 h-6 rounded-md bg-slate-700 hover:bg-slate-600 text-white flex items-center justify-center cursor-pointer transition-colors">
                        <Plus size={11} />
                      </button>
                    </div>
                    <p className="text-sm font-bold text-orange-400">${item.price * item.qty}</p>
                  </div>
                </div>
              ))}
              <div className="border-t border-slate-700 pt-2 flex justify-between items-center">
                <span className="text-sm font-bold text-white">Total</span>
                <span className="text-lg font-extrabold text-orange-400">${cartState.total}</span>
              </div>
              <button
                onClick={() => setCartState({ items: [], total: 0 })}
                className="w-full py-2.5 rounded-xl bg-rose-700/50 hover:bg-rose-700 text-rose-300 font-bold text-sm border border-rose-700/30 transition-colors cursor-pointer"
              >
                Clear Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Concept Comparison Table ──────────────────────────────────────────────
function ConceptTable() {
  const rows = [
    { concept: "Store", analogy: "A central warehouse 🏪", desc: "Holds ALL your app's state in one place" },
    { concept: "State", analogy: "The inventory list 📋", desc: "The actual data inside the store" },
    { concept: "Action", analogy: "A delivery order 📦", desc: "A plain object describing what happened: { type, payload }" },
    { concept: "Dispatch", analogy: "Sending the order 📬", desc: "Sends an action to the store — triggers a change" },
    { concept: "Reducer", analogy: "The warehouse manager 👷", desc: "Receives action + old state, returns new state" },
    { concept: "Selector", analogy: "Searching the inventory 🔍", desc: "Reads specific data from the store (useSelector)" },
  ];
  return (
    <div className="overflow-hidden border border-slate-700 rounded-xl my-5">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-800 border-b border-slate-700">
            <th className="text-left px-4 py-3 text-xs font-bold text-orange-400 uppercase tracking-wider">Concept</th>
            <th className="text-left px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Real-Life Analogy</th>
            <th className="text-left px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider hidden sm:table-cell">What it does</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-slate-800/40 transition-colors">
              <td className="px-4 py-3">
                <code className="text-orange-300 font-mono font-bold text-xs">{row.concept}</code>
              </td>
              <td className="px-4 py-3 text-slate-300 text-xs">{row.analogy}</td>
              <td className="px-4 py-3 text-slate-400 text-xs hidden sm:table-cell">{row.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Quiz ──────────────────────────────────────────────────────────────────
function QuizSection() {
  const questions = [
    {
      q: "What is the Redux Store?",
      options: [
        "A component that displays data",
        "A single JavaScript object that holds all your app's state",
        "A function that updates the UI",
      ],
      answer: 1,
      explanation: "The store is the single source of truth — one big object that holds ALL the state for your entire application.",
    },
    {
      q: "What does dispatch() do?",
      options: [
        "It reads data from the store",
        "It renders React components",
        "It sends an action to the store to trigger a state change",
      ],
      answer: 2,
      explanation: "dispatch() is how you tell Redux 'something happened'. You pass it an action object and Redux updates the state.",
    },
    {
      q: "What is a Reducer?",
      options: [
        "A function that takes current state + action and returns new state",
        "A React component that wraps your app",
        "A hook that reads data from the store",
      ],
      answer: 0,
      explanation: "A reducer is a pure function: (state, action) => newState. It NEVER mutates state directly — it always returns a brand new object.",
    },
    {
      q: "Which hook do you use to READ data from the Redux store?",
      options: ["useDispatch()", "useSelector()", "useStore()"],
      answer: 1,
      explanation: "useSelector() lets you pick out specific pieces of state from the store. useDispatch() is for sending actions.",
    },
    {
      q: "In Redux Toolkit, what does createSlice() do?",
      options: [
        "Creates a new React component",
        "Splits your app into pages",
        "Creates actions and reducers together automatically",
      ],
      answer: 2,
      explanation: "createSlice() is Redux Toolkit's magic — it auto-generates action creators and action types from your reducers object. No more boilerplate!",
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
              if (revealed && correct) cls = "border-orange-500 bg-orange-500/10 text-orange-300";
              else if (revealed && selected && !correct) cls = "border-rose-500 bg-rose-500/10 text-rose-300";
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
            <div className={`mt-3 text-xs p-3 rounded-lg ${answers[qi] === q.answer ? "bg-orange-500/10 text-orange-300" : "bg-rose-500/10 text-rose-300"}`}>
              {answers[qi] === q.answer ? "✅ Correct! " : "❌ Not quite. "}{q.explanation}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
const ReactReduxPage = () => {

  const whyReduxCode = `// ❌ Without Redux — passing data through many components (prop drilling)
function App() {
  const [user, setUser] = useState(null); // lives at the top

  return (
    <Header user={user} />      // must pass down...
  );
}

function Header({ user }) {
  return <Nav user={user} />;  // pass down again...
}

function Nav({ user }) {
  return <UserAvatar user={user} />; // finally used here!
}
// This gets messy fast with real apps. Redux solves this!`;

  const withReduxCode = `// ✅ With Redux — any component can read from the store directly
function UserAvatar() {
  // Reads directly from the store — no props needed!
  const user = useSelector(state => state.user.currentUser);

  return <img src={user.avatar} alt={user.name} />;
}`;

  const installCode = `# Install Redux Toolkit and React-Redux
npm install @reduxjs/toolkit react-redux`;

  const sliceCode = `// src/features/counter/counterSlice.js
import { createSlice } from "@reduxjs/toolkit";

// 1️⃣ Define initial state
const initialState = {
  count: 0,
};

// 2️⃣ Create the slice — generates actions + reducer automatically!
const counterSlice = createSlice({
  name: "counter",    // name of this slice of state
  initialState,       // starting values
  reducers: {
    // These become your action creators
    increment: (state) => {
      state.count += 1; // Redux Toolkit lets you "mutate" — it's safe!
    },
    decrement: (state) => {
      state.count -= 1;
    },
    incrementByAmount: (state, action) => {
      state.count += action.payload; // payload = extra data sent with action
    },
    reset: (state) => {
      state.count = 0;
    },
  },
});

// 3️⃣ Export actions (auto-generated by createSlice)
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;

// 4️⃣ Export reducer
export default counterSlice.reducer;`;

  const storeCode = `// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";

// The store holds ALL your app state
const store = configureStore({
  reducer: {
    counter: counterReducer,  // 'counter' is the key in state
    // Add more slices here as your app grows:
    // user: userReducer,
    // cart: cartReducer,
  },
});

export default store;`;

  const providerCode = `// src/index.js — wrap your entire app with Provider
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import store from "./app/store";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  // Provider makes the store available to every component
  <Provider store={store}>
    <App />
  </Provider>
);`;

  const useInComponentCode = `// src/features/counter/Counter.jsx
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./counterSlice";

function Counter() {
  // 📖 READ from store — re-renders when count changes
  const count = useSelector(state => state.counter.count);

  // 📬 WRITE to store — dispatch actions
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => dispatch(increment())}>
        +1
      </button>

      <button onClick={() => dispatch(decrement())}>
        -1
      </button>

      <button onClick={() => dispatch(reset())}>
        Reset
      </button>
    </div>
  );
}

export default Counter;`;

  const asyncThunkCode = `// Async actions with createAsyncThunk
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 1️⃣ Create an async action
export const fetchUser = createAsyncThunk(
  "user/fetchUser",          // action name
  async (userId) => {
    const res = await fetch(\`/api/users/\${userId}\`);
    return res.json();       // this becomes action.payload
  }
);

// 2️⃣ Handle it in a slice
const userSlice = createSlice({
  name: "user",
  initialState: { data: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;  // Show spinner
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload; // Data arrived!
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message; // Something went wrong
      });
  },
});`;

  const selectorCode = `// src/features/cart/cartSlice.js

// Basic selector — just read state
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) => state.cart.total;

// In your component:
function CartSummary() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return (
    <div>
      <p>{items.length} items in cart</p>
      <p>Total: \${total}</p>
    </div>
  );
}`;

  const vsContextCode = `// Context API — good for simple/infrequent updates (theme, auth)
const ThemeContext = createContext();
function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <App />
    </ThemeContext.Provider>
  );
}

// Redux — better for complex state with many updates
// (shopping carts, real-time data, undo/redo, etc.)
const store = configureStore({
  reducer: { cart: cartReducer, user: userReducer }
});`;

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
            <span className="text-orange-400 font-semibold">Redux</span>
          </div>

          {/* Nav */}
          <div className="flex justify-between mb-8">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
              <ChevronLeft size={15} /> Previous
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 border border-orange-600 text-white text-sm font-semibold hover:bg-orange-500 transition-colors cursor-pointer shadow-lg shadow-orange-900/30">
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* Hero */}
          <div className="rounded-2xl border border-orange-500/20 bg-gradient-to-br from-slate-900 via-orange-950/20 to-slate-900 p-7 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold bg-orange-500/15 text-orange-400 border border-orange-500/30 px-3 py-1 rounded-full uppercase tracking-wider">Tutorial</span>
              <span className="text-slate-500 text-xs">React › Redux</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white mb-3 leading-tight">React Redux</h1>
            <p className="text-slate-400 text-base leading-relaxed">
              As your app grows, managing state with <code className="text-orange-300 bg-orange-500/10 px-1.5 py-0.5 rounded text-sm">useState</code> everywhere gets messy.
              <span className="text-orange-400 font-semibold"> Redux</span> gives you one central place to store ALL your app's data —
              so any component can read or update it without passing props through layers and layers.
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              {[
                { icon: <Database size={13} />, label: "Single Store" },
                { icon: <Send size={13} />, label: "Actions" },
                { icon: <RefreshCw size={13} />, label: "Reducers" },
                { icon: <Package size={13} />, label: "Redux Toolkit" },
              ].map(tag => (
                <span key={tag.label} className="flex items-center gap-1.5 text-xs font-semibold bg-orange-500/10 border border-orange-500/20 text-orange-300 px-3 py-1.5 rounded-lg">
                  {tag.icon}{tag.label}
                </span>
              ))}
            </div>
          </div>

          {/* Analogy */}
          <section className="mb-8">
            <SH>Think of Redux like a Bank 🏦</SH>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 text-sm text-slate-300 leading-relaxed">
              <p className="mb-4">
                Imagine your app's data is money. Without a bank, you'd carry cash everywhere — passing it from person to person (prop drilling). That's messy and unsafe.
                A bank gives you one secure vault. Anyone can deposit or withdraw, and there's always one official record of how much money exists.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { emoji: "🏦", title: "Store", sub: "The bank vault — holds everything" },
                  { emoji: "💰", title: "State", sub: "The money — your actual data" },
                  { emoji: "📝", title: "Action", sub: "A withdrawal slip — 'what to do'" },
                  { emoji: "👷", title: "Reducer", sub: "The banker — processes requests" },
                ].map(item => (
                  <div key={item.title} className="bg-slate-900/60 rounded-xl p-3 border border-slate-700 text-center">
                    <div className="text-2xl mb-1">{item.emoji}</div>
                    <p className="font-bold text-orange-300 text-sm">{item.title}</p>
                    <p className="text-slate-500 text-xs mt-1 leading-tight">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Why Redux */}
          <section className="mb-8">
            <SH>Why Do We Need Redux?</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Without Redux, you pass data as <strong className="text-white">props</strong> from parent to child.
              When components are deeply nested, you end up passing props through many layers just to reach the component that needs it.
              This is called <strong className="text-orange-300">prop drilling</strong> — and it's painful:
            </p>
            <CodeBlock code={whyReduxCode} language="jsx" />
            <CodeBlock code={withReduxCode} language="jsx" />
            <TipBox type="success">
              Redux lets <strong className="text-white">any component</strong> read from or write to the store directly —
              no matter how deep it is in your component tree. No more prop drilling!
            </TipBox>
          </section>

          {/* Core Concepts Table */}
          <section className="mb-8">
            <SH>The Core Concepts</SH>
            <p className="text-slate-400 text-sm mb-3">
              Redux has 6 key concepts. Learn these and Redux makes complete sense:
            </p>
            <ConceptTable />
          </section>

          {/* Flow Diagram */}
          <section className="mb-8">
            <SH>How Redux Data Flows 🔄</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Redux has a strict one-way data flow. Data always travels in one direction — never backwards.
              Click each step to understand what happens:
            </p>
            <ReduxFlowDiagram />
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-sm text-slate-300 leading-relaxed">
              <p className="font-bold text-white mb-2">In plain English:</p>
              <p>
                User clicks a button → Your code calls <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs">dispatch()</code> with an action →
                Redux passes that action to the <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs">reducer</code> →
                Reducer creates a new state → Store saves the new state →
                <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs"> useSelector()</code> detects the change →
                React re-renders the components that need to update.
              </p>
            </div>
          </section>

          {/* Installation */}
          <section className="mb-8">
            <SH>Step 1 — Install Redux Toolkit</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Always use <strong className="text-white">Redux Toolkit (RTK)</strong> — it's the official, recommended way to use Redux.
              It removes 80% of the old boilerplate code and makes Redux much simpler:
            </p>
            <CodeBlock code={installCode} language="bash" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4">
                <p className="text-xs font-bold text-orange-300 mb-2">@reduxjs/toolkit</p>
                <p className="text-xs text-slate-400 leading-relaxed">The official toolbox for Redux. Includes createSlice, configureStore, and createAsyncThunk. Use this always.</p>
              </div>
              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4">
                <p className="text-xs font-bold text-orange-300 mb-2">react-redux</p>
                <p className="text-xs text-slate-400 leading-relaxed">The bridge between Redux and React. Gives you the Provider component, useSelector, and useDispatch hooks.</p>
              </div>
            </div>
          </section>

          {/* Create Slice */}
          <section className="mb-8">
            <SH>Step 2 — Create a Slice</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              A <strong className="text-white">slice</strong> is one piece of your store's state.
              Think of the store as a pizza 🍕 — each slice covers one feature (counter, users, cart, etc.).
              <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs ml-1">createSlice()</code> creates both the <strong className="text-white">reducer</strong> and <strong className="text-white">actions</strong> for you automatically:
            </p>
            <CodeBlock code={sliceCode} language="jsx" />
            <TipBox type="info">
              Notice that inside Redux Toolkit reducers you can write <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">state.count += 1</code> directly.
              Normally mutating state is forbidden in Redux — but RTK uses a library called <strong className="text-white">Immer</strong> under the hood that handles this safely.
            </TipBox>
          </section>

          {/* Configure Store */}
          <section className="mb-8">
            <SH>Step 3 — Configure the Store</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              The store combines all your slices into one place. You only create it once for your whole app:
            </p>
            <CodeBlock code={storeCode} language="jsx" />
            <TipBox type="success">
              <code className="bg-slate-800 text-orange-300 px-1 rounded text-xs">configureStore()</code> also sets up Redux DevTools automatically.
              This lets you inspect every action and time-travel through state changes in your browser!
            </TipBox>
          </section>

          {/* Provider */}
          <section className="mb-8">
            <SH>Step 4 — Wrap App with Provider</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              The <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs">{"<Provider>"}</code> component makes the store available to every component in your app.
              Wrap it around your root <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs">{"<App />"}</code> — you only do this once:
            </p>
            <CodeBlock code={providerCode} language="jsx" />
          </section>

          {/* Use in Component */}
          <section className="mb-8">
            <SH>Step 5 — Use in Any Component</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Now any component can read from the store with <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs">useSelector</code> and
              update it with <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs">useDispatch</code>:
            </p>
            <CodeBlock code={useInComponentCode} language="jsx" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              <div className="bg-slate-800/60 border border-orange-500/20 rounded-xl p-4">
                <p className="text-xs font-bold text-orange-300 uppercase tracking-wider mb-2">📖 useSelector</p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Reads state from the store. Pass it a selector function. The component re-renders automatically when that state changes.
                </p>
              </div>
              <div className="bg-slate-800/60 border border-amber-500/20 rounded-xl p-4">
                <p className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">📬 useDispatch</p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Returns the dispatch function. Call it with an action creator to update the store. Like setState() but for Redux.
                </p>
              </div>
            </div>
          </section>

          {/* Live Counter Demo */}
          <section className="mb-8">
            <SH>Try It — Redux-Style Counter 🎮</SH>
            <p className="text-slate-400 text-sm mb-2">
              This demo uses <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs">useReducer</code> to simulate Redux.
              Watch the action log as you dispatch actions:
            </p>
            <ReduxCounterDemo />
          </section>

          {/* Async Thunks */}
          <section className="mb-8">
            <SH>Async Actions with createAsyncThunk</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Real apps need to fetch data from APIs. Redux Toolkit's <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs">createAsyncThunk</code> handles
              async operations and automatically creates <strong className="text-white">pending</strong>, <strong className="text-white">fulfilled</strong>, and <strong className="text-white">rejected</strong> states for you:
            </p>
            <CodeBlock code={asyncThunkCode} language="jsx" />
            <div className="grid grid-cols-3 gap-3 mt-2">
              {[
                { status: "pending", emoji: "⏳", color: "border-amber-500/30 bg-amber-500/10 text-amber-300", desc: "Request is in-flight. Show a spinner." },
                { status: "fulfilled", emoji: "✅", color: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300", desc: "Data arrived! Save it to state." },
                { status: "rejected", emoji: "❌", color: "border-rose-500/30 bg-rose-500/10 text-rose-300", desc: "Something went wrong. Show an error." },
              ].map(item => (
                <div key={item.status} className={`border rounded-xl p-3 text-center ${item.color}`}>
                  <p className="text-xl mb-1">{item.emoji}</p>
                  <p className="text-xs font-bold mb-1">{item.status}</p>
                  <p className="text-xs opacity-70 leading-tight">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Selectors */}
          <section className="mb-8">
            <SH>Selectors — Reading State Cleanly</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Instead of writing <code className="text-orange-300 bg-orange-500/10 px-1 rounded text-xs">state ={">"} state.cart.items</code> everywhere,
              define <strong className="text-white">named selectors</strong> in your slice file and import them in components:
            </p>
            <CodeBlock code={selectorCode} language="jsx" />
            <TipBox type="success">
              Selectors make your code <strong className="text-white">DRY</strong> (Don't Repeat Yourself). If your state shape changes,
              you only update one selector function — not every component that uses it.
            </TipBox>
          </section>

          {/* Redux vs Context */}
          <section className="mb-8">
            <SH>Redux vs Context API — Which to Use?</SH>
            <p className="text-slate-400 text-sm mb-4">
              React has a built-in <strong className="text-white">Context API</strong> for sharing state. So when should you use Redux instead?
            </p>
            <CodeBlock code={vsContextCode} language="jsx" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="bg-slate-800/60 border border-sky-500/20 rounded-xl p-4">
                <p className="text-sm font-bold text-sky-300 mb-3">✅ Use Context API when:</p>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {[
                    "Simple global state (theme, language, auth)",
                    "State doesn't change often",
                    "Small or medium-sized apps",
                    "You want zero extra dependencies",
                  ].map(t => <li key={t} className="flex items-start gap-2"><span className="text-sky-500 shrink-0">•</span>{t}</li>)}
                </ul>
              </div>
              <div className="bg-slate-800/60 border border-orange-500/20 rounded-xl p-4">
                <p className="text-sm font-bold text-orange-300 mb-3">✅ Use Redux when:</p>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {[
                    "Complex state with many updates (shopping cart, real-time)",
                    "Multiple components update the same state often",
                    "You need time-travel debugging (Redux DevTools)",
                    "Large team needs predictable state management",
                  ].map(t => <li key={t} className="flex items-start gap-2"><span className="text-orange-500 shrink-0">•</span>{t}</li>)}
                </ul>
              </div>
            </div>
          </section>

          {/* Shopping Cart Demo */}
          <section className="mb-8">
            <SH>Real-World Example — Shopping Cart 🛒</SH>
            <p className="text-slate-400 text-sm mb-2">
              A shopping cart is the classic Redux use case. Multiple actions, complex state updates, real data.
              Try adding and removing items — this uses the Redux reducer pattern:
            </p>
            <ShoppingCartDemo />
          </section>

          {/* Common Mistakes */}
          <section className="mb-8">
            <SH>Common Redux Mistakes 🚫</SH>
            <div className="space-y-3">
              {[
                {
                  mistake: "Mutating state directly in reducers (without RTK)",
                  problem: "state.count++ in a classic reducer. Redux requires pure functions that return new state — never mutate.",
                  fix: "Use Redux Toolkit — it handles immutability with Immer automatically. Or return { ...state, count: state.count + 1 }.",
                },
                {
                  mistake: "Calling action creators without dispatch",
                  problem: "increment() — calling the action creator directly does nothing. It just creates an action object, it doesn't dispatch it.",
                  fix: "Always dispatch: dispatch(increment()). The dispatch() call is what actually triggers the state change.",
                },
                {
                  mistake: "Forgetting the Provider",
                  problem: "If you forget to wrap your app with <Provider store={store}>, all useSelector/useDispatch calls will throw errors.",
                  fix: "Wrap your entire app in <Provider store={store}> in index.js. It only needs to be done once.",
                },
                {
                  mistake: "Putting everything in Redux",
                  problem: "Local UI state (is this dropdown open?) doesn't need Redux. Over-using Redux makes your app complex for no reason.",
                  fix: "Use useState for local UI state. Only use Redux for state that needs to be shared across many components.",
                },
              ].map(item => (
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

          {/* Redux Toolkit Cheat Sheet */}
          <section className="mb-8">
            <SH>Redux Toolkit Cheat Sheet 📋</SH>
            <div className="overflow-hidden border border-slate-700 rounded-xl">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-800 border-b border-slate-700">
                    <th className="text-left px-4 py-3 text-orange-400 uppercase tracking-wider font-bold">Function / Hook</th>
                    <th className="text-left px-4 py-3 text-slate-400 uppercase tracking-wider font-bold">What it does</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {[
                    { name: "configureStore()", desc: "Creates the Redux store. Takes a reducer object." },
                    { name: "createSlice()", desc: "Creates actions + reducer together from one config object." },
                    { name: "createAsyncThunk()", desc: "Creates an async action with pending/fulfilled/rejected states." },
                    { name: "<Provider store={store}>", desc: "Makes the store available to all components. Wrap your app once." },
                    { name: "useSelector(fn)", desc: "Reads data from the store. Component re-renders on change." },
                    { name: "useDispatch()", desc: "Returns the dispatch function. Use it to send actions." },
                    { name: "slice.actions", desc: "Auto-generated action creators from your reducers object." },
                    { name: "action.payload", desc: "The extra data you pass to an action creator: dispatch(add(5))." },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-800/40 transition-colors">
                      <td className="px-4 py-3">
                        <code className="text-orange-300 font-mono font-bold">{row.name}</code>
                      </td>
                      <td className="px-4 py-3 text-slate-400 leading-relaxed">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Quiz */}
          <section className="mb-8">
            <SH>Test Yourself 🧠</SH>
            <QuizSection />
          </section>

          {/* Summary */}
          <section className="mb-8">
            <div className="bg-gradient-to-br from-orange-950/40 to-slate-900 border border-orange-500/20 rounded-2xl p-6">
              <h3 className="font-extrabold text-white text-lg mb-4 flex items-center gap-2">
                <BookOpen size={18} className="text-orange-400" /> What You Learned
              </h3>
              <ul className="space-y-3">
                {[
                  "Redux gives you one central store for ALL your app's state — any component can access it directly.",
                  "Data flows one way: UI → dispatch(action) → reducer → store → UI re-renders.",
                  "Always use Redux Toolkit (RTK) — createSlice() and configureStore() remove the boilerplate.",
                  "useSelector reads from the store. useDispatch sends actions to the store.",
                  "createAsyncThunk handles async operations with pending/fulfilled/rejected states built in.",
                  "Use Context for simple shared state (theme, auth). Use Redux for complex, frequently-updated state.",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="text-orange-400 font-bold shrink-0">{i + 1}.</span>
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
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 border border-orange-600 text-white text-sm font-semibold hover:bg-orange-500 transition-colors cursor-pointer shadow-lg shadow-orange-900/30">
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">💻</div>
              <h3 className="font-extrabold text-white text-base mb-2">Practice Redux</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">Build a complete Todo app and a User Dashboard using Redux Toolkit from scratch.</p>
              <button className="flex items-center gap-2 text-xs font-bold text-white bg-orange-600 px-4 py-2 rounded-lg hover:bg-orange-500 transition-colors cursor-pointer">
                Start Practice →
              </button>
            </div>
            <div className="bg-gradient-to-br from-amber-950/40 to-slate-900 border border-amber-500/20 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">🎯</div>
              <h3 className="font-extrabold text-amber-100 text-base mb-2">Interview Prep</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">Redux interview questions — store, actions, reducers, middleware, selectors and more.</p>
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

export default ReactReduxPage;