import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Zap,
  Globe,
  Shield,
  Package,
  Terminal,
  Layers,
  BookOpen,
  Lightbulb,
  HelpCircle,
  Server,
  Cpu,
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";


// ─── Sidebar Data ─────────────────────────────────────────────────────────────

const sidebarSections: SidebarSection[] = [
  {
    title: "Linux Tutorial",
    items: [
      "Linux HOME",
      "Linux Introduction",
      "Linux Getting Started",
      "Linux Distribution",
      "Linux File System",
      "Linux Terminal",
      "Linux Basic Commands",
      "Linux Navigation",
      "Linux Files & Dirs",
      "Linux File Permissions",
      "Linux Users & Groups",
      "Linux Text Editors",
      "Linux Nano",
      "Linux Vim",
      "Linux cat Command",
      "Linux grep Command",
      "Linux find Command",
      "Linux Pipes & Redirection",
      "Linux Processes",
      "Linux Jobs",
    ],
  },
  {
    title: "Linux Intermediate",
    items: [
      "Linux Package Manager",
      "Linux apt & apt-get",
      "Linux yum & dnf",
      "Linux Shell Scripting",
      "Linux Variables",
      "Linux Conditionals",
      "Linux Loops",
      "Linux Functions",
      "Linux Cron Jobs",
      "Linux SSH",
      "Linux SCP & SFTP",
      "Linux Networking",
      "Linux Firewall (ufw)",
      "Linux Disk Management",
      "Linux Archives (tar, zip)",
    ],
  },
  {
    title: "Linux Advanced",
    items: [
      "Linux System Monitoring",
      "Linux Logs",
      "Linux Systemd",
      "Linux Services",
      "Linux Environment Variables",
      "Linux sudo & root",
      "Linux File Compression",
      "Linux Regex",
      "Linux awk & sed",
      "Linux Security",
      "Linux Kernel",
      "Linux Deployment",
    ],
  },
];

// ─── Bash Syntax Highlighter ──────────────────────────────────────────────────

