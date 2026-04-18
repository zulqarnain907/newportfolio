import React, { useRef, useState, useEffect, forwardRef, useImperativeHandle } from 'react';

// Child component using forwardRef
interface CustomInputProps {
  label: string;
  placeholder?: string;
  error?: string;
}

const CustomInput = forwardRef<HTMLInputElement, CustomInputProps>(
  ({ label, placeholder, error }, ref) => {
    return (
      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-2">{label}</label>
        <input
          ref={ref}
          type="text"
          placeholder={placeholder}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
            error
              ? 'border-red-500 focus:ring-red-200'
              : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
          }`}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
    );
  }
);

CustomInput.displayName = 'CustomInput';

// Component with imperative handle
export interface FancyInputHandle {
  focus: () => void;
  clear: () => void;
  getValue: () => string;
  setValue: (value: string) => void;
}

interface FancyInputProps {
  label: string;
  initialValue?: string;
}

const FancyInput = forwardRef<FancyInputHandle, FancyInputProps>(({ label, initialValue = '' }, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(initialValue);

  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current?.focus();
    },
    clear: () => {
      setValue('');
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    },
    getValue: () => {
      return value;
    },
    setValue: (newValue: string) => {
      setValue(newValue);
      if (inputRef.current) {
        inputRef.current.value = newValue;
      }
    }
  }));

  return (
    <div className="mb-4">
      <label className="block text-gray-700 font-medium mb-2">{label}</label>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-500 transition-all"
      />
    </div>
  );
});

FancyInput.displayName = 'FancyInput';

// Auto-focus textarea component
const AutoFocusTextarea = forwardRef<HTMLTextAreaElement, { placeholder?: string }>(
  ({ placeholder }, ref) => {
    return (
      <textarea
        ref={ref}
        placeholder={placeholder}
        rows={4}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-500 transition-all resize-none"
      />
    );
  }
);

AutoFocusTextarea.displayName = 'AutoFocusTextarea';

const ReactForwardRefPage: React.FC = () => {
  // Refs for different elements
  const inputRef = useRef<HTMLInputElement>(null);
  const customInputRef = useRef<HTMLInputElement>(null);
  const fancyInputRef = useRef<FancyInputHandle>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const divRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [inputValue, setInputValue] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [refCount, setRefCount] = useState(0);

  // Count refs on mount
  useEffect(() => {
    const refs = [inputRef, customInputRef, fancyInputRef, textareaRef, divRef, videoRef];
    const validRefs = refs.filter(ref => ref.current !== null);
    setRefCount(validRefs.length);
  }, []);

  // Focus handlers
  const focusRegularInput = () => {
    inputRef.current?.focus();
  };

  const focusCustomInput = () => {
    customInputRef.current?.focus();
  };

  const focusTextarea = () => {
    textareaRef.current?.focus();
  };

  const focusFancyInput = () => {
    fancyInputRef.current?.focus();
  };

  // Fancy input handlers
  const clearFancyInput = () => {
    fancyInputRef.current?.clear();
  };

  const getFancyInputValue = () => {
    const value = fancyInputRef.current?.getValue();
    alert(`Current value: "${value || 'empty'}"`);
  };

  const setFancyInputValue = () => {
    fancyInputRef.current?.setValue('Hello from parent!');
  };

  // Scroll handler
  const scrollToTop = () => {
    divRef.current?.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToBottom = () => {
    if (divRef.current) {
      divRef.current.scrollTo({
        top: divRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  // Video handlers
  const playVideo = () => {
    videoRef.current?.play();
    setIsPlaying(true);
  };

  const pauseVideo = () => {
    videoRef.current?.pause();
    setIsPlaying(false);
  };

  const resetVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            useRef & forwardRef in React
          </h1>
          <p className="text-gray-600 text-lg">
            Access DOM elements directly and pass refs through components
          </p>
          <div className="inline-block bg-indigo-100 rounded-full px-4 py-1 mt-2">
            <span className="text-indigo-700 text-sm">
              Active refs: {refCount} / 6
            </span>
          </div>
        </div>

        {/* What are Refs? */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg shadow-lg p-6 mb-8 text-white">
          <h2 className="text-2xl font-bold mb-3">📌 What are Refs?</h2>
          <p className="text-blue-100 mb-4">
            Refs provide a way to access DOM nodes or React elements directly without using props. 
            They're useful for managing focus, text selection, media playback, animations, and integrating with third-party DOM libraries.
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="bg-white/10 rounded p-3">
              <span className="font-bold">✅ When to use refs:</span>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>Managing focus, text selection</li>
                <li>Triggering imperative animations</li>
                <li>Integrating with third-party DOM libraries</li>
                <li>Storing mutable values that don't trigger re-renders</li>
              </ul>
            </div>
            <div className="bg-white/10 rounded p-3">
              <span className="font-bold">❌ When NOT to use refs:</span>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>For data that should be displayed in the UI</li>
                <li>Instead of state for reactive values</li>
                <li>For props that should be declarative</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Example 1: Basic useRef */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-blue-500">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2 text-blue-600 font-bold">
                1
              </span>
              Basic useRef - Focus Management
            </h3>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Regular Input</label>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type something..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 transition-all mb-3"
              />
              <div className="flex gap-2">
                <button
                  onClick={focusRegularInput}
                  className="flex-1 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                >
                  Focus Input
                </button>
                <button
                  onClick={() => inputRef.current?.select()}
                  className="flex-1 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
                >
                  Select Text
                </button>
              </div>
            </div>
            <div className="bg-blue-50 rounded p-3 mt-3">
              <code className="text-sm text-blue-800">
                const inputRef = useRef&lt;HTMLInputElement&gt;(null);<br />
                inputRef.current?.focus();
              </code>
            </div>
          </div>

          {/* Example 2: forwardRef */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-purple-500">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-2 text-purple-600 font-bold">
                2
              </span>
              forwardRef - Custom Input Component
            </h3>
            <CustomInput
              ref={customInputRef}
              label="Custom Input with forwardRef"
              placeholder="Click the button to focus me"
              error=""
            />
            <div className="flex gap-2">
              <button
                onClick={focusCustomInput}
                className="flex-1 bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
              >
                Focus Custom Input
              </button>
              <button
                onClick={() => {
                  if (customInputRef.current) {
                    customInputRef.current.value = 'Programmatically set!';
                  }
                }}
                className="flex-1 bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 transition-colors"
              >
                Set Value
              </button>
            </div>
            <div className="bg-purple-50 rounded p-3 mt-3">
              <code className="text-sm text-purple-800">
                const CustomInput = forwardRef&lt;HTMLInputElement, Props&gt;(...)<br />
                {'<CustomInput ref={customInputRef} />'}
              </code>
            </div>
          </div>

          {/* Example 3: useImperativeHandle */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-pink-500">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center mr-2 text-pink-600 font-bold">
                3
              </span>
              useImperativeHandle - Custom Methods
            </h3>
            <FancyInput
              ref={fancyInputRef}
              label="Fancy Input with Imperative Handle"
              initialValue=""
            />
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                onClick={focusFancyInput}
                className="bg-pink-500 text-white px-3 py-2 rounded hover:bg-pink-600 transition-colors text-sm"
              >
                Focus
              </button>
              <button
                onClick={clearFancyInput}
                className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition-colors text-sm"
              >
                Clear
              </button>
              <button
                onClick={getFancyInputValue}
                className="bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600 transition-colors text-sm"
              >
                Get Value
              </button>
              <button
                onClick={setFancyInputValue}
                className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 transition-colors text-sm"
              >
                Set Value
              </button>
            </div>
            <div className="bg-pink-50 rounded p-3 mt-3">
              <code className="text-sm text-pink-800">
                useImperativeHandle(ref, () =&gt; ({'{{'} focus, clear, getValue {'}}'}) )
              </code>
            </div>
          </div>

          {/* Example 4: Textarea Ref */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-green-500">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-2 text-green-600 font-bold">
                4
              </span>
              Auto-focus Textarea
            </h3>
            <AutoFocusTextarea
              ref={textareaRef}
              placeholder="This textarea can be focused from parent..."
            />
            <div className="flex gap-2 mt-3">
              <button
                onClick={focusTextarea}
                className="flex-1 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
              >
                Focus Textarea
              </button>
              <button
                onClick={() => {
                  if (textareaRef.current) {
                    textareaRef.current.value = '';
                  }
                }}
                className="flex-1 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
              >
                Clear Textarea
              </button>
            </div>
            <div className="bg-green-50 rounded p-3 mt-3">
              <code className="text-sm text-green-800">
                {'<textarea ref={textareaRef} />'} <br />
                textareaRef.current?.focus()
              </code>
            </div>
          </div>

          {/* Example 5: Scrollable Div */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-orange-500">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-2 text-orange-600 font-bold">
                5
              </span>
              Scroll Management with Ref
            </h3>
            <div
              ref={divRef}
              className="h-48 overflow-y-auto border border-gray-200 rounded-lg p-3 mb-3 bg-gray-50"
            >
              <div className="space-y-2">
                <p className="text-gray-700">Line 1: Lorem ipsum dolor sit amet</p>
                <p className="text-gray-700">Line 2: Consectetur adipiscing elit</p>
                <p className="text-gray-700">Line 3: Sed do eiusmod tempor incididunt</p>
                <p className="text-gray-700">Line 4: Ut labore et dolore magna aliqua</p>
                <p className="text-gray-700">Line 5: Ut enim ad minim veniam</p>
                <p className="text-gray-700">Line 6: Quis nostrud exercitation ullamco</p>
                <p className="text-gray-700">Line 7: Laboris nisi ut aliquip ex ea commodo</p>
                <p className="text-gray-700">Line 8: Duis aute irure dolor in reprehenderit</p>
                <p className="text-gray-700">Line 9: Voluptate velit esse cillum dolore</p>
                <p className="text-gray-700">Line 10: Eu fugiat nulla pariatur</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={scrollToTop}
                className="flex-1 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
              >
                Scroll to Top
              </button>
              <button
                onClick={scrollToBottom}
                className="flex-1 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
              >
                Scroll to Bottom
              </button>
            </div>
            <div className="bg-orange-50 rounded p-3 mt-3">
              <code className="text-sm text-orange-800">
                divRef.current?.scrollTo({'{{'} top: 0, behavior: 'smooth' {'}}'})
              </code>
            </div>
          </div>

          {/* Example 6: Video Player */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-red-500">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-2 text-red-600 font-bold">
                6
              </span>
              Media Control with Ref
            </h3>
            <video
              ref={videoRef}
              className="w-full rounded-lg mb-3 bg-black"
              controls={false}
              src="https://www.w3schools.com/html/mov_bbb.mp4"
            >
              Your browser does not support the video tag.
            </video>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={playVideo}
                disabled={isPlaying}
                className="bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600 transition-colors disabled:opacity-50 text-sm"
              >
                Play
              </button>
              <button
                onClick={pauseVideo}
                disabled={!isPlaying}
                className="bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600 transition-colors disabled:opacity-50 text-sm"
              >
                Pause
              </button>
              <button
                onClick={resetVideo}
                className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition-colors text-sm"
              >
                Reset
              </button>
            </div>
            <div className="bg-red-50 rounded p-3 mt-3">
              <code className="text-sm text-red-800">
                videoRef.current?.play()<br />
                videoRef.current?.pause()<br />
                videoRef.current.currentTime = 0
              </code>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">useRef vs createRef vs forwardRef</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 border-b">Hook/Method</th>
                  <th className="text-left p-3 border-b">Use Case</th>
                  <th className="text-left p-3 border-b">Key Feature</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-3 font-medium text-blue-600">useRef</td>
                  <td className="p-3 text-gray-600">Access DOM nodes in functional components</td>
                  <td className="p-3 text-gray-500">Persists across re-renders, doesn't trigger re-renders</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-purple-600">forwardRef</td>
                  <td className="p-3 text-gray-600">Pass refs through custom components</td>
                  <td className="p-3 text-gray-500">Allows parent to access child's DOM node</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-pink-600">useImperativeHandle</td>
                  <td className="p-3 text-gray-600">Customize exposed ref methods</td>
                  <td className="p-3 text-gray-500">Control what parent can do with ref</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-gray-600">createRef</td>
                  <td className="p-3 text-gray-600">Class components (legacy)</td>
                  <td className="p-3 text-gray-500">Creates new ref on every render</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Best Practices */}
        <div className="mt-6 bg-yellow-50 rounded-lg shadow p-4 border border-yellow-200">
          <h4 className="font-semibold text-yellow-800 mb-2">💡 Best Practices with Refs:</h4>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Use refs sparingly - prefer declarative React patterns when possible</li>
            <li>• Don't overuse refs for data that should be in state</li>
            <li>• Always check if ref.current exists before accessing properties</li>
            <li>• Use useImperativeHandle to limit what parent components can do with refs</li>
            <li>• Clean up refs when unmounting components (especially with intervals/event listeners)</li>
            <li>• TypeScript provides great type safety for refs - use proper generic types</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReactForwardRefPage;