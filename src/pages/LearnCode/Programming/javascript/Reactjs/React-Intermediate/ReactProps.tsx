// ReactPropsPage.tsx
import { useState, useCallback, memo } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Play,
  CheckCircle,
  ArrowRight,
  Copy,
  Check,
  Code,
  Hash,
  Users,
  Share2,
  Repeat,
  AlertCircle,
  Star,
  MessageSquare,
  Mail,
  User,
  ShoppingBag,
  Heart,
  Gift,
  Zap,
  BookOpen,
  Github,
  ExternalLink,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// ============================================================================
// TYPES
// ============================================================================

interface CodeBlockProps {
  code: string;
  language?: "bash" | "jsx" | "javascript" | "tsx";
  showTryIt?: boolean;
}

interface ExampleCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  icon?: React.ElementType;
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
 * Example Card - For interactive examples
 */
const ExampleCard = ({ title, description, children, icon: Icon }: ExampleCardProps) => (
  <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-start gap-3 mb-4">
      {Icon && (
        <div className="bg-gradient-to-br from-emerald-100 to-teal-100 p-2 rounded-lg">
          <Icon size={20} className="text-emerald-600" />
        </div>
      )}
      <div>
        <h3 className="font-bold text-slate-900 text-lg">{title}</h3>
        <p className="text-slate-600 text-sm mt-1">{description}</p>
      </div>
    </div>
    {children}
  </div>
);

/**
 * Tip Box Component
 */
