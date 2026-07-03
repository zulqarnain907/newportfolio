import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  Copy,
  Check,
  Lightbulb,
  AlertTriangle,
  MousePointer,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// ============================================================================
// TYPES
// ============================================================================

interface CodeBlockProps {
  code: string;
  language?: "bash" | "jsx" | "javascript";
}

// ============================================================================
// COMPONENTS
// ============================================================================

/**
 * CodeBlock Component - Displays code with copy and try-it-yourself functionality
 */
const CodeBlock = ({ code, language = "jsx" }: CodeBlockProps) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTryItYourself = () => {
    navigate("/all-compilers", { state: { code, language: "React JS" } });
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl my-6">
      <div className="bg-slate-800 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="text-xs text-slate-400 font-mono uppercase tracking-widest ml-2">
            {language}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-all duration-200 ${
              copied
                ? "bg-green-500/20 border-green-500/40 text-green-400"
                : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "Copied!" : "Copy"}
          </button>
          {language === "jsx" && (
            <button
              onClick={handleTryItYourself}
              className="flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-500 px-3 py-1.5 rounded-md shadow-lg hover:opacity-90 transition-opacity"
            >
              <Play size={12} fill="white" /> Try it Yourself »
            </button>
          )}
        </div>
      </div>
      <div className="bg-slate-900 p-5 overflow-x-auto">
        <pre className="text-slate-300 font-mono text-sm leading-7 whitespace-pre-wrap break-words">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ReactEventsPage = () => {
  const navigate = useNavigate();

  // Code Examples
  const basicEvents = `// Events in React are like HTML events, but with camelCase
import { useState } from 'react';

function Button() {
  const [clicks, setClicks] = useState(0);

  // onClick event handler
  const handleClick = () => {
    setClicks(clicks + 1);
  };

  return (
    <button onClick={handleClick}>
      Clicked {clicks} times
    </button>
  );
}

// Common events: onClick, onChange, onSubmit, onKeyPress`;

  const eventObject = `// Event handlers receive an event object
import { useState } from 'react';

function Form() {
  const [inputValue, setInputValue] = useState('');

  const handleChange = (event) => {
    // event.target gives you access to the element
    setInputValue(event.target.value);
    
    // Other useful properties:
    // event.target.name - input name attribute
    // event.target.type - input type
    // event.target.id - input id
  };

  return (
    <input 
      type="text"
      value={inputValue}
      onChange={handleChange}
      placeholder="Type something..."
    />
  );
}`;

  const formEvents = `// Handling form submissions
import { useState } from 'react';

function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (event) => {
    // Prevent page reload!
    event.preventDefault();
    
    // Do something with the data
    console.log('Form submitted:', { name, email });
    
    // Clear form
    setName('');
    setEmail('');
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

  const passingArguments = `// Passing arguments to event handlers
import { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build projects' }
  ]);

  // Method 1: Arrow function
  const handleDelete = (itemId) => {
    setTodos(todos.filter(todo => todo.id !== itemId));
  };

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.text}
          {/* Pass the id to the handler */}
          <button onClick={() => handleDelete(todo.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}`;

  const commonEvents = `// Most Common React Events:

// Click Events
<button onClick={handleClick}>Click me</button>

// Input Events
<input onChange={handleChange} />
<input onInput={handleInput} />

// Form Events
<form onSubmit={handleSubmit}>...</form>

// Keyboard Events
<input onKeyDown={handleKeyDown} />
<input onKeyPress={handleKeyPress} />
<input onKeyUp={handleKeyUp} />

// Focus Events
<input onFocus={handleFocus} />
<input onBlur={handleBlur} />

// Mouse Events
<div onMouseEnter={handleEnter} />
<div onMouseLeave={handleLeave} />
<div onMouseMove={handleMove} />`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Main Content */}
      <main className="py-8 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Home size={14} />
            <ChevronRight size={12} />
            <span className="text-slate-600">React</span>
            <ChevronRight size={12} />
            <span className="text-emerald-600 font-semibold">Events</span>
          </div>

          {/* Top Navigation */}
          <div className="flex justify-between mb-8">
            <button className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300">
              <ChevronLeft size={15} /> State
            </button>
            <button 
              onClick={() => navigate("/React/react-conditional-rendering")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700"
            >
              Next <ChevronRight size={15} />
            </button>
          </div>

          {/* Hero Section */}
          <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-white border border-emerald-100 rounded-xl p-7 md:p-9 mb-9">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">
                Tutorial
              </span>
              <span className="text-slate-400 text-xs">React › Events</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
              React Events - Handling User Interactions
            </h1>
            <p className="text-slate-700 text-base leading-relaxed">
              Events let you respond to user actions like clicks, typing, and form submissions. Learn how to 
              make your React app interactive by handling events.
            </p>
          </div>

          {/* What are Events */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              What are Events?
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                <strong>Events</strong> are actions that happen in your app - like clicking a button, typing in an input, 
                or submitting a form. React lets you <strong>listen</strong> for these events and <strong>respond</strong> with code.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-4">
                <p className="text-blue-800 text-sm leading-relaxed">
                  <strong>Simple analogy:</strong> Events are like doorbells. When someone presses the doorbell (event), 
                  you hear it and respond by opening the door (event handler). In React, you define what happens 
                  when an event occurs.
                </p>
              </div>
            </div>
          </section>

          {/* Basic Events */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Basic Event Handling
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              React events use camelCase notation (onClick instead of onclick):
            </p>
            <CodeBlock code={basicEvents} language="jsx" />
            <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
              <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-900 text-sm mb-1">Key Differences from HTML</p>
                <p className="text-amber-800 text-sm">
                  • React events use <strong>camelCase</strong>: onClick, onChange, onSubmit<br />
                  • Pass a <strong>function reference</strong>:  not onClick="handleClick()"<br />
                  • Prevent default behavior explicitly: <code>event.preventDefault()</code>
                </p>
              </div>
            </div>
          </section>

          {/* Event Object */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              The Event Object
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Event handlers receive an event object with useful information:
            </p>
            <CodeBlock code={eventObject} language="jsx" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-xs font-bold text-slate-700 mb-1">event.target</p>
                <p className="text-xs text-slate-600">The element that triggered the event</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-xs font-bold text-slate-700 mb-1">event.target.value</p>
                <p className="text-xs text-slate-600">Current value of input element</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-xs font-bold text-slate-700 mb-1">event.preventDefault()</p>
                <p className="text-xs text-slate-600">Stop default browser behavior</p>
              </div>
            </div>
          </section>

          {/* Form Events */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Handling Form Submissions
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Forms in React need special handling to prevent page reloads:
            </p>
            <CodeBlock code={formEvents} language="jsx" />
            <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-amber-800 text-sm">
                Always call <code>event.preventDefault()</code> in form submit handlers to prevent the page from reloading!
              </p>
            </div>
          </section>

          {/* Passing Arguments */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Passing Arguments to Handlers
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Sometimes you need to pass extra data to your event handler:
            </p>
            <CodeBlock code={passingArguments} language="jsx" />
            <div className="flex items-start gap-2 bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
              <Lightbulb className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900 text-sm mb-1">Pro Tip</p>
                <p className="text-green-800 text-sm">
                  Use an arrow function to pass arguments: <code></code>. 
                  This creates a new function that calls your handler with the argument.
                </p>
              </div>
            </div>
          </section>

          {/* Common Events */}
          <section className="mb-9">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-600 rounded-full inline-block" />
              Most Common React Events
            </h2>
            <CodeBlock code={commonEvents} language="jsx" />
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 mt-4">
              <h3 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
                <MousePointer size={20} /> Practice Time!
              </h3>
              <p className="text-blue-800 text-sm mb-4">
                Try creating a button that shows an alert with your name when clicked. Use the onClick event!
              </p>
              <CodeBlock code={`// Practice: Click Event
function GreetingButton() {
  const handleUserClick = () => {
    alert('Hello from React!');
  };

  return (
    <button onClick={handleUserClick}>
      Click me!
    </button>
  );
}`} language="jsx" />
            </div>
          </section>

          {/* Navigation */}
          <div className="flex justify-between items-center gap-4">
            <button
              onClick={() => navigate("/React/react-state")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-white text-slate-700 border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"
            >
              <ChevronLeft size={15} /> Previous
            </button>
            <button
              onClick={() => navigate("/React/react-conditional-rendering")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-lg border-2 font-semibold text-sm transition-all bg-emerald-600 text-white border-emerald-600 shadow-md hover:bg-emerald-700"
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReactEventsPage;