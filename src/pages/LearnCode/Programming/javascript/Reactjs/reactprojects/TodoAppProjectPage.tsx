import { Copy, FileCheck } from "lucide-react";
import { useState } from "react";


// ─── Reusable Components ────────────────────────────────────────────────────

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="text-2xl font-bold text-blue-400 mt-10 mb-3 border-b border-gray-700 pb-2">
      {title}
    </h2>
  );
}

function IC({ children }: { children: React.ReactNode }) {
  return (
    <code className="bg-gray-800 text-blue-300 text-sm px-1.5 py-0.5 rounded font-mono">
      {children}
    </code>
  );
}

function NoteBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-yellow-900/30 border border-yellow-600/40 text-yellow-200 text-sm rounded-lg px-4 py-3 my-4">
      💡 <strong>Note:</strong> {children}
    </div>
  );
}

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-green-900/30 border border-green-600/40 text-green-200 text-sm rounded-lg px-4 py-3 my-4">
      ✅ <strong>Tip:</strong> {children}
    </div>
  );
}

function CodeBlock({ code, fileName }: { code: string; fileName?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-gray-700">
      <div className="flex items-center justify-between bg-gray-800 px-4 py-2 text-xs text-gray-400 font-mono border-b border-gray-700">
        <span>{fileName ?? ""}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
        >
          {copied ? <FileCheck className="text-green-400" /> : <Copy />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-gray-900 text-gray-200 text-sm p-4 overflow-x-auto font-mono leading-relaxed whitespace-pre">
        {code.trim()}
      </pre>
    </div>
  );
}

// ─── Code Snippets ──────────────────────────────────────────────────────────

const snippets = {
  projectStructure: `todo-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx
│   │   ├── TodoItem.jsx
│   │   └── TodoList.jsx
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js`,

  createApp: `npm create vite@latest todo-app -- --template react
cd todo-app
npm install`,

  mainJsx: `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)`,

  appJsx: `import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState([])

  // Add a new todo
  function addTodo(text) {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    }
    setTodos([...todos, newTodo])
  }

  // Toggle complete/incomplete
  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  // Delete a todo
  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '0 16px' }}>
      <h1>📝 My Todo App</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}

export default App`,

  todoFormJsx: `import { useState } from 'react'

function TodoForm({ onAdd }) {
  const [input, setInput] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (input.trim() === '') return
    onAdd(input.trim())
    setInput('')
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task..."
        style={{ flex: 1, padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
      <button type="submit" style={{ padding: '8px 16px', borderRadius: '6px', background: '#3b82f6', color: '#fff', border: 'none', cursor: 'pointer' }}>
        Add
      </button>
    </form>
  )
}

export default TodoForm`,

  todoItemJsx: `function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 14px',
      marginBottom: '8px',
      borderRadius: '8px',
      background: '#f9fafb',
      border: '1px solid #e5e7eb',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span style={{
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? '#9ca3af' : '#111827',
        }}>
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: '18px' }}
      >
        🗑️
      </button>
    </li>
  )
}

export default TodoItem`,

  todoListJsx: `import TodoItem from './TodoItem'

function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return <p style={{ color: '#9ca3af', textAlign: 'center' }}>No tasks yet. Add one above!</p>
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList`,

  filterTodos: `import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all') // 'all' | 'active' | 'completed'

  function addTodo(text) {
    setTodos([...todos, { id: Date.now(), text, completed: false }])
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id))
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '0 16px' }}>
      <h1>📝 My Todo App</h1>
      <TodoForm onAdd={addTodo} />

      {/* Filter Buttons */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: '1px solid #d1d5db',
              background: filter === f ? '#3b82f6' : '#fff',
              color: filter === f ? '#fff' : '#374151',
              cursor: 'pointer',
              textTransform: 'capitalize',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <p style={{ color: '#6b7280', fontSize: '13px' }}>
        {todos.filter((t) => !t.completed).length} task(s) remaining
      </p>
    </div>
  )
}

export default App`,

  localStorageApp: `import { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  // Load todos from localStorage on first render
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('my-todos')
    return saved ? JSON.parse(saved) : []
  })

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('my-todos', JSON.stringify(todos))
  }, [todos])

  function addTodo(text) {
    setTodos([...todos, { id: Date.now(), text, completed: false }])
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id))
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '0 16px' }}>
      <h1>📝 My Todo App</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}

export default App`,

  editTodoItem: `import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  function handleSave() {
    if (editText.trim() === '') return
    onEdit(todo.id, editText.trim())
    setIsEditing(false)
  }

  return (
    <li style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 14px',
      marginBottom: '8px',
      borderRadius: '8px',
      background: '#f9fafb',
      border: '1px solid #e5e7eb',
    }}>
      {isEditing ? (
        <div style={{ display: 'flex', gap: '8px', flex: 1 }}>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            style={{ flex: 1, padding: '6px 10px', borderRadius: '6px', border: '1px solid #ccc' }}
          />
          <button onClick={handleSave} style={{ padding: '6px 12px', background: '#22c55e', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Save</button>
          <button onClick={() => setIsEditing(false)} style={{ padding: '6px 12px', background: '#e5e7eb', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#9ca3af' : '#111827' }}>
              {todo.text}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button onClick={() => setIsEditing(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}>✏️</button>
            <button onClick={() => onDelete(todo.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#ef4444' }}>🗑️</button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem`,
};

// ─── Main Page Component ─────────────────────────────────────────────────────

export default function ReactToDoAppProjectTutorialPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      <div className="max-w-3xl mx-auto px-4 py-12">

        {/* ── Hero ── */}
        <div className="mb-10">
          <span className="inline-block bg-blue-600/20 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
            React Project
          </span>
          <h1 className="text-4xl font-extrabold text-white mb-4 leading-tight">
            Build a Todo App with React
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            In this project tutorial, you will build a fully working{" "}
            <strong className="text-white">Todo App</strong> using React (plain
            JavaScript — no TypeScript). You will learn how to manage state,
            pass data between components, handle user input, and save data to
            localStorage — all while building something real.
          </p>
        </div>

        {/* ── What You Will Build ── */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold text-white mb-3">
            🛠️ What You Will Build
          </h2>
          <ul className="space-y-2 text-gray-300 text-sm">
            {[
              "Add new tasks",
              "Mark tasks as complete / incomplete",
              "Delete tasks",
              "Filter tasks: All / Active / Completed",
              "Edit existing tasks",
              "Save tasks to localStorage (data stays after refresh)",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-green-400">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Prerequisites ── */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold text-white mb-3">
            📋 Prerequisites
          </h2>
          <ul className="space-y-2 text-gray-300 text-sm">
            {[
              "Basic knowledge of HTML and JavaScript",
              "You have read the React Introduction tutorial",
              "Node.js installed on your computer",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-blue-400">•</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Step 1: Create the Project ── */}
        <SectionHeading title="Step 1 — Create the Project" />
        <p className="text-gray-400 leading-relaxed mb-3">
          Open your terminal and run the following command to create a new React
          project using Vite. Vite is a fast build tool that makes setting up
          React very easy.
        </p>
        <CodeBlock code={snippets.createApp} />
        <NoteBox>
          We are using the <IC>--template react</IC> flag (not{" "}
          <IC>react-ts</IC>). This gives us plain JavaScript files with{" "}
          <IC>.jsx</IC> extension.
        </NoteBox>

        {/* ── Step 2: Project Structure ── */}
        <SectionHeading title="Step 2 — Project Structure" />
        <p className="text-gray-400 leading-relaxed mb-3">
          Inside the <IC>src</IC> folder, create a <IC>components</IC> folder.
          Your project structure should look like this:
        </p>
        <CodeBlock code={snippets.projectStructure} />
        <p className="text-gray-400 leading-relaxed mt-3">
          We will create 3 components: <IC>TodoForm</IC>, <IC>TodoItem</IC>, and{" "}
          <IC>TodoList</IC>. The <IC>App.jsx</IC> file will be our main file
          that holds all the state (data).
        </p>

        {/* ── Step 3: main.jsx ── */}
        <SectionHeading title="Step 3 — Setup main.jsx" />
        <p className="text-gray-400 leading-relaxed mb-3">
          This file is already created by Vite. It renders your{" "}
          <IC>App</IC> component into the browser. Make sure it looks like this:
        </p>
        <CodeBlock code={snippets.mainJsx} fileName="src/main.jsx" />

        {/* ── Step 4: TodoForm ── */}
        <SectionHeading title="Step 4 — Create TodoForm Component" />
        <p className="text-gray-400 leading-relaxed mb-3">
          The <IC>TodoForm</IC> component contains an input field and a button.
          When the user types a task and clicks "Add" (or presses Enter), it
          calls the <IC>onAdd</IC> function that we pass to it from{" "}
          <IC>App.jsx</IC>.
        </p>
        <CodeBlock code={snippets.todoFormJsx} fileName="src/components/TodoForm.jsx" />
        <TipBox>
          We use <IC>e.preventDefault()</IC> inside <IC>handleSubmit</IC> to
          stop the page from refreshing when the form is submitted.
        </TipBox>

        {/* ── Step 5: TodoItem ── */}
        <SectionHeading title="Step 5 — Create TodoItem Component" />
        <p className="text-gray-400 leading-relaxed mb-3">
          The <IC>TodoItem</IC> component displays a single task. It receives
          the <IC>todo</IC> object, <IC>onToggle</IC>, and <IC>onDelete</IC>{" "}
          functions as props. When the checkbox is clicked, it calls{" "}
          <IC>onToggle</IC>. When the delete button is clicked, it calls{" "}
          <IC>onDelete</IC>.
        </p>
        <CodeBlock code={snippets.todoItemJsx} fileName="src/components/TodoItem.jsx" />

        {/* ── Step 6: TodoList ── */}
        <SectionHeading title="Step 6 — Create TodoList Component" />
        <p className="text-gray-400 leading-relaxed mb-3">
          The <IC>TodoList</IC> component receives the array of todos and renders
          a <IC>TodoItem</IC> for each one. If the list is empty, it shows a
          friendly message.
        </p>
        <CodeBlock code={snippets.todoListJsx} fileName="src/components/TodoList.jsx" />

        {/* ── Step 7: App.jsx ── */}
        <SectionHeading title="Step 7 — Build App.jsx (Main State)" />
        <p className="text-gray-400 leading-relaxed mb-3">
          This is the heart of your app. <IC>App.jsx</IC> holds the{" "}
          <IC>todos</IC> state using <IC>useState</IC>. It defines the{" "}
          <IC>addTodo</IC>, <IC>toggleTodo</IC>, and <IC>deleteTodo</IC>{" "}
          functions, and passes them down to the components as props.
        </p>
        <CodeBlock code={snippets.appJsx} fileName="src/App.jsx" />
        <NoteBox>
          All state lives in <IC>App.jsx</IC>. Child components only receive
          data and functions via <strong>props</strong>. This is called{" "}
          <strong>lifting state up</strong> — a very common React pattern.
        </NoteBox>

        {/* ── Step 8: Filter ── */}
        <SectionHeading title="Step 8 — Add Filter Feature" />
        <p className="text-gray-400 leading-relaxed mb-3">
          Let's add filter buttons so users can view All, Active, or Completed
          tasks. We add a <IC>filter</IC> state in <IC>App.jsx</IC> and use it
          to filter the todos before passing them to <IC>TodoList</IC>.
        </p>
        <CodeBlock code={snippets.filterTodos} fileName="src/App.jsx (updated)" />
        <TipBox>
          <IC>filteredTodos</IC> is a derived value — we don't store it in
          state, we just calculate it from the existing <IC>todos</IC> state.
          This keeps things simple and avoids duplicate state.
        </TipBox>

        {/* ── Step 9: localStorage ── */}
        <SectionHeading title="Step 9 — Save to localStorage" />
        <p className="text-gray-400 leading-relaxed mb-3">
          Right now, if you refresh the page, all your tasks disappear. Let's
          fix that by saving todos to <IC>localStorage</IC>. We use{" "}
          <IC>useEffect</IC> to save every time todos change, and a{" "}
          <strong>lazy initializer</strong> in <IC>useState</IC> to load saved
          data on first render.
        </p>
        <CodeBlock code={snippets.localStorageApp} fileName="src/App.jsx (with localStorage)" />
        <NoteBox>
          The function inside <IC>useState(() =&gt; ...)</IC> is called a{" "}
          <strong>lazy initializer</strong>. It only runs once when the
          component first mounts — perfect for reading from localStorage.
        </NoteBox>

        {/* ── Step 10: Edit Feature ── */}
        <SectionHeading title="Step 10 — Add Edit Feature" />
        <p className="text-gray-400 leading-relaxed mb-3">
          Let's allow users to edit a task. We add local{" "}
          <IC>isEditing</IC> state inside <IC>TodoItem</IC>. When the edit
          button is clicked, the text turns into an input field. When "Save" is
          clicked, it calls the <IC>onEdit</IC> prop.
        </p>
        <CodeBlock code={snippets.editTodoItem} fileName="src/components/TodoItem.jsx (with edit)" />
        <p className="text-gray-400 leading-relaxed mt-3">
          Don't forget to add the <IC>onEdit</IC> function in{" "}
          <IC>App.jsx</IC> and pass it to <IC>TodoList</IC> and then{" "}
          <IC>TodoItem</IC>:
        </p>
        <CodeBlock
          fileName="src/App.jsx — add this function"
          code={`function editTodo(id, newText) {
  setTodos(todos.map((t) => (t.id === id ? { ...t, text: newText } : t)))
}`}
        />

        {/* ── Run the App ── */}
        <SectionHeading title="Run Your App" />
        <p className="text-gray-400 leading-relaxed mb-3">
          Start the development server with:
        </p>
        <CodeBlock code={`npm run dev`} />
        <p className="text-gray-400 leading-relaxed">
          Open <IC>http://localhost:5173</IC> in your browser. You should see
          your fully working Todo App!
        </p>

        {/* ── What You Learned ── */}
        <div className="bg-blue-900/20 border border-blue-700/40 rounded-2xl p-6 mt-10">
          <h2 className="text-lg font-bold text-blue-300 mb-3">
            🎉 What You Learned
          </h2>
          <ul className="space-y-2 text-gray-300 text-sm">
            {[
              "How to create a React project with Vite",
              "How to split your UI into multiple components",
              "How to use useState to manage a list of items",
              "How to pass props and functions between components",
              "How to lift state up to a parent component",
              "How to use useEffect to sync state with localStorage",
              "How to derive filtered data without extra state",
              "How to handle editing with local component state",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Next Steps ── */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 mt-6 mb-12">
          <h2 className="text-lg font-bold text-white mb-3">
            🚀 Challenge Yourself
          </h2>
          <p className="text-gray-400 text-sm mb-3">
            Want to take this further? Try adding these features on your own:
          </p>
          <ul className="space-y-2 text-gray-300 text-sm">
            {[
              'Add a "Clear Completed" button',
              "Add due dates to tasks",
              "Add priority levels (High / Medium / Low)",
              "Add drag-and-drop to reorder tasks",
              "Style it with Tailwind CSS",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-purple-400">→</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}