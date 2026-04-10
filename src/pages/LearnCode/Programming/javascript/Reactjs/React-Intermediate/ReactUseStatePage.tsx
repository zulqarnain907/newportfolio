
import {AlertCircle, Code } from 'lucide-react';

const ReactUseStatePage = () => {
  return (
    <div className="flex-1 bg-white min-h-screen font-sans text-slate-900">
      {/* Top Breadcrumb Navigation */}
      <div className="max-w-5xl mx-auto px-4 pt-6">
        <nav className="flex items-center text-sm text-gray-500 mb-6 space-x-2">
          <span className="hover:text-[#00ab66] cursor-pointer">Home</span>
          <span>/</span>
          <span className="hover:text-[#00ab66] cursor-pointer">React</span>
          <span>/</span>
          <span className="text-slate-900 font-semibold tracking-wide">React useState</span>
        </nav>

        {/* W3-Style Top Navigation Buttons */}
        <div className="flex justify-between items-center mb-8 border-b pb-6">
          <button className="flex items-center px-6 py-2 bg-[#f1f1f1] hover:bg-gray-200 text-slate-800 rounded transition-colors font-medium shadow-sm">
            ❮ <span className="ml-2">Previous</span>
          </button>
          <button className="flex items-center px-8 py-2 bg-[#00ab66] hover:bg-[#019459] text-white rounded transition-all font-medium shadow-sm">
            Next <span className="ml-2">❯</span>
          </button>
        </div>

        {/* Hero Section */}
        <div className="bg-[#eefdf8] rounded-xl p-8 mb-10 border-l-8 border-[#00ab66]">
          <span className="inline-block bg-[#00ab66] text-white text-[11px] font-bold px-3 py-1 rounded mb-4">
            TUTORIAL
          </span>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">React <span className="text-[#00ab66]">useState</span> Hook</h1>
          <p className="text-xl text-slate-700 leading-relaxed">
            The React <code>useState</code> Hook allows you to track state in a function component. 
            State generally refers to data or properties that need to be tracked in an application.
          </p>
        </div>

        <hr className="my-10 border-gray-100" />

        {/* Section 1: Introduction */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-slate-800">What is a Hook?</h2>
          <p className="text-lg text-slate-600 mb-4">
            Hooks were added to React in version 16.8. They allow function components to have access to state and other React features. Because of this, class components are generally no longer needed.
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 flex items-start space-x-3">
            <AlertCircle className="text-blue-500 mt-1 flex-shrink-0" size={20} />
            <p className="text-blue-800 text-sm italic">
              <strong>Note:</strong> Hooks can only be used inside function components. You cannot use Hooks inside a class component.
            </p>
          </div>
        </section>

        {/* Section 2: Usage & Example */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-slate-800">Import <code>useState</code></h2>
          <p className="text-lg text-slate-600 mb-6">
            To use the <code>useState</code> Hook, we first need to <code>import</code> it into our component.
          </p>
          
          <div className="bg-[#282c34] rounded-lg shadow-xl overflow-hidden mb-6">
            <div className="bg-[#21252b] px-4 py-3 flex items-center justify-between border-b border-gray-700">
              <span className="text-gray-400 text-sm font-mono flex items-center">
                <Code size={16} className="mr-2" /> App.js
              </span>
            </div>
            <pre className="p-6 text-base font-mono leading-relaxed overflow-x-auto">
              <code className="text-gray-300">
                <span className="text-[#c678dd]">import</span> {'{ useState }'} <span className="text-[#c678dd]">from</span> <span className="text-[#98c379]">"react"</span>;{"\n\n"}
                <span className="text-[#61afef]">function</span> <span className="text-[#e5c07b]">FavoriteColor</span>() {"{"}{"\n"}
                {"  "}<span className="text-[#c678dd]">const</span> [color, setColor] = <span className="text-[#e5c07b]">useState</span>(<span className="text-[#98c379]">"red"</span>);{"\n\n"}
                {"  "}<span className="text-[#c678dd]">return</span> ({"\n"}
                {"    "}&lt;&gt;{"\n"}
                {"      "}&lt;<span className="text-[#e06c75]">h1</span>&gt;My favorite color is {'{color}'}!&lt;/<span className="text-[#e06c75]">h1</span>&gt;{"\n"}
                {"      "}&lt;<span className="text-[#e06c75]">button</span> <span className="text-[#d19a66]">onClick</span>={'{() =>'} <span className="text-[#e5c07b]">setColor</span>(<span className="text-[#98c379]">"blue"</span>){'}'}&gt;Blue&lt;/<span className="text-[#e06c75]">button</span>&gt;{"\n"}
                {"    "}&lt;/&gt;{"\n"}
                {"  "});{"\n"}
                {"}"}
              </code>
            </pre>
          </div>

          {/* Try it Yourself Button */}
          <button className="bg-[#00ab66] hover:bg-[#019459] text-white px-6 py-3 rounded font-semibold flex items-center transition-all shadow-md">
            Try it Yourself »
          </button>
        </section>

        {/* Section 3: Deep Dive */}
        <section className="mb-12 bg-gray-50 p-8 rounded-xl border border-gray-200">
          <h2 className="text-2xl font-bold mb-4">How it Works</h2>
          <div className="space-y-4 text-slate-700">
            <p><strong>1. Initializing:</strong> We initialize state by calling <code>useState</code>. It accepts an initial value (like "red") and returns an array.</p>
            <p><strong>2. Read State:</strong> The first value in the array, <code>color</code>, is our current state.</p>
            <p><strong>3. Update State:</strong> The second value, <code>setColor</code>, is the function used to update our state. It should never be updated directly (e.g., <code>color = "blue"</code> is forbidden).</p>
          </div>
        </section>

        {/* Section 4: Updating Objects */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-slate-800">Updating Objects and Arrays</h2>
          <p className="text-lg text-slate-600 mb-6">
            When state is updated, the entire state is overwritten. If you are using an object, use the JavaScript <b>spread operator</b> to preserve the other values.
          </p>
          <div className="bg-[#282c34] rounded-lg overflow-hidden p-6 mb-6">
             <code className="text-[#98c379] font-mono">
                <span className="text-[#abb2bf] font-mono">// Update only the color, keep brand and model</span>{"\n"}
                <span className="text-[#61afef]">setCar</span>(previousState ={'>'} {"{"} {"\n"}
                {"  "}return {"{ ..."}previousState, color: <span className="text-[#98c379]">"blue"</span> {"}"} {"\n"}
                {"}"});
             </code>
          </div>
        </section>

        {/* W3-Style Bottom Navigation Buttons */}
        <div className="flex justify-between items-center mt-20 border-t pt-10 pb-20">
          <button className="flex items-center px-6 py-3 bg-[#f1f1f1] hover:bg-gray-200 text-slate-800 rounded transition-colors font-medium shadow-sm">
            ❮ <span className="ml-2">Previous</span>
          </button>
          <button className="flex items-center px-10 py-3 bg-[#00ab66] hover:bg-[#019459] text-white rounded transition-all font-bold shadow-md text-lg">
            Next <span className="ml-2">❯</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReactUseStatePage;