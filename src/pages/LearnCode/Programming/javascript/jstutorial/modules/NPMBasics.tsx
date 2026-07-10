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
    title: "What is NPM?",
    description:
      "NPM (Node Package Manager) is the world's largest software registry for JavaScript packages.",
    language: "JavaScript",
    code: `// NPM - Node Package Manager
// The largest code registry in the world

// What is NPM?
// - Package manager for JavaScript
// - Registry of 1M+ packages
// - Command-line tool (comes with Node.js)
// - Manages dependencies and versions

// Why NPM?
// 1. Reuse code (don't reinvent the wheel)
// 2. Easy installation (npm install)
// 3. Version management (semantic versioning)
// 4. Dependency management (automatic)
// 5. Scripts (automate tasks)

// Package: A reusable piece of code
// Examples: React, Express, Lodash, Moment.js

// Node.js includes NPM
// Check if installed: npm --version

// NPM Registry:
// https://www.npmjs.com
// Search, discover, and publish packages`,
  },
  {
    title: "Using NPM",
    description:
      "Learn how to initialize projects, install packages, and manage dependencies.",
    language: "JavaScript",
    code: `// USING NPM

// Step 1: Initialize a new project
// In your project folder:
npm init

// Creates package.json with:
// - Project name
// - Version
// - Description
// - Entry point
// - Dependencies
// - Scripts

// Or use -y flag for defaults
npm init -y

// Step 2: Install packages

// Local install (default) - for this project
npm install lodash
# or
npm i lodash

// Installs to: node_modules/
// Adds to package.json dependencies

// Global install - available everywhere
npm install -g typescript
# or
npm i -g typescript

// Install specific version
npm install react@18.2.0

// Install version range
npm install react@">=18.0.0 <19.0.0"
npm install react@"^18.2.0"

// Install multiple packages
npm install lodash express cors

// Install as dev dependency
npm install --save-dev jest
# or
npm install -D jest

// Dev dependencies: Only needed for development
// (testing, building, linting)
// Dependencies: Needed in production

// Step 3: package.json structure
{
  "name": "my-project",
  "version": "1.0.0",
  "description": "My awesome project",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest",
    "build": "webpack"
  },
  "dependencies": {
    "express": "^4.18.2",
    "lodash": "^4.17.21"
  },
  "devDependencies": {
    "jest": "^29.6.0",
    "nodemon": "^3.0.0"
  }
}

// Step 4: Using installed packages

// After: npm install lodash
const _ = require('lodash');

// Or with ES6 modules
import _ from 'lodash';

console.log(_.join(['Hello', 'World'], ' '));

// Step 5: node_modules folder
// Contains all installed packages
// Usually in .gitignore (don't commit)

// To reinstall from package.json:
npm install`,
  },
  {
    title: "NPM Scripts and Commands",
    description:
      "Using NPM scripts to automate common tasks.",
    language: "JavaScript",
    code: `// NPM SCRIPTS - Automate tasks

// package.json
{
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest",
    "build": "webpack",
    "lint": "eslint src/**/*.js",
    "format": "prettier --write src/**/*.js",
    "clean": "rm -rf dist",
    "deploy": "npm run build && npm run deploy:prod",
    "deploy:prod": "firebase deploy"
  }
}

// Run scripts:
npm start          # Runs: node index.js
npm run dev        # Runs: nodemon index.js
npm test           # Runs: jest
npm run build      # Runs: webpack

// Common scripts:

// 1. Development server
"dev": "vite"
"dev": "next dev"
"dev": "react-scripts start"

// 2. Build
"build": "vite build"
"build": "next build"
"build": "react-scripts build"

// 3. Test
"test": "jest"
"test": "vitest"
"test": "mocha"

// 4. Lint
"lint": "eslint src/"
"lint:fix": "eslint src/ --fix"

// 5. Format
"format": "prettier --write \"**/*.js\""

// Chaining commands (with &&)
"build:deploy": "npm run build && firebase deploy"

// Running multiple commands (with &)
"watch": "nodemon index.js & livereload"

// Passing arguments
"test": "jest --coverage"
npm test -- --watch

// Lifecycle scripts:
// - prestart: Runs before start
// - poststart: Runs after start
// - preinstall: Runs before install
// - postinstall: Runs after install

// Example:
{
  "scripts": {
    "prestart": "npm run lint",
    "start": "node index.js",
    "poststart": "echo 'Server started!'"
  }
}

// Step 6: Custom scripts
{
  "scripts": {
    "hello": "echo Hello World",
    "list": "dir",
    "date": "date",
    
    // Combine commands
    "greet": "echo Hello && echo World",
    
    // Using node
    "version": "node -e \"console.log(process.version)\"",
    
    // Run JS file
    "utils": "node utils.js"
  }
}

// Step 7: Environment variables
// Access via: process.env.VARIABLE_NAME

// .env file:
API_URL=http://localhost:3000
API_KEY=secret123

// .env.production:
API_URL=https://api.example.com

// Use in code:
const apiUrl = process.env.API_URL;

// Use in scripts:
"start": "node -r dotenv/config index.js"

// Step 8: NPM configuration
// View config
npm config list

// Set config
npm config set init-author-name "John Doe"
npm config set save-exact true

// Get config
npm config get init-author-name

// .npmrc file (project-specific)
save-exact=true
legacy-peer-deps=true
engine-strict=true

// Step 9: Package versions
// Semantic Versioning (SemVer): MAJOR.MINOR.PATCH

// ^1.2.3: Compatible with 1.x.x (MINOR updates)
npm install package-name

// ~1.2.3: Compatible with 1.2.x (PATCH updates)
npm install package-name

// 1.2.3: Exact version
npm install package-name@1.2.3

// >1.2.3: Greater than 1.2.3
npm install package-name@">1.2.3"

// Step 10: Update packages
npm update           # Update all
npm update lodash    # Update specific

// Check outdated packages
npm outdated

// Uninstall
npm uninstall lodash
npm remove lodash`,
  },
  {
    title: "Working with package.json",
    description:
      "Understanding and managing package.json configuration.",
    language: "JavaScript",
    code: `// PACKAGE.JSON - Project configuration file

// Complete package.json example:
{
  "name": "my-awesome-project",      // Package name (lowercase, no spaces)
  "version": "1.0.0",                // Version (SemVer)
  "description": "A cool project",   // Short description
  "main": "index.js",                // Entry point
  "module": "src/index.js",          // ES module entry (optional)
  "types": "src/types.d.ts",         // TypeScript types (optional)
  "scripts": {                       // NPM scripts
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest",
    "build": "webpack"
  },
  "keywords": [                      // Search keywords
    "javascript",
    "tutorial",
    "awesome"
  ],
  "author": "John Doe",              // Author
  "license": "MIT",                  // License type
  "repository": {                    // Git repository
    "type": "git",
    "url": "https://github.com/user/repo"
  },
  "bugs": {                          // Bug tracker
    "url": "https://github.com/user/repo/issues"
  },
  "homepage": "https://myproject.com", // Homepage
  
  "dependencies": {                  // Production dependencies
    "express": "^4.18.2",
    "lodash": "^4.17.21",
    "react": "^18.2.0"
  },
  
  "devDependencies": {               // Dev dependencies
    "jest": "^29.6.0",
    "nodemon": "^3.0.0",
    "eslint": "^8.45.0"
  },
  
  "peerDependencies": {              // Peer dependencies
    "react": ">=16.8.0"
  },
  
  "engines": {                       // Engine requirements
    "node": ">=14.0.0",
    "npm": ">=7.0.0"
  },
  
  "browserslist": [                  // Browser support
    "defaults",
    "not IE 11"
  ]
}

// Important fields:

// name: Must be lowercase, no spaces, unique on npm
"name": "my-project"

// version: Semantic versioning
"version": "1.0.0"  // Major.Minor.Patch

// dependencies: Packages needed in production
"dependencies": {
  "express": "^4.18.0"  // Any 4.18.x version
}

// devDependencies: Only for development
"devDependencies": {
  "jest": "^29.0.0"     // Testing library
}

// scripts: Shortcuts for commands
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}

// Special scripts:
"scripts": {
  "prepublishOnly": "npm test",  // Before publish
  "postinstall": "node setup.js" // After install
}

// Publishing to NPM:
// 1. Create account at npmjs.com
// 2. Login: npm login
// 3. Publish: npm publish

// Semantic Versioning:
// 1.0.0 → 1.0.1 (patch: Bug fixes)
// 1.0.0 → 1.1.0 (minor: New features)
// 1.0.0 → 2.0.0 (major: Breaking changes)

// View package info
npm view lodash

// View package versions
npm view lodash versions

// package-lock.json
// - Generated automatically
// - Locks exact versions
// - Ensures same installs everywhere
// - Commit to git

// yarn.lock (if using yarn)
// Same purpose as package-lock.json

// Dependencies resolution:
// - npm installs dependencies in node_modules/
// - Flat structure when possible
// - Deduplicates similar versions

// Example: Install tree
project/
  node_modules/
    lodash/              # Main package
    react/               # Another package
    node_modules/
      react-dom/         # Nested dependency

// Peer dependencies:
// Package needs another package to work
// Example: react-plugin needs react

"peerDependencies": {
  "react": ">=16.8.0"
}

// Optional dependencies:
"optionalDependencies": {
  "fsevents": "^1.2.7"  // macOS only
}

// Bundle dependencies:
// Include specific packages in your package
"bundledDependencies": [
  "internal-lib"
]

// Publishing private packages:
npm publish --access restricted  // Private
npm publish --access public      // Public (default)

// Scoped packages:
"name": "@username/package-name"

// Example:
"name": "@zulqarnaindev/utilities"`,
  },
  {
    title: "NPM Best Practices",
    description:
      "Best practices for managing packages with NPM.",
    language: "JavaScript",
    code: `// NPM BEST PRACTICES

// 1. Always use package.json
// Don't install packages manually
// ❌ BAD: Downloading and copying files
// ✅ GOOD: npm install package

// 2. Commit package.json and package-lock.json
// Don't commit node_modules/
// Other developers run npm install to get packages

// 3. Use semantic versioning
// ^1.2.3 - Accepts minor and patch updates
// ~1.2.3 - Accepts only patch updates
// 1.2.3 - Exact version

// 4. Regularly update dependencies
npm outdated        # Check outdated
npm update          # Update all
npm audit fix       # Fix vulnerabilities

// 5. Use npm ci for CI/CD
// Faster, deterministic installs
npm ci              # Clean install from package-lock.json

// 6. Don't commit node_modules
// Add to .gitignore:
node_modules/

// 7. Use semantic commit messages
"scripts": {
  "commit": "cz commit"
}

// 8. Use .npmrc for configuration
// .npmrc file in project:
save-exact=true
legacy-peer-deps=true
registry=https://registry.npmjs.org/

// 9. Use scripts instead of manual commands
// ❌ BAD: Remembering long commands
// ✅ GOOD: npm run dev

// 10. Check for vulnerabilities
npm audit           # Check for security issues
npm audit fix       # Fix automatically

// 11. Use npx for running packages
// Don't install globally if not needed
npx create-react-app my-app
npx eslint src/

// 12. Lock versions for production
// Use package-lock.json or yarn.lock
# DON'T do this:
"dependencies": {
  "express": "*"  # Any version!
}

// DO this:
"dependencies": {
  "express": "4.18.2"  # Exact version
}

// 13. Clean up unused packages
npm prune           # Remove extraneous packages
npm uninstall unused-package

// 14. Use workspaces for monorepos
// package.json (root)
{
  "workspaces": [
    "packages/*"
  ]
}

// Structure:
packages/
  frontend/
  backend/
  shared/

// Install all at once from root:
npm install

// 15. Publish packages correctly
// Always bump version before publishing
npm version patch   # 1.0.0 -> 1.0.1
npm version minor   # 1.0.0 -> 1.1.0
npm version major   # 1.0.0 -> 2.0.0

// Then publish:
npm publish

// 16. Use .npmignore
// Exclude files from package
.git/
node_modules/
tests/
*.test.js

// 17. Tag versions
git tag v1.0.0
git push --tags

// 18. Document your package
// Add README.md with usage examples

// 19. Use environment variables
// Don't hardcode secrets
// Use .env files

// 20. Check package health
// Before using a package:
npm view package-name
// Check: Downloads, version, license, dependencies

// Example: Complete workflow
// 1. Create project
mkdir my-project && cd my-project
npm init -y

// 2. Install dependencies
npm install express lodash

// 3. Install dev dependencies
npm install -D jest nodemon eslint

// 4. Add scripts
// In package.json:
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js",
  "test": "jest",
  "lint": "eslint ."
}

// 5. Write code
// index.js, src/, etc.

// 6. Run
npm run dev

// 7. Test
npm test

// 8. Build (if needed)
npm run build

// 9. Deploy
npm start

// 10. Share
// Push package.json to GitHub
// Others can: npm install && npm start`,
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
    title: "NPM",
    body: "World's largest package registry. Manages dependencies and versions.",
  },
  {
    icon: "⚡",
    title: "Commands",
    body: "npm install, npm run, npm publish. Manage packages easily.",
    isCode: true,
    code: "npm install package\nnpm run script\nnpm publish",
  },
  {
    icon: "📋",
    title: "package.json",
    body: "Project configuration file. Lists dependencies and scripts.",
  },
  {
    icon: "✅",
    title: "Best Practices",
    body: "Lock versions, audit security, use scripts, commit package.json.",
  },
];

export default function NPMBasicsPage() {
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
        <h1 className="text-4xl font-bold mb-3">NPM Basics</h1>
        <p className="text-purple-200 text-base max-w-xl mx-auto leading-relaxed">
          Manage packages and dependencies in your projects.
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