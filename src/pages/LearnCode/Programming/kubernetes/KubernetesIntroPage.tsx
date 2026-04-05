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
  Layers,
  BookOpen,
  Lightbulb,
  HelpCircle,
  Server,
  RefreshCw,
  Activity,
  Cloud,
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";


// ─── Sidebar Data ─────────────────────────────────────────────────────────────

const sidebarSections: SidebarSection[] = [
  {
    title: "Kubernetes Tutorial",
    items: [
      "Kubernetes HOME",
      "Kubernetes Introduction",
      "Kubernetes Getting Started",
      "Kubernetes Architecture",
      "Kubernetes Cluster",
      "Kubernetes Nodes",
      "Kubernetes Pods",
      "Kubernetes Deployments",
      "Kubernetes Services",
      "Kubernetes Namespaces",
      "Kubernetes ConfigMaps",
      "Kubernetes Secrets",
      "Kubernetes Volumes",
      "Kubernetes PersistentVolumes",
      "Kubernetes Ingress",
      "Kubernetes Labels & Selectors",
      "Kubernetes ReplicaSets",
      "Kubernetes StatefulSets",
      "Kubernetes DaemonSets",
      "Kubernetes Jobs & CronJobs",
    ],
  },
  {
    title: "Kubernetes Advanced",
    items: [
      "Kubernetes RBAC",
      "Kubernetes Network Policies",
      "Kubernetes Resource Limits",
      "Kubernetes HPA (Autoscaling)",
      "Kubernetes Helm Charts",
      "Kubernetes Operators",
      "Kubernetes Custom Resources",
      "Kubernetes Monitoring",
      "Kubernetes Logging",
      "Kubernetes Health Checks",
      "Kubernetes Rolling Updates",
      "Kubernetes Canary Deployments",
    ],
  },
  {
    title: "Kubernetes Ecosystem",
    items: [
      "Kubernetes & Docker",
      "Kubernetes & Istio",
      "Kubernetes & Prometheus",
      "Kubernetes & Grafana",
      "Kubernetes on AWS (EKS)",
      "Kubernetes on GCP (GKE)",
      "Kubernetes on Azure (AKS)",
      "Kubernetes & CI/CD",
      "Minikube (Local K8s)",
      "kubectl Reference",
    ],
  },
];

// ─── YAML Syntax Highlighter ──────────────────────────────────────────────────

