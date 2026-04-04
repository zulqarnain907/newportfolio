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
  Box,
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";

// ─── Accent colour — Docker blue ──────────────────────────────────────────────
const ACCENT = "#2496ed";
const ACCENT_LIGHT = "#f0f7ff";

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Docker Tutorial",
    items: [
      "Docker HOME",
      "Docker Introduction",
      "Docker Get Started",
      "Docker Installation",
      "Docker Overview",
      "Docker Architecture",
      "Docker Hub",
      "Docker Desktop",
      "Docker CLI Basics",
    ],
  },
  {
    title: "Docker Images",
    items: [
      "Images Overview",
      "Pull an Image",
      "Build an Image",
      "Dockerfile",
      "Dockerfile Instructions",
      "Image Layers",
      "Multi-stage Builds",
      "Push to Docker Hub",
      "Remove Images",
    ],
  },
  {
    title: "Docker Containers",
    items: [
      "Containers Overview",
      "Run a Container",
      "Container Lifecycle",
      "Start & Stop",
      "Container Logs",
      "Execute Commands",
      "Copy Files",
      "Container Ports",
      "Container Volumes",
      "Remove Containers",
      "Container Networking",
    ],
  },
  {
    title: "Dockerfile",
    items: [
      "FROM",
      "RUN",
      "COPY & ADD",
      "WORKDIR",
      "ENV",
      "EXPOSE",
      "CMD vs ENTRYPOINT",
      "ARG",
      "VOLUME",
      "USER",
      ".dockerignore",
    ],
  },
  {
    title: "Docker Compose",
    items: [
      "Compose Overview",
      "docker-compose.yml",
      "Compose Services",
      "Compose Networks",
      "Compose Volumes",
      "Compose Environment",
      "Compose Commands",
      "Multi-container Apps",
      "Compose Watch",
    ],
  },
  {
    title: "Docker Networking",
    items: [
      "Networking Overview",
      "Bridge Network",
      "Host Network",
      "None Network",
      "Custom Networks",
      "Container DNS",
      "Expose & Publish Ports",
    ],
  },
  {
    title: "Docker Volumes",
    items: [
      "Volumes Overview",
      "Named Volumes",
      "Bind Mounts",
      "tmpfs Mounts",
      "Volume Commands",
      "Share Data Between Containers",
    ],
  },
  {
    title: "Docker in Production",
    items: [
      "Docker Swarm Intro",
      "Docker with Kubernetes",
      "Docker Security",
      "Docker Best Practices",
      "CI/CD with Docker",
      "Docker with GitHub Actions",
      "Deploy to AWS ECS",
      "Deploy to Azure ACI",
      "Deploy to Google Cloud Run",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeInstallCheck = `# After installing Docker, verify it works:
docker --version
# Docker version 26.1.0, build ...

docker run hello-world
# This downloads and runs a test container
# If you see "Hello from Docker!" — you're all set! 🎉`;

const codeBasicCommands = `# ── Images ──────────────────────────────────────
docker pull nginx          # download the nginx image
docker images              # list all images on your machine
docker rmi nginx           # remove an image

# ── Containers ───────────────────────────────────
docker run nginx           # create & start a container
docker ps                  # list running containers
docker ps -a               # list ALL containers (including stopped)
docker stop <id>           # stop a running container
docker start <id>          # start a stopped container
docker rm <id>             # delete a container
docker logs <id>           # view container output / logs`;

const codeRunFlags = `# Run nginx and map port 8080 on your computer
# to port 80 inside the container
docker run -p 8080:80 nginx

# Open http://localhost:8080 in your browser — you'll see nginx!

# ── Useful flags ─────────────────────────────────
docker run -d nginx               # -d = detached (run in background)
docker run -p 8080:80 nginx       # -p = publish port HOST:CONTAINER
docker run --name myapp nginx     # --name = give it a friendly name
docker run -e KEY=value nginx     # -e = set environment variables
docker run -v /data:/app/data nginx  # -v = mount a folder (volume)
docker run --rm nginx             # --rm = delete container when it stops`;

const codeDockerfile = `# Dockerfile — a recipe to build your own image
# Save this file as "Dockerfile" (no extension) in your project folder

# Step 1: Start FROM an existing base image
FROM node:20-alpine

# Step 2: Set the working directory inside the container
WORKDIR /app

# Step 3: Copy package.json first (for better caching)
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install

# Step 5: Copy the rest of your source code
COPY . .

# Step 6: Tell Docker which port your app listens on
EXPOSE 3000

# Step 7: The command to run when the container starts
CMD ["node", "server.js"]`;

const codeBuildRun = `# Build your image from the Dockerfile
# -t gives it a name (tag), . means "use current folder"
docker build -t my-node-app .

# Check that the image was created
docker images

# Run your image as a container
docker run -d -p 3000:3000 --name my-app my-node-app

# Open http://localhost:3000 in your browser!

# Check the logs
docker logs my-app`;

const codeDockerCompose = `# docker-compose.yml
# Run multiple containers together with one command!
# This example runs a Node.js app + PostgreSQL database

version: '3.8'

services:

  # ── Service 1: Your Node.js app ──────────────
  app:
    build: .                    # build from local Dockerfile
    ports:
      - "3000:3000"             # map port 3000
    environment:
      - DATABASE_URL=postgresql://postgres:secret@db:5432/myapp
    depends_on:
      - db                      # wait for db to start first

  # ── Service 2: PostgreSQL database ───────────
  db:
    image: postgres:16          # use the official postgres image
    environment:
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: myapp
    volumes:
      - pgdata:/var/lib/postgresql/data  # persist data

# Named volumes — data survives container restarts
volumes:
  pgdata:`;

const codeComposeCommands = `# Start all services in the background
docker compose up -d

# View logs from all services
docker compose logs -f

# Stop all services
docker compose down

# Stop AND delete volumes (wipes the database!)
docker compose down -v

# Rebuild images and restart
docker compose up -d --build

# Run a command inside a specific service
docker compose exec app sh`;

const codeVolume = `# ── Named Volume (recommended for databases) ──
# Docker manages where the data is stored
docker run -v mydata:/app/data postgres

# ── Bind Mount (great for development) ──
# Links a folder on YOUR computer to the container
# Changes you make locally appear inside the container instantly!
docker run -v $(pwd):/app node:20-alpine

# ── List volumes ──────────────────────────────
docker volume ls

# ── Remove a volume ───────────────────────────
docker volume rm mydata`;

const codeDotDockerignore = `# .dockerignore — like .gitignore but for Docker
# Files listed here are NOT copied into the image
# This keeps your image small and fast to build

node_modules/     # don't copy — re-install inside container
.git/             # git history not needed in production
.env              # never copy secrets into an image!
*.log             # log files not needed
dist/             # will be rebuilt inside container
README.md         # docs not needed at runtime
.DS_Store         # macOS junk files`;

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl sm:text-2xl font-bold mb-4 flex items-center text-gray-900">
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
      <div className="bg-[#E7E9EB] px-3 sm:px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-xs sm:text-sm font-bold text-gray-900 truncate mr-2">
          {label}
        </span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onCopy(code, id)}
          className="h-8 text-gray-700 hover:text-gray-900 shrink-0"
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
        <div className="bg-[#E7E9EB] px-3 sm:px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
            style={{ backgroundColor: ACCENT }}
          >
            <Play className="w-4 h-4 mr-2" />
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
    blue:   { bg: "bg-[#eef4fb]", border: "border-[#2496ed]" },
    green:  { bg: "bg-[#f0f9eb]", border: "border-[#6db33f]" },
    red:    { bg: "bg-[#fff0f0]", border: "border-[#e53e3e]" },
  };
  const s = map[color];
  return (
    <div className={`${s.bg} border-l-4 ${s.border} p-4 rounded my-6`}>
      <p className="text-xs sm:text-sm m-0 text-gray-800">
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
  rows: { keyword: string; meaning: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold">
        🔍 What each part means
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ keyword, meaning }) => (
          <div
            key={keyword}
            className="flex flex-col sm:flex-row gap-2 px-3 sm:px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start whitespace-nowrap">
              {keyword}
            </code>
            <span className="text-xs sm:text-sm text-gray-600">
              → {meaning}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepCard({
  step,
  title,
  desc,
}: {
  step: number;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-[#E7E9EB] rounded-lg border-l-4 border-gray-400">
      <div
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm shrink-0"
        style={{ backgroundColor: ACCENT }}
      >
        {step}
      </div>
      <div>
        <p className="font-bold text-gray-900 mb-0.5 text-sm sm:text-base">
          {title}
        </p>
        <p className="text-xs sm:text-sm text-gray-600 m-0">{desc}</p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const DockerIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Docker Introduction");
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
          title="Docker Tutorial"
          icon={<Box className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#2496ed]"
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
              <span>DevOps</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>Docker</span>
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
                Docker HOME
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
                Docker Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Package your app once — run it anywhere. No more "it works on my machine"!
              </p>

              {/* Version badge */}
              <div
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-6 text-white"
                style={{ backgroundColor: ACCENT }}
              >
                <Box className="w-4 h-4" />
                Docker Engine 26 · Docker Compose v2
              </div>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    We explain every Docker concept in plain English with
                    real-world analogies. You do not need to know Linux or
                    DevOps — if you can type in a terminal, you can learn
                    Docker!
                  </p>
                </div>
              </div>

              {/* ── What is Docker ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Docker? 🐳</SectionHeading>
                <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Docker</strong> is a tool
                    that lets you{" "}
                    <strong className="text-gray-900">
                      package your application
                    </strong>{" "}
                    and everything it needs (code, libraries, settings) into a
                    single portable box called a{" "}
                    <strong className="text-gray-900">container</strong>.
                  </p>
                  <p>
                    You can then run that container on{" "}
                    <strong className="text-gray-900">any computer</strong> —
                    your laptop, a colleague's machine, or a cloud server — and
                    it will behave{" "}
                    <strong className="text-gray-900">exactly the same</strong>{" "}
                    everywhere.
                  </p>
                  <p>
                    Docker solves the classic developer problem:{" "}
                    <em className="text-gray-600">
                      "But it works on my machine!"
                    </em>
                  </p>
                </div>

                {/* Shipping container analogy */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🚢</span> Real-world analogy — Shipping Containers
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Before shipping containers existed, loading cargo onto ships
                    was slow and messy — every item was packed differently.
                    Shipping containers standardised everything: one box, any
                    ship, any port, anywhere in the world. Docker does the same
                    for software. Your app is the cargo — the Docker container
                    is the standardised box.
                  </p>
                </div>
              </section>

              {/* ── Core Concepts ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>3 Core Concepts You Must Know 🧠</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-5">
                  Before touching any commands, understand these three ideas.
                  Everything else in Docker is built on top of them:
                </p>

                <div className="space-y-4">
                  {/* Image */}
                  <div
                    className="rounded-lg overflow-hidden border border-gray-200"
                  >
                    <div
                      className="px-4 py-3 flex items-center gap-3"
                      style={{ backgroundColor: ACCENT }}
                    >
                      <span className="text-xl">📸</span>
                      <h3 className="font-bold text-white text-sm sm:text-base">
                        1. Image — The Recipe / Blueprint
                      </h3>
                    </div>
                    <div className="p-4 bg-white">
                      <p className="text-xs sm:text-sm text-gray-700 m-0">
                        An <strong className="text-gray-900">Image</strong> is
                        a read-only snapshot of your app — the operating system,
                        code, and dependencies all bundled together. Think of
                        it like a{" "}
                        <strong className="text-gray-900">
                          cake recipe
                        </strong>{" "}
                        — it describes exactly how to make the cake, but it is
                        not the cake itself.
                      </p>
                    </div>
                  </div>

                  {/* Container */}
                  <div className="rounded-lg overflow-hidden border border-gray-200">
                    <div
                      className="px-4 py-3 flex items-center gap-3"
                      style={{ backgroundColor: ACCENT }}
                    >
                      <span className="text-xl">📦</span>
                      <h3 className="font-bold text-white text-sm sm:text-base">
                        2. Container — The Running Instance
                      </h3>
                    </div>
                    <div className="p-4 bg-white">
                      <p className="text-xs sm:text-sm text-gray-700 m-0">
                        A <strong className="text-gray-900">Container</strong>{" "}
                        is a running copy of an Image — like{" "}
                        <strong className="text-gray-900">
                          actually baking the cake
                        </strong>{" "}
                        from the recipe. You can run many containers from the
                        same image at the same time. Each one is isolated and
                        independent.
                      </p>
                    </div>
                  </div>

                  {/* Dockerfile */}
                  <div className="rounded-lg overflow-hidden border border-gray-200">
                    <div
                      className="px-4 py-3 flex items-center gap-3"
                      style={{ backgroundColor: ACCENT }}
                    >
                      <span className="text-xl">📄</span>
                      <h3 className="font-bold text-white text-sm sm:text-base">
                        3. Dockerfile — Instructions to Build an Image
                      </h3>
                    </div>
                    <div className="p-4 bg-white">
                      <p className="text-xs sm:text-sm text-gray-700 m-0">
                        A <strong className="text-gray-900">Dockerfile</strong>{" "}
                        is a simple text file with step-by-step instructions
                        that tell Docker how to build your Image — like writing
                        the{" "}
                        <strong className="text-gray-900">
                          cake recipe
                        </strong>{" "}
                        down on paper. You write it once, and Docker builds the
                        same image every single time.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Image → Container flow */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-semibold">
                  {[
                    { label: "Dockerfile", sub: "(recipe)"     },
                    { label: "→ build →",  sub: "",            isArrow: true },
                    { label: "Image",      sub: "(blueprint)"  },
                    { label: "→ run →",    sub: "",            isArrow: true },
                    { label: "Container",  sub: "(live app)"   },
                  ].map(({ label, sub, isArrow }, i) =>
                    isArrow ? (
                      <span key={i} className="text-gray-400 font-mono text-xs sm:text-sm">
                        {label}
                      </span>
                    ) : (
                      <div
                        key={i}
                        className="text-center px-3 sm:px-4 py-2 rounded-lg text-white"
                        style={{ backgroundColor: ACCENT }}
                      >
                        <p className="font-bold text-xs sm:text-sm m-0">{label}</p>
                        {sub && (
                          <p className="text-xs opacity-80 m-0">{sub}</p>
                        )}
                      </div>
                    )
                  )}
                </div>
              </section>

              {/* ── Docker vs VM ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Docker vs Virtual Machines 🖥️</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  You might have heard of Virtual Machines (VMs). Docker
                  containers are similar but much{" "}
                  <strong className="text-gray-900">
                    lighter and faster
                  </strong>
                  :
                </p>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Feature", "Docker Container 🐳", "Virtual Machine 🖥️"].map(
                          (h) => (
                            <th
                              key={h}
                              className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900 whitespace-nowrap"
                            >
                              {h}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Start time",       "⚡ Milliseconds",              "🐢 Minutes"                   ],
                        ["Size",             "📦 MBs",                       "💾 GBs"                       ],
                        ["OS",               "Shares host OS kernel",        "Full OS inside"               ],
                        ["Isolation",        "Process-level",                "Full hardware-level"           ],
                        ["Performance",      "🟢 Near-native",               "🟡 Overhead from emulation"   ],
                        ["Portability",      "✅ Run anywhere",              "🟡 Depends on hypervisor"     ],
                        ["Resource usage",   "🟢 Very low",                  "🔴 Heavy (RAM, CPU, disk)"    ],
                        ["Best for",         "Apps, microservices, CI/CD",   "Full OS isolation, legacy apps"],
                      ].map(([feature, docker, vm]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-gray-900 text-xs sm:text-sm whitespace-nowrap">
                            {feature}
                          </td>
                          <td
                            className="px-3 sm:px-4 py-2 sm:py-3 font-medium text-xs sm:text-sm"
                            style={{ color: ACCENT }}
                          >
                            {docker}
                          </td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm">
                            {vm}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <TipBox emoji="💡" title="Simple rule" color="blue">
                  Use <strong>Docker containers</strong> for running
                  applications. Use <strong>VMs</strong> only when you need
                  full OS isolation or are running a completely different
                  operating system.
                </TipBox>
              </section>

              {/* ── Why Docker ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Use Docker? 🚀</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "🌍", title: "Run Anywhere",         desc: "Same container works on your laptop, a teammate's PC, and the cloud server.",   border: "border-blue-400"   },
                    { emoji: "⚡", title: "Fast Startup",          desc: "Containers start in milliseconds — not minutes like virtual machines.",         border: "border-yellow-400" },
                    { emoji: "📦", title: "No Dependency Hell",    desc: "Each container has its own dependencies — no more version conflicts.",           border: "border-green-500"  },
                    { emoji: "🔁", title: "Consistent Builds",     desc: "Build the image once, and it behaves identically everywhere, always.",           border: "border-purple-400" },
                    { emoji: "🧩", title: "Microservices Ready",   desc: "Run each part of your app in its own container — scale them independently.",    border: "border-orange-400" },
                    { emoji: "🔒", title: "Isolated Environments", desc: "Each container is sandboxed — a crash in one won't affect the others.",          border: "border-red-400"    },
                    { emoji: "📈", title: "Easy Scaling",          desc: "Need more power? Just run more containers with one command.",                    border: "border-indigo-400" },
                    { emoji: "♻️", title: "CI/CD Friendly",        desc: "Docker images are perfect for automated testing and deployment pipelines.",       border: "border-teal-400"   },
                    { emoji: "🛒", title: "Docker Hub",            desc: "50,000+ ready-to-use images for nginx, postgres, redis, node, python and more.", border: "border-gray-400"   },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-4 sm:p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-2xl sm:text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-xs sm:text-sm md:text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-xs text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Install & Verify ────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Step 1 — Install &amp; Verify Docker 📦
                </SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Download{" "}
                  <strong className="text-gray-900">Docker Desktop</strong>{" "}
                  from{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs sm:text-sm">
                    docker.com
                  </code>{" "}
                  — it works on Windows, macOS, and Linux. After installing,
                  open a terminal and check it works:
                </p>
                <CodeBlock
                  id="install"
                  code={codeInstallCheck}
                  label="Terminal — verify Docker installation"
                  showTryIt={false}
                  {...cbp}
                />
                <TipBox emoji="🎉" title="You're ready!" color="green">
                  If you see{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">
                    Hello from Docker!
                  </code>{" "}
                  in your terminal, Docker is installed and working correctly.
                  The{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">
                    hello-world
                  </code>{" "}
                  image was downloaded from Docker Hub and run as a container —
                  you just ran your first container!
                </TipBox>
              </section>

              {/* ── Basic Commands ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Step 2 — Essential Docker Commands 🖥️
                </SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  These are the commands you will use every single day. Learn
                  these and you can manage 90% of Docker workflows:
                </p>
                <CodeBlock
                  id="basics"
                  code={codeBasicCommands}
                  label="Essential Docker commands"
                  showTryIt={false}
                  {...cbp}
                />

                {/* Command reference table */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[360px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Command", "What it does"].map((h) => (
                          <th
                            key={h}
                            className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["docker pull <image>",    "Download an image from Docker Hub"                ],
                        ["docker images",          "List all images on your machine"                  ],
                        ["docker run <image>",     "Create and start a container from an image"       ],
                        ["docker ps",              "List currently running containers"                ],
                        ["docker ps -a",           "List all containers (running + stopped)"          ],
                        ["docker stop <id>",       "Stop a running container gracefully"              ],
                        ["docker start <id>",      "Start a stopped container again"                  ],
                        ["docker rm <id>",         "Delete a stopped container"                       ],
                        ["docker rmi <image>",     "Delete an image"                                  ],
                        ["docker logs <id>",       "Show the output/logs of a container"              ],
                        ["docker exec -it <id> sh","Open a terminal inside a running container"       ],
                        ["docker build -t name .", "Build an image from a Dockerfile in current dir" ],
                      ].map(([cmd, desc]) => (
                        <tr key={cmd} className="bg-white hover:bg-gray-50">
                          <td
                            className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs whitespace-nowrap"
                            style={{ color: ACCENT }}
                          >
                            {cmd}
                          </td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm">
                            {desc}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── docker run flags ────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Step 3 — Running Containers with Options 🎛️
                </SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  The{" "}
                  <code className="bg-gray-200 px-1 sm:px-2 py-0.5 rounded text-xs sm:text-sm text-gray-900">
                    docker run
                  </code>{" "}
                  command accepts flags (options) that control how your
                  container behaves. Here are the most important ones:
                </p>
                <CodeBlock
                  id="flags"
                  code={codeRunFlags}
                  label="docker run flags explained"
                  showTryIt={false}
                  {...cbp}
                />
                <ExplainTable
                  rows={[
                    { keyword: "-d",            meaning: "Detached mode — runs the container in the background so your terminal is free."         },
                    { keyword: "-p 8080:80",    meaning: "Port mapping — traffic to port 8080 on your computer goes to port 80 inside the container." },
                    { keyword: "--name myapp",  meaning: "Give the container a friendly name so you don't have to use the random ID."              },
                    { keyword: "-e KEY=value",  meaning: "Set an environment variable inside the container (like database passwords)."             },
                    { keyword: "-v /host:/app", meaning: "Volume mount — link a folder on your computer to a folder inside the container."         },
                    { keyword: "--rm",          meaning: "Automatically delete the container when it stops (keeps your system clean)."             },
                  ]}
                />
              </section>

              {/* ── Dockerfile ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Step 4 — Write a Dockerfile 📄
                </SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  A{" "}
                  <strong className="text-gray-900">Dockerfile</strong> is a
                  plain text file named exactly{" "}
                  <code className="bg-gray-200 px-1 sm:px-2 py-0.5 rounded text-xs sm:text-sm text-gray-900">
                    Dockerfile
                  </code>{" "}
                  (no extension). It tells Docker how to build your image
                  step by step. Here is a Dockerfile for a Node.js app:
                </p>
                <CodeBlock
                  id="dockerfile"
                  code={codeDockerfile}
                  label="Dockerfile — Node.js app"
                  showTryIt={false}
                  {...cbp}
                />
                <ExplainTable
                  rows={[
                    { keyword: "FROM node:20-alpine",  meaning: "Start with the official Node.js 20 image (alpine = very small Linux base)."           },
                    { keyword: "WORKDIR /app",          meaning: "Set /app as the working directory. All commands below run from here."                 },
                    { keyword: "COPY package*.json ./", meaning: "Copy package.json first (before the rest of the code) — smarter caching."            },
                    { keyword: "RUN npm install",       meaning: "Run this command while building the image — installs all dependencies."               },
                    { keyword: "COPY . .",              meaning: "Copy everything from your project folder into the container's /app folder."            },
                    { keyword: "EXPOSE 3000",           meaning: "Document that the app listens on port 3000 (you still need -p to access it)."         },
                    { keyword: "CMD [\"node\",\"server.js\"]", meaning: "The default command to run when the container starts." },
                  ]}
                />

                {/* Dockerfile instructions reference */}
                <p className="text-xs sm:text-sm font-bold text-gray-800 mb-2 mt-6">
                  📋 Common Dockerfile instructions at a glance:
                </p>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[340px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Instruction", "Purpose"].map((h) => (
                          <th
                            key={h}
                            className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["FROM",       "Choose the base image to start from"                    ],
                        ["WORKDIR",    "Set the working directory inside the container"         ],
                        ["COPY",       "Copy files from your machine into the image"            ],
                        ["ADD",        "Like COPY but can also unzip files and download URLs"  ],
                        ["RUN",        "Execute a command during the image build step"          ],
                        ["ENV",        "Set environment variables baked into the image"        ],
                        ["EXPOSE",     "Document which port the app uses (informational)"      ],
                        ["CMD",        "Default command to run when a container starts"        ],
                        ["ENTRYPOINT", "Like CMD but harder to override — for main process"    ],
                        ["VOLUME",     "Create a mount point for persistent data"              ],
                        ["USER",       "Switch to a non-root user for better security"         ],
                        ["ARG",        "Build-time variable (e.g. version numbers)"            ],
                      ].map(([inst, purpose]) => (
                        <tr key={inst} className="bg-white hover:bg-gray-50">
                          <td
                            className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs whitespace-nowrap"
                            style={{ color: ACCENT }}
                          >
                            {inst}
                          </td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 text-xs sm:text-sm">
                            {purpose}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Build & Run ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Step 5 — Build &amp; Run Your Image ▶️
                </SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Once you have a Dockerfile, build your image and run it with
                  these two commands:
                </p>
                <CodeBlock
                  id="buildrun"
                  code={codeBuildRun}
                  label="Terminal — build and run"
                  showTryIt={false}
                  {...cbp}
                />
                <TipBox emoji="💡" title="The dot matters!" color="blue">
                  The{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">.</code>{" "}
                  at the end of{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">
                    docker build -t my-node-app .
                  </code>{" "}
                  means "use the Dockerfile in the current folder". Don't
                  forget it!
                </TipBox>
              </section>

              {/* ── .dockerignore ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>.dockerignore — Keep Images Small 🧹</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Create a{" "}
                  <code className="bg-gray-200 px-1 sm:px-2 py-0.5 rounded text-xs sm:text-sm text-gray-900">
                    .dockerignore
                  </code>{" "}
                  file in the same folder as your Dockerfile. It works exactly
                  like{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs sm:text-sm">
                    .gitignore
                  </code>{" "}
                  — it tells Docker which files to{" "}
                  <strong className="text-gray-900">not</strong> copy into the
                  image:
                </p>
                <CodeBlock
                  id="dockerignore"
                  code={codeDotDockerignore}
                  label=".dockerignore"
                  showTryIt={false}
                  {...cbp}
                />
                <TipBox emoji="⚠️" title="Never copy secrets" color="red">
                  Always add your{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">.env</code>{" "}
                  file to{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs">
                    .dockerignore
                  </code>
                  ! Secrets (passwords, API keys) baked into an image can be
                  extracted by anyone who has the image. Use environment
                  variables at runtime instead.
                </TipBox>
              </section>

              {/* ── Volumes ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Volumes — Persist Your Data 💾</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  By default, when a container is deleted, its data is gone
                  forever. <strong className="text-gray-900">Volumes</strong>{" "}
                  solve this — they store data{" "}
                  <strong className="text-gray-900">outside</strong> the
                  container so it survives restarts and deletions:
                </p>
                <CodeBlock
                  id="volume"
                  code={codeVolume}
                  label="Docker Volumes"
                  showTryIt={false}
                  {...cbp}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                  {[
                    { name: "Named Volume",  desc: "Docker manages the storage location. Best for databases.", color: "bg-blue-50 border-blue-400"     },
                    { name: "Bind Mount",    desc: "You specify a folder on your computer. Great for development — changes sync instantly.", color: "bg-green-50 border-green-400"   },
                    { name: "tmpfs Mount",   desc: "Stored in RAM only. Ultra-fast but wiped when container stops.", color: "bg-yellow-50 border-yellow-400" },
                  ].map(({ name, desc, color }) => (
                    <div
                      key={name}
                      className={`p-3 sm:p-4 rounded-lg border-l-4 ${color}`}
                    >
                      <p className="font-bold text-gray-900 text-xs sm:text-sm mb-1">
                        {name}
                      </p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Docker Compose ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Docker Compose — Run Multiple Containers Together 🎼
                </SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  Real apps need multiple containers — a web server, a
                  database, a cache. Running them manually with{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs sm:text-sm">
                    docker run
                  </code>{" "}
                  is painful.{" "}
                  <strong className="text-gray-900">Docker Compose</strong>{" "}
                  lets you define all your containers in one{" "}
                  <code className="bg-gray-200 px-1 rounded text-xs sm:text-sm">
                    docker-compose.yml
                  </code>{" "}
                  file and start everything with{" "}
                  <strong className="text-gray-900">one command</strong>:
                </p>
                <CodeBlock
                  id="compose"
                  code={codeDockerCompose}
                  label="docker-compose.yml — App + Database"
                  showTryIt={false}
                  {...cbp}
                />
                <CodeBlock
                  id="composecmds"
                  code={codeComposeCommands}
                  label="Docker Compose commands"
                  showTryIt={false}
                  {...cbp}
                />
                <TipBox emoji="🎉" title="One command to rule them all" color="green">
                  <code className="bg-gray-200 px-1 rounded text-xs">
                    docker compose up -d
                  </code>{" "}
                  starts your entire application stack — app server, database,
                  cache — all configured and networked together automatically.
                  This is how most real development environments are run today.
                </TipBox>
              </section>

              {/* ── Docker Hub ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Docker Hub — The App Store for Images 🛒</SectionHeading>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                  <strong className="text-gray-900">Docker Hub</strong>{" "}
                  (hub.docker.com) is a public registry with over{" "}
                  <strong className="text-gray-900">1 million images</strong>{" "}
                  — official and community-maintained. Instead of installing
                  software the old way, just pull a Docker image:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {[
                    { name: "nginx",      pull: "docker pull nginx",       use: "Web server / reverse proxy"   },
                    { name: "postgres",   pull: "docker pull postgres",    use: "PostgreSQL database"           },
                    { name: "mysql",      pull: "docker pull mysql",       use: "MySQL database"               },
                    { name: "redis",      pull: "docker pull redis",       use: "In-memory cache / queue"       },
                    { name: "mongo",      pull: "docker pull mongo",       use: "MongoDB NoSQL database"       },
                    { name: "node",       pull: "docker pull node",        use: "Node.js runtime"              },
                    { name: "python",     pull: "docker pull python",      use: "Python runtime"               },
                    { name: "alpine",     pull: "docker pull alpine",      use: "Tiny Linux (5 MB!) base image"},
                  ].map(({ name, pull, use }) => (
                    <div
                      key={name}
                      className="p-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-white hover:shadow-sm transition-all"
                    >
                      <p
                        className="font-bold text-xs sm:text-sm mb-1"
                        style={{ color: ACCENT }}
                      >
                        {name}
                      </p>
                      <p className="text-xs text-gray-500 mb-1.5 leading-tight">
                        {use}
                      </p>
                      <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded font-mono text-gray-600 break-all">
                        {pull}
                      </code>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Step by step summary ────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Getting Started — Step by Step 🪜
                </SectionHeading>
                <div className="space-y-3">
                  <StepCard step={1} title="Install Docker Desktop"       desc="Download from docker.com — works on Windows, macOS, and Linux."                          />
                  <StepCard step={2} title="Run your first container"      desc='Run "docker run hello-world" to confirm Docker is working.'                              />
                  <StepCard step={3} title="Pull a useful image"           desc='Try "docker run -p 8080:80 nginx" and open http://localhost:8080 in your browser.'        />
                  <StepCard step={4} title="Write a Dockerfile"            desc="Create a Dockerfile in your project folder with FROM, COPY, RUN, and CMD instructions."  />
                  <StepCard step={5} title="Build your image"              desc='Run "docker build -t my-app ." to turn your Dockerfile into a Docker image.'              />
                  <StepCard step={6} title="Run your image"                desc='Run "docker run -d -p 3000:3000 my-app" and test your app in the browser.'               />
                  <StepCard step={7} title="Add a .dockerignore"           desc="Exclude node_modules, .env, and .git to keep your image small and secure."               />
                  <StepCard step={8} title="Use Docker Compose"            desc='Create docker-compose.yml for multi-container apps. Start everything with "docker compose up -d".' />
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-4 sm:p-6"
                  style={{ backgroundColor: ACCENT_LIGHT, borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle
                      className="w-4 h-4 sm:w-5 sm:h-5 mr-2 shrink-0"
                      style={{ color: ACCENT }}
                    />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "Docker was first released in March 2013 by Solomon Hykes at dotCloud (now Docker Inc.).",
                      "There are over 14 million Docker images on Docker Hub — the world's largest container registry.",
                      "Docker uses Linux kernel features (namespaces & cgroups) to isolate containers without a full VM.",
                      "The official alpine Linux image is only 5 MB — making Docker images incredibly lightweight.",
                      "Over 80% of cloud-native applications are deployed using containers.",
                      "Docker Desktop includes a built-in Kubernetes cluster so you can practice orchestration locally.",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span
                          className="mr-2 font-bold shrink-0"
                          style={{ color: ACCENT }}
                        >
                          ✓
                        </span>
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
                  Docker HOME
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
                <div className="bg-[#FFF4A3] p-4 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Play
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        style={{ color: ACCENT }}
                      />
                    </div>
                    <h3 className="font-bold text-sm sm:text-lg text-gray-900">
                      Practice in the Docker Sandbox
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Run real Docker commands in an online sandbox — no
                    installation needed. Pull images, run containers, and write
                    Dockerfiles right in your browser!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Docker Sandbox
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-4 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        style={{ color: ACCENT }}
                      />
                    </div>
                    <h3 className="font-bold text-sm sm:text-lg text-gray-900">
                      Docker Interview Preparation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your next DevOps / Docker interview with
                    curated questions and beginner-friendly answers.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Interview Preparation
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

export default DockerIntroPage;