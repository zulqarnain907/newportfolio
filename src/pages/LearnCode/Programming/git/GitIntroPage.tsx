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
  GitBranch,
  GitMerge,

  Terminal,
  Github,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#F05032"; // Git orange-red
// const ACCENT_DARK = "#C9512C"; // Darker Git color

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Git Tutorial",
    items: [
      "Git HOME",
      "Git Introduction",
      "Git Installation",
      "Git First Steps",
      "Git Configuration",
      "Git Basics",
      "Git Workflow",
    ],
  },
  {
    title: "Git Commands",
    items: [
      "git init",
      "git clone",
      "git add",
      "git commit",
      "git status",
      "git log",
      "git diff",
      "git reset",
      "git revert",
      "git rm",
      "git mv",
    ],
  },
  {
    title: "Branching & Merging",
    items: [
      "Git Branches",
      "git branch",
      "git checkout",
      "git switch",
      "git merge",
      "git rebase",
      "Cherry-pick",
      "Handling Conflicts",
    ],
  },
  {
    title: "Collaboration",
    items: [
      "Remote Repositories",
      "git remote",
      "git push",
      "git pull",
      "git fetch",
      "Working with GitHub",
      "Pull Requests",
      "Code Review",
      "Forking Workflow",
    ],
  },
  {
    title: "Advanced Topics",
    items: [
      "Git Stash",
      "Git Tags",
      "Git Hooks",
      "Git Bisect",
      "Git Submodules",
      "Git Reflog",
      "Git Filter Branch",
      "Git LFS",
    ],
  },
  {
    title: "Resources",
    items: [
      "Git Cheat Sheet",
      "Git GUI Tools",
      "Git Hosting Services",
      "Git Best Practices",
      "Git Documentation",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeInitConfig = `# Initialize a new Git repository
git init

# Configure user information (required for commits)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Set default branch name
git config --global init.defaultBranch main

# View all configurations
git config --list

# Configure line endings (Windows)
git config --global core.autocrlf true

# Configure line endings (Mac/Linux)
git config --global core.autocrlf input

# Set default text editor
git config --global core.editor "code --wait"  # VS Code
# git config --global core.editor "vim"        # Vim
# git config --global core.editor "nano"       # Nano`;

const codeBasicWorkflow = `# Check status of working directory
git status

# Add a file to staging area
git add filename.txt

# Add all files in current directory
git add .

# Add all files including new ones
git add -A

# Commit staged changes
git commit -m "Initial commit message"

# Commit with detailed message (opens editor)
git commit

# Commit all tracked files without git add
git commit -a -m "Commit all changes"

# View commit history
git log

# View commit history in one line
git log --oneline

# View commit history with graph
git log --graph --oneline --all

# View changes (unstaged)
git diff

# View staged changes
git diff --staged

# View changes between commits
git diff commit1..commit2`;

const codeBranching = `# List all branches
git branch

# List remote branches
git branch -r

# List all branches (local + remote)
git branch -a

# Create a new branch
git branch feature-branch

# Switch to a branch
git checkout feature-branch

# Create and switch to new branch
git checkout -b new-feature

# Modern way to switch branches (Git 2.23+)
git switch feature-branch
git switch -c new-feature  # Create and switch

# Delete a branch
git branch -d feature-branch  # Safe delete
git branch -D feature-branch  # Force delete

# Rename current branch
git branch -m new-name

# Rename any branch
git branch -m old-name new-name

# Show last commit on each branch
git branch -v

# Show merged branches
git branch --merged

# Show unmerged branches
git branch --no-merged`;

const codeMerging = `# Merge a branch into current branch
git checkout main
git merge feature-branch

# Merge with commit message
git merge feature-branch -m "Merge feature branch"

# Fast-forward merge only (no merge commit)
git merge --ff-only feature-branch

# Create merge commit even if fast-forward possible
git merge --no-ff feature-branch

# Abort merge if conflicts occur
git merge --abort

# Continue merge after resolving conflicts
git merge --continue

# Rebase (alternative to merge)
git checkout feature-branch
git rebase main

# Interactive rebase (squash, reorder commits)
git rebase -i HEAD~3

# Continue rebase after resolving conflicts
git rebase --continue

# Skip current commit during rebase
git rebase --skip

# Abort rebase
git rebase --abort`;

const codeRemote = `# Add remote repository
git remote add origin https://github.com/username/repo.git

# Add remote with different name
git remote add upstream https://github.com/other/repo.git

# List remotes
git remote -v

# Show remote details
git remote show origin

# Rename remote
git remote rename origin upstream

# Remove remote
git remote remove origin

# Push to remote
git push origin main

# Push and set upstream
git push -u origin main

# Push all branches
git push --all origin

# Push tags
git push --tags

# Pull changes from remote
git pull origin main

# Fetch changes (don't merge)
git fetch origin

# Fetch and prune deleted branches
git fetch --prune

# Clone a repository
git clone https://github.com/username/repo.git

# Clone specific branch
git clone -b branch-name https://github.com/username/repo.git

# Clone with specific depth (shallow clone)
git clone --depth 1 https://github.com/username/repo.git`;

const codeUndo = `# Unstage a file (keep changes)
git reset HEAD filename.txt

# Unstage all files
git reset HEAD

# Discard changes to a file (cannot undo!)
git checkout -- filename.txt

# Modern way to discard changes
git restore filename.txt

# Unstage a file using restore
git restore --staged filename.txt

# Amend last commit (message or changes)
git commit --amend -m "New commit message"

# Add forgotten files to last commit
git add forgotten.txt
git commit --amend --no-edit

# Revert a commit (creates new commit)
git revert commit-hash

# Reset to previous commit (remove commits)
git reset --soft HEAD~1   # Keep changes staged
git reset --mixed HEAD~1  # Keep changes unstaged (default)
git reset --hard HEAD~1   # Discard all changes

# Reset to specific commit
git reset --hard commit-hash

# View reflog (recover lost commits)
git reflog

# Recover lost commit
git checkout commit-hash
git branch recovered-branch`;

const codeStash = `# Save changes temporarily
git stash

# Save with message
git stash push -m "WIP: feature in progress"

# Save untracked files as well
git stash -u

# List all stashes
git stash list

# Show stash contents
git stash show stash@{0}

# Apply latest stash (keep in stash list)
git stash apply

# Apply specific stash
git stash apply stash@{1}

# Apply and remove from stash list
git stash pop

# Apply specific stash and remove
git stash pop stash@{1}

# Remove latest stash
git stash drop

# Remove specific stash
git stash drop stash@{1}

# Remove all stashes
git stash clear

# Create branch from stash
git stash branch new-branch stash@{0}`;

const codeLogging = `# Basic log
git log

# One line per commit
git log --oneline

# Graph view
git log --graph --oneline

# Show changes in each commit
git log -p

# Limit number of commits
git log -5

# Show commits by author
git log --author="John"

# Show commits after date
git log --since="2024-01-01"

# Show commits before date
git log --until="2024-12-31"

# Show commits with specific message
git log --grep="bugfix"

# Show commits affecting specific file
git log -- filename.txt

# Pretty format
git log --pretty=format:"%h - %an, %ar : %s"

# Show commit statistics
git log --stat

# Show commits in range
git log main..feature

# Show commits not on remote
git log origin/main..HEAD

# Show who changed what
git blame filename.txt

# Find commit that introduced bug
git bisect start
git bisect bad HEAD
git bisect good commit-hash`;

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
            <Terminal className="w-4 h-4 mr-2" />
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
        📚 Git Concepts Explained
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
const GitIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Git Introduction");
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
          title="Git Tutorial"
          icon={<GitBranch className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#F05032]"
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
              <span>Git</span>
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
                Git HOME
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
                Git Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                The most popular version control system — track changes, collaborate, and never lose your work
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Version Control Made Simple — Track Everything, Fear Nothing!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Git is a distributed version control system that tracks changes in your files.
                    Whether you're working alone or with a team, Git helps you experiment safely,
                    collaborate effectively, and never lose your work. If you've ever saved a file
                    as "project_final_v3_FINAL_reallyFINAL.doc", Git is exactly what you need!
                  </p>
                </div>
              </div>

              {/* ── What is Git ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Git? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Git</strong> is a{" "}
                    <strong className="text-gray-900">Distributed Version Control System (DVCS)</strong>{" "}
                    created by Linus Torvalds in 2005 to manage Linux kernel development. It tracks
                    changes in your files, allowing you to:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>📝 <strong>Track history</strong> — See who changed what, when, and why</li>
                    <li>🔄 <strong>Revert changes</strong> — Go back to any previous version</li>
                    <li>🌿 <strong>Branch and merge</strong> — Work on features in isolation</li>
                    <li>👥 <strong>Collaborate</strong> — Multiple people work on the same project seamlessly</li>
                  </ul>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>📸</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Think of Git as a time machine for your code. Every time you make a commit,
                    it's like taking a snapshot of your entire project. You can travel back to any
                    snapshot, create alternate timelines (branches), merge different timelines together,
                    and even collaborate with others by sharing your snapshots!
                  </p>
                </div>
              </section>

              {/* ── Why Git ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Git? 🚀</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "⚡", title: "Fast", desc: "Most operations are local — no network needed. Git is incredibly fast.", border: "border-blue-400" },
                    { emoji: "🌐", title: "Distributed", desc: "Every developer has a full copy of the repository. No single point of failure.", border: "border-green-500" },
                    { emoji: "🌿", title: "Branching", desc: "Lightweight, cheap branching. Create, merge, and delete branches instantly.", border: "border-yellow-400" },
                    { emoji: "🛡️", title: "Data Integrity", desc: "Every file is checksummed. Git knows if anything changes.", border: "border-red-400" },
                    { emoji: "👥", title: "Team Collaboration", desc: "GitHub, GitLab, Bitbucket make collaboration easy with pull requests.", border: "border-purple-400" },
                    { emoji: "📊", title: "Industry Standard", desc: "90%+ of developers use Git. Essential skill for any programmer.", border: "border-orange-400" },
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

              {/* ── Git vs Other VCS ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Git vs Other Version Control Systems 🔍</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Feature", "Git (DVCS)", "SVN (CVCS)", "Mercurial (DVCS)"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Architecture", "Distributed", "Centralized", "Distributed"],
                        ["Branching", "✅ Extremely lightweight", "⚠️ Heavy (copies directories)", "✅ Lightweight"],
                        ["Speed", "⚡ Very fast", "🐢 Slower (network dependent)", "⚡ Fast"],
                        ["Offline Work", "✅ Full offline capability", "❌ Limited", "✅ Full offline"],
                        ["Staging Area", "✅ Yes", "❌ No", "❌ No"],
                        ["Popularity", "⭐ Most popular", "📉 Declining", "📊 Moderate"],
                        ["Learning Curve", "Moderate", "Easy", "Moderate"],
                      ].map(([feature, git, svn, hg]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{feature}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{git}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{svn}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{hg}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Three States of Git ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>The Three States of Git 📊</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Git has three main states that your files can be in:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                  {[
                    { 
                      state: "Modified", 
                      desc: "You've changed the file but haven't committed it yet",
                      action: "Edit files in working directory",
                      color: "border-blue-400"
                    },
                    { 
                      state: "Staged", 
                      desc: "You've marked a modified file to go into your next commit",
                      action: "git add",
                      color: "border-green-500"
                    },
                    { 
                      state: "Committed", 
                      desc: "The data is safely stored in your local database",
                      action: "git commit",
                      color: "border-purple-400"
                    },
                  ].map(({ state, desc, action, color }) => (
                    <div
                      key={state}
                      className={`p-4 rounded-lg border-l-4 ${color} bg-gray-50`}
                    >
                      <h3 className="font-bold text-gray-900 text-base mb-2">{state}</h3>
                      <p className="text-xs text-gray-600 mb-2">{desc}</p>
                      <code className="text-xs bg-gray-200 px-2 py-1 rounded">{action}</code>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-100 rounded-lg p-6 my-6 text-center">
                  <div className="flex flex-col sm:flex-row justify-around items-center gap-4">
                    <div>
                      <div className="text-3xl mb-2">📝</div>
                      <p className="font-bold">Working Directory</p>
                      <p className="text-xs text-gray-600">Modified</p>
                    </div>
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                    <div>
                      <div className="text-3xl mb-2">📦</div>
                      <p className="font-bold">Staging Area</p>
                      <p className="text-xs text-gray-600">Staged</p>
                    </div>
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                    <div>
                      <div className="text-3xl mb-2">💾</div>
                      <p className="font-bold">Git Repository</p>
                      <p className="text-xs text-gray-600">Committed</p>
                    </div>
                  </div>
                </div>

                <ExplainTable
                  rows={[
                    { concept: "Working Directory", explanation: "The directory where you edit your files" },
                    { concept: "Staging Area (Index)", explanation: "Temporary area where you prepare commits" },
                    { concept: "Repository (.git)", explanation: "Where Git stores all commits and metadata" },
                  ]}
                />
              </section>

              {/* ── Installation & Setup ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Installation & First Setup 🔧</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {[
                    { os: "Windows", method: "Download from git-scm.com or use winget", cmd: "winget install --id Git.Git" },
                    { os: "macOS", method: "Homebrew or installer", cmd: "brew install git" },
                    { os: "Linux", method: "Package manager", cmd: "sudo apt install git  # Ubuntu/Debian" },
                  ].map(({ os, method, cmd }) => (
                    <div key={os} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="font-bold text-gray-900 text-sm mb-1">{os}</p>
                      <p className="text-xs text-gray-600 mb-2">{method}</p>
                      <code className="text-xs bg-gray-200 px-2 py-1 rounded block">{cmd}</code>
                    </div>
                  ))}
                </div>

                <CodeBlock id="init" code={codeInitConfig} label="Git Configuration" {...cbp} />

                <TipBox emoji="💡" title="First Time Setup" color="blue">
                  Always set your username and email before making commits — Git uses this information
                  to track who made changes. Use the <code className="bg-gray-200 px-1 rounded">--global</code> flag
                  for system-wide configuration, or omit it for repository-specific settings.
                </TipBox>
              </section>

              {/* ── Basic Workflow ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Basic Git Workflow 📝</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Here's the typical day-to-day Git workflow:
                </p>

                <div className="bg-gray-100 rounded-lg p-6 my-6">
                  <div className="flex flex-col gap-3">
                    {[
                      "1️⃣ Create or clone a repository",
                      "2️⃣ Make changes to files (Working Directory → Modified)",
                      "3️⃣ Stage changes with git add (Modified → Staged)",
                      "4️⃣ Commit changes with git commit (Staged → Committed)",
                      "5️⃣ Push to remote repository (optional)",
                    ].map((step) => (
                      <div key={step} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-sm text-gray-700">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <CodeBlock id="basic" code={codeBasicWorkflow} label="Basic Commands" {...cbp} />
              </section>

              {/* ── Branching ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Branching — Git's Killer Feature 🌿</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Branches allow you to work on different features independently without affecting
                  the main codebase. Git's branching model is lightweight and fast.
                </p>

                <div className="bg-blue-50 rounded-lg p-4 my-4">
                  <div className="flex flex-wrap gap-4 justify-around items-center">
                    <div className="text-center">
                      <GitBranch className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                      <p className="text-xs font-bold">main</p>
                    </div>
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                    <div className="text-center">
                      <GitBranch className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <p className="text-xs font-bold">feature/login</p>
                    </div>
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                    <div className="text-center">
                      <GitBranch className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                      <p className="text-xs font-bold">feature/api</p>
                    </div>
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                    <div className="text-center">
                      <GitMerge className="w-8 h-8 mx-auto mb-2 text-red-600" />
                      <p className="text-xs font-bold">merge back</p>
                    </div>
                  </div>
                </div>

                <CodeBlock id="branching" code={codeBranching} label="Branch Commands" {...cbp} />
              </section>

              {/* ── Merging ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Merging & Rebasing 🔀</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Once you've finished work on a branch, you'll want to integrate it back into
                  the main branch. Git provides two main strategies: merging and rebasing.
                </p>

                <CodeBlock id="merging" code={codeMerging} label="Merge & Rebase Commands" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
                    <p className="font-bold text-gray-900 mb-2">✅ When to use Merge</p>
                    <ul className="text-xs text-gray-700 space-y-1 list-disc pl-4">
                      <li>Preserving exact history of when branches were merged</li>
                      <li>Working with public/shared branches</li>
                      <li>When you want a simple, straightforward history</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                    <p className="font-bold text-gray-900 mb-2">✅ When to use Rebase</p>
                    <ul className="text-xs text-gray-700 space-y-1 list-disc pl-4">
                      <li>Keeping a linear, clean history</li>
                      <li>For local branches before pushing</li>
                      <li>When you want to avoid merge commits</li>
                    </ul>
                  </div>
                </div>

                <TipBox emoji="⚠️" title="Golden Rule of Rebasing" color="red">
                  <strong>Never rebase public/shared branches!</strong> Rebasing rewrites history,
                  which causes problems for anyone who has already based work on that branch.
                  Only rebase local branches that haven't been pushed.
                </TipBox>
              </section>

              {/* ── Working with Remotes ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Remote Repositories 🌐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Git is distributed, meaning you can collaborate with others using remote repositories
                  hosted on services like GitHub, GitLab, or Bitbucket.
                </p>

                <CodeBlock id="remote" code={codeRemote} label="Remote Commands" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
                  {[
                    { service: "GitHub", url: "github.com", features: "Most popular, open-source friendly" },
                    { service: "GitLab", url: "gitlab.com", features: "Built-in CI/CD, self-hosting" },
                    { service: "Bitbucket", url: "bitbucket.org", features: "Integrates with Jira" },
                  ].map(({ service, url, features }) => (
                    <div key={service} className="p-3 bg-gray-50 rounded-lg text-center">
                      <Github className="w-6 h-6 mx-auto mb-2" style={{ color: ACCENT }} />
                      <p className="font-bold text-gray-900 text-sm">{service}</p>
                      <p className="text-xs text-gray-500">{url}</p>
                      <p className="text-xs text-gray-600 mt-1">{features}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Undoing Things ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Undoing Changes ↩️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Everyone makes mistakes! Git provides several ways to undo changes at different stages.
                </p>

                <CodeBlock id="undo" code={codeUndo} label="Undo Commands" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                  {[
                    { command: "git reset --soft", effect: "Removes commits, keeps changes staged" },
                    { command: "git reset --mixed", effect: "Removes commits, keeps changes unstaged" },
                    { command: "git reset --hard", effect: "Removes commits AND discards changes" },
                    { command: "git revert", effect: "Creates new commit that undoes changes" },
                  ].map(({ command, effect }) => (
                    <div key={command} className="flex items-start gap-2 p-2 border-b border-gray-100">
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900">{command}</code>
                      <span className="text-xs text-gray-600">→ {effect}</span>
                    </div>
                  ))}
                </div>

                <TipBox emoji="💾" title="Recover Lost Commits" color="green">
                  If you accidentally used <code className="bg-gray-200 px-1 rounded">git reset --hard</code>,
                  don't panic! Use <code className="bg-gray-200 px-1 rounded">git reflog</code> to find the
                  lost commit hash, then <code className="bg-gray-200 px-1 rounded">git checkout commit-hash</code>
                  to recover it. The reflog keeps track of HEAD movements for 90 days!
                </TipBox>
              </section>

              {/* ── Stashing ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Stashing — Temporary Storage 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Need to switch branches but aren't ready to commit? Stashing temporarily saves
                  your uncommitted changes so you can work on something else.
                </p>

                <CodeBlock id="stash" code={codeStash} label="Stash Commands" {...cbp} />

                <div className="bg-yellow-50 rounded-lg p-4 my-4">
                  <p className="text-sm font-bold mb-2">📌 Common Stash Workflow:</p>
                  <ol className="text-xs text-gray-700 space-y-1 list-decimal pl-5">
                    <li>You're working on a feature but need to fix a bug urgently</li>
                    <li>Run <code className="bg-gray-200 px-1 rounded">git stash</code> to save your work</li>
                    <li>Switch to main branch, fix bug, commit, and push</li>
                    <li>Switch back to your feature branch</li>
                    <li>Run <code className="bg-gray-200 px-1 rounded">git stash pop</code> to restore your work</li>
                    <li>Continue where you left off!</li>
                  </ol>
                </div>
              </section>

              {/* ── Viewing History ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Viewing History and Logs 📜</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Git's logging capabilities help you understand what happened, when, and why.
                </p>

                <CodeBlock id="logging" code={codeLogging} label="Log Commands" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Command", "What it shows", "Use case"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["git log --oneline", "One line per commit", "Quick overview"],
                        ["git log --graph", "Visual branch structure", "Understanding branch history"],
                        ["git log -p", "Show changes in commits", "See what changed"],
                        ["git blame file", "Who changed each line", "Find who made a change"],
                        ["git bisect", "Binary search for bugs", "Find which commit broke something"],
                      ].map(([cmd, what, use]) => (
                        <tr key={cmd} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-900">{cmd}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{what}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs">{use}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── .gitignore ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>.gitignore — Ignoring Files 🚫</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Not every file should be tracked by Git. The <code className="bg-gray-200 px-2 py-1 rounded">.gitignore</code> file
                  tells Git which files to ignore.
                </p>

                <div className="bg-gray-900 text-white rounded-lg p-4 mb-4 overflow-x-auto">
                  <pre className="text-xs font-mono">
                    <code>{`# .gitignore example
# Dependencies
node_modules/
vendor/

# Build outputs
dist/
build/
*.exe
*.dll
*.so
*.dylib

# IDE files
.vscode/
.idea/
*.swp
*.swo

# OS files
.DS_Store
Thumbs.db

# Environment files
.env
.env.local

# Logs
*.log
npm-debug.log*

# Compiled files
*.class
*.pyc`}</code>
                  </pre>
                </div>

                <TipBox emoji="📝" title="Gitignore Templates" color="blue">
                  GitHub provides <strong>.gitignore templates</strong> for most languages and frameworks
                  at github.com/github/gitignore. Just download the template for your tech stack!
                </TipBox>
              </section>

              {/* ── Git Best Practices ────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Git Best Practices ✨</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { practice: "Commit often", desc: "Small, focused commits are easier to understand and revert" },
                    { practice: "Write good commit messages", desc: "Use present tense, be descriptive (50 chars summary, 72 chars body)" },
                    { practice: "One feature per branch", desc: "Keep branches focused on a single feature or bugfix" },
                    { practice: "Pull before push", desc: "Always fetch/pull latest changes before pushing" },
                    { practice: "Don't commit secrets", desc: "Never commit passwords, API keys, or certificates" },
                    { practice: "Review before commit", desc: "Use git diff and git status to check what you're committing" },
                    { practice: "Use .gitignore", desc: "Ignore build artifacts, dependencies, and IDE files" },
                    { practice: "Tag releases", desc: "Use annotated tags to mark version releases" },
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

              {/* ── Common Workflows ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Common Git Workflows 🔄</SectionHeading>
                
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">🌿 Feature Branch Workflow</h3>
                    <div className="text-xs font-mono space-y-1 text-gray-700">
                      <div>git checkout -b feature/new-feature</div>
                      <div># Make changes</div>
                      <div>git add .</div>
                      <div>git commit -m "Add new feature"</div>
                      <div>git push -u origin feature/new-feature</div>
                      <div># Create Pull Request on GitHub/GitLab</div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">🐛 Hotfix Workflow</h3>
                    <div className="text-xs font-mono space-y-1 text-gray-700">
                      <div>git checkout main</div>
                      <div>git pull origin main</div>
                      <div>git checkout -b hotfix/critical-bug</div>
                      <div># Fix the bug</div>
                      <div>git commit -m "Fix critical bug"</div>
                      <div>git push origin hotfix/critical-bug</div>
                    </div>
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
                        {["Category", "Command", "Description"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Setup", "git config --global user.name \"Name\"", "Set your name"],
                        ["Setup", "git config --global user.email email@example.com", "Set your email"],
                        ["Start", "git init", "Initialize new repository"],
                        ["Start", "git clone url", "Clone existing repository"],
                        ["Changes", "git status", "Show working directory status"],
                        ["Changes", "git add file", "Stage file for commit"],
                        ["Changes", "git commit -m \"msg\"", "Commit staged changes"],
                        ["Changes", "git diff", "Show unstaged changes"],
                        ["History", "git log --oneline", "Show commit history"],
                        ["History", "git log --graph", "Show branch graph"],
                        ["Branches", "git branch", "List branches"],
                        ["Branches", "git checkout -b branch", "Create and switch branch"],
                        ["Branches", "git merge branch", "Merge branch into current"],
                        ["Remotes", "git remote add origin url", "Add remote"],
                        ["Remotes", "git push -u origin main", "Push to remote"],
                        ["Remotes", "git pull origin main", "Pull from remote"],
                        ["Undo", "git reset HEAD file", "Unstage file"],
                        ["Undo", "git checkout -- file", "Discard changes"],
                        ["Undo", "git commit --amend", "Amend last commit"],
                      ].map(([category, command, desc]) => (
                        <tr key={command} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{category}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-900">{command}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs">{desc}</td>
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
                      "Git was created by Linus Torvalds (creator of Linux) in just 10 days!",
                      "The name 'Git' is British slang for 'unpleasant person' — Linus named it after himself.",
                      "Git is used by over 90% of software developers worldwide.",
                      "Google has the largest Git repository in the world with over 2 billion lines of code.",
                      "Git doesn't store files as differences — it stores complete snapshots of your entire project.",
                      "The Linux kernel repository has over 900,000 commits and 25,000 files.",
                      "Git can handle repositories with millions of files and terabytes of data.",
                      "Git's internal data structure is a directed acyclic graph (DAG).",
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
                  Git HOME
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
                      Try Git Online (Learn Git Branching)
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Use "Learn Git Branching" — an interactive visual tutorial that makes learning
                    Git concepts fun and intuitive. Practice branching, merging, and rebasing in your browser!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Interactive Tutorial
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Pro Git Book (Free)
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    The entire Pro Git book is available online for free. It's the definitive guide to
                    Git, written by Scott Chacon and Ben Straub. Perfect for beginners and experts alike!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Read Pro Git Book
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

export default GitIntroPage;