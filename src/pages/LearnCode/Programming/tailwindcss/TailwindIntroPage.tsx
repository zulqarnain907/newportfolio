// TailwindTutorialPage.tsx
import React, { useState } from 'react';
import TailwindComingSoonBanner from './TailwindComingSoon';

const TailwindTutorialPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('installation');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <TailwindComingSoonBanner/>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-10"></div>
        <div className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent animate-gradient">
              Tailwind CSS Tutorial
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Master the utility-first CSS framework that's changing how we build modern web interfaces
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
                Get Started Free
              </button>
              <button className="px-6 py-3 bg-white text-slate-700 rounded-lg font-semibold border border-slate-200 hover:bg-slate-50 transform hover:scale-105 transition-all duration-200">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Why Choose Tailwind CSS?</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Build beautiful interfaces without leaving your HTML</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                <span className="text-white text-xl">{feature.icon}</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Tutorial Tabs */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="border-b border-slate-200 dark:border-slate-700">
            <div className="flex flex-wrap">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 text-sm font-medium transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'text-blue-600 border-b-2 border-blue-600 dark:text-blue-400'
                      : 'text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="p-6">
            {activeTab === 'installation' && <InstallationTab />}
            {activeTab === 'basics' && <BasicsTab />}
            {activeTab === 'responsive' && <ResponsiveTab />}
            {activeTab === 'darkmode' && <DarkModeTab />}
          </div>
        </div>
      </div>

      {/* Code Examples */}
      <div className="container mx-auto px-4 py-16 bg-slate-800 dark:bg-slate-900 rounded-2xl my-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white">Live Code Example</h2>
          <p className="mt-2 text-slate-300">See Tailwind in action with this interactive component</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-slate-300 text-sm font-mono">
              <code>{`// Responsive Card Component
<div className="max-w-sm mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
  <div className="md:flex">
    <div className="md:shrink-0">
      <img className="h-48 w-full object-cover md:h-full md:w-48" 
           src="/api/placeholder/400/300" alt="Modern building" />
    </div>
    <div className="p-8">
      <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
        Tailwind CSS
      </div>
      <a href="#" className="block mt-1 text-lg leading-tight font-medium text-black hover:underline">
        Utility-first CSS framework
      </a>
      <p className="mt-2 text-slate-500">
        Rapidly build modern websites without ever leaving your HTML.
      </p>
    </div>
  </div>
</div>`}
              </code>
            </pre>
          </div>
          
          <div className="bg-white rounded-lg p-6 flex items-center justify-center">
            <LivePreviewCard />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Ready to Master Tailwind CSS?
          </h2>
          <p className="text-cyan-100 mb-6 max-w-md mx-auto">
            Join thousands of developers who are building better interfaces faster
          </p>
          <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-slate-100 transform hover:scale-105 transition-all duration-200">
            Start Learning Now
          </button>
        </div>
      </div>
    </div>
  );
};

// Tab Components
const InstallationTab = () => (
  <div className="space-y-4">
    <h3 className="text-xl font-semibold text-slate-800 dark:text-white">Quick Installation</h3>
    <div className="bg-slate-900 rounded-lg p-4">
      <pre className="text-slate-300 text-sm">
        <code>{`# Using npm
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind CSS
npx tailwindcss init

# Add Tailwind to your CSS
@tailwind base;
@tailwind components;
@tailwind utilities;`}
      </code></pre>
    </div>
    <p className="text-slate-600 dark:text-slate-300">
      Tailwind CSS can be installed via npm, yarn, or even via CDN for quick prototyping.
    </p>
  </div>
);

const BasicsTab = () => (
  <div className="space-y-4">
    <h3 className="text-xl font-semibold text-slate-800 dark:text-white">Core Concepts</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
        <h4 className="font-semibold text-slate-800 dark:text-white mb-2">Utility Classes</h4>
        <p className="text-sm text-slate-600 dark:text-slate-300">flex, pt-4, text-center, rotate-90</p>
      </div>
      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
        <h4 className="font-semibold text-slate-800 dark:text-white mb-2">Responsive Prefixes</h4>
        <p className="text-sm text-slate-600 dark:text-slate-300">sm:, md:, lg:, xl:, 2xl:</p>
      </div>
      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
        <h4 className="font-semibold text-slate-800 dark:text-white mb-2">State Variants</h4>
        <p className="text-sm text-slate-600 dark:text-slate-300">hover:, focus:, active:, disabled:</p>
      </div>
      <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4">
        <h4 className="font-semibold text-slate-800 dark:text-white mb-2">Dark Mode</h4>
        <p className="text-sm text-slate-600 dark:text-slate-300">dark:bg-gray-800 dark:text-white</p>
      </div>
    </div>
  </div>
);

const ResponsiveTab = () => (
  <div className="space-y-4">
    <h3 className="text-xl font-semibold text-slate-800 dark:text-white">Responsive Design</h3>
    <div className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-lg p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg text-center">
          <div className="text-sm text-slate-500 dark:text-slate-400">Mobile</div>
          <div className="font-semibold text-slate-800 dark:text-white">col-span-1</div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg text-center sm:block hidden">
          <div className="text-sm text-slate-500 dark:text-slate-400">Tablet</div>
          <div className="font-semibold text-slate-800 dark:text-white">col-span-2</div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg text-center lg:block hidden">
          <div className="text-sm text-slate-500 dark:text-slate-400">Desktop</div>
          <div className="font-semibold text-slate-800 dark:text-white">col-span-4</div>
        </div>
      </div>
    </div>
    <p className="text-slate-600 dark:text-slate-300">
      Use responsive prefixes to create designs that work on any screen size without writing media queries.
    </p>
  </div>
);

const DarkModeTab = () => (
  <div className="space-y-4">
    <h3 className="text-xl font-semibold text-slate-800 dark:text-white">Dark Mode Support</h3>
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
      <p className="text-slate-800 dark:text-white mb-4">
        This component automatically adapts to dark mode!
      </p>
      <div className="flex space-x-2">
        <span className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded text-sm">dark:bg-slate-800</span>
        <span className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded text-sm">dark:text-white</span>
      </div>
    </div>
  </div>
);

// Live Preview Component
const LivePreviewCard = () => (
  <div className="max-w-sm bg-white rounded-xl shadow-md overflow-hidden">
    <div className="md:flex">
      <div className="md:shrink-0">
        <img className="h-48 w-full object-cover md:h-full md:w-48" 
             src="https://picsum.photos/400/300?random=1" alt="Modern building" />
      </div>
      <div className="p-8">
        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
          Tailwind CSS
        </div>
        <a href="#" className="block mt-1 text-lg leading-tight font-medium text-black hover:underline">
          Utility-first CSS framework
        </a>
        <p className="mt-2 text-slate-500">
          Rapidly build modern websites without ever leaving your HTML.
        </p>
      </div>
    </div>
  </div>
);

// Data
const features = [
  { icon: "⚡", title: "Fast Development", description: "Build interfaces quickly with utility classes" },
  { icon: "📱", title: "Responsive", description: "Built-in responsive design for all devices" },
  { icon: "🎨", title: "Customizable", description: "Fully customizable with your design tokens" },
  { icon: "🚀", title: "Production Ready", description: "Purge unused styles for optimal performance" },
  { icon: "🔄", title: "Reusable", description: "Create reusable component abstractions" },
  { icon: "🌙", title: "Dark Mode", description: "Built-in dark mode support" },
];

const tabs = [
  { id: 'installation', label: 'Installation' },
  { id: 'basics', label: 'Core Basics' },
  { id: 'responsive', label: 'Responsive Design' },
  { id: 'darkmode', label: 'Dark Mode' },
];

export default TailwindTutorialPage;