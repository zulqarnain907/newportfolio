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
const ACCENT = "#61DAFB"; // React blue/cyan

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "React Native Tutorial",
    items: [
      "React Native HOME",
      "React Native Introduction",
      "React Native Setup",
      "React Native First App",
      "React Native JSX",
      "React Native Components",
      "React Native Props",
      "React Native State",
      "React Native Lifecycle",
      "React Native Events",
      "React Native Style",
      "React Native Flexbox",
      "React Native Navigation",
      "React Native Lists",
      "React Native Forms",
      "React Native API Calls",
      "React Native Hooks",
      "React Native useEffect",
      "React Native useContext",
      "React Native Redux",
      "React Native Animations",
      "React Native Camera",
      "React Native Maps",
      "React Native Storage",
    ],
  },
  {
    title: "Core Components",
    items: [
      "View",
      "Text",
      "Image",
      "ScrollView",
      "TextInput",
      "Button",
      "TouchableOpacity",
      "FlatList",
      "SectionList",
      "Modal",
      "ActivityIndicator",
      "StatusBar",
    ],
  },
  {
    title: "Navigation",
    items: [
      "Stack Navigator",
      "Tab Navigator",
      "Drawer Navigator",
      "Nested Navigators",
      "Deep Linking",
    ],
  },
  {
    title: "Resources",
    items: [
      "Official Docs",
      "Components Gallery",
      "UI Libraries",
      "Testing",
      "Deployment",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeComponent = `// A simple React Native component
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Greeting = ({ name }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello, {name}! 👋</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  text: {
    fontSize: 18,
    color: '#333',
  },
});

export default Greeting;`;

const codeState = `import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.countText}>Count: {count}</Text>
      <Button title="Increment" onPress={() => setCount(count + 1)} />
      <Button title="Reset" onPress={() => setCount(0)} color="#ff6b6b" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  countText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
});`;

const codeFlexbox = `// Flexbox layout example
import { View, Text, StyleSheet } from 'react-native';

const FlexboxDemo = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text>Header</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.sidebar}>
          <Text>Sidebar</Text>
        </View>
        <View style={styles.main}>
          <Text>Main Content</Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Text>Footer</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 60,
    backgroundColor: '#61DAFB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 200,
    backgroundColor: '#f0f0f0',
  },
  main: {
    flex: 1,
    backgroundColor: '#fff',
  },
  footer: {
    height: 50,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
});`;

const codeFlatList = `import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';

const data = [
  { id: '1', name: 'Alice', age: 25 },
  { id: '2', name: 'Bob', age: 30 },
  { id: '3', name: 'Charlie', age: 28 },
];

const UserList = () => {
  const renderItem = ({ item }) => (
    <View style={styles.userCard}>
      <Text style={styles.userName}>{item.name}</Text>
      <Text style={styles.userAge}>Age: {item.age}</Text>
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
  userCard: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  userAge: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});`;

const codeAPI = `import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';

const APIDemo = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#61DAFB" />
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      renderItem={({ item }) => (
        <View style={styles.post}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.body}>{item.body}</Text>
        </View>
      )}
      keyExtractor={item => item.id.toString()}
    />
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  post: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  body: {
    fontSize: 14,
    color: '#666',
  },
});`;

const codeNavigation = `// App.js - Stack Navigator setup
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button, View, Text } from 'react-native';

const Stack = createNativeStackNavigator();

const HomeScreen = ({ navigation }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Home Screen</Text>
    <Button
      title="Go to Details"
      onPress={() => navigation.navigate('Details', { itemId: 42 })}
    />
  </View>
);

const DetailsScreen = ({ route, navigation }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Details Screen</Text>
    <Text>Item ID: {route.params.itemId}</Text>
  </View>
);

const App = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default App;`;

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
const ReactNativeIntroPage = () => {
  const [activeItem, setActiveItem] = useState("React Native Introduction");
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
          title="React Native Tutorial"
          icon={<Smartphone className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#61DAFB]"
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
              <span>React Native</span>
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
                React Native HOME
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
                React Native Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Build native mobile apps using JavaScript and React
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">📱</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Build for iOS & Android — write once, run anywhere!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    React Native lets you build real mobile apps using JavaScript and React.
                    No need to learn Swift for iOS or Kotlin for Android. If you know React for web,
                    you're already 80% there!
                  </p>
                </div>
              </div>

              {/* ── What is React Native ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is React Native? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">React Native</strong> is a framework created by Meta (Facebook)
                    that lets you build <strong className="text-gray-900">native mobile apps</strong> using{" "}
                    <strong className="text-gray-900">JavaScript</strong> and{" "}
                    <strong className="text-gray-900">React</strong>.
                  </p>
                  <p>
                    Unlike web-based solutions like Cordova or Ionic, React Native apps are{" "}
                    <strong className="text-gray-900">truly native</strong> — they use the same UI building blocks
                    as traditional iOS and Android apps. This means your app will feel and perform like a native app.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🎯</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Think of React Native as a universal remote that works with both iOS and Android.
                    Instead of learning two different remotes (Swift for iOS, Kotlin for Android),
                    you learn one language (JavaScript) and React Native translates it to work perfectly on both platforms.
                  </p>
                </div>
              </section>

              {/* ── Why React Native ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why React Native? 🚀</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "⚡", title: "Fast Development",     desc: "Hot reloading shows changes instantly. Save and see updates without recompiling.",       border: "border-blue-400" },
                    { emoji: "📱", title: "Cross-Platform",       desc: "One codebase works for both iOS and Android apps. Save time and money.",                 border: "border-green-500" },
                    { emoji: "🎨", title: "Native Performance",   desc: "Uses native components, not web views. Smooth animations and fast rendering.",           border: "border-yellow-400" },
                    { emoji: "👥", title: "Huge Community",       desc: "Backed by Facebook and thousands of developers. Tons of libraries and resources.",        border: "border-red-400" },
                    { emoji: "💼", title: "Used by Big Companies", desc: "Facebook, Instagram, Uber, Discord, Shopify, and many more use React Native.",          border: "border-purple-400" },
                    { emoji: "🔄", title: "Code Reusability",     desc: "Share up to 90% of code between iOS, Android, and even web (React Native Web).",          border: "border-orange-400" },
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

              {/* ── How It Works ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>How React Native Works 🔧</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  React Native works differently from traditional hybrid frameworks.
                  Instead of rendering HTML in a WebView, React Native communicates with
                  the native platform to render <strong>real native components</strong>.
                </p>

                <div className="bg-gray-50 rounded-lg p-6 my-6">
                  <div className="flex flex-col sm:flex-row items-center justify-around gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-2xl">📝</span>
                      </div>
                      <p className="font-bold text-sm">JavaScript Code</p>
                      <p className="text-xs text-gray-500">You write React components</p>
                    </div>
                    <ArrowRight className="w-8 h-8 text-gray-400 hidden sm:block" />
                    <div className="text-center">
                      <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-2xl">⚡</span>
                      </div>
                      <p className="font-bold text-sm">React Native "Bridge"</p>
                      <p className="text-xs text-gray-500">Translates to native</p>
                    </div>
                    <ArrowRight className="w-8 h-8 text-gray-400 hidden sm:block" />
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-2xl">📱</span>
                      </div>
                      <p className="font-bold text-sm">Native App</p>
                      <p className="text-xs text-gray-500">iOS UIKit or Android View</p>
                    </div>
                  </div>
                </div>

                <ExplainTable
                  rows={[
                    { concept: "Bridge", explanation: "The communication layer between JavaScript and native code. It serializes messages and passes them between the two environments." },
                    { concept: "Native Modules", explanation: "JavaScript APIs that let you access device features like Camera, GPS, Contacts, etc." },
                    { concept: "Shadow Tree", explanation: "React Native maintains a virtual representation of the UI, then calculates the minimal changes needed." },
                  ]}
                />
              </section>

              {/* ── Core Components ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Core Components 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  React Native provides a set of built-in components that map directly to native UI elements.
                  Here are the most common ones you'll use:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {[
                    { name: "View", desc: "A container that supports layout with Flexbox. Like a <div> in web.", color: "bg-blue-50 border-blue-400" },
                    { name: "Text", desc: "Displays text. All text must be inside a Text component.", color: "bg-green-50 border-green-400" },
                    { name: "Image", desc: "Shows images from local files or network URLs.", color: "bg-yellow-50 border-yellow-400" },
                    { name: "TextInput", desc: "Text input field for user input. Keyboard appears on focus.", color: "bg-purple-50 border-purple-400" },
                    { name: "Button", desc: "A simple button that calls a function when pressed.", color: "bg-red-50 border-red-400" },
                    { name: "ScrollView", desc: "A scrolling container for content that's larger than the screen.", color: "bg-orange-50 border-orange-400" },
                    { name: "FlatList", desc: "High-performance list for large datasets with lazy loading.", color: "bg-indigo-50 border-indigo-400" },
                    { name: "TouchableOpacity", desc: "Makes any view tappable with opacity feedback.", color: "bg-pink-50 border-pink-400" },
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

                <CodeBlock id="component" code={codeComponent} label="Basic Component" {...cbp} />
              </section>

              {/* ── State Management ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>State & Props 🗂️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Just like React for web, React Native uses <strong className="text-gray-900">props</strong> for
                  passing data down and <strong className="text-gray-900">state</strong> for data that changes over time.
                </p>

                <CodeBlock id="state" code={codeState} label="Using State" {...cbp} />

                <ExplainTable
                  rows={[
                    { concept: "Props", explanation: "Read-only data passed from parent to child. Cannot be changed by the child component." },
                    { concept: "State", explanation: "Mutable data managed within a component. When state changes, the component re-renders." },
                    { concept: "useState", explanation: "React Hook that lets you add state to functional components." },
                  ]}
                />

                <TipBox emoji="💡" title="Pro Tip" color="blue">
                  State changes trigger re-renders. Keep state as minimal as possible and derive everything else
                  during rendering. Use multiple useState calls instead of one big state object.
                </TipBox>
              </section>

              {/* ── Styling & Flexbox ────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Styling with Flexbox 🎨</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  React Native uses a CSS-like styling system powered by Flexbox.
                  All components accept a <code className="bg-gray-200 px-2 py-1 rounded">style</code> prop.
                </p>

                <div className="my-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm font-bold mb-2">✨ Key Differences from CSS:</p>
                  <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5">
                    <li>Properties are written in <strong className="font-mono">camelCase</strong> (backgroundColor instead of background-color)</li>
                    <li>All dimensions are unitless (represent density-independent pixels)</li>
                    <li>Flexbox is <strong>enabled by default</strong> (display: flex)</li>
                    <li>No inheritance except for Text components</li>
                    <li>Use <strong className="font-mono">StyleSheet.create()</strong> for better performance</li>
                  </ul>
                </div>

                <CodeBlock id="flexbox" code={codeFlexbox} label="Flexbox Layout" {...cbp} />
              </section>

              {/* ── Lists ────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Rendering Lists 📋</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  For displaying lists of data, React Native provides two specialized components:
                  <strong className="text-gray-900"> FlatList</strong> (for large, scrolling lists) and{" "}
                  <strong className="text-gray-900"> SectionList</strong> (for grouped data).
                </p>

                <CodeBlock id="flatlist" code={codeFlatList} label="FlatList Example" {...cbp} />

                <TipBox emoji="⚡" title="Performance Tip" color="green">
                  Always use FlatList instead of ScrollView for long lists.
                  FlatList only renders items that are visible on screen, saving memory and improving performance.
                  It's like a smart, lazy-loading list!
                </TipBox>
              </section>

              {/* ── API Calls ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Making API Calls 🌐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  React Native supports the standard web Fetch API, making it easy to fetch data from servers.
                  Combine with <code className="bg-gray-200 px-2 py-1 rounded">useState</code> and{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded">useEffect</code> for data fetching.
                </p>

                <CodeBlock id="api" code={codeAPI} label="API Call Example" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Pattern", "What it does", "When to use"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["useEffect with []", "Fetch on component mount", "Loading initial data when screen opens"],
                        ["Loading state", "Show spinner while fetching", "Give users visual feedback"],
                        ["Error handling", "Catch and display errors", "Handle network failures gracefully"],
                        ["Refresh control", "Pull to refresh", "Allow users to manually refresh data"],
                      ].map(([pattern, what, when]) => (
                        <tr key={pattern} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs" style={{ color: ACCENT }}>{pattern}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{what}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs">{when}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Navigation ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Navigation 🧭</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  React Native doesn't include built-in navigation, but{" "}
                  <strong className="text-gray-900">React Navigation</strong> is the
                  go-to solution. It provides stack navigation (push/pop screens),
                  tab navigation, drawer navigation, and more.
                </p>

                <CodeBlock id="navigation" code={codeNavigation} label="Stack Navigator Setup" {...cbp} />

                {/* Navigation types */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
                  {[
                    { name: "Stack Navigator", desc: "Pushes/pops screens like a stack. Great for drill-down flows.", emoji: "📚" },
                    { name: "Tab Navigator", desc: "Bottom or top tabs for switching between main sections.", emoji: "📱" },
                    { name: "Drawer Navigator", desc: "Side menu that slides in from left/right.", emoji: "🗄️" },
                  ].map(({ name, desc, emoji }) => (
                    <div
                      key={name}
                      className="p-3 sm:p-4 rounded-lg bg-gray-50 border border-gray-200"
                    >
                      <div className="text-2xl mb-2">{emoji}</div>
                      <p className="font-bold text-gray-900 text-sm mb-1">{name}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Popular Libraries ────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Popular React Native Libraries 📚</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  The React Native ecosystem is rich with high-quality libraries for common needs:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "React Navigation", tag: "Navigation", desc: "The most popular navigation library for React Native.", color: "border-blue-400" },
                    { name: "React Native Vector Icons", tag: "UI", desc: "Thousands of customizable icons (FontAwesome, Material, etc.).", color: "border-green-400" },
                    { name: "React Native Async Storage", tag: "Storage", desc: "Simple, unencrypted, asynchronous, persistent storage.", color: "border-yellow-400" },
                    { name: "React Native Gesture Handler", tag: "Gestures", desc: "Declarative API for handling complex touch gestures.", color: "border-red-400" },
                    { name: "React Native Reanimated", tag: "Animations", desc: "High-performance animations with declarative API.", color: "border-purple-400" },
                    { name: "React Native Camera", tag: "Camera", desc: "Camera component for taking photos and videos.", color: "border-orange-400" },
                    { name: "React Native Maps", tag: "Maps", desc: "Google Maps and Apple Maps component.", color: "border-indigo-400" },
                    { name: "React Native Firebase", tag: "Backend", desc: "Firebase services (auth, database, analytics, etc.).", color: "border-pink-400" },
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
                        <p className="font-bold text-gray-900 text-sm mb-0.5">{name}</p>
                        <p className="text-xs text-gray-600 m-0">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <TipBox emoji="⚠️" title="Library Selection" color="yellow">
                  Always check GitHub stars, maintenance status, and compatibility
                  before adding a library. Stick to well-established libraries for
                  production apps.
                </TipBox>
              </section>

              {/* ── Setting Up ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Setting Up Your First Project 🚀</SectionHeading>
                <div className="bg-gray-900 text-white rounded-lg p-4 sm:p-6 mb-4 overflow-x-auto">
                  <pre className="text-xs sm:text-sm font-mono">
                    <code>{`# Install React Native CLI
npm install -g react-native-cli

# Create a new project
npx react-native init MyFirstApp

# Navigate to project
cd MyFirstApp

# Run on iOS (Mac only)
npx react-native run-ios

# Run on Android
npx react-native run-android

# Or use Expo (easier for beginners)
npx create-expo-app MyExpoApp
cd MyExpoApp
npx expo start`}</code>
                  </pre>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
                    <p className="font-bold text-gray-900 mb-2">✅ React Native CLI</p>
                    <p className="text-xs text-gray-600">
                      Full control, native modules, best for complex apps.
                      Requires Xcode (iOS) and Android Studio setup.
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                    <p className="font-bold text-gray-900 mb-2">✅ Expo</p>
                    <p className="text-xs text-gray-600">
                      Faster setup, no native code required, great for beginners.
                      Includes many built-in APIs. Can eject if needed.
                    </p>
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
                        {["Component", "Purpose", "Key Props"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["View", "Container for other components", "style, onLayout, testID"],
                        ["Text", "Display text content", "style, numberOfLines, onPress"],
                        ["Image", "Show images", "source, style, resizeMode"],
                        ["TextInput", "User text input", "value, onChangeText, placeholder"],
                        ["Button", "Simple button", "title, onPress, color"],
                        ["FlatList", "Scrollable list", "data, renderItem, keyExtractor"],
                        ["ScrollView", "Scrolling container", "horizontal, pagingEnabled"],
                        ["TouchableOpacity", "Tappable with feedback", "onPress, activeOpacity"],
                        ["Modal", "Overlay dialog", "visible, animationType, transparent"],
                        ["ActivityIndicator", "Loading spinner", "size, color, animating"],
                      ].map(([component, purpose, props]) => (
                        <tr key={component} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs" style={{ color: ACCENT }}>
                            {component}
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
                      "React Native was open-sourced by Facebook in 2015 and is used in their main apps like Facebook and Instagram.",
                      "Discord rebuilt their mobile app from native to React Native and saw a 50% reduction in development time.",
                      "Microsoft uses React Native for Windows and macOS apps, not just mobile!",
                      "The React Native 'Bridge' is being replaced by a new architecture called 'Fabric' for even better performance.",
                      "Expo, a popular toolchain for React Native, has over 100,000 apps built with it in the app stores.",
                      "You can use TypeScript with React Native for type-safe code and better developer experience.",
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
                  React Native HOME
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
                      Try React Native Online
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Use Snack (Expo) or CodeSandbox to experiment with React Native
                    code directly in your browser — no setup required!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Playground
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Official Documentation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    The official React Native docs are excellent, with interactive
                    examples and detailed explanations of every component.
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

export default ReactNativeIntroPage;