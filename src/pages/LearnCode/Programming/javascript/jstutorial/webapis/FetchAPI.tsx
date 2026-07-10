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
    title: "What is Fetch API?",
    description:
      "Fetch API is a modern way to make HTTP requests (like getting data from a server).",
    language: "JavaScript",
    code: `// FETCH API - Modern way to make HTTP requests
// Like ordering food online - you request, wait, get delivery

// HTTP Methods:
// - GET: Get data from server
// - POST: Send data to server
// - PUT: Update existing data
// - DELETE: Remove data
// - PATCH: Partial update

// Basic GET request
fetch("https://api.example.com/users")
  .then(response => response.json())
  .then(data => console.log(data));

// What happens:
// 1. Send request to server
// 2. Wait for response (async!)
// 3. Convert response to JSON
// 4. Use the data

// GET request with parameters
fetch("https://api.example.com/users/123")
  .then(response => response.json())
  .then(user => console.log(user));

// Fetch returns a PROMISE!
// Promise resolves when server responds
`,
  },
  {
    title: "Making GET Requests",
    description:
      "Learn how to fetch data from APIs using GET requests.",
    language: "JavaScript",
    code: `// GET Requests - Fetch data from server

// Example 1: Simple GET request
fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => {
    console.log("Status:", response.status); // 200 = success
    return response.json(); // Convert to JSON
  })
  .then(posts => {
    console.log("Posts:", posts);
  })
  .catch(error => {
    console.log("Error:", error);
  });

// Example 2: Get single item
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => response.json())
  .then(post => {
    console.log("Title:", post.title);
    console.log("Body:", post.body);
  });

// Example 3: GET with query parameters
const userId = 1;
fetch(\`https://jsonplaceholder.typicode.com/posts?userId=\${userId}\`)
  .then(response => response.json())
  .then(posts => {
    console.log("User's posts:", posts);
  });

// Example 4: Multiple GET requests
Promise.all([
  fetch("https://jsonplaceholder.typicode.com/posts/1").then(r => r.json()),
  fetch("https://jsonplaceholder.typicode.com/posts/2").then(r => r.json()),
  fetch("https://jsonplaceholder.typicode.com/posts/3").then(r => r.json())
])
  .then(([post1, post2, post3]) => {
    console.log("All posts loaded");
  });

// Example 5: With Async/Await (cleaner!)
async function loadPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();
    console.log("Posts:", posts);
  } catch (error) {
    console.log("Error:", error);
  }
}

loadPosts();
`,
  },
  {
    title: "Making POST Requests",
    description:
      "Send data to server using POST requests.",
    language: "JavaScript",
    code: `// POST Requests - Send data to server

// Example 1: Simple POST request
fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    title: "My Post",
    body: "Post content",
    userId: 1
  })
})
  .then(response => response.json())
  .then(data => {
    console.log("Created:", data);
  });

// Example 2: POST with Async/Await
async function createPost() {
  const newPost = {
    title: "New Post",
    body: "Content here",
    userId: 1
  };
  
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newPost)
    });
    
    const createdPost = await response.json();
    console.log("Post created:", createdPost);
    return createdPost;
    
  } catch (error) {
    console.log("Error:", error);
  }
}

// Example 3: PUT (Update) request
async function updatePost(id) {
  const updatedPost = {
    id: id,
    title: "Updated Title",
    body: "Updated content",
    userId: 1
  };
  
  const response = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updatedPost)
  });
  
  return await response.json();
}

// Example 4: DELETE request
async function deletePost(id) {
  try {
    const response = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`, {
      method: "DELETE"
    });
    
    if (response.ok) {
      console.log("Post deleted");
    }
    
  } catch (error) {
    console.log("Error:", error);
  }
}

// Example 5: PATCH (Partial update)
async function patchPost(id) {
  const updates = {
    title: "Partially updated"
  };
  
  const response = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updates)
  });
  
  return await response.json();
}
`,
  },
  {
    title: "Handling Fetch Responses",
    description:
      "Understanding response object and handling different scenarios.",
    language: "JavaScript",
    code: `// Handling Fetch Responses

// Response object properties:
// - status: HTTP status code (200, 404, 500, etc.)
// - statusText: Status message ("OK", "Not Found", etc.)
// - ok: Boolean (true if status 200-299)
// - headers: Response headers
// - url: Response URL
// - body: Response body

fetch("https://api.example.com/data")
  .then(response => {
    console.log("Status:", response.status);
    console.log("OK:", response.ok);
    console.log("URL:", response.url);
    
    if (!response.ok) {
      throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);
    }
    
    return response.json();
  })
  .then(data => console.log(data))
  .catch(error => console.log("Error:", error));

