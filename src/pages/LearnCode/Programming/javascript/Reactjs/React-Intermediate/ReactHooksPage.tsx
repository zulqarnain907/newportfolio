
import { Anchor, ShieldCheck, Zap, Info, Code } from 'lucide-react';

const ReactHooksPage = () => {
  return (
    <div className="flex-1 bg-white min-h-screen font-sans text-slate-900">
      <div className="max-w-5xl mx-auto px-4 pt-6">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-gray-500 mb-6 space-x-2">
          <span className="hover:text-[#00ab66] cursor-pointer">Home</span>
          <span>/</span>
          <span className="hover:text-[#00ab66] cursor-pointer">React</span>
          <span>/</span>
          <span className="text-slate-900 font-semibold">React Hooks</span>
        </nav>

        {/* Top Navigation */}
        <div className="flex justify-between items-center mb-8 border-b pb-6">
          <button className="flex items-center px-6 py-2 bg-[#f1f1f1] hover:bg-gray-200 text-slate-800 rounded transition-colors font-medium">
            ❮ <span className="ml-2">Previous</span>
          </button>
          <button className="flex items-center px-8 py-2 bg-[#00ab66] hover:bg-[#019459] text-white rounded transition-all font-medium">
            Next <span className="ml-2">❯</span>
          </button>
        </div>

        {/* Hero Section */}
        <div className="bg-[#eefdf8] rounded-xl p-8 mb-10 border-l-8 border-[#00ab66]">
          <span className="inline-block bg-[#00ab66] text-white text-[11px] font-bold px-3 py-1 rounded mb-4">
            NEW FEATURE
          </span>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">React <span className="text-[#00ab66]">Hooks</span></h1>
          <p className="text-xl text-slate-700 leading-relaxed">
            Hooks were added to React in version 16.8. They let you use state and other React features without writing a class.
          </p>
        </div>

        {/* Section 1: What are Hooks */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">What are Hooks?</h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            Hooks allow us to "hook" into React features, such as state and lifecycle methods. Before Hooks, these features were only available in class components.
          </p>
          
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="border border-gray-200 p-6 rounded-lg hover:shadow-md transition-shadow">
              <Zap className="text-[#00ab66] mb-3" size={28} />
              <h3 className="font-bold mb-2">Stateful Logic</h3>
              <p className="text-sm text-gray-500">Reuse stateful logic between components without changing hierarchy.</p>
            </div>
            <div className="border border-gray-200 p-6 rounded-lg hover:shadow-md transition-shadow">
              <Anchor className="text-[#00ab66] mb-3" size={28} />
              <h3 className="font-bold mb-2">Simpler Code</h3>
              <p className="text-sm text-gray-500">Function components are generally easier to read and test than classes.</p>
            </div>
            <div className="border border-gray-200 p-6 rounded-lg hover:shadow-md transition-shadow">
              <ShieldCheck className="text-[#00ab66] mb-3" size={28} />
              <h3 className="font-bold mb-2">Gradual Adoption</h3>
              <p className="text-sm text-gray-500">Hooks work side-by-side with classes; no need to rewrite old code.</p>
            </div>
          </div>
        </section>

        {/* Section 2: Hook Rules (Crucial Content) */}
        <section className="mb-12 bg-[#fff4e5] p-8 rounded-xl border border-[#ffe4c4]">
          <h2 className="text-2xl font-bold mb-4 flex items-center text-[#856404]">
            <Info className="mr-2" size={24} /> The Rules of Hooks
          </h2>
          <p className="mb-4 text-slate-700 font-medium">There are two main rules you must follow when using Hooks:</p>
          <ul className="space-y-4 list-disc list-inside text-slate-700">
            <li><strong>Only call Hooks at the top level.</strong> Don’t call Hooks inside loops, conditions, or nested functions.</li>
            <li><strong>Only call Hooks from React functions.</strong> Call them from function components or custom Hooks—never from regular JavaScript functions.</li>
          </ul>
        </section>

        {/* Section 3: Reference Table */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Common React Hooks</h2>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-4 font-bold text-slate-700">Hook</th>
                  <th className="p-4 font-bold text-slate-700">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-4 font-mono text-[#d63384] font-semibold">useState</td>
                  <td className="p-4 text-gray-600">Adds state to function components.</td>
                </tr>
                <tr>
                  <td className="p-4 font-mono text-[#d63384] font-semibold">useEffect</td>
                  <td className="p-4 text-gray-600">Handles side effects like data fetching and DOM updates.</td>
                </tr>
                <tr>
                  <td className="p-4 font-mono text-[#d63384] font-semibold">useContext</td>
                  <td className="p-4 text-gray-600">Accesses values from React Context without nesting.</td>
                </tr>
                <tr>
                  <td className="p-4 font-mono text-[#d63384] font-semibold">useRef</td>
                  <td className="p-4 text-gray-600">Accesses DOM elements or persists values across renders.</td>
                </tr>
                <tr>
                  <td className="p-4 font-mono text-[#d63384] font-semibold">useMemo</td>
                  <td className="p-4 text-gray-600">Memoizes expensive calculations to improve performance.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: Basic Hook Example */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-slate-800">Basic Hook Example</h2>
          <div className="bg-[#282c34] rounded-lg shadow-xl overflow-hidden mb-6">
            <div className="bg-[#21252b] px-4 py-3 flex items-center justify-between border-b border-gray-700">
              <span className="text-gray-400 text-sm font-mono flex items-center">
                <Code size={16} className="mr-2" /> HookExample.js
              </span>
            </div>
            <pre className="p-6 text-base font-mono leading-relaxed overflow-x-auto text-gray-300">
              <code>
                <span className="text-[#c678dd]">import</span> React, {'{ useState }'} <span className="text-[#c678dd]">from</span> <span className="text-[#98c379]">"react"</span>;{"\n\n"}
                <span className="text-[#61afef]">function</span> <span className="text-[#e5c07b]">App</span>() {"{"}{"\n"}
                {"  "}<span className="text-[#c678dd]">const</span> [count, setCount] = <span className="text-[#e5c07b]">useState</span>(<span className="text-[#d19a66]">0</span>);{"\n\n"}
                {"  "}<span className="text-[#c678dd]">return</span> ({"\n"}
                {"    "}&lt;<span className="text-[#e06c75]">button</span> <span className="text-[#d19a66]">onClick</span>={'{() =>'} <span className="text-[#e5c07b]">setCount</span>(count + <span className="text-[#d19a66]">1</span>){'}'}&gt;{"\n"}
                {"      "}Count: {'{count}'}{"\n"}
                {"    "}&lt;/<span className="text-[#e06c75]">button</span>&gt;{"\n"}
                {"  "});{"\n"}
                {"}"}
              </code>
            </pre>
          </div>
          <button className="bg-[#00ab66] hover:bg-[#019459] text-white px-8 py-3 rounded font-bold transition-all shadow-md">
            Try it Yourself »
          </button>
        </section>

        {/* Bottom Navigation */}
        <div className="flex justify-between items-center mt-20 border-t pt-10 pb-20">
          <button className="flex items-center px-6 py-3 bg-[#f1f1f1] hover:bg-gray-200 text-slate-800 rounded transition-colors font-medium">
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

export default ReactHooksPage;