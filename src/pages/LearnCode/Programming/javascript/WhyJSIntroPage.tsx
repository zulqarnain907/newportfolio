import React from 'react';

const WhyJSPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 text-gray-900 bg-white min-h-screen">
      {/* Navigation Buttons */}
      <div className="flex justify-between mb-8">
        <button className="bg-gray-200 hover:bg-gray-300 text-black py-2 px-6 rounded text-lg">
          ❮ Previous
        </button>
        <button className="bg-[#04AA6D] hover:bg-[#059862] text-white py-2 px-6 rounded text-lg font-medium">
          Next ❯
        </button>
      </div>

      <h1 className="text-4xl font-bold mb-6">Why Learn JavaScript?</h1>
      
      <p className="text-xl leading-relaxed mb-6">
        JavaScript is the world's most popular programming language. 
        It is the programming language of the **Web**. 
        JavaScript is easy to learn. This tutorial will teach you JavaScript from basic to advanced.
      </p>

      <hr className="border-gray-200 my-8" />

      {/* Core Reasons Section */}
      <h2 className="text-2xl font-semibold mb-4">JavaScript Can Change HTML Content</h2>
      <p className="mb-4">One of many JavaScript HTML methods is <b>getElementById()</b>.</p>
      
      {/* "Try it Yourself" Example Box */}
      <div className="bg-[#E7E9EB] p-5 rounded-lg mb-8 border-l-4 border-[#04AA6D]">
        <h3 className="text-xl font-medium mb-3">Example</h3>
        <div className="bg-white p-4 border border-gray-300 rounded mb-4 font-mono text-sm">
          <p className="text-blue-600">{"<button type=\"button\" onclick='document.getElementById(\"demo\").innerHTML = \"Hello JavaScript!\"'>"}</p>
          <p className="pl-4">Click Me!</p>
          <p className="text-blue-600">{"</button>"}</p>
        </div>
        <button className="bg-[#04AA6D] hover:bg-[#059862] text-white py-2 px-5 rounded-full font-medium transition-colors">
          Try it Yourself »
        </button>
      </div>

      <h2 className="text-2xl font-semibold mb-4">Why Study JavaScript?</h2>
      <p className="mb-4">JavaScript is one of the <b>3 languages</b> all web developers must learn:</p>
      <ul className="list-disc ml-8 space-y-3 mb-8">
        <li><b>HTML</b> to define the content of web pages</li>
        <li><b>CSS</b> to specify the layout of web pages</li>
        <li><b>JavaScript</b> to program the behavior of web pages</li>
      </ul>

      {/* Info Note */}
      <div className="bg-[#ffffcc] p-6 border-l-4 border-[#ffeb3b] mb-8">
        <p className="italic">
          <strong>Did you know?</strong> JavaScript and Java are completely different languages, both in concept and design.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mb-4">Speed and Versatility</h2>
      <p className="leading-relaxed mb-8">
        JavaScript is very fast because it can be run immediately within the client's browser. 
        As long as there are no outside resources required, JavaScript is unhindered by 
        network calls to a backend server.
      </p>

      {/* Bottom Navigation */}
      <div className="flex justify-between mt-12 pt-6 border-t border-gray-200">
        <button className="bg-gray-200 hover:bg-gray-300 text-black py-2 px-6 rounded text-lg">
          ❮ Previous
        </button>
        <button className="bg-[#04AA6D] hover:bg-[#059862] text-white py-2 px-6 rounded text-lg font-medium">
          Next ❯
        </button>
      </div>
    </div>
  );
};

export default WhyJSPage;