function highlightYaml(src: string): string {
  return src
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // Comments
    .replace(/(#.*)/g, '<span style="color:#6A9955">$1</span>')
    // YAML keys (word before colon)
    .replace(
      /^(\s*)([a-zA-Z_][a-zA-Z0-9_\-.]*)(\s*:)/gm,
      '$1<span style="color:#9CDCFE">$2</span>$3'
    )
    // String values in quotes
    .replace(
      /(["'])(?:(?!\1)[^\\]|\\.)*?\1/g,
      '<span style="color:#CE9178">$&</span>'
    )
    // Numbers and booleans
    .replace(
      /:\s*(true|false|null|\d+)/g,
      ': <span style="color:#B5CEA8">$1</span>'
    )
    // apiVersion, kind, metadata etc (top-level keys)
    .replace(
      /\b(apiVersion|kind|metadata|spec|status|data|stringData|selector|template|containers|ports|env|resources|limits|requests|volumeMounts|volumes|rules|paths|backend|service|replicas|image|name|namespace|labels|annotations|matchLabels|containerPort|protocol|targetPort|nodePort|type|key|value|path|host|http|port|number)\b/g,
      '<span style="color:#DCDCAA">$1</span>'
    );
}

// ─── Bash Syntax Highlighter ──────────────────────────────────────────────────

function highlightBash(src: string): string {
  return src
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/(#.*)/g, '<span style="color:#6A9955">$1</span>')
    .replace(
      /(["'])(?:(?!\1)[^\\]|\\.)*?\1/g,
      '<span style="color:#CE9178">$&</span>'
    )
    .replace(
      /\b(kubectl|minikube|helm|docker|apply|get|describe|delete|logs|exec|port-forward|create|run|expose|scale|rollout|set|config|cluster-info|top|label|annotate|edit|patch|replace|wait|proxy|version|namespace|namespaces|pods|pod|deployments|deployment|services|service|nodes|node|ingress|configmap|secret|pv|pvc|hpa|daemonset|statefulset|replicaset|job|cronjob)\b/g,
      '<span style="color:#569CD6;font-weight:600">$1</span>'
    )
    .replace(
      /(-n|-f|--namespace|--all-namespaces|-o|--output|--replicas|--image|-l|--selector|--port|--type|--dry-run|-it|--tail|--follow|-w|--watch)\b/g,
      '<span style="color:#C586C0">$1</span>'
    );
}

// ─── Code Block ───────────────────────────────────────────────────────────────

interface CodeBlockProps {
  code: string;
  language?: string;
  showTryIt?: boolean;
  filename?: string;
  highlighter?: "yaml" | "bash";
}

function CodeBlock({
  code,
  language = "yaml",
  showTryIt = false,
  filename,
  highlighter = "yaml",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const hl = highlighter === "bash" ? highlightBash(code) : highlightYaml(code);
  return (
    <div className="k8-code-block">
      <div className="k8-code-top">
        <div className="k8-dots-row">
          <span className="k8-dot k8-red" />
          <span className="k8-dot k8-yellow" />
          <span className="k8-dot k8-green" />
          {filename && <span className="k8-filename">{filename}</span>}
          <span className="k8-lang-pill">{language.toUpperCase()}</span>
        </div>
        <button onClick={copy} className={`k8-copy-btn${copied ? " k8-copied" : ""}`}>
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="k8-code-body">
        <pre><code dangerouslySetInnerHTML={{ __html: hl }} /></pre>
      </div>
      {showTryIt && (
        <div className="k8-code-footer">
          <button className="k8-run-btn">
            <Play size={12} fill="white" /> Try it »
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Terminal Block ───────────────────────────────────────────────────────────

function TerminalBlock({ lines, title = "Terminal" }: { lines: string[]; title?: string }) {
  return (
    <div className="k8-terminal">
      <div className="k8-terminal-top">
        <span className="k8-dot k8-red" />
        <span className="k8-dot k8-yellow" />
        <span className="k8-dot k8-green" />
        <span className="k8-terminal-label">{title}</span>
      </div>
      <div className="k8-terminal-body">
        {lines.map((line, i) => (
          <div key={i} className="k8-terminal-line">
            {line.startsWith("#") ? (
              <span className="k8-t-comment">{line}</span>
            ) : line.startsWith(">>>") ? (
              <span className="k8-t-output">{line.slice(3)}</span>
            ) : (
              <>
                <span className="k8-t-prompt">$ </span>
                <span className="k8-t-cmd"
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
    <div className="k8-tip">
      <Lightbulb size={16} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} />
      <div className="k8-tip-body">{children}</div>
    </div>
  );
}

// ─── Meaning Box ─────────────────────────────────────────────────────────────

function WhatDoesItMean({ term, meaning }: { term: string; meaning: string }) {
  return (
    <div className="k8-meaning">
      <HelpCircle size={15} color="#0369a1" style={{ flexShrink: 0, marginTop: 2 }} />
      <div>
        <span className="k8-meaning-term">"{term}" means: </span>
        <span className="k8-meaning-text">{meaning}</span>
      </div>
    </div>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="k8-feature-card">
      <div className="k8-feature-icon">{icon}</div>
      <div className="k8-feature-title">{title}</div>
      <div className="k8-feature-desc">{desc}</div>
    </div>
  );
}

// ─── Step ─────────────────────────────────────────────────────────────────────

function Step({ num, title, desc, cmd }: { num: number; title: string; desc: string; cmd?: string }) {
  return (
    <div className="k8-step">
      <div className="k8-step-num">{num}</div>
      <div className="k8-step-content">
        <div className="k8-step-title">{title}</div>
        <div className="k8-step-desc">{desc}</div>
        {cmd && <span className="k8-step-cmd">{cmd}</span>}
      </div>
    </div>
  );
}

// ─── Kubectl Card ─────────────────────────────────────────────────────────────

function KubectlCard({ cmd, desc }: { cmd: string; desc: string }) {
  return (
    <div className="k8-kubectl-card">
      <div className="k8-kubectl-cmd">{cmd}</div>
      <div className="k8-kubectl-desc">{desc}</div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const KubernetesIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Kubernetes Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Code Samples ─────────────────────────────────────────────────────────

  const codePod = `# pod.yaml — The smallest unit in Kubernetes
# Think of a Pod like a "container holder"

apiVersion: v1
kind: Pod
metadata:
  name: my-first-pod        # Give your Pod a name
  labels:
    app: my-app             # A tag — used to find this Pod later
spec:
  containers:
    - name: my-container    # Name of the container inside
      image: nginx:latest   # Which Docker image to run
      ports:
        - containerPort: 80 # Which port the app listens on`;

  const codeDeployment = `# deployment.yaml — Manages multiple copies of your app
# If one copy crashes, Kubernetes automatically restarts it!

apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app-deployment
spec:
  replicas: 3               # Run 3 copies of my app at all times
  selector:
    matchLabels:
      app: my-app           # Manage pods with this label
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
        - name: my-app
          image: my-app:1.0 # Your Docker image
          ports:
            - containerPort: 3000
          resources:
            limits:
              memory: "128Mi" # Max memory this container can use
              cpu: "500m"     # Max CPU (500 millicores = 0.5 CPU)`;

  const codeService = `# service.yaml — Gives your app a stable address to reach it
# Pods can come and go, but the Service address never changes!

apiVersion: v1
kind: Service
metadata:
  name: my-app-service
spec:
  selector:
    app: my-app             # Connect to pods with label "app: my-app"
  ports:
    - protocol: TCP
      port: 80              # Port users connect to
      targetPort: 3000      # Port the container listens on
  type: LoadBalancer        # Gives a public IP (on cloud providers)`;

  const codeConfigMap = `# configmap.yaml — Store config settings (NOT secrets)
# Like a settings file, but managed by Kubernetes

apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  APP_ENV: "production"       # Environment name
  APP_URL: "https://myapp.com"
  MAX_CONNECTIONS: "100"

---
# Then use it inside your Deployment:
# env:
#   - name: APP_ENV
#     valueFrom:
#       configMapKeyRef:
#         name: app-config
#         key: APP_ENV`;

  const codeSecret = `# secret.yaml — Store SENSITIVE data (passwords, API keys)
# Values must be base64 encoded — Kubernetes stores them safely

apiVersion: v1
kind: Secret
metadata:
  name: app-secret
type: Opaque
data:
  # echo -n 'mypassword' | base64  →  bXlwYXNzd29yZA==
  DB_PASSWORD: bXlwYXNzd29yZA==
  API_KEY: c3VwZXJzZWNyZXRrZXk=`;

  const codeIngress = `# ingress.yaml — Routes external web traffic to your services
# Like a smart traffic controller for HTTP requests

apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-app-ingress
spec:
  rules:
    - host: myapp.com           # Domain name
      http:
        paths:
          - path: /             # Route "/" to the main app
            pathType: Prefix
            backend:
              service:
                name: my-app-service
                port:
                  number: 80
          - path: /api          # Route "/api" to the API service
            pathType: Prefix
            backend:
              service:
                name: api-service
                port:
                  number: 8080`;

  const codeHpa = `# hpa.yaml — Auto Scaling! Add/remove pods based on traffic
# When traffic spikes, Kubernetes adds more pods automatically!

apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: my-app-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: my-app-deployment
  minReplicas: 2              # Always keep at least 2 pods
  maxReplicas: 10             # Never go above 10 pods
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70  # Scale up when CPU > 70%`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Fira+Code:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .k8-page {
          font-family: 'Inter', sans-serif;
          background: #f0f6ff;
          min-height: 100vh;
          margin-top: 96px;
        }
        .k8-layout { display: flex; position: relative; align-items: flex-start; }

        /* ── FAB ── */
        .k8-fab {
          position: fixed; right: 20px; bottom: 24px;
          z-index: 60; width: 52px; height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: #fff; border: none;
          display: none; align-items: center; justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 24px #2563eb55;
          transition: transform .15s;
        }
        .k8-fab:active { transform: scale(.92); }
        @media (max-width: 1023px) { .k8-fab { display: flex; } }

        /* ── Main ── */
        .k8-main { flex: 1; min-width: 0; padding: 32px 0 80px; }
        .k8-inner { max-width: 870px; margin: 0 auto; padding: 0 24px; }

        /* ── Breadcrumb ── */
        .k8-breadcrumb {
          display: flex; align-items: center; gap: 6px;
          font-size: 13px; color: #94a3b8;
          margin-bottom: 22px; flex-wrap: wrap;
        }
        .k8-breadcrumb-active { color: #2563eb; font-weight: 800; }

        /* ── Nav ── */
        .k8-nav-row {
          display: flex; justify-content: space-between;
          align-items: center; margin-bottom: 30px; gap: 12px;
        }
        .k8-nav-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 20px; border-radius: 8px;
          font-size: 13.5px; font-weight: 700;
          cursor: pointer; transition: all .15s;
          font-family: 'Inter', sans-serif; white-space: nowrap;
        }
        .k8-btn-outline {
          background: #fff; color: #334155;
          border: 1.5px solid #e2e8f0;
          box-shadow: 0 1px 4px #0000000a;
        }
        .k8-btn-outline:hover { background: #eff6ff; border-color: #93c5fd; }
        .k8-btn-filled {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: #fff; border: none;
          box-shadow: 0 3px 12px #2563eb40;
        }
        .k8-btn-filled:hover { opacity: .92; transform: translateY(-1px); }

        /* ── Hero ── */
        .k8-hero {
          background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 55%, #bfdbfe 100%);
          border: 1.5px solid #93c5fd;
          border-radius: 18px;
          padding: 34px 38px;
          margin-bottom: 40px;
          position: relative; overflow: hidden;
        }
        .k8-hero::before {
          content: '';
          position: absolute; top: -70px; right: -70px;
          width: 240px; height: 240px;
          background: radial-gradient(circle, #2563eb18 0%, transparent 70%);
          border-radius: 50%;
        }
        .k8-hero::after {
          content: '';
          position: absolute; bottom: -40px; left: 5%;
          width: 160px; height: 160px;
          background: radial-gradient(circle, #60a5fa14 0%, transparent 70%);
          border-radius: 50%;
        }
        .k8-hero-version {
          position: absolute; top: 28px; right: 32px;
          background: #fff; border: 1.5px solid #93c5fd;
          border-radius: 10px; padding: 7px 16px;
          font-size: 12px; font-weight: 800; color: #2563eb;
        }
        @media (max-width: 600px) { .k8-hero-version { display: none; } }
        .k8-hero-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: #2563eb; color: #fff;
          font-size: 11px; font-weight: 800;
          letter-spacing: .07em; text-transform: uppercase;
          padding: 4px 14px; border-radius: 20px; margin-bottom: 14px;
        }
        .k8-hero h1 {
          font-size: clamp(26px, 5vw, 38px);
          font-weight: 900; color: #1e3a8a;
          line-height: 1.2; margin-bottom: 14px;
        }
        .k8-hero p {
          color: #1d4ed8; font-size: 15.5px;
          line-height: 1.8; max-width: 640px;
        }
        .k8-hero-logo {
          position: absolute; bottom: 12px; right: 32px;
          font-size: 80px; opacity: .12; user-select: none;
        }
        @media (max-width: 600px) { .k8-hero-logo { display: none; } }

        /* ── Section ── */
        .k8-section { margin-bottom: 44px; }
        .k8-section-title {
          display: flex; align-items: center; gap: 10px;
          font-size: 21px; font-weight: 900;
          color: #0f172a; margin-bottom: 8px;
        }
        .k8-section-bar {
          width: 4px; height: 26px;
          background: linear-gradient(180deg, #2563eb, #60a5fa);
          border-radius: 4px; flex-shrink: 0;
        }
        .k8-section-subtitle {
          color: #475569; font-size: 14.5px;
          line-height: 1.75; margin-bottom: 14px;
        }

        /* ── Features ── */
        .k8-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(158px, 1fr));
          gap: 14px;
        }
        .k8-feature-card {
          background: #fff; border: 1.5px solid #dbeafe;
          border-radius: 14px; padding: 18px;
          box-shadow: 0 2px 8px #2563eb08;
          transition: transform .2s, box-shadow .2s, border-color .2s;
          cursor: default;
        }
        .k8-feature-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 28px #2563eb14;
          border-color: #93c5fd;
        }
        .k8-feature-icon { color: #2563eb; margin-bottom: 10px; }
        .k8-feature-title { font-weight: 800; color: #0f172a; font-size: 14px; margin-bottom: 5px; }
        .k8-feature-desc { color: #64748b; font-size: 13px; line-height: 1.5; }

        /* ── Prose Card ── */
        .k8-prose-card {
          background: #fff; border: 1.5px solid #dbeafe;
          border-radius: 14px; padding: 22px 28px;
          font-size: 15px; color: #334155;
          line-height: 1.85; box-shadow: 0 2px 8px #2563eb08;
        }
        .k8-prose-card p { margin-bottom: 14px; }
        .k8-prose-card p:last-child { margin-bottom: 0; }
        .k8-prose-card strong { color: #1e3a8a; }

        /* ── Code Block ── */
        .k8-code-block {
          border-radius: 14px; overflow: hidden;
          border: 1.5px solid #e2e8f0;
          box-shadow: 0 4px 24px #0000000d;
          margin-top: 14px;
        }
        .k8-code-top {
          background: #0c1524;
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
        }
        .k8-dots-row { display: flex; align-items: center; gap: 7px; }
        .k8-dot { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
        .k8-red    { background: #ff5f57; }
        .k8-yellow { background: #febc2e; }
        .k8-green  { background: #28c840; }
        .k8-filename {
          margin-left: 10px; color: #93c5fd;
          font-size: 12px; font-family: 'Fira Code', monospace;
        }
        .k8-lang-pill {
          margin-left: 6px;
          background: #2563eb22; color: #93c5fd;
          font-size: 10.5px; font-family: 'Fira Code', monospace;
          padding: 2px 8px; border-radius: 4px;
          font-weight: 700; letter-spacing: .04em;
        }
        .k8-copy-btn {
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 6px; padding: 4px 11px;
          color: #94a3b8; cursor: pointer;
          font-size: 12px; display: flex; align-items: center; gap: 5px;
          transition: all .15s; font-family: 'Inter', sans-serif;
        }
        .k8-copy-btn:hover { background: rgba(255,255,255,.16); color: #fff; }
        .k8-copy-btn.k8-copied { background: #16a34a22; border-color: #16a34a55; color: #4ade80; }
        .k8-code-body {
          background: #0d1117;
          padding: 20px 24px; overflow-x: auto;
        }
        .k8-code-body pre {
          font-family: 'Fira Code', monospace;
          font-size: 13.5px; line-height: 1.8;
          color: #d4d4d4; margin: 0;
        }
        .k8-code-footer {
          background: #f0f6ff; border-top: 1.5px solid #dbeafe;
          padding: 10px 16px; display: flex; justify-content: flex-end;
        }
        .k8-run-btn {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: #fff; border: none; border-radius: 7px;
          padding: 7px 18px; font-weight: 700; font-size: 13px;
          cursor: pointer; display: flex; align-items: center; gap: 6px;
          font-family: 'Inter', sans-serif;
          box-shadow: 0 2px 8px #2563eb40;
          transition: opacity .15s, transform .15s;
        }
        .k8-run-btn:hover { opacity: .9; transform: translateY(-1px); }

        /* ── Terminal ── */
        .k8-terminal {
          border-radius: 14px; overflow: hidden;
          border: 1.5px solid #e2e8f0;
          box-shadow: 0 4px 24px #0000000d;
          margin-top: 14px;
        }
        .k8-terminal-top {
          background: #0c1524;
          display: flex; align-items: center; gap: 7px;
          padding: 10px 16px;
        }
        .k8-terminal-label {
          margin-left: 8px; color: #60a5fa;
          font-size: 12px; font-family: 'Fira Code', monospace;
        }
        .k8-terminal-body {
          background: #0a0f1a; padding: 18px 24px;
          font-family: 'Fira Code', monospace;
          font-size: 13.5px; line-height: 2;
        }
        .k8-terminal-line { display: flex; align-items: baseline; flex-wrap: wrap; }
        .k8-t-prompt { color: #60a5fa; margin-right: 6px; user-select: none; flex-shrink: 0; }
        .k8-t-cmd { color: #e2e8f0; }
        .k8-t-comment { color: #6A9955; font-style: italic; }
        .k8-t-output { color: #94a3b8; padding-left: 16px; font-size: 13px; }

        /* ── Tip Box ── */
        .k8-tip {
          display: flex; gap: 12px; align-items: flex-start;
          background: #fffbeb; border: 1.5px solid #fde68a;
          border-radius: 12px; padding: 14px 18px;
          margin-top: 14px;
        }
        .k8-tip-body { font-size: 14px; color: #78350f; line-height: 1.7; }
        .k8-tip-body strong { color: #92400e; }
        .k8-tip-body code {
          background: #fef9c3; color: #92400e;
          font-family: 'Fira Code', monospace;
          font-size: 12.5px; padding: 1px 6px; border-radius: 4px;
        }

        /* ── Meaning Box ── */
        .k8-meaning {
          display: flex; gap: 10px; align-items: flex-start;
          background: #eff6ff; border: 1.5px solid #bfdbfe;
          border-radius: 10px; padding: 12px 16px;
          margin-top: 10px; font-size: 13.5px;
        }
        .k8-meaning-term { font-weight: 800; color: #1d4ed8; }
        .k8-meaning-text { color: #1e3a8a; line-height: 1.6; }

        /* ── Architecture Diagram ── */
        .k8-arch {
          background: #fff; border: 1.5px solid #dbeafe;
          border-radius: 16px; padding: 24px;
          box-shadow: 0 2px 8px #2563eb08;
          margin-top: 14px;
        }
        .k8-arch-title {
          font-weight: 800; font-size: 13px; color: #64748b;
          text-transform: uppercase; letter-spacing: .06em;
          margin-bottom: 16px; text-align: center;
        }
        .k8-arch-row {
          display: flex; gap: 10px; justify-content: center;
          flex-wrap: wrap; margin-bottom: 10px;
        }
        .k8-arch-box {
          border-radius: 10px; padding: 12px 16px;
          text-align: center; font-size: 13px; font-weight: 700;
          min-width: 110px; flex: 1; max-width: 160px;
        }
        .k8-arch-control {
          background: linear-gradient(135deg, #1e3a8a, #1d4ed8);
          color: #fff; border: none;
        }
        .k8-arch-node {
          background: linear-gradient(135deg, #eff6ff, #dbeafe);
          color: #1d4ed8; border: 1.5px solid #93c5fd;
        }
        .k8-arch-pod {
          background: linear-gradient(135deg, #f0fdf4, #dcfce7);
          color: #15803d; border: 1.5px solid #86efac;
          font-size: 12px; font-weight: 600;
          min-width: 80px; max-width: 120px;
        }
        .k8-arch-label {
          font-size: 10px; font-weight: 600;
          opacity: .75; margin-top: 3px; display: block;
        }
        .k8-arch-arrow {
          text-align: center; color: #93c5fd;
          font-size: 20px; margin: 4px 0;
        }
        .k8-arch-divider {
          border: none; border-top: 1.5px dashed #bfdbfe;
          margin: 10px 0;
        }

        /* ── Object Cards (Pod, Deployment etc) ── */
        .k8-objects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 14px; margin-top: 14px;
        }
        .k8-object-card {
          background: #fff; border-radius: 14px;
          padding: 18px; border: 1.5px solid #e2e8f0;
          box-shadow: 0 2px 8px #0000000a;
          transition: transform .2s, border-color .2s;
        }
        .k8-object-card:hover { transform: translateY(-2px); border-color: #93c5fd; }
        .k8-object-emoji { font-size: 26px; margin-bottom: 8px; }
        .k8-object-name {
          font-weight: 800; font-size: 14.5px; color: #0f172a;
          margin-bottom: 4px;
        }
        .k8-object-tag {
          display: inline-block;
          background: #eff6ff; color: #2563eb;
          font-size: 11px; font-weight: 700;
          padding: 2px 8px; border-radius: 5px; margin-bottom: 8px;
        }
        .k8-object-desc { font-size: 13px; color: #64748b; line-height: 1.55; }

        /* ── kubectl cards ── */
        .k8-kubectl-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 12px; margin-top: 14px;
        }
        .k8-kubectl-card {
          background: #0c1524; border-radius: 12px;
          padding: 16px 18px;
          border: 1.5px solid #1e3a8a;
        }
        .k8-kubectl-cmd {
          font-family: 'Fira Code', monospace;
          font-size: 12.5px; color: #60a5fa;
          margin-bottom: 6px; font-weight: 600;
          word-break: break-all;
        }
        .k8-kubectl-desc { font-size: 12.5px; color: #94a3b8; line-height: 1.5; }

        /* ── Comparison Table ── */
        .k8-table-wrap {
          overflow-x: auto; border-radius: 14px;
          border: 1.5px solid #dbeafe;
          box-shadow: 0 2px 8px #2563eb08;
        }
        .k8-table { width: 100%; border-collapse: collapse; background: #fff; font-size: 14px; }
        .k8-table th {
          background: #1e3a8a; color: #fff;
          padding: 13px 18px; text-align: left;
          font-weight: 800; font-size: 13px;
        }
        .k8-table td {
          padding: 12px 18px;
          border-bottom: 1px solid #eff6ff;
          color: #334155; vertical-align: top; line-height: 1.6;
        }
        .k8-table tr:last-child td { border-bottom: none; }
        .k8-table tr:nth-child(even) td { background: #f8fbff; }
        .k8-badge {
          display: inline-block; border-radius: 5px;
          padding: 2px 9px; font-size: 12px; font-weight: 700;
        }
        .k8-badge-blue   { background: #dbeafe; color: #1d4ed8; }
        .k8-badge-green  { background: #dcfce7; color: #15803d; }
        .k8-badge-gray   { background: #f1f5f9; color: #475569; }
        .k8-badge-orange { background: #ffedd5; color: #c2410c; }

        /* ── Install Steps ── */
        .k8-steps { display: flex; flex-direction: column; }
        .k8-step {
          display: flex; gap: 16px;
          padding-bottom: 22px; position: relative;
        }
        .k8-step:not(:last-child)::before {
          content: ''; position: absolute;
          left: 17px; top: 36px; width: 2px; bottom: 0;
          background: #bfdbfe;
        }
        .k8-step-num {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #2563eb, #60a5fa);
          color: #fff; display: flex; align-items: center; justify-content: center;
          font-weight: 800; font-size: 14px; flex-shrink: 0;
          box-shadow: 0 3px 10px #2563eb44;
        }
        .k8-step-content { flex: 1; padding-top: 6px; }
        .k8-step-title { font-weight: 800; color: #0f172a; font-size: 15px; margin-bottom: 4px; }
        .k8-step-desc { color: #64748b; font-size: 14px; line-height: 1.6; }
        .k8-step-cmd {
          display: inline-block;
          background: #0c1524; color: #93c5fd;
          font-family: 'Fira Code', monospace; font-size: 12.5px;
          padding: 4px 12px; border-radius: 6px; margin-top: 8px;
        }

        /* ── Note / Did You Know ── */
        .k8-note {
          background: linear-gradient(135deg, #fefce8, #fef9c3);
          border: 1.5px solid #fde68a;
          border-radius: 14px; padding: 20px 24px;
        }
        .k8-note-title {
          display: flex; align-items: center; gap: 8px;
          font-weight: 800; font-size: 15px;
          color: #78350f; margin-bottom: 12px;
        }
        .k8-note ul { padding-left: 20px; color: #92400e; font-size: 14px; line-height: 2.3; }
        .k8-note li strong { color: #78350f; }

        /* ── Bottom Cards ── */
        .k8-cards-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 18px; margin-top: 14px;
        }
        @media (max-width: 560px) { .k8-cards-grid { grid-template-columns: 1fr; } }
        .k8-card-dark {
          background: linear-gradient(135deg, #0c1524, #1e3a8a);
          border-radius: 16px; padding: 26px;
          box-shadow: 0 4px 24px #0c152430;
          transition: transform .2s, box-shadow .2s;
        }
        .k8-card-dark:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #0c152444; }
        .k8-card-light {
          background: linear-gradient(135deg, #eff6ff, #dbeafe);
          border: 1.5px solid #93c5fd;
          border-radius: 16px; padding: 26px;
          box-shadow: 0 4px 20px #2563eb10;
          transition: transform .2s, box-shadow .2s;
        }
        .k8-card-light:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #2563eb22; }
        .k8-card-emoji { font-size: 28px; margin-bottom: 10px; }
        .k8-card-title-dark  { font-weight: 900; color: #fff; font-size: 16px; margin-bottom: 8px; }
        .k8-card-title-light { font-weight: 900; color: #1e3a8a; font-size: 16px; margin-bottom: 8px; }
        .k8-card-desc-dark   { color: #93c5fd; font-size: 13.5px; line-height: 1.55; margin-bottom: 18px; }
        .k8-card-desc-light  { color: #1d4ed8; font-size: 13.5px; line-height: 1.55; margin-bottom: 18px; }
        .k8-card-btn {
          border: none; border-radius: 8px; padding: 9px 20px;
          font-weight: 700; font-size: 13px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'Inter', sans-serif; transition: opacity .15s;
        }
        .k8-card-btn:hover { opacity: .88; }
        .k8-btn-white { background: #fff; color: #1e3a8a; }
        .k8-btn-blue  { background: #2563eb; color: #fff; }

        /* ── Divider ── */
        .k8-divider {
          border: none; border-top: 1.5px dashed #bfdbfe;
          margin: 8px 0 40px;
        }

        .k8-inline-code {
          background: #eff6ff; color: #1d4ed8;
          font-family: 'Fira Code', monospace;
          font-size: 13px; padding: 2px 7px; border-radius: 5px;
        }
      `}</style>

      <div className="k8-page">
        <div className="k8-layout">

          {/* ── Sidebar ─────────────────────────────────────────────────── */}
          <Sidebar
            sections={sidebarSections}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            activeItem={activeItem}
            onItemClick={(item) => setActiveItem(item)}
            title="Kubernetes Tutorial"
            icon={<Server className="w-5 h-5" />}
            accentBgClass="bg-[#2563eb]"
          />

          {/* ── Mobile FAB ──────────────────────────────────────────────── */}
          <button className="k8-fab left-0 top-14" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* ── Main ────────────────────────────────────────────────────── */}
          <main className="k8-main">
            <div className="k8-inner">

              {/* Breadcrumb */}
              <nav className="k8-breadcrumb">
                <Home size={14} />
                <ChevronRight size={13} />
                <span>Kubernetes</span>
                <ChevronRight size={13} />
                <span className="k8-breadcrumb-active">Introduction</span>
              </nav>

              {/* Nav */}
              <div className="k8-nav-row">
                <button className="k8-nav-btn k8-btn-outline"><ChevronLeft size={15} /> Kubernetes HOME</button>
                <button className="k8-nav-btn k8-btn-filled">Next <ChevronRight size={15} /></button>
              </div>

              {/* ── Hero ──────────────────────────────────────────────── */}
              <div className="k8-hero">
                <span className="k8-hero-version">Kubernetes v1.30</span>
                <div className="k8-hero-badge"><BookOpen size={12} /> Beginner Friendly</div>
                <h1>Kubernetes Introduction</h1>
                <p>
                  Kubernetes (also called <strong>K8s</strong>) is a free, open-source system that
                  <strong> automatically manages your apps running in containers</strong>. It handles
                  starting, stopping, scaling, and healing your apps — so you don't have to do it manually!
                </p>
                <div className="k8-hero-logo">⎈</div>
              </div>

              {/* ── What is Kubernetes ────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  Wait… What exactly IS Kubernetes?
                </h2>
                <p className="k8-section-subtitle">Don't worry — let's break it down in simple words 👇</p>
                <div className="k8-prose-card">
                  <p>
                    Imagine your app is packed inside a <strong>Docker container</strong> — like a box that
                    has your app + everything it needs to run. Now imagine you need to run
                    <strong> 100 copies</strong> of that box across 10 different computers. How do you manage them all?
                    How do you restart a crashed one? How do you add more when traffic spikes?
                  </p>
                  <p>
                    That's exactly what <strong>Kubernetes does</strong>. It's like a <strong>robot manager
                    for your containers</strong>. You just tell it <em>"I want 10 copies of my app always
                    running"</em> — and Kubernetes makes sure that's always true. If one crashes, it
                    automatically starts a new one. If traffic spikes, it adds more. If traffic drops, it removes extras.
                  </p>
                  <p>
                    Kubernetes was created by <strong>Google</strong> in 2014, based on their internal
                    system called "Borg" that managed billions of containers. It was donated to the
                    <strong> Cloud Native Computing Foundation (CNCF)</strong> and is now the industry standard
                    for running apps at scale.
                  </p>
                </div>
                <TipBox>
                  <strong>🎯 Simple Analogy:</strong> Kubernetes is like an <strong>airport control tower</strong>.
                  The planes (containers) just fly — but the control tower (Kubernetes) manages <em>which runway
                  to use, when to land, when to take off, and redirects traffic if something goes wrong</em>. ✈️
                </TipBox>
                <WhatDoesItMean
                  term="K8s"
                  meaning='K8s is just a shorthand for "Kubernetes" — there are 8 letters between the K and the s, so developers write K8s to save time. Same app, shorter name!'
                />
              </section>

              <hr className="k8-divider" />

              {/* ── Why Kubernetes ────────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  Why Do You Need Kubernetes?
                </h2>
                <div className="k8-features-grid">
                  <FeatureCard icon={<RefreshCw size={20} />}  title="Self-Healing"        desc="Crashed container? K8s restarts it automatically. Zero manual work!" />
                  <FeatureCard icon={<Zap size={20} />}        title="Auto Scaling"        desc="Traffic spike? K8s adds more pods. Traffic drops? Removes extras." />
                  <FeatureCard icon={<Globe size={20} />}      title="Load Balancing"      desc="Splits traffic evenly across all your app copies automatically" />
                  <FeatureCard icon={<Package size={20} />}    title="Zero Downtime Deploy" desc="Updates your app without users ever seeing an error page" />
                  <FeatureCard icon={<Shield size={20} />}     title="Secret Management"   desc="Stores passwords and API keys safely — separate from your code" />
                  <FeatureCard icon={<Layers size={20} />}     title="Multi-Cloud"         desc="Run on AWS, GCP, Azure, or your own servers — same commands!" />
                  <FeatureCard icon={<Activity size={20} />}   title="Health Checks"       desc="Continuously monitors your app and replaces unhealthy instances" />
                  <FeatureCard icon={<Cloud size={20} />}      title="Google-Backed"       desc="Battle-tested by Google running billions of containers daily" />
                </div>
              </section>

              <hr className="k8-divider" />

              {/* ── Architecture ──────────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  How Kubernetes is Organized (Architecture)
                </h2>
                <p className="k8-section-subtitle">
                  A Kubernetes setup is called a <strong>Cluster</strong>. Every cluster has two main parts —
                  a <strong>Control Plane</strong> (the brain) and <strong>Worker Nodes</strong> (the muscle):
                </p>

                <div className="k8-arch">
                  <div className="k8-arch-title">☸ Kubernetes Cluster</div>

                  {/* Control Plane */}
                  <div className="k8-arch-row">
                    <div className="k8-arch-box k8-arch-control" style={{ maxWidth: 420, width: "100%" }}>
                      🧠 Control Plane (Master Node)
                      <span className="k8-arch-label">API Server · Scheduler · etcd · Controller Manager</span>
                    </div>
                  </div>

                  <div className="k8-arch-arrow">↓ &nbsp; gives instructions to &nbsp; ↓</div>

                  {/* Worker Nodes */}
                  <div className="k8-arch-row">
                    {["Worker Node 1", "Worker Node 2", "Worker Node 3"].map((n) => (
                      <div key={n} className="k8-arch-box k8-arch-node">
                        🖥️ {n}
                        <span className="k8-arch-label">kubelet · kube-proxy · Container Runtime</span>
                      </div>
                    ))}
                  </div>

                  <div className="k8-arch-arrow">↓ &nbsp; runs &nbsp; ↓</div>

                  {/* Pods */}
                  <div className="k8-arch-row">
                    {["Pod (App)", "Pod (App)", "Pod (DB)", "Pod (API)", "Pod (App)"].map((p, i) => (
                      <div key={i} className="k8-arch-box k8-arch-pod">
                        📦 {p}
                      </div>
                    ))}
                  </div>
                </div>

                <WhatDoesItMean
                  term="Control Plane"
                  meaning="The brain of Kubernetes. It decides where to run pods, watches for failures, and keeps the desired state. You don't usually run your app here — it just manages everything."
                />
                <WhatDoesItMean
                  term="Worker Node"
                  meaning="A machine (real or virtual) where your actual app containers run. One cluster can have many worker nodes — more nodes = more capacity."
                />
              </section>

              <hr className="k8-divider" />

              {/* ── Core Objects ──────────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  Core Kubernetes Objects — The Building Blocks
                </h2>
                <p className="k8-section-subtitle">
                  Everything in Kubernetes is an <strong>object</strong> — you describe what you want,
                  and Kubernetes makes it happen. Here are the main ones you'll use every day:
                </p>
                <div className="k8-objects-grid">
                  {[
                    { emoji: "📦", name: "Pod",           tag: "Smallest Unit",   desc: "One or more containers running together. Like one instance of your app." },
                    { emoji: "🚀", name: "Deployment",    tag: "Manages Pods",    desc: "Keeps N copies of your pod running. If one dies, it creates a new one." },
                    { emoji: "🌐", name: "Service",       tag: "Networking",      desc: "Gives your pods a stable address so other apps can find and talk to them." },
                    { emoji: "🔀", name: "Ingress",       tag: "HTTP Routing",    desc: "Routes web traffic from the internet to the right Service based on URL." },
                    { emoji: "⚙️", name: "ConfigMap",     tag: "Configuration",   desc: "Stores non-secret config data (env vars, settings) separate from your code." },
                    { emoji: "🔐", name: "Secret",        tag: "Sensitive Data",  desc: "Stores passwords, API keys, tokens — encrypted and safely managed." },
                    { emoji: "💾", name: "PersistentVolume", tag: "Storage",      desc: "Disk storage that survives even if a pod is deleted. Used for databases." },
                    { emoji: "📊", name: "HPA",           tag: "Auto Scaling",    desc: "Automatically adds or removes pods based on CPU/memory usage." },
                  ].map((obj) => (
                    <div key={obj.name} className="k8-object-card">
                      <div className="k8-object-emoji">{obj.emoji}</div>
                      <div className="k8-object-name">{obj.name}</div>
                      <div className="k8-object-tag">{obj.tag}</div>
                      <div className="k8-object-desc">{obj.desc}</div>
                    </div>
                  ))}
                </div>
              </section>

              <hr className="k8-divider" />

              {/* ── Pod YAML ──────────────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  Your First Pod — The Smallest Unit
                </h2>
                <p className="k8-section-subtitle">
                  In Kubernetes, you describe what you want using <strong>YAML files</strong>.
                  Kubernetes reads the file and makes it happen. Here's a simple Pod:
                </p>
                <CodeBlock code={codePod} language="yaml" filename="pod.yaml" showTryIt highlighter="yaml" />
                <TerminalBlock
                  title="Apply the Pod"
                  lines={[
                    "kubectl apply -f pod.yaml",
                    "# pod/my-first-pod created",
                    "kubectl get pods",
                    ">>>NAME              READY   STATUS    RESTARTS   AGE",
                    ">>>my-first-pod   1/1     Running   0          10s",
                  ]}
                />
                <WhatDoesItMean
                  term="kubectl apply -f pod.yaml"
                  meaning='kubectl is the command-line tool for talking to Kubernetes. "apply -f" means "read this file and create/update whatever is described in it". Kubernetes then does the rest!'
                />
              </section>

              {/* ── Deployment YAML ───────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  Deployments — Keep Your App Always Running
                </h2>
                <p className="k8-section-subtitle">
                  You almost never create Pods directly. Instead, you create a <strong>Deployment</strong>
                  — it manages pods for you, keeps 3 copies running, and restarts crashed ones automatically:
                </p>
                <CodeBlock code={codeDeployment} language="yaml" filename="deployment.yaml" showTryIt highlighter="yaml" />
                <TipBox>
                  <strong>replicas: 3</strong> means Kubernetes will <em>always</em> keep exactly 3 copies
                  running. Kill one manually? K8s starts a new one within seconds.
                  It's like having an <strong>immortal app</strong>! 🔄
                </TipBox>
              </section>

              <hr className="k8-divider" />

              {/* ── Service YAML ──────────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  Services — Give Your App a Stable Address
                </h2>
                <p className="k8-section-subtitle">
                  Pods come and go — their IP addresses change every time. A <strong>Service</strong>
                  gives a <em>stable, permanent address</em> that always routes to your running pods.
                  Think of it as a phone number that never changes even when the person moves house:
                </p>
                <CodeBlock code={codeService} language="yaml" filename="service.yaml" highlighter="yaml" />
                <WhatDoesItMean
                  term="type: LoadBalancer"
                  meaning='This tells Kubernetes to create a public IP address (on cloud providers like AWS/GCP/Azure) so users on the internet can reach your app. For local dev, use "type: ClusterIP" instead.'
                />
              </section>

              <hr className="k8-divider" />

              {/* ── ConfigMap & Secret ────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  ConfigMaps & Secrets — Store Your Settings Safely
                </h2>
                <p className="k8-section-subtitle">
                  Never hardcode settings or passwords inside your Docker image.
                  Use <strong>ConfigMaps</strong> for normal settings and <strong>Secrets</strong> for
                  sensitive data — Kubernetes injects them into your containers at runtime:
                </p>
                <CodeBlock code={codeConfigMap} language="yaml" filename="configmap.yaml" highlighter="yaml" />
                <CodeBlock code={codeSecret} language="yaml" filename="secret.yaml" highlighter="yaml" />
                <TipBox>
                  <strong>Why separate config from code?</strong> Your Docker image should be the same
                  in dev, staging, and production. Only the <em>config values change</em> between environments.
                  ConfigMaps and Secrets let you do exactly that — same image, different config! 🎯
                </TipBox>
              </section>

              <hr className="k8-divider" />

              {/* ── Ingress ───────────────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  Ingress — Smart HTTP Traffic Routing
                </h2>
                <p className="k8-section-subtitle">
                  When you have multiple services, <strong>Ingress</strong> acts like a smart reverse proxy.
                  It routes different URLs to different services — all through one entry point:
                </p>
                <CodeBlock code={codeIngress} language="yaml" filename="ingress.yaml" highlighter="yaml" />
                <WhatDoesItMean
                  term="Ingress"
                  meaning="Ingress is like a hotel front desk. One entrance (one IP), but it directs different guests to different floors. myapp.com → main app. myapp.com/api → API service. All managed in one YAML file."
                />
              </section>

              <hr className="k8-divider" />

              {/* ── HPA ───────────────────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  Auto Scaling — Handle Traffic Spikes Automatically
                </h2>
                <p className="k8-section-subtitle">
                  The <strong>Horizontal Pod Autoscaler (HPA)</strong> watches your app's CPU/memory usage
                  and automatically adds or removes pods. No manual intervention needed — ever:
                </p>
                <CodeBlock code={codeHpa} language="yaml" filename="hpa.yaml" highlighter="yaml" />
                <TipBox>
                  <strong>Real world scenario:</strong> Your app normally runs 2 pods. Black Friday happens — traffic goes up 10x.
                  HPA automatically scales to 10 pods in seconds. After Black Friday, it scales back down to 2.
                  <strong> You pay only for what you use!</strong> 💰
                </TipBox>
              </section>

              <hr className="k8-divider" />

              {/* ── kubectl Commands ──────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  kubectl — Your Command-Line Remote Control ⌨️
                </h2>
                <p className="k8-section-subtitle">
                  <strong>kubectl</strong> (pronounced "kube-control" or "kube-cuttle") is the tool you
                  use to talk to your Kubernetes cluster from the terminal. Here are the commands you'll use every day:
                </p>
                <div className="k8-kubectl-grid">
                  <KubectlCard cmd="kubectl get pods"                       desc="List all running pods" />
                  <KubectlCard cmd="kubectl get pods -o wide"               desc="List pods with extra info (IPs, nodes)" />
                  <KubectlCard cmd="kubectl get deployments"                desc="List all deployments" />
                  <KubectlCard cmd="kubectl get services"                   desc="List all services" />
                  <KubectlCard cmd="kubectl apply -f file.yaml"             desc="Create or update from a YAML file" />
                  <KubectlCard cmd="kubectl delete -f file.yaml"            desc="Delete everything in a YAML file" />
                  <KubectlCard cmd="kubectl describe pod my-pod"            desc="Show detailed info about a pod" />
                  <KubectlCard cmd="kubectl logs my-pod"                    desc="See the console output of a pod" />
                  <KubectlCard cmd="kubectl logs -f my-pod"                 desc="Stream live logs from a pod" />
                  <KubectlCard cmd="kubectl exec -it my-pod -- /bin/sh"     desc="SSH into a running pod's shell" />
                  <KubectlCard cmd="kubectl scale deployment my-app --replicas=5" desc="Change number of running replicas" />
                  <KubectlCard cmd="kubectl rollout status deployment/my-app" desc="Watch a rolling update in progress" />
                </div>
                <WhatDoesItMean
                  term="kubectl"
                  meaning="Short for 'Kubernetes Control'. It's a CLI tool that sends commands to your cluster's API Server. Every kubectl command talks to the Control Plane, which then makes it happen."
                />
              </section>

              <hr className="k8-divider" />

              {/* ── K8s vs Docker ─────────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  Kubernetes vs Docker — What's the Difference?
                </h2>
                <p className="k8-section-subtitle">
                  Many beginners confuse these two. Here's a simple table to clear things up once and for all:
                </p>
                <div className="k8-table-wrap">
                  <table className="k8-table">
                    <thead>
                      <tr>
                        <th>Topic</th>
                        <th>Docker 🐳</th>
                        <th>Kubernetes ⎈</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>What it does</strong></td>
                        <td>Packages your app into a container</td>
                        <td>Manages and runs those containers at scale</td>
                      </tr>
                      <tr>
                        <td><strong>Analogy</strong></td>
                        <td>A shipping container (box)</td>
                        <td>The entire cargo ship + crew managing the boxes</td>
                      </tr>
                      <tr>
                        <td><strong>Works alone?</strong></td>
                        <td><span className="k8-badge k8-badge-green">✅ Yes</span></td>
                        <td><span className="k8-badge k8-badge-orange">Needs Docker (or other runtime)</span></td>
                      </tr>
                      <tr>
                        <td><strong>Self-healing</strong></td>
                        <td><span className="k8-badge k8-badge-gray">❌ No</span></td>
                        <td><span className="k8-badge k8-badge-green">✅ Yes — auto restart</span></td>
                      </tr>
                      <tr>
                        <td><strong>Auto scaling</strong></td>
                        <td><span className="k8-badge k8-badge-gray">❌ Manual</span></td>
                        <td><span className="k8-badge k8-badge-green">✅ Built-in HPA</span></td>
                      </tr>
                      <tr>
                        <td><strong>Load balancing</strong></td>
                        <td><span className="k8-badge k8-badge-gray">❌ Basic</span></td>
                        <td><span className="k8-badge k8-badge-green">✅ Built-in</span></td>
                      </tr>
                      <tr>
                        <td><strong>Best for</strong></td>
                        <td>Local development, single server</td>
                        <td>Production, multi-server, large scale</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <TipBox>
                  <strong>Short answer:</strong> Docker and Kubernetes are friends, not competitors!
                  You use Docker to <em>build</em> the container image, and Kubernetes to <em>run and manage</em> it.
                  They work together. Start with Docker → graduate to Kubernetes 🚀
                </TipBox>
              </section>

              <hr className="k8-divider" />

              {/* ── Install Steps ─────────────────────────────────────── */}
              <section className="k8-section">
                <h2 className="k8-section-title">
                  <span className="k8-section-bar" />
                  Try Kubernetes Locally — 5 Easy Steps
                </h2>
                <p className="k8-section-subtitle">
                  Use <strong>Minikube</strong> — it runs a tiny Kubernetes cluster right on your laptop!
                  Perfect for learning without needing a cloud account:
                </p>
                <div className="k8-steps">
                  <Step
                    num={1}
                    title="Install Docker"
                    desc="Kubernetes needs a container runtime. Docker is the most popular one. Download Docker Desktop from docker.com — it's free!"
                    cmd="docker --version"
                  />
                  <Step
                    num={2}
                    title="Install Minikube"
                    desc="Minikube runs a real Kubernetes cluster on your laptop. Download from minikube.sigs.k8s.io for your OS (Windows, Mac, Linux)."
                    cmd="minikube version"
                  />
                  <Step
                    num={3}
                    title="Install kubectl"
                    desc="kubectl is the command-line tool to talk to Kubernetes. On Mac: brew install kubectl. On Windows: choco install kubernetes-cli."
                    cmd="kubectl version --client"
                  />
                  <Step
                    num={4}
                    title="Start Your Cluster"
                    desc="This starts a mini Kubernetes cluster on your machine. First time takes 2–3 minutes to download. Be patient!"
                    cmd="minikube start"
                  />
                  <Step
                    num={5}
                    title="Deploy Your First App"
                    desc="This deploys nginx (a web server) to your local cluster. Then check that it's running!"
                    cmd="kubectl create deployment hello --image=nginx"
                  />
                </div>
                <TerminalBlock
                  title="Full Quickstart — Copy & Paste!"
                  lines={[
                    "minikube start",
                    "# ✅ Kubernetes cluster started!",
                    "kubectl create deployment hello --image=nginx",
                    "# deployment.apps/hello created",
                    "kubectl get pods",
                    ">>>NAME                     READY   STATUS    RESTARTS   AGE",
                    ">>>hello-5c898d8dfd-xz9m7   1/1     Running   0          15s",
                    "kubectl expose deployment hello --port=80 --type=NodePort",
                    "minikube service hello",
                    "# 🎉 Opens your app in the browser!",
                  ]}
                />
              </section>

              <hr className="k8-divider" />

              {/* ── Did You Know ──────────────────────────────────────── */}
              <section className="k8-section">
                <div className="k8-note">
                  <div className="k8-note-title">
                    <CheckCircle size={17} color="#d97706" /> Cool Facts About Kubernetes
                  </div>
                  <ul>
                    <li>The name <strong>"Kubernetes"</strong> comes from Greek — it means <em>"helmsman"</em> or <em>"pilot"</em> of a ship ⚓</li>
                    <li><strong>K8s</strong> is the shorthand — 8 letters between K and s in "Kubernetes"</li>
                    <li>Google runs over <strong>2 billion containers per week</strong> using the technology Kubernetes is based on</li>
                    <li>Kubernetes has over <strong>100,000 stars on GitHub</strong> — one of the most starred projects ever</li>
                    <li><strong>92% of companies</strong> using containers in production use Kubernetes (CNCF Survey 2023)</li>
                    <li>The Kubernetes logo is a <strong>ship's helm (steering wheel)</strong> with 7 spokes — called the "seven of nine" reference</li>
                    <li>Major cloud providers all offer <strong>managed Kubernetes</strong>: AWS EKS, Google GKE, Azure AKS</li>
                  </ul>
                </div>
              </section>

              {/* ── Bottom Nav ────────────────────────────────────────── */}
              <div className="k8-nav-row" style={{ marginBottom: 40 }}>
                <button className="k8-nav-btn k8-btn-outline"><ChevronLeft size={15} /> Kubernetes HOME</button>
                <button className="k8-nav-btn k8-btn-filled">Next <ChevronRight size={15} /></button>
              </div>

              {/* ── Bottom Cards ──────────────────────────────────────── */}
              <div className="k8-cards-grid">
                <div className="k8-card-dark">
                  <div className="k8-card-emoji">🛠️</div>
                  <div className="k8-card-title-dark">Practice Kubernetes</div>
                  <div className="k8-card-desc-dark">Deploy a real multi-service app on Minikube step by step</div>
                  <button className="k8-card-btn k8-btn-white">
                    Start Practice <ArrowRight size={14} />
                  </button>
                </div>
                <div className="k8-card-light">
                  <div className="k8-card-emoji">🎯</div>
                  <div className="k8-card-title-light">K8s Interview Prep</div>
                  <div className="k8-card-desc-light">Pods, Services, RBAC — top questions asked at DevOps interviews</div>
                  <button className="k8-card-btn k8-btn-blue">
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

export default KubernetesIntroPage;