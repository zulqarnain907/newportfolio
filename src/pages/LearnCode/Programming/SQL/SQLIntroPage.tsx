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
const ACCENT = "#e38c00"; // SQL / Oracle-ish warm orange

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "SQL Tutorial",
    items: [
      "SQL HOME",
      "SQL Introduction",
      "SQL Syntax",
      "SQL SELECT",
      "SQL SELECT DISTINCT",
      "SQL WHERE",
      "SQL ORDER BY",
      "SQL AND",
      "SQL OR",
      "SQL NOT",
      "SQL INSERT INTO",
      "SQL NULL Values",
      "SQL UPDATE",
      "SQL DELETE",
      "SQL SELECT TOP",
      "SQL MIN and MAX",
      "SQL COUNT",
      "SQL SUM",
      "SQL AVG",
      "SQL LIKE",
      "SQL Wildcards",
      "SQL IN",
      "SQL BETWEEN",
      "SQL Aliases",
      "SQL Joins",
      "SQL INNER JOIN",
      "SQL LEFT JOIN",
      "SQL RIGHT JOIN",
      "SQL FULL JOIN",
      "SQL Self Join",
      "SQL UNION",
      "SQL GROUP BY",
      "SQL HAVING",
      "SQL EXISTS",
      "SQL ANY, ALL",
      "SQL SELECT INTO",
      "SQL INSERT INTO SELECT",
      "SQL CASE",
      "SQL NULL Functions",
      "SQL Stored Procedures",
      "SQL Comments",
      "SQL Operators",
    ],
  },
  {
    title: "SQL Database",
    items: [
      "SQL Create DB",
      "SQL Drop DB",
      "SQL Backup DB",
      "SQL Create Table",
      "SQL Drop Table",
      "SQL Alter Table",
      "SQL Constraints",
      "SQL NOT NULL",
      "SQL UNIQUE",
      "SQL PRIMARY KEY",
      "SQL FOREIGN KEY",
      "SQL CHECK",
      "SQL DEFAULT",
      "SQL Index",
      "SQL Auto Increment",
      "SQL Dates",
      "SQL Views",
    ],
  },
  {
    title: "SQL References",
    items: [
      "SQL Keywords",
      "MySQL Functions",
      "SQL Server Functions",
      "MS Access Functions",
      "SQL Quick Ref",
    ],
  },
  {
    title: "SQL Examples",
    items: [
      "SQL Examples",
      "SQL Editor",
      "SQL Quiz",
      "SQL Exercises",
      "SQL Certificate",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeSelect = `-- Get all columns from the Customers table
SELECT * FROM Customers;

-- Get only the Name and City columns
SELECT Name, City FROM Customers;`;

const codeWhere = `-- Find all customers who live in Germany
SELECT * FROM Customers
WHERE Country = 'Germany';

-- Find customers with more than 10 orders
SELECT * FROM Customers
WHERE TotalOrders > 10;`;

const codeInsert = `-- Add a new customer to the table
INSERT INTO Customers (Name, City, Country)
VALUES ('Alice', 'Berlin', 'Germany');`;

const codeUpdate = `-- Change Alice's city to Munich
UPDATE Customers
SET City = 'Munich'
WHERE Name = 'Alice';

-- ⚠️ WARNING: Without WHERE, ALL rows get updated!
-- UPDATE Customers SET City = 'Munich';  ← updates EVERYONE`;

const codeDelete = `-- Delete Alice from the table
DELETE FROM Customers
WHERE Name = 'Alice';

-- ⚠️ WARNING: Without WHERE, ALL rows get deleted!
-- DELETE FROM Customers;  ← deletes EVERYTHING`;

const codeJoin = `-- Show orders with the customer name
-- (combining two tables: Orders + Customers)

SELECT Orders.OrderID, Customers.Name, Orders.Amount
FROM Orders
INNER JOIN Customers
ON Orders.CustomerID = Customers.CustomerID;`;

const codeOrderBy = `-- Sort customers A → Z by name
SELECT * FROM Customers
ORDER BY Name ASC;

-- Sort customers Z → A by name
SELECT * FROM Customers
ORDER BY Name DESC;`;

const codeAggregate = `-- Count how many customers we have
SELECT COUNT(*) FROM Customers;

-- Find the highest order amount
SELECT MAX(Amount) FROM Orders;

-- Calculate total sales
SELECT SUM(Amount) FROM Orders;

-- Calculate average order value
SELECT AVG(Amount) FROM Orders;`;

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
        🔍 What each keyword means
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

// ─── Page ─────────────────────────────────────────────────────────────────────
const SQLIntroPage = () => {
  const [activeItem, setActiveItem] = useState("SQL Introduction");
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
          title="SQL Tutorial"
          icon={<Database className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#e38c00]"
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
              <span>SQL</span>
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
                SQL HOME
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
                SQL Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Learn how to talk to databases — in plain English!
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Every SQL command is explained in simple words with easy
                    examples. No prior database knowledge is required. If you
                    have ever used Microsoft Excel or Google Sheets, you already
                    understand the basic idea behind SQL!
                  </p>
                </div>
              </div>

              {/* ── What is SQL ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is SQL? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">SQL</strong> stands for{" "}
                    <strong className="text-gray-900">
                      Structured Query Language
                    </strong>
                    . It is the standard language for working with{" "}
                    <strong className="text-gray-900">databases</strong>.
                  </p>
                  <p>
                    A <strong className="text-gray-900">database</strong> is
                    simply a place where data is stored in an organised way —
                    like a big, smart spreadsheet. SQL lets you{" "}
                    <strong className="text-gray-900">
                      ask questions about the data
                    </strong>
                    , add new data, change existing data, and delete data you no
                    longer need.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏪</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Imagine a supermarket's stock database. SQL lets you ask:
                    "How many bottles of milk do we have?" or "Show me all
                    products that cost less than $5." Instead of scrolling
                    through thousands of rows manually, SQL finds the answer in
                    milliseconds.
                  </p>
                </div>
              </section>

              {/* ── What can SQL do ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What Can SQL Do? 🚀</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "🔍", title: "Read Data",     desc: "Fetch and filter records from a database table.",       border: "border-blue-400" },
                    { emoji: "➕", title: "Add Data",      desc: "Insert new rows into a table.",                         border: "border-green-500" },
                    { emoji: "✏️", title: "Update Data",   desc: "Change existing values in one or many rows.",           border: "border-yellow-400" },
                    { emoji: "🗑️", title: "Delete Data",   desc: "Remove rows you no longer need.",                      border: "border-red-400" },
                    { emoji: "🏗️", title: "Create Tables", desc: "Design new tables to store your data.",                 border: "border-purple-400" },
                    { emoji: "🔗", title: "Join Tables",   desc: "Combine data from multiple tables in one result.",      border: "border-orange-400" },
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

              {/* ── RDBMS concept ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Databases &amp; Tables 📋</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  SQL works with{" "}
                  <strong className="text-gray-900">
                    relational databases
                  </strong>
                  . Data is stored in{" "}
                  <strong className="text-gray-900">tables</strong> — just like
                  a spreadsheet with rows and columns.
                </p>

                {/* Sample table */}
                <div className="mb-3">
                  <p className="text-xs sm:text-sm font-bold text-gray-700 mb-2">
                    📊 Example: The <code className="bg-gray-200 px-1 rounded">Customers</code> table
                  </p>
                </div>
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["CustomerID", "Name", "City", "Country", "TotalOrders"].map((h) => (
                          <th
                            key={h}
                            className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900 whitespace-nowrap"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        [1, "Alice",   "Berlin",    "Germany", 14],
                        [2, "Bob",     "Paris",     "France",   8],
                        [3, "Charlie", "London",    "UK",      21],
                        [4, "Diana",   "Madrid",    "Spain",    5],
                        [5, "Ethan",   "Berlin",    "Germany",  3],
                      ].map((row) => (
                        <tr key={row[0]} className="bg-white hover:bg-gray-50">
                          {row.map((cell, i) => (
                            <td
                              key={i}
                              className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 whitespace-nowrap"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Terminology */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {[
                    { term: "Table",  def: 'Like a spreadsheet sheet — e.g. "Customers".',  color: "bg-blue-50 border-blue-300" },
                    { term: "Row",    def: "One record — e.g. Alice's data.",                color: "bg-green-50 border-green-300" },
                    { term: "Column", def: 'One field — e.g. "City" or "Country".',         color: "bg-yellow-50 border-yellow-300" },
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

                <TipBox emoji="💡" title="Quick tip" color="blue">
                  A database can have many tables. For example, a shopping app
                  might have a <code className="bg-gray-200 px-1 rounded">Customers</code> table,
                  an <code className="bg-gray-200 px-1 rounded">Orders</code> table, and a{" "}
                  <code className="bg-gray-200 px-1 rounded">Products</code> table — all linked
                  together with SQL.
                </TipBox>
              </section>

              {/* ── SELECT ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>SELECT — Read Data 🔍</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    SELECT
                  </code>{" "}
                  is the most-used SQL command. It fetches data from a table.
                  Think of it as asking a question: "Show me this data."
                </p>

                <CodeBlock id="select" code={codeSelect} label="SELECT Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "SELECT",   meaning: "Choose what columns to show."                    },
                    { keyword: "*",        meaning: "A wildcard meaning ALL columns."                 },
                    { keyword: "FROM",     meaning: "Tell SQL which table to look in."                },
                    { keyword: "Customers",meaning: "The name of the table we want to read from."     },
                  ]}
                />
              </section>

              {/* ── WHERE ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>WHERE — Filter Results 🎯</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    WHERE
                  </code>{" "}
                  adds a condition — like a filter. SQL only returns rows that
                  match your condition. Think of it like: "Show me data,{" "}
                  <em>but only</em> the rows where…"
                </p>

                <CodeBlock id="where" code={codeWhere} label="WHERE Example" {...cbp} />

                {/* Operators table */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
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
                        ["=",    "Equal to",              "Country = 'Germany'"   ],
                        ["<>",   "Not equal to",          "Country <> 'France'"   ],
                        [">",    "Greater than",          "TotalOrders > 10"      ],
                        ["<",    "Less than",             "TotalOrders < 5"       ],
                        [">=",   "Greater than or equal", "TotalOrders >= 10"     ],
                        ["LIKE", "Pattern match",         "Name LIKE 'A%'"        ],
                        ["IN",   "Matches a list",        "Country IN ('UK','DE')"],
                      ].map(([op, meaning, ex]) => (
                        <tr key={op} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold" style={{ color: ACCENT }}>{op}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{meaning}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-600 whitespace-nowrap">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── ORDER BY ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>ORDER BY — Sort Results 🔤</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    ORDER BY
                  </code>{" "}
                  sorts your results. Use{" "}
                  <code className="bg-gray-200 px-1 rounded text-sm">ASC</code>{" "}
                  for A→Z (ascending) or{" "}
                  <code className="bg-gray-200 px-1 rounded text-sm">DESC</code>{" "}
                  for Z→A (descending).
                </p>
                <CodeBlock id="orderby" code={codeOrderBy} label="ORDER BY Example" {...cbp} />
              </section>

              {/* ── INSERT ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>INSERT INTO — Add New Data ➕</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    INSERT INTO
                  </code>{" "}
                  adds a brand-new row to a table. You tell SQL which columns
                  to fill, then provide the values in the same order.
                </p>

                <CodeBlock id="insert" code={codeInsert} label="INSERT INTO Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "INSERT INTO Customers", meaning: "We want to add a new row to the Customers table."          },
                    { keyword: "(Name, City, Country)",  meaning: "These are the columns we are filling in."                  },
                    { keyword: "VALUES",                 meaning: "The keyword that introduces the values we want to insert." },
                    { keyword: "('Alice', 'Berlin', ...)",meaning: "The actual values — must match the column order above."   },
                  ]}
                />
              </section>

              {/* ── UPDATE ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>UPDATE — Change Existing Data ✏️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    UPDATE
                  </code>{" "}
                  changes data that is already in a table. You choose which rows
                  to change using{" "}
                  <code className="bg-gray-200 px-1 rounded text-sm">WHERE</code>
                  .
                </p>

                <CodeBlock id="update" code={codeUpdate} label="UPDATE Example" {...cbp} />

                <TipBox emoji="⚠️" title="Important Warning" color="red">
                  Always use a{" "}
                  <code className="bg-gray-200 px-1 rounded">WHERE</code> clause
                  with UPDATE. Without it, SQL will update{" "}
                  <strong>every single row</strong> in the table — which is
                  almost never what you want!
                </TipBox>
              </section>

              {/* ── DELETE ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>DELETE — Remove Data 🗑️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    DELETE
                  </code>{" "}
                  removes rows from a table. Just like UPDATE, always add a{" "}
                  <code className="bg-gray-200 px-1 rounded text-sm">WHERE</code>{" "}
                  condition unless you really want to wipe everything.
                </p>

                <CodeBlock id="delete" code={codeDelete} label="DELETE Example" {...cbp} />

                <TipBox emoji="⚠️" title="Important Warning" color="red">
                  A DELETE without WHERE deletes{" "}
                  <strong>all rows</strong> in the table permanently. There is
                  no Ctrl+Z in SQL! Always double-check your WHERE clause first.
                </TipBox>
              </section>

              {/* ── JOIN ────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>JOIN — Combine Two Tables 🔗</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Sometimes the data you need is split across two tables. A{" "}
                  <strong className="text-gray-900">JOIN</strong> lets you
                  combine them into one result using a shared column (called a{" "}
                  <strong className="text-gray-900">key</strong>).
                </p>

                {/* Join types */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {[
                    { name: "INNER JOIN", desc: "Returns only rows that have a match in BOTH tables.",               color: "bg-blue-50 border-blue-400" },
                    { name: "LEFT JOIN",  desc: "Returns ALL rows from the left table + matching rows from right.",  color: "bg-green-50 border-green-400" },
                    { name: "RIGHT JOIN", desc: "Returns ALL rows from the right table + matching rows from left.",  color: "bg-yellow-50 border-yellow-400" },
                    { name: "FULL JOIN",  desc: "Returns ALL rows from both tables, matched where possible.",        color: "bg-purple-50 border-purple-400" },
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

                <CodeBlock id="join" code={codeJoin} label="INNER JOIN Example" {...cbp} />

                <TipBox emoji="💡" title="Think of it like this" color="blue">
                  Imagine you have a list of Orders (with a CustomerID) and a
                  list of Customers (with their name). A JOIN matches each
                  order to the right customer — like connecting puzzle pieces.
                </TipBox>
              </section>

              {/* ── Aggregate Functions ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Aggregate Functions — Maths on Data 🔢</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  SQL can calculate totals, counts, averages, and more using
                  built-in{" "}
                  <strong className="text-gray-900">aggregate functions</strong>.
                  These are super useful for reports and dashboards.
                </p>

                <CodeBlock id="agg" code={codeAggregate} label="Aggregate Function Examples" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[320px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Function", "What it does", "Example result"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["COUNT()", "Counts the number of rows",         "5 customers"        ],
                        ["SUM()",   "Adds up all values in a column",    "$4,230 total sales"  ],
                        ["AVG()",   "Calculates the average value",      "$84.60 per order"    ],
                        ["MAX()",   "Finds the largest value",           "$320 (biggest order)"],
                        ["MIN()",   "Finds the smallest value",          "$5 (smallest order)" ],
                      ].map(([fn, what, ex]) => (
                        <tr key={fn} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs" style={{ color: ACCENT }}>{fn}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{what}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Popular SQL Databases ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Popular SQL Databases 🗄️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  SQL is a language — but you still need a{" "}
                  <strong className="text-gray-900">database system</strong> to
                  store your data. Here are the most popular ones:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "MySQL",      tag: "Free",       desc: "The most popular open-source database. Used by WordPress, Facebook, YouTube.",              border: "border-blue-400"   },
                    { name: "PostgreSQL", tag: "Free",       desc: "Powerful open-source database. Great for complex queries and large datasets.",              border: "border-indigo-400" },
                    { name: "SQLite",     tag: "Free",       desc: "Lightweight database stored in a single file. Perfect for learning and small apps.",        border: "border-green-400"  },
                    { name: "SQL Server", tag: "Microsoft",  desc: "Microsoft's enterprise database. Common in corporate and Windows environments.",            border: "border-gray-400"   },
                    { name: "Oracle DB",  tag: "Enterprise", desc: "Industry-standard database used by banks and large corporations.",                          border: "border-red-400"    },
                    { name: "MariaDB",    tag: "Free",       desc: "A community-maintained fork of MySQL. Fully compatible with MySQL syntax.",                 border: "border-yellow-400" },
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
                  Start with <strong>SQLite</strong> — it requires zero setup,
                  works on any computer, and uses the exact same SQL syntax as
                  all the others. Once you are comfortable, moving to MySQL or
                  PostgreSQL is easy.
                </TipBox>
              </section>

              {/* ── SQL Cheatsheet ──────────────────────────────────────────── */}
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
                        ["SELECT",      "Read data",            "SELECT * FROM Users"               ],
                        ["WHERE",       "Filter rows",          "WHERE Age > 18"                    ],
                        ["ORDER BY",    "Sort results",         "ORDER BY Name ASC"                 ],
                        ["INSERT INTO", "Add new row",          "INSERT INTO ... VALUES ..."         ],
                        ["UPDATE",      "Edit existing data",   "UPDATE ... SET ... WHERE ..."       ],
                        ["DELETE",      "Remove rows",          "DELETE FROM ... WHERE ..."          ],
                        ["JOIN",        "Combine tables",       "INNER JOIN ... ON ..."              ],
                        ["GROUP BY",    "Group rows together",  "GROUP BY Country"                  ],
                        ["COUNT()",     "Count rows",           "SELECT COUNT(*) FROM Orders"        ],
                        ["SUM()",       "Add up values",        "SELECT SUM(Amount) FROM Orders"     ],
                        ["LIKE",        "Pattern search",       "WHERE Name LIKE 'A%'"              ],
                        ["DISTINCT",    "Remove duplicates",    "SELECT DISTINCT Country FROM ..."   ],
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
                  style={{ backgroundColor: "#fff8ee", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "SQL was developed at IBM in the early 1970s by Donald Chamberlin and Raymond Boyce.",
                      "SQL became an ANSI standard in 1986 — making it one of the oldest programming standards still in widespread use.",
                      "Almost every major app you use daily (Instagram, Spotify, Amazon) stores its data in SQL databases.",
                      "SQL is consistently ranked as one of the top 3 most in-demand skills for data jobs worldwide.",
                      "SQL statements are not case-sensitive — SELECT, select, and Select all work the same way.",
                      "A single SQL query can process millions of rows and return results in under a second.",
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
                  SQL HOME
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
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Practice in the SQL Editor
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Write and run real SQL queries in your browser — no setup
                    needed. Perfect for beginners!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open SQL Editor
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      SQL Interview Preparation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your next SQL interview with common questions
                    and clear, beginner-friendly answers.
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

export default SQLIntroPage;