function highlightBash(src: string): string {
  return src
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // Comments
    .replace(/(#.*)/g, '<span style="color:#6A9955;font-style:italic">$1</span>')
    // Strings
    .replace(
      /(["'])(?:(?!\1)[^\\]|\\.)*?\1/g,
      '<span style="color:#CE9178">$&</span>'
    )
    // Core commands
    .replace(
      /\b(ls|cd|pwd|mkdir|rmdir|rm|cp|mv|touch|cat|echo|grep|find|chmod|chown|chgrp|sudo|apt|apt-get|yum|dnf|pacman|brew|nano|vim|vi|less|more|head|tail|sort|cut|awk|sed|wc|man|which|whereis|whoami|who|id|ps|top|htop|kill|killall|jobs|bg|fg|nohup|cron|crontab|tar|zip|unzip|gzip|gunzip|ssh|scp|sftp|curl|wget|ping|netstat|ifconfig|ip|hostname|uname|df|du|mount|umount|systemctl|service|journalctl|env|export|source|alias|history|clear|exit|logout|su|useradd|userdel|usermod|groupadd|passwd|chpasswd|ln|readlink|stat|file|diff|patch|xargs|tee|tr|basename|dirname|date|time|sleep|wait|read|printf|test|true|false|set|unset|shift|return|local|declare)\b/g,
      '<span style="color:#569CD6;font-weight:600">$1</span>'
    )
    // Flags / options
    .replace(
      /\s(-{1,2}[a-zA-Z][a-zA-Z0-9-]*)/g,
      ' <span style="color:#C586C0">$1</span>'
    )
    // Variables
    .replace(
      /(\$[A-Za-z_][A-Za-z0-9_]*|\$\{[^}]+\}|\$\([^)]+\))/g,
      '<span style="color:#9CDCFE">$1</span>'
    )
    // Paths
    .replace(
      /(\/[a-zA-Z0-9_./-]+)/g,
      '<span style="color:#DCDCAA">$1</span>'
    );
}

// ─── Code Block ───────────────────────────────────────────────────────────────

interface CodeBlockProps {
  code: string;
  language?: string;
  showTryIt?: boolean;
  filename?: string;
}

function CodeBlock({ code, language = "bash", showTryIt = false, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="lx-code-block">
      <div className="lx-code-top">
        <div className="lx-dots-row">
          <span className="lx-dot lx-red" />
          <span className="lx-dot lx-yellow" />
          <span className="lx-dot lx-green" />
          {filename && <span className="lx-filename">{filename}</span>}
          <span className="lx-lang-pill">{language.toUpperCase()}</span>
        </div>
        <button onClick={copy} className={`lx-copy-btn${copied ? " lx-copied" : ""}`}>
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="lx-code-body">
        <pre><code dangerouslySetInnerHTML={{ __html: highlightBash(code) }} /></pre>
      </div>
      {showTryIt && (
        <div className="lx-code-footer">
          <button className="lx-run-btn">
            <Play size={12} fill="white" /> Try it »
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Terminal Block ───────────────────────────────────────────────────────────

function TerminalBlock({
  lines,
  title = "Terminal",
  user = "user@linux",
}: {
  lines: string[];
  title?: string;
  user?: string;
}) {
  return (
    <div className="lx-terminal">
      <div className="lx-terminal-top">
        <span className="lx-dot lx-red" />
        <span className="lx-dot lx-yellow" />
        <span className="lx-dot lx-green" />
        <span className="lx-terminal-label">{title}</span>
      </div>
      <div className="lx-terminal-body">
        {lines.map((line, i) => (
          <div key={i} className="lx-t-line">
            {line.startsWith("#") ? (
              <span className="lx-t-comment">{line}</span>
            ) : line.startsWith(">>>") ? (
              <span className="lx-t-output">{line.slice(3)}</span>
            ) : (
              <>
                <span className="lx-t-user">{user}</span>
                <span className="lx-t-colon">:</span>
                <span className="lx-t-tilde">~</span>
                <span className="lx-t-dollar">$ </span>
                <span
                  className="lx-t-cmd"
                  dangerouslySetInnerHTML={{ __html: highlightBash(line) }}
                />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tip Box ─────────────────────────────────────────────────────────────────

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="lx-tip">
      <Lightbulb size={16} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} />
      <div className="lx-tip-body">{children}</div>
    </div>
  );
}

// ─── Meaning Box ─────────────────────────────────────────────────────────────

function WhatDoesItMean({ term, meaning }: { term: string; meaning: string }) {
  return (
    <div className="lx-meaning">
      <HelpCircle size={15} color="#d97706" style={{ flexShrink: 0, marginTop: 2 }} />
      <div>
        <span className="lx-meaning-term">"{term}" means: </span>
        <span className="lx-meaning-text">{meaning}</span>
      </div>
    </div>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="lx-feature-card">
      <div className="lx-feature-icon">{icon}</div>
      <div className="lx-feature-title">{title}</div>
      <div className="lx-feature-desc">{desc}</div>
    </div>
  );
}

// ─── Step ─────────────────────────────────────────────────────────────────────

function Step({ num, title, desc, cmd }: { num: number; title: string; desc: string; cmd?: string }) {
  return (
    <div className="lx-step">
      <div className="lx-step-num">{num}</div>
      <div className="lx-step-content">
        <div className="lx-step-title">{title}</div>
        <div className="lx-step-desc">{desc}</div>
        {cmd && <span className="lx-step-cmd">{cmd}</span>}
      </div>
    </div>
  );
}

// ─── Command Reference Row ────────────────────────────────────────────────────

function CmdRow({ cmd, desc, example }: { cmd: string; desc: string; example?: string }) {
  return (
    <div className="lx-cmd-row">
      <div className="lx-cmd-name">{cmd}</div>
      <div className="lx-cmd-info">
        <div className="lx-cmd-desc">{desc}</div>
        {example && (
          <div className="lx-cmd-example">
            <span className="lx-cmd-eg-label">Example: </span>
            <code className="lx-cmd-eg-code">{example}</code>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const LinuxIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Linux Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Code Samples ─────────────────────────────────────────────────────────

  const codeFirstCommands = `# Your very first Linux commands — try them one by one!

pwd          # Print Working Directory — where am I right now?
ls           # List files in current folder
ls -la       # List ALL files with details (including hidden ones)
whoami       # What's my username?
date         # What's today's date and time?
uname -a     # Show Linux system info`;

  const codeNavigation = `# Moving around your file system

cd /         # Go to the ROOT (top) of the file system
cd ~         # Go to your HOME folder (shortcut)
cd ..        # Go UP one folder (go to parent)
cd Documents # Go INTO the Documents folder
cd /var/log  # Go to an exact path (absolute path)

# See where you are
pwd          # Prints: /home/yourname/Documents`;

  const codeFileDirs = `# Creating, copying, moving, deleting files & folders

# Create things
mkdir my-folder              # Make a new folder
mkdir -p projects/web/src    # Make nested folders at once
touch notes.txt              # Create an empty file
touch file1.txt file2.txt    # Create multiple files at once

# Copy things
cp notes.txt backup.txt      # Copy a file
cp -r my-folder my-backup    # Copy an entire folder (use -r)

# Move / Rename
mv notes.txt Documents/      # Move file to Documents folder
mv old-name.txt new-name.txt # Rename a file

# Delete things (BE CAREFUL — no Recycle Bin in Linux!)
rm file.txt                  # Delete a file
rm -r my-folder              # Delete a folder and everything inside`;

  const codeViewFiles = `# Reading and viewing file contents

cat notes.txt        # Print entire file to screen
cat -n notes.txt     # Print with line numbers

head notes.txt       # Show first 10 lines
head -n 5 notes.txt  # Show first 5 lines

tail notes.txt       # Show last 10 lines
tail -f server.log   # Follow a log file LIVE (great for debugging!)

less notes.txt       # View file page by page (press q to quit)

# Search inside files
grep "error" server.log          # Find lines containing "error"
grep -i "error" server.log       # Case-insensitive search
grep -r "TODO" /home/user/code/  # Search in ALL files in a folder`;

  const codePermissions = `# Linux File Permissions — who can do what

# See permissions
ls -la
# Output example:
# -rwxr-xr-- 1 alice developers 4096 Jan 1 12:00 script.sh
#  ^^^------  ^ permission bits
#  ||| |||
#  ||| ||+-- Others: r-- (read only)
#  ||| |+--- Group: r-x (read + execute)
#  ||| +---- Owner: rwx (read + write + execute)
#  ||+------ File type: - = file, d = directory

# Change permissions using numbers (most common way)
chmod 755 script.sh    # Owner: rwx, Group: r-x, Others: r-x
chmod 644 notes.txt    # Owner: rw-, Group: r--, Others: r--
chmod +x script.sh     # Just add execute permission

# Change owner
chown alice notes.txt           # Change owner to alice
chown alice:developers notes.txt # Change owner AND group`;

  const codeProcesses = `# Managing running programs (processes)

ps aux          # Show ALL running processes on the system
ps aux | grep nginx  # Find a specific process (nginx here)

top             # Live view of running processes + CPU/RAM usage
# Press 'q' to quit top

# Kill a process
kill 1234       # Gracefully stop process with ID 1234
kill -9 1234    # Force kill — use if regular kill doesn't work

# Run something in the BACKGROUND
sleep 60 &      # The & puts it in background
jobs            # List background jobs
fg 1            # Bring job #1 back to foreground
bg 1            # Send job #1 to background`;

  const codeShellScript = `#!/bin/bash
# my-script.sh — Your first shell script!
# Shell scripts are just a list of commands saved in a file

# Variables
NAME="Linux"
VERSION=11

# Print with variables
echo "Hello from $NAME version $VERSION!"

# If / else
if [ $VERSION -gt 10 ]; then
    echo "You have a modern version"
else
    echo "Consider upgrading"
fi

# Loop through files
for FILE in *.txt; do
    echo "Found file: $FILE"
done

# Run this script:
# chmod +x my-script.sh  (make it executable)
# ./my-script.sh          (run it)`;

  const codePackages = `# Installing software — different distros, different commands

# Ubuntu / Debian (apt)
sudo apt update              # Refresh package list
sudo apt install nginx       # Install nginx web server
sudo apt remove nginx        # Remove nginx
sudo apt upgrade             # Update ALL installed packages

# CentOS / RHEL / Fedora (dnf)
sudo dnf install nginx
sudo dnf remove nginx
sudo dnf update

# Arch Linux (pacman)
sudo pacman -S nginx         # Install
sudo pacman -R nginx         # Remove
sudo pacman -Syu             # Update everything`;

  const codeSsh = `# SSH — Connect to a remote Linux server securely

# Basic connection
ssh username@192.168.1.100        # Connect using IP
ssh username@myserver.com         # Connect using domain

# Connect with a specific port (default is 22)
ssh -p 2222 username@myserver.com

# Connect using an SSH key (more secure than password)
ssh -i ~/.ssh/my-key.pem ubuntu@myserver.com

# Copy files TO a remote server
scp myfile.txt username@server:/home/username/

# Copy files FROM a remote server to your machine
scp username@server:/var/log/app.log ./local-copy.log

# Exit SSH session
exit`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@400;500;600;700;800;900&family=Fira+Code:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .lx-page {
          font-family: 'Outfit', sans-serif;
          background: #0e1117;
          min-height: 100vh;
          margin-top: 96px;
        }

        /* Make sidebar readable on dark bg */
        .lx-page aside {
          background: #161b22 !important;
          border-right-color: #30363d !important;
        }
        .lx-page aside h2 { color: #e6edf3 !important; }
        .lx-page aside h3 { color: #8b949e !important; background: #21262d !important; }
        .lx-page aside button { color: #8b949e !important; }
        .lx-page aside button:hover { background: #21262d !important; color: #58a6ff !important; }

        .lx-layout { display: flex; position: relative; align-items: flex-start; }

        /* ── FAB ── */
        .lx-fab {
          position: fixed; right: 20px; bottom: 24px;
          z-index: 60; width: 52px; height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f97316, #ea580c);
          color: #fff; border: none;
          display: none; align-items: center; justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 24px #f9731655;
          transition: transform .15s;
        }
        .lx-fab:active { transform: scale(.92); }
        @media (max-width: 1023px) { .lx-fab { display: flex; } }

        /* ── Main ── */
        .lx-main { flex: 1; min-width: 0; padding: 32px 0 80px; }
        .lx-inner { max-width: 870px; margin: 0 auto; padding: 0 24px; }

        /* ── Breadcrumb ── */
        .lx-breadcrumb {
          display: flex; align-items: center; gap: 6px;
          font-size: 13px; color: #484f58;
          margin-bottom: 22px; flex-wrap: wrap;
        }
        .lx-breadcrumb-active { color: #f97316; font-weight: 800; }
        .lx-breadcrumb svg { color: #484f58; }

        /* ── Nav ── */
        .lx-nav-row {
          display: flex; justify-content: space-between;
          align-items: center; margin-bottom: 30px; gap: 12px;
        }
        .lx-nav-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 20px; border-radius: 8px;
          font-size: 13.5px; font-weight: 700;
          cursor: pointer; transition: all .15s;
          font-family: 'Outfit', sans-serif; white-space: nowrap;
        }
        .lx-btn-outline {
          background: #161b22; color: #8b949e;
          border: 1.5px solid #30363d;
        }
        .lx-btn-outline:hover { background: #21262d; border-color: #f97316; color: #f97316; }
        .lx-btn-filled {
          background: linear-gradient(135deg, #f97316, #ea580c);
          color: #fff; border: none;
          box-shadow: 0 3px 12px #f9731640;
        }
        .lx-btn-filled:hover { opacity: .92; transform: translateY(-1px); }

        /* ── Hero ── */
        .lx-hero {
          background: linear-gradient(135deg, #161b22 0%, #1c2128 60%, #21262d 100%);
          border: 1.5px solid #30363d;
          border-radius: 18px;
          padding: 34px 38px;
          margin-bottom: 40px;
          position: relative; overflow: hidden;
        }
        .lx-hero::before {
          content: '';
          position: absolute; top: -80px; right: -80px;
          width: 260px; height: 260px;
          background: radial-gradient(circle, #f9731614 0%, transparent 70%);
          border-radius: 50%;
        }
        .lx-hero::after {
          content: '';
          position: absolute; bottom: -40px; left: 10%;
          width: 180px; height: 180px;
          background: radial-gradient(circle, #ea580c0e 0%, transparent 70%);
          border-radius: 50%;
        }
        .lx-hero-version {
          position: absolute; top: 28px; right: 32px;
          background: #21262d; border: 1.5px solid #30363d;
          border-radius: 10px; padding: 7px 16px;
          font-size: 12px; font-weight: 800; color: #f97316;
          font-family: 'Fira Code', monospace;
        }
        @media (max-width: 600px) { .lx-hero-version { display: none; } }
        .lx-hero-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: #f97316; color: #fff;
          font-size: 11px; font-weight: 800;
          letter-spacing: .07em; text-transform: uppercase;
          padding: 4px 14px; border-radius: 20px; margin-bottom: 14px;
        }
        .lx-hero h1 {
          font-size: clamp(26px, 5vw, 40px);
          font-weight: 900; color: #e6edf3;
          line-height: 1.2; margin-bottom: 14px;
        }
        .lx-hero h1 span { color: #f97316; }
        .lx-hero p {
          color: #8b949e; font-size: 15.5px;
          line-height: 1.8; max-width: 640px;
        }
        .lx-hero p strong { color: #e6edf3; }
        .lx-hero-tux {
          position: absolute; bottom: 10px; right: 36px;
          font-size: 82px; opacity: .1; user-select: none; line-height: 1;
        }
        @media (max-width: 600px) { .lx-hero-tux { display: none; } }

        /* ── Sections ── */
        .lx-section { margin-bottom: 44px; }
        .lx-section-title {
          display: flex; align-items: center; gap: 10px;
          font-size: 21px; font-weight: 900;
          color: #e6edf3; margin-bottom: 8px;
        }
        .lx-section-bar {
          width: 4px; height: 26px;
          background: linear-gradient(180deg, #f97316, #fb923c);
          border-radius: 4px; flex-shrink: 0;
        }
        .lx-section-subtitle {
          color: #8b949e; font-size: 14.5px;
          line-height: 1.75; margin-bottom: 14px;
        }
        .lx-section-subtitle strong { color: #e6edf3; }

        /* ── Prose Card ── */
        .lx-prose-card {
          background: #161b22; border: 1.5px solid #30363d;
          border-radius: 14px; padding: 22px 28px;
          font-size: 15px; color: #8b949e;
          line-height: 1.85;
        }
        .lx-prose-card p { margin-bottom: 14px; }
        .lx-prose-card p:last-child { margin-bottom: 0; }
        .lx-prose-card strong { color: #e6edf3; }

        /* ── Features ── */
        .lx-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(158px, 1fr));
          gap: 14px;
        }
        .lx-feature-card {
          background: #161b22; border: 1.5px solid #30363d;
          border-radius: 14px; padding: 18px;
          transition: transform .2s, box-shadow .2s, border-color .2s;
          cursor: default;
        }
        .lx-feature-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 28px #f9731614;
          border-color: #f97316;
        }
        .lx-feature-icon { color: #f97316; margin-bottom: 10px; }
        .lx-feature-title { font-weight: 800; color: #e6edf3; font-size: 14px; margin-bottom: 5px; }
        .lx-feature-desc { color: #8b949e; font-size: 13px; line-height: 1.5; }

        /* ── Code Block ── */
        .lx-code-block {
          border-radius: 14px; overflow: hidden;
          border: 1.5px solid #30363d;
          box-shadow: 0 4px 24px #0000003a;
          margin-top: 14px;
        }
        .lx-code-top {
          background: #161b22;
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
          border-bottom: 1px solid #30363d;
        }
        .lx-dots-row { display: flex; align-items: center; gap: 7px; }
        .lx-dot { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
        .lx-red    { background: #ff5f57; }
        .lx-yellow { background: #febc2e; }
        .lx-green  { background: #28c840; }
        .lx-filename {
          margin-left: 10px; color: #58a6ff;
          font-size: 12px; font-family: 'Fira Code', monospace;
        }
        .lx-lang-pill {
          margin-left: 6px;
          background: #f9731620; color: #fb923c;
          font-size: 10.5px; font-family: 'Fira Code', monospace;
          padding: 2px 8px; border-radius: 4px;
          font-weight: 700; letter-spacing: .04em;
        }
        .lx-copy-btn {
          background: #21262d;
          border: 1px solid #30363d;
          border-radius: 6px; padding: 4px 11px;
          color: #8b949e; cursor: pointer;
          font-size: 12px; display: flex; align-items: center; gap: 5px;
          transition: all .15s; font-family: 'Outfit', sans-serif;
        }
        .lx-copy-btn:hover { border-color: #58a6ff; color: #58a6ff; }
        .lx-copy-btn.lx-copied { background: #16a34a22; border-color: #16a34a55; color: #4ade80; }
        .lx-code-body {
          background: #0d1117;
          padding: 20px 24px; overflow-x: auto;
        }
        .lx-code-body pre {
          font-family: 'Fira Code', monospace;
          font-size: 13.5px; line-height: 1.85;
          color: #c9d1d9; margin: 0;
        }
        .lx-code-footer {
          background: #161b22; border-top: 1px solid #30363d;
          padding: 10px 16px; display: flex; justify-content: flex-end;
        }
        .lx-run-btn {
          background: linear-gradient(135deg, #f97316, #ea580c);
          color: #fff; border: none; border-radius: 7px;
          padding: 7px 18px; font-weight: 700; font-size: 13px;
          cursor: pointer; display: flex; align-items: center; gap: 6px;
          font-family: 'Outfit', sans-serif;
          box-shadow: 0 2px 8px #f9731640;
          transition: opacity .15s, transform .15s;
        }
        .lx-run-btn:hover { opacity: .9; transform: translateY(-1px); }

        /* ── Terminal ── */
        .lx-terminal {
          border-radius: 14px; overflow: hidden;
          border: 1.5px solid #30363d;
          box-shadow: 0 4px 24px #0000003a;
          margin-top: 14px;
        }
        .lx-terminal-top {
          background: #21262d;
          display: flex; align-items: center; gap: 7px;
          padding: 10px 16px;
        }
        .lx-terminal-label {
          margin-left: 8px; color: #6e7681;
          font-size: 12px; font-family: 'Fira Code', monospace;
        }
        .lx-terminal-body {
          background: #0d1117; padding: 18px 24px;
          font-family: 'Fira Code', monospace;
          font-size: 13.5px; line-height: 2;
        }
        .lx-t-line { display: flex; align-items: baseline; flex-wrap: wrap; }
        .lx-t-user   { color: #58a6ff; font-weight: 600; }
        .lx-t-colon  { color: #8b949e; }
        .lx-t-tilde  { color: #3fb950; }
        .lx-t-dollar { color: #e6edf3; margin-right: 6px; }
        .lx-t-cmd    { color: #c9d1d9; }
        .lx-t-comment { color: #484f58; font-style: italic; }
        .lx-t-output { color: #8b949e; padding-left: 16px; font-size: 13px; line-height: 1.5; display: block; }

        /* ── Tip Box ── */
        .lx-tip {
          display: flex; gap: 12px; align-items: flex-start;
          background: #1c1a0a; border: 1.5px solid #3d3000;
          border-radius: 12px; padding: 14px 18px; margin-top: 14px;
        }
        .lx-tip-body { font-size: 14px; color: #d4a827; line-height: 1.7; }
        .lx-tip-body strong { color: #fbbf24; }
        .lx-tip-body code {
          background: #2a2000; color: #fbbf24;
          font-family: 'Fira Code', monospace;
          font-size: 12.5px; padding: 1px 6px; border-radius: 4px;
        }

        /* ── Meaning Box ── */
        .lx-meaning {
          display: flex; gap: 10px; align-items: flex-start;
          background: #1a1206; border: 1.5px solid #78350f44;
          border-radius: 10px; padding: 12px 16px;
          margin-top: 10px; font-size: 13.5px;
        }
        .lx-meaning-term { font-weight: 800; color: #f97316; }
        .lx-meaning-text { color: #d97706; line-height: 1.6; }

        /* ── Filesystem Tree ── */
        .lx-fs-tree {
          background: #0d1117; border: 1.5px solid #30363d;
          border-radius: 14px; padding: 22px 28px;
          font-family: 'Fira Code', monospace; font-size: 14px;
          line-height: 2; margin-top: 14px;
        }
        .lx-fs-root   { color: #f97316; font-weight: 700; font-size: 16px; }
        .lx-fs-dir    { color: #58a6ff; font-weight: 600; }
        .lx-fs-dim    { color: #484f58; }
        .lx-fs-comment { color: #6e7681; font-size: 12.5px; margin-left: 8px; }

        /* ── Distro Cards ── */
        .lx-distro-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 12px; margin-top: 14px;
        }
        .lx-distro-card {
          background: #161b22; border: 1.5px solid #30363d;
          border-radius: 14px; padding: 18px 14px; text-align: center;
          transition: transform .2s, border-color .2s;
          cursor: default;
        }
        .lx-distro-card:hover { transform: translateY(-2px); border-color: #f97316; }
        .lx-distro-emoji  { font-size: 30px; margin-bottom: 8px; }
        .lx-distro-name   { font-weight: 800; color: #e6edf3; font-size: 14px; margin-bottom: 4px; }
        .lx-distro-tag    {
          display: inline-block; border-radius: 5px;
          padding: 2px 9px; font-size: 11px; font-weight: 700; margin-bottom: 6px;
        }
        .lx-tag-beginner  { background: #0d2318; color: #3fb950; }
        .lx-tag-server    { background: #0c1a2e; color: #58a6ff; }
        .lx-tag-advanced  { background: #200d0d; color: #f85149; }
        .lx-tag-enterprise{ background: #1a1206; color: #d29922; }
        .lx-distro-desc   { color: #6e7681; font-size: 12px; line-height: 1.4; }

        /* ── Permissions Table ── */
        .lx-perm-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px; margin-top: 14px;
        }
        @media (max-width: 560px) { .lx-perm-grid { grid-template-columns: 1fr; } }
        .lx-perm-card {
          background: #161b22; border: 1.5px solid #30363d;
          border-radius: 12px; padding: 16px;
          text-align: center;
        }
        .lx-perm-symbol { font-family: 'Fira Code', monospace; font-size: 26px; font-weight: 700; margin-bottom: 6px; }
        .lx-perm-r { color: #3fb950; }
        .lx-perm-w { color: #f97316; }
        .lx-perm-x { color: #58a6ff; }
        .lx-perm-name { font-weight: 800; font-size: 15px; color: #e6edf3; margin-bottom: 4px; }
        .lx-perm-desc { font-size: 12.5px; color: #8b949e; line-height: 1.5; }

        /* ── Command Reference ── */
        .lx-cmd-table {
          background: #161b22; border: 1.5px solid #30363d;
          border-radius: 14px; overflow: hidden;
          margin-top: 14px;
        }
        .lx-cmd-row {
          display: flex; gap: 16px; align-items: flex-start;
          padding: 14px 20px; border-bottom: 1px solid #21262d;
          transition: background .12s;
        }
        .lx-cmd-row:last-child { border-bottom: none; }
        .lx-cmd-row:hover { background: #21262d; }
        .lx-cmd-name {
          font-family: 'Fira Code', monospace;
          font-size: 13.5px; font-weight: 700;
          color: #f97316; min-width: 100px; flex-shrink: 0;
        }
        .lx-cmd-info { flex: 1; }
        .lx-cmd-desc { font-size: 14px; color: #c9d1d9; margin-bottom: 4px; }
        .lx-cmd-example { font-size: 12.5px; }
        .lx-cmd-eg-label { color: #6e7681; }
        .lx-cmd-eg-code {
          font-family: 'Fira Code', monospace;
          color: #a5d6ff; background: #0d1117;
          padding: 1px 7px; border-radius: 4px;
        }

        /* ── Install Steps ── */
        .lx-steps { display: flex; flex-direction: column; }
        .lx-step {
          display: flex; gap: 16px;
          padding-bottom: 22px; position: relative;
        }
        .lx-step:not(:last-child)::before {
          content: ''; position: absolute;
          left: 17px; top: 36px; width: 2px; bottom: 0;
          background: #30363d;
        }
        .lx-step-num {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #f97316, #fb923c);
          color: #fff; display: flex; align-items: center; justify-content: center;
          font-weight: 800; font-size: 14px; flex-shrink: 0;
          box-shadow: 0 3px 10px #f9731444;
        }
        .lx-step-content { flex: 1; padding-top: 6px; }
        .lx-step-title { font-weight: 800; color: #e6edf3; font-size: 15px; margin-bottom: 4px; }
        .lx-step-desc { color: #8b949e; font-size: 14px; line-height: 1.6; }
        .lx-step-cmd {
          display: inline-block;
          background: #0d1117; color: #fb923c;
          font-family: 'Fira Code', monospace; font-size: 12.5px;
          padding: 4px 12px; border-radius: 6px; margin-top: 8px;
          border: 1px solid #30363d;
        }

        /* ── Note Box ── */
        .lx-note {
          background: #161b22;
          border: 1.5px solid #3d3000;
          border-left: 4px solid #f97316;
          border-radius: 14px; padding: 20px 24px;
        }
        .lx-note-title {
          display: flex; align-items: center; gap: 8px;
          font-weight: 800; font-size: 15px;
          color: #fbbf24; margin-bottom: 12px;
        }
        .lx-note ul { padding-left: 20px; color: #d4a827; font-size: 14px; line-height: 2.3; }
        .lx-note li strong { color: #fbbf24; }

        /* ── Comparison Table ── */
        .lx-table-wrap {
          overflow-x: auto; border-radius: 14px;
          border: 1.5px solid #30363d;
        }
        .lx-table { width: 100%; border-collapse: collapse; background: #161b22; font-size: 14px; }
        .lx-table th {
          background: #21262d; color: #e6edf3;
          padding: 13px 18px; text-align: left;
          font-weight: 800; font-size: 13px;
          border-bottom: 1px solid #30363d;
        }
        .lx-table td {
          padding: 12px 18px;
          border-bottom: 1px solid #21262d;
          color: #8b949e; vertical-align: top; line-height: 1.6;
        }
        .lx-table tr:last-child td { border-bottom: none; }
        .lx-table tr:hover td { background: #1c2128; }
        .lx-badge {
          display: inline-block; border-radius: 5px;
          padding: 2px 9px; font-size: 12px; font-weight: 700;
        }
        .lx-badge-orange { background: #1f1006; color: #f97316; border: 1px solid #f9731633; }
        .lx-badge-green  { background: #0d2318; color: #3fb950; border: 1px solid #3fb95033; }
        .lx-badge-blue   { background: #0c1a2e; color: #58a6ff; border: 1px solid #58a6ff33; }
        .lx-badge-gray   { background: #161b22; color: #8b949e; border: 1px solid #30363d; }

        /* ── Bottom Cards ── */
        .lx-cards-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 18px; margin-top: 14px;
        }
        @media (max-width: 560px) { .lx-cards-grid { grid-template-columns: 1fr; } }
        .lx-card-orange {
          background: linear-gradient(135deg, #1c0f06, #2d1606);
          border: 1.5px solid #f9731633;
          border-radius: 16px; padding: 26px;
          box-shadow: 0 4px 24px #f9731610;
          transition: transform .2s; cursor: default;
        }
        .lx-card-orange:hover { transform: translateY(-2px); }
        .lx-card-dark {
          background: linear-gradient(135deg, #161b22, #21262d);
          border: 1.5px solid #30363d;
          border-radius: 16px; padding: 26px;
          box-shadow: 0 4px 24px #0000002a;
          transition: transform .2s; cursor: default;
        }
        .lx-card-dark:hover { transform: translateY(-2px); }
        .lx-card-emoji { font-size: 28px; margin-bottom: 10px; }
        .lx-card-title-o { font-weight: 900; color: #fb923c; font-size: 16px; margin-bottom: 8px; }
        .lx-card-title-d { font-weight: 900; color: #e6edf3; font-size: 16px; margin-bottom: 8px; }
        .lx-card-desc-o  { color: #9a5a2a; font-size: 13.5px; line-height: 1.55; margin-bottom: 18px; }
        .lx-card-desc-d  { color: #8b949e; font-size: 13.5px; line-height: 1.55; margin-bottom: 18px; }
        .lx-card-btn {
          border: none; border-radius: 8px; padding: 9px 20px;
          font-weight: 700; font-size: 13px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'Outfit', sans-serif; transition: opacity .15s;
        }
        .lx-card-btn:hover { opacity: .88; }
        .lx-btn-orange  { background: #f97316; color: #fff; }
        .lx-btn-outline2 { background: transparent; color: #f97316; border: 1.5px solid #f97316; }

        /* ── Divider ── */
        .lx-divider {
          border: none; border-top: 1px solid #21262d;
          margin: 8px 0 40px;
        }

        .lx-inline-code {
          background: #161b22; color: #fb923c;
          font-family: 'Fira Code', monospace;
          font-size: 13px; padding: 2px 7px; border-radius: 5px;
          border: 1px solid #30363d;
        }
      `}</style>

      <div className="lx-page">
        <div className="lx-layout">

          {/* ── Sidebar ─────────────────────────────────────────────────── */}
          <Sidebar
            sections={sidebarSections}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            activeItem={activeItem}
            onItemClick={(item) => setActiveItem(item)}
            title="Linux Tutorial"
            icon={<Terminal className="w-5 h-5" />}
            accentBgClass="bg-[#f97316]"
          />

          {/* ── Mobile FAB ──────────────────────────────────────────────── */}
          <button className="lx-fab top-14 left-0" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* ── Main ────────────────────────────────────────────────────── */}
          <main className="lx-main">
            <div className="lx-inner">

              {/* Breadcrumb */}
              <nav className="lx-breadcrumb">
                <Home size={14} />
                <ChevronRight size={13} />
                <span>Linux</span>
                <ChevronRight size={13} />
                <span className="lx-breadcrumb-active">Introduction</span>
              </nav>

              {/* Nav */}
              <div className="lx-nav-row">
                <button className="lx-nav-btn lx-btn-outline"><ChevronLeft size={15} /> Linux HOME</button>
                <button className="lx-nav-btn lx-btn-filled">Next <ChevronRight size={15} /></button>
              </div>

              {/* ── Hero ──────────────────────────────────────────────── */}
              <div className="lx-hero">
                <span className="lx-hero-version">Linux Kernel 6.x</span>
                <div className="lx-hero-badge"><BookOpen size={12} /> Beginner Friendly</div>
                <h1>Linux <span>Introduction</span></h1>
                <p>
                  Linux is a <strong>free, open-source operating system</strong> that powers everything
                  from your Android phone to servers running Google, Amazon, and NASA.
                  Learning Linux means <strong>learning the language of the internet</strong>.
                </p>
                <div className="lx-hero-tux">🐧</div>
              </div>

              {/* ── What is Linux ─────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  What Exactly is Linux?
                </h2>
                <p className="lx-section-subtitle">Let's start from zero — no jargon, just plain English 👇</p>
                <div className="lx-prose-card">
                  <p>
                    An <strong>Operating System (OS)</strong> is the software that runs your computer —
                    Windows and macOS are operating systems. Linux is another one. But unlike Windows
                    (which costs money) or macOS (which only runs on Apple hardware), Linux is
                    <strong> completely free</strong> and runs on almost anything.
                  </p>
                  <p>
                    Linux was created by <strong>Linus Torvalds</strong> in 1991 — a 21-year-old
                    Finnish student who just wanted a free operating system for his PC. He posted it
                    online and developers from around the world started helping. Today, thousands of
                    developers contribute to Linux, and it's maintained by the <strong>Linux Foundation</strong>.
                  </p>
                  <p>
                    The most important thing to know: <strong>96% of the world's top servers run Linux</strong>.
                    Every time you visit Google, YouTube, Facebook, or Amazon — you're talking to a
                    Linux server. Android phones? Built on Linux. Smart TVs, routers, ATMs, even the
                    International Space Station — all run Linux!
                  </p>
                </div>
                <TipBox>
                  <strong>🐧 What's the penguin?</strong> The Linux mascot is a penguin named
                  <strong> Tux</strong>. Linus Torvalds was bitten by a penguin at a zoo and thought
                  it was funny to make one the mascot. The name "Tux" comes from <strong>T</strong>orvalds
                  <strong> U</strong>ni<strong>x</strong>.
                </TipBox>
              </section>

              <hr className="lx-divider" />

              {/* ── Why Linux ─────────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Why Should YOU Learn Linux?
                </h2>
                <div className="lx-features-grid">
                  <FeatureCard icon={<Zap size={20} />}      title="It's Everywhere"       desc="96% of web servers, Android, smart devices — all Linux" />
                  <FeatureCard icon={<Shield size={20} />}   title="Very Secure"           desc="Virus-resistant, permission system, open source = more eyes on bugs" />
                  <FeatureCard icon={<Globe size={20} />}    title="100% Free"             desc="No license fees, no activation keys, no subscription" />
                  <FeatureCard icon={<Terminal size={20} />} title="Terminal Power"        desc="Do in 1 command what takes 10 clicks in Windows" />
                  <FeatureCard icon={<Server size={20} />}   title="DevOps Essential"      desc="Docker, Kubernetes, CI/CD all assume Linux knowledge" />
                  <FeatureCard icon={<Cpu size={20} />}      title="Blazing Fast"          desc="Runs great on old hardware — no bloatware, minimal RAM usage" />
                  <FeatureCard icon={<Package size={20} />}  title="Package Manager"       desc="Install any software in one command — no downloading installers" />
                  <FeatureCard icon={<Layers size={20} />}   title="Highly Customizable"   desc="Change literally everything — kernel, desktop, shell, fonts" />
                </div>
              </section>

              <hr className="lx-divider" />

              {/* ── Distros ───────────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Linux Distributions — Which One is Right for You?
                </h2>
                <p className="lx-section-subtitle">
                  Linux comes in many <strong>flavors called "distributions" (or distros)</strong>. They all use the same Linux kernel but come with different software, looks, and goals:
                </p>
                <div className="lx-distro-grid">
                  {[
                    { emoji: "🟠", name: "Ubuntu",     tag: "Beginner",  tagClass: "lx-tag-beginner",   desc: "Most popular, huge community, great for first-timers" },
                    { emoji: "🌿", name: "Linux Mint",  tag: "Beginner",  tagClass: "lx-tag-beginner",   desc: "Looks like Windows — easiest transition for beginners" },
                    { emoji: "🔵", name: "Debian",      tag: "Server",    tagClass: "lx-tag-server",     desc: "Ultra stable, preferred for servers, base for Ubuntu" },
                    { emoji: "🎱", name: "Fedora",      tag: "Developer", tagClass: "lx-tag-server",     desc: "Cutting-edge features, loved by developers" },
                    { emoji: "🔴", name: "RHEL / CentOS", tag: "Enterprise", tagClass: "lx-tag-enterprise", desc: "Used by big enterprises, rock-solid stability" },
                    { emoji: "🏹", name: "Arch Linux",  tag: "Advanced",  tagClass: "lx-tag-advanced",   desc: "DIY — you build it yourself, learn everything deeply" },
                    { emoji: "🐉", name: "Kali Linux",  tag: "Security",  tagClass: "lx-tag-advanced",   desc: "Built for ethical hacking and security testing" },
                    { emoji: "🖥️", name: "Pop!_OS",    tag: "Beginner",  tagClass: "lx-tag-beginner",   desc: "Great for developers, excellent hardware support" },
                  ].map((d) => (
                    <div key={d.name} className="lx-distro-card">
                      <div className="lx-distro-emoji">{d.emoji}</div>
                      <div className="lx-distro-name">{d.name}</div>
                      <div className={`lx-distro-tag ${d.tagClass}`}>{d.tag}</div>
                      <div className="lx-distro-desc">{d.desc}</div>
                    </div>
                  ))}
                </div>
                <TipBox>
                  <strong>Which should you pick?</strong> Start with <strong>Ubuntu</strong> or
                  <strong> Linux Mint</strong>. Both have the most tutorials, biggest communities,
                  and easiest learning curve. You can always switch later once you're comfortable!
                </TipBox>
              </section>

              <hr className="lx-divider" />

              {/* ── File System ───────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  The Linux File System — How Folders are Organized
                </h2>
                <p className="lx-section-subtitle">
                  Linux uses a <strong>tree structure</strong> starting from a single root folder called
                  <code className="lx-inline-code">/</code> (just a forward slash). Everything — files,
                  programs, devices — lives somewhere inside this tree:
                </p>
                <div className="lx-fs-tree">
                  <div className="lx-fs-root">/ &nbsp;<span style={{ color: "#484f58", fontSize: 13 }}>(root — the very top, like C:\ in Windows)</span></div>
                  {[
                    { indent: 1, name: "├── bin/",     comment: "Essential commands: ls, cp, mv, cat..." },
                    { indent: 1, name: "├── etc/",     comment: "Config files — like /etc/hosts, /etc/nginx/" },
                    { indent: 1, name: "├── home/",    comment: "Your personal folder lives here" },
                    { indent: 2, name: "│   └── alice/", comment: "Alice's home: /home/alice (same as ~)" },
                    { indent: 1, name: "├── var/",     comment: "Variable data: logs, databases, caches" },
                    { indent: 2, name: "│   └── log/", comment: "System & app log files" },
                    { indent: 1, name: "├── usr/",     comment: "Installed programs and libraries" },
                    { indent: 1, name: "├── tmp/",     comment: "Temporary files — cleared on reboot" },
                    { indent: 1, name: "├── dev/",     comment: "Devices — disks, USB, keyboard etc." },
                    { indent: 1, name: "├── proc/",    comment: "Running processes info (virtual)" },
                    { indent: 1, name: "├── sys/",     comment: "Hardware/kernel info (virtual)" },
                    { indent: 1, name: "└── opt/",     comment: "Optional/third-party software" },
                  ].map((item, i) => (
                    <div key={i} style={{ paddingLeft: item.indent * 16 }}>
                      <span className="lx-fs-dir">{item.name}</span>
                      <span className="lx-fs-comment">← {item.comment}</span>
                    </div>
                  ))}
                </div>
                <WhatDoesItMean
                  term="~"
                  meaning='The tilde (~) is a shortcut for your home directory. If your username is "alice", then ~ means /home/alice. So "cd ~" always takes you to your personal folder.'
                />
                <WhatDoesItMean
                  term="/ (root)"
                  meaning='The single forward slash is the very top of the Linux file system — like the trunk of a tree. Everything else branches out from here. This is NOT the same as the "root user"!'
                />
              </section>

              <hr className="lx-divider" />

              {/* ── First Commands ────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Your First Linux Commands
                </h2>
                <p className="lx-section-subtitle">
                  Open a terminal and type these. Don't worry — these commands only <strong>read</strong>
                  information, they can't break anything:
                </p>
                <CodeBlock code={codeFirstCommands} language="bash" showTryIt />
                <TerminalBlock
                  title="Sample Output"
                  lines={[
                    "pwd",
                    ">>>/home/alice",
                    "whoami",
                    ">>>alice",
                    "date",
                    ">>>Mon Jan  1 12:00:00 UTC 2025",
                    "uname -a",
                    ">>>Linux mycomputer 6.2.0-37-generic x86_64 GNU/Linux",
                  ]}
                />
                <TipBox>
                  <strong>Pro tip:</strong> Press <code>Tab</code> while typing a command or file name —
                  Linux will <strong>auto-complete</strong> it for you! Press it twice to see all options.
                  This saves huge amounts of typing. 🚀
                </TipBox>
              </section>

              <hr className="lx-divider" />

              {/* ── Navigation ────────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Navigating Folders — cd, ls, pwd
                </h2>
                <p className="lx-section-subtitle">
                  In Linux, you navigate your computer through the <strong>terminal</strong> instead of clicking folders.
                  These 3 commands are all you need to move around:
                </p>
                <CodeBlock code={codeNavigation} language="bash" showTryIt />
                <WhatDoesItMean
                  term="cd"
                  meaning='"Change Directory" — it moves you into a different folder. Think of it like double-clicking a folder in Windows Explorer, but with typing.'
                />
                <WhatDoesItMean
                  term=".."
                  meaning='"Dot dot" means the parent folder — one level up. So if you are in /home/alice/Documents, typing cd .. takes you to /home/alice.'
                />
              </section>

              <hr className="lx-divider" />

              {/* ── Files & Directories ───────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Working With Files & Folders
                </h2>
                <p className="lx-section-subtitle">
                  Creating, copying, moving, renaming, and deleting — all the file operations you do
                  with a mouse in Windows, but <strong>faster with commands</strong>:
                </p>
                <CodeBlock code={codeFileDirs} language="bash" showTryIt />
                <TipBox>
                  <strong>⚠️ Warning — no Recycle Bin!</strong> When you <code>rm</code> a file in Linux,
                  it's <strong>gone forever</strong>. There's no Recycle Bin or Undo. Always double-check
                  before running <code>rm -r</code> especially. When in doubt, use <code>ls</code> first
                  to see what's there!
                </TipBox>
              </section>

              {/* ── Reading Files ─────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Reading File Contents
                </h2>
                <p className="lx-section-subtitle">
                  Linux has many ways to view what's inside a file — each useful in different situations:
                </p>
                <CodeBlock code={codeViewFiles} language="bash" />
                <WhatDoesItMean
                  term="grep"
                  meaning='"Global Regular Expression Print" — it searches through text and shows only lines that match what you are looking for. The most useful command for finding things in log files!'
                />
                <WhatDoesItMean
                  term="tail -f"
                  meaning='The -f flag means "follow" — it keeps the file open and shows new lines as they are added. Perfect for watching log files in real-time when your app is running.'
                />
              </section>

              <hr className="lx-divider" />

              {/* ── Permissions ───────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  File Permissions — Who Can Do What?
                </h2>
                <p className="lx-section-subtitle">
                  Every file in Linux has <strong>3 types of permissions</strong> for <strong>3 groups of users</strong>.
                  This is how Linux stays secure — not everyone can read or change every file:
                </p>

                {/* r w x cards */}
                <div className="lx-perm-grid">
                  <div className="lx-perm-card">
                    <div className="lx-perm-symbol lx-perm-r">r</div>
                    <div className="lx-perm-name">Read</div>
                    <div className="lx-perm-desc">Can open and see the contents of a file, or list a folder's contents</div>
                  </div>
                  <div className="lx-perm-card">
                    <div className="lx-perm-symbol lx-perm-w">w</div>
                    <div className="lx-perm-name">Write</div>
                    <div className="lx-perm-desc">Can edit, modify, or delete the file or add files to a folder</div>
                  </div>
                  <div className="lx-perm-card">
                    <div className="lx-perm-symbol lx-perm-x">x</div>
                    <div className="lx-perm-name">Execute</div>
                    <div className="lx-perm-desc">Can run the file as a program/script, or enter a folder</div>
                  </div>
                </div>

                <CodeBlock code={codePermissions} language="bash" filename="permissions.sh" />
                <WhatDoesItMean
                  term="chmod 755"
                  meaning="755 is a number code for permissions. 7 = rwx (owner gets all), 5 = r-x (group gets read+execute), 5 = r-x (others get read+execute). The owner has full control, others can only read and run."
                />
                <WhatDoesItMean
                  term="sudo"
                  meaning='"Super User Do" — runs a command as the root (administrator) user. Like "Run as Administrator" in Windows. Only use sudo when you really need it!'
                />
              </section>

              <hr className="lx-divider" />

              {/* ── Processes ─────────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Processes — Managing Running Programs
                </h2>
                <p className="lx-section-subtitle">
                  Every running program in Linux is called a <strong>process</strong>. You can see,
                  manage, and stop them all from the terminal:
                </p>
                <CodeBlock code={codeProcesses} language="bash" showTryIt />
                <WhatDoesItMean
                  term="kill -9"
                  meaning="This is a force kill — it immediately terminates a process no matter what. Use it only if the regular kill command doesn't work. The -9 sends signal 9 (SIGKILL) which cannot be ignored."
                />
              </section>

              <hr className="lx-divider" />

              {/* ── Package Manager ───────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Package Manager — Install Software in 1 Command
                </h2>
                <p className="lx-section-subtitle">
                  Forget downloading .exe files! Linux has a <strong>package manager</strong> —
                  a command-line App Store that installs, updates, and removes software instantly:
                </p>
                <CodeBlock code={codePackages} language="bash" showTryIt />
                <TipBox>
                  <strong>Always run <code>sudo apt update</code> first</strong> before installing
                  anything on Ubuntu/Debian. This refreshes the list of available packages so you
                  get the latest version. It's like pressing "Refresh" before downloading an app.
                </TipBox>
              </section>

              <hr className="lx-divider" />

              {/* ── Shell Script ──────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Shell Scripting — Automate Repetitive Tasks
                </h2>
                <p className="lx-section-subtitle">
                  A <strong>shell script</strong> is just a text file containing a list of Linux commands.
                  Instead of typing 20 commands every day, you put them in a script and run it once:
                </p>
                <CodeBlock code={codeShellScript} language="bash" filename="my-script.sh" showTryIt />
                <TerminalBlock
                  title="Running the Script"
                  lines={[
                    "chmod +x my-script.sh",
                    "./my-script.sh",
                    ">>>Hello from Linux version 11!",
                    ">>>You have a modern version",
                  ]}
                />
                <WhatDoesItMean
                  term="#!/bin/bash"
                  meaning='Called a "shebang" — it tells Linux which program should run this script. #!/bin/bash means "use the bash shell to execute this file". Always put this as the very first line of your scripts.'
                />
              </section>

              <hr className="lx-divider" />

              {/* ── SSH ───────────────────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  SSH — Connect to Remote Servers Securely
                </h2>
                <p className="lx-section-subtitle">
                  <strong>SSH (Secure Shell)</strong> lets you control a remote Linux server from your
                  terminal — as if you were sitting right in front of it. This is how developers
                  manage cloud servers every day:
                </p>
                <CodeBlock code={codeSsh} language="bash" filename="ssh-commands.sh" />
                <WhatDoesItMean
                  term="SSH"
                  meaning='"Secure Shell" — an encrypted protocol for connecting to remote computers. Everything you type is encrypted so nobody can spy on it. It replaced the old Telnet protocol which sent everything in plain text.'
                />
              </section>

              <hr className="lx-divider" />

              {/* ── Most Used Commands Table ──────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Most Used Linux Commands — Quick Reference
                </h2>
                <p className="lx-section-subtitle">Bookmark this — you'll use these commands every single day:</p>
                <div className="lx-cmd-table">
                  <CmdRow cmd="ls"     desc="List files and folders in current directory"          example="ls -la" />
                  <CmdRow cmd="cd"     desc="Change directory — move to a different folder"         example="cd /var/log" />
                  <CmdRow cmd="pwd"    desc="Print Working Directory — show current location"       example="pwd" />
                  <CmdRow cmd="mkdir"  desc="Make a new directory (folder)"                         example="mkdir -p src/components" />
                  <CmdRow cmd="rm"     desc="Remove (delete) files or folders"                      example="rm -rf old-folder/" />
                  <CmdRow cmd="cp"     desc="Copy files or folders"                                 example="cp -r src/ backup/" />
                  <CmdRow cmd="mv"     desc="Move or rename files/folders"                          example="mv old.txt new.txt" />
                  <CmdRow cmd="cat"    desc="Print file contents to terminal"                       example="cat /etc/hosts" />
                  <CmdRow cmd="grep"   desc="Search for text patterns inside files"                 example="grep -r 'error' /var/log/" />
                  <CmdRow cmd="chmod"  desc="Change file permissions"                               example="chmod +x script.sh" />
                  <CmdRow cmd="sudo"   desc="Run command as superuser (administrator)"              example="sudo apt install git" />
                  <CmdRow cmd="apt"    desc="Package manager — install/remove software (Ubuntu)"    example="sudo apt install nginx" />
                  <CmdRow cmd="ps"     desc="Show running processes"                                example="ps aux | grep nginx" />
                  <CmdRow cmd="kill"   desc="Terminate a running process by its ID"                 example="kill -9 1234" />
                  <CmdRow cmd="ssh"    desc="Connect to a remote server securely"                   example="ssh user@192.168.1.1" />
                  <CmdRow cmd="top"    desc="Live view of CPU, RAM, and running processes"          example="top" />
                  <CmdRow cmd="df"     desc="Show disk space usage"                                 example="df -h" />
                  <CmdRow cmd="history" desc="Show your previously typed commands"                  example="history | grep apt" />
                </div>
              </section>

              <hr className="lx-divider" />

              {/* ── Linux vs Windows ──────────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Linux vs Windows vs macOS
                </h2>
                <p className="lx-section-subtitle">Wondering how Linux compares? Here's a clear breakdown:</p>
                <div className="lx-table-wrap">
                  <table className="lx-table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Linux 🐧</th>
                        <th>Windows 🪟</th>
                        <th>macOS 🍎</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { f: "Cost",         lx: "Free forever",           win: "~$140 license",       mac: "Free (needs Apple hardware)" },
                        { f: "Security",     lx: "Excellent",               win: "Moderate",            mac: "Very Good" },
                        { f: "Server usage", lx: "96% of servers",         win: "~3% of servers",      mac: "<1% of servers" },
                        { f: "Software",     lx: "Huge open-source repo",  win: "Most consumer apps",  mac: "Great creative apps" },
                        { f: "Terminal",     lx: "Powerful & built-in",    win: "PowerShell (limited)", mac: "Great (Unix-based)" },
                        { f: "Hardware",     lx: "Runs on anything",       win: "Needs activation",     mac: "Apple hardware only" },
                        { f: "Gaming",       lx: "Improving (Steam/Proton)","win": "Best for gaming",   mac: "Limited" },
                        { f: "Best for",     lx: "Servers, devs, learning", win: "Desktop, gaming",    mac: "Designers, developers" },
                      ].map((row) => (
                        <tr key={row.f}>
                          <td><strong style={{ color: "#e6edf3" }}>{row.f}</strong></td>
                          <td style={{ color: "#3fb950" }}>{row.lx}</td>
                          <td>{row.win}</td>
                          <td>{row.mac}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <hr className="lx-divider" />

              {/* ── Getting Started Steps ─────────────────────────────── */}
              <section className="lx-section">
                <h2 className="lx-section-title">
                  <span className="lx-section-bar" />
                  Start Using Linux Right Now — 4 Ways
                </h2>
                <p className="lx-section-subtitle">You don't need to erase Windows to try Linux. Pick the easiest option for you:</p>
                <div className="lx-steps">
                  <Step
                    num={1}
                    title="WSL2 — Linux inside Windows (Easiest!)"
                    desc="Windows Subsystem for Linux 2 lets you run a full Linux terminal inside Windows. No VM, no dual boot. Best way to start if you're on Windows!"
                    cmd='wsl --install (run in PowerShell as Admin)'
                  />
                  <Step
                    num={2}
                    title="Try Ubuntu in a Virtual Machine"
                    desc="Download VirtualBox (free) and install Ubuntu inside it — like an app. Safe, no risk to your main OS. Delete it anytime."
                    cmd="Download: virtualbox.org + ubuntu.com"
                  />
                  <Step
                    num={3}
                    title="Use an Online Linux Terminal"
                    desc="Sites like JSLinux.vercel.app or copy.sh/v86 let you run Linux entirely in your browser. Zero installation required — just open and type!"
                    cmd="Visit: jslinux.vercel.app"
                  />
                  <Step
                    num={4}
                    title="Dual Boot or Full Install"
                    desc="Download Ubuntu, create a bootable USB with Rufus (Windows) or Balena Etcher (Mac/Linux), and install alongside or instead of Windows."
                    cmd="Download: ubuntu.com/download"
                  />
                </div>
              </section>

              <hr className="lx-divider" />

              {/* ── Did You Know ──────────────────────────────────────── */}
              <section className="lx-section">
                <div className="lx-note">
                  <div className="lx-note-title">
                    <CheckCircle size={17} color="#f97316" /> Cool Facts About Linux
                  </div>
                  <ul>
                    <li>Linux was started by a <strong>21-year-old student</strong> — Linus Torvalds in 1991, just for fun</li>
                    <li><strong>All of the world's Top 500 supercomputers</strong> run Linux — 100% of them!</li>
                    <li>Android is built on the <strong>Linux kernel</strong> — so your phone already runs Linux</li>
                    <li>The <strong>International Space Station</strong> switched from Windows to Linux in 2013 for reliability</li>
                    <li>Linux's source code has over <strong>28 million lines</strong> written by thousands of contributors worldwide</li>
                    <li>The Linux kernel gets a <strong>new version every 9–10 weeks</strong> with thousands of improvements</li>
                    <li>Docker, Kubernetes, Nginx, Apache, PostgreSQL, Redis — all built to run on <strong>Linux first</strong></li>
                  </ul>
                </div>
              </section>

              {/* ── Bottom Nav ────────────────────────────────────────── */}
              <div className="lx-nav-row" style={{ marginBottom: 40 }}>
                <button className="lx-nav-btn lx-btn-outline"><ChevronLeft size={15} /> Linux HOME</button>
                <button className="lx-nav-btn lx-btn-filled">Next <ChevronRight size={15} /></button>
              </div>

              {/* ── Bottom Cards ──────────────────────────────────────── */}
              <div className="lx-cards-grid">
                <div className="lx-card-orange">
                  <div className="lx-card-emoji">🛠️</div>
                  <div className="lx-card-title-o">Practice Linux</div>
                  <div className="lx-card-desc-o">Hands-on exercises — file system, permissions, shell scripting challenges</div>
                  <button className="lx-card-btn lx-btn-orange">
                    Start Practice <ArrowRight size={14} />
                  </button>
                </div>
                <div className="lx-card-dark">
                  <div className="lx-card-emoji">🎯</div>
                  <div className="lx-card-title-d">Linux Interview Prep</div>
                  <div className="lx-card-desc-d">chmod, cron, systemd, SSH — top questions asked at DevOps interviews</div>
                  <button className="lx-card-btn lx-btn-outline2">
                    Start <ExternalLink size={14} />
                  </button>
                </div>
              </div>

            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default LinuxIntroPage;