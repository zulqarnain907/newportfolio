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
    title: "What are Cookies?",
    description:
      "Cookies are small text files stored in the browser, sent with every HTTP request.",
    language: "JavaScript",
    code: `// COOKIES - Small data stored in browser
// Sent with EVERY HTTP request to the server

// Cookie Features:
// - Very small (4 KB limit)
// - Sent with every HTTP request
// - Expiration date can be set
// - Domain and path specific
// - Accessible by server and JavaScript

// Comparison:
// localStorage: 5-10 MB, NOT sent to server
// sessionStorage: 5-10 MB, NOT sent to server
// Cookies: 4 KB, SENT to server with every request

// Why use cookies?
// - Authentication (login tokens)
// - Session management
// - User preferences
// - Tracking (analytics)

// Cookie Structure:
// name=value; expires=date; path=/; domain=.example.com; Secure; HttpOnly`,
  },
  {
    title: "Working with Cookies",
    description:
      "Learn how to create, read, and delete cookies.",
    language: "JavaScript",
    code: `// Working with Cookies

// The document.cookie API is string-based
// Getting: document.cookie returns ALL cookies as one string
// Setting: document.cookie = "name=value; options"

// Example 1: Set a cookie
// Format: name=value; expires=date; path=/
document.cookie = "username=Alice; expires=Fri, 31 Dec 2025 23:59:59 GMT; path=/";

// Example 2: Set cookie with max-age (easier!)
document.cookie = "theme=dark; max-age=31536000; path=/";
// max-age in seconds (31536000 = 1 year)

// Example 3: Read all cookies
const allCookies = document.cookie;
console.log(allCookies);
// "username=Alice; theme=dark; lang=en"

// Example 4: Read specific cookie
function getCookie(name) {
  const cookieArray = document.cookie.split("; ");
  const cookie = cookieArray.find(c => c.startsWith(name + "="));
  return cookie ? cookie.split("=")[1] : null;
}

const username = getCookie("username");
console.log(username); // "Alice"

// Example 5: Delete a cookie
// Set expiration date in the past
document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";

// Or use max-age=0
document.cookie = "theme=; max-age=0; path=/";

// Example 6: Complete cookie helper
const cookieManager = {
  set(name, value, days = 7) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    
    document.cookie = \`\${name}=\${encodeURIComponent(value)}; expires=\${expires.toUTCString()}; path=/\`;
  },
  
  get(name) {
    const cookies = document.cookie.split("; ");
    const cookie = cookies.find(c => c.startsWith(name + "="));
    return cookie ? decodeURIComponent(cookie.split("=")[1]) : null;
  },
  
  remove(name) {
    this.set(name, "", -1);
  }
};

// Usage
cookieManager.set("username", "Alice");
const user = cookieManager.get("username");
cookieManager.remove("username");`,
  },
  {
    title: "Cookie Options and Security",
    description:
      "Understanding cookie options like Secure, HttpOnly, SameSite.",
    language: "JavaScript",
    code: `// Cookie Options and Security

// Cookie attributes:
// 1. expires - Expiration date (UTC format)
// 2. max-age - Expiration in seconds (modern)
// 3. domain - Which domain can access cookie
// 4. path - Which paths can access cookie
// 5. Secure - Only send over HTTPS
// 6. HttpOnly - Not accessible via JavaScript
// 7. SameSite - CSRF protection

// Example 1: Expiration
// Using expires
document.cookie = "token=abc123; expires=Fri, 31 Dec 2025 23:59:59 GMT; path=/";

// Using max-age (recommended)
document.cookie = "token=abc123; max-age=86400; path=/"; // 1 day

// Session cookie (no expiration = deleted when browser closes)
document.cookie = "temp=data; path=/";

// Example 2: Secure flag (HTTPS only)
document.cookie = "token=abc123; Secure; path=/";
// Cookie only sent over HTTPS

// Example 3: HttpOnly flag (server-side only)
// This CANNOT be set by JavaScript!
// HttpOnly cookies are set by server in HTTP header:
// Set-Cookie: token=abc123; HttpOnly; Secure

// Why HttpOnly?
// - Prevents XSS attacks from stealing cookies
// - Only accessible by HTTP requests
// - JavaScript CANNOT access HttpOnly cookies
// document.cookie won't include HttpOnly cookies

// Example 4: SameSite attribute (CSRF protection)
document.cookie = "token=abc123; SameSite=Strict; path=/";
// SameSite=Strict: Cookie only sent for same-site requests

document.cookie = "token=abc123; SameSite=Lax; path=/";
// SameSite=Lax: Cookie sent for top-level navigation

document.cookie = "token=abc123; SameSite=None; Secure; path=/";
// SameSite=None: Cookie sent with cross-site requests (requires Secure)

// Example 5: Domain and Path
// Domain-specific
document.cookie = "data=value; domain=.example.com; path=/";
// Accessible by example.com and subdomains

// Path-specific
document.cookie = "data=value; path=/admin";
// Only accessible on /admin paths

// Example 6: Complete secure cookie
document.cookie = "session=xyz789; max-age=3600; Secure; HttpOnly; SameSite=Strict; path=/";

// Note: HttpOnly must be set by server!
// JavaScript can only set: expires, max-age, path, domain (limited), Secure, SameSite`,
  },
  {
    title: "Practical Cookie Examples",
    description:
      "Real-world examples of using cookies.",
    language: "JavaScript",
    code: `// Practical Cookie Examples

// Example 1: Remember me functionality
function setRememberMe(username, remember) {
  const days = remember ? 30 : 1;
  
  document.cookie = \`username=\${encodeURIComponent(username)}; max-age=\${days * 24 * 60 * 60}; path=/;\`;
}

function getRememberedUser() {
  return decodeURIComponent(getCookie("username") || "");
}

// Use it
const checkbox = document.querySelector("#rememberMe");
checkbox.addEventListener("change", (e) => {
  const username = document.querySelector("#username").value;
  setRememberMe(username, e.target.checked);
});

// Load on page load
const savedUser = getRememberedUser();
if (savedUser) {
  document.querySelector("#username").value = savedUser;
}

// Example 2: Theme preference
function setTheme(theme) {
  document.cookie = \`theme=\${theme}; max-age=31536000; path=/;\`;
}

function getTheme() {
  return getCookie("theme") || "light";
}

// Apply theme
const theme = getTheme();
document.body.className = theme + "-mode";

// Save when changed
document.querySelector("#themeToggle").addEventListener("click", () => {
  const newTheme = document.body.classList.contains("dark-mode") ? "dark" : "light";
  setTheme(newTheme);
});

// Example 3: Language preference
function setLanguage(lang) {
  document.cookie = \`lang=\${lang}; max-age=31536000; path=/;\`;
}

function getLanguage() {
  return getCookie("lang") || "en";
}

// Use it
const userLang = getLanguage();
document.documentElement.lang = userLang;

// Example 4: Shopping cart (basic)
const cart = {
  items: [],
  
  addItem(product) {
    this.items.push(product);
    this.save();
  },
  
  save() {
    document.cookie = \`cart=\${encodeURIComponent(JSON.stringify(this.items))}; max-age=604800; path=/;\`;
  },
  
  load() {
    const cartData = getCookie("cart");
    this.items = cartData ? JSON.parse(decodeURIComponent(cartData)) : [];
  }
};

cart.load();

// Example 5: Last visit tracking
function trackVisit() {
  const lastVisit = getCookie("lastVisit");
  const now = new Date().toISOString();
  
  if (lastVisit) {
    const lastDate = new Date(lastVisit);
    const daysSince = Math.floor((Date.now() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysSince === 0) {
      console.log("Welcome back today!");
    } else if (daysSince === 1) {
      console.log("Welcome back! You were here yesterday.");
    } else {
      console.log(\`Welcome back! Last visit: \${daysSince} days ago\`);
    }
  }
  
  // Update last visit
  document.cookie = \`lastVisit=\${now}; max-age=31536000; path=/;\`;
}

trackVisit();`,
  },
  {
    title: "Cookie Limitations and Best Practices",
    description:
      "Understanding cookie limitations and how to use them properly.",
    language: "JavaScript",
    code: `// Cookie Limitations and Best Practices

// Limitations:
// 1. Small size (4 KB per cookie)
// 2. Limited number per domain (20-50 cookies)
// 3. Sent with every request (increases bandwidth)
// 4. Slower than localStorage
// 5. Can be disabled by user

// Best Practices:

// 1. DON'T store sensitive data
// BAD: Storing password in cookie
document.cookie = "password=secret123";

// GOOD: Store only session token
document.cookie = "sessionId=xyz789; Secure; HttpOnly; SameSite=Strict";

// 2. DON'T store large data
// BAD: Storing large data
document.cookie = "data=" + largeString; // Might exceed limit!

// GOOD: Use localStorage for large data
localStorage.setItem("data", largeString);

// 3. Use cookies for what they're good for
// Cookies are best for:
// - Authentication tokens (set by server with HttpOnly)
// - Session identifiers
// - Small preferences

// 4. Check cookie count
function getCookieCount() {
  return document.cookie.split("; ").length;
}

console.log("Cookies:", getCookieCount());

// 5. Handle cookie errors
function safeGetCookie(name) {
  try {
    const value = getCookie(name);
    return value ? decodeURIComponent(value) : null;
  } catch (error) {
    console.error("Cookie error:", error);
    return null;
  }
}

// 6. Cookie expiration helper
function setCookieWithExpiry(name, value, hours) {
  const date = new Date();
  date.setHours(date.getHours() + hours);
  
  document.cookie = \`\${name}=\${encodeURIComponent(value)}; expires=\${date.toUTCString()}; path=/\`;
}

// Use it
setCookieWithExpiry("temp", "data", 24); // Expires in 24 hours

// 7. Clear all cookies
function clearAllCookies() {
  const cookies = document.cookie.split("; ");
  
  cookies.forEach(cookie => {
    const name = cookie.split("=")[0];
    document.cookie = \`\${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/\`;
  });
}

// 8. Modern alternative pattern
// Use cookies for auth (server-side)
// Use localStorage for everything else

// Server sets HttpOnly cookie
// Client uses localStorage for UI preferences

// Example pattern:
// - Server: Set-Cookie: sessionId=xyz; HttpOnly; Secure
// - Client: localStorage.setItem("theme", "dark")

// 9. GDPR compliance
// Inform users about cookies
function showCookieBanner() {
  const consent = getCookie("cookieConsent");
  
  if (!consent) {
    // Show banner
    const banner = document.querySelector("#cookieBanner");
    banner.style.display = "block";
    
    // Accept button
    document.querySelector("#acceptCookies").addEventListener("click", () => {
      document.cookie = "cookieConsent=true; max-age=31536000; path=/";
      banner.style.display = "none";
    });
  }
}

showCookieBanner();`,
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
    icon: "🍪",
    title: "Cookies",
    body: "Small text files. 4 KB limit. Sent with every HTTP request.",
  },
  {
    icon: "⚙️",
    title: "Options",
    body: "Secure, HttpOnly, SameSite, expires. Set by server or JavaScript.",
    isCode: true,
    code: "document.cookie = 'name=value; max-age=3600; Secure; path=/';",
  },
  {
    icon: "🔒",
    title: "Security",
    body: "HttpOnly prevents JS access. Secure requires HTTPS. SameSite prevents CSRF.",
  },
  {
    icon: "💡",
    title: "Best Practice",
    body: "Use for auth tokens only. Use localStorage for other data. Don't store sensitive info.",
  },
];

export default function CookiesPage() {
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
        <h1 className="text-4xl font-bold mb-3">Cookies</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Small text files for storing data and authentication.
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