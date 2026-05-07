import React, { useState, useEffect } from 'react';

interface ComingSoonPopupProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName?: string;
  expectedDate?: string;
}

const ComingSoonPopup: React.FC<ComingSoonPopupProps> = ({ 
  isOpen, 
  onClose, 
  serviceName = "this service",
  expectedDate = "coming months"
}) => {

  const [daysLeft, setDaysLeft] = useState(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Calculate days until launch (example: 30 days from now)
      const launchDate = new Date();
      launchDate.setDate(launchDate.getDate() + 30);
      const today = new Date();
      const diffTime = launchDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysLeft(diffDays);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (email) {
  //     setIsSubmitted(true);
  //     setTimeout(() => {
  //       setIsSubmitted(false);
  //       setEmail('');
  //       onClose();
  //     }, 2000);
  //   }
  // };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Popup Container */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full transform transition-all animate-in fade-in zoom-in duration-300">
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Content */}
          <div className="p-8 text-center">
            {/* Animated Icon */}
            <div className="mb-6 relative">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full animate-pulse">
                <span className="text-5xl">🚀</span>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                <span className="text-sm">⭐</span>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Coming Soon!
            </h2>
            
            {/* Message */}
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our team is working hard to bring you{' '}
              <span className="font-semibold text-blue-600">{serviceName}</span>
              . We're making great progress and it will be available in the{' '}
              <span className="font-semibold text-purple-600">{expectedDate}</span>
              .
            </p>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Development Progress</span>
                <span>70%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full animate-shimmer"
                  style={{ width: '70%' }}
                ></div>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-600 mb-2">Expected Launch In</p>
              <div className="flex justify-center gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{daysLeft}</div>
                  <div className="text-xs text-gray-500">Days</div>
                </div>
              
              
              </div>
            </div>

        
            {/* Features List */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-3">What to expect:</p>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-700">
                  ⚡ Blazing Fast
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-700">
                  🔒 Secure
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-700">
                  📊 Analytics
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-700">
                  🤖 AI-Powered
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style >{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};

// Alternative Variation 1: Minimalist Version
export const MinimalComingSoonPopup: React.FC<ComingSoonPopupProps> = ({ 
  isOpen, 
  onClose, 
  serviceName = "this service" 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-xl shadow-xl max-w-sm w-full p-8">
          <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="text-center">
            <div className="text-5xl mb-4">🔧</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Coming Soon</h3>
            <p className="text-gray-600 text-sm">
              {serviceName} is currently under development. We'll be ready soon!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Alternative Variation 2: Feature-Rich Version
export const FeatureRichComingSoon: React.FC<ComingSoonPopupProps> = ({ 
  isOpen, 
  onClose, 
  serviceName = "our platform" 
}) => {
  const [email, setEmail] = useState('');

  const features = [
    { name: "Real-time Analytics", icon: "📈", status: "90%" },
    { name: "API Access", icon: "🔌", status: "75%" },
    { name: "Dashboard", icon: "📊", status: "95%" },
    { name: "Mobile App", icon: "📱", status: "60%" },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black bg-opacity-60" onClick={onClose}></div>
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <button
            onClick={onClose}
            className="sticky top-0 float-right m-4 z-10 bg-white rounded-full p-1 shadow-md hover:shadow-lg transition"
          >
            <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="p-8 pt-0">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-100 rounded-full mb-4">
                <span className="text-4xl">🏗️</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Exciting Things Ahead!</h2>
              <p className="text-gray-600">
                We're building something amazing. {serviceName} is launching soon with powerful features.
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <p className="font-semibold text-gray-700 text-sm">Feature Progress:</p>
              {features.map((feature, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="flex items-center gap-1">
                      {feature.icon} {feature.name}
                    </span>
                    <span className="text-gray-500">{feature.status}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: feature.status }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you!'); setEmail(''); }} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for early access"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                required
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition"
              >
                Get Early Access 🎁
              </button>
            </form>

            <p className="text-xs text-gray-400 text-center mt-4">
              No spam, just launch updates. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Alternative Variation 3: Developer/Product Update Style
export const ProductUpdatePopup: React.FC<ComingSoonPopupProps> = ({ 
  isOpen, 
  onClose, 
  serviceName = "new feature" 
}) => {
  const updates = [
    { date: "Week 1", status: "✅", description: "Core infrastructure setup" },
    { date: "Week 2", status: "✅", description: "Database integration" },
    { date: "Week 3", status: "🔄", description: "API development (in progress)" },
    { date: "Week 4", status: "⏳", description: "UI/UX design implementation" },
    { date: "Week 5", status: "⏳", description: "Testing & QA" },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="text-center mb-6">
            <div className="text-5xl mb-3">🚧</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Under Construction</h3>
            <p className="text-gray-500 text-sm">Our team is working hard on {serviceName}</p>
          </div>

          <div className="space-y-2 mb-6">
            <p className="text-sm font-semibold text-gray-700">Development Status:</p>
            {updates.map((update, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm">
                <span className="w-12 text-gray-500">{update.date}</span>
                <span className="text-lg">{update.status}</span>
                <span className="text-gray-700">{update.description}</span>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <p className="text-sm text-blue-800">
              💡 Want to be notified when we launch? 
              <button className="ml-1 font-semibold underline hover:no-underline">
                Sign up here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonPopup;