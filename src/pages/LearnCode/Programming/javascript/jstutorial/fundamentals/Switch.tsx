import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

// ─── Section Types ────────────────────────────────────────────────────────────

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: "HTML + CSS + JS" | "JavaScript";
}

// ─── Code Examples ────────────────────────────────────────────────────────────

const examples: CodeExample[] = [
  {
    title: "Basic Switch Statement",
    description:
      "The switch statement evaluates an expression and executes code based on matching case values.",
    language: "JavaScript",
    code: `let day = 3;
let dayName;

switch (day) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  case 4:
    dayName = "Thursday";
    break;
  case 5:
    dayName = "Friday";
    break;
  case 6:
    dayName = "Saturday";
    break;
  case 7:
    dayName = "Sunday";
    break;
  default:
    dayName = "Invalid day";
}

console.log(dayName);
// day is 3 → matches case 3 → output: "Wednesday"

// The break statement is crucial!
// Without it, execution "falls through" to the next case
`,
  },
  {
    title: "Switch with Multiple Matching Cases",
    description:
      "Multiple cases can share the same code block when they should produce the same result.",
    language: "JavaScript",
    code: `let month = 8;
let season;

switch (month) {
  case 12:
  case 1:
  case 2:
    season = "Winter";
    break;
  case 3:
  case 4:
  case 5:
    season = "Spring";
    break;
  case 6:
  case 7:
  case 8:
    season = "Summer";
    break;
  case 9:
  case 10:
  case 11:
    season = "Fall";
    break;
  default:
    season = "Invalid month";
}

console.log(season);
// month is 8 → falls through cases 6, 7, 8 → output: "Summer"
`,
  },
  {
    title: "Switch with Strings",
    description:
      "Switch works with strings too, making it great for matching text values.",
    language: "JavaScript",
    code: `let fruit = "apple";
let color;

switch (fruit.toLowerCase()) {
  case "apple":
    color = "Red or Green";
    break;
  case "banana":
    color = "Yellow";
    break;
  case "grape":
    color = "Purple";
    break;
  case "orange":
    color = "Orange";
    break;
  default:
    color = "Unknown fruit";
}

console.log(\`The color of \${fruit} is \${color}.\`);
// fruit is "apple" → output: "The color of apple is Red or Green."
`,
  },
  {
    title: "Grouping Cases (No Break)",
    description:
      "When you omit the break statement, execution continues to the next case — useful for grouping.",
    language: "JavaScript",
    code: `let grade = 'B';
let feedback;

switch (grade) {
  case 'A':
    feedback = "Excellent!";
    break;
  case 'B':
    feedback = "Good job!";
    break;
  case 'C':
    feedback = "Satisfactory";
    break;
  case 'D':
  case 'F':
    feedback = "Needs improvement";
    break;
  default:
    feedback = "Invalid grade";
}

console.log(\`Grade \${grade}: \${feedback}\`);
// grade is 'B' → output: "Grade B: Good job!"
`,
  },
  {
    title: "Switch vs if...else",
    description:
      "Switch is cleaner for multiple exact matches. Use if...else when you need complex conditions.",
    language: "JavaScript",
    code: `// Using switch for exact value matching
let status = "success";

switch (status) {
  case "success":
    console.log("Operation completed!");
    break;
  case "error":
    console.log("Something went wrong.");
    break;
  case "pending":
    console.log("Please wait...");
    break;
  default:
    console.log("Unknown status");
}

// Using if...else for range checking
let score = 85;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else {
  console.log("Grade: F");
}
`,
  },
  {
    title: "Switch with Default Case",
    description:
      "The default case runs when no case matches. It's optional but recommended for error handling.",
    language: "JavaScript",
    code: `let userRole = "guest";

switch (userRole) {
  case "admin":
    console.log("Full access granted.");
    break;
  case "editor":
    console.log("Edit access granted.");
    break;
  case "viewer":
    console.log("Read-only access granted.");
    break;
  default:
    console.log("Invalid role. Access denied.");
}

// userRole is "guest" → no case matches → output: "Invalid role. Access denied."
`,
  },
];

// ─── Concept Sections ─────────────────────────────────────────────────────────

