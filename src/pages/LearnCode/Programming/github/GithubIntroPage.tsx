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
  Github,
  GitPullRequest,
  Star,
  Activity,
  MessageSquare,
  Shield,
  GitFork,
  GitMerge,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#24292F"; // GitHub dark gray
// const ACCENT_GREEN = "#2DA44E"; // GitHub green
// const ACCENT_PURPLE = "#6E40C9"; // GitHub purple

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "GitHub Tutorial",
    items: [
      "GitHub HOME",
      "GitHub Introduction",
      "GitHub Sign Up",
      "GitHub First Repository",
      "GitHub Profile Setup",
      "GitHub Interface Tour",
    ],
  },
  {
    title: "Core Features",
    items: [
      "Repositories",
      "Branches",
      "Commits",
      "Pull Requests",
      "Issues",
      "Projects",
      "Wiki",
      "Actions (CI/CD)",
      "Pages",
      "Discussions",
    ],
  },
  {
    title: "Collaboration",
    items: [
      "Forking",
      "Cloning",
      "Syncing Forks",
      "Collaborators",
      "Code Review",
      "Protected Branches",
      "Team Management",
      "Organizations",
    ],
  },
  {
    title: "Advanced",
    items: [
      "GitHub CLI",
      "GitHub API",
      "Webhooks",
      "Actions Workflows",
      "Security Features",
      "Dependabot",
      "Secret Scanning",
      "CodeQL",
    ],
  },
  {
    title: "Resources",
    items: [
      "GitHub Skills",
      "GitHub Docs",
      "GitHub Community",
      "GitHub Stars",
      "GitHub Education",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

// const codeCloneRepo = `# Clone a repository (HTTPS)
// git clone https://github.com/username/repository.git

// # Clone with SSH (recommended for security)
// git clone git@github.com:username/repository.git

// # Clone specific branch
// git clone -b branch-name https://github.com/username/repository.git

// # Clone to specific directory
// git clone https://github.com/username/repository.git my-folder

// # Shallow clone (only latest commit, faster)
// git clone --depth 1 https://github.com/username/repository.git`;

const codeGitHubCLI = `# Install GitHub CLI
# macOS
brew install gh

# Windows (winget)
winget install --id GitHub.cli

# Linux (Ubuntu/Debian)
sudo apt install gh

# Authenticate
gh auth login

# Create a repository
gh repo create my-repo --public --clone

# Clone a repository
gh repo clone username/repository

# Create an issue
gh issue create --title "Bug report" --body "Description of bug"

# Create a pull request
gh pr create --title "Add new feature" --body "PR description"

# List pull requests
gh pr list --state open

# Merge pull request
gh pr merge 123 --merge

# View repository info
gh repo view username/repository --web

# Fork a repository
gh repo fork username/repository --clone`;

const codeActionsWorkflow = `# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Build project
      run: npm run build
    
    - name: Deploy to GitHub Pages
      if: github.ref == 'refs/heads/main'
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: \${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./build`;

const codeMarkdownReadme = `# Project Title

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Build Status](https://github.com/username/repo/actions/workflows/ci.yml/badge.svg)

## 📝 Description
A brief description of what this project does and who it's for.

## ✨ Features
- Feature 1
- Feature 2
- Feature 3

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
\`\`\`bash
git clone https://github.com/username/repo.git
cd repo
npm install
\`\`\`

### Usage
\`\`\`bash
npm start
\`\`\`

## 📚 Documentation
Link to detailed documentation

## 🤝 Contributing
Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md)

## 📄 License
This project is licensed under the MIT License

## 👏 Acknowledgments
- Thanks to...
- Built with...

## 📧 Contact
Your Name - [@yourtwitter](https://twitter.com/yourtwitter) - email@example.com

Project Link: https://github.com/username/repo`;

const codeCreateRepo = `# Create new repository via command line
echo "# my-project" >> README.md
git init
git add README.md
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/my-project.git
git push -u origin main

# Push existing repository
git remote add origin https://github.com/username/my-project.git
git branch -M main
git push -u origin main

# Create repository with GitHub CLI
gh repo create my-project --public --description "My new project" --clone

# Push local repository to GitHub
git push --set-upstream origin main`;

const codeForkSync = `# Add upstream remote (original repository)
git remote add upstream https://github.com/original-owner/repository.git

# Verify remotes
git remote -v
# origin    https://github.com/YOUR-USERNAME/repository.git (fetch)
# origin    https://github.com/YOUR-USERNAME/repository.git (push)
# upstream  https://github.com/ORIGINAL-OWNER/repository.git (fetch)
# upstream  https://github.com/ORIGINAL-OWNER/repository.git (push)

# Fetch upstream changes
git fetch upstream

# Switch to main branch
git checkout main

# Merge upstream changes
git merge upstream/main

# Push to your fork
git push origin main

# One-liner to sync fork (with GitHub CLI)
gh repo sync username/repository --branch main`;

const codeSetupSSH = `# Generate SSH key
ssh-keygen -t ed25519 -C "your-email@example.com"

# Start SSH agent
eval "$(ssh-agent -s)"

# Add SSH key to agent
ssh-add ~/.ssh/id_ed25519

# Copy public key to clipboard
# macOS
pbcopy < ~/.ssh/id_ed25519.pub

# Linux
cat ~/.ssh/id_ed25519.pub | xclip -selection clipboard

# Windows (Git Bash)
cat ~/.ssh/id_ed25519.pub | clip

# Test SSH connection
ssh -T git@github.com

# Expected output:
# Hi username! You've successfully authenticated...`;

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
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
            style={{ backgroundColor: ACCENT }}
          >
            <Github className="w-4 h-4 mr-2" />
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
  color?: "yellow" | "blue" | "green" | "red" | "purple";
  children: React.ReactNode;
}) {

  const map = {
    yellow: { bg: "bg-[#ffffcc]", border: "border-[#ffeb3b]" },
    blue:   { bg: "bg-[#eef4fb]", border: "border-[#3776ab]" },
    green:  { bg: "bg-[#f0f9eb]", border: "border-[#6db33f]" },
    red:    { bg: "bg-[#fff0f0]", border: "border-[#e53e3e]" },
    purple: { bg: "bg-[#f5f0ff]", border: "border-[#7e57c2]" },
  };

  type Color = keyof typeof map;

  const s = map[color as Color] || map.yellow;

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
        📚 GitHub Concepts Explained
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
const GithubIntroPage = () => {
  const [activeItem, setActiveItem] = useState("GitHub Introduction");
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
          title="GitHub Tutorial"
          icon={<Github className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#24292F]"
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
              <span>GitHub</span>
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
                GitHub HOME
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
                GitHub Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                The world's leading platform for software development, collaboration, and open source
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🐙</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Where the World Builds Software — Join 100+ Million Developers!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    GitHub is the world's largest platform for hosting and collaborating on code.
                    It combines Git version control with powerful collaboration features like pull requests,
                    issue tracking, project management, and CI/CD. Whether you're a beginner or a pro,
                    GitHub is essential for modern software development!
                  </p>
                </div>
              </div>

              {/* ── What is GitHub ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is GitHub? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">GitHub</strong> is a web-based platform that provides
                    hosting for software development and version control using Git. It was founded in 2008
                    and acquired by Microsoft in 2018 for $7.5 billion.
                  </p>
                  <p>
                    GitHub adds a <strong className="text-gray-900">social layer</strong> on top of Git,
                    providing features like:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>📦 <strong>Repository hosting</strong> — Store your code in the cloud</li>
                    <li>👥 <strong>Collaboration tools</strong> — Pull requests, code review, issues</li>
                    <li>🔄 <strong>GitHub Actions</strong> — CI/CD and automation</li>
                    <li>📚 <strong>Documentation</strong> — Wikis and GitHub Pages</li>
                    <li>🔒 <strong>Security features</strong> — Dependabot, secret scanning</li>
                    <li>📊 <strong>Project management</strong> — Projects, milestones, discussions</li>
                  </ul>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏢</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    If Git is like a personal journal that tracks every change you make to your writing,
                    GitHub is like a public library where you can share your book, invite others to contribute,
                    discuss chapters, track issues, and publish new editions — all while keeping a complete
                    history of every change ever made!
                  </p>
                </div>
              </section>

              {/* ── Why GitHub ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why GitHub? 🚀</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "🌍", title: "Largest Community", desc: "100+ million developers, 400+ million repositories. Largest code host in the world!", border: "border-blue-400" },
                    { emoji: "🤝", title: "Open Source Hub", desc: "Home to Linux, React, VS Code, TensorFlow, and millions of open source projects.", border: "border-green-500" },
                    { emoji: "⚙️", title: "GitHub Actions", desc: "Built-in CI/CD for building, testing, and deploying automatically.", border: "border-yellow-400" },
                    { emoji: "🛡️", title: "Free for Open Source", desc: "Unlimited public repositories, collaborators, and GitHub Actions minutes.", border: "border-red-400" },
                    { emoji: "📱", title: "GitHub Mobile", desc: "Review code, manage issues, and merge PRs from your phone.", border: "border-purple-400" },
                    { emoji: "🎓", title: "GitHub Education", desc: "Free tools and resources for students and teachers.", border: "border-orange-400" },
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

              {/* ── GitHub vs Alternatives ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>GitHub vs GitLab vs Bitbucket 🔍</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Feature</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">GitHub</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">GitLab</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Bitbucket</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Market Share", "⭐ #1 (90M+ users)", "📊 #2 (30M+ users)", "📉 #3 (10M+ users)"],
                        ["CI/CD", "✅ Actions (great)", "✅ Built-in (excellent)", "✅ Pipelines"],
                        ["Free Private Repos", "✅ Unlimited", "✅ Unlimited", "✅ Limited"],
                        ["Self-Hosting", "✅ GitHub Enterprise", "✅ GitLab CE/EE", "✅ Bitbucket Server"],
                        ["Open Source", "❤️ Very strong", "👍 Good", "👌 Decent"],
                        ["Best For", "Open source, community", "DevOps, self-hosted", "Small teams, Jira integration"],
                      ].map(([feature, github, gitlab, bitbucket]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{feature}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{github}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{gitlab}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{bitbucket}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Getting Started ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Getting Started with GitHub 🚀</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 bg-green-50 rounded-lg text-center">
                    <div className="text-3xl mb-2">1️⃣</div>
                    <h3 className="font-bold text-gray-900">Sign Up</h3>
                    <p className="text-xs text-gray-600 mt-1">Create free account at github.com</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <div className="text-3xl mb-2">2️⃣</div>
                    <h3 className="font-bold text-gray-900">Create Repository</h3>
                    <p className="text-xs text-gray-600 mt-1">Click "New" to create your first repo</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg text-center">
                    <div className="text-3xl mb-2">3️⃣</div>
                    <h3 className="font-bold text-gray-900">Clone & Code</h3>
                    <p className="text-xs text-gray-600 mt-1">Clone locally and start coding!</p>
                  </div>
                </div>

                <CodeBlock id="create" code={codeCreateRepo} label="Create Repository via CLI" {...cbp} />
                
                <ExplainTable
                  rows={[
                    { concept: "Repository", explanation: "A project folder that contains all your files and revision history" },
                    { concept: "Clone", explanation: "Download a copy of a repository to your local machine" },
                    { concept: "Fork", explanation: "Create your own copy of someone else's repository" },
                    { concept: "Pull Request", explanation: "Propose changes to a repository for review and merging" },
                    { concept: "Issue", explanation: "Track bugs, enhancements, or tasks for your project" },
                  ]}
                />
              </section>

              {/* ── SSH Setup ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Setting Up SSH Keys 🔐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Using SSH is more secure than HTTPS and lets you avoid entering your password every time.
                </p>

                <CodeBlock id="ssh" code={codeSetupSSH} label="SSH Key Setup" {...cbp} />

                <TipBox emoji="🔐" title="SSH vs HTTPS" color="blue">
                  <strong>SSH is recommended</strong> for frequent Git operations. Once set up, you won't
                  need to enter credentials for each push/pull. Use HTTPS if you're behind a restrictive
                  firewall that blocks SSH.
                </TipBox>
              </section>

              {/* ── Core Features ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Core GitHub Features 🎯</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <GitPullRequest className="w-6 h-6 text-green-600" />
                      <h3 className="font-bold text-gray-900">Pull Requests</h3>
                    </div>
                    <p className="text-sm text-gray-600">Propose changes, discuss implementations, and review code before merging.</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <Activity className="w-6 h-6 text-purple-600" />
                      <h3 className="font-bold text-gray-900">GitHub Actions</h3>
                    </div>
                    <p className="text-sm text-gray-600">Automate builds, tests, and deployments with CI/CD pipelines.</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <MessageSquare className="w-6 h-6 text-blue-600" />
                      <h3 className="font-bold text-gray-900">Issues & Discussions</h3>
                    </div>
                    <p className="text-sm text-gray-600">Track bugs, plan features, and have conversations with your community.</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <Book className="w-6 h-6 text-yellow-600" />
                      <h3 className="font-bold text-gray-900">GitHub Pages</h3>
                    </div>
                    <p className="text-sm text-gray-600">Host static websites directly from your repository for free.</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <Shield className="w-6 h-6 text-red-600" />
                      <h3 className="font-bold text-gray-900">Security Features</h3>
                    </div>
                    <p className="text-sm text-gray-600">Dependabot alerts, secret scanning, and code security analysis.</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <Star className="w-6 h-6 text-yellow-500" />
                      <h3 className="font-bold text-gray-900">Starring & Following</h3>
                    </div>
                    <p className="text-sm text-gray-600">Bookmark interesting projects and follow developers.</p>
                  </div>
                </div>
              </section>

              {/* ── GitHub Actions ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>GitHub Actions — CI/CD Automation ⚙️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  GitHub Actions lets you automate your software workflows. Build, test, and deploy
                  directly from GitHub with free minutes for public repositories.
                </p>

                <CodeBlock id="actions" code={codeActionsWorkflow} label="GitHub Actions Workflow" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
                  {[
                    { trigger: "push", desc: "Run when code is pushed" },
                    { trigger: "pull_request", desc: "Run when PR is opened/updated" },
                    { trigger: "schedule", desc: "Run on a cron schedule" },
                    { trigger: "workflow_dispatch", desc: "Manual trigger" },
                    { trigger: "release", desc: "Run when release is created" },
                    { trigger: "issue_comment", desc: "Run on issue comments" },
                  ].map(({ trigger, desc }) => (
                    <div key={trigger} className="flex items-start gap-2 p-2 border-b border-gray-100">
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900">{trigger}</code>
                      <span className="text-xs text-gray-600">→ {desc}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Forking & Collaboration ──────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Forking & Collaboration 👥</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Forking creates your own copy of someone else's repository, allowing you to
                  freely experiment without affecting the original project.
                </p>

                <div className="bg-gray-100 rounded-lg p-6 my-6">
                  <div className="flex flex-col sm:flex-row justify-around items-center gap-4">
                    <div className="text-center">
                      <Github className="w-12 h-12 mx-auto mb-2 text-gray-700" />
                      <p className="font-bold text-sm">Original Repo</p>
                      <p className="text-xs text-gray-600">owner/repo</p>
                    </div>
                    <GitFork className="w-8 h-8 text-gray-400" />
                    <div className="text-center">
                      <Github className="w-12 h-12 mx-auto mb-2 text-green-600" />
                      <p className="font-bold text-sm">Your Fork</p>
                      <p className="text-xs text-gray-600">you/repo</p>
                    </div>
                    <GitPullRequest className="w-8 h-8 text-gray-400" />
                    <div className="text-center">
                      <GitMerge className="w-12 h-12 mx-auto mb-2 text-purple-600" />
                      <p className="font-bold text-sm">Pull Request</p>
                      <p className="text-xs text-gray-600">Propose changes</p>
                    </div>
                  </div>
                </div>

                <CodeBlock id="fork" code={codeForkSync} label="Syncing a Fork" {...cbp} />

                <TipBox emoji="🌟" title="Open Source Contribution Workflow" color="green">
                  <ol className="text-xs space-y-1 list-decimal pl-4 mt-2">
                    <li>Fork the repository you want to contribute to</li>
                    <li>Clone your fork locally</li>
                    <li>Create a new branch for your changes</li>
                    <li>Make and commit your changes</li>
                    <li>Push to your fork</li>
                    <li>Open a Pull Request to the original repository</li>
                    <li>Respond to code review feedback</li>
                    <li>Celebrate when your PR is merged! 🎉</li>
                  </ol>
                </TipBox>
              </section>

              {/* ── GitHub CLI ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>GitHub CLI — Command Line Power 💻</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  GitHub CLI brings GitHub to your terminal. Manage issues, PRs, releases, and more
                  without leaving the command line.
                </p>

                <CodeBlock id="cli" code={codeGitHubCLI} label="GitHub CLI Commands" {...cbp} />
              </section>

              {/* ── README & Documentation ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>README — Your Project's Front Door 📖</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  A good README is crucial for any project. It's often the first thing people see
                  when visiting your repository.
                </p>

                <CodeBlock id="readme" code={codeMarkdownReadme} label="README.md Template" {...cbp} />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
                  {[
                    { badge: "License", example: "MIT, Apache, GPL" },
                    { badge: "Build Status", example: "GitHub Actions, Travis" },
                    { badge: "Coverage", example: "Codecov, Coveralls" },
                    { badge: "Version", example: "npm, PyPI, Maven" },
                    { badge: "Downloads", example: "npm downloads, PyPI" },
                    { badge: "Social", example: "Twitter, Discord" },
                  ].map(({ badge, example }) => (
                    <div key={badge} className="text-center p-2 bg-gray-50 rounded">
                      <p className="font-bold text-xs text-gray-900">{badge}</p>
                      <p className="text-xs text-gray-600">{example}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── GitHub Profile README ────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>GitHub Profile README ✨</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Create a special README that appears on your GitHub profile. Create a repository
                  with your username and add a README.md!
                </p>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="font-mono text-sm text-gray-700">
                    <div>1. Create repository: <strong className="text-gray-900">username/username</strong></div>
                    <div>2. Add README.md with your content</div>
                    <div>3. It will appear on your profile page!</div>
                  </div>
                </div>

                <TipBox emoji="🎨" title="Make Your Profile Stand Out" color="purple">
                  Use GitHub Actions to auto-update your README with recent activity, blog posts,
                  or GitHub stats. Check out "github-readme-stats" for beautiful stats cards!
                </TipBox>
              </section>

              {/* ── GitHub Pages ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>GitHub Pages — Free Hosting 🌐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Host static websites directly from your GitHub repository for free. Perfect for
                  documentation, portfolios, and project demos.
                </p>

                <div className="bg-gray-900 text-white rounded-lg p-4 mb-4 overflow-x-auto">
                  <pre className="text-xs font-mono">
                    <code>{`# Enable GitHub Pages
1. Go to repository Settings
2. Navigate to "Pages" section
3. Select branch (main) and folder (/docs or /root)
4. Your site will be published at:
   https://username.github.io/repository/

# Custom domain
Add CNAME file with your domain name
Configure DNS with your domain provider`}</code>
                  </pre>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { type: "Project Pages", desc: "Host documentation or demos for your project" },
                    { type: "User/Org Pages", desc: "Create a website for your GitHub profile" },
                    { type: "Blog", desc: "Use Jekyll, Hugo, or static site generators" },
                  ].map(({ type, desc }) => (
                    <div key={type} className="p-3 bg-blue-50 rounded-lg text-center">
                      <p className="font-bold text-gray-900 text-sm">{type}</p>
                      <p className="text-xs text-gray-600">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── GitHub Best Practices ────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>GitHub Best Practices ✨</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { practice: "Write descriptive PR titles", desc: "Make it clear what the PR does at a glance" },
                    { practice: "Use issue templates", desc: "Guide contributors to provide useful information" },
                    { practice: "Protect main branch", desc: "Require PR reviews and status checks before merging" },
                    { practice: "Add .gitignore", desc: "Prevent committing sensitive or unnecessary files" },
                    { practice: "Use meaningful commit messages", desc: "Follow conventional commits format" },
                    { practice: "Keep README updated", desc: "Document setup, usage, and contribution guidelines" },
                    { practice: "Add license", desc: "Specify how others can use your code" },
                    { practice: "Enable discussions", desc: "Foster community conversations" },
                  ].map(({ practice, desc }) => (
                    <div key={practice} className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{practice}</p>
                        <p className="text-xs text-gray-600">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Quick Reference Cheat Sheet ───────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Action</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Command/URL</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Clone repo", "git clone https://github.com/user/repo.git"],
                        ["Create repo", "gh repo create my-repo --public"],
                        ["Open in browser", "gh repo view --web"],
                        ["Create issue", "gh issue create --title \"Bug\" --body \"...\""],
                        ["List PRs", "gh pr list --state open"],
                        ["Checkout PR", "gh pr checkout 123"],
                        ["Create PR", "gh pr create --title \"Feature\" --body \"...\""],
                        ["Merge PR", "gh pr merge 123 --merge"],
                        ["Fork repo", "gh repo fork user/repo --clone"],
                        ["Sync fork", "gh repo sync username/repo --branch main"],
                      ].map(([action, command]) => (
                        <tr key={action} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{action}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-700">{command}</td>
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
                      "GitHub hosts over 400 million repositories and has over 100 million developers!",
                      "Microsoft acquired GitHub for $7.5 billion in 2018 — one of the largest acquisitions in tech history.",
                      "GitHub's logo 'Octocat' was created by graphic designer Simon Oxley as a stock image.",
                      "The White House, NASA, and Apple all use GitHub for their projects.",
                      "GitHub Actions provides 2,000 free minutes per month for private repositories.",
                      "GitHub Copilot, an AI pair programmer, can suggest entire functions and code blocks.",
                      "GitHub's data centers store over 10 petabytes of Git data.",
                      "The first commit on GitHub was made on October 19, 2007 by co-founder Tom Preston-Werner.",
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
                  GitHub HOME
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
                      GitHub Skills — Interactive Learning
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Learn GitHub through interactive, hands-on courses. Practice with real repositories
                    and get instant feedback. Perfect for beginners!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start GitHub Skills
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Explore Open Source
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Find projects to contribute to, explore trending repositories, and join the
                    open source community. Start making your first contribution today!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Explore GitHub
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

export default GithubIntroPage;