import React, { useState } from 'react';

const ReactCSSPage: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'inline' | 'module' | 'styled'>('inline');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [count, setCount] = useState(0);

  return (
    <div className={`
      max-w-6xl mx-auto p-5 font-sans min-h-screen transition-all duration-300
      ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}
    `}>
      {/* Header Section */}
      <div className="text-center py-10 px-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl mb-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold mb-2">React CSS Demo</h1>
        <p className="text-lg opacity-90">Styling React Components with Tailwind CSS</p>
      </div>

      {/* Dark Mode Toggle */}
      <div className="flex justify-end mb-6">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`
            px-4 py-2 rounded-lg font-medium transition-all duration-200
            ${isDarkMode 
              ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300' 
              : 'bg-gray-800 text-white hover:bg-gray-700'
            }
          `}
        >
          {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-3 mb-8 border-b border-gray-200 dark:border-gray-700 pb-3">
        {(['inline', 'module', 'styled'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              px-6 py-2 rounded-lg font-medium transition-all duration-200 capitalize
              ${activeTab === tab 
                ? 'bg-purple-600 text-white shadow-md' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
              }
            `}
          >
            {tab} CSS
          </button>
        ))}
      </div>

      {/* Counter Section */}
      <div className="mb-8 p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">Interactive Counter</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCount(count - 1)}
            className="w-12 h-12 rounded-full bg-red-500 text-white text-2xl font-bold hover:bg-red-600 transition-colors"
          >
            -
          </button>
          <span className="text-3xl font-mono font-bold min-w-[80px] text-center">{count}</span>
          <button
            onClick={() => setCount(count + 1)}
            className="w-12 h-12 rounded-full bg-green-500 text-white text-2xl font-bold hover:bg-green-600 transition-colors"
          >
            +
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-4 py-2 rounded-lg bg-gray-500 text-white hover:bg-gray-600 transition-colors ml-4"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            onMouseEnter={() => setHoveredItem(item)}
            onMouseLeave={() => setHoveredItem(null)}
            className={`
              p-6 rounded-xl transition-all duration-300 cursor-pointer
              ${hoveredItem === item 
                ? 'transform -translate-y-2 shadow-xl bg-purple-50 dark:bg-purple-900/20' 
                : 'shadow-md bg-white dark:bg-gray-800'
              }
              border border-gray-200 dark:border-gray-700
            `}
          >
            <div className="text-4xl mb-3">
              {item === 1 ? '🎨' : item === 2 ? '⚡' : '🚀'}
            </div>
            <h3 className="text-xl font-bold mb-2">Card {item}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {item === 1 
                ? 'Beautiful styling with Tailwind CSS' 
                : item === 2 
                ? 'Responsive and mobile-first design'
                : 'Utility-first CSS framework'
              }
            </p>
            <button className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors w-full">
              Learn More
            </button>
          </div>
        ))}
      </div>

      {/* Dynamic Content based on Active Tab */}
      <div className="mt-8 p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-semibold mb-4">
          {activeTab === 'inline' && '🎯 Inline Tailwind CSS'}
          {activeTab === 'module' && '📦 CSS Modules (with Tailwind)'}
          {activeTab === 'styled' && '💅 Styled Components + Tailwind'}
        </h2>
        
        {activeTab === 'inline' && (
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
              <p className="font-medium text-blue-700 dark:text-blue-300">
                Using inline Tailwind classes directly in className
              </p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Tailwind's utility classes are applied directly to elements, making styling fast and consistent.
              </p>
            </div>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
              {`<div className="p-4 bg-blue-100 rounded-lg shadow-md hover:shadow-lg transition-shadow">
  <h2 className="text-xl font-bold text-gray-800">Hello Tailwind!</h2>
  <p className="text-gray-600 mt-2">Utility-first CSS in action</p>
</div>`}
            </pre>
          </div>
        )}

        {activeTab === 'module' && (
          <div className="space-y-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
              <p className="font-medium text-green-700 dark:text-green-300">
                CSS Modules with Tailwind (via @apply directive)
              </p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Combine Tailwind utilities with component-scoped CSS modules for better organization.
              </p>
            </div>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
              {`/* Component.module.css */
.card {
  @apply p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all;
}

.title {
  @apply text-2xl font-bold text-gray-800 mb-4;
}`}
            </pre>
          </div>
        )}

        {activeTab === 'styled' && (
          <div className="space-y-4">
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-l-4 border-purple-500">
              <p className="font-medium text-purple-700 dark:text-purple-300">
                Styled Components with Tailwind (twin.macro or className)
              </p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Use Tailwind classes within styled-components for dynamic theming and scoped styles.
              </p>
            </div>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
              {`import styled from 'styled-components';
import tw from 'twin.macro';

const Button = styled.button\`
  \${tw\`px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors\`}
  \${props => props.primary && tw\`bg-blue-600\`}
\`;`}
            </pre>
          </div>
        )}
      </div>

      {/* Feature List */}
      <div className="mt-8 p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-semibold mb-4">✨ Tailwind CSS Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Utility-first approach',
            'Responsive design made easy',
            'Dark mode support',
            'Customizable configuration',
            'Small production CSS (PurgeCSS)',
            'Excellent developer experience'
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <span className="text-green-500 text-xl">✓</span>
              <span className="text-gray-700 dark:text-gray-300">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 pt-6 text-center text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
        <p>React + Tailwind CSS Demo | Built with ❤️ using inline Tailwind classes</p>
        <div className="flex justify-center gap-6 mt-3">
          <span className="text-sm">🎨 Fully responsive</span>
          <span className="text-sm">🌙 Dark mode ready</span>
          <span className="text-sm">⚡ Interactive components</span>
        </div>
      </footer>
    </div>
  );
};

export default ReactCSSPage;