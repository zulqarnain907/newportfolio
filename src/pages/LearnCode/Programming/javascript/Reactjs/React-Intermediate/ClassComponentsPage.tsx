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
// SHARED PRIMITIVES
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
    <span className="w-1 h-6 rounded-full bg-sky-500 flex-shrink-0" />
    {children}
  </h2>
);

type CalloutType = "note" | "tip" | "warning";
const Callout: React.FC<{ type: CalloutType; children: React.ReactNode }> = ({ type, children }) => {
  const map = {
    note:    { bg: "bg-blue-50",  border: "border-blue-200",  text: "text-blue-800",  icon: <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />,          label: "Note" },
    tip:     { bg: "bg-sky-50",   border: "border-sky-200",   text: "text-sky-800",   icon: <Lightbulb className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />,       label: "Tip" },
    warning: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800", icon: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />, label: "Warning" },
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
              <td key={j} className={`px-4 py-3 text-gray-700 ${j === 0 ? "font-mono text-xs text-sky-700 font-semibold" : ""}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// LIFECYCLE TIMELINE VISUAL
// ─────────────────────────────────────────────────────────────────────────────
const LifecycleTimeline: React.FC = () => {
  const [activePhase, setActivePhase] = useState<number | null>(null);

  const phases = [
    {
      phase: "Mounting",
      color: "bg-sky-500",
      lightColor: "bg-sky-50",
      borderColor: "border-sky-300",
      textColor: "text-sky-700",
      methods: [
        { name: "constructor()", desc: "Called first. Initialize state and bind event handlers here." },
        { name: "render()", desc: "Returns the JSX that React will paint to the screen." },
        { name: "componentDidMount()", desc: "Called after component appears in the DOM. Perfect for API calls, subscriptions, or DOM manipulations." },
      ],
    },
    {
      phase: "Updating",
      color: "bg-amber-500",
      lightColor: "bg-amber-50",
      borderColor: "border-amber-300",
      textColor: "text-amber-700",
      methods: [
        { name: "render()", desc: "Re-renders the component whenever props or state change." },
        { name: "componentDidUpdate()", desc: "Called after every re-render. Use it to react to prop/state changes (e.g., fetch new data)." },
        { name: "shouldComponentUpdate()", desc: "Optional. Return false to skip a re-render for performance optimization." },
      ],
    },
    {
      phase: "Unmounting",
      color: "bg-red-500",
      lightColor: "bg-red-50",
      borderColor: "border-red-300",
      textColor: "text-red-700",
      methods: [
        { name: "componentWillUnmount()", desc: "Called just before the component is removed from the DOM. Clean up timers, subscriptions, and event listeners here." },
      ],
    },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3">
        <span className="text-sm font-bold text-gray-800">Interactive: Lifecycle Phases</span>
        <span className="ml-2 text-xs text-gray-400">— Click a phase to explore its methods</span>
      </div>
      <div className="p-5">
        {/* phase tabs */}
        <div className="flex gap-3 mb-5 flex-wrap">
          {phases.map((p, i) => (
            <button
              key={p.phase}
              onClick={() => setActivePhase(activePhase === i ? null : i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
                activePhase === i
                  ? `${p.color} text-white border-transparent shadow-md`
                  : `bg-white ${p.borderColor} ${p.textColor} hover:shadow-sm`
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${activePhase === i ? "bg-white" : p.color}`} />
              {p.phase}
            </button>
          ))}
        </div>

        {/* methods list */}
        {activePhase !== null && (
          <div className={`${phases[activePhase].lightColor} border ${phases[activePhase].borderColor} rounded-xl p-4 space-y-3`}>
            {phases[activePhase].methods.map((m) => (
              <div key={m.name} className="flex items-start gap-3">
                <code className={`text-xs font-mono font-semibold ${phases[activePhase].textColor} bg-white border ${phases[activePhase].borderColor} px-2 py-1 rounded-lg flex-shrink-0 mt-0.5`}>
                  {m.name}
                </code>
                <p className="text-sm text-gray-700 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        )}

        {activePhase === null && (
          <p className="text-sm text-gray-400 text-center py-4">👆 Click a phase above to see its lifecycle methods</p>
        )}

        {/* flow arrows */}
        <div className="flex items-center justify-center gap-2 mt-5 flex-wrap">
          {phases.map((p, i) => (
            <React.Fragment key={p.phase}>
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${p.color} text-white`}>{p.phase}</span>
              {i < phases.length - 1 && <ChevronRight className="w-4 h-4 text-gray-400" />}
            </React.Fragment>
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
                <span className="text-sky-600 font-bold mr-2">Q{qIdx + 1}.</span>{q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls = "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all ";
                if (!isRevealed) cls += selected[qIdx] === oIdx ? "border-sky-400 bg-sky-50 text-sky-800 font-medium" : "border-gray-200 hover:border-sky-300 hover:bg-sky-50/50 text-gray-700";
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
                <button
                  onClick={() => { if (selected[qIdx] !== null) { const r = [...revealed]; r[qIdx] = true; setRevealed(r); } }}
                  disabled={selected[qIdx] === null}
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${selected[qIdx] !== null ? "bg-sky-500 hover:bg-sky-600 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
                >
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
const ClassComponentsPage: React.FC = () => {

  const basicClass = `import React, { Component } from 'react';

class Welcome extends Component {
  render() {
    return <h1>Hello, World!</h1>;
  }
}

export default Welcome;`;

  const classWithProps = `import React, { Component } from 'react';

class Greeting extends Component {
  render() {
    // Props are accessed via this.props
    const { name, role } = this.props;

    return (
      <div>
        <h2>Hello, {name}!</h2>
        <p>Your role: {role}</p>
      </div>
    );
  }
}

// Usage
// <Greeting name="Sara" role="Admin" />`;

  const classWithState = `import React, { Component } from 'react';

class Counter extends Component {
  // Step 1: Define initial state in constructor
  constructor(props) {
    super(props);           // always call super(props) first!
    this.state = {
      count: 0,
    };
  }

  // Step 2: Update state using this.setState()
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  // Step 3: Read state via this.state in render()
  render() {
    return (
      <div>
        <h2>Count: {this.state.count}</h2>
        <button onClick={this.increment}>+</button>
        <button onClick={this.decrement}>-</button>
      </div>
    );
  }
}

export default Counter;`;

  const setStateFunctional = `// ✅ Correct — use functional form when new state depends on old state
this.setState((prevState) => ({
  count: prevState.count + 1,
}));

// ❌ Risky — this.state may be stale in async contexts
this.setState({ count: this.state.count + 1 });`;

  const mountingCode = `class DataLoader extends Component {
  constructor(props) {
    super(props);
    this.state = { data: null, loading: true };
  }

  // Called after component is added to the DOM
  componentDidMount() {
    fetch('/api/data')
      .then((res) => res.json())
      .then((data) => this.setState({ data, loading: false }));
  }

  render() {
    if (this.state.loading) return <p>Loading...</p>;
    return <pre>{JSON.stringify(this.state.data, null, 2)}</pre>;
  }
}`;

  const updatingCode = `class SearchBox extends Component {
  componentDidUpdate(prevProps, prevState) {
    // Only fetch if the search query actually changed
    if (prevProps.query !== this.props.query) {
      this.fetchResults(this.props.query);
    }
  }

  fetchResults(query) {
    fetch(\`/api/search?q=\${query}\`)
      .then((res) => res.json())
      .then((results) => this.setState({ results }));
  }

  render() { ... }
}`;

  const unmountingCode = `class Timer extends Component {
  componentDidMount() {
    // Start a timer when component mounts
    this.timerID = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
    // ✅ Clean up the timer to prevent memory leaks
    clearInterval(this.timerID);
  }

  render() {
    return <p>Time: {this.state?.time?.toLocaleTimeString()}</p>;
  }
}`;

  const eventBinding = `class ButtonExample extends Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };

    // Option 1: Bind in constructor
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState({ clicked: true });
  }

  // Option 2: Arrow function class field (no bind needed)
  handleHover = () => {
    console.log('Hovered!');
  };

  render() {
    return (
      <button onClick={this.handleClick} onMouseEnter={this.handleHover}>
        {this.state.clicked ? 'Clicked!' : 'Click me'}
      </button>
    );
  }
}`;

  const errorBoundary = `class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  // Called when a child component throws an error
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Error caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong. Please refresh.</h2>;
    }
    return this.props.children;
  }
}

// Usage
<ErrorBoundary>
  <MyComponent />
</ErrorBoundary>`;

  const doCode = `// ✅ Always call super(props) in constructor
constructor(props) {
  super(props);
  this.state = { count: 0 };
}

// ✅ Use setState() to update state
this.setState({ count: 1 });

// ✅ Clean up in componentWillUnmount
componentWillUnmount() {
  clearInterval(this.timerID);
}`;

  const dontCode = `// ❌ Never mutate state directly
this.state.count = 1;   // React won't re-render!

// ❌ Don't forget super(props)
constructor(props) {
  this.state = { count: 0 }; // this.props will be undefined!
}

// ❌ Don't call setState in render()
render() {
  this.setState({ x: 1 }); // infinite loop!
  return <div />;
}`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What method must every class component have?",
      options: ["constructor()", "componentDidMount()", "render()", "setState()"],
      correctIndex: 2,
      explanation: "Every class component must have a render() method. It is the only required method — it returns the JSX that React displays on screen.",
    },
    {
      question: "What is the correct way to update state in a class component?",
      options: [
        "this.state.count = 1",
        "this.setState({ count: 1 })",
        "this.updateState({ count: 1 })",
        "setState({ count: 1 })",
      ],
      correctIndex: 1,
      explanation: "Always use this.setState() to update state. Direct mutation like this.state.x = 1 won't trigger a re-render.",
    },
    {
      question: "Which lifecycle method is best for making API calls after a component loads?",
      options: ["constructor()", "render()", "componentWillUnmount()", "componentDidMount()"],
      correctIndex: 3,
      explanation: "componentDidMount() runs after the component is added to the DOM — perfect for fetching data, setting up subscriptions, or DOM interactions.",
    },
    {
      question: "What is the purpose of componentWillUnmount()?",
      options: [
        "To update the component's state one last time",
        "To fetch data before the component disappears",
        "To clean up timers, subscriptions, and event listeners",
        "To re-render the component before removal",
      ],
      correctIndex: 2,
      explanation: "componentWillUnmount() is called right before a component is removed from the DOM. Use it to clean up any side effects to prevent memory leaks.",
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
          <span className="text-sky-600 font-semibold">Class Components</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-sky-500 hover:bg-sky-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next<ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* hero */}
        <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-sky-700 bg-sky-100 border border-sky-200 px-3 py-1 rounded-full mb-3 uppercase">Tutorial</span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">Class Components</h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            Class components were the original way to build stateful React UIs. Understanding them
            helps you work with older codebases and grasp the lifecycle concepts that Hooks are built on.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Class Syntax", "this.props", "this.state", "setState()", "Lifecycle Methods", "Event Binding", "Error Boundaries"].map((tag) => (
              <span key={tag} className="text-xs font-medium bg-white border border-sky-200 text-sky-700 px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        {/* what is a class component */}
        <SectionHeading>What is a Class Component?</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          A class component is a JavaScript <strong>ES6 class</strong> that extends{" "}
          <IC>React.Component</IC>. It must implement a <IC>render()</IC> method that
          returns JSX. Before React Hooks (v16.8), class components were the <em>only</em> way
          to use state and lifecycle methods.
        </p>

        <CodeBlock filename="Welcome.jsx" code={basicClass} />

        <Callout type="note">
          Today most new React code uses functional components with Hooks. However, many
          production codebases still contain class components — so understanding them is essential.
        </Callout>

        {/* props */}
        <SectionHeading>Accessing Props with this.props</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          In a class component, props are not received as function arguments. Instead, they are
          accessed through <IC>this.props</IC> anywhere inside the class — in{" "}
          <IC>render()</IC>, lifecycle methods, or event handlers.
        </p>

        <CodeBlock filename="Greeting.jsx" code={classWithProps} />

        <Callout type="tip">
          Destructure props at the top of <IC>render()</IC> for cleaner code:{" "}
          <IC>{"const { name, role } = this.props;"}</IC>
        </Callout>

        {/* state */}
        <SectionHeading>Managing State with this.state</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          State is initialized in the <IC>constructor</IC> as a plain object assigned to{" "}
          <IC>this.state</IC>. To update it, always use <IC>this.setState()</IC> —
          never mutate <IC>this.state</IC> directly, or React won't know to re-render.
        </p>

        <CodeBlock filename="Counter.jsx" code={classWithState} />

        <Callout type="warning">
          <IC>this.setState()</IC> is <strong>asynchronous</strong>. If your new state
          depends on the current state, use the functional form of setState to avoid stale values.
        </Callout>

        <CodeBlock filename="setState.jsx" code={setStateFunctional} />

        {/* lifecycle */}
        <SectionHeading>Lifecycle Methods</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Class components have <strong>lifecycle methods</strong> — special methods React
          calls automatically at different stages of a component's life: when it{" "}
          <em>mounts</em> (appears), <em>updates</em> (re-renders), and{" "}
          <em>unmounts</em> (disappears).
        </p>

        <LifecycleTimeline />

        <ComparisonTable
          headers={["Lifecycle Method", "When it runs", "Common use"]}
          rows={[
            ["constructor()", "Before first render", "Initialize state, bind handlers"],
            ["render()", "On every render", "Return JSX — required"],
            ["componentDidMount()", "After first render", "API calls, subscriptions, DOM access"],
            ["componentDidUpdate()", "After every re-render", "Respond to prop/state changes"],
            ["shouldComponentUpdate()", "Before re-render", "Performance optimization"],
            ["componentWillUnmount()", "Before removal from DOM", "Clear timers, cancel requests"],
          ]}
        />

        {/* mounting */}
        <SectionHeading>componentDidMount — Fetching Data</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>componentDidMount()</IC> is the right place to make API calls. By this
          point the component is visible in the DOM, so you can safely update state and
          trigger a re-render with the fetched data.
        </p>

        <CodeBlock filename="DataLoader.jsx" code={mountingCode} />

        {/* updating */}
        <SectionHeading>componentDidUpdate — Reacting to Changes</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>componentDidUpdate()</IC> runs after every re-render and receives the
          previous props and state as arguments. Always compare them to avoid infinite
          update loops.
        </p>

        <CodeBlock filename="SearchBox.jsx" code={updatingCode} />

        <Callout type="warning">
          Always wrap <IC>setState()</IC> calls inside <IC>componentDidUpdate()</IC>{" "}
          in a condition that checks if something actually changed. Without the guard,
          you'll create an infinite loop.
        </Callout>

        {/* unmounting */}
        <SectionHeading>componentWillUnmount — Cleaning Up</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          When a component is removed from the screen, React calls{" "}
          <IC>componentWillUnmount()</IC>. Use this to cancel timers, clear intervals,
          unsubscribe from events, or abort pending network requests.
        </p>

        <CodeBlock filename="Timer.jsx" code={unmountingCode} />

        {/* event binding */}
        <SectionHeading>Event Binding in Class Components</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          In class components, regular methods lose their <IC>this</IC> context when
          used as event handlers. There are two common ways to fix this: bind in the
          constructor, or use <strong>arrow function class fields</strong>.
        </p>

        <CodeBlock filename="ButtonExample.jsx" code={eventBinding} />

        <Callout type="tip">
          Arrow function class fields (Option 2) are the modern, cleaner approach.
          They don't require a constructor at all and are the preferred style in most teams.
        </Callout>

        {/* error boundaries */}
        <SectionHeading>Error Boundaries</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <strong>Error Boundaries</strong> are a class-component-only feature. They
          catch JavaScript errors anywhere in their child component tree and display a
          fallback UI instead of crashing the whole app. Functional components{" "}
          <em>cannot</em> be error boundaries.
        </p>

        <CodeBlock filename="ErrorBoundary.jsx" code={errorBoundary} />

        <Callout type="note">
          Error Boundaries only catch errors in the <strong>render phase</strong> and
          lifecycle methods. They do not catch errors inside event handlers — use regular
          try/catch for those.
        </Callout>

        {/* do / don't */}
        <SectionHeading>Common Mistakes</SectionHeading>
        <DoDont doCode={doCode} dontCode={dontCode} />

        {/* quick reference */}
        <SectionHeading>Quick Reference</SectionHeading>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">Class Components Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["class Foo extends Component", "Define a class component"],
              ["render() { return JSX }", "Required — returns what to display"],
              ["this.props.name", "Read a prop passed from parent"],
              ["this.state.count", "Read a state value"],
              ["this.setState({ key: val })", "Update state (triggers re-render)"],
              ["constructor(props) + super(props)", "Initialize state in constructor"],
              ["componentDidMount()", "Run code after first render"],
              ["componentDidUpdate(prev, prevState)", "Run code after re-renders"],
              ["componentWillUnmount()", "Clean up before removal"],
              ["handler = () => {}", "Arrow field — auto-binds this"],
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
          Select an answer and hit <strong>Check Answer</strong>.
        </p>
        <QuizWidget questions={quizQuestions} />

        {/* next steps */}
        <SectionHeading>Next Steps</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
          Now that you understand class components, explore how the same concepts are
          expressed more simply using <strong>Functional Components</strong> and React Hooks.
        </p>
        <div className="bg-gradient-to-br from-gray-50 to-sky-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">Up next in this series:</p>
          <div className="space-y-2">
            {[
              ["Functional Components", "The modern, simpler way to write React components with Hooks"],
              ["Props and State", "Deep dive into how data flows and changes in React"],
              ["React Hooks", "useState, useEffect, and more — the functional alternative to lifecycle methods"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-sky-200 hover:shadow-md transition-all cursor-pointer">
                <ChevronRight className="w-4 h-4 text-sky-500 flex-shrink-0" />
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
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-sky-500 hover:bg-sky-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next<ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ClassComponentsPage;