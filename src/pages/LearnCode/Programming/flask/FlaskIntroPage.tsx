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
  TestTube,
 
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";


// ─── Accent colour (Flask uses a dark/charcoal tone with red accent) ──────────
const ACCENT = "#000000";
const ACCENT_SOFT = "#fff0f0";

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Flask Tutorial",
    items: [
      "Flask HOME",
      "Flask Introduction",
      "Flask Get Started",
      "Flask Installation",
      "Flask First App",
      "Flask Routes",
      "Flask URL Rules",
      "Flask Templates",
      "Flask Static Files",
      "Flask Forms",
      "Flask Request Object",
      "Flask Redirects",
      "Flask Cookies",
      "Flask Sessions",
      "Flask Error Handling",
      "Flask Logging",
      "Flask Config",
      "Flask Blueprints",
    ],
  },
  {
    title: "Flask & Databases",
    items: [
      "Flask SQLAlchemy",
      "Flask Database Setup",
      "Create Tables",
      "Insert Records",
      "Read Records",
      "Update Records",
      "Delete Records",
      "Flask Migrations",
    ],
  },
  {
    title: "Flask REST API",
    items: [
      "REST API Intro",
      "Flask GET Request",
      "Flask POST Request",
      "Flask PUT Request",
      "Flask DELETE Request",
      "Flask JSON Responses",
      "Flask-RESTful",
      "API Authentication",
    ],
  },
  {
    title: "Flask Authentication",
    items: [
      "Flask-Login Intro",
      "User Registration",
      "User Login & Logout",
      "Protecting Routes",
      "Password Hashing",
      "JWT with Flask",
    ],
  },
  {
    title: "Flask Deployment",
    items: [
      "Deploy with Gunicorn",
      "Deploy on Heroku",
      "Deploy on Render",
      "Deploy with Docker",
      "Flask + Nginx",
      "Environment Variables",
    ],
  },
  {
    title: "Flask Reference",
    items: [
      "Flask App Object",
      "Flask Request",
      "Flask Response",
      "Flask Session",
      "Flask url_for()",
      "Flask render_template()",
      "Flask redirect()",
      "Flask abort()",
      "Jinja2 Syntax",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeInstall = `# Step 1: Open your terminal and run this command
pip install flask

# Step 2: Check that Flask installed correctly
flask --version`;

const codeHello = `# app.py  ← this is your main Python file

from flask import Flask   # import Flask

app = Flask(__name__)     # create the app

# This is a "route" — it tells Flask what to do
# when someone visits the homepage "/"
@app.route("/")
def home():
    return "Hello, World! 👋"

# Start the app (only when you run this file directly)
if __name__ == "__main__":
    app.run(debug=True)`;

const codeRunApp = `# In your terminal, run:
python app.py

# You should see something like:
#  * Running on http://127.0.0.1:5000
# Open that link in your browser!`;

const codeRoutes = `from flask import Flask

app = Flask(__name__)

# Route 1 — Homepage
@app.route("/")
def home():
    return "Welcome to my website!"

# Route 2 — About page
@app.route("/about")
def about():
    return "This is the About page."

# Route 3 — Dynamic route (URL with a variable)
# Example: visiting /user/Alice shows "Hello, Alice!"
@app.route("/user/<name>")
def greet_user(name):
    return f"Hello, {name}! 👋"

if __name__ == "__main__":
    app.run(debug=True)`;

const codeTemplate = `<!-- templates/index.html -->
<!-- Flask uses Jinja2 — a simple template language -->

<!DOCTYPE html>
<html>
<head>
  <title>My Flask App</title>
</head>
<body>

  <h1>Hello, {{ name }}!</h1>

  <!-- If / else in templates -->
  {% if name == "Admin" %}
    <p>Welcome back, boss! 🎉</p>
  {% else %}
    <p>Nice to meet you!</p>
  {% endif %}

</body>
</html>`;

const codeRenderTemplate = `from flask import Flask, render_template

app = Flask(__name__)

@app.route("/hello/<name>")
def hello(name):
    # Flask finds index.html inside the "templates/" folder
    # and fills in {{ name }} with the value we pass
    return render_template("index.html", name=name)

if __name__ == "__main__":
    app.run(debug=True)`;

const codeForm = `# app.py — Handling a simple HTML form

from flask import Flask, request, render_template

app = Flask(__name__)

@app.route("/contact", methods=["GET", "POST"])
def contact():
    message = ""

    if request.method == "POST":
        # Read what the user typed in the form
        username = request.form["username"]
        message = f"Thanks for contacting us, {username}! ✅"

    return render_template("contact.html", message=message)`;

// ─── Sub-components ───────────────────────────────────────────────────────────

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
      {/* Header */}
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

      {/* Code body */}
      <div
        className="bg-white p-6 overflow-x-auto"
        style={{ borderLeft: `4px solid ${ACCENT}` }}
      >
        <pre className="text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Footer */}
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

// ─── Beginner Tip Box ─────────────────────────────────────────────────────────
function TipBox({
  emoji = "💡",
  title = "Tip",
  children,
  color = "yellow",
}: {
  emoji?: string;
  title?: string;
  children: React.ReactNode;
  color?: "yellow" | "blue" | "green" | "red";
}) {
  const styles: Record<string, { bg: string; border: string }> = {
    yellow: { bg: "#ffffcc", border: "#ffeb3b" },
    blue:   { bg: "#eef4fb", border: "#3776ab" },
    green:  { bg: "#f0f9eb", border: "#6db33f" },
    red:    { bg: "#fff0f0", border: "#e53e3e" },
  };
  const s = styles[color];
  return (
    <div
      className="border-l-4 p-4 rounded my-6"
      style={{ backgroundColor: s.bg, borderColor: s.border }}
    >
      <p className="text-sm m-0 text-gray-800">
        <strong>
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

// ─── Step Badge ───────────────────────────────────────────────────────────────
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
    <div className="flex items-start gap-4 p-4 bg-[#E7E9EB] rounded-lg border-l-4 border-gray-400">
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
        style={{ backgroundColor: ACCENT }}
      >
        {step}
      </div>
      <div>
        <p className="font-bold text-gray-900 mb-0.5">{title}</p>
        <p className="text-sm text-gray-600 m-0">{desc}</p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const FlaskIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Flask Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const codeBlockProps = { copiedId, onCopy: handleCopy };

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">

        {/* Mobile Backdrop */}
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
          title="Flask Tutorial"
          icon={<TestTube className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#000000]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-14 lg:hidden z-50 p-3 text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          style={{ backgroundColor: ACCENT }}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        {/* ── Main Content ──────────────────────────────────────────────────── */}
        <main className="flex-1 w-full max-w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)] overflow-x-hidden">  <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-4 h-4 shrink-0" />
              <span>Flask</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80"
                style={{ backgroundColor: ACCENT }}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Flask HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80"
                style={{ backgroundColor: ACCENT }}
              >
                Next Topic
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article className="prose prose-neutral max-w-none">

              <h1 className="text-4xl font-bold mb-2 text-gray-900">
                Flask Introduction
              </h1>
              <p className="text-lg text-gray-500 mb-6">
                Build your first website with Python — no prior experience needed!
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1">This is a beginner-friendly page!</p>
                  <p className="text-sm text-gray-700 m-0">
                    We explain every line of code in plain English. If you already
                    know Python basics, you are ready to learn Flask. Don't worry
                    if you have never built a website before — we start from zero.
                  </p>
                </div>
              </div>

              {/* ── What is Flask ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Flask? 🤔</SectionHeading>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Imagine you want to build a website. You need something that
                    listens for visitors and decides what to show them. That
                    "something" is called a{" "}
                    <strong className="text-gray-900">web framework</strong>.
                  </p>
                  <p>
                    <strong className="text-gray-900">Flask</strong> is a{" "}
                    <strong className="text-gray-900">
                      Python web framework
                    </strong>{" "}
                    — it helps you build websites and web APIs using Python.
                    Think of it like a set of helpful tools that do the hard
                    work for you.
                  </p>
                  <p>
                    Flask is called a{" "}
                    <strong className="text-gray-900">"micro" framework</strong>{" "}
                    because it is{" "}
                    <strong className="text-gray-900">
                      small, simple, and lightweight
                    </strong>
                    . It gives you just enough to get started — and you add more
                    features only when you need them.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <span>🏠</span> Real-world analogy
                  </p>
                  <p className="text-sm text-gray-700 m-0">
                    Think of Flask like a{" "}
                    <strong>small kitchen</strong>. It has everything you need
                    to cook a meal (stove, knife, pan). You are not forced to
                    use equipment you don't need. If later you need an oven or a
                    mixer, you just plug them in. That's Flask — start simple,
                    add tools as you grow.
                  </p>
                </div>
              </section>

              {/* ── Flask vs Django ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Flask vs Django — Which One? 🥊</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  There are two very popular Python web frameworks. Here is a
                  simple comparison to help you understand the difference:
                </p>

                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-sm min-w-[400px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["", "Flask 🧪", "Django 🎸"].map((h) => (
                          <th
                            key={h}
                            className="text-left px-4 py-3 font-bold text-gray-900"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Size", "Small & lightweight", "Large & full-featured"],
                        ["Learning curve", "🟢 Very easy", "🟡 Moderate"],
                        ["Flexibility", "You choose everything", "Opinionated (has defaults)"],
                        ["Best for", "Small apps, APIs, learning", "Large apps, content sites"],
                        ["Built-in admin panel", "❌ No", "✅ Yes"],
                        ["Database ORM", "❌ (add SQLAlchemy)", "✅ Built-in"],
                        ["Speed to get started", "⚡ Very fast", "🟡 Takes more setup"],
                      ].map(([feature, flask, django]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-semibold text-gray-900">
                            {feature}
                          </td>
                          <td className="px-4 py-3 font-medium text-gray-800">
                            {flask}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{django}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <TipBox emoji="✅" title="Recommendation for beginners" color="green">
                  Start with Flask. It has fewer rules and less code, so you
                  learn faster. Once you are comfortable, Django will feel much
                  easier too.
                </TipBox>
              </section>

              {/* ── What can Flask do ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What Can You Build with Flask? 🚀</SectionHeading>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "🌐", title: "Personal Websites", desc: "Build your own portfolio or blog site." , border: "border-blue-400" },
                    { emoji: "🛒", title: "Online Stores", desc: "Create product listings and shopping carts.", border: "border-yellow-400" },
                    { emoji: "📡", title: "REST APIs", desc: "Build the backend for a mobile or web app.", border: "border-green-500" },
                    { emoji: "🤖", title: "AI / ML Apps", desc: "Serve machine learning models to users.", border: "border-purple-400" },
                    { emoji: "📊", title: "Dashboards", desc: "Display data with charts and live updates.", border: "border-orange-400" },
                    { emoji: "🔐", title: "Login Systems", desc: "Let users sign up, log in, and log out.", border: "border-red-400" },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-sm text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Installation ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Step 1 — Install Flask 📦</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Before you can use Flask, you need to install it. Open your{" "}
                  <strong className="text-gray-900">terminal</strong> (also
                  called Command Prompt on Windows) and run this one command:
                </p>

                <CodeBlock
                  id="install"
                  code={codeInstall}
                  label="Terminal"
                  showTryIt={false}
                  {...codeBlockProps}
                />

                <TipBox emoji="💡" title="What is pip?" color="blue">
                  <code className="bg-gray-200 px-1 rounded">pip</code> is
                  Python's package manager — it downloads and installs libraries
                  for you. Think of it like an app store for Python code.
                </TipBox>
              </section>

              {/* ── First App ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Step 2 — Your First Flask App 🎉</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-2">
                  Create a new file called{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    app.py
                  </code>{" "}
                  and type the following code. Every line is explained with a
                  comment (lines starting with <code className="bg-gray-200 px-1 rounded">#</code>):
                </p>

                <CodeBlock
                  id="hello"
                  code={codeHello}
                  label="app.py — Your first Flask app"
                  {...codeBlockProps}
                />

                {/* Line-by-line explanation */}
                <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    🔍 Line-by-line explanation
                  </div>
                  <div className="divide-y divide-gray-100">
                    {[
                      {
                        code: "from flask import Flask",
                        explain: "We bring the Flask tool into our file so we can use it.",
                      },
                      {
                        code: 'app = Flask(__name__)',
                        explain: "We create our web app and call it 'app'. Think of this as turning on the engine.",
                      },
                      {
                        code: '@app.route("/")',
                        explain: 'This is a "decorator". It tells Flask: when someone visits the homepage ("/"), run the function below.',
                      },
                      {
                        code: "def home():",
                        explain: "This is the function Flask runs when someone visits the homepage.",
                      },
                      {
                        code: 'return "Hello, World! 👋"',
                        explain: "Whatever we return here is what the visitor sees in their browser.",
                      },
                      {
                        code: "app.run(debug=True)",
                        explain: 'This starts the web server. debug=True means Flask will automatically restart whenever you save changes — very useful!',
                      },
                    ].map(({ code, explain }) => (
                      <div
                        key={code}
                        className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
                      >
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-800 shrink-0 self-start">
                          {code}
                        </code>
                        <span className="text-sm text-gray-600">→ {explain}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Run instructions */}
                <SectionHeading>Step 3 — Run Your App ▶️</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Save your file, then go to your terminal and run:
                </p>
                <CodeBlock
                  id="run"
                  code={codeRunApp}
                  label="Terminal"
                  showTryIt={false}
                  {...codeBlockProps}
                />

                <TipBox emoji="🎉" title="You did it!" color="green">
                  Open{" "}
                  <code className="bg-gray-200 px-1 rounded">
                    http://127.0.0.1:5000
                  </code>{" "}
                  in your browser. You should see "Hello, World! 👋" — that's
                  your first Flask website running on your computer!
                </TipBox>
              </section>

              {/* ── Routes ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Understanding Routes 🗺️</SectionHeading>

                <p className="text-gray-700 leading-relaxed mb-4">
                  A <strong className="text-gray-900">route</strong> is like a
                  street address for a page on your website. When someone types
                  a URL, Flask looks at it and runs the matching function.
                </p>

                {/* URL → Function table */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-sm min-w-[360px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["URL the user visits", "Flask runs this function", "User sees"].map((h) => (
                          <th key={h} className="text-left px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["/", "home()", '"Welcome to my website!"'],
                        ["/about", "about()", '"This is the About page."'],
                        ["/user/Alice", "greet_user('Alice')", '"Hello, Alice! 👋"'],
                        ["/user/Bob", "greet_user('Bob')", '"Hello, Bob! 👋"'],
                      ].map(([url, fn, sees]) => (
                        <tr key={url} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-mono text-xs font-bold" style={{ color: ACCENT }}>
                            {url}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-gray-700">
                            {fn}
                          </td>
                          <td className="px-4 py-3 text-xs text-gray-600">{sees}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <CodeBlock id="routes" code={codeRoutes} label="app.py — Multiple routes" {...codeBlockProps} />

                <TipBox emoji="💡" title="Dynamic routes" color="blue">
                  Notice{" "}
                  <code className="bg-gray-200 px-1 rounded">/user/&lt;name&gt;</code>
                  — the part inside{" "}
                  <code className="bg-gray-200 px-1 rounded">&lt; &gt;</code> is
                  a variable. Flask puts whatever the user typed in the URL into
                  that variable and passes it to your function automatically.
                </TipBox>
              </section>

              {/* ── Templates ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>HTML Templates 🎨</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Returning plain text is fine for testing, but real websites
                  use <strong className="text-gray-900">HTML</strong>. Flask has
                  a built-in template engine called{" "}
                  <strong className="text-gray-900">Jinja2</strong> that lets
                  you write HTML files and inject Python data into them.
                </p>

                {/* Folder structure */}
                <div className="my-6 bg-[#E7E9EB] rounded-lg p-5 border border-gray-300">
                  <p className="text-sm font-bold text-gray-800 mb-3">
                    📁 Your project folder should look like this:
                  </p>
                  <pre className="text-sm font-mono text-gray-800 m-0">{`my_project/
├── app.py            ← your Python code
└── templates/
    └── index.html    ← your HTML files go here`}</pre>
                </div>

                <TipBox emoji="⚠️" title="Important" color="yellow">
                  Flask looks for HTML files inside a folder named{" "}
                  <code className="bg-gray-200 px-1 rounded">templates/</code>.
                  Make sure you spell it exactly right and put it in the same
                  folder as your <code className="bg-gray-200 px-1 rounded">app.py</code>.
                </TipBox>

                <CodeBlock
                  id="template"
                  code={codeTemplate}
                  label="templates/index.html"
                  showTryIt={false}
                  {...codeBlockProps}
                />

                <p className="text-gray-700 leading-relaxed mb-4">
                  Now update your{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">
                    app.py
                  </code>{" "}
                  to use the template:
                </p>

                <CodeBlock
                  id="render"
                  code={codeRenderTemplate}
                  label="app.py — Rendering a template"
                  {...codeBlockProps}
                />

                <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    🔍 How Jinja2 template syntax works
                  </div>
                  <div className="divide-y divide-gray-100">
                    {[
                      {
                        syntax: "{{ variable }}",
                        explain: "Print a variable's value on the page. Double curly braces.",
                      },
                      {
                        syntax: "{% if condition %} ... {% endif %}",
                        explain: "Show different content based on a condition (like Python's if statement).",
                      },
                      {
                        syntax: "{% for item in list %} ... {% endfor %}",
                        explain: "Loop through a list and repeat HTML for each item.",
                      },
                      {
                        syntax: "{% extends 'base.html' %}",
                        explain: "Inherit from a base template so you don't repeat the same HTML everywhere.",
                      },
                    ].map(({ syntax, explain }) => (
                      <div
                        key={syntax}
                        className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
                      >
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-800 shrink-0 self-start whitespace-nowrap">
                          {syntax}
                        </code>
                        <span className="text-sm text-gray-600">→ {explain}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ── Forms ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Handling Forms 📝</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Forms let users type information and send it to your Flask
                  app. For example — a contact form, a login form, or a search
                  box. Flask reads what the user typed using{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    request.form
                  </code>
                  :
                </p>
                <CodeBlock
                  id="form"
                  code={codeForm}
                  label="app.py — Handling a form"
                  {...codeBlockProps}
                />

                <TipBox emoji="💡" title="GET vs POST" color="blue">
                  When a user first <strong>opens</strong> the page it is a{" "}
                  <code className="bg-gray-200 px-1 rounded">GET</code> request.
                  When they click <strong>Submit</strong> on a form it becomes a{" "}
                  <code className="bg-gray-200 px-1 rounded">POST</code> request
                  — that's when{" "}
                  <code className="bg-gray-200 px-1 rounded">request.form</code>{" "}
                  has the user's data.
                </TipBox>
              </section>

              {/* ── How to Build ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>How to Build a Flask App — Step by Step 🪜</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-5">
                  Here is the general process every Flask developer follows:
                </p>
                <div className="space-y-3">
                  <StepCard step={1} title="Install Flask" desc='Run "pip install flask" in your terminal once.' />
                  <StepCard step={2} title="Create app.py" desc="This is your main Python file where all the logic lives." />
                  <StepCard step={3} title="Define routes with @app.route()" desc="Each route matches a URL and runs a Python function." />
                  <StepCard step={4} title="Create HTML templates" desc='Put your .html files inside a folder called "templates/".' />
                  <StepCard step={5} title="Use render_template() to connect them" desc="Pass Python data into your HTML templates with Jinja2." />
                  <StepCard step={6} title="Run with python app.py" desc="Open your browser at http://127.0.0.1:5000 to see it live." />
                  <StepCard step={7} title="Deploy when ready" desc="Share your app with the world using Render, Heroku, or a VPS." />
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-6"
                  style={{ backgroundColor: ACCENT_SOFT, borderColor: ACCENT }}
                >
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "Flask was created by Armin Ronacher and first released in 2010.",
                      "The name 'Flask' is a joke — it's a smaller version of 'Bottle' (another Python micro-framework).",
                      "Pinterest, LinkedIn, and Netflix have used Flask for parts of their backend systems.",
                      "Flask has no built-in database or form validation — this keeps it lightweight and flexible.",
                      "You can extend Flask with hundreds of community plugins called Flask Extensions.",
                      "Flask uses Werkzeug under the hood to handle HTTP and Jinja2 for HTML templates.",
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
                  className="font-mono text-white border-0 hover:opacity-80"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Flask HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80"
                  style={{ backgroundColor: ACCENT }}
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4 shrink-0">
                      <Play className="w-6 h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      Practice in the Flask Sandbox
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Write and run Flask code directly in your browser — no
                    installation needed. Perfect for beginners!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Flask Sandbox
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4 shrink-0">
                      <Book className="w-6 h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      Flask Interview Preparation
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Get ready for Flask interviews with common questions and
                    clear, beginner-friendly answers.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80"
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

      {/* ── Scrollbar & font styles ─────────────────────────────────────────── */}
      <style>{`
        aside::-webkit-scrollbar { width: 6px; }
        aside::-webkit-scrollbar-track { background: transparent; }
        aside::-webkit-scrollbar-thumb { background: #555; border-radius: 3px; }
        aside::-webkit-scrollbar-thumb:hover { background: #222; }
        code { font-family: 'Consolas', 'Monaco', 'Courier New', monospace; }
        pre  { margin: 0; }
      `}</style>
    </div>
  );
};

export default FlaskIntroPage;