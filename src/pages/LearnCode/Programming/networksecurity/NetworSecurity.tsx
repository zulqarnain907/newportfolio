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
  Shield,
  Lock,
  Server,
  AlertTriangle,
  Database,
  Network,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#2C7A4D"; // Security green
// const ACCENT_RED = "#DC2626"; // Warning red
// const ACCENT_BLUE = "#2563EB"; // Info blue

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Network Security",
    items: [
      "Security HOME",
      "Security Introduction",
      "Security Goals (CIA Triad)",
      "Threats & Vulnerabilities",
      "Risk Management",
    ],
  },
  {
    title: "Cryptography",
    items: [
      "Symmetric Encryption",
      "Asymmetric Encryption",
      "Hash Functions",
      "Digital Signatures",
      "PKI & Certificates",
      "SSL/TLS Protocols",
    ],
  },
  {
    title: "Network Security",
    items: [
      "Firewalls",
      "IDS/IPS",
      "VPN Technologies",
      "Network Segmentation",
      "DMZ Architecture",
      "Secure Protocols",
    ],
  },
  {
    title: "Authentication",
    items: [
      "Password Security",
      "Multi-Factor Auth",
      "Biometrics",
      "OAuth & SSO",
      "Kerberos",
      "RADIUS & TACACS+",
    ],
  },
  {
    title: "Web Security",
    items: [
      "OWASP Top 10",
      "SQL Injection",
      "XSS Attacks",
      "CSRF",
      "Security Headers",
      "API Security",
    ],
  },
  {
    title: "Security Operations",
    items: [
      "Security Monitoring",
      "Incident Response",
      "Penetration Testing",
      "Compliance Standards",
      "Security Audits",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeSymmetricEncryption = `// Java example: AES Symmetric Encryption
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Base64;

public class AESEncryption {
    
    // Encrypt data using AES
    public static String encrypt(String data, SecretKey key) throws Exception {
        Cipher cipher = Cipher.getInstance("AES");
        cipher.init(Cipher.ENCRYPT_MODE, key);
        byte[] encryptedBytes = cipher.doFinal(data.getBytes());
        return Base64.getEncoder().encodeToString(encryptedBytes);
    }
    
    // Decrypt data using AES
    public static String decrypt(String encryptedData, SecretKey key) throws Exception {
        Cipher cipher = Cipher.getInstance("AES");
        cipher.init(Cipher.DECRYPT_MODE, key);
        byte[] decryptedBytes = cipher.doFinal(Base64.getDecoder().decode(encryptedData));
        return new String(decryptedBytes);
    }
    
    public static void main(String[] args) throws Exception {
        // Generate AES key
        KeyGenerator keyGen = KeyGenerator.getInstance("AES");
        keyGen.init(256);
        SecretKey secretKey = keyGen.generateKey();
        
        String original = "Sensitive Data: Credit Card: 1234-5678-9012-3456";
        System.out.println("Original: " + original);
        
        String encrypted = encrypt(original, secretKey);
        System.out.println("Encrypted: " + encrypted);
        
        String decrypted = decrypt(encrypted, secretKey);
        System.out.println("Decrypted: " + decrypted);
    }
}`;

const codeHashFunction = `// Java example: SHA-256 Hashing
import java.security.MessageDigest;
import java.security.SecureRandom;

public class PasswordHashing {
    
    // Hash password with SHA-256
    public static String hashPassword(String password) throws Exception {
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        byte[] hash = digest.digest(password.getBytes());
        
        // Convert to hex
        StringBuilder hexString = new StringBuilder();
        for (byte b : hash) {
            String hex = Integer.toHexString(0xff & b);
            if (hex.length() == 1) hexString.append('0');
            hexString.append(hex);
        }
        return hexString.toString();
    }
    
    // Hash with salt (more secure)
    public static String hashPasswordWithSalt(String password, byte[] salt) throws Exception {
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        digest.update(salt);
        byte[] hash = digest.digest(password.getBytes());
        
        // Convert to hex
        StringBuilder hexString = new StringBuilder();
        for (byte b : hash) {
            String hex = Integer.toHexString(0xff & b);
            if (hex.length() == 1) hexString.append('0');
            hexString.append(hex);
        }
        return hexString.toString();
    }
    
    // Generate random salt
    public static byte[] generateSalt() {
        SecureRandom random = new SecureRandom();
        byte[] salt = new byte[16];
        random.nextBytes(salt);
        return salt;
    }
    
    public static void main(String[] args) throws Exception {
        String password = "MySecurePassword123!";
        
        // Basic hash (not recommended for passwords)
        String hash = hashPassword(password);
        System.out.println("SHA-256 Hash: " + hash);
        
        // Salted hash (recommended)
        byte[] salt = generateSalt();
        String saltedHash = hashPasswordWithSalt(password, salt);
        System.out.println("Salted Hash: " + saltedHash);
        System.out.println("Salt (Base64): " + java.util.Base64.getEncoder().encodeToString(salt));
    }
}`;

const codeSQLInjection = `// Vulnerable code (DO NOT USE)
public class VulnerableLogin {
    // VULNERABLE to SQL Injection
    public boolean loginVulnerable(String username, String password) {
        String query = "SELECT * FROM users WHERE username = '" + username + 
                       "' AND password = '" + password + "'";
        // If username = "admin' --" and any password, it bypasses authentication!
        return executeQuery(query);
    }
}

// Secure code (USE THIS)
public class SecureLogin {
    // Use parameterized queries
    public boolean loginSecure(String username, String password) {
        String query = "SELECT * FROM users WHERE username = ? AND password = ?";
        PreparedStatement stmt = connection.prepareStatement(query);
        stmt.setString(1, username);
        stmt.setString(2, hashPassword(password));
        return stmt.executeQuery().next();
    }
    
    // Input validation
    public boolean validateInput(String input) {
        // Allow only alphanumeric and specific characters
        return input.matches("^[a-zA-Z0-9_@.-]+$");
    }
    
    // Escape special characters
    public String escapeInput(String input) {
        return input.replace("'", "''")
                   .replace("\\\\", "\\\\\\\\")
                   .replace("%", "\\\\%")
                   .replace("_", "\\\\_");
    }
}`;

const codeXSSPrevention = `// Java example: XSS Prevention
import org.owasp.encoder.Encode;

public class XSSPrevention {
    
    // VULNERABLE - Direct output without encoding
    public void vulnerableOutput(String userInput) {
        // <div>User input: <%= userInput %></div>
        // If userInput = "<script>alert('XSS')</script>" - script executes!
    }
    
    // SECURE - Context-aware encoding
    public void secureOutput(String userInput) {
        // For HTML body context
        String encodedForHtml = Encode.forHtml(userInput);
        
        // For HTML attribute context
        String encodedForAttribute = Encode.forHtmlAttribute(userInput);
        
        // For JavaScript context
        String encodedForJavaScript = Encode.forJavaScript(userInput);
        
        // For URL context
        String encodedForUrl = Encode.forUriComponent(userInput);
        
        // For CSS context
        String encodedForCss = Encode.forCssString(userInput);
    }
    
    // Content Security Policy header
    public void setSecurityHeaders(HttpServletResponse response) {
        response.setHeader("Content-Security-Policy", 
            "default-src 'self'; script-src 'self' https://trusted-cdn.com");
        response.setHeader("X-Content-Type-Options", "nosniff");
        response.setHeader("X-Frame-Options", "DENY");
        response.setHeader("X-XSS-Protection", "1; mode=block");
    }
}`;

const codeFirewallRules = `# Linux iptables firewall rules example

# Allow SSH (port 22)
iptables -A INPUT -p tcp --dport 22 -j ACCEPT

# Allow HTTP (port 80)
iptables -A INPUT -p tcp --dport 80 -j ACCEPT

# Allow HTTPS (port 443)
iptables -A INPUT -p tcp --dport 443 -j ACCEPT

# Allow established connections
iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT

# Allow loopback interface
iptables -A INPUT -i lo -j ACCEPT

# Block specific IP
iptables -A INPUT -s 192.168.1.100 -j DROP

# Rate limiting (prevent DoS)
iptables -A INPUT -p tcp --dport 80 -m limit --limit 25/minute --limit-burst 100 -j ACCEPT

# Log dropped packets
iptables -A INPUT -j LOG --log-prefix "Dropped: " --log-level 4

# Default policy - drop all other traffic
iptables -P INPUT DROP
iptables -P FORWARD DROP
iptables -P OUTPUT ACCEPT

# Save rules (Ubuntu/Debian)
iptables-save > /etc/iptables/rules.v4

# View current rules
iptables -L -n -v`;

const codeSSLTLSConfig = `# Nginx SSL/TLS Configuration

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name example.com;
    
    # SSL Certificate paths
    ssl_certificate /etc/nginx/ssl/example.com.crt;
    ssl_certificate_key /etc/nginx/ssl/example.com.key;
    
    # Protocol versions (disable old insecure versions)
    ssl_protocols TLSv1.2 TLSv1.3;
    
    # Cipher suites (strong encryption only)
    ssl_ciphers 'ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384';
    ssl_prefer_server_ciphers off;
    
    # DH parameters (for perfect forward secrecy)
    ssl_dhparam /etc/nginx/ssl/dhparam.pem;
    
    # Session cache
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 1d;
    ssl_session_tickets off;
    
    # Security headers
    add_header Strict-Transport-Security "max-age=63072000" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    # OCSP stapling
    ssl_stapling on;
    ssl_stapling_verify on;
    resolver 8.8.8.8 8.8.4.4 valid=300s;
    resolver_timeout 5s;
    
    # Root directory
    root /var/www/html;
    index index.html;
}`;

const codeVPNSetup = `# WireGuard VPN Configuration Example

# Server Configuration (/etc/wireguard/wg0.conf)
[Interface]
Address = 10.0.0.1/24
ListenPort = 51820
PrivateKey = server_private_key

# IP forwarding
PostUp = iptables -A FORWARD -i wg0 -j ACCEPT
PostUp = iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT
PostDown = iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE

# Client 1
[Peer]
PublicKey = client1_public_key
AllowedIPs = 10.0.0.2/32

# Client 2
[Peer]
PublicKey = client2_public_key
AllowedIPs = 10.0.0.3/32

---

# Client Configuration (client.conf)
[Interface]
Address = 10.0.0.2/24
PrivateKey = client1_private_key
DNS = 8.8.8.8

[Peer]
PublicKey = server_public_key
Endpoint = vpn.example.com:51820
AllowedIPs = 0.0.0.0/0, ::/0
PersistentKeepalive = 25`;

const codeSecurePassword = `// Java: Password Security Best Practices
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordSecurity {
    
    // Use bcrypt for password hashing
    public static String hashPasswordBCrypt(String password) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        return encoder.encode(password);
    }
    
    // Verify password
    public static boolean verifyPassword(String rawPassword, String encodedPassword) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        return encoder.matches(rawPassword, encodedPassword);
    }
    
    // Password strength validation
    public static boolean isStrongPassword(String password) {
        // At least 12 characters
        if (password.length() < 12) return false;
        
        // Contains uppercase, lowercase, digit, special char
        boolean hasUpper = !password.equals(password.toLowerCase());
        boolean hasLower = !password.equals(password.toUpperCase());
        boolean hasDigit = password.matches(".*\\d.*");
        boolean hasSpecial = password.matches(".*[!@#$%^&*()].*");
        
        // Not common password
        String[] commonPasswords = {"password123", "admin123", "qwerty123"};
        for (String common : commonPasswords) {
            if (password.toLowerCase().equals(common)) return false;
        }
        
        return hasUpper && hasLower && hasDigit && hasSpecial;
    }
    
    // Generate random secure password
    public static String generateSecurePassword() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
        SecureRandom random = new SecureRandom();
        StringBuilder password = new StringBuilder();
        
        for (int i = 0; i < 16; i++) {
            password.append(chars.charAt(random.nextInt(chars.length())));
        }
        return password.toString();
    }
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
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
            style={{ backgroundColor: ACCENT }}
          >
            <Shield className="w-4 h-4 mr-2" />
            Security Demo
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
        🔐 Security Concepts Explained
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
const NetworkSecurityIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Security Introduction");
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
          title="Network Security"
          icon={<Shield className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#2C7A4D]"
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
              <span>Security</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>Network Security</span>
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
                Security HOME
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
                Network Security Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Protecting data in transit — The foundation of modern cybersecurity
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🛡️</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Every Connection is a Potential Target — Learn to Protect Your Network!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Network security is the practice of protecting computer networks from intruders,
                    whether targeted attackers or opportunistic malware. In today's connected world,
                    understanding network security is essential for any IT professional. From encryption
                    and firewalls to VPNs and intrusion detection, this tutorial covers everything you
                    need to know!
                  </p>
                </div>
              </div>

              {/* ── What is Network Security ─────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Network Security? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Network Security</strong> encompasses the policies,
                    practices, and technologies designed to monitor, prevent, and respond to unauthorized
                    access, misuse, modification, or denial of a computer network and its resources.
                  </p>
                  <p>
                    It's a multi-layered approach that includes:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>🔒 <strong>Perimeter Security</strong> — Firewalls, IDS/IPS</li>
                    <li>🔐 <strong>Data Protection</strong> — Encryption, SSL/TLS</li>
                    <li>👤 <strong>Access Control</strong> — Authentication, Authorization</li>
                    <li>📡 <strong>Network Segmentation</strong> — VLANs, DMZ</li>
                    <li>👁️ <strong>Monitoring</strong> — SIEM, Log Analysis</li>
                  </ul>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏰</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Think of network security as protecting a castle: The moat and walls (firewall) keep
                    attackers out. Guards at the gate (authentication) verify who enters. Watchtowers (IDS)
                    monitor for threats. Armored messengers (encryption) protect messages. A drawbridge (VPN)
                    creates a secure path. Every layer works together to protect the kingdom!
                  </p>
                </div>
              </section>

              {/* ── CIA Triad ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>The CIA Triad — Core Security Goals 🎯</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                  {[
                    { 
                      letter: "C", 
                      name: "Confidentiality", 
                      desc: "Data is only accessible to authorized parties",
                      example: "Encryption, Access Controls",
                      color: "border-blue-400",
                      icon: "🔒"
                    },
                    { 
                      letter: "I", 
                      name: "Integrity", 
                      desc: "Data is accurate and hasn't been tampered with",
                      example: "Hashing, Digital Signatures",
                      color: "border-green-500",
                      icon: "✓"
                    },
                    { 
                      letter: "A", 
                      name: "Availability", 
                      desc: "Data is accessible when needed",
                      example: "Redundancy, DDoS Protection",
                      color: "border-red-400",
                      icon: "⏱️"
                    },
                  ].map(({ letter, name, desc, example, color, icon }) => (
                    <div
                      key={letter}
                      className={`p-4 rounded-lg border-l-4 ${color} bg-gray-50`}
                    >
                      <div className="text-3xl mb-2">{icon}</div>
                      <h3 className="font-bold text-gray-900 text-lg">{letter} - {name}</h3>
                      <p className="text-sm text-gray-600 mt-2">{desc}</p>
                      <p className="text-xs text-gray-500 mt-2">Example: {example}</p>
                    </div>
                  ))}
                </div>

                <ExplainTable
                  rows={[
                    { concept: "Confidentiality", explanation: "Keeping secrets secret. Only authorized users can access data." },
                    { concept: "Integrity", explanation: "Ensuring data hasn't been altered. Detecting tampering." },
                    { concept: "Availability", explanation: "Systems and data are accessible when needed. Preventing downtime." },
                    { concept: "Non-repudiation", explanation: "Proving an action occurred (digital signatures, audit logs)." },
                    { concept: "Authentication", explanation: "Verifying identity (passwords, biometrics, MFA)." },
                    { concept: "Authorization", explanation: "Determining what authenticated users can do." },
                  ]}
                />
              </section>

              {/* ── Common Threats ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Common Network Threats ⚠️</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                  {[
                    { threat: "DDoS Attacks", desc: "Overwhelm network with traffic, causing denial of service", severity: "High" },
                    { threat: "Man-in-the-Middle", desc: "Intercept and potentially alter communications", severity: "Critical" },
                    { threat: "Phishing", desc: "Trick users into revealing sensitive information", severity: "High" },
                    { threat: "Malware", desc: "Viruses, worms, ransomware, trojans", severity: "Critical" },
                    { threat: "SQL Injection", desc: "Inject malicious SQL queries into databases", severity: "Critical" },
                    { threat: "Cross-Site Scripting", desc: "Inject malicious scripts into web pages", severity: "High" },
                    { threat: "Zero-Day Exploits", desc: "Attacks on unknown vulnerabilities", severity: "Critical" },
                    { threat: "Insider Threats", desc: "Malicious or negligent employees", severity: "High" },
                  ].map(({ threat, desc, severity }) => (
                    <div
                      key={threat}
                      className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-400"
                    >
                      <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{threat}</p>
                        <p className="text-xs text-gray-600">{desc}</p>
                        <p className="text-xs font-bold text-red-600 mt-1">Severity: {severity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Cryptography ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Cryptography — The Foundation 🔐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Cryptography transforms readable data into an unreadable format, ensuring
                  confidentiality and integrity. There are two main types:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Symmetric Encryption</h3>
                    <p className="text-xs text-gray-600">Same key for encryption and decryption</p>
                    <div className="mt-2 text-xs font-mono">
                      <div>✓ Fast and efficient</div>
                      <div>✓ Good for bulk data</div>
                      <div>✗ Key distribution problem</div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Examples: AES, DES, ChaCha20</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Asymmetric Encryption</h3>
                    <p className="text-xs text-gray-600">Public/private key pairs</p>
                    <div className="mt-2 text-xs font-mono">
                      <div>✓ Solves key distribution</div>
                      <div>✓ Enables digital signatures</div>
                      <div>✗ Slower than symmetric</div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Examples: RSA, ECC, Diffie-Hellman</p>
                  </div>
                </div>

                <CodeBlock id="symmetric" code={codeSymmetricEncryption} label="Symmetric Encryption (AES)" {...cbp} />
                <CodeBlock id="hash" code={codeHashFunction} label="Password Hashing (SHA-256)" {...cbp} />

                <TipBox emoji="🔑" title="Encryption Best Practices" color="blue">
                  <strong>Never roll your own crypto!</strong> Use established libraries and algorithms.
                  For passwords, use bcrypt, Argon2, or PBKDF2 — not basic hash functions. Always use
                  secure random number generators for keys and salts.
                </TipBox>
              </section>

              {/* ── Web Security ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Web Security — OWASP Top 10 🌐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  The OWASP Top 10 lists the most critical web application security risks.
                  Here are the most common vulnerabilities:
                </p>

                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">#</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Vulnerability</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Prevention</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["1", "Broken Access Control", "Implement proper authorization checks"],
                        ["2", "Cryptographic Failures", "Use strong encryption, never roll your own"],
                        ["3", "Injection (SQL, NoSQL, OS)", "Use parameterized queries, input validation"],
                        ["4", "Insecure Design", "Threat modeling, security requirements"],
                        ["5", "Security Misconfiguration", "Secure defaults, disable unused features"],
                        ["6", "Vulnerable Components", "Keep dependencies updated, monitor CVEs"],
                        ["7", "Identification Failures", "MFA, strong password policies"],
                        ["8", "Software/Data Integrity Failures", "Code signing, integrity checks"],
                        ["9", "Security Logging Failures", "Centralized logging, monitor alerts"],
                        ["10", "Server-Side Request Forgery", "Validate URLs, network segmentation"],
                      ].map(([num, vuln, prevention]) => (
                        <tr key={num} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{num}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{vuln}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs">{prevention}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <CodeBlock id="sqlinjection" code={codeSQLInjection} label="SQL Injection Prevention" {...cbp} />
                <CodeBlock id="xss" code={codeXSSPrevention} label="XSS Prevention" {...cbp} />
              </section>

              {/* ── Network Security Controls ─────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Network Security Controls 🛡️</SectionHeading>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Server className="w-5 h-5 text-blue-600" />
                      <h3 className="font-bold text-gray-900">Firewalls</h3>
                    </div>
                    <p className="text-xs text-gray-600">Filter traffic based on rules (IP, port, protocol)</p>
                    <p className="text-xs text-gray-500 mt-1">Types: Packet filtering, Stateful, Next-gen (NGFW)</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Network className="w-5 h-5 text-purple-600" />
                      <h3 className="font-bold text-gray-900">IDS/IPS</h3>
                    </div>
                    <p className="text-xs text-gray-600">Detect and prevent intrusions</p>
                    <p className="text-xs text-gray-500 mt-1">IDS: Detect & alert | IPS: Block in real-time</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Lock className="w-5 h-5 text-green-600" />
                      <h3 className="font-bold text-gray-900">VPN</h3>
                    </div>
                    <p className="text-xs text-gray-600">Secure remote access</p>
                    <p className="text-xs text-gray-500 mt-1">Types: Site-to-site, Remote access, SSL/TLS, IPsec</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Database className="w-5 h-5 text-yellow-600" />
                      <h3 className="font-bold text-gray-900">Network Segmentation</h3>
                    </div>
                    <p className="text-xs text-gray-600">Isolate network segments</p>
                    <p className="text-xs text-gray-500 mt-1">VLANs, DMZ, Micro-segmentation</p>
                  </div>
                </div>

                <CodeBlock id="firewall" code={codeFirewallRules} label="Firewall Rules (iptables)" {...cbp} />
                <CodeBlock id="ssl" code={codeSSLTLSConfig} label="SSL/TLS Configuration" {...cbp} />
                <CodeBlock id="vpn" code={codeVPNSetup} label="VPN Configuration (WireGuard)" {...cbp} />
              </section>

              {/* ── Authentication & Access Control ───────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Authentication & Access Control 👤</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-2xl mb-1">📝</div>
                    <p className="font-bold text-sm">Something You Know</p>
                    <p className="text-xs text-gray-600">Password, PIN</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-2xl mb-1">📱</div>
                    <p className="font-bold text-sm">Something You Have</p>
                    <p className="text-xs text-gray-600">Phone, Token, Smart card</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-2xl mb-1">👆</div>
                    <p className="font-bold text-sm">Something You Are</p>
                    <p className="text-xs text-gray-600">Fingerprint, Face, Iris</p>
                  </div>
                </div>

                <CodeBlock id="password" code={codeSecurePassword} label="Password Security Best Practices" {...cbp} />

                <TipBox emoji="🔐" title="Multi-Factor Authentication (MFA)" color="green">
                  <strong>Always enable MFA!</strong> Passwords alone are not enough. MFA combines
                  two or more authentication factors (something you know + something you have).
                  Even if a password is compromised, attackers can't access the account without
                  the second factor.
                </TipBox>
              </section>

              {/* ── Security Best Practices ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Network Security Best Practices ✨</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { practice: "Least Privilege", desc: "Give users only the access they absolutely need" },
                    { practice: "Defense in Depth", desc: "Multiple layers of security controls" },
                    { practice: "Regular Updates", desc: "Patch systems and applications promptly" },
                    { practice: "Network Monitoring", desc: "Continuous monitoring for anomalies" },
                    { practice: "Incident Response Plan", desc: "Have a plan ready before incidents occur" },
                    { practice: "Security Awareness", desc: "Train users to recognize threats" },
                    { practice: "Backup Strategy", desc: "Regular backups, tested restoration process" },
                    { practice: "Principle of Separation", desc: "Separate duties and network segments" },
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

              {/* ── Security Frameworks & Standards ──────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Security Frameworks & Standards 📋</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                  {[
                    { standard: "NIST Cybersecurity Framework", desc: "Identify, Protect, Detect, Respond, Recover" },
                    { standard: "ISO 27001", desc: "Information Security Management System (ISMS)" },
                    { standard: "PCI DSS", desc: "Payment Card Industry Data Security Standard" },
                    { standard: "GDPR", desc: "General Data Protection Regulation (Privacy)" },
                    { standard: "HIPAA", desc: "Health Insurance Portability and Accountability Act" },
                    { standard: "SOC 2", desc: "Service Organization Control (Trust principles)" },
                  ].map(({ standard, desc }) => (
                    <div key={standard} className="p-3 bg-gray-50 rounded-lg border-l-4 border-blue-400">
                      <p className="font-bold text-gray-900 text-sm">{standard}</p>
                      <p className="text-xs text-gray-600">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Security Tools ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Essential Security Tools 🛠️</SectionHeading>
                
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Category</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Tools</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Network Scanning", "Nmap, Masscan, Zmap"],
                        ["Vulnerability Scanning", "Nessus, OpenVAS, Qualys"],
                        ["Web Security", "Burp Suite, OWASP ZAP, Nikto"],
                        ["Packet Analysis", "Wireshark, tcpdump, TShark"],
                        ["IDS/IPS", "Snort, Suricata, Zeek (Bro)"],
                        ["SIEM", "Splunk, ELK Stack, QRadar"],
                        ["Penetration Testing", "Metasploit, Kali Linux, Cobalt Strike"],
                        ["Encryption", "OpenSSL, GnuPG, VeraCrypt"],
                        ["Password Cracking", "John the Ripper, Hashcat"],
                        ["Forensics", "Autopsy, Volatility, The Sleuth Kit"],
                      ].map(([category, tools]) => (
                        <tr key={category} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{category}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{tools}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Quick Reference Cheat Sheet ───────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Port</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Protocol</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Secure Alternative</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["21", "FTP", "SFTP (22) or FTPS (990)"],
                        ["22", "SSH", "SSH (already secure)"],
                        ["23", "Telnet", "SSH (22)"],
                        ["25", "SMTP", "SMTPS (465) or STARTTLS (587)"],
                        ["53", "DNS", "DNS over TLS (853), DNS over HTTPS (443)"],
                        ["80", "HTTP", "HTTPS (443)"],
                        ["110", "POP3", "POP3S (995)"],
                        ["143", "IMAP", "IMAPS (993)"],
                        ["389", "LDAP", "LDAPS (636)"],
                        ["3306", "MySQL", "MySQL with SSL/TLS"],
                      ].map(([port, proto, secure]) => (
                        <tr key={port} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs text-gray-900">{port}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{proto}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs">{secure}</td>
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
                      "The first computer virus, 'Creeper', was created in 1971 as an experiment!",
                      "95% of cybersecurity breaches are caused by human error, not technical failures.",
                      "A DDoS attack can generate up to 1.3 Tbps of traffic — enough to take down major websites.",
                      "The average cost of a data breach in 2023 was $4.45 million globally.",
                      "Ransomware attacks occur every 11 seconds on average worldwide.",
                      "The SSL/TLS protocol that secures HTTPS was created by Netscape in 1994.",
                      "Zero-day vulnerabilities are worth up to $2.5 million on the black market.",
                      "The 'Heartbleed' bug (2014) affected 17% of all secure web servers at the time.",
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
                  Security HOME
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
                      Practice in Virtual Lab
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Set up virtual machines (VirtualBox, VMWare) to practice security concepts safely.
                    Try platforms like TryHackMe or HackTheBox for hands-on learning!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Practicing
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Security Certifications
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Consider earning certifications: CompTIA Security+, CEH, CISSP, or OSCP.
                    They validate your security knowledge and boost your career!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Explore Certifications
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

export default NetworkSecurityIntroPage;