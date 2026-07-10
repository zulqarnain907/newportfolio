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
    title: "What are Promises?",
    description:
      "A Promise is an object that represents a value that may be available in the future.",
    language: "JavaScript",
    code: `// PROMISES - A promise to deliver a value later
// Like ordering a package - you get a tracking number (promise) now,
// and the package (value) arrives later

// Promise has 3 states:
// 1. Pending - Still waiting (operation not done)
// 2. Resolved/Fulfilled - Success! (operation complete)
// 3. Rejected - Failed (operation failed)

// Creating a Promise
const myPromise = new Promise((resolve, reject) => {
  // This function runs immediately
  
  // Simulate async operation (like API call)
  setTimeout(() => {
    const success = true; // pretend this is an API response
    
    if (success) {
      resolve("Operation successful!"); // Success
    } else {
      reject("Operation failed!"); // Failure
    }
  }, 2000);
});

// Using the Promise
myPromise
  .then(result => {
    console.log("Success:", result);
  })
  .catch(error => {
    console.log("Error:", error);
  });

// Simple analogy:
// You order pizza (create promise)
// - Pending: Pizza is being made
// - Resolved: Pizza arrived! (resolve)
// - Rejected: Pizza shop closed (reject)
`,
  },
  {
    title: "Creating and Using Promises",
    description:
      "Learn how to create promises and handle their results.",
    language: "JavaScript",
    code: `// Creating and Using Promises

// Example 1: Simple Promise
function delay(message, time) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(message);
    }, time);
  });
}

// Use the promise
delay("Hello after 2 seconds", 2000)
  .then(message => {
    console.log(message); // "Hello after 2 seconds"
  });

// Example 2: Promise with success/failure
function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    // Simulate API call
    setTimeout(() => {
      if (userId > 0) {
        resolve({
          id: userId,
          name: "Alice",
          email: "alice@example.com"
        });
      } else {
        reject(new Error("Invalid user ID"));
      }
    }, 1000);
  });
}

// Use it
fetchUserData(123)
  .then(user => {
    console.log("User:", user.name);
  })
  .catch(error => {
    console.log("Error:", error.message);
  });

// Example 3: Chaining Promises
function getUser(id) {
  return fetch(\`/api/users/\${id}\`)
    .then(response => response.json());
}

function getPosts(userId) {
  return fetch(\`/api/users/\${userId}/posts\`)
    .then(response => response.json());
}

function getComments(postId) {
  return fetch(\`/api/posts/\${postId}/comments\`)
    .then(response => response.json());
}

// Chain them
getUser(1)
  .then(user => getPosts(user.id))
  .then(posts => getComments(posts[0].id))
  .then(comments => console.log("Comments:", comments))
  .catch(error => console.log("Error:", error));

// Each .then waits for the previous promise to complete
`,
  },
  {
    title: "Promise Methods",
    description:
      "Learn useful Promise methods: all, race, allSettled, any.",
    language: "JavaScript",
    code: `// Promise Methods

// Example 1: Promise.all - Wait for ALL promises
const promise1 = fetch("/api/user");
const promise2 = fetch("/api/posts");
const promise3 = fetch("/api/comments");

Promise.all([promise1, promise2, promise3])
  .then(([user, posts, comments]) => {
    console.log("All data loaded:", user, posts, comments);
  })
  .catch(error => {
    console.log("One failed:", error);
  });

// Use case: Load dashboard data (all needed)
// If ANY fails, entire operation fails

// Example 2: Promise.race - First to complete wins
const fast = new Promise(resolve => setTimeout(() => resolve("Fast!"), 1000));
const slow = new Promise(resolve => setTimeout(() => resolve("Slow!"), 3000));

Promise.race([fast, slow])
  .then(result => {
    console.log(result); // "Fast!" (first to finish)
  });

// Use case: Timeout for requests
const request = fetch("/api/slow-endpoint");
const timeout = new Promise((_, reject) => 
  setTimeout(() => reject(new Error("Timeout")), 5000)
);

Promise.race([request, timeout])
  .then(response => response.json())
  .catch(error => console.log("Error:", error));

// Example 3: Promise.allSettled - Wait for ALL (even if some fail)
const p1 = Promise.resolve("Success");
const p2 = Promise.reject("Failed");
const p3 = Promise.resolve("Also success");

Promise.allSettled([p1, p2, p3])
  .then(results => {
    console.log(results);
    // [
    //   { status: 'fulfilled', value: 'Success' },
    //   { status: 'rejected', reason: 'Failed' },
    //   { status: 'fulfilled', value: 'Also success' }
    // ]
  });

// Use case: Multiple independent operations

// Example 4: Promise.any - First SUCCESSFUL promise
const p4 = Promise.reject("Error 1");
const p5 = Promise.resolve("Success!");
const p6 = Promise.reject("Error 2");

Promise.any([p4, p5, p6])
  .then(result => {
    console.log(result); // "Success!"
  })
  .catch(error => {
    console.log("All failed:", error);
  });
`,
  },
  {
    title: "Practical Promise Examples",
    description:
      "Real-world examples of using promises in applications.",
    language: "JavaScript",
    code: `// Practical Promise Examples

// Example 1: Sequential API calls
async function getUserProfile(userId) {
  try {
    // Step 1: Get user
    const user = await fetch(\`/api/users/\${userId}\`)
      .then(res => res.json());
    
    // Step 2: Get user's posts
    const posts = await fetch(\`/api/users/\${userId}/posts\`)
      .then(res => res.json());
    
    // Step 3: Get user's friends
    const friends = await fetch(\`/api/users/\${userId}/friends\`)
      .then(res => res.json());
    
    return { user, posts, friends };
  } catch (error) {
    console.log("Error:", error);
    throw error;
  }
}

// Example 2: Parallel API calls (faster!)
async function loadDashboard() {
  try {
    // All three requests start at the same time
    const [user, stats, notifications] = await Promise.all([
      fetch("/api/user").then(res => res.json()),
      fetch("/api/stats").then(res => res.json()),
      fetch("/api/notifications").then(res => res.json())
    ]);
    
    return { user, stats, notifications };
  } catch (error) {
    console.log("Error:", error);
  }
}

// Example 3: Retry failed requests
function fetchWithRetry(url, retries = 3) {
  return fetch(url).catch(error => {
    if (retries > 0) {
      console.log(\`Retrying... \${retries} attempts left\`);
      return fetchWithRetry(url, retries - 1);
    }
    throw error;
  });
}

// Example 4: Loading with timeout
function fetchWithTimeout(url, timeout = 5000) {
  return Promise.race([
    fetch(url),
    new Promise((_, reject) => 
      setTimeout(() => reject(new Error("Timeout")), timeout)
    )
  ]);
}

// Example 5: Image loading
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image"));
    
    img.src = src;
  });
}

// Use it
loadImage("/images/photo.jpg")
  .then(img => {
    document.body.appendChild(img);
  })
  .catch(error => console.log(error));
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
    icon: "🤝",
    title: "Promise",
    body: "Object representing future value. States: pending, resolved, rejected.",
  },
  {
    icon: "✅",
    title: "Resolve/Reject",
    body: "resolve(value) = success, reject(error) = failure. Used inside Promise constructor.",
    isCode: true,
    code: "new Promise((resolve, reject) => {\n  if (success) resolve(value);\n  else reject(error);\n})",
  },
  {
    icon: "🔗",
    title: "Chain with .then()",
    body: ".then() for success, .catch() for errors. Chain multiple operations.",
  },
  {
    icon: "⚡",
    title: "Promise Methods",
    body: "Promise.all (all), Promise.race (first), Promise.allSettled, Promise.any.",
  },
];

export default function PromisesPage() {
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
        <h1 className="text-4xl font-bold mb-3">Promises</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Handle async operations with better callback management.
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