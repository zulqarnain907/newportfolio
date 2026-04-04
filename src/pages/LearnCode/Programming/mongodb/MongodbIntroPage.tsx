import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Book,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Database,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#47A248"; // MongoDB green

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "MongoDB Tutorial",
    items: [
      "MongoDB HOME",
      "MongoDB Introduction",
      "MongoDB Getting Started",
      "MongoDB Database",
      "MongoDB Collection",
      "MongoDB Document",
      "MongoDB CRUD Operations",
      "MongoDB Insert",
      "MongoDB Find",
      "MongoDB Query Operators",
      "MongoDB Update",
      "MongoDB Delete",
      "MongoDB Sorting",
      "MongoDB Indexing",
      "MongoDB Aggregation",
      "MongoDB Relationships",
      "MongoDB Validation",
    ],
  },
  {
    title: "MongoDB Methods",
    items: [
      "db.collection.insertOne()",
      "db.collection.insertMany()",
      "db.collection.find()",
      "db.collection.findOne()",
      "db.collection.updateOne()",
      "db.collection.updateMany()",
      "db.collection.deleteOne()",
      "db.collection.deleteMany()",
      "db.collection.aggregate()",
      "db.collection.createIndex()",
    ],
  },
  {
    title: "MongoDB References",
    items: [
      "Query Operators",
      "Update Operators",
      "Aggregation Stages",
      "Data Types",
      "MongoDB Shell Commands",
    ],
  },
  {
    title: "MongoDB Examples",
    items: [
      "MongoDB Examples",
      "MongoDB Playground",
      "MongoDB Quiz",
      "MongoDB Exercises",
      "MongoDB Certificate",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeInsertOne = `// Insert a single document into the "users" collection
db.users.insertOne({
  name: "Alice",
  age: 28,
  email: "alice@example.com",
  city: "Berlin",
  interests: ["reading", "hiking", "coding"]
});`;

const codeInsertMany = `// Insert multiple documents at once
db.users.insertMany([
  { name: "Bob", age: 32, email: "bob@example.com", city: "Paris" },
  { name: "Charlie", age: 25, email: "charlie@example.com", city: "London" },
  { name: "Diana", age: 29, email: "diana@example.com", city: "Madrid" }
]);`;

const codeFindAll = `// Find all documents in the "users" collection
db.users.find();

// Pretty print for better readability
db.users.find().pretty();`;

const codeFindWithFilter = `// Find users who live in Berlin
db.users.find({ city: "Berlin" });

// Find users older than 25
db.users.find({ age: { $gt: 25 } });

// Find users who like coding
db.users.find({ interests: "coding" });`;

const codeFindOne = `// Find the first user named Alice
db.users.findOne({ name: "Alice" });`;

const codeUpdateOne = `// Update a single document (Alice's age)
db.users.updateOne(
  { name: "Alice" },           // Filter: which document to update
  { $set: { age: 29 } }        // Update: what to change
);`;

const codeUpdateMany = `// Update all users in Berlin to add a "country" field
db.users.updateMany(
  { city: "Berlin" },          // Filter: all users in Berlin
  { $set: { country: "Germany" } }  // Update: add country field
);`;

const codeDeleteOne = `// Delete a single document (user named Bob)
db.users.deleteOne({ name: "Bob" });`;

const codeDeleteMany = `// Delete all users under 18
db.users.deleteMany({ age: { $lt: 18 } });

// ⚠️ WARNING: Empty filter deletes EVERYTHING!
// db.users.deleteMany({});  ← deletes ALL documents`;
  
const codeSort = `// Sort users by age (ascending)
db.users.find().sort({ age: 1 });

// Sort users by age (descending)
db.users.find().sort({ age: -1 });

// Sort by city, then by name
db.users.find().sort({ city: 1, name: 1 });`;

const codeAggregation = `// Group users by city and count them
db.users.aggregate([
  { $group: { _id: "$city", count: { $sum: 1 } } },
  { $sort: { count: -1 } }
]);

// Find average age by city
db.users.aggregate([
  { $group: { _id: "$city", averageAge: { $avg: "$age" } } }
]);`;

// ─── Reusable Sub-components ──────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span
        className="w-2 h-8 mr-3 rounded shrink-0"
        style={{ backgroundColor: ACCENT }}
      />
      {children}
    </h2>
  );
}

