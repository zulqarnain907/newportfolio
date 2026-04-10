// ReactStatePage.tsx
import { useState, useCallback, memo, type ChangeEvent,  } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  CheckCircle,
  Copy,
  Check,
  Plus,
  Minus,
  Trash2,
  Edit,
  Save,
  AlertCircle,
  Star,
  User,
  Mail,

  Database,
  Zap,
  BookOpen,
  ExternalLink,
  Moon,
  Sun,
  Loader,
  Send,
  MessageSquare,
  TrendingUp,
  Activity,
  Hash,
} from "lucide-react";
import { useNavigate } from "react-router-dom";


interface CodeBlockProps {
  code: string;
  language?: "bash" | "jsx" | "javascript" | "tsx";
  showTryIt?: boolean;
}

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}

interface UserProfile {
  name: string;
  email: string;
  age: number;
  isActive: boolean;
}

// ============================================================================
// COMPONENTS
// ============================================================================

/**
 * CodeBlock Component - Displays code with copy functionality
 */
const CodeBlock = memo(({ code, language = "jsx", showTryIt = false }: CodeBlockProps) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  const handleTryItYourself = useCallback(() => {
    navigate("/all-compilers", { state: { code, language } });
  }, [navigate, code, language]);

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md my-5 transition-all hover:shadow-lg">
      {/* Header */}
      <div className="bg-slate-800 flex items-center justify-between px-4 py-2.5">
        <div className="flex gap-1.5 items-center">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
          <span className="ml-2 text-slate-400 text-xs font-mono">
            {language.toUpperCase()}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs transition-all ${
            copied
              ? "bg-green-500/20 text-green-500 border border-green-500/30"
              : "bg-white/10 text-slate-400 border border-white/20 hover:bg-white/20"
          }`}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code Content */}
      <div className="bg-[#0d1117] p-5 overflow-x-auto">
        <pre className="m-0 font-mono text-sm leading-relaxed">
          <code className="text-slate-300 whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Footer */}
      {showTryIt && (
        <div className="bg-slate-50 border-t border-slate-200 px-4 py-2.5 flex justify-end">
          <button
            onClick={handleTryItYourself}
            className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white px-4 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 hover:from-emerald-700 hover:to-emerald-600 transition-all"
          >
            <Play size={14} fill="white" /> Try it Yourself »
          </button>
        </div>
      )}
    </div>
  );
});

CodeBlock.displayName = "CodeBlock";

/**
 * Tip Box Component
 */
const TipBox = ({ children, type = "tip" }: { children: React.ReactNode; type?: "tip" | "warning" | "info" | "success" }) => {
  const styles = {
    tip: "bg-emerald-50 border-emerald-200 text-emerald-800",
    warning: "bg-amber-50 border-amber-200 text-amber-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
    success: "bg-green-50 border-green-200 text-green-800",
  };
  
  const icons = {
    tip: <Star size={16} />,
    warning: <AlertCircle size={16} />,
    info: <MessageSquare size={16} />,
    success: <CheckCircle size={16} />,
  };

  return (
    <div className={`rounded-lg border-l-4 p-4 my-5 ${styles[type]}`}>
      <div className="flex items-start gap-2">
        <div className="flex-shrink-0 mt-0.5">{icons[type]}</div>
        <div className="text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ReactStatePage = () => {
  const navigate = useNavigate();
  
  // ==========================================================================
  // STATE EXAMPLES
  // ==========================================================================
  
  // Counter Example
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  
  // Form Example
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    bio: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  
  // Todo List Example
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Learn React State", completed: false, priority: "high" },
    { id: 2, text: "Build a todo app", completed: false, priority: "medium" },
    { id: 3, text: "Master useState hook", completed: true, priority: "low" },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  
  // Theme Example
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Shopping Cart Example
  const [cart, setCart] = useState([
    { id: 1, name: "React Course", price: 49.99, quantity: 1 },
    { id: 2, name: "TypeScript Book", price: 29.99, quantity: 1 },
  ]);
  

  
  // User Profile Example
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: "John Doe",
    email: "john@example.com",
    age: 25,
    isActive: true,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(userProfile);

  
  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: newTodo,
          completed: false,
          priority: "medium",
        },
      ]);
      setNewTodo("");
    }
  };
  
  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };
  
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  
  const updateCartQuantity = (id: number, change: number) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      ).filter((item) => item.quantity > 0)
    );
  };
  
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    
    // Simulate API call
    setTimeout(() => {
      if (formData.username && formData.email) {
        setSubmitStatus("success");
        setFormData({ username: "", email: "", bio: "" });
      } else {
        setSubmitStatus("error");
      }
      setIsSubmitting(false);
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus("idle"), 3000);
    }, 1500);
  };
  
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleProfileSave = () => {
    setUserProfile(editForm);
    setIsEditing(false);
  };
  
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });
  
  const activeTodoCount = todos.filter((t) => !t.completed).length;

  // ==========================================================================
  // CODE EXAMPLES
  // ==========================================================================

  const basicStateExample = `// Basic useState Example
import { useState } from 'react';

function Counter() {
  // Declare a state variable called "count"
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}`;

  const stateWithObjectsExample = `// State with Objects
function UserProfile() {
  const [user, setUser] = useState({
    name: "John",
    email: "john@example.com",
    age: 25
  });
  
  // Update specific property (spread operator)
  const updateName = () => {
    setUser({ ...user, name: "Jane" });
  };
  
  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <button onClick={updateName}>Change Name</button>
    </div>
  );
}`;

  const stateWithArraysExample = `// State with Arrays
