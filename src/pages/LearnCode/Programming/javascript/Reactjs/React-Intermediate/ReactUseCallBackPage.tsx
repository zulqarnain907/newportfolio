import { useState, useCallback, memo, useEffect, useRef } from "react";
import {
  Copy,
  Check,
  Zap,
  AlertCircle,
  CheckCircle,
  GitBranch,
  RefreshCw,
  Box,
  Plus,
  X,
  BookOpen,
  Code2,
  ExternalLink,
  Trash2,
} from "lucide-react";

// ─── Reusable Components ──────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl sm:text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span className="w-2 h-8 mr-3 rounded shrink-0 bg-blue-500" />
      {children}
    </h2>
  );
}

function CodeBlock({
  id,
  code,
  label = "Example",
  copiedId,
  onCopy,
}: {
  id: string;
  code: string;
  label?: string;
  copiedId: string | null;
  onCopy: (code: string, id: string) => void;
}) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-gray-100 px-3 sm:px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-xs sm:text-sm font-bold text-gray-900">{label}</span>
        <button
          onClick={() => onCopy(code, id)}
          className="h-8 px-2 rounded text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-colors flex items-center gap-1 text-xs sm:text-sm"
        >
          {copiedId === id ? (
            <>
              <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
              <span className="text-green-500 hidden sm:inline">Copied!</span>
              <span className="text-green-500 sm:hidden">Done!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="bg-white p-3 sm:p-4 overflow-x-auto border-l-4 border-l-blue-500">
        <pre className="text-[11px] sm:text-xs md:text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre-wrap break-words">{code}</code>
        </pre>
      </div>
    </div>
  );
}

