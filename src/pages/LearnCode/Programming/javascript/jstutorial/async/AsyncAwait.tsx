import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: "JavaScript";
}

const examples: CodeExample[] = [
  {
    title: "What is Async/Await?",
    description:
      "Async/Await makes asynchronous code look and behave like synchronous code. It's built on top of Promises.",
    language: "JavaScript",
    code: `// ASYNC/AWAIT - Modern way to handle async code
// Makes async code look like sync code!

// Before (Promises):
fetchUser(1)
  .then(user => getPosts(user.id))
  .then(posts => getComments(posts[0].id))
  .then(comments => console.log(comments))
  .catch(error => console.log(error));

// After (Async/Await):
async function loadComments() {
  try {
    const user = await fetchUser(1);
    const posts = await getPosts(user.id);
    const comments = await getComments(posts[0].id);
    console.log(comments);
  } catch (error) {
    console.log(error);
  }
}

// Much cleaner and easier to read!

// Key words:
// - async: Marks function as asynchronous
// - await: Pauses execution until promise resolves

// Rules:
// 1. Must use 'async' keyword with function
// 2. Can only use 'await' inside async function
// 3. await pauses ONLY that line, not entire function
// 4. Returns a Promise automatically
`,
  },
  {
    title: "Using Async/Await",
    description:
      "Learn how to write async functions and use the await keyword.",
    language: "JavaScript",
    code: `// Using Async/Await

// Example 1: Basic async function
async function greet() {
  return "Hello!";
}

// Calling it
greet().then(message => {
  console.log(message); // "Hello!"
});

// Example 2: Using await
async function getUserData() {
  // Wait for this promise to complete
  const user = await fetch("/api/user");
  const userData = await user.json();
  
  console.log(userData);
  return userData;
}

// Example 3: Multiple awaits (sequential)
async function loadData() {
  const user = await fetchUser(1);      // Wait for user
  const posts = await getPosts(user.id); // Wait for posts
  const comments = await getComments();   // Wait for comments
  
  console.log("All data loaded");
}

// Example 4: Parallel execution (faster!)
async function loadDataParallel() {
  // Start ALL requests at once
  const userPromise = fetchUser(1);
  const postsPromise = getPosts(1);
  const commentsPromise = getComments();
  
  // Wait for ALL to complete
  const [user, posts, comments] = await Promise.all([
    userPromise,
    postsPromise,
    commentsPromise
  ]);
  
  console.log("All loaded in parallel!");
}

// Example 5: Error handling
async function fetchData() {
  try {
    const response = await fetch("/api/data");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Example 6: Simple delay function
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function example() {
  console.log("Start");
  
  await delay(2000); // Wait 2 seconds
  
  console.log("After 2 seconds");
}
`,
  },
  {
    title: "Error Handling with Async/Await",
    description:
      "Handle errors in async functions using try/catch blocks.",
    language: "JavaScript",
    code: `// Error Handling with Async/Await

// Method 1: try/catch (recommended)
async function getUser(id) {
  try {
    const response = await fetch(\`/api/users/\${id}\`);
    
    if (!response.ok) {
      throw new Error("User not found");
    }
    
    const user = await response.json();
    return user;
    
  } catch (error) {
    console.log("Error:", error.message);
    return null; // Return fallback value
  }
}

// Use it
const user = await getUser(123);
if (user) {
  console.log("User:", user.name);
} else {
  console.log("Failed to load user");
}

// Method 2: Multiple catch blocks
async function processData() {
  try {
    const data = await fetchData();
    const processed = await process(data);
    await saveData(processed);
    
  } catch (error) {
    if (error instanceof TypeError) {
      console.log("Network error:", error);
    } else if (error instanceof SyntaxError) {
      console.log("Invalid data:", error);
    } else {
      console.log("Unknown error:", error);
    }
  }
}

// Method 3: Finally block (always runs)
async function loadConfig() {
  try {
    showLoading();
    const config = await fetch("/api/config");
    return await config.json();
    
  } catch (error) {
    console.log("Error:", error);
    return defaultConfig;
    
  } finally {
    hideLoading(); // Always runs!
  }
}

// Method 4: Re-throw error
async function getData() {
  try {
    const response = await fetch("/api/data");
    return await response.json();
  } catch (error) {
    console.log("Logging error:", error);
    throw error; // Re-throw for caller to handle
  }
}

// Caller handles the error
async function main() {
  try {
    const data = await getData();
  } catch (error) {
    console.log("Handled in main:", error);
  }
}
`,
  },
  {
    title: "Async/Await Patterns",
    description:
      "Common patterns and best practices for async/await.",
    language: "JavaScript",
    code: `// Async/Await Patterns

// Pattern 1: Sequential vs Parallel
async function sequential() {
  const user = await fetchUser(1);   // 1s
  const posts = await getPosts();     // 1s (total: 2s)
}

async function parallel() {
  const [user, posts] = await Promise.all([
    fetchUser(1),    // 1s
    getPosts()        // 1s (total: 1s!)
  ]);
}

// Pattern 2: Retry with delay
async function fetchWithRetry(url, retries = 3, delay = 1000) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Not OK");
    return await response.json();
  } catch (error) {
    if (retries > 0) {
      console.log(\`Retrying... \${retries} left\`);
      await delay(delay);
      return fetchWithRetry(url, retries - 1, delay);
    }
    throw error;
  }
}

// Pattern 3: Timeout
async function fetchWithTimeout(url, timeout = 5000) {
  const promise = fetch(url);
  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Timeout")), timeout)
  );
  
  return Promise.race([promise, timeoutPromise]);
}

// Pattern 4: Loading multiple resources
async function loadUserProfile(userId) {
  // Load all in parallel
  const [user, posts, followers] = await Promise.all([
    fetch(\`/api/users/\${userId}\`).then(r => r.json()),
    fetch(\`/api/users/\${userId}/posts\`).then(r => r.json()),
    fetch(\`/api/users/\${userId}/followers\`).then(r => r.json())
  ]);
  
  return { user, posts, followers };
}

// Pattern 5: Waterfall (each depends on previous)
async function waterfall() {
  const user = await getUser(1);
  const posts = await getPosts(user.id);
  const comments = await getComments(posts[0].id);
  return comments;
}

// Pattern 6: Map with async
async function asyncMap(array, asyncFn) {
  const results = [];
  for (const item of array) {
    const result = await asyncFn(item);
    results.push(result);
  }
  return results;
}

// Use it
const users = [1, 2, 3];
const userData = await asyncMap(users, fetchUser);

// Pattern 7: Conditional async
async function conditional() {
  const user = await getUser(1);
  
  if (user.isAdmin) {
    const adminData = await getAdminData();
    return { user, adminData };
  }
  
  return user;
}
`,
  },
  {
    title: "Async/Await Best Practices",
    description:
      "Learn best practices for using async/await effectively.",
    language: "JavaScript",
    code: `// Async/Await Best Practices

// ✅ DO: Use try/catch for error handling
async function good() {
  try {
    const data = await fetchData();
    return data;
  } catch (error) {
    console.log("Error:", error);
  }
}

// ✅ DO: Run independent operations in parallel
async function parallel() {
  const [users, posts] = await Promise.all([
    fetchUsers(),
    fetchPosts()
  ]);
}

// ✅ DO: Use Promise.all for multiple promises
async function loadAll() {
  const results = await Promise.all([
    fetch("/api/1"),
    fetch("/api/2"),
    fetch("/api/3")
  ]);
}

// ✅ DO: Handle loading states
async function withLoading() {
  showLoading();
  try {
    const data = await fetchData();
    showData(data);
  } finally {
    hideLoading(); // Always runs
  }
}

// ❌ DON'T: Mix callbacks with async/await
async function bad() {
  await fetchData().then(data => {
    // Don't mix .then() with await
  });
}

// ✅ DO: Use one style consistently
async function good2() {
  const data = await fetchData();
  return data;
}

// ❌ DON'T: Forget await keyword
async function bad2() {
  const data = fetchData(); // Missing await!
  console.log(data); // This is a Promise, not data!
}

// ✅ DO: Always await promises
async function good3() {
  const data = await fetchData();
  console.log(data); // This is the actual data
}

// ❌ DON'T: Over-use await (affects performance)
async function bad3() {
  const user = await fetchUser(1);
  const posts = await getPosts(); // These could run in parallel!
  const comments = await getComments();
}

// ✅ DO: Parallel when possible
async function good4() {
  const [user, posts, comments] = await Promise.all([
    fetchUser(1),
    getPosts(),
    getComments()
  ]);
}

// Pattern: Top-level await
// In modern JavaScript (ES2022), you can use await at top level
const data = await fetch("/api/data");
console.log(data);
`,
  },
];

