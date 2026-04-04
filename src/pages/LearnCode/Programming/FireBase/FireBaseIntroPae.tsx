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
  Cloud,

} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#FFA000"; 

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Firebase Tutorial",
    items: [
      "Firebase HOME",
      "Firebase Introduction",
      "Firebase Setup",
      "Firebase Authentication",
      "Firebase Realtime Database",
      "Firebase Cloud Firestore",
      "Firebase Storage",
      "Firebase Hosting",
      "Firebase Cloud Functions",
      "Firebase Cloud Messaging",
      "Firebase Analytics",
      "Firebase Crashlytics",
    ],
  },
  {
    title: "Authentication",
    items: [
      "Email/Password Auth",
      "Google Sign-In",
      "Facebook Login",
      "Twitter Login",
      "Apple Sign-In",
      "Phone Authentication",
      "Anonymous Auth",
    ],
  },
  {
    title: "Database",
    items: [
      "Realtime Database",
      "Cloud Firestore",
      "Data Modeling",
      "Security Rules",
      "Indexing",
      "Offline Support",
    ],
  },
  {
    title: "References",
    items: [
      "Firebase CLI",
      "Firebase SDKs",
      "REST API",
      "Security Rules Reference",
      "Pricing Plans",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeSetupWeb = `// Install Firebase SDK
npm install firebase

// Initialize Firebase in your app
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);`;

const codeEmailSignup = `// Create a new user with email and password
import { createUserWithEmailAndPassword } from "firebase/auth";

createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // User signed up successfully
    const user = userCredential.user;
    console.log("User created:", user.email);
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.error("Error:", errorCode, errorMessage);
  });`;

const codeEmailLogin = `// Sign in existing user
import { signInWithEmailAndPassword } from "firebase/auth";

signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // User logged in successfully
    const user = userCredential.user;
    console.log("Welcome back:", user.email);
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.error("Login failed:", errorMessage);
  });`;

const codeGoogleAuth = `// Sign in with Google
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const provider = new GoogleAuthProvider();

signInWithPopup(auth, provider)
  .then((result) => {
    // User signed in with Google
    const user = result.user;
    console.log("Google user:", user.displayName);
  })
  .catch((error) => {
    console.error("Google auth error:", error.message);
  });`;

const codeAddData = `// Add a document to Firestore
import { collection, addDoc } from "firebase/firestore";

// Add a new user document
const usersRef = collection(db, "users");
try {
  const docRef = await addDoc(usersRef, {
    name: "Alice Johnson",
    email: "alice@example.com",
    age: 28,
    city: "Berlin",
    createdAt: new Date()
  });
  console.log("Document written with ID:", docRef.id);
} catch (error) {
  console.error("Error adding document:", error);
}`;

const codeReadData = `// Read documents from Firestore
import { collection, getDocs } from "firebase/firestore";

const usersRef = collection(db, "users");
const querySnapshot = await getDocs(usersRef);

querySnapshot.forEach((doc) => {
  console.log(doc.id, "=>", doc.data());
});

// Read with query filters
import { query, where } from "firebase/firestore";

const q = query(usersRef, where("age", ">=", 18));
const adultUsers = await getDocs(q);`;

const codeRealtimeData = `// Real-time updates with onSnapshot
import { collection, onSnapshot } from "firebase/firestore";

const usersRef = collection(db, "users");

// Listen for real-time changes
const unsubscribe = onSnapshot(usersRef, (snapshot) => {
  snapshot.docChanges().forEach((change) => {
    if (change.type === "added") {
      console.log("New user:", change.doc.data());
    }
    if (change.type === "modified") {
      console.log("User updated:", change.doc.data());
    }
    if (change.type === "removed") {
      console.log("User deleted:", change.doc.data());
    }
  });
});

// Don't forget to unsubscribe when component unmounts
// unsubscribe();`;

const codeUpdateData = `// Update a document
import { doc, updateDoc } from "firebase/firestore";

const userRef = doc(db, "users", "USER_ID_HERE");
try {
  await updateDoc(userRef, {
    age: 29,
    city: "Munich"
  });
  console.log("User updated successfully!");
} catch (error) {
  console.error("Error updating:", error);
}`;

const codeDeleteData = `// Delete a document
import { doc, deleteDoc } from "firebase/firestore";

const userRef = doc(db, "users", "USER_ID_HERE");
try {
  await deleteDoc(userRef);
  console.log("User deleted successfully!");
} catch (error) {
  console.error("Error deleting:", error);
}`;

const codeSecurityRules = `// Firestore Security Rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Only authenticated users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Public read, but only authenticated can write
    match /public/{document} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Validate data on write
    match /posts/{postId} {
      allow write: if request.auth != null 
        && request.resource.data.title.size() > 0
        && request.resource.data.content.size() > 0;
    }
  }
}`;

const codeStorage = `// Upload file to Firebase Storage
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const storageRef = ref(storage, 'images/profile.jpg');
const file = document.getElementById("fileInput").files[0];

try {
  // Upload file
  const snapshot = await uploadBytes(storageRef, file);
  console.log("Uploaded a blob or file!");
  
  // Get download URL
  const downloadURL = await getDownloadURL(storageRef);
  console.log("File available at:", downloadURL);
} catch (error) {
  console.error("Upload failed:", error);
}`;

const codeCloudFunction = `// Cloud Function example
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

// HTTP trigger function
exports.helloWorld = functions.https.onRequest((request, response) => {
  response.send("Hello from Firebase!");
});

// Firestore trigger function
exports.onUserCreate = functions.firestore
  .document('users/{userId}')
  .onCreate(async (snapshot, context) => {
    const userData = snapshot.data();
    console.log("New user created:", userData.email);
    
    // Send welcome email logic here
    return null;
  });`;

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

function FeatureCard({
  emoji,
  title,
  description,
  borderColor,
}: {
  emoji: string;
  title: string;
  description: string;
  borderColor: string;
}) {
  return (
    <div className={`bg-[#E7E9EB] p-4 sm:p-5 rounded-lg border-l-4 ${borderColor}`}>
      <div className="text-2xl sm:text-3xl mb-2">{emoji}</div>
      <h3 className="font-bold text-sm sm:text-base mb-1 text-gray-900">
        {title}
      </h3>
      <p className="text-xs sm:text-sm text-gray-700 m-0">{description}</p>
    </div>
  );
}

function ExplainTable({
  rows,
}: {
  rows: { keyword: string; meaning: string }[];
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 my-6">
      <table className="w-full text-xs sm:text-sm">
        <thead className="bg-[#E7E9EB]">
          <tr>
            <th className="text-left px-4 py-3 font-bold text-gray-900">Keyword</th>
            <th className="text-left px-4 py-3 font-bold text-gray-900">Meaning</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {rows.map((row) => (
            <tr key={row.keyword} className="bg-white hover:bg-gray-50">
              <td className="px-4 py-3 font-mono text-gray-900">{row.keyword}</td>
              <td className="px-4 py-3 text-gray-600">{row.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const FirebaseIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Firebase Introduction");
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
          title="Firebase Tutorial"
          icon={<Cloud className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#FFA000]"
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
              <span>Firebase</span>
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
                Firebase HOME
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
                Firebase Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Build better apps faster — without managing servers!
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Firebase is perfect for beginners and experts alike! It handles all the complex backend infrastructure so you can focus on building amazing apps. No server management, no DevOps headaches — just code!
                  </p>
                </div>
              </div>

              {/* ── What is Firebase ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Firebase? 🔥</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Firebase</strong> is Google's comprehensive app development platform that provides a suite of tools and services to help you build, improve, and grow your apps.
                  </p>
                  <p>
                    Think of it as a <strong className="text-gray-900">backend-as-a-service (BaaS)</strong> — it handles authentication, databases, file storage, hosting, analytics, and much more, so you don't have to build these systems from scratch.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏗️</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Imagine building a house. Without Firebase, you'd need to lay the foundation, install plumbing, electricity, heating — everything from scratch. With Firebase, you get pre-built, ready-to-use modules that you can just plug in and start using immediately!
                  </p>
                </div>
              </section>

              {/* ── Firebase vs Traditional Backend ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Firebase vs Traditional Backend 🆚</SectionHeading>
                
                <div className="overflow-x-auto rounded-lg border border-gray-200 mb-6">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Feature</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Traditional Backend</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Firebase</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Server Setup", "You manage everything", "Zero setup — ready to use"],
                        ["Scaling", "You handle scaling manually", "Automatic scaling"],
                        ["Maintenance", "Regular updates & patches", "Google handles everything"],
                        ["Authentication", "Build from scratch", "Ready-to-use providers"],
                        ["Database", "Setup & optimize", "Real-time & NoSQL"],
                        ["File Storage", "Configure servers", "Simple SDK integration"],
                        ["Analytics", "Integrate separately", "Built-in & powerful"],
                        ["Cost", "Fixed server costs", "Pay-as-you-go"],
                      ].map(([feature, traditional, firebase]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-bold text-gray-900">{feature}</td>
                          <td className="px-4 py-3 text-gray-600">{traditional}</td>
                          <td className="px-4 py-3 text-gray-600" style={{ color: ACCENT }}>{firebase}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <TipBox emoji="⚡" title="The biggest advantage" color="blue">
                  Firebase lets you launch apps in weeks instead of months. You don't need a dedicated backend team — a single developer can build production-ready apps with authentication, database, and file storage!
                </TipBox>
              </section>

              {/* ── Firebase Core Features ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Firebase Core Features 🚀</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  <FeatureCard
                    emoji="🔐"
                    title="Authentication"
                    description="Email/password, Google, Facebook, Twitter, Apple, phone numbers — all with a few lines of code."
                    borderColor="border-blue-400"
                  />
                  <FeatureCard
                    emoji="🗄️"
                    title="Cloud Firestore"
                    description="Flexible, scalable NoSQL database with real-time updates and powerful queries."
                    borderColor="border-green-500"
                  />
                  <FeatureCard
                    emoji="📁"
                    title="Cloud Storage"
                    description="Secure file storage for images, videos, and user-generated content."
                    borderColor="border-yellow-400"
                  />
                  <FeatureCard
                    emoji="🌐"
                    title="Hosting"
                    description="Fast, secure, and SSL-enabled hosting for web apps and static content."
                    borderColor="border-purple-400"
                  />
                  <FeatureCard
                    emoji="⚙️"
                    title="Cloud Functions"
                    description="Run backend code automatically in response to events (no server management!)."
                    borderColor="border-orange-400"
                  />
                  <FeatureCard
                    emoji="📊"
                    title="Analytics"
                    description="Free, unlimited analytics to understand user behavior and grow your app."
                    borderColor="border-red-400"
                  />
                </div>
              </section>

              {/* ── Getting Started ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Getting Started with Firebase 🚀</SectionHeading>
                
                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <p>
                    Setting up Firebase is surprisingly simple. Here's what you need to do:
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 sm:p-6 mb-6">
                  <ol className="list-decimal list-inside space-y-3 text-sm text-gray-700">
                    <li>Go to the <a href="#" className="text-blue-600 hover:underline">Firebase Console</a> and create a new project</li>
                    <li>Register your app (web, iOS, or Android)</li>
                    <li>Copy the Firebase configuration object</li>
                    <li>Install the Firebase SDK via npm or CDN</li>
                    <li>Initialize Firebase in your app</li>
                  </ol>
                </div>

                <CodeBlock id="setup" code={codeSetupWeb} label="Firebase Setup (Web)" {...cbp} />

                <TipBox emoji="🔑" title="Keep it secret!" color="red">
                  Your Firebase config is safe to include in your web app — it's not a secret key. Security comes from <strong>Security Rules</strong> that control who can access your data!
                </TipBox>
              </section>

              {/* ── Authentication ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Authentication — Easy User Management 🔐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Firebase Auth handles user sign-up, login, and session management. It supports multiple providers with just a few lines of code!
                </p>

                <CodeBlock id="emailSignup" code={codeEmailSignup} label="Email/Password Sign Up" {...cbp} />
                <CodeBlock id="emailLogin" code={codeEmailLogin} label="Email/Password Sign In" {...cbp} />
                <CodeBlock id="googleAuth" code={codeGoogleAuth} label="Google Sign-In" {...cbp} />

                {/* Auth Providers */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    🔐 Supported Authentication Providers
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-4">
                    {[
                      "Email/Password", "Google", "Facebook", "Twitter", "GitHub", "Apple", 
                      "Microsoft", "Yahoo", "Phone Number", "Anonymous", "Custom Auth"
                    ].map(provider => (
                      <div key={provider} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" style={{ color: ACCENT }} />
                        <span className="text-sm text-gray-700">{provider}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <TipBox emoji="💡" title="Pro tip" color="blue">
                  Use <strong>Anonymous Authentication</strong> to let users try your app without signing up. Later, you can link their anonymous account to a permanent provider — they won't lose any data!
                </TipBox>
              </section>

              {/* ── Cloud Firestore ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Cloud Firestore — Modern NoSQL Database 🗄️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Firestore is Firebase's flagship database. It's flexible, scalable, and supports real-time updates out of the box.
                </p>

                <CodeBlock id="addData" code={codeAddData} label="Add Data to Firestore" {...cbp} />
                
                <ExplainTable
                  rows={[
                    { keyword: "collection(db, 'users')", meaning: "Reference to the 'users' collection" },
                    { keyword: "addDoc()", meaning: "Adds a new document with an auto-generated ID" },
                    { keyword: "{ name, email, age }", meaning: "The document data (JavaScript object)" },
                    { keyword: "createdAt: new Date()", meaning: "Firestore stores dates as Timestamp objects" },
                  ]}
                />

                <CodeBlock id="readData" code={codeReadData} label="Read Data from Firestore" {...cbp} />
                
                <TipBox emoji="⚡" title="Real-time magic" color="green">
                  Use <code className="bg-gray-200 px-1 rounded">onSnapshot()</code> instead of <code className="bg-gray-200 px-1 rounded">getDocs()</code> to get real-time updates — your UI will automatically reflect database changes!
                </TipBox>

                <CodeBlock id="realtimeData" code={codeRealtimeData} label="Real-time Updates" {...cbp} />
                <CodeBlock id="updateData" code={codeUpdateData} label="Update Data" {...cbp} />
                <CodeBlock id="deleteData" code={codeDeleteData} label="Delete Data" {...cbp} />

                {/* Firestore vs Realtime Database */}
                <div className="mt-6 rounded-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    🔄 Firestore vs Realtime Database — Which to choose?
                  </div>
                  <div className="p-4 space-y-2 text-sm text-gray-700">
                    <p><strong className="text-gray-900">Cloud Firestore (Recommended for most apps):</strong> Better querying, automatic scaling, multi-region support, and stronger consistency.</p>
                    <p><strong className="text-gray-900">Realtime Database (Legacy but still great):</strong> Lower latency for real-time data, simpler JSON structure, great for chat apps and live collaboration.</p>
                    <p className="mt-2 text-xs text-gray-500">💡 Tip: For new projects, start with Firestore unless you have specific real-time requirements that need Realtime Database.</p>
                  </div>
                </div>
              </section>

              {/* ── Security Rules ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Security Rules — Protect Your Data 🛡️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Security Rules control who can read and write to your database. They're like gatekeepers that validate every request before it touches your data.
                </p>

                <CodeBlock id="securityRules" code={codeSecurityRules} label="Firestore Security Rules Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "request.auth != null", meaning: "Checks if the user is authenticated" },
                    { keyword: "request.auth.uid == userId", meaning: "Ensures users can only access their own data" },
                    { keyword: "request.resource.data", meaning: "The new data being written (for validation)" },
                    { keyword: "allow read: if true", meaning: "Anyone can read — even unauthenticated users!" },
                  ]}
                />

                <TipBox emoji="⚠️" title="Critical Warning" color="red">
                  Security Rules are your <strong>ONLY</strong> line of defense! Never rely on client-side code for security — malicious users can bypass it. Always write strict Security Rules!
                </TipBox>
              </section>

              {/* ── Cloud Storage ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Cloud Storage — File Uploads Made Easy 📁</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Store and serve user-generated content like images, videos, and documents with Firebase Cloud Storage.
                </p>

                <CodeBlock id="storage" code={codeStorage} label="Upload Files to Cloud Storage" {...cbp} />

                <TipBox emoji="🖼️" title="Image optimization tip" color="yellow">
                  Use Firebase Extensions to automatically resize, optimize, or convert images when they're uploaded — no extra code required!
                </TipBox>
              </section>

              {/* ── Cloud Functions ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Cloud Functions — Serverless Backend Code ⚙️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Run backend code automatically in response to events — no servers to manage!
                </p>

                <CodeBlock id="cloudFunctions" code={codeCloudFunction} label="Cloud Functions Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  {[
                    { trigger: "HTTP Request", use: "Create REST APIs, webhooks" },
                    { trigger: "Firestore Event", use: "Send emails on user signup, data validation" },
                    { trigger: "Authentication", use: "Send welcome emails, clean up user data" },
                    { trigger: "Cloud Storage", use: "Image processing, file validation" },
                    { trigger: "Cloud Scheduler", use: "Cron jobs, daily reports, data cleanup" },
                  ].map(({ trigger, use }) => (
                    <div key={trigger} className="bg-gray-50 p-3 rounded-lg">
                      <p className="font-bold text-gray-900 text-sm mb-1">{trigger}</p>
                      <p className="text-xs text-gray-600">{use}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="💰" title="Cost-saving tip" color="green">
                  Cloud Functions have a generous free tier (2 million invocations/month). They're perfect for lightweight backend logic without paying for a full server!
                </TipBox>
              </section>

              {/* ── Firebase Hosting ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Firebase Hosting — Deploy in Seconds 🌐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Deploy your web app with a single command: <code className="bg-gray-200 px-2 py-1 rounded">firebase deploy</code>
                </p>

                <div className="bg-gray-800 rounded-lg p-4 sm:p-6 mb-6">
                  <pre className="text-green-400 text-xs sm:text-sm font-mono">
{`# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize hosting
firebase init hosting

# Deploy your app
firebase deploy

# Your app is live! 🎉`}
                  </pre>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                  {[
                    { feature: "SSL Certificate", benefit: "Free HTTPS automatically" },
                    { feature: "CDN", benefit: "Global content delivery" },
                    { feature: "Rollbacks", benefit: "One-click to previous versions" },
                  ].map(({ feature, benefit }) => (
                    <div key={feature} className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="font-bold text-gray-900 text-sm">{feature}</p>
                      <p className="text-xs text-gray-600">{benefit}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Firebase Pricing ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Firebase Pricing — Generous Free Tier 💰</SectionHeading>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 mb-6 border border-yellow-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                    <span className="text-2xl mr-2">🎁</span> Spark Plan (Free)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> 10GB Firestore storage</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> 50k reads/day</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> 5GB Cloud Storage</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> 1GB/month transfer</li>
                      </ul>
                    </div>
                    <div>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> Authentication (unlimited users)</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> Cloud Functions (125k/month)</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> Hosting (10GB storage)</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> Analytics (unlimited)</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <TipBox emoji="💡" title="Start for free" color="green">
                  The Spark free plan is perfect for learning and small projects. Most developers never outgrow the free tier! When you're ready to scale, the Blaze plan is pay-as-you-go — you only pay for what you use.
                </TipBox>
              </section>

              {/* ── Popular Apps Using Firebase ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Who Uses Firebase? 🏢</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Firebase powers millions of apps worldwide, from startups to Fortune 500 companies:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  {[
                    { name: "Duolingo", emoji: "🦉" },
                    { name: "The New York Times", emoji: "📰" },
                    { name: "Alibaba", emoji: "🏪" },
                    { name: "Spotify", emoji: "🎵" },
                    { name: "Twitter", emoji: "🐦" },
                    { name: "eBay", emoji: "🏷️" },
                    { name: "Venmo", emoji: "💰" },
                    { name: "Instagram", emoji: "📸" },
                  ].map(({ name, emoji }) => (
                    <div key={name} className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-2xl mb-1">{emoji}</div>
                      <p className="text-xs font-semibold text-gray-700">{name}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Firebase Cheatsheet ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Feature", "Method", "Quick example"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Auth Sign Up", "createUserWithEmailAndPassword()", "createUserWithEmailAndPassword(auth, email, password)"],
                        ["Auth Sign In", "signInWithEmailAndPassword()", "signInWithEmailAndPassword(auth, email, password)"],
                        ["Google Sign In", "signInWithPopup()", "signInWithPopup(auth, googleProvider)"],
                        ["Add Data", "addDoc()", "addDoc(collection(db, 'users'), { name: 'Alice' })"],
                        ["Read Data", "getDocs()", "getDocs(collection(db, 'users'))"],
                        ["Real-time", "onSnapshot()", "onSnapshot(collection(db, 'users'), callback)"],
                        ["Update Data", "updateDoc()", "updateDoc(doc(db, 'users', id), { age: 30 })"],
                        ["Delete Data", "deleteDoc()", "deleteDoc(doc(db, 'users', id))"],
                        ["Upload File", "uploadBytes()", "uploadBytes(storageRef, file)"],
                        ["Deploy Hosting", "firebase deploy", "firebase deploy --only hosting"],
                      ].map(([feature, method, ex]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{feature}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs" style={{ color: ACCENT }}>{method}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-500">{ex}</td>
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
                  style={{ backgroundColor: "#fff8e1", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "Firebase was founded in 2011 and acquired by Google in 2014 for an estimated $100-200 million.",
                      "The name 'Firebase' came from a combination of 'fire' (speed/passion) and 'base' (foundation/platform).",
                      "Firebase supports over 1.5 million active apps worldwide!",
                      "Firebase Security Rules can simulate queries to test security before deployment.",
                      "Firebase Extensions let you add features like 'Resize Images' or 'Send Emails' with one click.",
                      "Firebase supports offline data persistence — your app works even without internet!",
                      "Firebase Predictions uses machine learning to predict user behavior automatically.",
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
                  Firebase HOME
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
                      Try Firebase in Browser
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Experiment with Firebase in our interactive playground — no account required. Perfect for learning!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Firebase Playground
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Firebase Interview Prep
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your next interview with common Firebase questions and expert answers.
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

export default FirebaseIntroPage;