const concepts = [
  {
    icon: "🔀",
    title: "What is Switch?",
    body: "Switch is like a more organized way to write multiple if...else if statements. Instead of checking many conditions, you compare one value against multiple possible matches.",
  },
  {
    icon: "📋",
    title: "Syntax at a Glance",
    body: `switch (expression) {
  case value1:
    // code to execute
    break;
  case value2:
    // code to execute
    break;
  default:
    // code if no case matches
}`,
    isCode: true,
  },
  {
    icon: "⚠️",
    title: "The Importance of break",
    body: "Without break, JavaScript falls through to the next case. This is called 'fall-through' and can cause bugs if you forget the break statement.",
  },
  {
    icon: "🎯",
    title: "When to Use Switch",
    body: "Use switch when you have one value to compare against many exact matches. Use if...else when you need ranges (e.g., age > 18) or complex conditions.",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function SwitchPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "HTML + CSS + JS" | "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Hero ── */}
      <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Control Flow
        </span>
        <h1 className="text-4xl font-bold mb-3">Switch Statement</h1>
        <p className="text-emerald-200 text-base max-w-xl mx-auto leading-relaxed">
          A cleaner way to handle multiple conditions when comparing one value against many possible matches.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        {/* ── Concept Cards ── */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5">
            Core Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {concepts.map((c) => (
              <div
                key={c.title}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
              >
                <div className="text-2xl mb-2">{c.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{c.title}</h3>
                {c.isCode ? (
                  <pre className="bg-gray-900 text-green-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed font-mono">
                    {c.body}
                  </pre>
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {c.body}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── Examples ── */}
        <section className="space-y-8">
          <h2 className="text-xl font-bold text-gray-800">
            Examples — From Basic to Advanced
          </h2>

          {examples.map((ex, index) => (
            <div
              key={ex.title}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"
            >
              {/* Card Header */}
              <div className="flex items-center gap-3 px-6 pt-6 pb-2">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-800 text-base">
                    {ex.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-0.5">
                    {ex.description}
                  </p>
                </div>
              </div>

              {/* Code Block */}
              <div className="mx-6 mb-4 mt-3">
                <div className="flex items-center justify-between bg-gray-800 rounded-t-xl px-4 py-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-gray-400 text-xs font-mono">
                    {ex.language === "HTML + CSS + JS"
                      ? "HTML / CSS / JS"
                      : "JavaScript"}
                  </span>
                </div>
                <pre className="bg-gray-900 text-gray-100 rounded-b-xl p-5 text-sm overflow-x-auto leading-relaxed font-mono whitespace-pre">
                  {ex.code}
                </pre>
              </div>

              {/* Try It Yourself */}
              <div className="px-6 pb-5">
                <button
                  onClick={() =>
                    handleTryItYourself(ex.code, ex.language)
                  }
                  className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.752 11.168l-6.586-3.796A1 1 0 006.5 8.232v7.536a1 1 0 001.666.748l6.586-3.796a1 1 0 000-1.552z"
                    />
                  </svg>
                  Try it Yourself
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* ── Quick Reference ── */}
        <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Quick Reference
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-emerald-50 text-emerald-800 font-semibold">
                  <th className="px-4 py-3 rounded-tl-xl">Keyword</th>
                  <th className="px-4 py-3">Purpose</th>
                  <th className="px-4 py-3 rounded-tr-xl">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  {
                    keyword: "switch",
                    purpose: "Starts the switch block",
                    ex: "switch (x) {}",
                  },
                  {
                    keyword: "case",
                    purpose: "Checks for a specific value",
                    ex: "case 1:",
                  },
                  {
                    keyword: "break",
                    purpose: "Stops execution and exits switch",
                    ex: "break;",
                  },
                  {
                    keyword: "default",
                    purpose: "Runs when no case matches",
                    ex: "default:",
                  },
                ].map((row) => (
                  <tr key={row.keyword} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-emerald-700 font-semibold text-xs">
                      {row.keyword}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{row.purpose}</td>
                    <td className="px-4 py-3 font-mono text-gray-500 text-xs">
                      {row.ex}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}