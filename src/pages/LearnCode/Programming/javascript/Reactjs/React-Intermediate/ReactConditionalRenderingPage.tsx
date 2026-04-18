import React, { useState } from 'react';

const ReactConditionalRenderingPage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<'admin' | 'user' | 'guest'>('guest');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<'profile' | 'settings' | 'notifications'>('profile');
  const [items, setItems] = useState<string[]>([]);
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const [score, setScore] = useState<number>(75);

  // Toggle login state
  const toggleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoggedIn(!isLoggedIn);
      setIsLoading(false);
    }, 1000);
  };

  // Add item to list
  const addItem = () => {
    setItems([...items, `Item ${items.length + 1}`]);
  };

  // Clear all items
  const clearItems = () => {
    setItems([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            React Conditional Rendering
          </h1>
          <p className="text-gray-600 text-lg">
            6 different techniques to conditionally render UI elements
          </p>
        </div>

        {/* Technique 1: If/Else Statement */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 border-l-4 border-red-500">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600 font-bold">
              1
            </span>
            If/Else Statement
          </h2>
          <div className="mb-4">
            {(() => {
              if (isLoggedIn) {
                return (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-700 font-medium">✅ Welcome back! You are logged in.</p>
                    <button
                      onClick={toggleLogin}
                      disabled={isLoading}
                      className="mt-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors disabled:opacity-50"
                    >
                      {isLoading ? 'Processing...' : 'Logout'}
                    </button>
                  </div>
                );
              } else {
                return (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <p className="text-gray-700 font-medium">👋 Please log in to continue.</p>
                    <button
                      onClick={toggleLogin}
                      disabled={isLoading}
                      className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors disabled:opacity-50"
                    >
                      {isLoading ? 'Processing...' : 'Login'}
                    </button>
                  </div>
                );
              }
            })()}
          </div>
          <div className="bg-gray-50 rounded p-3">
            <code className="text-sm text-gray-700">
              {'{(() => { if (condition) { return <Component /> } else { return <OtherComponent /> } })()}'}
            </code>
          </div>
        </div>

        {/* Technique 2: Ternary Operator */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 border-l-4 border-blue-500">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-blue-600 font-bold">
              2
            </span>
            Ternary Operator (condition ? true : false)
          </h2>
          <div className="mb-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-700">Notification Status:</span>
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
              >
                {showDetails ? 'Hide Details' : 'Show Details'}
              </button>
            </div>
            {showDetails ? (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 animate-fadeIn">
                <p className="text-blue-700">📧 You have 3 unread messages</p>
                <p className="text-blue-600 text-sm mt-1">Last message from: John Doe</p>
              </div>
            ) : (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p className="text-gray-500">Details are hidden. Click "Show Details" to view.</p>
              </div>
            )}
          </div>
          <div className="bg-gray-50 rounded p-3">
            <code className="text-sm text-gray-700">
              {'{condition ? <TrueComponent /> : <FalseComponent />}'}
            </code>
          </div>
        </div>

        {/* Technique 3: Logical && Operator */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 border-l-4 border-green-500">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 text-green-600 font-bold">
              3
            </span>
            Logical && (Short-circuit evaluation)
          </h2>
          <div className="mb-4">
            <div className="flex gap-2 mb-4">
              <button
                onClick={addItem}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
              >
                Add Item
              </button>
              <button
                onClick={clearItems}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
              >
                Clear All
              </button>
            </div>
            {items.length > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-800 mb-2">Items List ({items.length})</h3>
                <ul className="space-y-1">
                  {items.map((item, index) => (
                    <li key={index} className="text-green-700">• {item}</li>
                  ))}
                </ul>
              </div>
            )}
            {items.length === 0 && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center text-gray-500">
                No items to display. Click "Add Item" to create one.
              </div>
            )}
          </div>
          <div className="bg-gray-50 rounded p-3">
            <code className="text-sm text-gray-700">
              {'{condition && <Component />}'} <br />
              {'{condition === 0 && <Component />} // Be careful with 0!'}
            </code>
          </div>
        </div>

        {/* Technique 4: Switch Statement */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 border-l-4 border-yellow-500">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3 text-yellow-600 font-bold">
              4
            </span>
            Switch Statement (for multiple conditions)
          </h2>
          <div className="mb-4">
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setUserRole('admin')}
                className={`px-4 py-2 rounded transition-colors ${userRole === 'admin' ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Admin
              </button>
              <button
                onClick={() => setUserRole('user')}
                className={`px-4 py-2 rounded transition-colors ${userRole === 'user' ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                User
              </button>
              <button
                onClick={() => setUserRole('guest')}
                className={`px-4 py-2 rounded transition-colors ${userRole === 'guest' ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Guest
              </button>
            </div>
            <div className="rounded-lg p-4">
              {(() => {
                switch (userRole) {
                  case 'admin':
                    return (
                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                        <p className="text-purple-700 font-bold">👑 Admin Dashboard</p>
                        <p className="text-purple-600 text-sm">You have full access to all features.</p>
                        <div className="mt-2 flex gap-2">
                          <span className="bg-purple-200 text-purple-700 px-2 py-1 rounded text-xs">Manage Users</span>
                          <span className="bg-purple-200 text-purple-700 px-2 py-1 rounded text-xs">Settings</span>
                          <span className="bg-purple-200 text-purple-700 px-2 py-1 rounded text-xs">Analytics</span>
                        </div>
                      </div>
                    );
                  case 'user':
                    return (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-blue-700 font-bold">👤 User Panel</p>
                        <p className="text-blue-600 text-sm">You have access to your profile and content.</p>
                        <div className="mt-2 flex gap-2">
                          <span className="bg-blue-200 text-blue-700 px-2 py-1 rounded text-xs">View Profile</span>
                          <span className="bg-blue-200 text-blue-700 px-2 py-1 rounded text-xs">My Content</span>
                        </div>
                      </div>
                    );
                  case 'guest':
                    return (
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                        <p className="text-gray-700 font-bold">🌐 Guest View</p>
                        <p className="text-gray-600 text-sm">Limited access. Please sign up for more features.</p>
                        <div className="mt-2 flex gap-2">
                          <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">Browse</span>
                          <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">Sign Up</span>
                        </div>
                      </div>
                    );
                  default:
                    return null;
                }
              })()}
            </div>
          </div>
          <div className="bg-gray-50 rounded p-3">
            <code className="text-sm text-gray-700">
              {'{(() => { switch(value) { case "a": return <A />; case "b": return <B />; default: return <Default />; } })()}'}
            </code>
          </div>
        </div>

        {/* Technique 5: Element Variables */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 border-l-4 border-indigo-500">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3 text-indigo-600 font-bold">
              5
            </span>
            Element Variables (Store JSX in variables)
          </h2>
          <div className="mb-4">
            <div className="flex gap-2 mb-4">
              {['profile', 'settings', 'notifications'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab as any)}
                  className={`px-4 py-2 rounded capitalize transition-colors ${selectedTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
              {(() => {
                let content;
                if (selectedTab === 'profile') {
                  content = (
                    <div>
                      <h3 className="font-semibold text-indigo-800">Profile Information</h3>
                      <p className="text-indigo-600">Name: John Doe</p>
                      <p className="text-indigo-600">Email: john@example.com</p>
                    </div>
                  );
                } else if (selectedTab === 'settings') {
                  content = (
                    <div>
                      <h3 className="font-semibold text-indigo-800">Settings</h3>
                      <p className="text-indigo-600">Theme: Light Mode</p>
                      <p className="text-indigo-600">Language: English</p>
                    </div>
                  );
                } else {
                  content = (
                    <div>
                      <h3 className="font-semibold text-indigo-800">Notifications</h3>
                      <p className="text-indigo-600">Email notifications: On</p>
                      <p className="text-indigo-600">Push notifications: Off</p>
                    </div>
                  );
                }
                return content;
              })()}
            </div>
          </div>
          <div className="bg-gray-50 rounded p-3">
            <code className="text-sm text-gray-700">
              {'let content; if (condition) { content = <Component /> } return <div>{content}</div>'}
            </code>
          </div>
        </div>

        {/* Technique 6: Multiple Returns */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 border-l-4 border-pink-500">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mr-3 text-pink-600 font-bold">
              6
            </span>
            Multiple Returns (Early return pattern)
          </h2>
          <div className="mb-4">
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Score: {score}</label>
              <input
                type="range"
                min="0"
                max="100"
                value={score}
                onChange={(e) => setScore(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
            <ConditionalMessage score={score} />
          </div>
          <div className="bg-gray-50 rounded p-3">
            <code className="text-sm text-gray-700">
              {'if (condition) return <Component />; return <OtherComponent />;'}
            </code>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">When to use each technique?</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 border-b">Technique</th>
                  <th className="text-left p-3 border-b">Best Use Case</th>
                  <th className="text-left p-3 border-b">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-3 font-medium text-red-600">If/Else</td>
                  <td className="p-3 text-gray-600">Complex conditions with multiple blocks</td>
                  <td className="p-3 text-gray-500">Loading states, authentication flows</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-blue-600">Ternary</td>
                  <td className="p-3 text-gray-600">Simple true/false conditions</td>
                  <td className="p-3 text-gray-500">Button text, simple toggles</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-green-600">&& Operator</td>
                  <td className="p-3 text-gray-600">Conditional display of single element</td>
                  <td className="p-3 text-gray-500">Loading spinners, notifications</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-yellow-600">Switch</td>
                  <td className="p-3 text-gray-600">Multiple specific values</td>
                  <td className="p-3 text-gray-500">User roles, status codes</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-indigo-600">Element Variables</td>
                  <td className="p-3 text-gray-600">Dynamic content based on state</td>
                  <td className="p-3 text-gray-500">Tab components, step wizards</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-pink-600">Multiple Returns</td>
                  <td className="p-3 text-gray-600">Early validation/guard clauses</td>
                  <td className="p-3 text-gray-500">Authentication checks, permission gates</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// Separate component for Technique 6 to demonstrate multiple returns
const ConditionalMessage: React.FC<{ score: number }> = ({ score }) => {
  // Early return for invalid scores
  if (score < 0 || score > 100) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700">❌ Invalid score! Must be between 0 and 100.</p>
      </div>
    );
  }

  // Early return for failing grades
  if (score < 50) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700 font-bold">❌ Failed! Score: {score}%</p>
        <p className="text-red-600 text-sm">Better luck next time!</p>
      </div>
    );
  }

  // Early return for passing grades
  if (score >= 50 && score < 70) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-700 font-bold">⚠️ Passing! Score: {score}%</p>
        <p className="text-yellow-600 text-sm">Good, but you can do better!</p>
      </div>
    );
  }

  // Default return for excellent grades
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
      <p className="text-green-700 font-bold">🎉 Excellent! Score: {score}%</p>
      <p className="text-green-600 text-sm">Outstanding performance!</p>
    </div>
  );
};

export default ReactConditionalRenderingPage;