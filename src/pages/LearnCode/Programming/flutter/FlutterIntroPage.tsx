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
  Smartphone,
 
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#02569B"; // Flutter blue
// const ACCENT_LIGHT = "#40D0FD"; // Flutter light blue

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Flutter Tutorial",
    items: [
      "Flutter HOME",
      "Flutter Introduction",
      "Flutter Installation",
      "Flutter First App",
      "Flutter Architecture",
      "Flutter Widgets",
      "Flutter State Management",
      "Flutter Layouts",
      "Flutter Navigation",
      "Flutter Lists",
      "Flutter Forms",
      "Flutter API Calls",
      "Flutter Animations",
      "Flutter Firebase",
      "Flutter Database",
      "Flutter Testing",
      "Flutter Deployment",
    ],
  },
  {
    title: "Widget Catalog",
    items: [
      "Container",
      "Row & Column",
      "Stack",
      "ListView",
      "GridView",
      "Text",
      "Image",
      "Icon",
      "Button",
      "TextField",
      "Card",
      "AppBar",
      "Drawer",
      "BottomNavigationBar",
      "TabBar",
      "Dialog",
      "SnackBar",
    ],
  },
  {
    title: "State Management",
    items: [
      "setState",
      "InheritedWidget",
      "Provider",
      "Riverpod",
      "BLoC",
      "GetX",
      "MobX",
      "Redux",
    ],
  },
  {
    title: "Resources",
    items: [
      "Official Docs",
      "Widget Catalog",
      "Packages",
      "Codelabs",
      "Community",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeWidget = `// A simple Flutter widget
import 'package:flutter/material.dart';

class Greeting extends StatelessWidget {
  final String name;
  
  const Greeting({Key? key, required this.name}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.all(20),
      color: Colors.grey[200],
      child: Text(
        'Hello, $name! 👋',
        style: TextStyle(
          fontSize: 18,
          color: Colors.grey[800],
        ),
      ),
    );
  }
}`;

const codeStatefulWidget = `import 'package:flutter/material.dart';

class Counter extends StatefulWidget {
  @override
  _CounterState createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int _count = 0;

  void _increment() {
    setState(() {
      _count++;
    });
  }

  void _reset() {
    setState(() {
      _count = 0;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text(
              'Count: $_count',
              style: TextStyle(fontSize: 32, fontWeight: FontWeight.bold),
            ),
            SizedBox(height: 20),
            ElevatedButton(
              onPressed: _increment,
              child: Text('Increment'),
            ),
            SizedBox(height: 10),
            ElevatedButton(
              onPressed: _reset,
              style: ElevatedButton.styleFrom(
                backgroundColor: Colors.red,
              ),
              child: Text('Reset'),
            ),
          ],
        ),
      ),
    );
  }
}`;

const codeLayout = `import 'package:flutter/material.dart';

class LayoutDemo extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Flexbox Layout Demo'),
        backgroundColor: Colors.blue,
      ),
      body: Column(
        children: [
          // Header
          Container(
            height: 60,
            color: Colors.lightBlue,
            child: Center(child: Text('Header')),
          ),
          // Content (Row with sidebar + main)
          Expanded(
            child: Row(
              children: [
                // Sidebar
                Container(
                  width: 200,
                  color: Colors.grey[300],
                  child: Center(child: Text('Sidebar')),
                ),
                // Main content
                Expanded(
                  child: Container(
                    color: Colors.white,
                    child: Center(child: Text('Main Content')),
                  ),
                ),
              ],
            ),
          ),
          // Footer
          Container(
            height: 50,
            color: Colors.grey[800],
            child: Center(
              child: Text(
                'Footer',
                style: TextStyle(color: Colors.white),
              ),
            ),
          ),
        ],
      ),
    );
  }
}`;

const codeList = `import 'package:flutter/material.dart';

class User {
  final String id;
  final String name;
  final int age;

  User({required this.id, required this.name, required this.age});
}

class UserList extends StatelessWidget {
  final List<User> users = [
    User(id: '1', name: 'Alice', age: 25),
    User(id: '2', name: 'Bob', age: 30),
    User(id: '3', name: 'Charlie', age: 28),
  ];

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      padding: EdgeInsets.all(16),
      itemCount: users.length,
      itemBuilder: (context, index) {
        final user = users[index];
        return Card(
          margin: EdgeInsets.only(bottom: 12),
          child: ListTile(
            title: Text(
              user.name,
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
            ),
           subtitle: Text('Age: \${user.age}'),
            leading: CircleAvatar(
              child: Text(user.name[0]),
            ),
          ),
        );
      },
    );
  }
}`;

const codeAPI = `import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

class Post {
  final int id;
  final String title;
  final String body;

  Post({required this.id, required this.title, required this.body});

  factory Post.fromJson(Map<String, dynamic> json) {
    return Post(
      id: json['id'],
      title: json['title'],
      body: json['body'],
    );
  }
}

class APIDemo extends StatefulWidget {
  @override
  _APIDemoState createState() => _APIDemoState();
}

class _APIDemoState extends State<APIDemo> {
  List<Post> posts = [];
  bool isLoading = true;

  @override
  void initState() {
    super.initState();
    fetchPosts();
  }

  Future<void> fetchPosts() async {
    try {
      final response = await http.get(
        Uri.parse('https://jsonplaceholder.typicode.com/posts'),
      );
      
      if (response.statusCode == 200) {
        List<dynamic> data = json.decode(response.body);
        setState(() {
          posts = data.map((json) => Post.fromJson(json)).toList();
          isLoading = false;
        });
      }
    } catch (e) {
      print('Error: $e');
      setState(() => isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (isLoading) {
      return Center(child: CircularProgressIndicator());
    }

    return ListView.builder(
      itemCount: posts.length,
      itemBuilder: (context, index) {
        final post = posts[index];
        return Card(
          margin: EdgeInsets.all(8),
          child: ListTile(
            title: Text(
              post.title,
              style: TextStyle(fontWeight: FontWeight.bold),
            ),
            subtitle: Text(post.body),
          ),
        );
      },
    );
  }
}`;

const codeNavigation = `// main.dart - Navigation setup
import 'package:flutter/material.dart';

void main() => runApp(MyApp());

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Navigation Demo',
      initialRoute: '/',
      routes: {
        '/': (context) => HomeScreen(),
        '/details': (context) => DetailsScreen(),
      },
    );
  }
}

class HomeScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Home')),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            Navigator.pushNamed(
              context,
              '/details',
              arguments: {'itemId': 42},
            );
          },
          child: Text('Go to Details'),
        ),
      ),
    );
  }
}

class DetailsScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final args = ModalRoute.of(context)!.settings.arguments as Map;
    
    return Scaffold(
      appBar: AppBar(title: Text('Details')),
      body: Center(
        child: Text('Item ID: \${args['itemId']}'),
      ),
    );
  }
}`;

const codeProvider = `// Using Provider for state management
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

// Model
class CounterModel extends ChangeNotifier {
  int _count = 0;

  int get count => _count;

  void increment() {
    _count++;
    notifyListeners();
  }

  void reset() {
    _count = 0;
    notifyListeners();
  }
}

// Main app
void main() {
  runApp(
    ChangeNotifierProvider(
      create: (context) => CounterModel(),
      child: MyApp(),
    ),
  );
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: CounterScreen(),
    );
  }
}

class CounterScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final counter = Provider.of<CounterModel>(context);

    return Scaffold(
      appBar: AppBar(title: Text('Provider Demo')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text(
              'Count: \${counter.count}',
              style: TextStyle(fontSize: 32),
            ),
            ElevatedButton(
              onPressed: counter.increment,
              child: Text('Increment'),
            ),
            ElevatedButton(
              onPressed: counter.reset,
              child: Text('Reset'),
            ),
          ],
        ),
      ),
    );
  }
}`;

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
  rows: { concept: string; explanation: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        📚 Key Concepts Explained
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

// ─── Page ─────────────────────────────────────────────────────────────────────
const FlutterIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Flutter Introduction");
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
          title="Flutter Tutorial"
          icon={<Smartphone className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#02569B]"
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
              <span>Flutter</span>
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
                Flutter HOME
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
                Flutter Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Build beautiful native apps for iOS, Android, Web, and Desktop — from a single codebase
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    One codebase. Six platforms. Unlimited possibilities!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Flutter is Google's UI toolkit for building natively compiled applications for
                    mobile (iOS, Android), web, desktop (Windows, macOS, Linux), and embedded devices
                    — all from a single codebase. If you know object-oriented programming, you're ready to start!
                  </p>
                </div>
              </div>

              {/* ── What is Flutter ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Flutter? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Flutter</strong> is Google's open-source framework for
                    building cross-platform apps using the{" "}
                    <strong className="text-gray-900">Dart programming language</strong>. Unlike other
                    cross-platform solutions, Flutter doesn't rely on web technologies — it compiles
                    directly to native ARM code for blazing-fast performance.
                  </p>
                  <p>
                    What makes Flutter unique is its <strong className="text-gray-900">"everything is a widget"</strong> philosophy.
                    Every UI element — from a simple button to complex layouts — is a widget. This makes
                    Flutter incredibly flexible and expressive.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🎨</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Think of Flutter as a universal paintbrush that can create the same masterpiece
                    on any canvas — canvas (iOS, Android, Web, Desktop). Instead of learning different
                    painting techniques for each canvas, you learn one framework (Flutter) and it handles
                    the platform differences for you, while giving you complete control over every pixel.
                  </p>
                </div>
              </section>

              {/* ── Why Flutter ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Flutter? 🚀</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "⚡", title: "Hot Reload", desc: "See changes instantly without losing state. Fastest development cycle in mobile development.", border: "border-blue-400" },
                    { emoji: "🎨", title: "Beautiful UI", desc: "Rich set of Material Design and Cupertino widgets for pixel-perfect UIs on both platforms.", border: "border-green-500" },
                    { emoji: "📱", title: "Cross-Platform", desc: "One codebase runs on iOS, Android, Web, Windows, macOS, and Linux.", border: "border-yellow-400" },
                    { emoji: "🚀", title: "Native Performance", desc: "Compiles to native ARM code — no JavaScript bridge, no performance bottlenecks.", border: "border-red-400" },
                    { emoji: "🎯", title: "Expressive UI", desc: "Customize every pixel. No OEM widgets means consistent look across platforms.", border: "border-purple-400" },
                    { emoji: "👥", title: "Google Backed", desc: "Used by Google, Alibaba, BMW, eBay, and thousands of other companies worldwide.", border: "border-orange-400" },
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

              {/* ── Architecture ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Flutter Architecture 🏗️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Flutter's architecture is built on three layers, with the framework at its core:
                </p>

                <div className="bg-gray-50 rounded-lg p-6 my-6">
                  <div className="flex flex-col gap-4">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h3 className="font-bold text-gray-900">Framework (Dart)</h3>
                      <p className="text-sm text-gray-600">Material, Cupertino, Widgets, Rendering, Animation, Gestures</p>
                    </div>
                    <div className="border-l-4 border-green-500 pl-4">
                      <h3 className="font-bold text-gray-900">Engine (C++)</h3>
                      <p className="text-sm text-gray-600">Skia graphics, Text layout, Dart runtime, Platform channels</p>
                    </div>
                    <div className="border-l-4 border-yellow-500 pl-4">
                      <h3 className="font-bold text-gray-900">Embedder (Platform-specific)</h3>
                      <p className="text-sm text-gray-600">iOS, Android, Windows, macOS, Linux, Web — platform integration</p>
                    </div>
                  </div>
                </div>

                <ExplainTable
                  rows={[
                    { concept: "Widget", explanation: "The basic building block of Flutter UIs. Everything is a widget!" },
                    { concept: "Build method", explanation: "Describes how to display the widget based on its current configuration." },
                    { concept: "State", explanation: "Information that can change during a widget's lifetime." },
                    { concept: "StatelessWidget", explanation: "Widget whose state is immutable and never changes." },
                    { concept: "StatefulWidget", explanation: "Widget whose state can change over time." },
                  ]}
                />
              </section>

              {/* ── Widgets ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Widgets — Everything is a Widget! 🧩</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  In Flutter, <strong className="text-gray-900">everything is a widget</strong> — buttons, text,
                  layouts, padding, even your app itself! Widgets are immutable and can be composed to
                  create complex UIs.
                </p>

                <CodeBlock id="widget" code={codeWidget} label="Basic StatelessWidget" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {[
                    { type: "StatelessWidget", desc: "Widgets that don't change after they're built. Perfect for static content.", color: "bg-blue-50 border-blue-400" },
                    { type: "StatefulWidget", desc: "Widgets that can rebuild when their internal state changes.", color: "bg-green-50 border-green-400" },
                    { type: "InheritedWidget", desc: "Widget that propagates data down the widget tree efficiently.", color: "bg-purple-50 border-purple-400" },
                  ].map(({ type, desc, color }) => (
                    <div
                      key={type}
                      className={`p-3 sm:p-4 rounded-lg border-l-4 ${color}`}
                    >
                      <p className="font-bold text-gray-900 text-sm mb-1">{type}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>

                <CodeBlock id="stateful" code={codeStatefulWidget} label="StatefulWidget Example" {...cbp} />
              </section>

              {/* ── Layouts ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Layouts with Flexbox-like System 📐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Flutter uses a flexible layout system similar to CSS Flexbox but more powerful.
                  The main layout widgets are <code className="bg-gray-200 px-2 py-1 rounded">Row</code>,
                  <code className="bg-gray-200 px-2 py-1 rounded">Column</code>, and{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded">Stack</code>.
                </p>

                <div className="my-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm font-bold mb-2">🎯 Key Layout Concepts:</p>
                  <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5">
                    <li><strong>Row</strong> - Arranges children horizontally</li>
                    <li><strong>Column</strong> - Arranges children vertically</li>
                    <li><strong>Stack</strong> - Positions children relative to edges (like absolute positioning)</li>
                    <li><strong>Expanded</strong> - Makes a child take up remaining space (like flex: 1)</li>
                    <li><strong>Container</strong> - Combines painting, positioning, and sizing</li>
                  </ul>
                </div>

                <CodeBlock id="layout" code={codeLayout} label="Flexbox Layout" {...cbp} />
              </section>

              {/* ── Lists ─────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Efficient Lists with ListView 📋</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Flutter provides powerful list widgets that are lazy-loaded for optimal performance.
                  <code className="bg-gray-200 px-2 py-1 rounded">ListView.builder</code> creates items on-demand
                  as they scroll into view.
                </p>

                <CodeBlock id="list" code={codeList} label="ListView Example" {...cbp} />

                <TipBox emoji="⚡" title="Performance Tip" color="green">
                  Always use <code className="bg-gray-200 px-1 rounded">ListView.builder</code> or{" "}
                  <code className="bg-gray-200 px-1 rounded">GridView.builder</code> for long lists.
                  They only build visible items, saving memory and improving performance significantly.
                </TipBox>
              </section>

              {/* ── API Calls ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Making API Calls 🌐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Flutter uses the <code className="bg-gray-200 px-2 py-1 rounded">http</code> package for
                  network requests. Combine with <code className="bg-gray-200 px-2 py-1 rounded">FutureBuilder</code>
                  or <code className="bg-gray-200 px-2 py-1 rounded">async/await</code> for clean async code.
                </p>

                <CodeBlock id="api" code={codeAPI} label="API Call Example" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Package", "Purpose", "Popularity"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["http", "Basic HTTP requests", "Most popular"],
                        ["dio", "Advanced HTTP client with interceptors", "High"],
                        ["chopper", "Retrofit-like HTTP client", "Medium"],
                        ["graphql", "GraphQL client", "Medium"],
                      ].map(([pkg, purpose, pop]) => (
                        <tr key={pkg} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs" style={{ color: ACCENT }}>{pkg}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{purpose}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs">{pop}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Navigation ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Navigation & Routing 🧭</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Flutter comes with a built-in navigation system using a stack (similar to web browsers).
                  You can use named routes for organized navigation or push/pop screens directly.
                </p>

                <CodeBlock id="navigation" code={codeNavigation} label="Named Routes Navigation" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
                  {[
                    { method: "Navigator.push()", desc: "Push a new route onto the stack", emoji: "➡️" },
                    { method: "Navigator.pop()", desc: "Pop the current route (go back)", emoji: "⬅️" },
                    { method: "Navigator.pushNamed()", desc: "Push using a named route", emoji: "📛" },
                    { method: "Navigator.pushReplacement()", desc: "Replace current route", emoji: "🔄" },
                  ].map(({ method, desc, emoji }) => (
                    <div
                      key={method}
                      className="p-3 sm:p-4 rounded-lg bg-gray-50 border border-gray-200"
                    >
                      <div className="text-xl mb-1">{emoji}</div>
                      <p className="font-mono text-xs font-bold text-gray-900 mb-1">{method}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── State Management ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>State Management 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  State management is crucial in Flutter. While <code className="bg-gray-200 px-2 py-1 rounded">setState</code> works
                  for simple cases, production apps use robust solutions like Provider, Riverpod, or BLoC.
                </p>

                <CodeBlock id="provider" code={codeProvider} label="Provider Pattern" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 my-6">
                  {[
                    { name: "Provider", desc: "Simple and recommended by Google", pros: "Easy to learn, minimal boilerplate" },
                    { name: "Riverpod", desc: "Provider 2.0 — compile-safe and testable", pros: "No BuildContext needed" },
                    { name: "BLoC", desc: "Business Logic Component — event-driven", pros: "Great for complex apps" },
                    { name: "GetX", desc: "All-in-one: state, navigation, DI", pros: "Very minimal code" },
                  ].map(({ name, desc, pros }) => (
                    <div
                      key={name}
                      className="p-3 rounded-lg bg-gray-50 border border-gray-200"
                    >
                      <p className="font-bold text-gray-900 text-sm mb-1">{name}</p>
                      <p className="text-xs text-gray-600 mb-2">{desc}</p>
                      <p className="text-xs text-green-600">✓ {pros}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="💡" title="Google's Recommendation" color="blue">
                  Google recommends starting with <strong>Provider</strong> for most apps.
                  It's simple, well-documented, and sufficient for a wide range of applications.
                  For larger apps, consider Riverpod or BLoC.
                </TipBox>
              </section>

              {/* ── Popular Packages ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Essential Flutter Packages 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  The Flutter ecosystem has thousands of packages on pub.dev. Here are the most essential ones:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "provider", tag: "State", desc: "State management made simple and scalable.", color: "border-blue-400" },
                    { name: "http", tag: "Network", desc: "Making HTTP requests to REST APIs.", color: "border-green-400" },
                    { name: "shared_preferences", tag: "Storage", desc: "Simple key-value storage (like localStorage).", color: "border-yellow-400" },
                    { name: "sqflite", tag: "Database", desc: "SQLite database for local storage.", color: "border-red-400" },
                    { name: "firebase_core", tag: "Backend", desc: "Firebase integration — auth, database, analytics.", color: "border-purple-400" },
                    { name: "flutter_bloc", tag: "State", desc: "BLoC state management implementation.", color: "border-orange-400" },
                    { name: "cached_network_image", tag: "Images", desc: "Cached network images with placeholder support.", color: "border-indigo-400" },
                    { name: "image_picker", tag: "Camera", desc: "Pick images from camera or gallery.", color: "border-pink-400" },
                    { name: "url_launcher", tag: "Links", desc: "Launch URLs, emails, phone calls.", color: "border-teal-400" },
                    { name: "flutter_local_notifications", tag: "Notifications", desc: "Local push notifications.", color: "border-cyan-400" },
                  ].map(({ name, tag, desc, color }) => (
                    <div
                      key={name}
                      className={`flex items-start gap-3 p-3 sm:p-4 rounded-lg border-l-4 ${color} bg-gray-50 hover:bg-white hover:shadow-sm transition-all`}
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
                        <p className="font-bold text-gray-900 text-sm mb-0.5 font-mono">{name}</p>
                        <p className="text-xs text-gray-600 m-0">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <TipBox emoji="⚠️" title="Package Quality" color="yellow">
                  Always check: <strong>pub points</strong> (score), <strong>likes</strong>,{" "}
                  <strong>maintenance status</strong>, and <strong>Flutter compatibility</strong> before
                  adding a package to your project.
                </TipBox>
              </section>

              {/* ── Getting Started ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Getting Started 🚀</SectionHeading>
                <div className="bg-gray-900 text-white rounded-lg p-4 sm:p-6 mb-4 overflow-x-auto">
                  <pre className="text-xs sm:text-sm font-mono">
                    <code>{`# Install Flutter SDK
# Visit https://docs.flutter.dev/get-started/install

# Verify installation
flutter doctor

# Create a new project
flutter create my_first_app

# Navigate to project
cd my_first_app

# List available devices
flutter devices

# Run on connected device/emulator
flutter run

# For web support
flutter run -d chrome

# Build for production
flutter build apk    # Android
flutter build ios    # iOS
flutter build web    # Web`}</code>
                  </pre>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
                    <div className="text-2xl mb-2">🖥️</div>
                    <p className="font-bold text-gray-900 mb-1">Android Studio</p>
                    <p className="text-xs text-gray-600">Full IDE with excellent Flutter plugin support</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                    <div className="text-2xl mb-2">✏️</div>
                    <p className="font-bold text-gray-900 mb-1">VS Code</p>
                    <p className="text-xs text-gray-600">Lightweight with great Flutter extensions</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                    <div className="text-2xl mb-2">🚀</div>
                    <p className="font-bold text-gray-900 mb-1">IntelliJ IDEA</p>
                    <p className="text-xs text-gray-600">Another great option with Flutter support</p>
                  </div>
                </div>
              </section>

              {/* ── Quick Reference Cheat Sheet ───────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Widget", "Purpose", "Key Properties"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Container", "Single child layout with styling", "padding, margin, color, width, height"],
                        ["Row", "Horizontal arrangement", "mainAxisAlignment, crossAxisAlignment, children"],
                        ["Column", "Vertical arrangement", "mainAxisAlignment, crossAxisAlignment, children"],
                        ["Stack", "Positioned children", "children, alignment, fit"],
                        ["ListView", "Scrollable list", "children, scrollDirection, padding"],
                        ["GridView", "Grid of widgets", "crossAxisCount, children, padding"],
                        ["Text", "Display text", "style, textAlign, maxLines"],
                        ["Image", "Display image", "image, width, height, fit"],
                        ["Icon", "Icon from icon set", "icon, size, color"],
                        ["ElevatedButton", "Material Design button", "onPressed, child, style"],
                        ["TextField", "User text input", "controller, decoration, onChanged"],
                        ["Card", "Material Design card", "child, elevation, margin"],
                      ].map(([widget, purpose, props]) => (
                        <tr key={widget} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs" style={{ color: ACCENT }}>
                            {widget}
                          </td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs sm:text-sm">{purpose}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-500">{props}</td>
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
                      "Flutter was announced at Mobile World Congress in 2015 and released its first stable version in December 2018.",
                      "Flutter doesn't use OEM widgets — it draws every pixel using Skia (the same graphics engine behind Chrome and Android).",
                      "The Flutter engine is written in C++, providing native performance and smooth 60/120fps animations.",
                      "Google uses Flutter for critical apps like Google Pay, Google Ads, and Stadia.",
                      "Flutter supports over 150+ mobile SDKs and services through its extensive package ecosystem.",
                      "You can use Flutter for embedded devices — it runs on Raspberry Pi and other ARM devices!",
                      "Flutter's hot reload can reflect code changes in milliseconds while preserving app state.",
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
                  Flutter HOME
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
                      Try Flutter Online (DartPad)
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Use DartPad by Google to experiment with Flutter code directly in your browser —
                    no installation needed! Perfect for learning the basics.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open DartPad
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Official Flutter Documentation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    The official Flutter docs are exceptional — with interactive examples,
                    codelabs, and a comprehensive widget catalog for every UI component.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Read Official Docs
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

export default FlutterIntroPage;