function CodeBlock({
  id,
  code,
  label = "Example",
  showTryIt = true,
  copiedId,
  onCopy,
}: {
  id: string;
  code: string;
  label?: string;
  showTryIt?: boolean;
  copiedId: string | null;
  onCopy: (code: string, id: string) => void;
}) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onCopy(code, id)}
          className="h-8 text-gray-700 hover:text-gray-900"
        >
          {copiedId === id ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
      <div
        className="bg-white p-4 sm:p-6 overflow-x-auto"
        style={{ borderLeft: `4px solid ${ACCENT}` }}
      >
        <pre className="text-xs sm:text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>
      {showTryIt && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80"
            style={{ backgroundColor: ACCENT }}
          >
            <Play className="w-4 h-4 mr-2" />
            Try it Yourself »
          </Button>
        </div>
      )}
    </div>
  );
}

function TipBox({
  emoji = "💡",
  title = "Tip",
  color = "yellow",
  children,
}: {
  emoji?: string;
  title?: string;
  color?: "yellow" | "blue" | "green" | "red";
  children: React.ReactNode;
}) {
  const map = {
    yellow: { bg: "bg-[#ffffcc]", border: "border-[#ffeb3b]" },
    blue:   { bg: "bg-[#eef4fb]", border: "border-[#3776ab]" },
    green:  { bg: "bg-[#f0f9eb]", border: "border-[#6db33f]" },
    red:    { bg: "bg-[#fff0f0]", border: "border-[#e53e3e]" },
  };
  const s = map[color];
  return (
    <div className={`${s.bg} border-l-4 ${s.border} p-4 rounded my-6`}>
      <p className="text-sm m-0 text-gray-800">
        <strong>
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

function ExplainTable({
  rows,
}: {
  rows: { keyword: string; meaning: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        🔍 What this code means
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ keyword, meaning }) => (
          <div
            key={keyword}
            className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start">
              {keyword}
            </code>
            <span className="text-sm text-gray-600">→ {meaning}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComparisonTable({
  rows,
}: {
  rows: { sql: string; mongodb: string; description: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        🔄 SQL vs MongoDB
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm">
          <thead className="bg-[#E7E9EB]">
            <tr>
              <th className="text-left px-4 py-3 font-bold text-gray-900">SQL</th>
              <th className="text-left px-4 py-3 font-bold text-gray-900">MongoDB</th>
              <th className="text-left px-4 py-3 font-bold text-gray-900">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {rows.map((row, idx) => (
              <tr key={idx} className="bg-white hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-xs" style={{ color: ACCENT }}>{row.sql}</td>
                <td className="px-4 py-3 font-mono text-xs" style={{ color: ACCENT }}>{row.mongodb}</td>
                <td className="px-4 py-3 text-gray-700">{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const MongoDBIntroPage = () => {
  const [activeItem, setActiveItem] = useState("MongoDB Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cbp = { copiedId, onCopy: handleCopy };

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">

        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ───────────────────────────────────────────────────────── */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={(item) => setActiveItem(item)}
          title="MongoDB Tutorial"
          icon={<Database className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#47A248]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed bottom-6 right-6 lg:hidden z-50 p-3 text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          style={{ backgroundColor: ACCENT }}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        {/* ── Main Content ──────────────────────────────────────────────────── */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>MongoDB</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                MongoDB HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Getting Started
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                MongoDB Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                A modern database for modern applications — flexible, scalable, and developer-friendly!
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    MongoDB is perfect for beginners! Unlike traditional databases, you don't need to design complex tables or relationships. Just store your data as JSON-like documents — exactly how you think about data in your code.
                  </p>
                </div>
              </div>

              {/* ── What is MongoDB ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is MongoDB? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">MongoDB</strong> is a{" "}
                    <strong className="text-gray-900">NoSQL database</strong> that stores data in
                    flexible, JSON-like documents instead of traditional tables with rows and columns.
                  </p>
                  <p>
                    The name "MongoDB" comes from the word "<strong className="text-gray-900">humongous</strong>" 
                    — because it's designed to handle massive amounts of data with ease!
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>📦</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Imagine a warehouse where instead of rigid shelves with fixed slots (like SQL tables), 
                    you have flexible boxes (documents). Each box can contain different items, and you can 
                    easily add, remove, or reorganize things without redesigning the whole warehouse!
                  </p>
                </div>
              </section>

              {/* ── SQL vs MongoDB Comparison ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>SQL vs MongoDB: Key Differences 🆚</SectionHeading>
                
                <ComparisonTable
                  rows={[
                    { sql: "Database", mongodb: "Database", description: "Container for collections/tables" },
                    { sql: "Table", mongodb: "Collection", description: "Group of related documents/rows" },
                    { sql: "Row", mongodb: "Document", description: "A single record in JSON/BSON format" },
                    { sql: "Column", mongodb: "Field", description: "A property/key-value pair" },
                    { sql: "Primary Key", mongodb: "_id", description: "Unique identifier (auto-generated if omitted)" },
                    { sql: "JOINs", mongodb: "$lookup", description: "Combine data from multiple collections" },
                    { sql: "Fixed Schema", mongodb: "Dynamic Schema", description: "Documents can have different fields" },
                  ]}
                />

                <TipBox emoji="💡" title="The biggest difference" color="blue">
                  SQL requires you to define a schema upfront (like "this column is text, this column is a number"). 
                  MongoDB lets you just start storing data — each document can have its own structure!
                </TipBox>
              </section>

              {/* ── MongoDB Key Features ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Developers Love MongoDB ❤️</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "📄", title: "Document-Oriented", desc: "Store data as JSON documents — works naturally with JavaScript/Node.js", border: "border-blue-400" },
                    { emoji: "📏", title: "Schema-less", desc: "No fixed schema — documents in the same collection can have different fields", border: "border-green-500" },
                    { emoji: "🚀", title: "Scalable", desc: "Horizontal scaling through sharding — grows with your application", border: "border-yellow-400" },
                    { emoji: "⚡", title: "High Performance", desc: "Embedded documents and indexing for lightning-fast queries", border: "border-red-400" },
                    { emoji: "🔍", title: "Rich Queries", desc: "Powerful query language with over 50+ operators", border: "border-purple-400" },
                    { emoji: "🏠", title: "Aggregation Pipeline", desc: "Process and transform data in stages like a data processing factory", border: "border-orange-400" },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-4 sm:p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-2xl sm:text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-sm sm:text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Understanding MongoDB Structure ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Understanding MongoDB Structure 🏗️</SectionHeading>
                
                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
                  <p>
                    MongoDB organizes data in a hierarchy: <strong>Database → Collection → Document</strong>
                  </p>
                </div>

                {/* Visual structure */}
                <div className="bg-gray-800 rounded-lg p-4 sm:p-6 mb-6 overflow-x-auto">
                  <pre className="text-green-400 text-xs sm:text-sm font-mono">
{`Database: "myEcommerceApp"
│
├── Collection: "users"
│   ├── Document 1: { _id: ObjectId("..."), name: "Alice", email: "alice@email.com", age: 28 }
│   ├── Document 2: { _id: ObjectId("..."), name: "Bob", email: "bob@email.com", city: "Paris" }
│   └── Document 3: { _id: ObjectId("..."), name: "Charlie", email: "charlie@email.com", orders: 15 }
│
├── Collection: "products"
│   ├── Document 1: { _id: ObjectId("..."), name: "Laptop", price: 999, inStock: true }
│   └── Document 2: { _id: ObjectId("..."), name: "Mouse", price: 29, category: "Electronics" }
│
└── Collection: "orders"
    ├── Document 1: { _id: ObjectId("..."), userId: "...", total: 1028, date: "2024-01-15" }
    └── Document 2: { _id: ObjectId("..."), userId: "...", total: 58, items: ["Mouse", "Keyboard"] }`}
                  </pre>
                </div>

                {/* Terminology */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {[
                    { term: "Database",  def: "A container for collections — like a warehouse.",  color: "bg-blue-50 border-blue-300" },
                    { term: "Collection", def: "A group of related documents — like a filing cabinet.", color: "bg-green-50 border-green-300" },
                    { term: "Document", def: "A single record (JSON object) — like a file in the cabinet.", color: "bg-yellow-50 border-yellow-300" },
                  ].map(({ term, def, color }) => (
                    <div
                      key={term}
                      className={`p-3 sm:p-4 rounded-lg border-l-4 ${color}`}
                    >
                      <p className="font-bold text-gray-900 text-sm mb-1">{term}</p>
                      <p className="text-xs text-gray-600 m-0">{def}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── INSERT Operations ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Insert — Adding Data ➕</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Use <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">insertOne()</code> to add a single document, 
                  or <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">insertMany()</code> to add multiple documents at once.
                </p>

                <CodeBlock id="insertOne" code={codeInsertOne} label="Insert One Document" {...cbp} />
                
                <ExplainTable
                  rows={[
                    { keyword: "db.users", meaning: "Access the 'users' collection in the current database" },
                    { keyword: "insertOne()", meaning: "Method to insert a single document" },
                    { keyword: "{ name: 'Alice', age: 28 }", meaning: "The document to insert (JSON object)" },
                    { keyword: "interests: [...]", meaning: "Arrays can store multiple values" },
                  ]}
                />

                <CodeBlock id="insertMany" code={codeInsertMany} label="Insert Multiple Documents" {...cbp} />

                <TipBox emoji="🔑" title="The _id Field" color="green">
                  MongoDB automatically adds an <code className="bg-gray-200 px-1 rounded">_id</code> field to every document as a unique identifier. 
                  You can provide your own <code className="bg-gray-200 px-1 rounded">_id</code> if you want, but it must be unique in the collection.
                </TipBox>
              </section>

              {/* ── FIND Operations ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Find — Reading Data 🔍</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">find()</code> retrieves documents from a collection. 
                  You can filter results by passing a query object.
                </p>

                <CodeBlock id="findAll" code={codeFindAll} label="Find All Documents" {...cbp} />
                
                <CodeBlock id="findWithFilter" code={codeFindWithFilter} label="Find with Filters" {...cbp} />

                {/* Query Operators */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    🔍 Common Query Operators
                  </div>
                  <table className="w-full text-xs sm:text-sm min-w-[340px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Operator", "Meaning", "Example"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["$eq",  "Equal to",              "{ age: { $eq: 25 } }"   ],
                        ["$gt",  "Greater than",          "{ age: { $gt: 25 } }"    ],
                        ["$lt",  "Less than",             "{ age: { $lt: 25 } }"    ],
                        ["$gte", "Greater than or equal", "{ age: { $gte: 25 } }"   ],
                        ["$in",  "Matches any in array",  "{ city: { $in: ['Berlin', 'Paris'] } }"],
                        ["$regex","Pattern match",        "{ name: { $regex: /^A/ } }"],
                      ].map(([op, meaning, ex]) => (
                        <tr key={op} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold" style={{ color: ACCENT }}>{op}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{meaning}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-600">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <CodeBlock id="findOne" code={codeFindOne} label="Find One Document" {...cbp} />

                <TipBox emoji="💡" title="Pro tip" color="blue">
                  Use <code className="bg-gray-200 px-1 rounded">.pretty()</code> at the end of your find queries to format the output for better readability!
                </TipBox>
              </section>

              {/* ── UPDATE Operations ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Update — Modifying Data ✏️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">updateOne()</code> updates the first matching document, 
                  while <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">updateMany()</code> updates all matching documents.
                  Use the <code className="bg-gray-200 px-1 rounded">$set</code> operator to specify which fields to change.
                </p>

                <CodeBlock id="updateOne" code={codeUpdateOne} label="Update One Document" {...cbp} />
                
                <ExplainTable
                  rows={[
                    { keyword: "updateOne()", meaning: "Updates the first document matching the filter" },
                    { keyword: "{ name: 'Alice' }", meaning: "Filter — finds documents where name equals 'Alice'" },
                    { keyword: "$set", meaning: "Update operator — sets the value of a field" },
                    { keyword: "{ age: 29 }", meaning: "The new value to set" },
                  ]}
                />

                <CodeBlock id="updateMany" code={codeUpdateMany} label="Update Many Documents" {...cbp} />

                {/* Update Operators */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    ✏️ Common Update Operators
                  </div>
                  <table className="w-full text-xs sm:text-sm min-w-[340px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Operator", "Meaning", "Example"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["$set",   "Set a field's value",          "{ $set: { age: 30 } }" ],
                        ["$unset", "Remove a field",               "{ $unset: { tempField: '' } }" ],
                        ["$inc",   "Increment a number field",     "{ $inc: { age: 1 } }" ],
                        ["$push",  "Add to an array",              "{ $push: { interests: 'gaming' } }" ],
                        ["$pull",  "Remove from an array",         "{ $pull: { interests: 'old hobby' } }" ],
                      ].map(([op, meaning, ex]) => (
                        <tr key={op} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold" style={{ color: ACCENT }}>{op}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{meaning}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-600">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <TipBox emoji="⚠️" title="Important Warning" color="red">
                  Always include a filter condition in your update operations. Without a filter, MongoDB will update the first document it finds — which might not be what you intended!
                </TipBox>
              </section>

              {/* ── DELETE Operations ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Delete — Removing Data 🗑️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">deleteOne()</code> removes the first matching document, 
                  while <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">deleteMany()</code> removes all matching documents.
                </p>

                <CodeBlock id="deleteOne" code={codeDeleteOne} label="Delete One Document" {...cbp} />
                <CodeBlock id="deleteMany" code={codeDeleteMany} label="Delete Many Documents" {...cbp} />

                <TipBox emoji="⚠️" title="Critical Warning" color="red">
                  Running <code className="bg-gray-200 px-1 rounded">deleteMany({  })</code> with an empty filter will delete <strong>ALL DOCUMENTS</strong> in the collection — permanently! Always double-check your filter before executing a delete operation.
                </TipBox>
              </section>

              {/* ── Sorting ─────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Sort — Organizing Your Results 🔤</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Use <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">sort()</code> to order your query results. 
                  Use <code className="bg-gray-200 px-1 rounded">1</code> for ascending order, and <code className="bg-gray-200 px-1 rounded">-1</code> for descending.
                </p>

                <CodeBlock id="sort" code={codeSort} label="Sorting Examples" {...cbp} />

                <TipBox emoji="⚡" title="Performance tip" color="green">
                  Sorting large collections can be slow. Create an <strong>index</strong> on the fields you frequently sort by to dramatically improve performance!
                </TipBox>
              </section>

              {/* ── Aggregation Pipeline ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Aggregation Pipeline — Advanced Data Processing 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  The <strong className="text-gray-900">aggregation pipeline</strong> is MongoDB's powerful data processing framework. 
                  It works like an assembly line: documents pass through multiple stages, each transforming the data in some way.
                </p>

                <CodeBlock id="aggregation" code={codeAggregation} label="Aggregation Examples" {...cbp} />

                {/* Aggregation Stages */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    🔧 Common Aggregation Stages
                  </div>
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Stage</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Purpose</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["$match", "Filter documents", "{ $match: { age: { $gt: 25 } } }"],
                        ["$group", "Group by a field", "{ $group: { _id: '$city', count: { $sum: 1 } } }"],
                        ["$sort", "Sort documents", "{ $sort: { age: -1 } }"],
                        ["$limit", "Limit results", "{ $limit: 10 }"],
                        ["$project", "Select specific fields", "{ $project: { name: 1, age: 1 } }"],
                      ].map(([stage, purpose, ex]) => (
                        <tr key={stage} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-mono font-bold text-xs" style={{ color: ACCENT }}>{stage}</td>
                          <td className="px-4 py-3 text-gray-700">{purpose}</td>
                          <td className="px-4 py-3 font-mono text-xs text-gray-500">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <TipBox emoji="🏭" title="Think of it like a factory" color="blue">
                  Imagine an assembly line where each station (stage) does one specific job: filter → sort → group → project. 
                  The output of each stage becomes the input for the next!
                </TipBox>
              </section>

              {/* ── Popular MongoDB Tools ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Popular MongoDB Tools 🛠️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Here are some tools that make working with MongoDB easier:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "MongoDB Compass", tag: "GUI", desc: "Official graphical interface to explore and manipulate your data visually.", border: "border-green-400" },
                    { name: "MongoDB Atlas", tag: "Cloud", desc: "Cloud-based MongoDB service with automatic backups and scaling.", border: "border-blue-400" },
                    { name: "Mongoose", tag: "ODM", desc: "Node.js library that adds schema validation and modeling to MongoDB.", border: "border-yellow-400" },
                    { name: "Studio 3T", tag: "IDE", desc: "Powerful IDE with SQL query support for MongoDB.", border: "border-purple-400" },
                    { name: "Robo 3T", tag: "Free", desc: "Lightweight, open-source GUI for MongoDB (formerly Robomongo).", border: "border-orange-400" },
                    { name: "Mongo Shell", tag: "CLI", desc: "Built-in command-line interface for direct database interaction.", border: "border-gray-400" },
                  ].map(({ name, tag, desc, border }) => (
                    <div
                      key={name}
                      className={`flex items-start gap-3 p-3 sm:p-4 rounded-lg border-l-4 ${border} bg-gray-50 hover:bg-white hover:shadow-sm transition-all`}
                    >
                      <div className="shrink-0 mt-0.5">
                        <span
                          className="px-2 py-0.5 rounded text-xs font-bold text-white whitespace-nowrap"
                          style={{ backgroundColor: ACCENT }}
                        >
                          {tag}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm mb-0.5">{name}</p>
                        <p className="text-xs text-gray-600 m-0">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <TipBox emoji="🟢" title="Best for beginners" color="green">
                  Start with <strong>MongoDB Compass</strong> — it's free, visual, and helps you understand your data without writing commands. 
                  Once you're comfortable, learning the MongoDB shell commands will make you more productive!
                </TipBox>
              </section>

              {/* ── MongoDB Cheatsheet ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Command", "What it does", "Quick example"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["insertOne()", "Insert one document", "db.users.insertOne({ name: 'Alice' })"],
                        ["insertMany()", "Insert multiple documents", "db.users.insertMany([{}, {}])"],
                        ["find()", "Find documents", "db.users.find({ age: { $gt: 18 } })"],
                        ["findOne()", "Find one document", "db.users.findOne({ name: 'Alice' })"],
                        ["updateOne()", "Update one document", "db.users.updateOne({ name: 'Alice' }, { $set: { age: 30 } })"],
                        ["updateMany()", "Update multiple documents", "db.users.updateMany({}, { $set: { active: true } })"],
                        ["deleteOne()", "Delete one document", "db.users.deleteOne({ name: 'Bob' })"],
                        ["deleteMany()", "Delete multiple documents", "db.users.deleteMany({ age: { $lt: 18 } })"],
                        ["sort()", "Sort results", "db.users.find().sort({ age: -1 })"],
                        ["limit()", "Limit results", "db.users.find().limit(5)"],
                        ["aggregate()", "Aggregation pipeline", "db.users.aggregate([{ $group: { _id: '$city' } }])"],
                        ["createIndex()", "Create an index", "db.users.createIndex({ email: 1 })"],
                      ].map(([cmd, what, ex]) => (
                        <tr key={cmd} className="bg-white hover:bg-gray-50">
                          <td
                            className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs whitespace-nowrap"
                            style={{ color: ACCENT }}
                          >
                            {cmd}
                          </td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs sm:text-sm">{what}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-500 whitespace-nowrap hidden sm:table-cell">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-4 sm:p-6"
                  style={{ backgroundColor: "#e8f5e9", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "MongoDB was founded in 2007 by the team behind DoubleClick (later sold to Google).",
                      "The company was originally called '10gen' before being renamed to MongoDB Inc. in 2013.",
                      "MongoDB uses BSON (Binary JSON) format internally, which supports more data types than regular JSON.",
                      "Many Fortune 500 companies use MongoDB, including Adobe, eBay, Forbes, and SEGA.",
                      "MongoDB has been downloaded over 100 million times since its release!",
                      "The maximum document size in MongoDB is 16MB — perfect for most real-world data.",
                      "MongoDB supports geospatial queries — you can find all restaurants within 1km of your location!",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span className="mr-2 font-bold shrink-0" style={{ color: ACCENT }}>✓</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ── Bottom Navigation ────────────────────────────────────────── */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  MongoDB HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Getting Started
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Try MongoDB Playground
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Write and run MongoDB queries in your browser — no installation required. Perfect for learning!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open MongoDB Playground
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      MongoDB Interview Prep
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your MongoDB interview with common questions and clear, beginner-friendly answers.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Interview Preparation
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

            </article>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MongoDBIntroPage;