function TodoList() {
  const [todos, setTodos] = useState([]);
  
  // Add item
  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };
  
  // Update item
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  
  // Delete item
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  
  return (
    <div>
      {todos.map(todo => (
        <div key={todo.id}>
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
          <button onClick={() => toggleTodo(todo.id)}>Toggle</button>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}`;

  const functionalUpdatesExample = `// Functional Updates (when new state depends on old state)
function Counter() {
  const [count, setCount] = useState(0);
  
  // ❌ Bad: Might cause issues with async updates
  const incrementBad = () => {
    setCount(count + 1);
    setCount(count + 1); // This will only increment once!
  };
  
  // ✅ Good: Uses previous state
  const incrementGood = () => {
    setCount(prevCount => prevCount + 1);
    setCount(prevCount => prevCount + 1); // This increments twice!
  };
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={incrementGood}>Increment by 2</button>
    </div>
  );
}`;



  const formHandlingExample = `// Form Handling with useState
function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await submitForm(formData);
      alert('Form submitted!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        disabled={isSubmitting}
      />
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send'}
      </button>
    </form>
  );
}`;

  // ==========================================================================
  // RENDER
  // ==========================================================================

  return (
    <div className={`min-h-screen font-sans py-8 pb-16 transition-colors duration-300 ${isDarkMode ? "bg-slate-900" : "bg-slate-50"}`}>
      <div className="max-w-4xl mx-auto px-7">
        
        {/* ===== BREADCRUMB ===== */}
        <div className={`flex items-center gap-1.5 text-xs mb-6 ${isDarkMode ? "text-slate-500" : "text-slate-400"}`}>
          <Home size={14} className={isDarkMode ? "text-slate-500" : ""} />
          <ChevronRight size={12} />
          <span className={isDarkMode ? "text-slate-400" : "text-slate-600"}>React</span>
          <ChevronRight size={12} />
          <span className="text-emerald-600 font-semibold">State</span>
        </div>

        {/* ===== TOP NAVIGATION ===== */}
        <div className="flex justify-between mb-8">
          <button 
            onClick={() => navigate("/react/props")}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all"
          >
            <ChevronLeft size={15} /> Props
          </button>
          <button 
            onClick={() => navigate("/react/hooks")}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-emerald-600 bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-all shadow-md"
          >
            Hooks <ChevronRight size={15} />
          </button>
        </div>

        {/* ===== HERO SECTION ===== */}
        <div className={`bg-gradient-to-br from-emerald-50 via-cyan-50 to-white border border-emerald-100 rounded-2xl p-8 mb-10 ${isDarkMode ? "bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700" : ""}`}>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">
              Core Concept
            </span>
            <span className={`text-xs ${isDarkMode ? "text-slate-500" : "text-slate-400"}`}>React › State</span>
          </div>
          <div className="flex items-start gap-3 mb-4">
            <Database size={32} className="text-emerald-600 flex-shrink-0 mt-1" />
            <div>
              <h1 className={`text-3xl md:text-4xl font-extrabold mb-3 leading-tight ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                React State
              </h1>
              <p className={`text-base leading-relaxed ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
                State is <strong className="text-emerald-600">data that changes over time</strong> in your component. 
                When state updates, React <strong>automatically re-renders</strong> your component to show the new data. 
                Think of state as your component's <strong className="text-emerald-600">"memory"</strong>!
              </p>
            </div>
          </div>
        </div>

        {/* ===== WHAT IS STATE? ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            What is State?
          </h2>
          <div className={`border rounded-xl p-6 shadow-sm ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className={`leading-relaxed mb-4 ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
                  State is <strong>dynamic data</strong> that can change based on user interactions, API responses, or other events. 
                  Unlike props (which are passed from parent to child), state is <strong>internal</strong> to a component.
                </p>
                <div className={`p-4 rounded-lg border ${isDarkMode ? "bg-slate-700 border-slate-600" : "bg-slate-50 border-slate-200"}`}>
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <Hash size={14} className="text-emerald-600" />
                    <span className="font-mono">Key Characteristics:</span>
                  </div>
                  <ul className="space-y-1.5 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">✓</span>
                      <span><strong>Mutable</strong> - Can be changed over time</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">✓</span>
                      <span><strong>Internal</strong> - Belongs to a specific component</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">✓</span>
                      <span><strong>Triggers re-renders</strong> - When state changes, component re-renders</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">✓</span>
                      <span><strong>Asynchronous updates</strong> - State updates are batched</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={`bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-xl border border-purple-100 ${isDarkMode ? "bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-800" : ""}`}>
                <div className="flex items-center gap-2 mb-3">
                  <Zap size={16} className="text-purple-600" />
                  <span className="font-semibold text-purple-900 text-sm">Why State Matters:</span>
                </div>
                <p className={`text-sm leading-relaxed ${isDarkMode ? "text-purple-200" : "text-purple-800"}`}>
                  Without state, React components would be <strong>static</strong> - they couldn't respond to user input, 
                  fetch data, or show dynamic content. State is what makes your apps <strong>interactive and alive!</strong>
                </p>
                <div className="mt-4 p-3 bg-white/50 rounded-lg">
                  <p className="text-xs text-purple-700">
                    📊 <strong>Analogy:</strong> State is like a component's <strong>memory bank</strong> - it remembers 
                    information between renders and updates when things change!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== INTERACTIVE COUNTER DEMO ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Interactive Counter Demo
          </h2>
          
          <div className={`border rounded-xl p-6 shadow-sm mb-5 ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
            <div className="text-center mb-6">
              <div className={`text-6xl font-bold mb-4 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                {count}
              </div>
              <div className="flex justify-center gap-3 mb-4">
                <button
                  onClick={() => setCount(count - step)}
                  className="bg-rose-500 text-white px-6 py-2 rounded-lg hover:bg-rose-600 transition flex items-center gap-2"
                >
                  <Minus size={16} /> Decrease
                </button>
                <button
                  onClick={() => setCount(0)}
                  className="bg-slate-500 text-white px-6 py-2 rounded-lg hover:bg-slate-600 transition"
                >
                  Reset
                </button>
                <button
                  onClick={() => setCount(count + step)}
                  className="bg-emerald-500 text-white px-6 py-2 rounded-lg hover:bg-emerald-600 transition flex items-center gap-2"
                >
                  Increase <Plus size={16} />
                </button>
              </div>
              <div className="flex justify-center items-center gap-3">
                <span className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>Step size:</span>
                <div className="flex gap-2">
                  {[1, 5, 10].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStep(s)}
                      className={`px-3 py-1 rounded transition ${
                        step === s
                          ? "bg-emerald-600 text-white"
                          : `border ${isDarkMode ? "border-slate-600 text-slate-300 hover:bg-slate-700" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <TipBox type="tip">
              <strong>💡 Try it out!</strong> Click the buttons and watch the count update. Notice how React 
              automatically re-renders the component when the state changes!
            </TipBox>
          </div>
          
          <CodeBlock code={basicStateExample} language="tsx" showTryIt />
        </section>

        {/* ===== STATE WITH OBJECTS ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            State with Objects
          </h2>
          
          <div className={`border rounded-xl p-6 shadow-sm mb-5 ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">User Profile (Live Demo)</h3>
                {!isEditing ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <User size={16} className="text-emerald-600" />
                      <span className="font-medium">Name:</span>
                      <span>{userProfile.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-emerald-600" />
                      <span className="font-medium">Email:</span>
                      <span>{userProfile.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity size={16} className="text-emerald-600" />
                      <span className="font-medium">Age:</span>
                      <span>{userProfile.age}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-emerald-600" />
                      <span className="font-medium">Status:</span>
                      <span className={userProfile.isActive ? "text-green-600" : "text-red-600"}>
                        {userProfile.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setEditForm(userProfile);
                        setIsEditing(true);
                      }}
                      className="mt-3 bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-emerald-600 transition"
                    >
                      <Edit size={14} className="inline mr-1" /> Edit Profile
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-lg ${isDarkMode ? "bg-slate-700 border-slate-600 text-white" : "bg-white border-slate-200"}`}
                      placeholder="Name"
                    />
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-lg ${isDarkMode ? "bg-slate-700 border-slate-600 text-white" : "bg-white border-slate-200"}`}
                      placeholder="Email"
                    />
                    <input
                      type="number"
                      value={editForm.age}
                      onChange={(e) => setEditForm({ ...editForm, age: parseInt(e.target.value) })}
                      className={`w-full px-3 py-2 border rounded-lg ${isDarkMode ? "bg-slate-700 border-slate-600 text-white" : "bg-white border-slate-200"}`}
                      placeholder="Age"
                    />
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editForm.isActive}
                        onChange={(e) => setEditForm({ ...editForm, isActive: e.target.checked })}
                      />
                      <span className="text-sm">Active User</span>
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={handleProfileSave}
                        className="bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-emerald-600 transition"
                      >
                        <Save size={14} className="inline mr-1" /> Save
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="bg-slate-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-600 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <div className={`p-4 rounded-lg ${isDarkMode ? "bg-slate-700" : "bg-slate-50"}`}>
                <p className="text-sm mb-2 font-semibold">💡 Important:</p>
                <p className="text-sm mb-2">
                  When updating object state, you must create a <strong>new object</strong>:
                </p>
                <code className={`block text-xs p-2 rounded ${isDarkMode ? "bg-slate-900 text-slate-300" : "bg-white text-slate-700"}`}>
                  {`setUser({ ...user, name: "New Name" })`}
                </code>
                <p className="text-xs mt-2 text-amber-600">
                  ⚠️ Never mutate state directly: <code>user.name = "New"</code> (❌ wrong!)
                </p>
              </div>
            </div>
          </div>
          
          <CodeBlock code={stateWithObjectsExample} language="tsx" showTryIt />
        </section>

        {/* ===== TODO LIST APP (STATE WITH ARRAYS) ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Todo List App (State with Arrays)
          </h2>
          
          <div className={`border rounded-xl p-6 shadow-sm mb-5 ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
            <div className="mb-4">
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addTodo()}
                  placeholder="Add a new todo..."
                  className={`flex-1 px-4 py-2 border rounded-lg ${isDarkMode ? "bg-slate-700 border-slate-600 text-white placeholder-slate-400" : "bg-white border-slate-200"}`}
                />
                <button
                  onClick={addTodo}
                  className="bg-emerald-500 text-white px-6 py-2 rounded-lg hover:bg-emerald-600 transition"
                >
                  Add
                </button>
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <div className="flex gap-2">
                  {["all", "active", "completed"].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f as any)}
                      className={`px-3 py-1 rounded text-sm transition ${
                        filter === f
                          ? "bg-emerald-600 text-white"
                          : `border ${isDarkMode ? "border-slate-600 text-slate-300 hover:bg-slate-700" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`
                      }`}
                    >
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                  ))}
                </div>
                <span className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                  {activeTodoCount} items left
                </span>
              </div>
            </div>
            
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {filteredTodos.map((todo) => (
                <div
                  key={todo.id}
                  className={`flex items-center justify-between p-3 rounded-lg border ${isDarkMode ? "bg-slate-700 border-slate-600" : "bg-slate-50 border-slate-200"}`}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="w-4 h-4"
                    />
                    <span className={`flex-1 ${todo.completed ? "line-through text-slate-400" : ""}`}>
                      {todo.text}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      todo.priority === "high" ? "bg-red-100 text-red-700" :
                      todo.priority === "medium" ? "bg-yellow-100 text-yellow-700" :
                      "bg-green-100 text-green-700"
                    }`}>
                      {todo.priority}
                    </span>
                  </div>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-rose-500 hover:text-rose-700 transition ml-2"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              {filteredTodos.length === 0 && (
                <div className={`text-center py-8 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  No todos found! Add some tasks above.
                </div>
              )}
            </div>
            
            <TipBox type="info" >
              <strong>📝 Array Operations:</strong> Use spread operator (...) to add items, .map() to update, 
              and .filter() to delete. Never modify arrays directly!
            </TipBox>
          </div>
          
          <CodeBlock code={stateWithArraysExample} language="tsx" showTryIt />
        </section>

        {/* ===== FUNCTIONAL UPDATES ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Functional Updates
          </h2>
          
          <div className={`border rounded-xl p-6 shadow-sm mb-5 ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Interactive Demo: Double Increment</h3>
                <div className="text-center">
                  <div className={`text-4xl font-bold mb-4 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                    {count}
                  </div>
                  <button
                    onClick={() => {
                      setCount(prev => prev + 1);
                      setCount(prev => prev + 1);
                    }}
                    className="bg-emerald-500 text-white px-6 py-2 rounded-lg hover:bg-emerald-600 transition"
                  >
                    Increment by 2
                  </button>
                  <p className={`text-xs mt-3 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                    This uses functional updates: <code>prev = prev + 1</code>
                  </p>
                </div>
              </div>
              <div className={`p-4 rounded-lg ${isDarkMode ? "bg-slate-700" : "bg-amber-50"}`}>
                <p className="text-sm font-semibold mb-2">⚠️ Why functional updates?</p>
                <p className="text-sm mb-2">
                  When updates depend on previous state, always use the functional form:
                </p>
                <code className={`block text-xs p-2 rounded ${isDarkMode ? "bg-slate-900 text-slate-300" : "bg-white text-slate-700"}`}>
                  {`// ❌ Wrong (might not work correctly)
setCount(count + 1);
setCount(count + 1);

// ✅ Correct
setCount(prev => prev + 1);
setCount(prev => prev + 1);`}
                </code>
              </div>
            </div>
          </div>
          
          <CodeBlock code={functionalUpdatesExample} language="tsx" showTryIt />
        </section>

        {/* ===== FORM HANDLING ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Form Handling with State
          </h2>
          
          <div className={`border rounded-xl p-6 shadow-sm mb-5 ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
            <form onSubmit={handleFormSubmit}>
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
                    Username *
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-lg ${isDarkMode ? "bg-slate-700 border-slate-600 text-white" : "bg-white border-slate-200"}`}
                    placeholder="Enter username"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-lg ${isDarkMode ? "bg-slate-700 border-slate-600 text-white" : "bg-white border-slate-200"}`}
                    placeholder="Enter email"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-lg ${isDarkMode ? "bg-slate-700 border-slate-600 text-white" : "bg-white border-slate-200"}`}
                    placeholder="Tell us about yourself"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader size={16} className="animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Submit Form
                    </>
                  )}
                </button>
                
                {submitStatus === "success" && (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded">
                    ✅ Form submitted successfully!
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded">
                    ❌ Please fill in all required fields.
                  </div>
                )}
              </div>
            </form>
          </div>
          
          <CodeBlock code={formHandlingExample} language="tsx" showTryIt />
        </section>

        {/* ===== SHOPPING CART EXAMPLE ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Real-World: Shopping Cart
          </h2>
          
          <div className={`border rounded-xl p-6 shadow-sm mb-5 ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
            <div className="space-y-3 mb-4">
              {cart.map((item) => (
                <div key={item.id} className={`flex items-center justify-between p-3 rounded-lg border ${isDarkMode ? "bg-slate-700 border-slate-600" : "bg-slate-50 border-slate-200"}`}>
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-sm text-emerald-600">${item.price}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateCartQuantity(item.id, -1)}
                      className="bg-slate-500 text-white w-8 h-8 rounded-lg hover:bg-slate-600 transition"
                    >
                      -
                    </button>
                    <span className="font-semibold w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, 1)}
                      className="bg-emerald-500 text-white w-8 h-8 rounded-lg hover:bg-emerald-600 transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className={`text-right pt-3 border-t ${isDarkMode ? "border-slate-700" : "border-slate-200"}`}>
              <p className="text-lg font-bold">
                Total: ${cartTotal.toFixed(2)}
              </p>
            </div>
          </div>
        </section>

        {/* ===== BEST PRACTICES ===== */}
        <section className="mb-10">
          <h2 className={`text-2xl font-extrabold mb-4 flex items-center gap-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Best Practices & Rules
          </h2>
          
          <div className="grid md:grid-cols-2 gap-5">
            <div className={`border rounded-xl p-5 ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
              <h3 className="font-bold text-emerald-600 mb-3 flex items-center gap-2">
                <CheckCircle size={18} /> DO's
              </h3>
              <ul className="space-y-2 text-sm">
                <li>✓ Use functional updates when state depends on previous state</li>
                <li>✓ Create new objects/arrays when updating (spread operator)</li>
                <li>✓ Keep state minimal - don't store derived data</li>
                <li>✓ Group related state in objects</li>
                <li>✓ Use multiple state variables for unrelated data</li>
                <li>✓ Initialize state with a function for expensive computations</li>
              </ul>
            </div>
            
            <div className={`border rounded-xl p-5 ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
              <h3 className="font-bold text-rose-600 mb-3 flex items-center gap-2">
                <AlertCircle size={18} /> DON'Ts
              </h3>
              <ul className="space-y-2 text-sm">
                <li>❌ Never mutate state directly (no `state.value = newValue`)</li>
                <li>❌ Don't call hooks conditionally</li>
                <li>❌ Avoid storing entire objects when you only need a few properties</li>
                <li>❌ Don't use state for values that don't affect rendering</li>
                <li>❌ Avoid deeply nested state objects</li>
                <li>❌ Don't forget that state updates are asynchronous</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ===== INTERACTIVE QUIZ SECTION ===== */}
        <section className="mb-10">
          <div className={`bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200 ${isDarkMode ? "bg-gradient-to-r from-purple-900/20 to-indigo-900/20 border-purple-800" : ""}`}>
            <div className="flex items-start gap-3 mb-4">
              <TrendingUp size={24} className="text-purple-600 flex-shrink-0" />
              <div>
                <h3 className={`font-extrabold text-lg mb-2 ${isDarkMode ? "text-white" : "text-purple-900"}`}>
                  Test Your Knowledge! 🎯
                </h3>
                <p className={`text-sm mb-3 ${isDarkMode ? "text-purple-200" : "text-purple-800"}`}>
                  Try to answer these questions:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">1.</span>
                    <span>What happens when you call <code>setState()</code>?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">2.</span>
                    <span>Why shouldn't you mutate state directly?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">3.</span>
                    <span>When should you use functional updates?</span>
                  </li>
                </ul>
                <div className="mt-4 p-3 bg-white/50 rounded-lg">
                  <p className="text-xs text-purple-700">
                    💡 <strong>Answers:</strong> 1. Component re-renders | 2. React won't detect changes | 
                    3. When new state depends on previous state
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== BOTTOM NAVIGATION ===== */}
        <div className="flex justify-between mt-8 pt-6 border-t border-slate-200">
          <button 
            onClick={() => navigate("/react/props")}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all"
          >
            <ChevronLeft size={15} /> Props
          </button>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm hover:bg-slate-50 transition-all"
            >
              {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
              {isDarkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <button 
              onClick={() => navigate("/react/hooks")}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-emerald-600 bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-all shadow-md"
            >
              Hooks <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* ===== BOTTOM RESOURCE CARDS ===== */}
        <div className="grid md:grid-cols-2 gap-5 mt-8">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={20} />
              <h3 className="font-extrabold">Ready for Hooks?</h3>
            </div>
            <p className="text-emerald-100 text-sm mb-3">
              Now that you understand state, learn about useEffect, useContext, and more React Hooks!
            </p>
            <button 
              onClick={() => navigate("/react/hooks")}
              className="bg-white text-emerald-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-emerald-50 transition"
            >
              Learn React Hooks →
            </button>
          </div>
          
          <div className={`border-2 rounded-xl p-6 shadow-sm ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
            <div className="flex items-center gap-2 mb-2">
              <ExternalLink size={18} className="text-slate-600" />
              <h3 className={`font-extrabold ${isDarkMode ? "text-white" : "text-slate-900"}`}>Additional Resources</h3>
            </div>
            <ul className="space-y-1 text-sm">
              <li>📖 <a href="#" className="text-emerald-600 hover:underline">React Official Docs - State</a></li>
              <li>🎥 <a href="#" className="text-emerald-600 hover:underline">Video: Managing State in React</a></li>
              <li>💻 <a href="#" className="text-emerald-600 hover:underline">State Management Patterns</a></li>
              <li>📚 <a href="#" className="text-emerald-600 hover:underline">Practice Exercises: useState</a></li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReactStatePage;