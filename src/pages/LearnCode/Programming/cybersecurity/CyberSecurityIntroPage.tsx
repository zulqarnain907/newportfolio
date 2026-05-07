import React from 'react';
import EthicalHackingComingSoonBanner from '../ethicalhacking/ComingSoon';

const CyberSecurityTutorialPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
     <EthicalHackingComingSoonBanner/>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-purple-500/10 backdrop-blur-sm rounded-full px-4 py-2 border border-purple-500/30 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
              <span className="text-sm font-medium text-purple-300">Live Cybersecurity Tutorial</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-6">
              Master Cybersecurity
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
              Learn to protect digital assets, understand threats, and build secure systems from industry experts
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 transform hover:scale-105">
              coming soon
              </button>
              {/* <button className="px-8 py-3 border border-gray-600 rounded-lg font-semibold hover:border-purple-500 hover:text-purple-400 transition-all duration-300">
                Watch Demo
              </button> */}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t border-gray-800 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-400">500+</div>
              <div className="text-gray-400 mt-2">Tutorials</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-400">50+</div>
              <div className="text-gray-400 mt-2">Expert Instructors</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-400">10K+</div>
              <div className="text-gray-400 mt-2">Active Students</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-400">100%</div>
              <div className="text-gray-400 mt-2">Practical Labs</div>
            </div>
          </div>
        </div>
      </section>

      {/* What is Cybersecurity Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              What is <span className="text-purple-400">Cybersecurity?</span>
            </h2>
            <p className="text-gray-300 text-lg mb-4">
              Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks. 
              These attacks are usually aimed at accessing, changing, or destroying sensitive information; 
              extorting money from users; or interrupting normal business processes.
            </p>
            <p className="text-gray-300 text-lg">
              In today's connected world, cybersecurity is essential for individuals and organizations to 
              safeguard their digital assets and maintain privacy.
            </p>
          </div>
          <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                <p className="text-gray-300">Confidentiality - Ensuring data is accessible only to authorized users</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                <p className="text-gray-300">Integrity - Maintaining accuracy and completeness of data</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                <p className="text-gray-300">Availability - Ensuring systems and data are accessible when needed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Topics Section */}
      <section className="bg-gray-800/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What You'll Learn</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Comprehensive curriculum covering all essential cybersecurity domains
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Network Security",
                description: "Firewalls, IDS/IPS, VPNs, and secure network architecture",
                icon: "🌐",
                color: "from-blue-500 to-cyan-500"
              },
              {
                title: "Ethical Hacking",
                description: "Penetration testing, vulnerability assessment, and exploitation techniques",
                icon: "🔓",
                color: "from-purple-500 to-pink-500"
              },
              {
                title: "Cryptography",
                description: "Encryption algorithms, PKI, SSL/TLS, and secure communications",
                icon: "🔐",
                color: "from-green-500 to-emerald-500"
              },
              {
                title: "Web Security",
                description: "OWASP Top 10, SQL injection, XSS, and secure coding practices",
                icon: "🛡️",
                color: "from-red-500 to-orange-500"
              },
              {
                title: "Incident Response",
                description: "Detection, analysis, containment, and recovery strategies",
                icon: "🚨",
                color: "from-yellow-500 to-orange-500"
              },
              {
                title: "Security Compliance",
                description: "GDPR, HIPAA, ISO 27001, and security frameworks",
                icon: "📋",
                color: "from-indigo-500 to-purple-500"
              }
            ].map((topic, idx) => (
              <div key={idx} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
                <div className="text-4xl mb-4">{topic.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{topic.title}</h3>
                <p className="text-gray-400">{topic.description}</p>
                <div className={`mt-4 h-1 w-20 bg-gradient-to-r ${topic.color} rounded-full`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Learn Cybersecurity?</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            High demand, rewarding career, and the opportunity to make a difference
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700">
            <div className="text-3xl mb-3">💼</div>
            <h3 className="text-xl font-semibold mb-2">High Demand</h3>
            <p className="text-gray-400">3.5 million unfilled cybersecurity jobs globally by 2025</p>
          </div>
          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700">
            <div className="text-3xl mb-3">💰</div>
            <h3 className="text-xl font-semibold mb-2">Competitive Salary</h3>
            <p className="text-gray-400">Average cybersecurity salary 40% above IT industry average</p>
          </div>
          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="text-xl font-semibold mb-2">Make Impact</h3>
            <p className="text-gray-400">Protect critical infrastructure and people's digital lives</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20"></div>
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of students already learning cybersecurity on our platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300">
              Enroll Now - Free Trial
            </button>
            <button className="px-8 py-3 border border-gray-600 rounded-lg font-semibold hover:border-purple-500 hover:text-purple-400 transition-all duration-300">
              View Curriculum
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>© 2024 Cybersecurity Tutorial Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default CyberSecurityTutorialPage;