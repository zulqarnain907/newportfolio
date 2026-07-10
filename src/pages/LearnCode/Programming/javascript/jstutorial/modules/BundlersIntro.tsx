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
    title: "What are Bundlers?",
    description:
      "Bundlers combine multiple JavaScript files into a single optimized file for production.",
    language: "JavaScript",
    code: `// BUNDLERS - Combine multiple files into one
// Essential for modern web development

// What is a bundler?
// - Tool that combines multiple files
// - Optimizes code for production
// - Handles dependencies automatically
// - Transpiles modern JS to older versions

// Why do we need bundlers?
// 1. Multiple modules → Single file (fewer HTTP requests)
// 2. Modern JS → Older JS (browser compatibility)
// 3. CSS, images → JavaScript (asset management)
// 4. Code optimization (minification, tree shaking)

// Popular bundlers:
// - Webpack (most popular, highly configurable)
// - Vite (fast, modern, simpler)
// - Rollup (great for libraries)
// - Parcel (zero-config, easy to use)
// - esbuild (extremely fast)

// Without bundler:
// index.html
//   <script src="module1.js"></script>
//   <script src="module2.js"></script>
//   <script src="module3.js"></script>
//   // 3 HTTP requests!

// With bundler:
// index.html
//   <script src="bundle.js"></script>
//   // 1 HTTP request, all code combined`,
  },
  {
    title: "How Bundlers Work",
    description:
      "Understanding the bundling process and what bundlers do.",
    language: "JavaScript",
    code: `// HOW BUNDLERS WORK

// The bundling process:
// 1. Entry point - Start with main file (e.g., index.js)
// 2. Dependency graph - Find all imported modules
// 3. Transform - Convert code (JSX, TypeScript, etc.)
// 4. Bundle - Combine everything into one file
// 5. Optimize - Minify, remove unused code
// 6. Output - Generate final bundle.js

// Example project structure:
// project/
//   src/
//     index.js          (entry point)
//     utils.js
//     components/
//       Button.js
//       Modal.js
//   package.json
//   webpack.config.js

// src/index.js
import { add } from './utils.js';
import Button from './components/Button.js';

console.log(add(5, 3));

// src/utils.js
export function add(a, b) {
  return a + b;
}

// src/components/Button.js
export default class Button {
  constructor() {}
}

// After bundling → bundle.js (all in one file)
// (all code combined and optimized)

// Example: Webpack configuration
// webpack.config.js
const path = require('path');

module.exports = {
  // Entry point
  entry: './src/index.js',
  
  // Output
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist')
  },
  
  // Loaders (transform files)
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader' // Convert modern JS
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'] // Handle CSS
      }
    ]
  },
  
  // Plugins (additional functionality)
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html'
    })
  ]
};

// Run bundler
// npx webpack
// Output: dist/bundle.js

// Example: Vite (simpler)
// vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
  root: './src',
  build: {
    outDir: '../dist'
  }
});

// Run with Vite
// npm run build
// Output: dist/assets/index-[hash].js

// Key concepts:

// 1. Entry point
// Where bundler starts
entry: './src/main.js'

// 2. Output
// Where bundled file goes
output: {
  filename: 'bundle.js',
  path: './dist'
}

// 3. Loaders
// Transform non-JS files
// Example: Babel (JSX → JS), CSS loader

// 4. Plugins
// Add extra functionality
// Example: Minification, HTML generation

// 5. Tree shaking
// Remove unused code
// Only include what's actually used

// Example:
// utils.js
export function used() {}
export function unused() {}

// index.js
import { used } from './utils.js';

// Bundle only includes 'used', not 'unused'

// 6. Code splitting
// Split bundle into multiple chunks
// Load on demand (lazy loading)

// Example:
import('./lazyModule.js').then(module => {
  module.doSomething();
});

// Benefits:
// - Smaller initial bundle
// - Load code when needed
// - Better performance`,
  },
  {
    title: "Common Bundler Features",
    description:
      "Key features that bundlers provide for modern development.",
    language: "JavaScript",
    code: `// BUNDLER FEATURES

// Feature 1: Module Resolution
// Bundlers automatically find and include dependencies

// main.js
import { format } from './utils.js';
// Bundler finds utils.js automatically

// package.json
// {
//   "dependencies": {
//     "lodash": "^4.17.21"
//   }
// }

// main.js
import _ from 'lodash';
// Bundler loads from node_modules

// Feature 2: Asset Management
// Handle images, fonts, CSS

// Import CSS
import './styles.css';

// Import image
import logo from './logo.png';

// Use in code
<img src={logo} alt="Logo" />;

// Feature 3: Transpilation
// Convert modern JS to older versions

// Modern JS (ES6+)
const sum = (a, b) => a + b;

// Transpiled to ES5
var sum = function(a, b) {
  return a + b;
};

// Tools: Babel, SWC, esbuild

// Feature 4: Hot Module Replacement (HMR)
// Update code without full page reload

// Development server
// - Change code
// - Browser updates instantly
// - Keep app state

// Webpack HMR example
if (module.hot) {
  module.hot.accept('./utils', () => {
    console.log('Utils updated!');
  });
}

// Vite HMR (automatic)
// Just works out of the box!

// Feature 5: Environment Variables
// Different configs for dev/prod

// .env.development
VITE_API_URL=http://localhost:3000

// .env.production
VITE_API_URL=https://api.example.com

// Use in code
const apiUrl = import.meta.env.VITE_API_URL;

// Feature 6: Caching
// Long-term caching with content hashes

// Output: app.[contenthash].js
// If content changes → new hash
// If content same → same hash (browser caches)

// Feature 7: Dev Server
// Local development server

// Start dev server
// npm run dev

// Features:
// - Live reload
// - HMR
// - Proxy API requests
// - HTTPS support

// Feature 8: Source Maps
// Map bundled code back to original

// Debug original code in browser
// Even though running bundled code

// Feature 9: Analysis
// See what's in your bundle

// Tools:
// - webpack-bundle-analyzer
// - rollup-plugin-visualizer

// Shows:
// - File sizes
// - Dependencies
// - Unused code

// Feature 10: Polyfills
// Add missing browser features

// Example: Promise, fetch, Array.from

// Use core-js
import 'core-js/stable';
import 'regenerator-runtime/runtime';

// Or with preset
import 'core-js/stable';
import 'regenerator-runtime/runtime';

// Feature 11: Tree Shaking
// Remove unused code

// utils.js
export function add(a, b) { return a + b; }
export function multiply(a, b) { return a * b; }

// main.js
import { add } from './utils.js';

// Bundle only includes 'add', not 'multiply'

// Feature 12: Minification
// Reduce file size

// Before:
const userName = "Alice";
console.log(userName);

// After (minified):
const a="Alice";console.log(a);

// Results in smaller file size`,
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
    icon: "📦",
    title: "Bundlers",
    body: "Tools that combine multiple files into one optimized bundle.",
  },
  {
    icon: "⚙️",
    title: "Process",
    body: "Entry → Dependencies → Transform → Bundle → Optimize → Output.",
    isCode: true,
    code: "entry: './src/index.js'\noutput: './dist/bundle.js'\nloaders: [babel, css]\nplugins: [minify]",
  },
  {
    icon: "🚀",
    title: "Benefits",
    body: "Faster loading, fewer requests, browser compatibility, optimization.",
  },
  {
    icon: "🛠️",
    title: "Popular Tools",
    body: "Webpack, Vite, Rollup, Parcel, esbuild. Each has different strengths.",
  },
];

export default function BundlersIntroPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Modules & Tooling
        </span>
        <h1 className="text-4xl font-bold mb-3">Bundlers (Intro)</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Combine and optimize multiple files for production.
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