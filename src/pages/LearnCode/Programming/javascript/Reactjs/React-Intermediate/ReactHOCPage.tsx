import { useState, useEffect } from "react";
import {
  Copy,
  Check,
  AlertCircle,
  CheckCircle,
  Users,
  Settings,
  Download,
  BookOpen,
  Shield,
  Code2,
  ExternalLink,
  Layers,
  Component,
  Loader,
  LogIn,
  FileText,
} from "lucide-react";

// ─── Reusable Components ──────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl sm:text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span className="w-2 h-8 mr-3 rounded shrink-0 bg-purple-500" />
      {children}
    </h2>
  );
}

function CodeBlock({
  id,
  code,
  label = "Example",
  copiedId,
  onCopy,
}: {
  id: string;
  code: string;
  label?: string;
  copiedId: string | null;
  onCopy: (code: string, id: string) => void;
}) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-gray-100 px-3 sm:px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-xs sm:text-sm font-bold text-gray-900">{label}</span>
        <button
          onClick={() => onCopy(code, id)}
          className="h-8 px-2 rounded text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-colors flex items-center gap-1 text-xs sm:text-sm"
        >
          {copiedId === id ? (
            <>
              <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
              <span className="text-green-500 hidden sm:inline">Copied!</span>
              <span className="text-green-500 sm:hidden">Done!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="bg-white p-3 sm:p-4 overflow-x-auto border-l-4 border-l-purple-500">
        <pre className="text-[11px] sm:text-xs md:text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre-wrap break-words">{code}</code>
        </pre>
      </div>
    </div>
  );
}

function TipBox({
  emoji = "💡",
  title = "Tip",
  bgColor = "purple",
  children,
}: {
  emoji?: string;
  title?: string;
  bgColor?: "purple" | "blue" | "yellow" | "green" | "red" | "orange";
  children: React.ReactNode;
}) {
  const colorMap = {
    purple: "bg-purple-50 border-purple-400",
    blue: "bg-blue-50 border-blue-400",
    yellow: "bg-yellow-50 border-yellow-400",
    green: "bg-green-50 border-green-400",
    red: "bg-red-50 border-red-400",
    orange: "bg-orange-50 border-orange-400",
  };
  
  return (
    <div className={`${colorMap[bgColor]} border-l-4 p-3 sm:p-4 rounded my-6`}>
      <p className="text-xs sm:text-sm text-gray-800">
        <strong className="font-semibold">
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

// ─── Demo HOCs ────────────────────────────────────────────────────────────────

// HOC that adds loading functionality
function withLoading<P extends object>(
  WrappedComponent: React.ComponentType<P & { data?: any }>
) {
  return function WithLoadingComponent(props: P & { isLoading?: boolean; data?: any }) {
    const { isLoading, data, ...rest } = props;
    
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center p-6 sm:p-8 bg-gray-50 rounded-lg">
          <Loader className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500 animate-spin mb-2" />
          <p className="text-gray-600 text-sm sm:text-base">Loading...</p>
        </div>
      );
    }
    
    return <WrappedComponent data={data} {...(rest as P)} />;
  };
}

// HOC that adds authentication check
function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>
) {
  return function WithAuthComponent(props: P & { isAuthenticated?: boolean; user?: any }) {
    const { isAuthenticated, user, ...rest } = props;
    
    if (!isAuthenticated) {
      return (
        <div className="flex flex-col items-center justify-center p-6 sm:p-8 bg-red-50 rounded-lg border border-red-200">
          <LogIn className="w-10 h-10 sm:w-12 sm:h-12 text-red-500 mb-3" />
          <h3 className="font-bold text-red-900 mb-2 text-sm sm:text-base">Access Denied</h3>
          <p className="text-red-700 text-xs sm:text-sm text-center">Please log in to view this content</p>
        </div>
      );
    }
    
    return <WrappedComponent user={user} {...(rest as P)} />;
  };
}

// HOC that adds logging
function withLogging<P extends object>(
  WrappedComponent: React.ComponentType<P>
) {
  return function WithLoggingComponent(props: P) {
    useEffect(() => {
      console.log(`Component ${WrappedComponent.displayName || WrappedComponent.name} mounted`);
      return () => {
        console.log(`Component ${WrappedComponent.displayName || WrappedComponent.name} unmounted`);
      };
    }, []);
    
    useEffect(() => {
      console.log(`Component ${WrappedComponent.displayName || WrappedComponent.name} updated with props:`, props);
    });
    
    return <WrappedComponent {...props} />;
  };
}

// Simple components to wrap
function UserProfile({ user, data }: { user?: any; data?: any }) {
  return (
    <div className="p-3 sm:p-4 bg-white rounded-lg border border-gray-200">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 rounded-full flex items-center justify-center">
          <Users className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-gray-900 text-sm sm:text-base truncate">{user?.name || data?.name || "Guest User"}</h3>
          <p className="text-[11px] sm:text-xs text-gray-500 truncate">{user?.email || data?.email || "no-email@example.com"}</p>
        </div>
      </div>
      <p className="text-xs sm:text-sm text-gray-600">Member since: {user?.joinDate || data?.joinDate || "2024"}</p>
    </div>
  );
}

function DataDisplay({ data }: { data?: any }) {
  return (
    <div className="p-3 sm:p-4 bg-white rounded-lg border border-gray-200">
      <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Data Content</h3>
      <pre className="text-[10px] sm:text-xs bg-gray-100 p-2 sm:p-3 rounded overflow-x-auto">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

// Wrap components with HOCs
const UserProfileWithAuth = withAuth(UserProfile);
const DataDisplayWithLoading = withLoading(DataDisplay);
const LoggedUserProfile = withLogging(UserProfile);

// ─── Main Page Component ──────────────────────────────────────────────────────

const ReactHOCPage = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // Demo states
  const [isLoading, setIsLoading] = useState(true);
  const [demoData, setDemoData] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [demoUser, setDemoUser] = useState(null);
  const [count, setCount] = useState(0);
  
  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setDemoData({
        id: 1,
        name: "Sample Data",
        value: 42,
        timestamp: new Date().toISOString(),
        items: ["item1", "item2", "item3"]
      } as any);
      setIsLoading(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };
  
  const cbp = { copiedId, onCopy: handleCopy };
  
  const handleLogin = () => {
    setIsAuthenticated(true);
    setDemoUser({
      name: "John Doe",
      email: "john.doe@example.com",
      joinDate: "2024-01-15"
    } as any);
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setDemoUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Mobile Optimized */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white py-8 sm:py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6">
            <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm font-medium">React Design Pattern</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-3 sm:mb-4">
            Higher-Order Components (HOC)
          </h1>
          <p className="text-base sm:text-lg md:text-xl opacity-95 max-w-2xl mx-auto">
            Reuse component logic by wrapping components — a powerful pattern for cross-cutting concerns!
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        
        {/* ── What are HOCs ─────────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>What are Higher-Order Components? 🤔</SectionHeading>
          
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base">
              A <strong className="text-gray-900">Higher-Order Component (HOC)</strong> is a function that 
              takes a component and returns a <strong className="text-gray-900">new component with enhanced capabilities</strong>. 
              It's a pattern for reusing component logic in React.
            </p>
            
            <div className="bg-purple-50 rounded-lg p-4 sm:p-6 my-6 border border-purple-200">
              <h3 className="font-bold text-purple-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                <Component className="w-4 h-4 sm:w-5 sm:h-5" />
                Think of it like this:
              </h3>
              <p className="text-purple-800 text-xs sm:text-sm mb-3">
                Just like a higher-order function takes a function and returns an enhanced function,
                a Higher-Order Component takes a component and returns an enhanced component!
              </p>
              <div className="bg-white rounded p-3 text-xs sm:text-sm font-mono text-gray-800 overflow-x-auto">
                <code className="whitespace-pre-wrap break-words">
                  // HOC Pattern<br />
                  const EnhancedComponent = withExtraFeatures(OriginalComponent);<br /><br />
                  // Example<br />
                  const ButtonWithLoading = withLoading(Button);<br />
                  const AdminPanel = withAuth(Dashboard);
                </code>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
              {[
                { emoji: "🔄", title: "Code Reuse", desc: "Share logic across multiple components" },
                { emoji: "🎨", title: "Cross-Cutting Concerns", desc: "Authentication, logging, styling" },
                { emoji: "🔧", title: "Composability", desc: "Combine multiple HOCs together" },
              ].map((item) => (
                <div key={item.title} className="bg-gray-100 rounded-lg p-3 sm:p-4 text-center hover:shadow-md transition-shadow">
                  <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{item.emoji}</div>
                  <h3 className="font-bold text-gray-900 text-xs sm:text-sm mb-1">{item.title}</h3>
                  <p className="text-[11px] sm:text-xs text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Basic Syntax ──────────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Basic Syntax 📝</SectionHeading>
          
          <p className="text-gray-700 mb-4 text-sm sm:text-base">
            Here's the basic structure of a Higher-Order Component:
          </p>

          <CodeBlock
            id="syntax"
            code={`// Basic HOC structure
function withExtraProps(WrappedComponent) {
  // Return a new component
  return function EnhancedComponent(props) {
    // Add extra logic here
    const extraProps = {
      something: 'value',
      timestamp: Date.now()
    };
    
    // Render the wrapped component with merged props
    return <WrappedComponent {...props} {...extraProps} />;
  };
}

// Usage
const EnhancedComponent = withExtraProps(OriginalComponent);

// With arrow functions (more concise)
const withStyle = (WrappedComponent) => (props) => {
  const style = { color: 'blue', fontWeight: 'bold' };
  return <WrappedComponent {...props} style={style} />;
};

// With TypeScript (type-safe)
function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>
) {
  return function WithAuthComponent(props: P & { isLoggedIn?: boolean }) {
    const { isLoggedIn, ...rest } = props;
    
    if (!isLoggedIn) {
      return <LoginPage />;
    }
    
    return <WrappedComponent {...(rest as P)} />;
  };
}`}
            label="HOC Syntax"
            {...cbp}
          />

          <TipBox emoji="📚" title="Naming Convention" bgColor="blue">
            By convention, HOC names start with "with" (e.g., <code className="text-xs">withAuth</code>, <code className="text-xs">withLoading</code>, 
            <code className="text-xs">withTheme</code>). This makes it clear that they're Higher-Order Components!
          </TipBox>
        </section>

        {/* ── Common Use Cases ──────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Common Use Cases 🎯</SectionHeading>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 my-6">
            {[
              {
                title: "Authentication",
                desc: "Protect routes and components",
                example: "withAuth(AdminPanel)",
                icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5" />,
                color: "red"
              },
              {
                title: "Loading States",
                desc: "Show loading spinners automatically",
                example: "withLoading(DataTable)",
                icon: <Loader className="w-4 h-4 sm:w-5 sm:h-5" />,
                color: "blue"
              },
              {
                title: "Logging",
                desc: "Track component lifecycle",
                example: "withLogging(Component)",
                icon: <FileText className="w-4 h-4 sm:w-5 sm:h-5" />,
                color: "green"
              },
              {
                title: "Theming",
                desc: "Inject theme/styles",
                example: "withTheme(Button)",
                icon: <Paintbrush className="w-4 h-4 sm:w-5 sm:h-5" />,
                color: "purple"
              },
              {
                title: "Data Fetching",
                desc: "Handle API calls",
                example: "withDataFetching(UserList)",
                icon: <Download className="w-4 h-4 sm:w-5 sm:h-5" />,
                color: "yellow"
              },
              {
                title: "Responsive Design",
                desc: "Detect screen size",
                example: "withResponsive(Card)",
                icon: <Settings className="w-4 h-4 sm:w-5 sm:h-5" />,
                color: "orange"
              }
            ].map((useCase) => (
              <div key={useCase.title} className={`bg-${useCase.color}-50 border border-${useCase.color}-200 rounded-lg p-3 sm:p-4`}>
                <div className="flex items-center gap-2 mb-2">
                  <div className={`text-${useCase.color}-600 shrink-0`}>{useCase.icon}</div>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">{useCase.title}</h3>
                </div>
                <p className="text-gray-600 text-xs sm:text-sm mb-2">{useCase.desc}</p>
                <code className="text-[10px] sm:text-xs bg-white px-1.5 sm:px-2 py-0.5 sm:py-1 rounded border border-gray-200 break-all">
                  {useCase.example}
                </code>
              </div>
            ))}
          </div>
        </section>

        {/* ── Example 1: Loading HOC ────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Example 1: Loading HOC ⏳</SectionHeading>
          
          <p className="text-gray-700 mb-4 text-sm sm:text-base">
            This HOC shows a loading spinner while data is being fetched, then displays the actual component:
          </p>

          <CodeBlock
            id="loading-hoc"
            code={`// withLoading.jsx
function withLoading(WrappedComponent) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return (
        <div className="loading-container">
          <Spinner />
          <p>Loading...</p>
        </div>
      );
    }
    
    return <WrappedComponent {...props} />;
  };
}

// Usage in component
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

const UserListWithLoading = withLoading(UserList);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState([]);
  
  useEffect(() => {
    fetchUsers()
      .then(data => setUsers(data))
      .finally(() => setIsLoading(false));
  }, []);
  
  return (
    <UserListWithLoading 
      isLoading={isLoading} 
      users={users} 
    />
  );
}`}
            label="withLoading HOC"
            {...cbp}
          />

          {/* Live Demo */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 my-6">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm sm:text-base">
              <Loader className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
              Live Demo: withLoading HOC
            </h3>
            
            <DataDisplayWithLoading isLoading={isLoading} data={demoData} />
            
            <button
              onClick={() => {
                setIsLoading(true);
                setTimeout(() => {
                  setDemoData({
                    id: Math.random(),
                    name: "New Data",
                    value: Math.floor(Math.random() * 100),
                    timestamp: new Date().toISOString()
                  } as any);
                  setIsLoading(false);
                }, 2000);
              }}
              className="mt-4 px-3 sm:px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors text-xs sm:text-sm w-full sm:w-auto"
            >
              Reload Data (2 sec loading)
            </button>
            
            <p className="text-[10px] sm:text-xs text-gray-500 mt-3">
              ⏳ The HOC automatically shows a loading spinner while data is being fetched!
            </p>
          </div>
        </section>

        {/* ── Example 2: Authentication HOC ──────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Example 2: Authentication HOC 🔒</SectionHeading>
          
          <p className="text-gray-700 mb-4 text-sm sm:text-base">
            This HOC protects components by checking if the user is authenticated:
          </p>

          <CodeBlock
            id="auth-hoc"
            code={`// withAuth.jsx
function withAuth(WrappedComponent) {
  return function WithAuthComponent({ isAuthenticated, user, ...props }) {
    if (!isAuthenticated) {
      return (
        <div className="access-denied">
          <h2>Access Denied</h2>
          <p>Please log in to view this content</p>
          <LoginButton />
        </div>
      );
    }
    
    // Pass user data to the wrapped component
    return <WrappedComponent user={user} {...props} />;
  };
}

// Protected component
function Dashboard({ user }) {
  return (
    <div>
      <h1>Welcome back, {user.name}!</h1>
      <p>Your email: {user.email}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}

const ProtectedDashboard = withAuth(Dashboard);

function App() {
  const { user, isLoggedIn } = useAuth();
  
  return (
    <ProtectedDashboard 
      isAuthenticated={isLoggedIn} 
      user={user} 
    />
  );
}`}
            label="withAuth HOC"
            {...cbp}
          />

          {/* Live Demo */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 my-6">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm sm:text-base">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
              Live Demo: withAuth HOC
            </h3>
            
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleLogin}
                  disabled={isAuthenticated}
                  className="px-3 sm:px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-xs sm:text-sm disabled:opacity-50"
                >
                  Login
                </button>
                <button
                  onClick={handleLogout}
                  disabled={!isAuthenticated}
                  className="px-3 sm:px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-xs sm:text-sm disabled:opacity-50"
                >
                  Logout
                </button>
              </div>
              
              <UserProfileWithAuth 
                isAuthenticated={isAuthenticated} 
                user={demoUser} 
              />
              
              <p className="text-[10px] sm:text-xs text-gray-500">
                🔒 Try logging in and out to see the HOC protect the content!
              </p>
            </div>
          </div>
        </section>

        {/* ── Example 3: Logging HOC ─────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Example 3: Logging HOC 📝</SectionHeading>
          
          <p className="text-gray-700 mb-4 text-sm sm:text-base">
            This HOC logs component lifecycle events to the console:
          </p>

          <CodeBlock
            id="logging-hoc"
            code={`// withLogging.jsx
function withLogging(WrappedComponent) {
  return function WithLoggingComponent(props) {
    useEffect(() => {
      console.log(\`\${WrappedComponent.name} mounted\`);
      
      return () => {
        console.log(\`\${WrappedComponent.name} unmounted\`);
      };
    }, []);
    
    useEffect(() => {
      console.log(\`\${WrappedComponent.name} updated with props:\`, props);
    });
    
    return <WrappedComponent {...props} />;
  };
}

// Usage
const ButtonWithLogging = withLogging(Button);
const FormWithLogging = withLogging(Form);

// Now every click and interaction will be logged!
function App() {
  return (
    <div>
      <ButtonWithLogging onClick={() => console.log('Clicked')}>
        Click me
      </ButtonWithLogging>
    </div>
  );
}`}
            label="withLogging HOC"
            {...cbp}
          />

          {/* Live Demo */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 my-6">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm sm:text-base">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
              Live Demo: withLogging HOC
            </h3>
            
            <LoggedUserProfile user={{ name: "Test User", email: "test@example.com" }} />
            
            <button
              onClick={() => setCount(prev => prev + 1)}
              className="mt-4 px-3 sm:px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors text-xs sm:text-sm w-full sm:w-auto"
            >
              Update Parent State ({count})
            </button>
            
            <p className="text-[10px] sm:text-xs text-gray-500 mt-3">
              📊 Open your browser console (F12) to see the logs! Every update is tracked.
            </p>
          </div>
        </section>

        {/* ── Composing HOCs ────────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Composing Multiple HOCs 🔗</SectionHeading>
          
          <p className="text-gray-700 mb-4 text-sm sm:text-base">
            You can combine multiple HOCs to add multiple capabilities to a component:
          </p>

          <CodeBlock
            id="compose"
            code={`// Compose multiple HOCs
import { compose } from 'redux'; // or write your own

// Without compose (nesting)
const EnhancedComponent = withAuth(withLoading(withLogging(BaseComponent)));

// With compose (more readable)
const enhance = compose(
  withAuth,
  withLoading,
  withLogging
);
const EnhancedComponent = enhance(BaseComponent);

// Custom compose function
const compose = (...hocs) => (Component) => {
  return hocs.reduceRight((acc, hoc) => hoc(acc), Component);
};

// Example: Component with multiple enhancements
function DataDashboard({ data, user, isLoading }) {
  return (
    <div>
      <h1>Welcome {user.name}</h1>
      {isLoading ? <Spinner /> : <DataTable data={data} />}
    </div>
  );
}

// Apply all HOCs
const EnhancedDashboard = compose(
  withAuth,      // First: check authentication
  withLoading,   // Second: handle loading states
  withLogging    // Third: log everything
)(DataDashboard);

// Usage
function App() {
  const { user, isLoggedIn } = useAuth();
  const { data, isLoading } = useData();
  
  return (
    <EnhancedDashboard 
      isAuthenticated={isLoggedIn}
      user={user}
      isLoading={isLoading}
      data={data}
    />
  );
}`}
            label="Composing HOCs"
            {...cbp}
          />

          <TipBox emoji="🎯" title="Order Matters" bgColor="yellow">
            When composing HOCs, the order affects the final component. 
            The rightmost HOC runs first, then each subsequent HOC wraps the result.
            For example: <code className="text-xs">compose(withAuth, withLoading)</code> applies loading THEN authentication.
          </TipBox>
        </section>

        {/* ── Passing Props to HOCs ─────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Passing Props to HOCs 📦</SectionHeading>
          
          <p className="text-gray-700 mb-4 text-sm sm:text-base">
            HOCs can accept configuration parameters to customize behavior:
          </p>

          <CodeBlock
            id="configurable"
            code={`// Configurable HOC
function withTheme(WrappedComponent, defaultTheme = 'light') {
  return function WithThemeComponent(props) {
    const [theme, setTheme] = useState(defaultTheme);
    
    return (
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <WrappedComponent {...props} />
      </ThemeContext.Provider>
    );
  };
}

// HOC factory pattern (more common)
function withLogger(prefix = 'Component') {
  return function(WrappedComponent) {
    return function WithLoggingComponent(props) {
      useEffect(() => {
        console.log(\`[\${prefix}] mounted\`);
        return () => console.log(\`[\${prefix}] unmounted\`);
      }, []);
      
      return <WrappedComponent {...props} />;
    };
  };
}

// Usage
const EnhancedButton = withLogger('Button')(Button);
const EnhancedForm = withLogger('Form')(Form);

// With multiple parameters
function withTimeout(WrappedComponent, delay = 1000) {
  return function WithTimeoutComponent(props) {
    const [visible, setVisible] = useState(false);
    
    useEffect(() => {
      const timer = setTimeout(() => setVisible(true), delay);
      return () => clearTimeout(timer);
    }, [delay]);
    
    if (!visible) return null;
    return <WrappedComponent {...props} />;
  };
}`}
            label="Configurable HOCs"
            {...cbp}
          />
        </section>

        {/* ── Real-World Example ────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Real-World Example — Complete App 🏗️</SectionHeading>
          
          <CodeBlock
            id="real-world"
            code={`// Complete example: Dashboard with auth, loading, and error handling

// 1. Error Handling HOC
function withErrorBoundary(WrappedComponent) {
  return class ErrorBoundary extends React.Component {
    state = { hasError: false, error: null };
    
    static getDerivedStateFromError(error) {
      return { hasError: true, error };
    }
    
    render() {
      if (this.state.hasError) {
        return <ErrorFallback error={this.state.error} />;
      }
      return <WrappedComponent {...this.props} />;
    }
  };
}

// 2. Data Fetching HOC
function withDataFetching(url) {
  return function(WrappedComponent) {
    return function WithDataFetchingComponent(props) {
      const [data, setData] = useState(null);
      const [isLoading, setIsLoading] = useState(true);
      const [error, setError] = useState(null);
      
      useEffect(() => {
        fetch(url)
          .then(res => res.json())
          .then(setData)
          .catch(setError)
          .finally(() => setIsLoading(false));
      }, [url]);
      
      return (
        <WrappedComponent
          {...props}
          data={data}
          isLoading={isLoading}
          error={error}
        />
      );
    };
  };
}

// 3. Permission HOC
function withPermissions(requiredPermissions) {
  return function(WrappedComponent) {
    return function WithPermissionsComponent(props) {
      const { userPermissions } = useAuth();
      const hasPermission = requiredPermissions.every(p => 
        userPermissions.includes(p)
      );
      
      if (!hasPermission) {
        return <AccessDenied missingPermissions={requiredPermissions} />;
      }
      
      return <WrappedComponent {...props} />;
    };
  };
}

// 4. Combine all HOCs
const Dashboard = ({ data, isLoading, error, user }) => {
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  
  return (
    <div>
      <h1>Welcome {user.name}</h1>
      <DataVisualization data={data} />
    </div>
  );
};

// Compose all enhancements
const EnhancedDashboard = compose(
  withAuth,
  withPermissions(['admin', 'viewer']),
  withDataFetching('/api/dashboard'),
  withErrorBoundary,
  withLogging('Dashboard')
)(Dashboard);

// Usage in App
function App() {
  return (
    <Router>
      <Route 
        path="/dashboard" 
        element={<EnhancedDashboard />} 
      />
    </Router>
  );
}`}
            label="Real-World Example"
            {...cbp}
          />
        </section>

        {/* ── Best Practices ────────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Best Practices ✅</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 sm:p-5">
              <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                Do's
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-green-800">
                <li className="flex items-start gap-2">• Use "with" prefix for HOC names</li>
                <li className="flex items-start gap-2">• Pass through unrelated props with {'{...props}'}</li>
                <li className="flex items-start gap-2">• Compose HOCs for complex functionality</li>
                <li className="flex items-start gap-2">• Use displayName for better debugging</li>
                <li className="flex items-start gap-2">• Wrap only components that need enhancement</li>
                <li className="flex items-start gap-2">• Keep HOCs focused (single responsibility)</li>
              </ul>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 sm:p-5">
              <h3 className="font-bold text-yellow-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600" />
                Don'ts
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-yellow-800">
                <li className="flex items-start gap-2">• Don't mutate the original component</li>
                <li className="flex items-start gap-2">• Don't use HOCs inside render (performance)</li>
                <li className="flex items-start gap-2">• Don't pass unrelated props down</li>
                <li className="flex items-start gap-2">• Don't overuse — consider hooks for simple logic</li>
                <li className="flex items-start gap-2">• Don't ignore static methods (copy them)</li>
                <li className="flex items-start gap-2">• Don't create circular dependencies</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── HOC vs Hooks ──────────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>HOC vs Hooks — Which to Use? ⚖️</SectionHeading>
          
          <div className="overflow-x-auto my-6">
            <table className="w-full text-xs sm:text-sm border border-gray-200 rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900">Aspect</th>
                  <th className="text-left px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900">HOCs</th>
                  <th className="text-left px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900">Hooks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { aspect: "Code Reuse", hoc: "✅ Yes (wrapping)", hook: "✅ Yes (custom hooks)" },
                  { aspect: "Component Composition", hoc: "✅ Easy", hook: "⚠️ Requires custom hooks" },
                  { aspect: "Performance", hoc: "⚠️ Wrapper overhead", hook: "✅ Minimal overhead" },
                  { aspect: "Learning Curve", hoc: "🟡 Moderate", hook: "🟢 Easy" },
                  { aspect: "Debugging", hoc: "❌ Harder (wrapper hell)", hook: "✅ Easier" },
                  { aspect: "TypeScript Support", hoc: "🟡 Complex", hook: "✅ Great" },
                  { aspect: "Best For", hoc: "Cross-cutting concerns", hook: "State & side effects" }
                ].map((row) => (
                  <tr key={row.aspect} className="bg-white hover:bg-gray-50">
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 font-medium text-xs sm:text-sm">{row.aspect}</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm">{row.hoc}</td>
                    <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm">{row.hook}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <TipBox emoji="💡" title="Modern Recommendation" bgColor="purple">
            For new code, prefer <strong>Hooks</strong> for most use cases. Use <strong>HOCs</strong> when:
            <ul className="mt-2 ml-4 space-y-1 list-disc">
              <li>• Working with class components (legacy code)</li>
              <li>• Need to wrap component output (render injection)</li>
              <li>• Working with libraries that expect HOCs (React Router, Redux)</li>
            </ul>
          </TipBox>
        </section>

        {/* ── Common Pitfalls ───────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Common Pitfalls to Avoid ⚠️</SectionHeading>
          
          <div className="space-y-4">
            {[
              {
                mistake: "Mutating the Original Component",
                fix: "Always return a new component, don't modify the input",
                example: "// ❌ Bad\nfunction withLogger(Wrapped) {\n  Wrapped.componentDidMount = () => {};\n  return Wrapped;\n}\n\n// ✅ Good\nfunction withLogger(Wrapped) {\n  return class extends React.Component {\n    componentDidMount() {}\n    render() { return <Wrapped {...this.props} />; }\n  };\n}",
                icon: "🔴"
              },
              {
                mistake: "Creating HOCs Inside Render",
                fix: "Create HOCs outside components to prevent unmounting",
                example: "// ❌ Bad\nfunction App() {\n  const Enhanced = withAuth(Component);\n  return <Enhanced />;\n}\n\n// ✅ Good\nconst Enhanced = withAuth(Component);\nfunction App() {\n  return <Enhanced />;\n}",
                icon: "🔄"
              },
              {
                mistake: "Forgetting to Pass Props",
                fix: "Always spread props to the wrapped component",
                example: "// ❌ Bad\nreturn <WrappedComponent />;\n\n// ✅ Good\nreturn <WrappedComponent {...props} />;",
                icon: "📦"
              },
              {
                mistake: "Not Displaying Component Name",
                fix: "Set displayName for better debugging",
                example: "function withAuth(Wrapped) {\n  function WithAuth(props) { ... }\n  WithAuth.displayName = `WithAuth(${getDisplayName(Wrapped)})`;\n  return WithAuth;\n}",
                icon: "🏷️"
              },
              {
                mistake: "Static Method Loss",
                fix: "Copy static methods to the enhanced component",
                example: "import hoistNonReactStatics from 'hoist-non-react-statics';\nfunction enhance(Wrapped) {\n  class Enhanced extends Component { ... }\n  hoistNonReactStatics(Enhanced, Wrapped);\n  return Enhanced;\n}",
                icon: "📋"
              }
            ].map((item) => (
              <div key={item.mistake} className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-2 sm:gap-3">
                  <span className="text-lg sm:text-xl shrink-0">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 text-xs sm:text-sm mb-1">❌ {item.mistake}</p>
                    <p className="text-green-700 text-[11px] sm:text-sm mb-2">✅ {item.fix}</p>
                    <pre className="bg-gray-100 p-2 rounded text-[10px] sm:text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
                      <code>{item.example}</code>
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Quick Reference ───────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
          
          <div className="bg-gray-900 rounded-lg p-4 sm:p-6 text-white overflow-x-auto">
            <pre className="text-[10px] sm:text-xs md:text-sm font-mono">
              <code className="text-gray-300 whitespace-pre-wrap break-words">
{`// 1. Basic HOC Template
function withFeature(WrappedComponent) {
  return function EnhancedComponent(props) {
    // Add your logic here
    const enhancedProps = { feature: true };
    return <WrappedComponent {...props} {...enhancedProps} />;
  };
}

// 2. HOC with Configuration
function withConfig(config) {
  return function(WrappedComponent) {
    return function(props) {
      return <WrappedComponent {...props} config={config} />;
    };
  };
}

// 3. Helper to get display name
function getDisplayName(WrappedComponent) {
  return WrappedComponent.displayName || WrappedComponent.name || 'Component';
}

// 4. HOC with proper display name
function withAuth(WrappedComponent) {
  function WithAuth(props) { /* ... */ }
  WithAuth.displayName = \`WithAuth(\${getDisplayName(WrappedComponent)})\`;
  return WithAuth;
}

// 5. Compose multiple HOCs
const enhance = compose(
  withAuth,
  withLoading,
  withErrorBoundary
);

// 6. HOC with Refs
function withRef(WrappedComponent) {
  return React.forwardRef((props, ref) => {
    return <WrappedComponent {...props} forwardedRef={ref} />;
  });
}

// 7. Common HOC Examples
const withTheme = (Component) => (props) => (
  <ThemeContext.Consumer>
    {theme => <Component {...props} theme={theme} />}
  </ThemeContext.Consumer>
);

const withRouter = (Component) => (props) => (
  <Route render={routeProps => <Component {...props} {...routeProps} />} />
);`}
              </code>
            </pre>
          </div>
        </section>

        {/* ── Famous HOCs in the Wild ───────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Famous HOCs You've Used 🌟</SectionHeading>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            {[
              {
                name: "connect()",
                library: "React Redux",
                desc: "Connects React components to Redux store",
                example: "export default connect(mapState, mapDispatch)(Component)"
              },
              {
                name: "withRouter()",
                library: "React Router",
                desc: "Provides routing props to components",
                example: "export default withRouter(MyComponent)"
              },
              {
                name: "injectIntl()",
                library: "React Intl",
                desc: "Adds internationalization support",
                example: "export default injectIntl(MyComponent)"
              },
              {
                name: "withStyles()",
                library: "Material-UI",
                desc: "Injects CSS-in-JS styles",
                example: "export default withStyles(styles)(Component)"
              },
              {
                name: "withApollo()",
                library: "Apollo Client",
                desc: "Provides GraphQL client access",
                example: "export default withApollo(MyComponent)"
              },
              {
                name: "observer()",
                library: "MobX",
                desc: "Makes component reactive to observables",
                example: "export default observer(MyComponent)"
              }
            ].map((hoc) => (
              <div key={hoc.name} className="bg-gray-50 rounded-lg p-3 sm:p-4 border border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-2">
                  <code className="font-bold text-purple-600 text-xs sm:text-sm break-all">{hoc.name}</code>
                  <span className="text-[10px] sm:text-xs bg-gray-200 px-2 py-1 rounded self-start sm:self-auto">{hoc.library}</span>
                </div>
                <p className="text-gray-600 text-xs sm:text-sm mb-2">{hoc.desc}</p>
                <code className="text-[10px] sm:text-xs bg-white px-2 py-1 rounded border border-gray-200 block overflow-x-auto">
                  {hoc.example}
                </code>
              </div>
            ))}
          </div>
        </section>

        {/* ── Did You Know ───────────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-purple-500" />
              Did You Know?
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
              {[
                "HOCs were the primary way to reuse logic before Hooks were introduced in React 16.8 (2019)",
                "The term 'Higher-Order Component' comes from 'Higher-Order Function' in functional programming",
                "React.memo is actually a HOC that optimizes functional components!",
                "Redux's connect function is a HOC that returns another HOC (currying)",
                "You can use HOCs with React.forwardRef to pass refs through the wrapper",
                "Many popular React libraries still use HOCs and will continue to support them",
                "HOCs are still useful for render hijacking and code splitting (React.lazy)"
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2">
                  <span className="text-purple-500 font-bold shrink-0">✓</span>
                  <span className="break-words">{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Practice Exercises ─────────────────────────────────────────────── */}
        <section className="mb-10 sm:mb-12">
          <SectionHeading>Practice Exercises 🎯</SectionHeading>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Exercise 1: withLoading",
                task: "Create an HOC that shows a skeleton loader while data loads",
                difficulty: "Easy"
              },
              {
                title: "Exercise 2: withAuth",
                task: "Build an HOC that checks user roles and redirects unauthorized users",
                difficulty: "Easy"
              },
              {
                title: "Exercise 3: withErrorBoundary",
                task: "Implement an HOC that catches errors and shows a fallback UI",
                difficulty: "Medium"
              },
              {
                title: "Exercise 4: withDataFetching",
                task: "Create a configurable HOC that fetches data from an API",
                difficulty: "Medium"
              },
              {
                title: "Exercise 5: withDebounce",
                task: "Build an HOC that debounces event handlers (e.g., search input)",
                difficulty: "Hard"
              },
              {
                title: "Exercise 6: withIntersectionObserver",
                task: "Implement an HOC for lazy loading components when they scroll into view",
                difficulty: "Hard"
              }
            ].map((exercise) => (
              <div key={exercise.title} className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2 gap-2">
                  <h3 className="font-bold text-gray-900 text-xs sm:text-sm">{exercise.title}</h3>
                  <span className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded shrink-0 ${
                    exercise.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                    exercise.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <p className="text-gray-600 text-[11px] sm:text-sm">{exercise.task}</p>
              </div>
            ))}
          </div>
          
          <TipBox emoji="💪" title="Pro Tip" bgColor="blue">
            Start by converting existing class component patterns to HOCs, then try building 
            custom HOCs for your projects. The best way to learn is to refactor duplicate code!
          </TipBox>
        </section>

        {/* ── Next Steps ─────────────────────────────────────────────────────── */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 sm:p-8 text-white text-center">
            <h2 className="text-xl sm:text-2xl font-bold mb-3">Master React Design Patterns! 🚀</h2>
            <p className="mb-6 opacity-95 text-sm sm:text-base">
              You now understand Higher-Order Components! Next, explore Render Props, 
              Compound Components, and Custom Hooks for even more patterns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://react.dev/learn/reusing-logic-with-custom-hooks" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-purple-600 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-sm sm:text-base"
              >
                <BookOpen className="w-4 h-4" />
                Custom Hooks Guide
                <ExternalLink className="w-4 h-4" />
              </a>
              <a 
                href="https://reactjs.org/docs/higher-order-components.html" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-purple-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-purple-800 transition-colors text-sm sm:text-base"
              >
                <Code2 className="w-4 h-4" />
                Official HOC Docs
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

// Helper component for the theming example
function Paintbrush(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18.37 2.63L21.37 5.63M7.5 8.5L3 13L11 21L15.5 16.5L7.5 8.5Z" />
      <path d="M12 2L14 4L12 6L10 4L12 2Z" />
    </svg>
  );
}

export default ReactHOCPage;