interface Concept {
  icon: string;
  title: string;
  body: string;
  isCode?: boolean;
  code?: string;
}

const concepts: Concept[] = [
  {
    icon: "✨",
    title: "Async/Await",
    body: "Modern syntax for promises. Makes async code look synchronous.",
  },
  {
    icon: "⏸️",
    title: "Await",
    body: "Pauses execution until promise resolves. Only works inside async functions.",
    isCode: true,
    code: "async function test() {\n  const data = await fetch();\n  return data;\n}",
  },
  {
    icon: "🛡️",
    title: "Error Handling",
    body: "Use try/catch blocks. Finally for cleanup. Clean and readable.",
  },
  {
    icon: "⚡",
    title: "Best Practice",
    body: "Use Promise.all for parallel operations. Always handle errors. Don't mix with .then().",
  },
];

export default function AsyncAwaitPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-purple-600 to-pink-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Asynchronous JavaScript
        </span>
        <h1 className="text-4xl font-bold mb-3">Async/Await</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Write asynchronous code that looks synchronous.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5">Core Concepts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {concepts.map((c) => (
              <div key={c.title} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <div className="text-2xl mb-2">{c.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{c.title}</h3>
                {c.isCode ? (
                  <pre className="bg-gray-900 text-green-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed font-mono">{c.code}</pre>
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed">{c.body}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-xl font-bold text-gray-800">Examples</h2>
          {examples.map((ex, index) => (
            <div key={ex.title} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="flex items-center gap-3 px-6 pt-6 pb-2">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
                <div>
                  <h3 className="font-semibold text-gray-800 text-base">{ex.title}</h3>
                  <p className="text-gray-500 text-sm mt-0.5">{ex.description}</p>
                </div>
              </div>
              <div className="mx-6 mb-4 mt-3">
                <div className="flex items-center justify-between bg-gray-800 rounded-t-xl px-4 py-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-gray-400 text-xs font-mono">{ex.language}</span>
                </div>
                <pre className="bg-gray-900 text-gray-100 rounded-b-xl p-5 text-sm overflow-x-auto leading-relaxed font-mono whitespace-pre">{ex.code}</pre>
              </div>
              <div className="px-6 pb-5">
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-6.586-3.796A1 1 0 006.5 8.232v7.536a1 1 0 001.666.748l6.586-3.796a1 1 0 000-1.552z" />
                  </svg>
                  Try it Yourself
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}