// Common HTTP Status Codes:
// 200: OK (Success)
// 201: Created (POST success)
// 204: No Content (DELETE success)
// 400: Bad Request
// 401: Unauthorized (not logged in)
// 403: Forbidden (no permission)
// 404: Not Found
// 500: Internal Server Error

// Example: Handling different statuses
async function apiRequest(url, options = {}) {
  try {
    const response = await fetch(url, options);
    
    switch (response.status) {
      case 200:
        return await response.json();
      case 201:
        return await response.json();
      case 204:
        return null; // No content
      case 400:
        const error400 = await response.json();
        throw new Error("Bad request: " + error400.message);
      case 401:
        throw new Error("Unauthorized - please login");
      case 404:
        throw new Error("Not found");
      case 500:
        throw new Error("Server error - try again later");
      default:
        throw new Error(\`HTTP \${response.status}\`);
    }
    
  } catch (error) {
    console.log("Request failed:", error);
    throw error;
  }
}

// Usage
try {
  const user = await apiRequest("/api/user/123");
} catch (error) {
  console.log(error.message);
}
`,
  },
  {
    title: "Practical Fetch Examples",
    description:
      "Real-world examples of using Fetch API.",
    language: "JavaScript",
    code: `// Practical Fetch Examples

// Example 1: Load user profile
async function loadUserProfile(userId) {
  showLoading();
  
  try {
    const [user, posts, followers] = await Promise.all([
      fetch(\`/api/users/\${userId}\`).then(r => r.json()),
      fetch(\`/api/users/\${userId}/posts\`).then(r => r.json()),
      fetch(\`/api/users/\${userId}/followers\`).then(r => r.json())
    ]);
    
    return { user, posts, followers };
    
  } catch (error) {
    showError("Failed to load profile");
    throw error;
    
  } finally {
    hideLoading();
  }
}

// Example 2: Search with debounce
const searchInput = document.querySelector("#search");
let searchTimeout;

searchInput.addEventListener("input", (e) => {
  clearTimeout(searchTimeout);
  
  searchTimeout = setTimeout(async () => {
    const query = e.target.value;
    
    if (query.length < 3) return;
    
    try {
      const response = await fetch(\`/api/search?q=\${query}\`);
      const results = await response.json();
      displayResults(results);
      
    } catch (error) {
      console.log("Search failed:", error);
    }
  }, 300);
});

// Example 3: Upload file
async function uploadFile(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("userId", "123");
  
  try {
    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData
      // Note: Don't set Content-Type header!
      // Browser sets it with boundary automatically
    });
    
    const result = await response.json();
    console.log("Uploaded:", result);
    return result;
    
  } catch (error) {
    console.log("Upload failed:", error);
  }
}

// Example 4: Infinite scroll
let page = 1;
let loading = false;

async function loadMorePosts() {
  if (loading) return;
  
  loading = true;
  showLoadingSpinner();
  
  try {
    const response = await fetch(\`/api/posts?page=\${page}\`);
    const newPosts = await response.json();
    
    appendPosts(newPosts);
    page++;
    
  } catch (error) {
    showError("Failed to load more posts");
    
  } finally {
    loading = false;
    hideLoadingSpinner();
  }
}

// Load more when scrolled to bottom
window.addEventListener("scroll", () => {
  if (isNearBottom()) {
    loadMorePosts();
  }
});

// Example 5: Form submission
async function submitForm(formData) {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });
    
    if (response.ok) {
      showSuccess("Message sent!");
      return await response.json();
    }
    
    throw new Error("Submission failed");
    
  } catch (error) {
    showError("Failed to send message");
    throw error;
  }
}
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
    icon: "🌐",
    title: "Fetch API",
    body: "Modern way to make HTTP requests. Returns a Promise.",
  },
  {
    icon: "📡",
    title: "HTTP Methods",
    body: "GET (fetch), POST (send), PUT (update), DELETE, PATCH.",
    isCode: true,
    code: "fetch(url, {\n  method: 'POST',\n  body: JSON.stringify(data)\n})",
  },
  {
    icon: "✅",
    title: "Response",
    body: "response.ok, response.status, response.json(). Always check for errors.",
  },
  {
    icon: "💡",
    title: "Best Practice",
    body: "Use async/await for cleaner code. Handle errors with try/catch. Use Promise.all for parallel.",
  },
];

export default function FetchAPIPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Web APIs
        </span>
        <h1 className="text-4xl font-bold mb-3">Fetch API</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Make HTTP requests to get and send data from/to servers.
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
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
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
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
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