const TipBox = ({ children, type = "tip" }: { children: React.ReactNode; type?: "tip" | "warning" | "info" }) => {
  const styles = {
    tip: "bg-emerald-50 border-emerald-200 text-emerald-800",
    warning: "bg-amber-50 border-amber-200 text-amber-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
  };
  
  const icons = {
    tip: <Star size={16} />,
    warning: <AlertCircle size={16} />,
    info: <MessageSquare size={16} />,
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

const ReactPropsPage = () => {
  // Interactive counter example
  const [parentCount, setParentCount] = useState(0);
  const [userName, setUserName] = useState("Alex");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  // ==========================================================================
  // CODE EXAMPLES
  // ==========================================================================

  // Basic Props Example
  const basicPropsExample = `// Child Component - Greeting.tsx
interface GreetingProps {
  name: string;
  age?: number;  // Optional prop (marked with ?)
}

function Greeting({ name, age }: GreetingProps) {
  return (
    <div className="greeting">
      <h2>Hello, {name}! 👋</h2>
      {age && <p>You are {age} years old</p>}
    </div>
  );
}

// Parent Component - App.tsx
function App() {
  return (
    <div>
      <Greeting name="Sarah" age={25} />
      <Greeting name="Mike" />
    </div>
  );
}`;

  // Props Destructuring Example
  const destructuringExample = `// Different ways to use props

// Method 1: Destructure in parameters (Recommended ✅)
function Button({ label, onClick, variant = "primary" }) {
  return (
    <button className={\`btn btn-\${variant}\`} onClick={onClick}>
      {label}
    </button>
  );
}

// Method 2: Use props object
function Button(props) {
  return <button onClick={props.onClick}>{props.label}</button>;
}

// Method 3: Destructure inside component
function Button(props) {
  const { label, onClick, variant = "primary" } = props;
  return <button onClick={onClick}>{label}</button>;
}`;

  // Children Props Example
  const childrenPropsExample = `// Card Component with children
interface CardProps {
  title: string;
  children: React.ReactNode;  // Special prop for nested content
  footer?: React.ReactNode;
}

function Card({ title, children, footer }: CardProps) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="card-content">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}

// Usage
function App() {
  return (
    <Card 
      title="Welcome" 
      footer={<button>Learn More</button>}
    >
      <p>This content is passed as children! 🎉</p>
      <span>You can put anything here</span>
    </Card>
  );
}`;

  // Props vs State Example
  const propsVsStateExample = `// Props are READ-ONLY! You cannot modify them
function UserProfile({ name, email }) {
  // ❌ This will cause an error
  // name = "New Name";
  
  // ✅ You can only USE props, not change them
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
}

// State is for data that changes
function Counter() {
  const [count, setCount] = useState(0);  // State
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`;

  // Real World Example - Product Card
  const productCardExample = `// ProductCard.tsx
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  inStock: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: number) => void;
  showDiscount?: boolean;
}

function ProductCard({ product, onAddToCart, showDiscount = false }: ProductCardProps) {
  const discountPrice = product.price * 0.9; // 10% discount
  
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <div className="price">
        {showDiscount ? (
          <>
            <span className="original">\${product.price}</span>
            <span className="discounted">\${discountPrice}</span>
          </>
        ) : (
          <span>\${product.price}</span>
        )}
      </div>
      <button 
        onClick={() => onAddToCart(product.id)}
        disabled={!product.inStock}
      >
        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
      </button>
    </div>
  );
}`;

  // Advanced Props - Spread and Default
  const advancedPropsExample = `// Spreading props (useful for wrapper components)
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

function FormInput({ label, error, ...inputProps }: InputProps) {
  return (
    <div className="form-field">
      <label>{label}</label>
      <input {...inputProps} />  // Spread all remaining props
      {error && <span className="error">{error}</span>}
    </div>
  );
}

// Usage - all native input props work!
<FormInput 
  label="Email"
  type="email"
  placeholder="Enter your email"
  required
  maxLength={50}
/>`;

  // ==========================================================================
  // LIVE INTERACTIVE EXAMPLES
  // ==========================================================================

  // Example 1: Simple Greeting Component (Live)
  const GreetingDemo = ({ name, role, isAdmin = false }: { name: string; role: string; isAdmin?: boolean }) => (
    <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        <User size={18} className="text-purple-600" />
        <span className="font-semibold text-purple-900">{name}</span>
        {isAdmin && (
          <span className="bg-purple-200 text-purple-700 text-xs px-2 py-0.5 rounded-full">
            Admin
          </span>
        )}
      </div>
      <p className="text-sm text-purple-700">Role: {role}</p>
    </div>
  );

  // Example 2: Product Card Demo
  const ProductCardDemo = ({ 
    product, 
    onLike 
  }: { 
    product: { id: number; name: string; price: number; likes: number };
    onLike: (id: number) => void;
  }) => (
    <div className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-slate-900">{product.name}</h4>
        <button
          onClick={() => onLike(product.id)}
          className="text-rose-400 hover:text-rose-600 transition-colors"
        >
          <Heart size={18} fill={product.likes > 0 ? "#f43f5e" : "none"} />
        </button>
      </div>
      <p className="text-emerald-600 font-bold mb-2">${product.price}</p>
      <p className="text-xs text-slate-500">{product.likes} people liked this</p>
    </div>
  );

  // Example 3: Todo List Demo (shows props drilling)
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React Props", completed: false },
    { id: 2, text: "Build awesome apps", completed: false },
  ]);

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const products = [
    { id: 1, name: "React T-Shirt", price: 29.99, likes: 0 },
    { id: 2, name: "JS Hoodie", price: 49.99, likes: 0 },
    { id: 3, name: "Code Mug", price: 12.99, likes: 0 },
  ];

  const [likedProducts, setLikedProducts] = useState<number[]>([]);

  const handleLike = (productId: number) => {
    setLikedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans py-8 pb-16">
      <div className="max-w-4xl mx-auto px-7">
        
        {/* ===== BREADCRUMB ===== */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
          <Home size={14} />
          <ChevronRight size={12} />
          <span className="text-slate-600">React</span>
          <ChevronRight size={12} />
          <span className="text-emerald-600 font-semibold">Props</span>
        </div>

        {/* ===== TOP NAVIGATION ===== */}
        <div className="flex justify-between mb-8">
          <button className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all">
            <ChevronLeft size={15} /> Components
          </button>
          <button className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-emerald-600 bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-all shadow-md">
            State <ChevronRight size={15} />
          </button>
        </div>

        {/* ===== HERO SECTION ===== */}
        <div className="bg-gradient-to-br from-emerald-50 via-cyan-50 to-white border border-emerald-100 rounded-2xl p-8 mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase">
              Core Concept
            </span>
            <span className="text-slate-400 text-xs">React › Props</span>
          </div>
          <div className="flex items-start gap-3 mb-4">
            <Share2 size={32} className="text-emerald-600 flex-shrink-0 mt-1" />
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
                React Props
              </h1>
              <p className="text-slate-700 text-base leading-relaxed">
                Props (short for <strong className="text-emerald-700">"properties"</strong>) are <strong>read-only inputs</strong> that 
                allow you to pass data from a parent component to a child component. Think of them as 
                <strong className="text-emerald-700"> function arguments</strong> for your components!
              </p>
            </div>
          </div>
        </div>

        {/* ===== WHAT ARE PROPS? ===== */}
        <section className="mb-10">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            What are Props?
          </h2>
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-slate-700 leading-relaxed mb-4">
                  Props allow you to pass data from a <strong>parent component</strong> to a{" "}
                  <strong>child component</strong>. This makes your components <strong>reusable</strong> and{" "}
                  <strong>dynamic</strong>.
                </p>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                    <Hash size={14} />
                    <span className="font-mono">Key Characteristics:</span>
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">✓</span>
                      <span><strong>Read-only</strong> - Cannot be modified by child components</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">✓</span>
                      <span><strong>Passed down</strong> - From parent to child (one-way flow)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">✓</span>
                      <span><strong>Any data type</strong> - Strings, numbers, arrays, objects, functions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600">✓</span>
                      <span><strong>Optional</strong> - Can have default values</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-5 rounded-xl border border-indigo-100">
                <div className="flex items-center gap-2 mb-3">
                  <Code size={16} className="text-indigo-600" />
                  <span className="font-semibold text-indigo-900 text-sm">Analogy:</span>
                </div>
                <p className="text-indigo-800 text-sm leading-relaxed">
                  Imagine a <strong>restaurant</strong> 🍕:
                  <br />
                  • <strong>Parent Component</strong> = Customer (orders food)
                  <br />
                  • <strong>Props</strong> = The order ticket (passes instructions)
                  <br />
                  • <strong>Child Component</strong> = Chef (receives order & cooks)
                  <br />
                  <br />
                  The chef cannot change the order, they just follow it!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== BASIC PROPS EXAMPLE ===== */}
        <section className="mb-10">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Basic Props Example
          </h2>
          
          {/* Interactive Demo */}
          <ExampleCard 
            title="Live Demo: Greeting Component" 
            description="Click the buttons to see how props change the component"
            icon={Users}
          >
            <div className="space-y-4">
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => setUserName("Sarah")}
                  className="px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-sm hover:bg-emerald-200 transition"
                >
                  Say Hi to Sarah
                </button>
                <button
                  onClick={() => setUserName("Mike")}
                  className="px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-sm hover:bg-emerald-200 transition"
                >
                  Say Hi to Mike
                </button>
                <button
                  onClick={() => setUserName("Emma")}
                  className="px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-sm hover:bg-emerald-200 transition"
                >
                  Say Hi to Emma
                </button>
              </div>
              <GreetingDemo name={userName} role="React Developer" isAdmin={userName === "Sarah"} />
              <p className="text-xs text-slate-500 mt-2">
                💡 Notice how the same component shows different content based on the props passed!
              </p>
            </div>
          </ExampleCard>

          <CodeBlock code={basicPropsExample} language="tsx" showTryIt />
          
          <TipBox type="tip">
            <strong>💡 Pro Tip:</strong> Always destructure your props in the function parameters. 
            It makes your code cleaner and more readable. Instead of <code className="bg-white/30 px-1 rounded">props.name</code>, 
            use <code className="bg-white/30 px-1 rounded">{`{ name }`}</code>.
          </TipBox>
        </section>

        {/* ===== PROPS DESTRUCTURING ===== */}
        <section className="mb-10">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Props Destructuring
          </h2>
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-4">
            <p className="text-slate-700 leading-relaxed mb-3">
              Destructuring is a JavaScript feature that lets you extract values from objects 
              (like the <code className="bg-slate-100 px-1.5 py-0.5 rounded">props</code> object) into separate variables.
            </p>
          </div>
          <CodeBlock code={destructuringExample} language="jsx" showTryIt />
        </section>

        {/* ===== CHILDREN PROPS ===== */}
        <section className="mb-10">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            The Special "children" Prop
          </h2>
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-4">
            <p className="text-slate-700 leading-relaxed mb-3">
              <strong className="text-emerald-700">children</strong> is a special prop that allows you to pass 
              <strong> nested content</strong> between component tags. This is how you create <strong>wrapper</strong> and{" "}
              <strong>layout</strong> components.
            </p>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2 text-sm text-blue-800">
                <MessageSquare size={16} />
                <span>Real-world example: Modal, Card, Layout components!</span>
              </div>
            </div>
          </div>
          <CodeBlock code={childrenPropsExample} language="tsx" showTryIt />
        </section>

        {/* ===== PROPS VS STATE ===== */}
        <section className="mb-10">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Props vs State
          </h2>
          
          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Share2 size={18} className="text-emerald-600" />
                <h3 className="font-bold text-emerald-900">Props</h3>
              </div>
              <ul className="space-y-2 text-sm text-emerald-800">
                <li>✓ Passed from parent to child</li>
                <li>✓ Read-only (immutable)</li>
                <li>✓ Cannot be changed by child</li>
                <li>✓ External data</li>
              </ul>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Repeat size={18} className="text-purple-600" />
                <h3 className="font-bold text-purple-900">State</h3>
              </div>
              <ul className="space-y-2 text-sm text-purple-800">
                <li>✓ Defined inside component</li>
                <li>✓ Mutable (can change)</li>
                <li>✓ Updated with setState/useState</li>
                <li>✓ Internal data</li>
              </ul>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-4">
            <h4 className="font-semibold text-slate-900 mb-3">Interactive Counter Example:</h4>
            <div className="flex items-center gap-4 mb-4">
              <button
                onClick={() => setParentCount(parentCount + 1)}
                className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition"
              >
                Parent Count: {parentCount}
              </button>
              <div className="bg-slate-100 px-3 py-2 rounded-lg">
                <span className="text-sm text-slate-600">
                  This is <strong>STATE</strong> (can change)
                </span>
              </div>
            </div>
            <div className="bg-slate-100 p-4 rounded-lg">
              <p className="text-sm text-slate-600 mb-2">
                Child component receives count as <strong>PROPS</strong> (read-only):
              </p>
              <div className="bg-white p-3 rounded border border-slate-200">
                <p className="text-center text-slate-700">
                  Count from parent: <strong className="text-emerald-600 text-lg">{parentCount}</strong>
                </p>
                <p className="text-xs text-slate-500 text-center mt-1">
                  ⚠️ This child cannot change the count, only display it!
                </p>
              </div>
            </div>
          </div>

          <CodeBlock code={propsVsStateExample} language="tsx" />
          
          <TipBox type="warning">
            <strong>⚠️ Important:</strong> Never try to modify props directly! Props are read-only.
            If you need to change data, use <strong>state</strong> instead.
          </TipBox>
        </section>

        {/* ===== REAL-WORLD EXAMPLE ===== */}
        <section className="mb-10">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Real-World Example: Product Gallery
          </h2>
          
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-5">
            <h3 className="font-semibold text-slate-900 mb-3">Interactive Product Cards</h3>
            <div className="grid sm:grid-cols-3 gap-4 mb-4">
              {products.map(product => (
                <ProductCardDemo
                  key={product.id}
                  product={{
                    ...product,
                    likes: likedProducts.includes(product.id) ? 1 : 0
                  }}
                  onLike={handleLike}
                />
              ))}
            </div>
            <p className="text-xs text-slate-500 text-center">
              💡 Each product card receives different props (name, price, likes) and an onLike function prop
            </p>
          </div>

          <CodeBlock code={productCardExample} language="tsx" showTryIt />
        </section>

        {/* ===== PROPS DRILLING & SOLUTIONS ===== */}
        <section className="mb-10">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Props Drilling & Solutions
          </h2>
          
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-start gap-3 mb-4">
              <AlertCircle size={20} className="text-amber-500 flex-shrink-0" />
              <div>
                <p className="text-slate-700 leading-relaxed mb-2">
                  <strong>Props drilling</strong> happens when you need to pass props through multiple 
                  intermediate components to reach a deeply nested component.
                </p>
                <div className="bg-amber-50 p-3 rounded-lg border border-amber-200">
                  <p className="text-sm text-amber-800">
                    <strong>Solutions:</strong>
                    <br />
                    1. <strong>Context API</strong> - Built-in React solution
                    <br />
                    2. <strong>State Management</strong> (Redux, Zustand) - For complex apps
                    <br />
                    3. <strong>Component Composition</strong> - Restructure your components
                  </p>
                </div>
              </div>
            </div>
            
            {/* Props Drilling Demo */}
            <div className="mt-4">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Todo App Example (Props Drilling Demo):</h4>
              <div className="space-y-2">
                {todos.map(todo => (
                  <div key={todo.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="w-4 h-4"
                    />
                    <span className={todo.completed ? "line-through text-slate-400" : "text-slate-700"}>
                      {todo.text}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-3">
                💡 Here, the todo data and toggle function are passed down through multiple components
              </p>
            </div>
          </div>
        </section>

        {/* ===== ADVANCED PROPS ===== */}
        <section className="mb-10">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-emerald-600 rounded-full inline-block" />
            Advanced Props Techniques
          </h2>
          <CodeBlock code={advancedPropsExample} language="tsx" showTryIt />
          
          <div className="grid md:grid-cols-2 gap-4 mt-5">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm flex items-center gap-2">
                <Gift size={14} /> Default Props
              </h4>
              <p className="text-xs text-slate-600">
                Set default values for optional props:
                <code className="block bg-white p-2 rounded mt-1 text-xs">
                  {`function Button({ size = "md", variant = "primary" }) {
  // size defaults to "md" if not provided
}`}
                </code>
              </p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm flex items-center gap-2">
                <Zap size={14} /> Prop Types (TypeScript)
              </h4>
              <p className="text-xs text-slate-600">
                TypeScript provides type checking for props:
                <code className="block bg-white p-2 rounded mt-1 text-xs">
                  {`interface Props {
  name: string;     // Required
  age?: number;     // Optional
}`}
                </code>
              </p>
            </div>
          </div>
        </section>

        {/* ===== PRACTICE EXERCISES ===== */}
        <section className="mb-10">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
            <div className="flex items-start gap-3 mb-4">
              <BookOpen size={24} className="text-indigo-600 flex-shrink-0" />
              <div>
                <h3 className="font-extrabold text-indigo-900 text-lg mb-2">Practice Exercises 🎯</h3>
                <p className="text-indigo-800 text-sm mb-3">
                  Try these exercises to master React Props:
                </p>
                <ul className="space-y-2 text-sm text-indigo-800">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">1.</span>
                    <span>Create a <strong>ProfileCard</strong> component that accepts name, role, and avatar props</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">2.</span>
                    <span>Build a <strong>Button</strong> component with variant, size, and onClick props</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">3.</span>
                    <span>Create a <strong>List</strong> component that renders any array passed via props</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600">4.</span>
                    <span>Build a <strong>Modal</strong> component that uses children props for content</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===== QUICK REFERENCE ===== */}
        <section className="mb-10">
          <div className="bg-slate-900 rounded-xl p-6 text-white">
            <h3 className="font-extrabold text-lg mb-3 flex items-center gap-2">
              <CheckCircle size={20} /> Quick Reference Card
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-emerald-400 font-semibold mb-2">✅ Do's:</p>
                <ul className="space-y-1 text-slate-300">
                  <li>• Destructure props for clarity</li>
                  <li>• Use default values for optional props</li>
                  <li>• Pass functions as props for child-to-parent communication</li>
                  <li>• Use TypeScript interfaces for better type safety</li>
                </ul>
              </div>
              <div>
                <p className="text-rose-400 font-semibold mb-2">❌ Don'ts:</p>
                <ul className="space-y-1 text-slate-300">
                  <li>• Don't modify props directly</li>
                  <li>• Don't over-drill props (3+ levels)</li>
                  <li>• Don't use props for data that changes frequently (use state)</li>
                  <li>• Don't forget to handle optional props</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===== BOTTOM NAVIGATION ===== */}
        <div className="flex justify-between mt-8 pt-6 border-t border-slate-200">
          <button className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all">
            <ChevronLeft size={15} /> Components
          </button>
          <div className="flex gap-3">
            <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm hover:bg-slate-50 transition-all">
              <Github size={14} /> Edit on GitHub
            </button>
            <button className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-2 border-emerald-600 bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-all shadow-md">
              State <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* ===== BOTTOM RESOURCE CARDS ===== */}
        <div className="grid md:grid-cols-2 gap-5 mt-8">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Gift size={20} />
              <h3 className="font-extrabold">Ready for State?</h3>
            </div>
            <p className="text-emerald-100 text-sm mb-3">
              Now that you understand props, learn how to manage changing data with React State!
            </p>
            <button className="bg-white text-emerald-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-emerald-50 transition">
              Learn State Management →
            </button>
          </div>
          
          <div className="bg-white border-2 border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <ExternalLink size={18} className="text-slate-600" />
              <h3 className="font-extrabold text-slate-900">Additional Resources</h3>
            </div>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>📖 <a href="#" className="text-emerald-600 hover:underline">React Official Docs - Props</a></li>
              <li>🎥 <a href="#" className="text-emerald-600 hover:underline">Video Tutorial: Understanding Props</a></li>
              <li>💻 <a href="#" className="text-emerald-600 hover:underline">Interactive Props Playground</a></li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReactPropsPage;