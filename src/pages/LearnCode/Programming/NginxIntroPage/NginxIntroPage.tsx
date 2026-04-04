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
  Server,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#009639"; // Nginx Green
// const ACCENT_DARK = "#007A2E";

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Nginx Tutorial",
    items: [
      "Nginx HOME",
      "Nginx Introduction",
      "Nginx Installation",
      "Nginx Configuration",
      "Nginx Directives",
      "Nginx Locations",
      "Nginx Rewrite Rules",
      "Nginx Reverse Proxy",
      "Nginx Load Balancing",
      "Nginx Caching",
      "Nginx Security",
      "Nginx Logging",
    ],
  },
  {
    title: "Core Concepts",
    items: [
      "Server Blocks",
      "Location Blocks",
      "Variables",
      "Regular Expressions",
      "URL Rewriting",
      "Access Control",
      "Rate Limiting",
      "HTTPS Configuration",
    ],
  },
  {
    title: "Advanced Topics",
    items: [
      "Reverse Proxy Setup",
      "Load Balancing Methods",
      "Content Caching",
      "WebSocket Proxying",
      "gzip Compression",
      "HTTP/2 Configuration",
      "Microservices Routing",
    ],
  },
  {
    title: "References",
    items: [
      "Nginx Directives",
      "Built-in Variables",
      "Module Reference",
      "Error Codes",
      "Performance Tuning",
      "Nginx Plus Features",
      "Nginx Quiz",
      "Nginx Exercises",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeBasicServer = `# Basic Nginx server configuration
server {
    listen 80;
    server_name example.com www.example.com;
    root /var/www/html;
    index index.html index.htm;

    location / {
        try_files $uri $uri/ =404;
    }
}`;

const codeLocationBlocks = `# Location block examples
server {
    listen 80;
    server_name example.com;
    root /var/www/html;

    # Exact match
    location = /contact {
        return 200 "Contact page";
    }

    # Prefix match
    location /images/ {
        alias /var/www/images/;
    }

    # Regex match (case sensitive)
    location ~ \\.php$ {
        fastcgi_pass unix:/var/run/php/php7.4-fpm.sock;
        include fastcgi_params;
    }

    # Regex match (case insensitive)
    location ~* \\.(jpg|jpeg|png|gif|ico)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }

    # Preferential match
    location ^~ /static/ {
        root /var/www/static/;
        expires 1y;
    }
}`;

const codeReverseProxy = `# Reverse proxy configuration
server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# Proxy with custom headers
server {
    listen 80;
    server_name app.example.com;

    location /api/ {
        proxy_pass http://backend-server:8080/;
        proxy_set_header Authorization $http_authorization;
        proxy_pass_header Authorization;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
}`;

const codeLoadBalancing = `# Upstream definition for load balancing
upstream backend {
    # Load balancing methods:
    # - round-robin (default)
    # - least_conn (least connections)
    # - ip_hash (sticky sessions)
    # - random (random selection)
    
    least_conn;  # Send to server with least active connections
    
    server backend1.example.com weight=3;  # weight 3 (gets 3x traffic)
    server backend2.example.com weight=2;
    server backend3.example.com backup;    # backup server
    server backend4.example.com down;      # marked as down
    
    # Keepalive connections
    keepalive 32;
}

server {
    listen 80;
    server_name loadbalancer.example.com;

    location / {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}

# Health checks (Nginx Plus)
upstream backend_with_health {
    server backend1.example.com;
    server backend2.example.com;
    
    health_check interval=5s fails=3 passes=2;
}`;

const codeSSLTLS = `# HTTPS configuration with SSL/TLS
server {
    listen 443 ssl http2;
    server_name secure.example.com;
    
    # SSL certificate paths
    ssl_certificate /etc/nginx/ssl/example.com.crt;
    ssl_certificate_key /etc/nginx/ssl/example.com.key;
    
    # SSL protocols and ciphers
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;
    
    # SSL session cache
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;
    
    # HSTS (HTTP Strict Transport Security)
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    
    root /var/www/secure;
    index index.html;
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name secure.example.com;
    return 301 https://$server_name$request_uri;
}`;

const codeCaching = `# Proxy caching configuration
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=my_cache:10m 
                 max_size=1g inactive=60m use_temp_path=off;

server {
    listen 80;
    server_name cached.example.com;
    
    location / {
        proxy_cache my_cache;
        proxy_cache_key "$scheme$request_method$host$request_uri";
        
        # Cache settings
        proxy_cache_valid 200 302 60m;
        proxy_cache_valid 404 1m;
        proxy_cache_valid any 1m;
        
        # Bypass cache for specific conditions
        proxy_cache_bypass $http_cache_control;
        proxy_no_cache $http_pragma $http_authorization;
        
        # Add cache status header
        add_header X-Cache-Status $upstream_cache_status;
        
        proxy_pass http://backend;
    }
    
    # Cache purging (Nginx Plus)
    location ~ /purge(/.*) {
        allow 127.0.0.1;
        deny all;
        proxy_cache_purge my_cache "$scheme$request_method$host$1";
    }
}`;

const codeRateLimiting = `# Rate limiting configuration
# Define limit zones
limit_req_zone $binary_remote_addr zone=login_limit:10m rate=5r/m;
limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;

# Connection limiting
limit_conn_zone $binary_remote_addr zone=conn_limit:10m;

server {
    listen 80;
    server_name secured.example.com;
    
    # Apply rate limiting to login endpoint
    location /login {
        limit_req zone=login_limit burst=10 nodelay;
        limit_req_status 429;
        proxy_pass http://backend/login;
    }
    
    # Apply rate limiting to API
    location /api/ {
        limit_req zone=api_limit burst=20;
        limit_req_status 429;
        proxy_pass http://backend/api/;
    }
    
    # Apply connection limiting
    location /download/ {
        limit_conn conn_limit 10;
        limit_conn_status 503;
        proxy_pass http://backend/download/;
    }
}`;

const codeGzipCompression = `# Gzip compression configuration
server {
    listen 80;
    server_name compressed.example.com;
    
    # Enable gzip compression
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_min_length 1000;
    gzip_buffers 16 8k;
    gzip_http_version 1.1;
    
    # MIME types to compress
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/javascript
        application/xml+rss
        application/json
        application/atom+xml
        image/svg+xml
        font/ttf
        font/otf;
    
    # Disable compression for IE6
    gzip_disable "msie6";
    
    root /var/www/html;
}`;

const codeStaticFileServing = `# Optimized static file serving
server {
    listen 80;
    server_name static.example.com;
    root /var/www/static;
    
    # Browser caching
    location ~* \\.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        access_log off;
        log_not_found off;
    }
    
    # HTML files - shorter cache
    location ~* \\.html$ {
        expires 1h;
        add_header Cache-Control "public";
    }
    
    # Font files
    location ~* \\.(woff|woff2|ttf|otf|eot)$ {
        expires 1y;
        add_header Cache-Control "public";
        add_header Access-Control-Allow-Origin "*";
    }
    
    # Disable logging for favicon and robots
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
    
    location = /robots.txt {
        log_not_found off;
        access_log off;
    }
    
    # Directory listing (disabled by default)
    location / {
        autoindex off;
        try_files $uri $uri/ =404;
    }
}`;

const codeWebSocketProxy = `# WebSocket proxying configuration
upstream websocket_backend {
    server backend1.example.com:8080;
    server backend2.example.com:8080;
    
    # Keep connections alive
    keepalive 32;
}

server {
    listen 80;
    server_name ws.example.com;
    
    location /ws/ {
        proxy_pass http://websocket_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        
        # Timeouts for WebSocket
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 3600s;  # Long timeout for WebSocket
    }
}`;

const codeLogging = `# Custom logging configuration
# Log formats
log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                '$status $body_bytes_sent "$http_referer" '
                '"$http_user_agent" "$http_x_forwarded_for"';

log_format json escape=json '{'
    '"time_local":"$time_local",'
    '"remote_addr":"$remote_addr",'
    '"remote_user":"$remote_user",'
    '"request":"$request",'
    '"status":$status,'
    '"body_bytes_sent":$body_bytes_sent,'
    '"request_time":$request_time,'
    '"http_referrer":"$http_referer",'
    '"http_user_agent":"$http_user_agent",'
    '"http_x_forwarded_for":"$http_x_forwarded_for"'
'}';

server {
    listen 80;
    server_name logging.example.com;
    
    # Access logs with different formats
    access_log /var/log/nginx/access.log main;
    access_log /var/log/nginx/access.json.log json;
    
    # Error log with debug level
    error_log /var/log/nginx/error.log warn;
    
    # Conditional logging (don't log health checks)
    location /health {
        access_log off;
        return 200 "OK";
    }
    
    # Log slow requests
    location / {
        proxy_pass http://backend;
        
        # Log if request takes more than 1 second
        if ($request_time > 1) {
            access_log /var/log/nginx/slow.log main;
        }
    }
}`;

const codeSecurityHeaders = `# Security headers configuration
server {
    listen 80;
    server_name security.example.com;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Content-Security-Policy "default-src 'self'" always;
    add_header Permissions-Policy "geolocation=(), microphone=(), camera=()" always;
    
    # Hide Nginx version
    server_tokens off;
    
    # Limit request methods
    if ($request_method !~ ^(GET|HEAD|POST)$) {
        return 405;
    }
    
    # Block user agents
    if ($http_user_agent ~* (bot|crawler|spider)) {
        return 403;
    }
    
    root /var/www/html;
}`;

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
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80"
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
  rows: { directive: string; meaning: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        🔍 Nginx Directive Reference
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ directive, meaning }) => (
          <div
            key={directive}
            className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start">
              {directive}
            </code>
            <span className="text-sm text-gray-600">→ {meaning}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const NginxIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Nginx Introduction");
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
          title="Nginx Tutorial"
          icon={<Server className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#009639]"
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
              <span>Nginx</span>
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
                Nginx HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Installation
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                Nginx Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                The high-performance web server powering millions of websites worldwide — fast, scalable, and efficient!
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Nginx (pronounced "Engine-X") is one of the world's most popular web servers. Don't let its power intimidate you — this guide breaks down every concept with clear examples. Whether you're hosting a personal blog or a high-traffic application, Nginx has you covered!
                  </p>
                </div>
              </div>

              {/* ── What is Nginx ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Nginx? 🚀</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Nginx</strong> (pronounced "Engine-X") is a high-performance web server, reverse proxy server, load balancer, and HTTP cache. It was created by Igor Sysoev in 2004 to solve the C10k problem (handling 10,000 concurrent connections).
                  </p>
                  <p>
                    Unlike traditional servers that create a new thread/process for each connection, Nginx uses an asynchronous, event-driven architecture — making it extremely efficient under heavy load.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏪</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Think of Nginx like a skilled restaurant maître d'. Instead of personally serving each customer (which would be inefficient), they greet everyone, direct them to tables, and coordinate with waitstaff. Nginx handles connections quickly and delegates actual work to backend servers!
                  </p>
                </div>
              </section>

              {/* ── Why Nginx ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Choose Nginx? 🎯</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "⚡", title: "High Performance", desc: "Handles 10,000+ concurrent connections with low memory usage.", border: "border-blue-400" },
                    { emoji: "🔄", title: "Reverse Proxy", desc: "Excellent at proxying requests to backend servers.", border: "border-green-500" },
                    { emoji: "⚖️", title: "Load Balancing", desc: "Distribute traffic across multiple servers efficiently.", border: "border-yellow-400" },
                    { emoji: "📦", title: "Static File Serving", desc: "Blazing fast delivery of static content.", border: "border-red-400" },
                    { emoji: "🔒", title: "SSL/TLS Termination", desc: "Handle HTTPS encryption efficiently.", border: "border-purple-400" },
                    { emoji: "📊", title: "Caching", desc: "Built-in caching to speed up content delivery.", border: "border-orange-400" },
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

              {/* ── Nginx vs Apache ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Nginx vs Apache 🆚</SectionHeading>
                
                <div className="overflow-x-auto rounded-lg border border-gray-200 mb-6">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Feature</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Nginx</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Apache</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Architecture", "Event-driven, asynchronous", "Process/thread-based"],
                        ["Concurrency", "Excellent (handles 10k+ connections)", "Good (more memory per connection)"],
                        ["Static Files", "Very fast", "Good"],
                        ["Dynamic Content", "Proxies to backends", "Can process internally"],
                        ["Configuration", "Concise, declarative", ".htaccess per directory"],
                        ["Memory Usage", "Low", "Higher"],
                        ["Platform Support", "Cross-platform", "Cross-platform"],
                        ["Market Share", "~34% of websites", "~28% of websites"],
                      ].map(([feature, nginx, apache]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-bold text-gray-900">{feature}</td>
                          <td className="px-4 py-3 text-gray-700">{nginx}</td>
                          <td className="px-4 py-3 text-gray-700">{apache}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <TipBox emoji="💡" title="Choose based on needs" color="blue">
                  Use Nginx for high-concurrency, static files, or as a reverse proxy. Apache might be better if you need .htaccess or dynamic module loading without restarting!
                </TipBox>
              </section>

              {/* ── Basic Configuration ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Basic Configuration — Your First Server Block 📝</SectionHeading>
                
                <CodeBlock id="basicServer" code={codeBasicServer} label="Basic Server Configuration" {...cbp} />

                <ExplainTable
                  rows={[
                    { directive: "listen 80;", meaning: "Listen on port 80 (HTTP)" },
                    { directive: "server_name", meaning: "Domain name(s) this server block responds to" },
                    { directive: "root", meaning: "Document root directory for static files" },
                    { directive: "index", meaning: "Default files to serve when directory is requested" },
                    { directive: "location", meaning: "Configuration block for specific URL paths" },
                    { directive: "try_files", meaning: "Check for files in order, return 404 if not found" },
                  ]}
                />

                <TipBox emoji="🏠" title="Server Blocks = Virtual Hosts" color="green">
                  In Nginx, <code className="bg-gray-200 px-1 rounded">server</code> blocks are like Apache's virtual hosts — they let you host multiple websites on one server!
                </TipBox>
              </section>

              {/* ── Location Blocks ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Location Blocks — Routing Requests 🗺️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Location blocks are the heart of Nginx routing. They determine how different URL paths are processed.
                </p>

                <CodeBlock id="locationBlocks" code={codeLocationBlocks} label="Location Block Examples" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    📍 Location Matching Priority (highest to lowest)
                  </div>
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-2">Type</th>
                        <th className="text-left px-4 py-2">Syntax</th>
                        <th className="text-left px-4 py-2">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Exact match", "location = /path", "Highest priority — exact match only"],
                        ["Preferential prefix", "location ^~ /path", "Matches prefix, stops searching"],
                        ["Regex (case-sensitive)", "location ~ \\.php$", "Regular expression match"],
                        ["Regex (case-insensitive)", "location ~* \\.jpg$", "Case-insensitive regex"],
                        ["Standard prefix", "location /path", "Lowest priority — prefix match"],
                      ].map(([type, syntax, desc]) => (
                        <tr key={type} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-2 font-bold text-gray-900">{type}</td>
                          <td className="px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{syntax}</td>
                          <td className="px-4 py-2 text-gray-700 text-xs">{desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Reverse Proxy ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Reverse Proxy — The Swiss Army Knife 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Nginx excels as a reverse proxy — sitting in front of backend servers and forwarding requests. This adds security, load balancing, and caching layers.
                </p>

                <CodeBlock id="reverseProxy" code={codeReverseProxy} label="Reverse Proxy Configuration" {...cbp} />

                <div className="bg-gray-50 p-4 rounded-lg my-4">
                  <p className="text-sm font-bold text-gray-900 mb-2">Common Headers Explained:</p>
                  <ul className="text-xs text-gray-700 space-y-1 list-disc list-inside">
                    <li><code className="bg-gray-200 px-1 rounded">X-Real-IP</code> — Original client IP address</li>
                    <li><code className="bg-gray-200 px-1 rounded">X-Forwarded-For</code> — Chain of proxy IPs</li>
                    <li><code className="bg-gray-200 px-1 rounded">X-Forwarded-Proto</code> — Original protocol (http/https)</li>
                    <li><code className="bg-gray-200 px-1 rounded">Host</code> — Original host header</li>
                  </ul>
                </div>
              </section>

              {/* ── Load Balancing ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Load Balancing — Distribute the Load ⚖️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Nginx can distribute traffic across multiple backend servers, improving performance and reliability.
                </p>

                <CodeBlock id="loadBalancing" code={codeLoadBalancing} label="Load Balancing Configuration" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                  {[
                    { method: "round-robin", desc: "Default — distributes evenly in rotation" },
                    { method: "least_conn", desc: "Sends to server with fewest active connections" },
                    { method: "ip_hash", desc: "Sticky sessions — same client always goes to same server" },
                    { method: "random", desc: "Random selection (optionally with weights)" },
                  ].map(({ method, desc }) => (
                    <div key={method} className="bg-gray-50 p-3 rounded-lg">
                      <code className="text-xs font-bold" style={{ color: ACCENT }}>{method}</code>
                      <p className="text-xs text-gray-600 mt-1">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── SSL/TLS Configuration ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>SSL/TLS — Secure Your Site 🔒</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Nginx makes it easy to enable HTTPS with modern security standards.
                </p>

                <CodeBlock id="sslTLS" code={codeSSLTLS} label="HTTPS Configuration" {...cbp} />

                <TipBox emoji="🔐" title="Use Let's Encrypt" color="green">
                  Get free SSL certificates from Let's Encrypt using Certbot. It integrates perfectly with Nginx and auto-renews certificates!
                </TipBox>
              </section>

              {/* ── Caching ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Caching — Speed Up Your Site 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Nginx can cache responses from backend servers, dramatically reducing load and improving response times.
                </p>

                <CodeBlock id="caching" code={codeCaching} label="Proxy Caching Configuration" {...cbp} />

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded my-4">
                  <p className="text-sm font-bold text-yellow-800 mb-1">Cache Invalidation:</p>
                  <p className="text-xs text-yellow-700">The <code className="bg-yellow-100 px-1 rounded">X-Cache-Status</code> header shows if a response was from cache (HIT), missed (MISS), or bypassed (BYPASS). Great for debugging!</p>
                </div>
              </section>

              {/* ── Rate Limiting ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Rate Limiting — Protect Your API 🛡️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Rate limiting protects your backend from abuse, DDoS attacks, and accidental overload.
                </p>

                <CodeBlock id="rateLimiting" code={codeRateLimiting} label="Rate Limiting Configuration" {...cbp} />

                <ExplainTable
                  rows={[
                    { directive: "limit_req_zone", meaning: "Defines rate limiting zone (key, size, rate)" },
                    { directive: "limit_req", meaning: "Applies rate limiting to a location" },
                    { directive: "burst", meaning: "Allows temporary bursts beyond the rate" },
                    { directive: "nodelay", meaning: "Processes burst requests immediately" },
                    { directive: "limit_conn_zone", meaning: "Defines connection limiting zone" },
                  ]}
                />
              </section>

              {/* ── Gzip Compression ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Gzip Compression — Faster Loading 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Compressing responses reduces bandwidth usage and speeds up page loading times.
                </p>

                <CodeBlock id="gzipCompression" code={codeGzipCompression} label="Gzip Configuration" {...cbp} />

                <TipBox emoji="📊" title="Compression ratio" color="blue">
                  Gzip typically reduces text-based responses by 60-80%! HTML, CSS, JS, and JSON compress extremely well.
                </TipBox>
              </section>

              {/* ── Static File Serving ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Static File Serving — Optimized Delivery 📁</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Nginx is exceptionally fast at serving static files. Proper caching headers make it even faster.
                </p>

                <CodeBlock id="staticFiles" code={codeStaticFileServing} label="Static File Optimization" {...cbp} />
              </section>

              {/* ── WebSocket Proxying ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>WebSocket Proxying — Real-time Communication 🔌</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Nginx supports WebSocket proxying, essential for real-time applications like chat, gaming, and live updates.
                </p>

                <CodeBlock id="websocket" code={codeWebSocketProxy} label="WebSocket Proxy Configuration" {...cbp} />
              </section>

              {/* ── Logging ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Logging — Monitoring & Debugging 📝</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Nginx provides flexible logging with customizable formats and conditional logging.
                </p>

                <CodeBlock id="logging" code={codeLogging} label="Advanced Logging Configuration" {...cbp} />

                <div className="bg-gray-50 p-4 rounded-lg my-4">
                  <p className="text-sm font-bold text-gray-900 mb-2">Common Log Variables:</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div><code>$remote_addr</code> — Client IP</div>
                    <div><code>$request_time</code> — Request duration</div>
                    <div><code>$status</code> — HTTP status code</div>
                    <div><code>$body_bytes_sent</code> — Response size</div>
                    <div><code>$http_user_agent</code> — Browser/Client info</div>
                    <div><code>$http_referer</code> — Referring URL</div>
                  </div>
                </div>
              </section>

              {/* ── Security Headers ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Security Headers — Protect Your Users 🛡️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Add security headers to protect against common web vulnerabilities.
                </p>

                <CodeBlock id="securityHeaders" code={codeSecurityHeaders} label="Security Headers Configuration" {...cbp} />

                <TipBox emoji="🔒" title="Security checklist" color="red">
                  Always hide Nginx version (<code>server_tokens off</code>), enable HSTS, and set proper Content-Security-Policy headers for production sites!
                </TipBox>
              </section>

              {/* ── Popular Sites Using Nginx ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Who Uses Nginx? 🏢</SectionHeading>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  {[
                    { name: "Netflix", emoji: "📺" },
                    { name: "Dropbox", emoji: "📦" },
                    { name: "WordPress.com", emoji: "📝" },
                    { name: "GitHub", emoji: "🐙" },
                    { name: "Airbnb", emoji: "🏠" },
                    { name: "Cloudflare", emoji: "☁️" },
                    { name: "Pinterest", emoji: "📌" },
                    { name: "Adobe", emoji: "🎨" },
                  ].map(({ name, emoji }) => (
                    <div key={name} className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-2xl mb-1">{emoji}</div>
                      <p className="text-xs font-semibold text-gray-700">{name}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Nginx Commands Cheatsheet ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Nginx Commands Cheat Sheet 💻</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Command</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["nginx -t", "Test configuration file syntax"],
                        ["nginx -s reload", "Reload configuration without downtime"],
                        ["nginx -s stop", "Stop Nginx immediately"],
                        ["nginx -s quit", "Graceful shutdown (finishes current requests)"],
                        ["nginx -s reopen", "Reopen log files (log rotation)"],
                        ["systemctl start nginx", "Start Nginx (systemd)"],
                        ["systemctl stop nginx", "Stop Nginx (systemd)"],
                        ["systemctl restart nginx", "Restart Nginx (systemd)"],
                        ["systemctl status nginx", "Check Nginx status"],
                      ].map(([cmd, desc]) => (
                        <tr key={cmd} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{cmd}</td>
                          <td className="px-4 py-2 text-gray-700">{desc}</td>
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
                  style={{ backgroundColor: "#e8f5e9", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "Nginx was created to solve the C10k problem — handling 10,000 concurrent connections!",
                      "The name 'Nginx' is pronounced 'Engine-X' (not 'N-Jinx' or 'En-ginx').",
                      "Nginx serves over 34% of all websites worldwide — more than any other web server!",
                      "Netflix uses Nginx to stream billions of hours of content globally.",
                      "Nginx can handle over 1 million concurrent connections on a modern server.",
                      "The original Nginx author, Igor Sysoev, started developing it in 2002 while at Rambler.",
                      "Nginx, Inc. was acquired by F5 Networks for $670 million in 2019.",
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
                  Nginx HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Installation
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Server className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Try Nginx Online
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Practice Nginx configuration in an interactive playground — no installation required. Perfect for learning!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Nginx Playground
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Nginx Interview Prep
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your DevOps or System Administrator interview with common Nginx questions and expert answers.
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

export default NginxIntroPage;