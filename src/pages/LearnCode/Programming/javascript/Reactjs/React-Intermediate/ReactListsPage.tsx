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
  List,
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
    <span className="w-1 h-6 rounded-full bg-cyan-500 flex-shrink-0" />
    {children}
  </h2>
);

type CalloutType = "note" | "tip" | "warning";
const Callout: React.FC<{ type: CalloutType; children: React.ReactNode }> = ({ type, children }) => {
  const map = {
    note:    { bg: "bg-blue-50",   border: "border-blue-200",   text: "text-blue-800",   icon: <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />,           label: "Note" },
    tip:     { bg: "bg-cyan-50",   border: "border-cyan-200",   text: "text-cyan-800",   icon: <Lightbulb className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />,       label: "Tip" },
    warning: { bg: "bg-amber-50",  border: "border-amber-200",  text: "text-amber-800",  icon: <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />,  label: "Warning" },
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
              <td key={j} className={`px-4 py-3 text-gray-700 ${j === 0 ? "font-mono text-xs text-cyan-700 font-semibold" : ""}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE: LIVE LIST BUILDER DEMO
// ─────────────────────────────────────────────────────────────────────────────
const LiveListDemo: React.FC = () => {
  const [items, setItems] = useState(["Apple", "Banana", "Mango"]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("");

  const add = () => {
    const trimmed = input.trim();
    if (trimmed && !items.includes(trimmed)) {
      setItems([...items, trimmed]);
      setInput("");
    }
  };

  const remove = (item: string) => setItems(items.filter((i) => i !== item));

  const filtered = filter
    ? items.filter((i) => i.toLowerCase().includes(filter.toLowerCase()))
    : items;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm my-6">
      <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
        <List className="w-4 h-4 text-cyan-500" />
        <span className="text-sm font-bold text-gray-800">Live Demo: Rendering & Filtering Lists</span>
        <span className="ml-auto text-xs text-gray-400">Add, filter, or remove items</span>
      </div>
      <div className="p-5 space-y-4">
        {/* add input */}
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="Add a fruit..."
            className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
          />
          <button
            onClick={add}
            className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Add
          </button>
        </div>

        {/* filter */}
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter list..."
          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
        />

        {/* rendered list */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 divide-y divide-gray-100 min-h-[80px]">
          {filtered.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-6">No items match your filter.</p>
          )}
          {filtered.map((item) => (
            <div key={item} className="flex items-center justify-between px-4 py-2.5">
              <span className="text-sm text-gray-800 font-medium">{item}</span>
              <button
                onClick={() => remove(item)}
                className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* equivalent JSX */}
        <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
          <p className="text-xs text-gray-500 mb-2 font-mono">// JSX React is generating right now:</p>
          <code className="font-mono text-xs text-gray-200 leading-6 whitespace-pre">
            {`{[\n${filtered.map((i) => `  "${i}"`).join(",\n")}\n].map((item) => (\n  <div key={item}>{item}</div>\n))}`}
          </code>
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
                <span className="text-cyan-600 font-bold mr-2">Q{qIdx + 1}.</span>{q.question}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {q.options.map((opt, oIdx) => {
                let cls = "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all ";
                if (!isRevealed) cls += selected[qIdx] === oIdx ? "border-cyan-400 bg-cyan-50 text-cyan-800 font-medium" : "border-gray-200 hover:border-cyan-300 hover:bg-cyan-50/50 text-gray-700";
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
                  className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all ${selected[qIdx] !== null ? "bg-cyan-500 hover:bg-cyan-600 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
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
const ReactListsPage: React.FC = () => {

  const basicMap = `const fruits = ["Apple", "Banana", "Mango"];

function FruitList() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}`;

  const mapWithIndex = `const colors = ["Red", "Green", "Blue"];

function ColorList() {
  return (
    <ul>
      {colors.map((color, index) => (
        // ⚠️ index as key is okay ONLY for static, never-reordered lists
        <li key={index}>
          {index + 1}. {color}
        </li>
      ))}
    </ul>
  );
}`;

  const listOfObjects = `interface User {
  id: number;
  name: string;
  role: string;
  avatarUrl: string;
}

const users: User[] = [
  { id: 1, name: "Sara Ahmed",  role: "Admin",     avatarUrl: "/avatars/sara.png" },
  { id: 2, name: "Ali Hassan",  role: "Editor",    avatarUrl: "/avatars/ali.png"  },
  { id: 3, name: "Riya Sharma", role: "Viewer",    avatarUrl: "/avatars/riya.png" },
];

function UserList() {
  return (
    <div className="user-grid">
      {users.map((user) => (
        // Always use a stable unique ID — NOT index
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

function UserCard({ user }: { user: User }) {
  return (
    <div className="card">
      <img src={user.avatarUrl} alt={user.name} />
      <h3>{user.name}</h3>
      <span className="badge">{user.role}</span>
    </div>
  );
}`;

  const filteringList = `const products = [
  { id: 1, name: "Laptop",  category: "Electronics", price: 999  },
  { id: 2, name: "T-Shirt", category: "Clothing",    price: 29   },
  { id: 3, name: "Phone",   category: "Electronics", price: 699  },
  { id: 4, name: "Jeans",   category: "Clothing",    price: 59   },
];

function ProductList({ category }: { category: string }) {
  const filtered = products
    .filter((p) => p.category === category)   // Step 1: filter
    .map((p) => (                              // Step 2: map to JSX
      <div key={p.id} className="product-card">
        <h3>{p.name}</h3>
        <p>\${p.price}</p>
      </div>
    ));

  return (
    <div>
      {filtered.length > 0
        ? filtered
        : <p>No products found in "{category}"</p>
      }
    </div>
  );
}`;

  const sortingList = `const scores = [
  { id: 1, player: "Alice", score: 85 },
  { id: 2, player: "Bob",   score: 92 },
  { id: 3, player: "Carol", score: 78 },
];

function Leaderboard() {
  // ✅ Sort a COPY — never mutate the original array
  const sorted = [...scores].sort((a, b) => b.score - a.score);

  return (
    <ol>
      {sorted.map((entry, i) => (
        <li key={entry.id}>
          #{i + 1} {entry.player} — {entry.score}pts
        </li>
      ))}
    </ol>
  );
}`;

  const nestedLists = `interface Category {
  id: number;
  name: string;
  items: { id: number; label: string }[];
}

const menu: Category[] = [
  { id: 1, name: "Fruits",      items: [{ id: 11, label: "Apple" }, { id: 12, label: "Banana" }] },
  { id: 2, name: "Vegetables",  items: [{ id: 21, label: "Carrot" }, { id: 22, label: "Spinach" }] },
];

function NestedMenu() {
  return (
    <ul>
      {menu.map((category) => (
        // Outer key — category id
        <li key={category.id}>
          <strong>{category.name}</strong>
          <ul>
            {category.items.map((item) => (
              // Inner key — item id (unique within whole list)
              <li key={item.id}>{item.label}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}`;

  const conditionalList = `function TaskList({ tasks }: { tasks: Task[] }) {
  // Pattern 1: early return for empty state
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks yet. Add one above!</p>
      </div>
    );
  }

  // Pattern 2: filter inside map — skip completed tasks
  return (
    <ul>
      {tasks
        .filter((t) => !t.completed)
        .map((task) => (
          <li key={task.id}>{task.title}</li>
        ))
      }
    </ul>
  );
}

// Pattern 3: conditional rendering inside map
function TaskListWithStatus({ tasks }: { tasks: Task[] }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id} className={task.completed ? "done" : ""}>
          {task.completed ? "✅" : "⏳"} {task.title}
        </li>
      ))}
    </ul>
  );
}`;

  const flatMapCode = `// flatMap — flatten and map in one step
const departments = [
  { name: "Engineering", employees: ["Alice", "Bob"] },
  { name: "Design",      employees: ["Carol", "Dave"] },
];

// Without flatMap
const names1 = departments
  .map((d) => d.employees)   // [["Alice","Bob"], ["Carol","Dave"]]
  .flat();                    // ["Alice","Bob","Carol","Dave"]

// With flatMap (same result, one step)
const names2 = departments.flatMap((d) => d.employees);

// Rendering with flatMap
function AllEmployees() {
  return (
    <ul>
      {departments.flatMap((dept) =>
        dept.employees.map((emp) => (
          <li key={emp}>{emp} — {dept.name}</li>
        ))
      )}
    </ul>
  );
}`;

  const paginatedList = `function PaginatedList({ items }: { items: string[] }) {
  const [page, setPage] = useState(1);
  const PER_PAGE = 5;

  const start = (page - 1) * PER_PAGE;
  const pageItems = items.slice(start, start + PER_PAGE);
  const totalPages = Math.ceil(items.length / PER_PAGE);

  return (
    <div>
      <ul>
        {pageItems.map((item, i) => (
          <li key={start + i}>{item}</li>
        ))}
      </ul>
      <div className="pagination">
        <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>
          ← Prev
        </button>
        <span>Page {page} of {totalPages}</span>
        <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>
          Next →
        </button>
      </div>
    </div>
  );
}`;

  const searchableList = `function SearchableProductList({ products }: { products: Product[] }) {
  const [search, setSearch]   = useState("");
  const [sortBy, setSortBy]   = useState<"name" | "price">("name");

  const results = products
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortBy === "price"
        ? a.price - b.price
        : a.name.localeCompare(b.name)
    );

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
      />
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value as "name" | "price")}>
        <option value="name">Sort by Name</option>
        <option value="price">Sort by Price</option>
      </select>

      {results.length === 0 ? (
        <p>No results for "{search}"</p>
      ) : (
        <ul>
          {results.map((p) => (
            <li key={p.id}>
              {p.name} — \${p.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}`;

  const doCode = `// ✅ Use stable unique IDs as keys
products.map((p) => (
  <ProductCard key={p.id} product={p} />
))

// ✅ Filter THEN map — keep logic clean
products
  .filter((p) => p.inStock)
  .map((p) => <ProductCard key={p.id} product={p} />)

// ✅ Sort a copy — never mutate the original
const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));

// ✅ Handle empty state
if (items.length === 0) return <EmptyState />;`;

  const dontCode = `// ❌ Don't use array index as key for dynamic lists
items.map((item, index) => (
  <li key={index}>{item.name}</li>  // causes bugs when reordering
))

// ❌ Don't mutate original array before mapping
items.sort((a, b) => a.name.localeCompare(b.name))  // mutates!
     .map((item) => <li key={item.id}>{item.name}</li>)

// ❌ Don't put logic inside JSX that belongs outside
{items.filter(x => x).sort((a,b) => ...).map(x => ...)}
// Extract into a variable above the return instead`;

  const quizQuestions: QuizQuestion[] = [
    {
      question: "Which JavaScript array method is most commonly used to render lists in React?",
      options: ["forEach()", "filter()", "map()", "reduce()"],
      correctIndex: 2,
      explanation: "map() transforms each array element into a JSX element and returns a new array of JSX. forEach() returns undefined so it can't be used to produce renderable output.",
    },
    {
      question: "What happens if you forget the key prop on list items?",
      options: [
        "The app crashes immediately",
        "React shows a warning and may have trouble updating the list efficiently",
        "Nothing — key is optional",
        "Items render twice",
      ],
      correctIndex: 1,
      explanation: "Missing keys don't crash the app but React will show a console warning. More importantly, React can't efficiently update the list — it may re-render unnecessarily or show bugs when items are added, removed, or reordered.",
    },
    {
      question: "When is it acceptable to use the array index as a key?",
      options: [
        "Always — index is the simplest unique value",
        "Never — always use a database ID",
        "Only for static lists that never change order, are never filtered, and items are never added or removed",
        "Only when the list has fewer than 10 items",
      ],
      correctIndex: 2,
      explanation: "Index keys are safe only when the list is completely static. As soon as items can be reordered, filtered, or added/removed from the middle, index keys cause incorrect rendering and state bugs.",
    },
    {
      question: "What is the correct way to sort an array before rendering it in React?",
      options: [
        "Call items.sort() directly before .map()",
        "Create a sorted copy with [...items].sort() then .map()",
        "Use items.reverse() then .map()",
        "Sort inside the JSX expression",
      ],
      correctIndex: 1,
      explanation: "Array.sort() mutates the original array. Always sort a copy using [...items].sort() or items.slice().sort() so the original state is not modified — mutating state directly causes hard-to-find bugs in React.",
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
          <span className="text-cyan-600 font-semibold">React Lists</span>
        </span>
        <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-cyan-500 hover:bg-cyan-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
          Next<ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-8 pb-24">

        {/* hero */}
        <div className="bg-gradient-to-br from-cyan-50 to-teal-50 border border-cyan-200 rounded-2xl p-6 mb-8">
          <span className="inline-block text-xs font-bold tracking-widest text-cyan-700 bg-cyan-100 border border-cyan-200 px-3 py-1 rounded-full mb-3 uppercase">Tutorial</span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">React Lists</h1>
          <p className="text-gray-600 leading-relaxed mb-4">
            Rendering lists is one of the most common tasks in React. Learn how to
            use <IC>.map()</IC>, <IC>.filter()</IC>, and <IC>.sort()</IC> to display
            dynamic data — from simple arrays to complex searchable, paginated lists.
          </p>
          <div className="flex flex-wrap gap-2">
            {["map()", "filter()", "sort()", "Nested Lists", "Conditional Rendering", "flatMap()", "Pagination", "Search & Sort"].map((tag) => (
              <span key={tag} className="text-xs font-medium bg-white border border-cyan-200 text-cyan-700 px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        {/* basic map */}
        <SectionHeading>Rendering a List with .map()</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          The <IC>.map()</IC> method is the standard way to render lists in React. It
          transforms each item in an array into a JSX element and returns a new array that
          React renders. Every list item needs a <IC>key</IC> prop — more on that shortly.
        </p>

        <CodeBlock filename="FruitList.jsx" code={basicMap} />

        <Callout type="note">
          <IC>.map()</IC> works inside JSX because it is an <em>expression</em> that
          returns a value (an array of JSX elements). <IC>forEach</IC> returns{" "}
          <IC>undefined</IC> and cannot be used for rendering.
        </Callout>

        {/* live demo */}
        <LiveListDemo />

        {/* map with index */}
        <SectionHeading>Using the Index in .map()</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>.map()</IC> provides the current index as its second argument. This is useful
          for displaying numbered lists, but be careful about using the index as the{" "}
          <IC>key</IC> — see the Keys page for why this can go wrong.
        </p>

        <CodeBlock filename="ColorList.jsx" code={mapWithIndex} />

        {/* list of objects */}
        <SectionHeading>Rendering a List of Objects</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          In real apps, your data is almost always an array of objects — users, products,
          posts. Map over the array, pass each object as a prop to a child component, and
          use the object's unique <IC>id</IC> as the key.
        </p>

        <CodeBlock filename="UserList.tsx" code={listOfObjects} />

        <Callout type="tip">
          Extracting the list item into its own component (like <IC>UserCard</IC>) keeps
          your list clean, makes each item reusable, and separates concerns nicely.
        </Callout>

        {/* filtering */}
        <SectionHeading>Filtering Lists with .filter()</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Chain <IC>.filter()</IC> before <IC>.map()</IC> to render only the items that
          match a condition. <IC>.filter()</IC> returns a new array containing only the
          elements where the callback returns <IC>true</IC>.
        </p>

        <CodeBlock filename="ProductList.tsx" code={filteringList} />

        <ComparisonTable
          headers={["Method", "What it does", "Returns"]}
          rows={[
            [".map(fn)", "Transforms every element", "New array of same length"],
            [".filter(fn)", "Keeps elements where fn returns true", "New array, shorter or equal length"],
            [".find(fn)", "Returns first matching element", "Single element or undefined"],
            [".some(fn)", "Checks if any element matches", "Boolean"],
            [".every(fn)", "Checks if all elements match", "Boolean"],
            [".reduce(fn, init)", "Accumulates array into a single value", "Any value"],
          ]}
        />

        {/* sorting */}
        <SectionHeading>Sorting Lists with .sort()</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Use <IC>.sort()</IC> to order list items before rendering. The critical rule:
          always sort a <strong>copy</strong> of the array. <IC>Array.sort()</IC> mutates
          the original — if that original is React state, mutating it causes bugs.
        </p>

        <CodeBlock filename="Leaderboard.tsx" code={sortingList} />

        <Callout type="warning">
          Never call <IC>items.sort()</IC> directly on state. Always create a copy first:{" "}
          <IC>[...items].sort(...)</IC> or <IC>items.slice().sort(...)</IC>. Mutating
          state directly bypasses React's rendering system.
        </Callout>

        {/* nested lists */}
        <SectionHeading>Nested Lists</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          When your data has nested arrays — like a category containing items — use nested{" "}
          <IC>.map()</IC> calls. Both the outer and inner loops need their own{" "}
          <IC>key</IC> props, and the keys only need to be unique within their own level.
        </p>

        <CodeBlock filename="NestedMenu.tsx" code={nestedLists} />

        {/* conditional in list */}
        <SectionHeading>Conditional Rendering in Lists</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          Lists often need conditional logic — empty states, hiding items, or changing
          how items look based on their properties. Here are the three main patterns:
        </p>

        <CodeBlock filename="TaskList.tsx" code={conditionalList} />

        {/* flatMap */}
        <SectionHeading>flatMap — Flatten & Map in One Step</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          <IC>.flatMap()</IC> combines <IC>.map()</IC> and <IC>.flat()</IC> into a single
          operation. It's perfect for rendering items from nested arrays — like all
          employees across multiple departments — into a single flat list.
        </p>

        <CodeBlock filename="AllEmployees.tsx" code={flatMapCode} />

        {/* pagination */}
        <SectionHeading>Paginating Long Lists</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          For long lists, render only a page's worth of items at a time. Use{" "}
          <IC>.slice()</IC> to cut out the current page's items, and state to track
          which page the user is on.
        </p>

        <CodeBlock filename="PaginatedList.tsx" code={paginatedList} />

        {/* search + sort */}
        <SectionHeading>Search + Sort Pattern</SectionHeading>
        <p className="text-gray-700 leading-relaxed text-[15px]">
          One of the most common real-world patterns is combining filter (search) and
          sort in the same component. Chain them together: filter first, sort the
          filtered results, then map to JSX.
        </p>

        <CodeBlock filename="SearchableProductList.tsx" code={searchableList} />

        <Callout type="tip">
          The chain order matters: always <strong>filter → sort → map</strong>.
          Filtering first reduces the number of items you sort, which is more efficient.
        </Callout>

        {/* do / don't */}
        <SectionHeading>Common Mistakes</SectionHeading>
        <DoDont doCode={doCode} dontCode={dontCode} />

        {/* quick reference */}
        <SectionHeading>Quick Reference</SectionHeading>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800 text-sm">React Lists Cheat Sheet</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {[
              ["array.map((item) => <El />)", "Render every item as JSX"],
              ["array.map((item, i) => ...)", "Access index — use with caution as key"],
              ["array.filter((item) => cond)", "Keep items where condition is true"],
              ["[...array].sort((a, b) => ...)", "Sort a copy — never mutate original"],
              ["array.flatMap((item) => [...])", "Flatten nested arrays and map in one step"],
              ["array.slice(start, end)", "Get a page of items"],
              ["key={item.id}", "Stable unique key — use ID not index"],
              ["if (items.length === 0) return ...", "Handle empty state before rendering"],
              ["filter → sort → map", "Always in this order for best performance"],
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
          You now know how to render and manipulate lists in React. The next step is
          understanding <strong>React Keys</strong> in depth — why they matter, how React
          uses them, and when key misuse causes bugs.
        </p>
        <div className="bg-gradient-to-br from-gray-50 to-cyan-50/30 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">Up next in this series:</p>
          <div className="space-y-2">
            {[
              ["React Keys", "Why keys matter, how React uses them, and the index-as-key trap"],
              ["React Conditionals", "if/else, ternary, &&, and switch patterns for conditional rendering"],
              ["React Forms", "Controlled inputs, form submission, and validation"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-cyan-200 hover:shadow-md transition-all cursor-pointer">
                <ChevronRight className="w-4 h-4 text-cyan-400 flex-shrink-0" />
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
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg transition-colors shadow-sm">
            Next<ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReactListsPage;