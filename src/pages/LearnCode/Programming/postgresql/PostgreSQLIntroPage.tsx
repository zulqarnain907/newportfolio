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

// ─── Accent colour — PostgreSQL's iconic blue ─────────────────────────────────
const ACCENT = "#336791";
const ACCENT_LIGHT = "#eef4fb";

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "PostgreSQL Tutorial",
    items: [
      "PostgreSQL HOME",
      "PostgreSQL Introduction",
      "PostgreSQL Get Started",
      "PostgreSQL Installation",
      "PostgreSQL pgAdmin Setup",
      "PostgreSQL First Database",
      "PostgreSQL Syntax",
      "PostgreSQL Data Types",
      "PostgreSQL CREATE TABLE",
      "PostgreSQL DROP TABLE",
      "PostgreSQL INSERT",
      "PostgreSQL SELECT",
      "PostgreSQL WHERE",
      "PostgreSQL ORDER BY",
      "PostgreSQL LIMIT",
      "PostgreSQL UPDATE",
      "PostgreSQL DELETE",
      "PostgreSQL NULL Values",
    ],
  },
  {
    title: "PostgreSQL Filters",
    items: [
      "PostgreSQL AND",
      "PostgreSQL OR",
      "PostgreSQL NOT",
      "PostgreSQL LIKE",
      "PostgreSQL ILIKE",
      "PostgreSQL IN",
      "PostgreSQL BETWEEN",
      "PostgreSQL EXISTS",
      "PostgreSQL DISTINCT",
      "PostgreSQL Aliases",
    ],
  },
  {
    title: "PostgreSQL Joins",
    items: [
      "PostgreSQL Joins Overview",
      "PostgreSQL INNER JOIN",
      "PostgreSQL LEFT JOIN",
      "PostgreSQL RIGHT JOIN",
      "PostgreSQL FULL JOIN",
      "PostgreSQL CROSS JOIN",
      "PostgreSQL Self Join",
      "PostgreSQL UNION",
    ],
  },
  {
    title: "PostgreSQL Aggregates",
    items: [
      "PostgreSQL GROUP BY",
      "PostgreSQL HAVING",
      "PostgreSQL COUNT",
      "PostgreSQL SUM",
      "PostgreSQL AVG",
      "PostgreSQL MIN & MAX",
      "PostgreSQL ARRAY_AGG",
      "PostgreSQL STRING_AGG",
    ],
  },
  {
    title: "PostgreSQL Advanced",
    items: [
      "PostgreSQL Subqueries",
      "PostgreSQL CTEs (WITH)",
      "PostgreSQL Window Functions",
      "PostgreSQL CASE",
      "PostgreSQL COALESCE",
      "PostgreSQL NULLIF",
      "PostgreSQL CAST",
      "PostgreSQL COPY",
      "PostgreSQL Transactions",
      "PostgreSQL Indexes",
      "PostgreSQL Views",
      "PostgreSQL Stored Procedures",
      "PostgreSQL Triggers",
      "PostgreSQL Sequences",
      "PostgreSQL JSONB",
      "PostgreSQL Array Type",
      "PostgreSQL Full Text Search",
    ],
  },
  {
    title: "PostgreSQL Security",
    items: [
      "PostgreSQL Roles",
      "PostgreSQL GRANT & REVOKE",
      "PostgreSQL Row-Level Security",
      "PostgreSQL SSL Setup",
      "PostgreSQL pg_hba.conf",
    ],
  },
  {
    title: "PostgreSQL with Code",
    items: [
      "PostgreSQL with Python",
      "PostgreSQL with Node.js",
      "PostgreSQL with Java",
      "PostgreSQL with Django",
      "PostgreSQL with Prisma",
      "PostgreSQL with SQLAlchemy",
    ],
  },
  {
    title: "PostgreSQL Deployment",
    items: [
      "Deploy on Linux",
      "Deploy on Docker",
      "Deploy on AWS RDS",
      "Deploy on Supabase",
      "Deploy on Neon",
      "PostgreSQL Backup & Restore",
      "PostgreSQL Replication",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeInstall = `-- On Ubuntu / Debian Linux
sudo apt update
sudo apt install postgresql postgresql-contrib

-- On macOS (with Homebrew)
brew install postgresql@16
brew services start postgresql@16

-- On Windows
-- Download the installer from: https://www.postgresql.org/download/windows/`;

const codeConnect = `-- Connect to PostgreSQL using the terminal
psql -U postgres

-- Create a new database
CREATE DATABASE myshop;

-- Connect to the new database
\\c myshop

-- Check which database you are using
SELECT current_database();`;

const codeCreateTable = `-- Create a Customers table
-- Each column has a NAME and a DATA TYPE

CREATE TABLE Customers (
  customer_id  SERIAL PRIMARY KEY,  -- auto-incrementing ID
  name         VARCHAR(100) NOT NULL,
  email        VARCHAR(150) UNIQUE NOT NULL,
  city         VARCHAR(100),
  country      VARCHAR(100) DEFAULT 'Unknown',
  created_at   TIMESTAMP DEFAULT NOW()
);`;

const codeInsert = `-- Add one customer
INSERT INTO Customers (name, email, city, country)
VALUES ('Alice', 'alice@example.com', 'Berlin', 'Germany');

-- Add multiple customers at once
INSERT INTO Customers (name, email, city, country)
VALUES
  ('Bob',     'bob@example.com',     'Paris',   'France'),
  ('Charlie', 'charlie@example.com', 'London',  'UK'),
  ('Diana',   'diana@example.com',   'Madrid',  'Spain');`;

const codeSelect = `-- Get all columns from Customers
SELECT * FROM Customers;

-- Get only name and city
SELECT name, city FROM Customers;

-- Get customers from Germany only
SELECT name, city
FROM Customers
WHERE country = 'Germany';

-- Sort results by name A → Z
SELECT * FROM Customers
ORDER BY name ASC;

-- Get only the first 5 rows
SELECT * FROM Customers
LIMIT 5;`;

const codeUpdateDelete = `-- Update Alice's city
UPDATE Customers
SET city = 'Munich'
WHERE name = 'Alice';

-- Delete a customer by ID
DELETE FROM Customers
WHERE customer_id = 4;`;

const codeJoin = `-- Show each order with the customer's name
-- Orders table has a customer_id that links to Customers

SELECT
  o.order_id,
  c.name      AS customer_name,
  o.product,
  o.amount
FROM Orders o
INNER JOIN Customers c
  ON o.customer_id = c.customer_id
ORDER BY o.order_id;`;

const codeAggregate = `-- Count total number of customers
SELECT COUNT(*) AS total_customers
FROM Customers;

-- Count customers per country
SELECT country, COUNT(*) AS total
FROM Customers
GROUP BY country
ORDER BY total DESC;

-- Total sales per customer
SELECT c.name, SUM(o.amount) AS total_spent
FROM Orders o
JOIN Customers c ON o.customer_id = c.customer_id
GROUP BY c.name
HAVING SUM(o.amount) > 100   -- only show customers who spent > $100
ORDER BY total_spent DESC;`;

const codeJsonb = `-- PostgreSQL supports JSONB — storing JSON data in a column!

CREATE TABLE Products (
  product_id  SERIAL PRIMARY KEY,
  name        VARCHAR(100),
  attributes  JSONB   -- stores flexible JSON data
);

-- Insert a product with JSON attributes
INSERT INTO Products (name, attributes)
VALUES (
  'Laptop',
  '{"brand": "Dell", "ram": "16GB", "storage": "512GB SSD"}'
);

-- Query inside the JSON column
SELECT name, attributes->>'brand' AS brand
FROM Products
WHERE attributes->>'ram' = '16GB';`;

const codeCTE = `-- CTE (Common Table Expression) — like a temporary named query
-- Great for breaking complex queries into readable steps

WITH GermanCustomers AS (
  SELECT customer_id, name
  FROM Customers
  WHERE country = 'Germany'
),
TheirOrders AS (
  SELECT gc.name, SUM(o.amount) AS total
  FROM GermanCustomers gc
  JOIN Orders o ON gc.customer_id = o.customer_id
  GROUP BY gc.name
)
SELECT * FROM TheirOrders
ORDER BY total DESC;`;

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl sm:text-2xl font-bold mb-4 flex items-center text-gray-900">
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
      <div className="bg-[#E7E9EB] px-3 sm:px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-xs sm:text-sm font-bold text-gray-900">{label}</span>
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
        <div className="bg-[#E7E9EB] px-3 sm:px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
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
    yellow: { bg: "bg-[#ffffcc]",  border: "border-[#ffeb3b]" },
    blue:   { bg: "bg-[#eef4fb]",  border: "border-[#336791]" },
    green:  { bg: "bg-[#f0f9eb]",  border: "border-[#6db33f]" },
    red:    { bg: "bg-[#fff0f0]",  border: "border-[#e53e3e]" },
  };
  const s = map[color];
  return (
    <div className={`${s.bg} border-l-4 ${s.border} p-4 rounded my-6`}>
      <p className="text-xs sm:text-sm m-0 text-gray-800">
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
      <div className="bg-gray-800 text-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold">
        🔍 What each keyword means
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ keyword, meaning }) => (
          <div
            key={keyword}
            className="flex flex-col sm:flex-row gap-2 px-3 sm:px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start whitespace-nowrap">
              {keyword}
            </code>
            <span className="text-xs sm:text-sm text-gray-600">→ {meaning}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepCard({
  step,
  title,
  desc,
}: {
  step: number;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-[#E7E9EB] rounded-lg border-l-4 border-gray-400">
      <div
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm shrink-0"
        style={{ backgroundColor: ACCENT }}
      >
        {step}
      </div>
      <div>
        <p className="font-bold text-gray-900 mb-0.5 text-sm sm:text-base">{title}</p>
        <p className="text-xs sm:text-sm text-gray-600 m-0">{desc}</p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const PostgreSQLIntroPage = () => {
  const [activeItem, setActiveItem] = useState("PostgreSQL Introduction");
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
          title="PostgreSQL Tutorial"
          icon={<Database className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#336791]"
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
              <span>PostgreSQL</span>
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
                PostgreSQL HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Next Topic
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                PostgreSQL Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                The world's most advanced open-source database — explained simply.
              </p>

              {/* Version badge */}
              <div
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-6 text-white"
                style={{ backgroundColor: ACCENT }}
              >
                <Database className="w-4 h-4" />
                PostgreSQL 16 · Latest Stable Release
              </div>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    We explain every concept in plain English with simple
                    examples. You only need basic knowledge of what a database
                    is — we handle everything else step by step.
                  </p>
                </div>
              </div>

              {/* ── What is PostgreSQL ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is PostgreSQL? 🐘</SectionHeading>
                <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">PostgreSQL</strong>{" "}
                    (pronounced "post-gres-Q-L", also called{" "}
                    <strong className="text-gray-900">Postgres</strong>) is a{" "}
                    <strong className="text-gray-900">
                      free, open-source relational database
                    </strong>{" "}
                    that has been around since 1986 — making it one of the most
                    trusted and battle-tested databases in the world.
                  </p>
                  <p>
                    It stores data in{" "}
                    <strong className="text-gray-900">tables</strong> (like
                    organised spreadsheets) and you use{" "}
                    <strong className="text-gray-900">SQL</strong> to read,
                    add, update, and delete that data.
                  </p>
                  <p>
                    What makes PostgreSQL special is that it goes{" "}
                    <strong className="text-gray-900">
                      beyond basic SQL
                    </strong>{" "}
                    — it supports advanced features like JSON storage, full-text
                    search, geographic data, and custom data types that most
                    other databases do not have.
                  </p>
                </div>

                {/* Analogy */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🐘</span> Why the elephant logo?
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    The PostgreSQL mascot is an elephant named{" "}
                    <strong>Slonik</strong>. Elephants are known for their
                    incredible memory and reliability — qualities that perfectly
                    describe PostgreSQL. Once you put data in, it stays safe and
                    accurate.
                  </p>
                </div>
              </section>

              {/* ── PostgreSQL vs MySQL vs SQLite ───────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>PostgreSQL vs MySQL vs SQLite 🥊</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  These are the three most popular free SQL databases. Here is
                  how they compare in plain language:
                </p>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[400px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Feature", "PostgreSQL 🐘", "MySQL 🐬", "SQLite 🪶"].map(
                          (h) => (
                            <th
                              key={h}
                              className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900 whitespace-nowrap"
                            >
                              {h}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Best for",        "Complex apps, APIs, enterprise",  "Web apps, WordPress",     "Small apps, learning"          ],
                        ["JSONB support",    "✅ Excellent",                    "🟡 Basic",                "❌ No"                         ],
                        ["Full-text search", "✅ Built-in",                    "🟡 Basic",                "❌ Limited"                    ],
                        ["Concurrency",      "✅ Very strong (MVCC)",          "🟡 Good",                 "❌ Limited (file lock)"        ],
                        ["Data integrity",   "✅ Very strict",                 "🟡 Moderate",             "🟡 Basic"                      ],
                        ["Setup needed",     "🟡 Yes (server)",                "🟡 Yes (server)",         "🟢 No (single file)"           ],
                        ["Used by",          "Instagram, Spotify, Apple",      "Facebook (early), Twitter","Mobile apps, prototypes"      ],
                      ].map(([feature, pg, mysql, sqlite]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-gray-900 whitespace-nowrap text-xs sm:text-sm">
                            {feature}
                          </td>
                          <td
                            className="px-3 sm:px-4 py-2 sm:py-3 font-medium text-xs sm:text-sm"
                            style={{ color: ACCENT }}
                          >
                            {pg}
                          </td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm">{mysql}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm">{sqlite}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <TipBox emoji="✅" title="Best choice for production apps" color="green">
                  Choose <strong>PostgreSQL</strong> when building real
                  applications — it is reliable, feature-rich, and handles
                  large amounts of data with ease. Many top companies use it as
                  their primary database.
                </TipBox>
              </section>

              {/* ── Key Features ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Key Features of PostgreSQL ⭐</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "🔒", title: "ACID Compliant",      desc: "Your data is always safe — even if the server crashes mid-operation.",         border: "border-blue-400"   },
                    { emoji: "📦", title: "JSONB Support",        desc: "Store and query JSON data natively — like a NoSQL database inside SQL.",       border: "border-yellow-400" },
                    { emoji: "🔍", title: "Full-Text Search",     desc: "Search through text content quickly without a separate search engine.",        border: "border-green-500"  },
                    { emoji: "🌍", title: "PostGIS Extension",    desc: "Store and query geographic/map data — used in mapping apps.",                  border: "border-purple-400" },
                    { emoji: "🔁", title: "Powerful Joins & CTEs",desc: "Write readable, complex queries using CTEs (WITH clauses).",                   border: "border-orange-400" },
                    { emoji: "🧩", title: "Custom Data Types",    desc: "Create your own data types, operators, and functions.",                        border: "border-red-400"    },
                    { emoji: "⚡", title: "MVCC Concurrency",     desc: "Multiple users can read and write at the same time without conflicts.",        border: "border-indigo-400" },
                    { emoji: "🔗", title: "Foreign Keys",         desc: "Link tables together and enforce data consistency automatically.",              border: "border-teal-400"   },
                    { emoji: "🆓", title: "100% Free & Open Source", desc: "No licence fees, ever. Used freely by individuals and Fortune 500 companies alike.", border: "border-gray-400" },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-4 sm:p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-2xl sm:text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-xs sm:text-sm md:text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-xs text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Installation ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Step 1 — Install PostgreSQL 📦</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Installing PostgreSQL depends on your operating system. Pick
                  the right command below:
                </p>
                <CodeBlock
                  id="install"
                  code={codeInstall}
                  label="Terminal / Command Line"
                  showTryIt={false}
                  {...cbp}
                />
                <TipBox emoji="💡" title="No installation? No problem" color="blue">
                  You can try PostgreSQL for free in the browser using{" "}
                  <strong>Supabase</strong> (supabase.com) or{" "}
                  <strong>Neon</strong> (neon.tech) — no installation needed.
                  Great for learning!
                </TipBox>
              </section>

              {/* ── Connect & Create DB ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Step 2 — Connect &amp; Create a Database 🔌</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  After installing, use the{" "}
                  <code className="bg-gray-200 px-1 sm:px-2 py-0.5 sm:py-1 rounded text-xs sm:text-sm text-gray-900">
                    psql
                  </code>{" "}
                  command-line tool to connect to PostgreSQL and create your
                  first database:
                </p>
                <CodeBlock
                  id="connect"
                  code={codeConnect}
                  label="psql — Connect & Create DB"
                  showTryIt={false}
                  {...cbp}
                />
                <TipBox emoji="💡" title="What is psql?" color="blue">
                  <code className="bg-gray-200 px-1 rounded text-xs">psql</code>{" "}
                  is PostgreSQL's built-in terminal tool — like a chat window
                  with your database. You type SQL commands and it shows you
                  the results instantly.
                </TipBox>
              </section>

              {/* ── CREATE TABLE ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Step 3 — Create a Table 🏗️</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  A <strong className="text-gray-900">table</strong> is where
                  your data lives. You define what columns it has and what type
                  of data each column stores:
                </p>
                <CodeBlock
                  id="create"
                  code={codeCreateTable}
                  label="CREATE TABLE Example"
                  {...cbp}
                />
                <ExplainTable
                  rows={[
                    { keyword: "CREATE TABLE",        meaning: "Create a new, empty table with the given name."                             },
                    { keyword: "SERIAL",              meaning: "Auto-incrementing number — PostgreSQL fills this in automatically (1, 2, 3…)." },
                    { keyword: "PRIMARY KEY",         meaning: "A unique identifier for each row — no two rows can have the same value."      },
                    { keyword: "VARCHAR(100)",        meaning: "Text up to 100 characters long."                                             },
                    { keyword: "NOT NULL",            meaning: "This field is required — the user must provide a value."                     },
                    { keyword: "UNIQUE",              meaning: "No two rows can have the same value in this column."                         },
                    { keyword: "DEFAULT NOW()",       meaning: "If not provided, automatically fill in the current date and time."           },
                  ]}
                />

                {/* Data types table */}
                <p className="text-xs sm:text-sm font-bold text-gray-800 mb-2 mt-6">
                  📊 Common PostgreSQL Data Types
                </p>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[360px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Type", "Stores", "Example"].map((h) => (
                          <th
                            key={h}
                            className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["INTEGER",   "Whole numbers",                    "42, -7, 1000"              ],
                        ["SERIAL",    "Auto-increment integer",            "1, 2, 3, 4…"               ],
                        ["VARCHAR(n)","Text up to n characters",           "'Alice', 'Berlin'"          ],
                        ["TEXT",      "Unlimited-length text",             "Long descriptions, essays"  ],
                        ["BOOLEAN",   "True or False",                     "TRUE, FALSE"               ],
                        ["NUMERIC",   "Exact decimal numbers",             "99.99, 3.14159"             ],
                        ["TIMESTAMP", "Date and time",                     "2024-01-15 10:30:00"        ],
                        ["DATE",      "Date only",                         "2024-01-15"                 ],
                        ["JSONB",     "JSON data (binary, queryable)",     '{"key": "value"}'          ],
                        ["UUID",      "Universally unique identifier",     "a1b2c3d4-…"                ],
                      ].map(([type, stores, ex]) => (
                        <tr key={type} className="bg-white hover:bg-gray-50">
                          <td
                            className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs whitespace-nowrap"
                            style={{ color: ACCENT }}
                          >
                            {type}
                          </td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs sm:text-sm">{stores}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-gray-500 text-xs hidden sm:table-cell whitespace-nowrap">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── INSERT & SELECT ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Step 4 — Add &amp; Read Data 📋</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-2">
                  Now let's put data in and read it back out:
                </p>
                <CodeBlock
                  id="insert"
                  code={codeInsert}
                  label="INSERT — Add Rows"
                  {...cbp}
                />
                <CodeBlock
                  id="select"
                  code={codeSelect}
                  label="SELECT — Read Data"
                  {...cbp}
                />

                {/* Sample result */}
                <p className="text-xs sm:text-sm font-bold text-gray-700 mb-2">
                  📊 What the Customers table looks like after inserting:
                </p>
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-4">
                  <table className="w-full text-xs sm:text-sm min-w-[420px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["customer_id", "name", "email", "city", "country"].map(
                          (h) => (
                            <th
                              key={h}
                              className="text-left px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 whitespace-nowrap"
                            >
                              {h}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        [1, "Alice",   "alice@example.com",   "Berlin", "Germany"],
                        [2, "Bob",     "bob@example.com",     "Paris",  "France" ],
                        [3, "Charlie", "charlie@example.com", "London", "UK"     ],
                        [4, "Diana",   "diana@example.com",   "Madrid", "Spain"  ],
                      ].map((row) => (
                        <tr key={row[0]} className="bg-white hover:bg-gray-50">
                          {row.map((cell, i) => (
                            <td
                              key={i}
                              className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 whitespace-nowrap text-xs sm:text-sm"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── UPDATE & DELETE ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>UPDATE &amp; DELETE — Change or Remove Data ✏️🗑️</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Use{" "}
                  <code className="bg-gray-200 px-1 sm:px-2 py-0.5 sm:py-1 rounded text-xs sm:text-sm text-gray-900">
                    UPDATE
                  </code>{" "}
                  to change data and{" "}
                  <code className="bg-gray-200 px-1 sm:px-2 py-0.5 sm:py-1 rounded text-xs sm:text-sm text-gray-900">
                    DELETE
                  </code>{" "}
                  to remove rows. Always add a{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs sm:text-sm">
                    WHERE
                  </code>{" "}
                  clause — without it, every row gets changed or deleted!
                </p>
                <CodeBlock
                  id="upddel"
                  code={codeUpdateDelete}
                  label="UPDATE & DELETE Examples"
                  {...cbp}
                />
                <TipBox emoji="⚠️" title="Golden Rule" color="red">
                  Always write a{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">WHERE</code>{" "}
                  clause when using UPDATE or DELETE. Without it, you will
                  modify or destroy <strong>every row</strong> in the table —
                  and there is no undo button in PostgreSQL!
                </TipBox>
              </section>

              {/* ── JOINs ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>JOIN — Combine Tables 🔗</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Real apps use many tables. A{" "}
                  <strong className="text-gray-900">JOIN</strong> connects them
                  using a shared column (called a{" "}
                  <strong className="text-gray-900">foreign key</strong>). For
                  example, an Orders table can reference the Customers table
                  using <code className="bg-gray-200 px-1 rounded text-xs sm:text-sm">customer_id</code>:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {[
                    { name: "INNER JOIN", desc: "Only rows that match in BOTH tables.",               color: "bg-blue-50   border-blue-400"   },
                    { name: "LEFT JOIN",  desc: "ALL rows from the left table, matched if possible.", color: "bg-green-50  border-green-400"  },
                    { name: "RIGHT JOIN", desc: "ALL rows from the right table, matched if possible.",color: "bg-yellow-50 border-yellow-400" },
                    { name: "FULL JOIN",  desc: "ALL rows from both tables, matched where possible.", color: "bg-purple-50 border-purple-400" },
                  ].map(({ name, desc, color }) => (
                    <div
                      key={name}
                      className={`p-3 sm:p-4 rounded-lg border-l-4 ${color}`}
                    >
                      <p className="font-bold text-gray-900 font-mono text-xs sm:text-sm mb-1">
                        {name}
                      </p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>

                <CodeBlock
                  id="join"
                  code={codeJoin}
                  label="INNER JOIN Example"
                  {...cbp}
                />
              </section>

              {/* ── Aggregates & GROUP BY ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Aggregate Functions &amp; GROUP BY 📊</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Aggregate functions calculate totals across many rows.{" "}
                  <code className="bg-gray-200 px-1 sm:px-2 py-0.5 rounded text-xs sm:text-sm text-gray-900">
                    GROUP BY
                  </code>{" "}
                  lets you do these calculations{" "}
                  <em>per group</em> — for example, total sales per country:
                </p>
                <CodeBlock
                  id="agg"
                  code={codeAggregate}
                  label="Aggregate & GROUP BY Examples"
                  {...cbp}
                />
                <TipBox emoji="💡" title="HAVING vs WHERE" color="blue">
                  <code className="bg-gray-200 px-1 rounded text-xs">WHERE</code>{" "}
                  filters rows <em>before</em> grouping.{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">HAVING</code>{" "}
                  filters <em>after</em> grouping — so you can filter on the
                  result of an aggregate like{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">SUM()</code>.
                </TipBox>
              </section>

              {/* ── JSONB ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>PostgreSQL Superpower: JSONB 📦</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  One thing that makes PostgreSQL stand out is its{" "}
                  <strong className="text-gray-900">JSONB column type</strong>.
                  It lets you store flexible JSON data right inside a regular
                  table — and then query inside that JSON just like normal
                  columns. No separate NoSQL database needed!
                </p>
                <CodeBlock
                  id="jsonb"
                  code={codeJsonb}
                  label="JSONB Example"
                  {...cbp}
                />
                <TipBox emoji="💡" title="JSONB vs JSON" color="blue">
                  PostgreSQL has both <code className="bg-gray-200 px-1 rounded text-xs">JSON</code>{" "}
                  and <code className="bg-gray-200 px-1 rounded text-xs">JSONB</code>.
                  Always use <strong>JSONB</strong> — it stores data in a
                  binary format that is much faster to query and supports
                  indexing.
                </TipBox>
              </section>

              {/* ── CTEs ────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>CTEs (WITH Queries) — Readable Complex Queries 📖</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  As your queries grow complex, they can become hard to read.{" "}
                  <strong className="text-gray-900">
                    CTEs (Common Table Expressions)
                  </strong>{" "}
                  let you break a big query into named, readable steps — like
                  giving temporary names to intermediate results:
                </p>
                <CodeBlock
                  id="cte"
                  code={codeCTE}
                  label="CTE (WITH) Example"
                  {...cbp}
                />
                <TipBox emoji="💡" title="Think of CTEs like this" color="blue">
                  A CTE is like writing notes before answering a question. You
                  first write "German customers = …", then "their orders = …",
                  and finally use those notes to get your final answer. Much
                  easier to read than one giant query!
                </TipBox>
              </section>

              {/* ── How to use PostgreSQL — Steps ───────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>How to Use PostgreSQL — Step by Step 🪜</SectionHeading>
                <div className="space-y-3">
                  <StepCard step={1} title="Install PostgreSQL"          desc="Download from postgresql.org or use a cloud service like Supabase or Neon." />
                  <StepCard step={2} title="Connect with psql or pgAdmin" desc="Use the terminal (psql) or the visual tool pgAdmin to manage your database." />
                  <StepCard step={3} title="CREATE DATABASE"              desc="Create a new database for your project." />
                  <StepCard step={4} title="CREATE TABLE"                 desc="Design your table — decide what columns you need and their data types." />
                  <StepCard step={5} title="INSERT data"                  desc="Add rows to your table using INSERT INTO." />
                  <StepCard step={6} title="SELECT data"                  desc="Read your data back using SELECT, WHERE, ORDER BY, and LIMIT." />
                  <StepCard step={7} title="Connect to your app"          desc="Use a library like psycopg2 (Python), pg (Node.js), or JDBC (Java) to connect your code." />
                </div>
              </section>

              {/* ── Who uses PostgreSQL ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Who Uses PostgreSQL? 🌍</SectionHeading>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {[
                    { name: "Instagram",  use: "Stores photos & user data"          },
                    { name: "Spotify",    use: "Music metadata & playlists"          },
                    { name: "Apple",      use: "Internal systems & services"         },
                    { name: "Reddit",     use: "Posts, votes & comments"             },
                    { name: "Twitch",     use: "Streaming & chat data"               },
                    { name: "Airbnb",     use: "Listings & booking data"             },
                    { name: "GitHub",     use: "Code repositories & issues"          },
                    { name: "Uber",       use: "Trip & location data (with PostGIS)" },
                  ].map(({ name, use }) => (
                    <div
                      key={name}
                      className="p-3 sm:p-4 rounded-lg border border-gray-200 bg-gray-50 hover:bg-white hover:shadow-sm transition-all text-center"
                    >
                      <p
                        className="font-bold text-xs sm:text-sm mb-1"
                        style={{ color: ACCENT }}
                      >
                        {name}
                      </p>
                      <p className="text-xs text-gray-500 m-0 leading-tight">{use}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-4 sm:p-6"
                  style={{ backgroundColor: ACCENT_LIGHT, borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle
                      className="w-4 h-4 sm:w-5 sm:h-5 mr-2 shrink-0"
                      style={{ color: ACCENT }}
                    />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "PostgreSQL has been in active development for over 35 years — since 1986 at UC Berkeley.",
                      "It is consistently rated the most-loved database by developers in Stack Overflow's annual survey.",
                      "PostgreSQL supports over 30 different programming languages for writing stored procedures.",
                      "The PostGIS extension turns PostgreSQL into a powerful geographic information system (GIS) database.",
                      "PostgreSQL has zero licence fees — it is completely free, even for commercial and enterprise use.",
                      "Supabase, an open-source Firebase alternative built on PostgreSQL, reached $1 billion valuation in 2023.",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span
                          className="mr-2 font-bold shrink-0"
                          style={{ color: ACCENT }}
                        >
                          ✓
                        </span>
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
                  PostgreSQL HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-4 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Play
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        style={{ color: ACCENT }}
                      />
                    </div>
                    <h3 className="font-bold text-sm sm:text-lg text-gray-900">
                      Practice in the PostgreSQL Editor
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Write and run real PostgreSQL queries right in your browser
                    — no installation needed. Perfect for beginners!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open PostgreSQL Editor
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-4 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        style={{ color: ACCENT }}
                      />
                    </div>
                    <h3 className="font-bold text-sm sm:text-lg text-gray-900">
                      PostgreSQL Interview Preparation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your next PostgreSQL interview with curated
                    questions and clear, beginner-friendly answers.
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

export default PostgreSQLIntroPage;