
import React from 'react';
import EthicalHackingComingSoonBanner from './ComingSoon';

const EthicalHackingPage: React.FC = () => {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white">
        <EthicalHackingComingSoonBanner/>
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Matrix-like background effect */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Ctext%20x%3D%2210%22%20y%3D%2220%22%20fill%3D%22%2300ff00%22%20font-size%3D%2210%22%3E01%3C/text%3E%3Ctext%20x%3D%2230%22%20y%3D%2240%22%20fill%3D%22%2300ff00%22%20font-size%3D%2210%22%3E10%3C/text%3E%3Ctext%20x%3D%2250%22%20y%3D%2260%22%20fill%3D%22%2300ff00%22%20font-size%3D%2210%22%3E01%3C/text%3E%3C/svg%3E')] bg-repeat opacity-20"></div>
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-green-500/10 backdrop-blur-sm rounded-full px-4 py-2 border border-green-500/30 mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-mono font-medium text-green-400"># Ethical Hacking Course</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="text-white">Become an</span>
                <br />
                <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Ethical Hacker
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 font-mono">
                Learn to think like a hacker to protect systems. Master penetration testing, 
                vulnerability assessment, and offensive security techniques.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105 font-mono">
                  Start Hacking →
                </button>
                <button className="px-8 py-3 border border-gray-700 rounded-lg font-semibold hover:border-green-500 hover:text-green-400 transition-all duration-300 font-mono">
                  View Syllabus
                </button>
              </div>
            </div>
          </div>
          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-green-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </section>
        {/* Stats Section */}
        <section className="border-t border-gray-800 border-b bg-black/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="group">
                <div className="text-3xl md:text-4xl font-bold text-green-400 font-mono">50+</div>
                <div className="text-gray-400 mt-2 text-sm">Practical Labs</div>
              </div>
              <div className="group">
                <div className="text-3xl md:text-4xl font-bold text-green-400 font-mono">20+</div>
                <div className="text-gray-400 mt-2 text-sm">Attack Vectors</div>
              </div>
              <div className="group">
                <div className="text-3xl md:text-4xl font-bold text-green-400 font-mono">100%</div>
                <div className="text-gray-400 mt-2 text-sm">Hands-on Training</div>
              </div>
              <div className="group">
                <div className="text-3xl md:text-4xl font-bold text-green-400 font-mono">24/7</div>
                <div className="text-gray-400 mt-2 text-sm">Lab Access</div>
              </div>
            </div>
          </div>
        </section>
        {/* What is Ethical Hacking Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block px-3 py-1 bg-green-500/20 rounded-full text-green-400 text-sm font-mono mb-4">
                DEFINITION
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                What is <span className="text-green-400">Ethical Hacking?</span>
              </h2>
              <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                Ethical hacking involves an authorized attempt to gain unauthorized access to a computer system, 
                application, or data. Ethical hackers use the same techniques and tools as malicious hackers 
                but with permission to improve security.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Also known as "white hat" hackers, they help organizations identify vulnerabilities before 
                cybercriminals can exploit them.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 font-mono">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-500 text-sm ml-2">terminal@hacker:~</span>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-green-400">$ whoami</p>
                  <p className="text-gray-300 ml-4">ethical_hacker</p>
                  <p className="text-green-400 mt-2">$ cat skills.txt</p>
                  <p className="text-gray-300 ml-4">- Penetration Testing</p>
                  <p className="text-gray-300 ml-4">- Vulnerability Assessment</p>
                  <p className="text-gray-300 ml-4">- Security Auditing</p>
                  <p className="text-gray-300 ml-4">- Exploit Development</p>
                  <p className="text-green-400 mt-2">$ sudo hack --authorized</p>
                  <p className="text-gray-300 ml-4">[✓] Permission granted. Proceeding with security assessment...</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Key Topics Section */}
        <section className="bg-black/40 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-block px-3 py-1 bg-green-500/20 rounded-full text-green-400 text-sm font-mono mb-4">
                CURRICULUM
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What You'll Learn</h2>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Master the complete ethical hacking methodology from reconnaissance to reporting
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Reconnaissance",
                  description: "Footprinting, OSINT, network scanning, and information gathering",
                  icon: "🔍",
                  tools: "Nmap, Shodan, Maltego",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  title: "Vulnerability Analysis",
                  description: "Identifying and assessing security weaknesses in systems",
                  icon: "🎯",
                  tools: "Nessus, OpenVAS, Nikto",
                  color: "from-yellow-500 to-orange-500"
                },
                {
                  title: "Exploitation",
                  description: "Gaining access through discovered vulnerabilities",
                  icon: "💀",
                  tools: "Metasploit, Searchsploit",
                  color: "from-red-500 to-pink-500"
                },
                {
                  title: "Web Application Hacking",
                  description: "OWASP Top 10, SQLi, XSS, CSRF, and more",
                  icon: "🌐",
                  tools: "Burp Suite, OWASP ZAP",
                  color: "from-purple-500 to-indigo-500"
                },
                {
                  title: "Privilege Escalation",
                  description: "Gaining higher access levels on compromised systems",
                  icon: "⬆️",
                  tools: "LinPEAS, WinPEAS",
                  color: "from-orange-500 to-red-500"
                },
                {
                  title: "Wireless & Network Hacking",
                  description: "Attacking and securing WiFi networks",
                  icon: "📡",
                  tools: "Aircrack-ng, Wireshark",
                  color: "from-green-500 to-emerald-500"
                }
              ].map((topic, idx) => (
                <div key={idx} className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-green-500/50 transition-all duration-300 hover:transform hover:-translate-y-1">
                  <div className="text-4xl mb-4">{topic.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{topic.title}</h3>
                  <p className="text-gray-400 text-sm mb-3">{topic.description}</p>
                  <div className="text-xs font-mono text-green-500">🔧 {topic.tools}</div>
                  <div className={`mt-4 h-0.5 w-16 bg-gradient-to-r ${topic.color} rounded-full`}></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Tools Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 bg-green-500/20 rounded-full text-green-400 text-sm font-mono mb-4">
              INDUSTRY TOOLS
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tools You'll Master</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Hands-on training with professional penetration testing tools
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Nmap", desc: "Network Discovery", icon: "🌐" },
              { name: "Metasploit", desc: "Exploitation Framework", icon: "⚡" },
              { name: "Burp Suite", desc: "Web Security Testing", icon: "🎯" },
              { name: "Wireshark", desc: "Packet Analysis", icon: "📡" },
              { name: "John the Ripper", desc: "Password Cracking", icon: "🔓" },
              { name: "Sqlmap", desc: "SQL Injection", icon: "🗄️" },
              { name: "Aircrack-ng", desc: "WiFi Security", icon: "📶" },
              { name: "Hydra", desc: "Brute Force", icon: "💪" }
            ].map((tool, idx) => (
              <div key={idx} className="bg-gray-800/30 rounded-lg p-4 text-center border border-gray-700 hover:border-green-500/50 hover:bg-gray-800/50 transition-all duration-300">
                <div className="text-2xl mb-2">{tool.icon}</div>
                <div className="font-mono font-semibold text-green-400 text-sm">{tool.name}</div>
                <div className="text-gray-500 text-xs mt-1">{tool.desc}</div>
              </div>
            ))}
          </div>
        </section>
        {/* Certification Path */}
        <section className="bg-black/40 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-block px-3 py-1 bg-green-500/20 rounded-full text-green-400 text-sm font-mono mb-4">
                CERTIFICATION PATH
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Industry Certifications</h2>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Validate your skills with globally recognized certifications
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "CEH", full: "Certified Ethical Hacker", level: "Intermediate", color: "from-red-500 to-orange-500" },
                { name: "OSCP", full: "Offensive Security Certified Professional", level: "Advanced", color: "from-orange-500 to-yellow-500" },
                { name: "GPEN", full: "GIAC Penetration Tester", level: "Expert", color: "from-yellow-500 to-green-500" }
              ].map((cert, idx) => (
                <div key={idx} className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 hover:border-green-500/50 transition-all duration-300">
                  <div className={`text-3xl font-bold bg-gradient-to-r ${cert.color} bg-clip-text text-transparent mb-2`}>
                    {cert.name}
                  </div>
                  <p className="text-white font-semibold text-sm mb-2">{cert.full}</p>
                  <p className="text-gray-500 text-xs">{cert.level}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Lab Environment */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 rounded-2xl p-8 md:p-12 border border-green-500/30">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-block px-3 py-1 bg-green-500/20 rounded-full text-green-400 text-sm font-mono mb-4">
                  VIRTUAL LAB
                </div>
                <h2 className="text-3xl font-bold mb-4">Practice in Safe Environment</h2>
                <p className="text-gray-300 mb-4">
                  Our virtual lab provides a legal and safe environment to practice hacking techniques 
                  on intentionally vulnerable machines.
                </p>
                <ul className="space-y-2">
                  {["Isolated network environment", "50+ vulnerable machines", "Capture The Flag (CTF) challenges", "Real-world scenarios"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-300">
                      <span className="text-green-400">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-black/50 rounded-xl p-6 font-mono border border-gray-700">
                <div className="text-green-400 text-sm mb-2">$ ./start-lab.sh</div>
                <div className="text-gray-400 text-xs space-y-1">
                  <p>[+] Starting virtual environment...</p>
                  <p>[+] Deploying target machine: 10.10.10.25</p>
                  <p>[+] Tools loaded: 156 modules</p>
                  <p className="text-green-400">[✓] Lab ready. Good luck, hacker!</p>
                  <p className="text-yellow-500 mt-2">$ nmap -sV 10.10.10.25</p>
                  <p className="text-gray-500">Starting Nmap 7.94...</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 to-emerald-600/10"></div>
          <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Think Like a Hacker?
            </h2>
            <p className="text-xl text-gray-300 mb-8 font-mono">
              Join the next generation of cybersecurity professionals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300 font-mono">
                Start Free Hacking Lab →
              </button>
              <button className="px-8 py-3 border border-gray-700 rounded-lg font-semibold hover:border-green-500 hover:text-green-400 transition-all duration-300 font-mono">
                Watch Course Preview
              </button>
            </div>
            <p className="text-gray-500 text-sm mt-6">* No credit card required. 7-day free trial.</p>
          </div>
        </section>
        {/* Footer */}
        <footer className="border-t border-gray-800 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm font-mono">
            <p>© 2024 Ethical Hacking Academy. For educational purposes only. Always hack responsibly.</p>
            <p className="mt-2 text-xs">⚠️ All training is conducted in authorized environments only</p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default EthicalHackingPage;