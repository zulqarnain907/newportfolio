import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Copy,
  Check,
  Play,
  MousePointer,
  Keyboard,
  Move,
  Monitor,
  AlertCircle,
  Info,
  BookOpen,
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
        /\b(import|export|default|from|return|const|let|var|function|if|else|true|false|null|useState|useRef|useCallback|event|e|onClick|onChange|onSubmit|onKeyDown|onMouseEnter|onMouseLeave|onFocus|onBlur|preventDefault|stopPropagation)\b/g,
        '<span class="text-violet-400 font-semibold">$1</span>'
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
        <button className="flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-500 px-4 py-2 rounded-lg shadow-lg shadow-violet-900/40 hover:opacity-90 transition-opacity cursor-pointer">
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
    success: { cls: "bg-violet-950/50 border-violet-500/30", icon: <Check size={15} className="text-violet-400 shrink-0 mt-0.5" />, label: "✅ Best Practice" },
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
function SH({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-xl font-extrabold text-white mb-4 mt-2">
      <span className="w-1 h-6 bg-violet-400 rounded-full inline-block" />
      {children}
    </h2>
  );
}

// ─── Live Demo Playground ──────────────────────────────────────────────────
function EventPlayground() {
  const [log, setLog] = useState<{ id: number; msg: string; color: string }[]>([]);
  const [counter, setCounter] = useState(0);
  const [inputVal, setInputVal] = useState("");
  const [hovered, setHovered] = useState(false);
  let idRef = 0;

  const addLog = (msg: string, color = "text-violet-300") => {
    idRef++;
    setLog((prev) => [{ id: Date.now() + idRef, msg, color }, ...prev].slice(0, 6));
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl overflow-hidden my-5">
      <div className="bg-slate-800 px-5 py-3 border-b border-slate-700 flex items-center gap-2">
        <Zap size={15} className="text-violet-400" />
        <span className="text-sm font-bold text-white">Live Event Playground</span>
        <span className="ml-auto text-xs text-slate-500">Interact below and watch events fire!</span>
      </div>

      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Controls */}
        <div className="space-y-3">
          {/* Click */}
          <button
            onClick={() => { setCounter(c => c + 1); addLog(`🖱️ onClick fired! count = ${counter + 1}`, "text-violet-300"); }}
            className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition-colors cursor-pointer"
          >
            Click Me! (onClick) — {counter} clicks
          </button>

          {/* Hover */}
          <div
            onMouseEnter={() => { setHovered(true);  addLog("🟢 onMouseEnter — cursor entered", "text-green-300"); }}
            onMouseLeave={() => { setHovered(false); addLog("🔴 onMouseLeave — cursor left", "text-rose-300"); }}
            className={`w-full py-3 rounded-xl border-2 text-center font-bold text-sm transition-all duration-200 cursor-default select-none
              ${hovered ? "bg-green-500/20 border-green-400 text-green-300" : "bg-slate-700 border-slate-600 text-slate-400"}`}
          >
            {hovered ? "🟢 Mouse is INSIDE" : "Hover over me! (onMouseEnter)"}
          </div>

          {/* Input */}
          <input
            value={inputVal}
            onChange={(e) => { setInputVal(e.target.value); addLog(`⌨️ onChange — value: "${e.target.value}"`, "text-sky-300"); }}
            onFocus={() => addLog("🎯 onFocus — input selected", "text-amber-300")}
            onBlur={() =>  addLog("👋 onBlur — input lost focus", "text-slate-400")}
            onKeyDown={(e) => { if (e.key === "Enter") addLog("↵ onKeyDown Enter pressed!", "text-pink-300"); }}
            placeholder='Type here (onFocus, onChange, onKeyDown, onBlur)…'
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-600 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-violet-400 transition-colors"
          />
          <button
            onClick={() => { setLog([]); setCounter(0); setInputVal(""); }}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors cursor-pointer underline"
          >
            Clear log
          </button>
        </div>

        {/* Log */}
        <div className="bg-slate-950 rounded-xl p-4 min-h-36 font-mono text-xs space-y-1.5 overflow-hidden">
          <p className="text-slate-600 mb-2 text-xs uppercase tracking-wider">Event Log</p>
          {log.length === 0 && <p className="text-slate-600 italic">No events yet…</p>}
          {log.map((entry) => (
            <p key={entry.id} className={`${entry.color} leading-relaxed`}>{entry.msg}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Event Category Card ───────────────────────────────────────────────────
function EventCategoryCard({
  icon, title, color, borderColor, events,
}: {
  icon: React.ReactNode; title: string; color: string; borderColor: string;
  events: { name: string; when: string }[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`bg-slate-800/60 border ${borderColor} rounded-xl overflow-hidden`}>
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center gap-3 px-4 py-3.5 text-left cursor-pointer hover:bg-slate-700/30 transition-colors`}
      >
        <span className={`${color} text-lg`}>{icon}</span>
        <span className="font-bold text-white text-sm flex-1">{title}</span>
        <span className="text-xs text-slate-500">{events.length} events</span>
        <ChevronRight size={14} className={`text-slate-500 transition-transform duration-200 ${open ? "rotate-90" : ""}`} />
      </button>
      {open && (
        <div className="border-t border-slate-700 divide-y divide-slate-700/50">
          {events.map((ev) => (
            <div key={ev.name} className="flex items-start gap-3 px-4 py-2.5">
              <code className="text-xs text-violet-300 bg-violet-500/10 px-2 py-0.5 rounded font-mono shrink-0 mt-0.5">{ev.name}</code>
              <p className="text-xs text-slate-400 leading-relaxed">{ev.when}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Quiz ──────────────────────────────────────────────────────────────────
function QuizSection() {
  const questions = [
    {
      q: "What's the difference between onClick in HTML and React?",
      options: ["No difference", "React uses camelCase (onClick), HTML uses lowercase (onclick)", "React uses lowercase (onclick)"],
      answer: 1,
      explanation: "React always uses camelCase for event names — onClick, onChange, onSubmit — never lowercase.",
    },
    {
      q: "How do you stop a form from reloading the page when submitted?",
      options: ["return false", "e.stopPropagation()", "e.preventDefault()"],
      answer: 2,
      explanation: "e.preventDefault() stops the browser's default behavior — like page reload on form submit.",
    },
    {
      q: "Which event fires every time an input value changes?",
      options: ["onInput", "onChange", "onType"],
      answer: 1,
      explanation: "onChange fires on every keystroke in an input field — it's the most common event for forms.",
    },
    {
      q: "What does e.stopPropagation() do?",
      options: [
        "Prevents the page from reloading",
        "Stops the event from bubbling up to parent elements",
        "Removes the event listener",
      ],
      answer: 1,
      explanation: "stopPropagation stops the event from reaching parent elements. Useful when a child and parent both have click handlers.",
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
              if (revealed && correct) cls = "border-violet-500 bg-violet-500/10 text-violet-300";
              else if (revealed && selected && !correct) cls = "border-rose-500 bg-rose-500/10 text-rose-300";
              return (
                <button
                  key={oi} disabled={revealed}
                  onClick={() => setAnswers(a => ({ ...a, [qi]: oi }))}
                  className={`w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all duration-150 cursor-pointer disabled:cursor-default ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {answers[qi] !== undefined && (
            <div className={`mt-3 text-xs p-3 rounded-lg ${answers[qi] === q.answer ? "bg-violet-500/10 text-violet-300" : "bg-rose-500/10 text-rose-300"}`}>
              {answers[qi] === q.answer ? "✅ Correct! " : "❌ Not quite. "}{q.explanation}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
const ReactEventsPage = () => {

  const clickCode = `function LikeButton() {
  const [liked, setLiked] = useState(false);

  // This function runs when the button is clicked
  function handleClick() {
    setLiked(!liked);
    console.log("Button was clicked!");
  }

  return (
    <button onClick={handleClick}>
      {liked ? "❤️ Liked!" : "🤍 Like"}
    </button>
  );
}`;

  const syntheticCode = `function MyForm() {
  function handleSubmit(e) {
    // 'e' is the event object — it has useful info!
    e.preventDefault(); // stop page from reloading

    console.log("Form submitted!");
    console.log("Event type:", e.type);      // "submit"
    console.log("Target element:", e.target); // the form element
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="username" placeholder="Your name" />
      <button type="submit">Submit</button>
    </form>
  );
}`;

  const bubbleCode = `function Parent() {
  return (
    // This onClick ALSO fires when child is clicked!
    <div onClick={() => console.log("Parent clicked")}>
      <button
        onClick={(e) => {
          e.stopPropagation(); // 🛑 Stop bubbling up!
          console.log("Only button clicked");
        }}
      >
        Click Me
      </button>
    </div>
  );
}`;

  const inlineVsHandler = `// ❌ Less readable — logic mixed into JSX
<button onClick={() => { setCount(count + 1); setLabel("clicked"); }}>
  Click
</button>

// ✅ Better — clean and testable
function handleClick() {
  setCount(count + 1);
  setLabel("clicked");
}

<button onClick={handleClick}>Click</button>`;

  const passArgCode = `function ShoppingCart() {
  function removeItem(itemId) {
    console.log("Removing item:", itemId);
    // remove from list...
  }

  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.name}
          {/* ✅ Use arrow function to pass arguments */}
          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}`;

  const keyboardCode = `function SearchBox() {
  const [query, setQuery] = useState("");

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      console.log("Searching for:", query);
      // trigger search...
    }
    if (e.key === "Escape") {
      setQuery(""); // clear on Escape
    }
  }

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder="Search... (press Enter)"
    />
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
            <span className="text-violet-400 font-semibold">Events</span>
          </div>

          {/* Nav */}
          <div className="flex justify-between mb-8">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
              <ChevronLeft size={15} /> Previous
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 border border-violet-600 text-white text-sm font-semibold hover:bg-violet-500 transition-colors cursor-pointer shadow-lg shadow-violet-900/30">
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* Hero */}
          <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-slate-900 via-violet-950/30 to-slate-900 p-7 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold bg-violet-500/15 text-violet-400 border border-violet-500/30 px-3 py-1 rounded-full uppercase tracking-wider">Tutorial</span>
              <span className="text-slate-500 text-xs">React › Events</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white mb-3 leading-tight">React Events</h1>
            <p className="text-slate-400 text-base leading-relaxed">
              Events are how React apps respond to the user. A button click, a keypress, a mouse hover —
              these are all <span className="text-violet-400 font-semibold">events</span>.
              React makes it super easy to listen for them and run your code when they happen.
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              {[
                { icon: <MousePointer size={14} />, label: "Mouse Events" },
                { icon: <Keyboard size={14} />, label: "Keyboard Events" },
                { icon: <Move size={14} />, label: "Form Events" },
                { icon: <Monitor size={14} />, label: "Window Events" },
              ].map((p) => (
                <div key={p.label} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold">
                  {p.icon}{p.label}
                </div>
              ))}
            </div>
          </div>

          {/* Real life analogy */}
          <section className="mb-8">
            <SH>Think of Events like a Doorbell 🔔</SH>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 text-sm text-slate-300 leading-relaxed">
              <p className="mb-3">
                Imagine your house has a doorbell. You don't stand at the door all day watching for visitors.
                Instead, you <strong className="text-white">set up the doorbell</strong> (add an event listener),
                and when someone presses it (the event fires), you go answer the door (your handler function runs).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                {[
                  { emoji: "🔔", title: "The Doorbell", subtitle: "= The Event", desc: "Something the user does — click, type, hover" },
                  { emoji: "👂", title: "You Waiting", subtitle: "= The Listener", desc: "onClick, onChange, onKeyDown on an element" },
                  { emoji: "🚶", title: "Answering Door", subtitle: "= The Handler", desc: "The function that runs when the event fires" },
                ].map(item => (
                  <div key={item.title} className="bg-slate-900/60 rounded-xl p-4 border border-slate-700 text-center">
                    <div className="text-2xl mb-1">{item.emoji}</div>
                    <p className="font-bold text-white text-sm">{item.title}</p>
                    <p className="text-violet-400 text-xs font-semibold mb-1">{item.subtitle}</p>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* HTML vs React comparison */}
          <section className="mb-8">
            <SH>HTML Events vs React Events</SH>
            <p className="text-slate-400 text-sm mb-4">
              If you've used HTML before, you've seen events. React works the same way — just with a couple of small differences:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-rose-950/30 border border-rose-500/20 rounded-xl p-4">
                <p className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-3">📄 HTML (old way)</p>
                <div className="space-y-2 font-mono text-xs">
                  <p className="text-slate-300"><span className="text-rose-300">onclick</span>=<span className="text-amber-300">"doSomething()"</span></p>
                  <p className="text-slate-300"><span className="text-rose-300">onchange</span>=<span className="text-amber-300">"handleChange()"</span></p>
                  <p className="text-slate-300"><span className="text-rose-300">onsubmit</span>=<span className="text-amber-300">"handleSubmit()"</span></p>
                  <p className="text-slate-300"><span className="text-rose-300">onkeydown</span>=<span className="text-amber-300">"handleKey()"</span></p>
                </div>
                <p className="text-xs text-slate-500 mt-3">All lowercase. Value is a string.</p>
              </div>
              <div className="bg-violet-950/30 border border-violet-500/20 rounded-xl p-4">
                <p className="text-xs font-bold text-violet-400 uppercase tracking-wider mb-3">⚛️ React (new way)</p>
                <div className="space-y-2 font-mono text-xs">
                  <p className="text-slate-300"><span className="text-violet-300">onClick</span>=<span className="text-amber-300">{"{doSomething}"}</span></p>
                  <p className="text-slate-300"><span className="text-violet-300">onChange</span>=<span className="text-amber-300">{"{handleChange}"}</span></p>
                  <p className="text-slate-300"><span className="text-violet-300">onSubmit</span>=<span className="text-amber-300">{"{handleSubmit}"}</span></p>
                  <p className="text-slate-300"><span className="text-violet-300">onKeyDown</span>=<span className="text-amber-300">{"{handleKey}"}</span></p>
                </div>
                <p className="text-xs text-slate-500 mt-3">camelCase. Value is a <strong className="text-violet-300">function</strong>, not a string.</p>
              </div>
            </div>
            <TipBox type="info">
              The two key rules in React: use <strong className="text-white">camelCase</strong> (onClick not onclick)
              and pass a <strong className="text-white">function reference</strong> (not a string).
            </TipBox>
          </section>

          {/* Your first event */}
          <section className="mb-8">
            <SH>Your First Event Handler</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              An <strong className="text-white">event handler</strong> is just a normal function that runs when an event happens.
              You write the function, then tell React which element should trigger it:
            </p>
            <CodeBlock code={clickCode} language="jsx" />
            <TipBox type="success">
              Notice: we write <code className="bg-slate-800 text-violet-300 px-1 rounded text-xs">onClick={"{handleClick}"}</code> —
              we pass the function <em>itself</em>, not the result of calling it.
              Never write <code className="bg-slate-800 text-rose-300 px-1 rounded text-xs">onClick={"{handleClick()}"}</code> with parentheses
              (that would call it immediately on render)!
            </TipBox>
          </section>

          {/* The Event Object */}
          <section className="mb-8">
            <SH>The Event Object (e)</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              When an event fires, React passes an <strong className="text-white">event object</strong> to your handler function.
              It's usually called <code className="bg-slate-800 text-violet-300 px-1 rounded text-xs">e</code> or <code className="bg-slate-800 text-violet-300 px-1 rounded text-xs">event</code>.
              It holds useful information about what just happened.
            </p>
            <CodeBlock code={syntheticCode} language="jsx" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {[
                { prop: "e.target", desc: "The element that fired the event (e.g., the input)" },
                { prop: "e.type", desc: 'The event type (e.g., "click", "submit", "change")' },
                { prop: "e.key", desc: 'Which key was pressed (e.g., "Enter", "Escape")' },
                { prop: "e.preventDefault()", desc: "Stops the browser default (like page reload on submit)" },
                { prop: "e.stopPropagation()", desc: "Stops the event from reaching parent elements" },
                { prop: "e.target.value", desc: "Current value of an input field" },
              ].map((item) => (
                <div key={item.prop} className="flex items-start gap-2 bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2.5">
                  <code className="text-xs text-violet-300 font-mono shrink-0 mt-0.5">{item.prop}</code>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Event Bubbling */}
          <section className="mb-8">
            <SH>Event Bubbling 🫧</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              When you click a button inside a div, <em>both</em> the button AND the div fire their click events.
              This is called <strong className="text-white">event bubbling</strong> — events "bubble up" from child to parent.
            </p>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 mb-3">
              <div className="border-2 border-dashed border-amber-500/40 rounded-xl p-4 relative">
                <p className="text-xs text-amber-400 font-bold mb-3">Parent div (has onClick)</p>
                <div className="border-2 border-dashed border-violet-500/40 rounded-xl p-4 relative">
                  <p className="text-xs text-violet-400 font-bold mb-2">Child button (has onClick)</p>
                  <p className="text-xs text-slate-400">When child is clicked → child fires → event bubbles up → parent fires too!</p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                    <span>🖱️ click</span>
                    <span>→</span>
                    <span className="text-violet-400">child fires</span>
                    <span>→</span>
                    <span className="text-amber-400">parent fires</span>
                  </div>
                </div>
              </div>
            </div>
            <CodeBlock code={bubbleCode} language="jsx" />
            <TipBox type="warning">
              Bubbling is usually fine, but sometimes unwanted. Use <code className="bg-slate-800 text-amber-300 px-1 rounded text-xs">e.stopPropagation()</code> to stop
              an event from reaching parent elements when needed.
            </TipBox>
          </section>

          {/* Passing Arguments */}
          <section className="mb-8">
            <SH>Passing Arguments to Handlers</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Sometimes you need to pass extra info to your handler — like which item to delete in a list.
              Wrap your handler in an arrow function to do this:
            </p>
            <CodeBlock code={passArgCode} language="jsx" />
            <TipBox type="info">
              <code className="bg-slate-800 text-violet-300 px-1 rounded text-xs">{"onClick={() => removeItem(item.id)}"}</code> creates a new arrow function
              that calls your handler with the right argument. This is the standard pattern in React.
            </TipBox>
          </section>

          {/* Keyboard Events */}
          <section className="mb-8">
            <SH>Keyboard Events ⌨️</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              Use keyboard events to let users interact without a mouse — like pressing Enter to search
              or Escape to close a modal.
            </p>
            <CodeBlock code={keyboardCode} language="jsx" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
              {["Enter", "Escape", "ArrowUp", "ArrowDown", "Tab", "Space", "Backspace", "Shift"].map(key => (
                <div key={key} className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-center">
                  <code className="text-xs text-violet-300 font-mono">{`e.key === "${key}"`}</code>
                </div>
              ))}
            </div>
          </section>

          {/* Inline vs Handler */}
          <section className="mb-8">
            <SH>Inline Functions vs Named Handlers</SH>
            <p className="text-slate-400 text-sm mb-3 leading-relaxed">
              You can write your logic directly in JSX or in a separate function. Here's when to use each:
            </p>
            <CodeBlock code={inlineVsHandler} language="jsx" />
            <TipBox type="success">
              Use <strong className="text-white">named handlers</strong> when there's more than one line of logic.
              They're easier to read, test, and reuse. Inline arrows are fine for one-liners like toggling a boolean.
            </TipBox>
          </section>

          {/* All Event Types */}
          <section className="mb-8">
            <SH>All Common React Events</SH>
            <p className="text-slate-400 text-sm mb-4">Click any category to explore the events inside 👇</p>
            <div className="space-y-3">
              <EventCategoryCard
                icon={<MousePointer size={16} />} title="Mouse Events" color="text-violet-400" borderColor="border-violet-500/30"
                events={[
                  { name: "onClick", when: "User clicks the element" },
                  { name: "onDoubleClick", when: "User double-clicks the element" },
                  { name: "onMouseEnter", when: "Mouse cursor moves into the element" },
                  { name: "onMouseLeave", when: "Mouse cursor moves out of the element" },
                  { name: "onMouseOver", when: "Mouse is over element or its children" },
                  { name: "onMouseDown", when: "Mouse button is pressed down" },
                  { name: "onMouseUp", when: "Mouse button is released" },
                  { name: "onContextMenu", when: "Right-click (context menu) is triggered" },
                ]}
              />
              <EventCategoryCard
                icon={<Keyboard size={16} />} title="Keyboard Events" color="text-sky-400" borderColor="border-sky-500/30"
                events={[
                  { name: "onKeyDown", when: "A key is pressed down (fires first)" },
                  { name: "onKeyUp", when: "A key is released" },
                  { name: "onKeyPress", when: "⚠️ Deprecated — use onKeyDown instead" },
                ]}
              />
              <EventCategoryCard
                icon={<Move size={16} />} title="Form & Input Events" color="text-emerald-400" borderColor="border-emerald-500/30"
                events={[
                  { name: "onChange", when: "Input value changes (fires on every keystroke)" },
                  { name: "onSubmit", when: "Form is submitted (button clicked or Enter pressed)" },
                  { name: "onFocus", when: "Element receives focus (user tabs to it or clicks it)" },
                  { name: "onBlur", when: "Element loses focus (user clicks away)" },
                  { name: "onInput", when: "Input value changes (similar to onChange in React)" },
                  { name: "onReset", when: "Form is reset to default values" },
                ]}
              />
              <EventCategoryCard
                icon={<Monitor size={16} />} title="Other Events" color="text-amber-400" borderColor="border-amber-500/30"
                events={[
                  { name: "onScroll", when: "User scrolls the element" },
                  { name: "onWheel", when: "Mouse wheel is rotated" },
                  { name: "onDrag", when: "Element is being dragged" },
                  { name: "onDrop", when: "A dragged element is dropped here" },
                  { name: "onCopy", when: "User copies content (Ctrl+C)" },
                  { name: "onPaste", when: "User pastes content (Ctrl+V)" },
                  { name: "onLoad", when: "Resource (image, iframe) has loaded" },
                  { name: "onError", when: "Resource failed to load" },
                ]}
              />
            </div>
          </section>

          {/* Live Playground */}
          <section className="mb-8">
            <SH>Try It — Live Event Playground 🎮</SH>
            <p className="text-slate-400 text-sm mb-2">Interact with the elements below and see events fire in real time:</p>
            <EventPlayground />
          </section>

          {/* Quiz */}
          <section className="mb-8">
            <SH>Test Yourself 🧠</SH>
            <QuizSection />
          </section>

          {/* Summary */}
          <section className="mb-8">
            <div className="bg-gradient-to-br from-violet-950/40 to-slate-900 border border-violet-500/20 rounded-2xl p-6">
              <h3 className="font-extrabold text-white text-lg mb-4 flex items-center gap-2">
                <BookOpen size={18} className="text-violet-400" /> What You Learned
              </h3>
              <ul className="space-y-3">
                {[
                  "Events let you respond to user actions — clicks, typing, hovering, submitting.",
                  "React uses camelCase (onClick) and passes functions, not strings.",
                  "Event handlers receive an event object (e) with useful properties.",
                  "e.preventDefault() stops browser defaults. e.stopPropagation() stops bubbling.",
                  "Use arrow functions to pass arguments to event handlers.",
                  "Name your handlers (handleClick) for complex logic; use inline arrows for simple one-liners.",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="text-violet-400 font-bold shrink-0">{i + 1}.</span>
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
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 border border-violet-600 text-white text-sm font-semibold hover:bg-violet-500 transition-colors cursor-pointer shadow-lg shadow-violet-900/30">
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">💻</div>
              <h3 className="font-extrabold text-white text-base mb-2">Practice Events</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">Build a mini counter, toggle button, and drag-and-drop list to practice event handling.</p>
              <button className="flex items-center gap-2 text-xs font-bold text-white bg-violet-600 px-4 py-2 rounded-lg hover:bg-violet-500 transition-colors cursor-pointer">
                Start Practice →
              </button>
            </div>
            <div className="bg-gradient-to-br from-amber-950/40 to-slate-900 border border-amber-500/20 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200 cursor-pointer">
              <div className="text-2xl mb-3">🎯</div>
              <h3 className="font-extrabold text-amber-100 text-base mb-2">Interview Prep</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">React event handling questions asked at top companies like Google and Meta.</p>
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

export default ReactEventsPage;