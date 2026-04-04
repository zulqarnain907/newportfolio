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
const ACCENT = "#00758F"; // DBMS Blue (MySQL-inspired)
// const ACCENT_LIGHT = "#4B9BB3";

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "DBMS Tutorial",
    items: [
      "DBMS HOME",
      "DBMS Introduction",
      "DBMS Architecture",
      "DBMS Data Models",
      "DBMS Schema",
      "DBMS Languages",
      "DBMS Users",
      "DBMS Advantages",
      "DBMS Disadvantages",
    ],
  },
  {
    title: "Database Design",
    items: [
      "ER Model",
      "Entity Relationship Diagram",
      "Relationship Types",
      "Mapping Constraints",
      "Keys in DBMS",
      "Functional Dependency",
      "Normalization",
      "1NF, 2NF, 3NF, BCNF",
      "Denormalization",
    ],
  },
  {
    title: "SQL Concepts",
    items: [
      "SQL Introduction",
      "DDL Commands",
      "DML Commands",
      "DCL Commands",
      "TCL Commands",
      "Joins",
      "Subqueries",
      "Views",
      "Indexes",
      "Stored Procedures",
      "Triggers",
    ],
  },
  {
    title: "Advanced Topics",
    items: [
      "Transaction Management",
      "ACID Properties",
      "Concurrency Control",
      "Locking Techniques",
      "Deadlock Handling",
      "Recovery Systems",
      "Database Security",
      "Backup & Recovery",
    ],
  },
  {
    title: "References",
    items: [
      "SQL vs NoSQL",
      "Database Comparison",
      "DBMS Interview Questions",
      "DBMS Quiz",
      "DBMS Exercises",
      "DBMS Certificate",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeCreateTable = `-- Create a new table
CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Email VARCHAR(100) UNIQUE,
    DateOfBirth DATE,
    EnrollmentDate DATE DEFAULT CURRENT_DATE,
    GPA DECIMAL(3,2) CHECK (GPA >= 0 AND GPA <= 4.0)
);

-- Create table with foreign key
CREATE TABLE Courses (
    CourseID INT PRIMARY KEY,
    CourseName VARCHAR(100) NOT NULL,
    Credits INT CHECK (Credits > 0)
);

CREATE TABLE Enrollments (
    EnrollmentID INT PRIMARY KEY,
    StudentID INT,
    CourseID INT,
    Grade CHAR(2),
    FOREIGN KEY (StudentID) REFERENCES Students(StudentID),
    FOREIGN KEY (CourseID) REFERENCES Courses(CourseID)
);`;

const codeInsertData = `-- Insert single record
INSERT INTO Students (StudentID, FirstName, LastName, Email, DateOfBirth, GPA)
VALUES (1, 'John', 'Doe', 'john.doe@email.com', '2000-05-15', 3.5);

-- Insert multiple records
INSERT INTO Students (StudentID, FirstName, LastName, Email, DateOfBirth, GPA)
VALUES 
    (2, 'Jane', 'Smith', 'jane.smith@email.com', '2001-08-22', 3.8),
    (3, 'Bob', 'Johnson', 'bob.johnson@email.com', '1999-12-10', 3.2),
    (4, 'Alice', 'Williams', 'alice.w@email.com', '2000-03-05', 3.9);

-- Insert with default values
INSERT INTO Students (StudentID, FirstName, LastName, Email, DateOfBirth)
VALUES (5, 'Charlie', 'Brown', 'charlie@email.com', '2001-11-30');`;

const codeQueryData = `-- Basic SELECT query
SELECT * FROM Students;

-- SELECT with specific columns
SELECT FirstName, LastName, Email FROM Students;

-- SELECT with WHERE clause
SELECT * FROM Students 
WHERE GPA >= 3.5;

-- SELECT with ORDER BY
SELECT FirstName, LastName, GPA 
FROM Students 
ORDER BY GPA DESC;

-- SELECT with aggregate functions
SELECT 
    COUNT(*) AS TotalStudents,
    AVG(GPA) AS AverageGPA,
    MAX(GPA) AS HighestGPA,
    MIN(GPA) AS LowestGPA
FROM Students;

-- SELECT with GROUP BY
SELECT 
    YEAR(DateOfBirth) AS BirthYear,
    COUNT(*) AS StudentCount
FROM Students
GROUP BY YEAR(DateOfBirth);`;

const codeUpdateData = `-- Update single record
UPDATE Students 
SET GPA = 3.7 
WHERE StudentID = 1;

-- Update multiple records
UPDATE Students 
SET GPA = GPA + 0.1 
WHERE GPA < 3.0;

-- Update with condition
UPDATE Students 
SET Email = 'john.new@email.com' 
WHERE FirstName = 'John' AND LastName = 'Doe';

-- ⚠️ WARNING: Without WHERE, ALL rows are updated!
-- UPDATE Students SET GPA = 4.0;  ← Updates EVERY student!`;

const codeDeleteData = `-- Delete single record
DELETE FROM Students 
WHERE StudentID = 5;

-- Delete with condition
DELETE FROM Students 
WHERE GPA < 2.0;

-- Delete all records (but keep table structure)
DELETE FROM Students;

-- ⚠️ WARNING: Without WHERE, ALL rows get deleted!
-- DELETE FROM Students;  ← Deletes ALL students!

-- TRUNCATE (faster, cannot be rolled back)
TRUNCATE TABLE Students;`;

const codeJoins = `-- INNER JOIN (only matching records)
SELECT 
    s.FirstName,
    s.LastName,
    c.CourseName,
    e.Grade
FROM Students s
INNER JOIN Enrollments e ON s.StudentID = e.StudentID
INNER JOIN Courses c ON e.CourseID = c.CourseID;

-- LEFT JOIN (all students, even without enrollments)
SELECT 
    s.FirstName,
    s.LastName,
    COUNT(e.CourseID) AS CourseCount
FROM Students s
LEFT JOIN Enrollments e ON s.StudentID = e.StudentID
GROUP BY s.StudentID, s.FirstName, s.LastName;

-- RIGHT JOIN (all courses, even without students)
SELECT 
    c.CourseName,
    COUNT(e.StudentID) AS StudentCount
FROM Courses c
RIGHT JOIN Enrollments e ON c.CourseID = e.CourseID
GROUP BY c.CourseID, c.CourseName;

-- FULL OUTER JOIN (all records from both tables)
SELECT 
    s.FirstName,
    c.CourseName
FROM Students s
FULL OUTER JOIN Enrollments e ON s.StudentID = e.StudentID
FULL OUTER JOIN Courses c ON e.CourseID = c.CourseID;`;

const codeSubqueries = `-- Subquery in WHERE clause
SELECT FirstName, LastName 
FROM Students 
WHERE GPA > (SELECT AVG(GPA) FROM Students);

-- Subquery with IN operator
SELECT FirstName, LastName 
FROM Students 
WHERE StudentID IN (
    SELECT DISTINCT StudentID 
    FROM Enrollments 
    WHERE Grade = 'A'
);

-- Subquery in SELECT clause
SELECT 
    FirstName,
    LastName,
    (SELECT COUNT(*) FROM Enrollments e 
     WHERE e.StudentID = s.StudentID) AS CourseCount
FROM Students s;

-- EXISTS subquery
SELECT CourseName 
FROM Courses c
WHERE EXISTS (
    SELECT 1 FROM Enrollments e 
    WHERE e.CourseID = c.CourseID
);`;

const codeIndexes = `-- Create index on single column
CREATE INDEX idx_student_lastname 
ON Students(LastName);

-- Create unique index
CREATE UNIQUE INDEX idx_student_email 
ON Students(Email);

-- Create composite index (multiple columns)
CREATE INDEX idx_student_name 
ON Students(LastName, FirstName);

-- Create index for better join performance
CREATE INDEX idx_enrollments_student 
ON Enrollments(StudentID);

-- Drop index
DROP INDEX idx_student_lastname ON Students;

-- Show indexes
SHOW INDEX FROM Students;`;

const codeViews = `-- Create a view (virtual table)
CREATE VIEW StudentGrades AS
SELECT 
    s.FirstName,
    s.LastName,
    c.CourseName,
    e.Grade
FROM Students s
JOIN Enrollments e ON s.StudentID = e.StudentID
JOIN Courses c ON e.CourseID = c.CourseID;

-- Query the view
SELECT * FROM StudentGrades 
WHERE Grade = 'A';

-- Create view with aggregate
CREATE VIEW CourseEnrollmentStats AS
SELECT 
    c.CourseName,
    COUNT(e.StudentID) AS EnrolledStudents,
    AVG(s.GPA) AS AverageStudentGPA
FROM Courses c
LEFT JOIN Enrollments e ON c.CourseID = e.CourseID
LEFT JOIN Students s ON e.StudentID = s.StudentID
GROUP BY c.CourseID, c.CourseName;

-- Drop view
DROP VIEW StudentGrades;`;

const codeStoredProcedure = `-- Create a stored procedure
DELIMITER //
CREATE PROCEDURE GetStudentInfo(IN student_id INT)
BEGIN
    SELECT 
        s.FirstName,
        s.LastName,
        s.Email,
        s.GPA,
        COUNT(e.CourseID) AS TotalCourses
    FROM Students s
    LEFT JOIN Enrollments e ON s.StudentID = e.StudentID
    WHERE s.StudentID = student_id
    GROUP BY s.StudentID;
END //
DELIMITER ;

-- Call stored procedure
CALL GetStudentInfo(1);

-- Stored procedure with OUT parameter
DELIMITER //
CREATE PROCEDURE GetStudentCount(OUT total INT)
BEGIN
    SELECT COUNT(*) INTO total FROM Students;
END //
DELIMITER ;

-- Call with OUT parameter
CALL GetStudentCount(@count);
SELECT @count AS TotalStudents;`;

const codeTriggers = `-- Create a trigger (automatically executes on events)
DELIMITER //
CREATE TRIGGER UpdateLastModified 
BEFORE UPDATE ON Students
FOR EACH ROW
BEGIN
    SET NEW.LastModified = NOW();
END //
DELIMITER ;

-- Trigger to log deletions
CREATE TABLE StudentDeletionLog (
    LogID INT AUTO_INCREMENT PRIMARY KEY,
    StudentID INT,
    DeletedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    DeletedBy VARCHAR(50)
);

DELIMITER //
CREATE TRIGGER LogStudentDeletion
BEFORE DELETE ON Students
FOR EACH ROW
BEGIN
    INSERT INTO StudentDeletionLog (StudentID, DeletedBy)
    VALUES (OLD.StudentID, USER());
END //
DELIMITER ;

-- Trigger to validate data before insert
DELIMITER //
CREATE TRIGGER ValidateStudentEmail
BEFORE INSERT ON Students
FOR EACH ROW
BEGIN
    IF NEW.Email NOT LIKE '%_@__%.__%' THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'Invalid email format';
    END IF;
END //
DELIMITER ;`;

const codeTransactions = `-- Transaction with COMMIT and ROLLBACK
START TRANSACTION;

-- Insert new student
INSERT INTO Students (StudentID, FirstName, LastName, Email, GPA)
VALUES (6, 'David', 'Miller', 'david@email.com', 3.4);

-- Insert enrollment
INSERT INTO Enrollments (EnrollmentID, StudentID, CourseID, Grade)
VALUES (101, 6, 1, 'B');

-- Check if everything is correct
SELECT * FROM Students WHERE StudentID = 6;
SELECT * FROM Enrollments WHERE StudentID = 6;

-- If everything is good, commit
COMMIT;

-- If something went wrong, rollback
-- ROLLBACK;

-- Transaction with SAVEPOINT
START TRANSACTION;

INSERT INTO Students VALUES (7, 'Emma', 'Wilson', 'emma@email.com', 3.7);
SAVEPOINT after_student_insert;

INSERT INTO Enrollments VALUES (102, 7, 2, 'A');

-- Oops, something wrong with enrollment
ROLLBACK TO SAVEPOINT after_student_insert;

-- Now commit just the student (without enrollment)
COMMIT;`;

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

export function ExplainTable({
  rows,
}: {
  rows: { concept: string; explanation: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        🔍 Concept Explanation
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ concept, explanation }) => (
          <div
            key={concept}
            className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start">
              {concept}
            </code>
            <span className="text-sm text-gray-600">→ {explanation}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureCard({
  title,
  description,
  icon,
  color,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className={`bg-white p-4 rounded-lg border-l-4 ${color} shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-center mb-2">
        <div className="mr-2">{icon}</div>
        <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
      </div>
      <p className="text-xs text-gray-600">{description}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const DBMSIntroPage = () => {
  const [activeItem, setActiveItem] = useState("DBMS Introduction");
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
          title="DBMS Tutorial"
          icon={<Database className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#00758F]"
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
              <span>DBMS</span>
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
                DBMS HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Architecture
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                DBMS Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                The backbone of modern applications — organize, store, and retrieve data efficiently!
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Every application needs to store data. A DBMS (Database Management System) is the software that makes this possible. This guide explains database concepts from the ground up — no prior experience required. If you've ever used Excel, you already understand the basics!
                  </p>
                </div>
              </div>

              {/* ── What is DBMS ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is a DBMS? 🗄️</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    A <strong className="text-gray-900">Database Management System (DBMS)</strong> is software that allows you to create, manage, and interact with databases. It acts as an intermediary between users/applications and the actual stored data.
                  </p>
                  <p>
                    Think of it as a highly sophisticated filing system — it organizes data, ensures data integrity, provides security, and allows multiple users to access data simultaneously without conflicts.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏢</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Imagine a library. Without a DBMS, books would be scattered randomly. With a DBMS, you have:
                    • Card catalog (indexes) to find books quickly
                    • Librarians (DBMS software) to help you
                    • Rules (constraints) to ensure books are returned
                    • Multiple librarians (concurrency) helping many people at once
                  </p>
                </div>
              </section>

              {/* ── Why DBMS ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Do We Need DBMS? 🎯</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "🔍", title: "Data Retrieval", desc: "Fast and efficient querying of large datasets.", border: "border-blue-400" },
                    { emoji: "🔒", title: "Data Security", desc: "Control who can access and modify data.", border: "border-green-500" },
                    { emoji: "👥", title: "Concurrency Control", desc: "Multiple users can access data simultaneously.", border: "border-yellow-400" },
                    { emoji: "📊", title: "Data Integrity", desc: "Ensure data accuracy and consistency.", border: "border-red-400" },
                    { emoji: "💾", title: "Backup & Recovery", desc: "Protect against data loss and corruption.", border: "border-purple-400" },
                    { emoji: "📐", title: "Data Independence", desc: "Separate data from applications using it.", border: "border-orange-400" },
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

              {/* ── File System vs DBMS ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>File System vs DBMS 🆚</SectionHeading>
                
                <div className="overflow-x-auto rounded-lg border border-gray-200 mb-6">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Feature</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">File System</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">DBMS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Data Redundancy", "High (data duplicated)", "Low (normalized)"],
                        ["Data Consistency", "Hard to maintain", "Enforced by constraints"],
                        ["Data Sharing", "Limited", "Easy with concurrency control"],
                        ["Security", "Basic (file permissions)", "Granular (user/role-based)"],
                        ["Query Language", "No", "SQL (powerful queries)"],
                        ["Backup/Recovery", "Manual", "Automated tools"],
                        ["Multi-user Access", "Limited", "Full support"],
                        ["Data Integrity", "Application-dependent", "Built-in constraints"],
                      ].map(([feature, fileSystem, dbms]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-bold text-gray-900">{feature}</td>
                          <td className="px-4 py-3 text-gray-700">{fileSystem}</td>
                          <td className="px-4 py-3 text-gray-700">{dbms}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <TipBox emoji="💡" title="When to use File System?" color="blue">
                  File systems are fine for simple, single-user applications with small datasets. For multi-user, large-scale, or critical data applications — use a DBMS!
                </TipBox>
              </section>

              {/* ── Types of DBMS ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Types of DBMS 📚</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <FeatureCard
                    title="Relational DBMS (RDBMS)"
                    description="Organizes data into tables with rows and columns. Uses SQL. Examples: MySQL, PostgreSQL, Oracle, SQL Server"
                    icon={<Database className="w-4 h-4" />}
                    color="border-blue-400"
                  />
                  <FeatureCard
                    title="NoSQL DBMS"
                    description="Non-relational databases for unstructured/semi-structured data. Examples: MongoDB, Cassandra, Redis"
                    icon={<Database className="w-4 h-4" />}
                    color="border-green-500"
                  />
                  <FeatureCard
                    title="Object-Oriented DBMS"
                    description="Stores data as objects, similar to OOP. Examples: db4o, ObjectDB"
                    icon={<Database className="w-4 h-4" />}
                    color="border-yellow-400"
                  />
                  <FeatureCard
                    title="Hierarchical DBMS"
                    description="Tree-like structure (parent-child relationships). Examples: IMS"
                    icon={<Database className="w-4 h-4" />}
                    color="border-red-400"
                  />
                  <FeatureCard
                    title="Network DBMS"
                    description="Graph structure allowing many-to-many relationships. Examples: IDMS"
                    icon={<Database className="w-4 h-4" />}
                    color="border-purple-400"
                  />
                  <FeatureCard
                    title="Cloud DBMS"
                    description="Database as a Service (DBaaS). Examples: Amazon RDS, Google Cloud SQL"
                    icon={<Database className="w-4 h-4" />}
                    color="border-orange-400"
                  />
                </div>
              </section>

              {/* ── DBMS Architecture ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>DBMS Architecture (3-Tier) 🏗️</SectionHeading>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-400 pl-4">
                      <h3 className="font-bold text-gray-900">1. External Level (View Level)</h3>
                      <p className="text-sm text-gray-700">How users see the data. Different users can see different views of the same database.</p>
                    </div>
                    <div className="border-l-4 border-green-400 pl-4">
                      <h3 className="font-bold text-gray-900">2. Conceptual Level (Logical Level)</h3>
                      <p className="text-sm text-gray-700">What data is stored and relationships between them. Independent of storage details.</p>
                    </div>
                    <div className="border-l-4 border-yellow-400 pl-4">
                      <h3 className="font-bold text-gray-900">3. Internal Level (Physical Level)</h3>
                      <p className="text-sm text-gray-700">How data is actually stored (indexes, data structures, file organization).</p>
                    </div>
                  </div>
                </div>

                <TipBox emoji="🔧" title="Data Independence" color="green">
                  One of DBMS's greatest features! Changes to internal storage don't affect user views. You can optimize physical storage without rewriting applications!
                </TipBox>
              </section>

              {/* ── Database Languages ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Database Languages 📝</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">DDL (Data Definition Language)</h3>
                    <p className="text-sm text-gray-700 mb-2">Define database structure</p>
                    <code className="text-xs bg-white px-2 py-1 rounded block">CREATE, ALTER, DROP, TRUNCATE</code>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">DML (Data Manipulation Language)</h3>
                    <p className="text-sm text-gray-700 mb-2">Manipulate data</p>
                    <code className="text-xs bg-white px-2 py-1 rounded block">SELECT, INSERT, UPDATE, DELETE</code>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">DCL (Data Control Language)</h3>
                    <p className="text-sm text-gray-700 mb-2">Control access permissions</p>
                    <code className="text-xs bg-white px-2 py-1 rounded block">GRANT, REVOKE</code>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">TCL (Transaction Control Language)</h3>
                    <p className="text-sm text-gray-700 mb-2">Manage transactions</p>
                    <code className="text-xs bg-white px-2 py-1 rounded block">COMMIT, ROLLBACK, SAVEPOINT</code>
                  </div>
                </div>
              </section>

              {/* ── Keys in DBMS ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Keys in DBMS 🔑</SectionHeading>
                
                <div className="overflow-x-auto rounded-lg border border-gray-200 mb-6">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Key Type</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Description</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Primary Key", "Unique identifier for each record", "StudentID in Students table"],
                        ["Foreign Key", "References primary key in another table", "StudentID in Enrollments table"],
                        ["Candidate Key", "Potential primary keys", "Email, StudentID, SSN"],
                        ["Super Key", "Set of attributes uniquely identifying records", "{StudentID}, {Email, Name}"],
                        ["Composite Key", "Primary key using multiple columns", "{StudentID, CourseID} in Enrollments"],
                        ["Alternate Key", "Candidate keys not chosen as primary", "Email (if StudentID is primary)"],
                      ].map(([key, desc, example]) => (
                        <tr key={key} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-2 font-bold text-gray-900">{key}</td>
                          <td className="px-4 py-2 text-gray-700">{desc}</td>
                          <td className="px-4 py-2 text-gray-600 text-xs">{example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── ACID Properties ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>ACID Properties — Ensuring Reliability 🔒</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-400">
                    <h3 className="font-bold text-gray-900">Atomicity</h3>
                    <p className="text-sm text-gray-700">Transactions are all-or-nothing. If any part fails, the entire transaction fails (rollback).</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-green-400">
                    <h3 className="font-bold text-gray-900">Consistency</h3>
                    <p className="text-sm text-gray-700">Transactions bring database from one valid state to another. All constraints maintained.</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-yellow-400">
                    <h3 className="font-bold text-gray-900">Isolation</h3>
                    <p className="text-sm text-gray-700">Concurrent transactions don't interfere with each other. Each transaction is isolated.</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-red-400">
                    <h3 className="font-bold text-gray-900">Durability</h3>
                    <p className="text-sm text-gray-700">Once committed, changes persist even after system failure.</p>
                  </div>
                </div>

                <CodeBlock id="transactions" code={codeTransactions} label="Transaction Example" {...cbp} />
              </section>

              {/* ── Database Normalization ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Normalization — Organize Your Data 📊</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Normalization is the process of organizing data to reduce redundancy and improve integrity.
                </p>

                <div className="overflow-x-auto rounded-lg border border-gray-200 mb-6">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Normal Form</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Requirement</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["1NF", "Each column contains atomic (indivisible) values. No repeating groups."],
                        ["2NF", "1NF + All non-key columns depend on the entire primary key (no partial dependency)."],
                        ["3NF", "2NF + No transitive dependency (non-key columns don't depend on other non-key columns)."],
                        ["BCNF", "3NF + Every determinant is a candidate key (stricter version of 3NF)."],
                      ].map(([nf, req]) => (
                        <tr key={nf} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-2 font-bold text-gray-900">{nf}</td>
                          <td className="px-4 py-2 text-gray-700">{req}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <TipBox emoji="⚖️" title="Normalize but don't overdo!" color="yellow">
                  While normalization reduces redundancy, it increases joins. Sometimes denormalization (adding redundancy) improves performance for read-heavy applications!
                </TipBox>
              </section>

              {/* ── SQL Examples ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>SQL — Structured Query Language 💻</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  SQL is the standard language for interacting with relational databases. Let's see it in action!
                </p>

                <CodeBlock id="createTable" code={codeCreateTable} label="CREATE TABLE" {...cbp} />
                <CodeBlock id="insertData" code={codeInsertData} label="INSERT Data" {...cbp} />
                <CodeBlock id="queryData" code={codeQueryData} label="SELECT Queries" {...cbp} />
                <CodeBlock id="updateData" code={codeUpdateData} label="UPDATE Data" {...cbp} />
                <CodeBlock id="deleteData" code={codeDeleteData} label="DELETE Data" {...cbp} />

                <TipBox emoji="⚠️" title="Always use WHERE!" color="red">
                  UPDATE and DELETE without WHERE clause affect ALL rows. Always test with SELECT first, then convert to UPDATE/DELETE!
                </TipBox>
              </section>

              {/* ── Joins ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>SQL Joins — Combining Tables 🔗</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Joins allow you to combine data from multiple tables based on related columns.
                </p>

                <CodeBlock id="joins" code={codeJoins} label="JOIN Examples" {...cbp} />

                <div className="bg-gray-50 p-4 rounded-lg my-4">
                  <p className="text-sm font-bold text-gray-900 mb-2">Join Types Visualized:</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <div className="text-center"><span className="font-bold">INNER JOIN</span><br/>Only matches</div>
                    <div className="text-center"><span className="font-bold">LEFT JOIN</span><br/>All left + matches</div>
                    <div className="text-center"><span className="font-bold">RIGHT JOIN</span><br/>All right + matches</div>
                    <div className="text-center"><span className="font-bold">FULL JOIN</span><br/>All from both</div>
                  </div>
                </div>
              </section>

              {/* ── Subqueries ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Subqueries — Queries Inside Queries 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Subqueries (nested queries) allow you to use the result of one query in another.
                </p>

                <CodeBlock id="subqueries" code={codeSubqueries} label="Subquery Examples" {...cbp} />
              </section>

              {/* ── Indexes ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Indexes — Speed Up Your Queries ⚡</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Indexes dramatically improve query performance by allowing the database to find data without scanning every row.
                </p>

                <CodeBlock id="indexes" code={codeIndexes} label="Index Examples" {...cbp} />

                <TipBox emoji="⚡" title="Index Trade-offs" color="blue">
                  Indexes speed up SELECT queries but slow down INSERT, UPDATE, DELETE. Use them on columns frequently used in WHERE, JOIN, ORDER BY!
                </TipBox>
              </section>

              {/* ── Views ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Views — Virtual Tables 👁️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Views are virtual tables based on SELECT queries. They simplify complex queries and add security by hiding sensitive columns.
                </p>

                <CodeBlock id="views" code={codeViews} label="View Examples" {...cbp} />
              </section>

              {/* ── Stored Procedures ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Stored Procedures — Reusable Logic 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Stored procedures are pre-compiled SQL code that can be executed repeatedly with different parameters.
                </p>

                <CodeBlock id="storedProcedure" code={codeStoredProcedure} label="Stored Procedure Example" {...cbp} />

                <TipBox emoji="🚀" title="Performance Boost" color="green">
                  Stored procedures are pre-compiled, reducing network traffic and improving performance for complex operations!
                </TipBox>
              </section>

              {/* ── Triggers ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Triggers — Automatic Actions ⚡</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Triggers automatically execute in response to certain events (INSERT, UPDATE, DELETE).
                </p>

                <CodeBlock id="triggers" code={codeTriggers} label="Trigger Examples" {...cbp} />

                <TipBox emoji="⚠️" title="Use Triggers Wisely" color="red">
                  Triggers can make debugging difficult if overused. Use them for auditing, validation, and automatic updates — not for complex business logic!
                </TipBox>
              </section>

              {/* ── Popular DBMS Software ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Popular DBMS Software 🏢</SectionHeading>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { name: "MySQL", type: "Open Source RDBMS", use: "Web apps, WordPress" },
                    { name: "PostgreSQL", type: "Open Source RDBMS", use: "Complex queries, analytics" },
                    { name: "SQLite", type: "Embedded RDBMS", use: "Mobile apps, IoT" },
                    { name: "Oracle", type: "Enterprise RDBMS", use: "Large corporations" },
                    { name: "SQL Server", type: "Microsoft RDBMS", use: ".NET applications" },
                    { name: "MongoDB", type: "NoSQL", use: "Unstructured data, scaling" },
                    { name: "Redis", type: "In-memory NoSQL", use: "Caching, real-time" },
                    { name: "Cassandra", type: "Distributed NoSQL", use: "Large-scale writes" },
                    { name: "MariaDB", type: "MySQL fork", use: "Web applications" },
                  ].map(({ name, type, use }) => (
                    <div key={name} className="bg-gray-50 p-3 rounded-lg border-l-4 border-blue-400">
                      <p className="font-bold text-gray-900 text-sm">{name}</p>
                      <p className="text-xs text-gray-500">{type}</p>
                      <p className="text-xs text-gray-600 mt-1">Best for: {use}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── SQL vs NoSQL ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>SQL vs NoSQL — Which to Choose? 🎯</SectionHeading>
                
                <div className="overflow-x-auto rounded-lg border border-gray-200 mb-6">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Factor</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">SQL (RDBMS)</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">NoSQL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Data Model", "Tables with rows/columns", "Document, key-value, graph, column"],
                        ["Schema", "Fixed, predefined", "Dynamic, flexible"],
                        ["ACID Compliance", "Strong", "Usually not (eventual consistency)"],
                        ["Scaling", "Vertical (more powerful servers)", "Horizontal (more servers)"],
                        ["Complex Queries", "Excellent (JOINs, subqueries)", "Limited"],
                        ["Best For", "Financial, ERP, complex relationships", "Real-time, big data, rapid iteration"],
                      ].map(([factor, sql, nosql]) => (
                        <tr key={factor} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-2 font-bold text-gray-900">{factor}</td>
                          <td className="px-4 py-2 text-gray-700">{sql}</td>
                          <td className="px-4 py-2 text-gray-700">{nosql}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <TipBox emoji="💡" title="It's not either-or!" color="blue">
                  Many modern applications use polyglot persistence — SQL for transactional data, NoSQL for unstructured data, and caching layers for performance!
                </TipBox>
              </section>

              {/* ── DBMS Cheatsheet ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Concept", "SQL Command", "Description"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Create Table", "CREATE TABLE", "Define new table structure"],
                        ["Insert Data", "INSERT INTO", "Add new records"],
                        ["Read Data", "SELECT", "Query and retrieve data"],
                        ["Update Data", "UPDATE", "Modify existing records"],
                        ["Delete Data", "DELETE FROM", "Remove records"],
                        ["Filter Results", "WHERE", "Specify conditions"],
                        ["Sort Results", "ORDER BY", "Sort query results"],
                        ["Group Results", "GROUP BY", "Group rows for aggregation"],
                        ["Combine Tables", "JOIN", "Combine data from multiple tables"],
                        ["Create Index", "CREATE INDEX", "Speed up queries"],
                        ["Start Transaction", "START TRANSACTION", "Begin transaction block"],
                        ["Commit", "COMMIT", "Save transaction changes"],
                      ].map(([concept, command, desc]) => (
                        <tr key={concept} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 font-bold text-gray-900 text-xs">{concept}</td>
                          <td className="px-3 sm:px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{command}</td>
                          <td className="px-3 sm:px-4 py-2 text-gray-600 text-xs">{desc}</td>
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
                  style={{ backgroundColor: "#e8f4f8", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "The first DBMS, Integrated Data Store (IDS), was developed by Charles Bachman at GE in 1963!",
                      "E.F. Codd invented the relational model for databases while working at IBM in 1970 (and won a Turing Award for it).",
                      "Oracle was originally called 'Oracle V1' and was the first commercial RDBMS (1979).",
                      "MySQL was created by a Swedish company (MySQL AB) and named after co-founder Michael Widenius's daughter, My.",
                      "The world's largest databases are measured in petabytes — that's 1,000,000 gigabytes!",
                      "NASA's Mars rovers store data in DBMSs, and they have to deal with 15-minute communication delays!",
                      "Facebook uses MySQL for its core database — but heavily customized to handle billions of users.",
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
                  DBMS HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Architecture
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Database className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Practice SQL Online
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Write and run SQL queries in your browser — no installation needed. Practice with real datasets!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open SQL Playground
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      DBMS Interview Prep
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for database interviews with common questions about SQL, normalization, ACID, and more!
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

export default DBMSIntroPage;