function TipBox({
  emoji = "💡",
  title = "Tip",
  bgColor = "blue",
  children,
}: {
  emoji?: string;
  title?: string;
  bgColor?: "blue" | "yellow" | "green" | "red" | "purple";
  children: React.ReactNode;
}) {
  const colorMap = {
    blue: "bg-blue-50 border-blue-400",
    yellow: "bg-yellow-50 border-yellow-400",
    green: "bg-green-50 border-green-400",
    red: "bg-red-50 border-red-400",
    purple: "bg-purple-50 border-purple-400",
  };
  
  return (
    <div className={`${colorMap[bgColor]} border-l-4 p-3 sm:p-4 rounded my-6`}>
      <p className="text-xs sm:text-sm text-gray-800">
        <strong className="font-semibold">
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

function ComparisonTable({ data }: { data: { aspect: string; withCallback: string; withoutCallback: string }[] }) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-3 sm:px-4 py-3 text-xs sm:text-sm font-bold">
        📊 With useCallback vs Without useCallback
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900">Aspect</th>
              <th className="text-left px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900">With useCallback ✅</th>
              <th className="text-left px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900">Without useCallback ❌</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((row, idx) => (
              <tr key={idx} className="bg-white hover:bg-gray-50">
                <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 font-medium">{row.aspect}</td>
                <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600">{row.withCallback}</td>
                <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600">{row.withoutCallback}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Interactive Demo Components ──────────────────────────────────────────────

// Child component that shows when it re-renders
const ChildComponent = memo(({ onClick, label, bgColor }: { onClick: () => void; label: string; bgColor: string }) => {
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
  });

  return (
    <div className={`${bgColor} rounded-lg p-3 sm:p-4 border-2 border-gray-300`}>
      <div className="flex justify-between items-start mb-2">
        <p className="font-bold text-gray-900 text-sm sm:text-base">{label}</p>
        <span className="text-[10px] sm:text-xs bg-white px-2 py-1 rounded-full text-gray-600">
          Renders: {renderCount.current}
        </span>
      </div>

      <button
        onClick={onClick}
        className="w-full px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-xs sm:text-sm"
      >
        Click Me!
      </button>
    </div>
  );
});

ChildComponent.displayName = 'ChildComponent';

// ─── Main Page Component ──────────────────────────────────────────────────────

const ReactUseCallbackPage = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // Demo states for interactive examples
  const [count, setCount] = useState(0);
  const [text, setText] = useState("Initial Text");

  const [items, setItems] = useState<string[]>([]);
  const [newItem, setNewItem] = useState(""); 
  
  // WITHOUT useCallback - this function is recreated every render
  const handleClickWithoutCallback = () => {
    console.log("Button clicked!");
    alert("Button clicked! Check the console.");
  };
  
  // WITH useCallback - this function is memoized
  const handleClickWithCallback = useCallback(() => {
    console.log("Button clicked with useCallback!");
    alert("Button clicked! This function is memoized.");
  }, []);
  
  // WITH count dependency
  const handleClickWithCount = useCallback(() => {
    console.log(`Button clicked with count! Count: ${count}`);
    alert(`Button clicked! Count: ${count}`);
  }, [count]);

  // Example: Function that depends on text
  const handleClickWithText = useCallback(() => {
    console.log(`Button clicked with text! Text: ${text}`);
    alert(`Button clicked! Text: ${text}`);
  }, [text]);

  const handleAddItem = useCallback(() => {
    if (newItem.trim()) {
      setItems(prev => [...prev, newItem]);
      setNewItem("");
    }
  }, [newItem]); // Changes only when newItem changes
  
  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };
  
  const cbp = { copiedId, onCopy: handleCopy };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6">
            <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm font-medium">React Performance Hook</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
            useCallback Hook
          </h1>
          <p className="text-base sm:text-xl opacity-95 max-w-2xl mx-auto mt-3 sm:mt-4">
            Memoize your functions to prevent unnecessary re-renders and boost performance!
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        
        {/* ── What is useCallback ───────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>What is useCallback? 🤔</SectionHeading>
          
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base">
              <strong className="text-gray-900">useCallback</strong> is a React Hook that 
              returns a <strong className="text-gray-900">memoized version of your function</strong>. 
              It only changes when one of its dependencies changes.
            </p>
            
            <div className="bg-blue-50 rounded-lg p-4 sm:p-6 my-6 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                Why do we need it?
              </h3>
              <p className="text-blue-800 text-xs sm:text-sm mb-3">
                In JavaScript, functions are objects. Every time a component re-renders, 
                functions inside it are recreated. This can cause problems when passing 
                functions to memoized child components — they'll re-render even if nothing changed!
              </p>
              <div className="bg-white rounded p-3 text-xs sm:text-sm font-mono text-gray-800 overflow-x-auto">
                <code className="whitespace-pre-wrap break-words">
                  // Without useCallback: New function EVERY render<br />
                  const handleClick = () =&gt; { `console.log("clicked");` };<br /><br />
                  // With useCallback: Same function UNTIL dependencies change<br />
                  const handleClick = useCallback(() =&gt; {`<br />
                  &nbsp;&nbsp;console.log("clicked");<br />
                  `}, []);
                </code>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
              {[
                { emoji: "🎯", title: "Prevents Re-renders", desc: "Stops child components from re-rendering unnecessarily" },
                { emoji: "⚡", title: "Improves Performance", desc: "Reduces wasted render cycles in large apps" },
                { emoji: "🔗", title: "Stable References", desc: "Same function reference across renders" },
              ].map((item) => (
                <div key={item.title} className="bg-gray-100 rounded-lg p-3 sm:p-4 text-center hover:shadow-md transition-shadow">
                  <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{item.emoji}</div>
                  <h3 className="font-bold text-gray-900 text-xs sm:text-sm mb-1">{item.title}</h3>
                  <p className="text-[11px] sm:text-xs text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Syntax ────────────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Syntax 📝</SectionHeading>
          
          <p className="text-gray-700 mb-4 text-sm sm:text-base">
            The syntax is simple — wrap your function with <code className="bg-gray-200 px-2 py-1 rounded text-xs sm:text-sm">useCallback</code> 
            and provide a dependency array:
          </p>

          <CodeBlock
            id="syntax"
            code={`import { useCallback } from 'react';

function MyComponent() {
  // Basic syntax
  const memoizedFunction = useCallback(() => {
    // Do something
  }, [dependencies]);
  
  // Example: Function that depends on a value
  const handleSave = useCallback(() => {
    saveData(userId);
  }, [userId]); // Recreated only when userId changes
  
  // Example: Empty dependencies = never changes
  const handleClick = useCallback(() => {
    console.log('I never change!');
  }, []); // Same function for entire component lifetime
  
  // Example: Multiple dependencies
  const handleSubmit = useCallback(() => {
    submitForm(name, email);
  }, [name, email]); // Changes when name OR email changes
  
  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
}`}
            label="useCallback Syntax"
            {...cbp}
          />

          <TipBox emoji="📚" title="Important" bgColor="yellow">
            The dependency array works exactly like <code className="bg-yellow-100 px-1 rounded">useEffect</code>!
            List all values from outside the function that the callback depends on.
          </TipBox>
        </section>

        {/* ── Interactive Demo ──────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Interactive Demo — See the Difference 🎮</SectionHeading>
          
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Click the buttons below to see how <code className="bg-gray-200 px-2 py-1 rounded text-xs sm:text-sm">useCallback</code> 
            affects child component re-renders. Watch the render counters!
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Without useCallback Demo */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">❌ Without useCallback</h3>
                <span className="text-[10px] sm:text-xs bg-red-100 text-red-700 px-2 py-1 rounded ml-auto">Inefficient</span>
              </div>
              
              <ChildComponent 
                onClick={handleClickWithoutCallback}
                label="Child Component (No Memo)"
                bgColor="bg-red-50"
              />
              
              <ChildComponent 
                onClick={handleClickWithCount}
                label="With Count Dep (Changes)"
                bgColor="bg-orange-50"
              />
              
              <div className="mt-4 p-3 bg-gray-100 rounded text-xs sm:text-sm">
                <p className="text-gray-700 mb-2 font-semibold">Parent State:</p>
                <button
                  onClick={() => setCount(prev => prev + 1)}
                  className="w-full px-3 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors text-xs sm:text-sm"
                >
                  Update Parent State ({count})
                </button>
                <p className="text-[10px] sm:text-xs text-gray-500 mt-2">
                  ⚠️ Child re-renders every time parent updates, even though the function doesn't change!
                </p>
              </div>
            </div>

            {/* With useCallback Demo */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">✅ With useCallback</h3>
                <span className="text-[10px] sm:text-xs bg-green-100 text-green-700 px-2 py-1 rounded ml-auto">Optimized</span>
              </div>
        
              <ChildComponent 
                onClick={handleClickWithCallback}
                label="No Deps (Stable)"
                bgColor="bg-green-50"
              />
              
              <ChildComponent 
                onClick={handleClickWithText}
                label="With Text Dep (Changes)"
                bgColor="bg-purple-50"
              />
              
              <div className="mt-4 p-3 bg-gray-100 rounded text-xs sm:text-sm">
                <p className="text-gray-700 mb-2 font-semibold">Parent State:</p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => setCount(prev => prev + 1)}
                    className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Update Count ({count})
                  </button>
                  <button
                    onClick={() => setText(prev => prev === 'Initial Text' ? 'Updated Text' : 'Initial Text')}
                    className="flex-1 px-3 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-xs sm:text-sm font-medium"
                  >
                    Toggle Text ({text.length > 10 ? text.slice(0,7)+'...' : text})
                  </button>
                </div>
                <p className="text-[10px] sm:text-xs text-green-600 mt-2">
                  ✅ Child re-renders ONLY when dependencies change! (empty deps = never)
                </p>
              </div>
            </div>
          </div>

          <TipBox emoji="🎯" title="Try it yourself!" bgColor="green">
            Click the "Update Parent State" buttons and watch the render counters. 
            The component WITHOUT useCallback re-renders every time. The one WITH useCallback 
            stays the same! That's the power of memoization.
          </TipBox>
        </section>

        {/* ── Real World Example ────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Real World Example — Todo List App 📝</SectionHeading>
          
          <p className="text-gray-700 mb-4 text-sm sm:text-base">
            Here's a practical example of a todo list app where <code className="bg-gray-200 px-2 py-1 rounded text-xs sm:text-sm">useCallback</code> 
            prevents unnecessary re-renders of todo items:
          </p>

          <CodeBlock
            id="todo-example"
            code={`// TodoApp.jsx
import { useState, useCallback, memo } from 'react';

// Memoized TodoItem component
const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  console.log(\`Rendering todo: \${todo.id}\`);
  
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  );
});

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  
  // ✅ Memoized to prevent unnecessary re-renders
  const handleAddTodo = useCallback(() => {
    if (inputValue.trim()) {
      setTodos(prev => [...prev, {
        id: Date.now(),
        text: inputValue,
        completed: false
      }]);
      setInputValue('');
    }
  }, [inputValue]);
  
  // ✅ Memoized - only changes when todos changes
  const handleToggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []); // Empty deps because we use functional update
  
  // ✅ Memoized - only changes when todos changes
  const handleDeleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []); // Empty deps because we use functional update
  
  // ✅ Memoized filter function
  const handleFilterChange = useCallback((newFilter) => {
    setFilter(newFilter);
  }, []);
  
  // Filter todos based on selected filter
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });
  
  return (
    <div>
      <h1>Todo App</h1>
      
      <div className="add-todo">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new todo..."
        />
        <button onClick={handleAddTodo}>Add</button>
      </div>
      
      <div className="filters">
        <button onClick={() => handleFilterChange('all')}>All</button>
        <button onClick={() => handleFilterChange('active')}>Active</button>
        <button onClick={() => handleFilterChange('completed')}>Completed</button>
      </div>
      
      <div className="todo-list">
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
          />
        ))}
      </div>
    </div>
  );
}`}
            label="Todo App with useCallback"
            {...cbp}
          />

          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 my-6">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm sm:text-base">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />
              Live Mini Demo
            </h3>
            
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddItem()}
                  placeholder="Add a todo item..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 text-sm"
                />
                <button
                  onClick={handleAddItem}
                  className="px-3 sm:px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors flex items-center gap-1 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
              
              <div className="space-y-2">
                {items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                    <span className="flex-1 text-gray-700 text-sm">{item}</span>
                    <button
                      onClick={() => setItems(prev => prev.filter((_, i) => i !== idx))}
                      className="text-red-500 hover:text-red-700"
                      aria-label="Delete item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {items.length === 0 && (
                  <p className="text-gray-500 text-xs sm:text-sm text-center py-4">
                    No items yet. Add some above!
                  </p>
                )}
              </div>
              
              <p className="text-[10px] sm:text-xs text-gray-500 text-center">
                This demo uses useCallback to memoize the add function. Type something and press Enter!
              </p>
            </div>
          </div>
        </section>

        {/* ── When to Use ────────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>When to Use useCallback? 🎯</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 sm:p-5">
              <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                ✅ Use useCallback when:
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-green-800">
                <li className="flex items-start gap-2">• Passing callbacks to <strong>memoized child components</strong></li>
                <li className="flex items-start gap-2">• Functions are <strong>dependencies in useEffect</strong></li>
                <li className="flex items-start gap-2">• You have <strong>expensive calculations</strong> in child components</li>
                <li className="flex items-start gap-2">• Building <strong>custom hooks</strong> that return functions</li>
                <li className="flex items-start gap-2">• Working with <strong>React.memo</strong> optimization</li>
              </ul>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 sm:p-5">
              <h3 className="font-bold text-yellow-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600" />
                ❌ Don't use useCallback when:
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-yellow-800">
                <li className="flex items-start gap-2">• Function is passed to <strong>regular HTML elements</strong> (button, div)</li>
                <li className="flex items-start gap-2">• Component <strong>rarely re-renders</strong></li>
                <li className="flex items-start gap-2">• Child component <strong>isn't memoized</strong></li>
                <li className="flex items-start gap-2">• The function has <strong>no dependencies</strong> that change</li>
                <li className="flex items-start gap-2">• You're <strong>over-optimizing</strong> prematurely</li>
              </ul>
            </div>
          </div>

          <TipBox emoji="💡" title="Golden Rule" bgColor="purple">
            Don't wrap every function in useCallback! Only use it when you notice 
            performance issues or when passing callbacks to memoized components. 
            Premature optimization can actually make your code slower and harder to read!
          </TipBox>
        </section>

        {/* ── Common Patterns ───────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Common Patterns & Best Practices 🏆</SectionHeading>
          
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                <GitBranch className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                Pattern 1: Functional Updates (No Dependencies)
              </h3>
              <CodeBlock
                id="pattern1"
                code={`// ✅ Best: Use functional updates when possible
const handleIncrement = useCallback(() => {
  setCount(prev => prev + 1);  // No dependency needed!
}, []); // Empty dependency array

// ❌ Avoid: Adding unnecessary dependencies
const handleIncrement = useCallback(() => {
  setCount(count + 1);
}, [count]); // Now recreates every time count changes!`}
                label="Functional Updates Pattern"
                {...cbp}
              />
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                Pattern 2: Event Handlers with Dependencies
              </h3>
              <CodeBlock
                id="pattern2"
                code={`// When you need current state/props values
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  
  // Depends on userId from props
  const fetchUser = useCallback(async () => {
    const data = await api.getUser(userId);
    setUser(data);
  }, [userId]); // Recreate when userId changes
  
  // Depends on multiple values
  const handleSubmit = useCallback((event) => {
    event.preventDefault();
    saveData(formData, userId);
  }, [formData, userId]); // Recreate when either changes
  
  useEffect(() => {
    fetchUser();
  }, [fetchUser]); // Safe to use as dependency
}`}
                label="Event Handlers Pattern"
                {...cbp}
              />
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                <Box className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                Pattern 3: Custom Hooks
              </h3>
              <CodeBlock
                id="pattern3"
                code={`// Custom hook that returns memoized functions
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  
  const toggle = useCallback(() => {
    setValue(prev => !prev);
  }, []); // Stable reference
  
  const setTrue = useCallback(() => {
    setValue(true);
  }, []);
  
  const setFalse = useCallback(() => {
    setValue(false);
  }, []);
  
  return { value, toggle, setTrue, setFalse };
}

// Usage in component
function MyComponent() {
  const { value, toggle } = useToggle(false);
  
  return (
    <div>
      <p>Value: {value.toString()}</p>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}`}
                label="Custom Hooks Pattern"
                {...cbp}
              />
            </div>
          </div>
        </section>

        {/* ── Common Mistakes ───────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Common Mistakes to Avoid ⚠️</SectionHeading>
          
          <div className="space-y-4">
            {[
              {
                mistake: "Forgetting the dependency array",
                fix: "Always provide a dependency array, even if empty []",
                example: "useCallback(() => {...}) // ❌ Missing array\nuseCallback(() => {...}, []) // ✅ Empty array",
                icon: "🔴"
              },
              {
                mistake: "Missing dependencies",
                fix: "Include ALL values used inside the callback",
                example: "useCallback(() => { console.log(name); }, []) // ❌ Missing 'name'\nuseCallback(() => { console.log(name); }, [name]) // ✅",
                icon: "📦"
              },
              {
                mistake: "Including unnecessary dependencies",
                fix: "Use functional updates to avoid dependencies",
                example: "useCallback(() => { setCount(count + 1); }, [count]) // ❌\nuseCallback(() => { setCount(c => c + 1); }, []) // ✅",
                icon: "🔄"
              },
              {
                mistake: "Using on non-memoized children",
                fix: "Memoize child components with React.memo",
                example: "const Child = memo(({ onClick }) => {...}) // ✅\nconst Child = ({ onClick }) => {...} // ❌ Won't benefit",
                icon: "👶"
              },
              {
                mistake: "Overusing useCallback",
                fix: "Only use when you have a performance problem",
                example: "// Don't wrap every function!\nconst handleClick = useCallback(() => {...}, []); // ❌ Not needed\nconst handleClick = () => {...}; // ✅ Simpler",
                icon: "💪"
              }
            ].map((item) => (
              <div key={item.mistake} className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-2 sm:gap-3">
                  <span className="text-lg sm:text-xl shrink-0">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 text-xs sm:text-sm mb-1">❌ {item.mistake}</p>
                    <p className="text-green-700 text-[11px] sm:text-sm mb-2">✅ {item.fix}</p>
                    <pre className="bg-gray-100 p-2 rounded text-[10px] sm:text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
                      <code>{item.example}</code>
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Comparison Table ──────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>useCallback vs Regular Function ⚖️</SectionHeading>
          
          <ComparisonTable
            data={[
              {
                aspect: "Function Reference",
                withCallback: "✅ Same reference across renders",
                withoutCallback: "❌ New reference every render"
              },
              {
                aspect: "Child Re-renders",
                withCallback: "✅ Prevents unnecessary re-renders",
                withoutCallback: "❌ Causes child re-renders"
              },
              {
                aspect: "Memory Usage",
                withCallback: "⚠️ Slightly more (stores memoized function)",
                withoutCallback: "✅ Less memory overhead"
              },
              {
                aspect: "useEffect Dependencies",
                withCallback: "✅ Safe to use as dependency",
                withoutCallback: "❌ Causes infinite loops"
              },
              {
                aspect: "Performance Cost",
                withCallback: "⚠️ Small (reference equality check)",
                withoutCallback: "✅ No extra cost"
              },
              {
                aspect: "Best For",
                withCallback: "Memoized children, useEffect deps",
                withoutCallback: "Simple handlers, non-memoized children"
              }
            ]}
          />
        </section>

        {/* ── Performance Tips ──────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Performance Tips & Tricks 🚀</SectionHeading>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              {
                title: "Use React DevTools Profiler",
                desc: "Profile your app to find components that re-render too often before adding useCallback",
                icon: "🔧"
              },
              {
                title: "Memoize Child Components First",
                desc: "useCallback only helps if child components are memoized with React.memo",
                icon: "👶"
              },
              {
                title: "Keep Dependencies Minimal",
                desc: "Use functional updates to reduce dependencies whenever possible",
                icon: "📦"
              },
              {
                title: "Don't Over-Optimize",
                desc: "Start with simple functions, add useCallback only when needed",
                icon: "⚡"
              },
              {
                title: "Use useCallback with useMemo",
                desc: "useCallback(fn, deps) is equivalent to useMemo(() => fn, deps)",
                icon: "🔄"
              },
              {
                title: "Extract Stable Functions",
                desc: "Move functions outside component if they don't use props/state",
                icon: "📤"
              }
            ].map((tip) => (
              <div key={tip.title} className="bg-gray-50 rounded-lg p-3 sm:p-4 border border-gray-200">
                <div className="flex items-start gap-2 sm:gap-3">
                  <span className="text-xl sm:text-2xl shrink-0">{tip.icon}</span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900 text-xs sm:text-sm mb-1">{tip.title}</h3>
                    <p className="text-gray-600 text-[11px] sm:text-xs">{tip.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Quick Reference ───────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
          
          <div className="bg-gray-900 rounded-lg p-4 sm:p-6 text-white overflow-x-auto">
            <pre className="text-[10px] sm:text-xs md:text-sm font-mono">
              <code className="text-gray-300 whitespace-pre-wrap break-words">
{`// 1. Import
import { useCallback } from 'react';

// 2. Basic usage (no dependencies)
const stableFunction = useCallback(() => {
  console.log('I never change');
}, []);

// 3. With dependencies
const functionWithDeps = useCallback(() => {
  doSomething(prop, state);
}, [prop, state]);  // Changes when prop or state change

// 4. Functional update (no dependencies needed)
const increment = useCallback(() => {
  setCount(c => c + 1);
}, []);

// 5. With async operations
const fetchData = useCallback(async () => {
  const result = await api.getData(id);
  setData(result);
}, [id]);

// 6. With event handlers
const handleSubmit = useCallback((event) => {
  event.preventDefault();
  submitForm(data);
}, [data]);

// 7. With cleanup
const setupListener = useCallback(() => {
  const handler = () => console.log('event');
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}, []);

// 8. useCallback vs useMemo
// useCallback returns the function itself
const fn = useCallback(() => doSomething(), [deps]);
// useMemo returns the result of calling the function
const result = useMemo(() => doSomething(), [deps]);`}
              </code>
            </pre>
          </div>
        </section>

        {/* ── Did You Know ───────────────────────────────────────────────────── */}
        <section className="mb-12">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-500" />
              Did You Know?
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
              {[
                "useCallback is actually implemented using useMemo! useCallback(fn, deps) === useMemo(() => fn, deps)",
                "React guarantees that useCallback returns the same function reference until dependencies change",
                "The dependency array can be empty, which means the function never changes",
                "You can use useCallback with custom hooks to return stable function references",
                "In React 18, useCallback works with concurrent features like useTransition and useDeferredValue",
                "The React team recommends using useCallback for functions that are dependencies of useEffect",
                "useCallback is often used with React.memo to prevent unnecessary re-renders of large component trees"
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold shrink-0">✓</span>
                  <span className="break-words">{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Practice Exercises ─────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Practice Exercises 🎯</SectionHeading>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              {
                title: "Exercise 1: Counter with Memo",
                task: "Create a counter component where increment/decrement functions are memoized",
                difficulty: "Easy"
              },
              {
                title: "Exercise 2: Search Filter",
                task: "Build a search component with debounced search using useCallback",
                difficulty: "Medium"
              },
              {
                title: "Exercise 3: Todo List Optimizer",
                task: "Add useCallback to a todo list to prevent re-renders of todo items",
                difficulty: "Medium"
              },
              {
                title: "Exercise 4: Data Fetcher",
                task: "Create a component that fetches data when dependencies change, using useCallback",
                difficulty: "Medium"
              },
              {
                title: "Exercise 5: Form with Validation",
                task: "Build a form with memoized validation functions using useCallback",
                difficulty: "Hard"
              },
              {
                title: "Exercise 6: Drag and Drop",
                task: "Implement drag and drop with memoized event handlers for performance",
                difficulty: "Hard"
              }
            ].map((exercise) => (
              <div key={exercise.title} className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 text-xs sm:text-sm">{exercise.title}</h3>
                  <span className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded shrink-0 ml-2 ${
                    exercise.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                    exercise.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <p className="text-gray-600 text-[11px] sm:text-sm">{exercise.task}</p>
              </div>
            ))}
          </div>
          
          <TipBox emoji="💪" title="Learning Path" bgColor="purple">
            Start with the easy exercises to understand the basics, then move to harder ones. 
            Build real projects to see the performance benefits of useCallback!
          </TipBox>
        </section>

        {/* ── Next Steps ─────────────────────────────────────────────────────── */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 sm:p-8 text-white text-center">
            <h2 className="text-xl sm:text-2xl font-bold mb-3">Master React Performance! 🚀</h2>
            <p className="mb-6 opacity-95 text-sm sm:text-base">
              You now understand useCallback! Next, learn about useMemo for memoizing values,
              and React.memo for memoizing entire components.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://react.dev/reference/react/useCallback" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-sm sm:text-base"
              >
                <BookOpen className="w-4 h-4" />
                Official React Docs
                <ExternalLink className="w-4 h-4" />
              </a>
              <a 
                href="https://react.dev/learn/reusing-logic-with-custom-hooks" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors text-sm sm:text-base"
              >
                <Code2 className="w-4 h-4" />
                Custom Hooks Guide
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ReactUseCallbackPage;