import { TutorialSchema } from "../../../components/TutorialSchema";

// src/pages/tutorials/JavaScriptArrayMethods.tsx
export default function JavaScriptArrayMethods() {
  return (
    <>
      <TutorialSchema
        title="JavaScript Array Methods"
        description="Complete guide to JavaScript array methods"
        date="2024-01-15"
        tutorialPath="/javascript/array-methods"
      />
      
      <article className="prose prose-lg max-w-4xl mx-auto px-4 py-8">
        {/* H1 - Only ONE */}
        <h1 className="text-4xl font-bold mb-6">
          JavaScript Array Methods - Complete Guide for Beginners
        </h1>
        
        {/* Introduction */}
        <p className="text-lg text-gray-600 mb-8">
          Arrays are one of the most important data structures in JavaScript...
        </p>
        
        {/* H2 - What you'll learn */}
        <h2 className="text-2xl font-bold mt-8 mb-4">What You'll Learn</h2>
        <ul className="list-disc pl-6 mb-6">
          <li>How to add and remove items from arrays</li>
          <li>How to loop through arrays</li>
          <li>How to transform array data</li>
        </ul>
        
        {/* H2 - Prerequisites */}
        <h2 className="text-2xl font-bold mt-8 mb-4">Prerequisites</h2>
        <p>Before starting, you should know...</p>
        
        {/* H2 - Main Content */}
        <h2 className="text-2xl font-bold mt-8 mb-4">Array Methods Explained</h2>
        
        {/* H3 - Subsection */}
        <h3 className="text-xl font-bold mt-6 mb-3">The push() Method</h3>
        <div className="bg-gray-900 rounded-lg p-4 mb-4">
          <pre className="text-white">
            <code>{`const fruits = ['apple', 'banana'];
fruits.push('orange');
console.log(fruits); // ['apple', 'banana', 'orange']`}</code>
          </pre>
        </div>
        
        {/* H2 - Common Mistakes */}
        <h2 className="text-2xl font-bold mt-8 mb-4">Common Mistakes</h2>
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
          <p className="font-bold">❌ Don't do this:</p>
          <code>const result = array.push(5); // push returns length, not array!</code>
        </div>
        
        {/* H2 - Exercises */}
        <h2 className="text-2xl font-bold mt-8 mb-4">Practice Exercises</h2>
        <div className="bg-yellow-50 p-4 rounded-lg mb-4">
          <p className="font-bold">Exercise 1:</p>
          <p>Create an array of numbers [1, 2, 3] and add 4 using push()</p>
        </div>
        
        {/* H2 - Summary */}
        <h2 className="text-2xl font-bold mt-8 mb-4">Quick Summary</h2>
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Method</th>
              <th className="border p-2">What it does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">push()</td>
              <td className="border p-2">Adds to end</td>
            </tr>
            <tr>
              <td className="border p-2">pop()</td>
              <td className="border p-2">Removes from end</td>
            </tr>
          </tbody>
        </table>
        
        {/* H2 - Related */}
        <h2 className="text-2xl font-bold mt-8 mb-4">Related Tutorials</h2>
        <div className="grid grid-cols-2 gap-4">
          <a href="/javascript/strings" className="bg-blue-50 p-3 rounded-lg hover:bg-blue-100">
            JavaScript Strings Guide →
          </a>
          <a href="/javascript/objects" className="bg-blue-50 p-3 rounded-lg hover:bg-blue-100">
            JavaScript Objects Tutorial →
          </a>
        </div>
      </article>
    </>
  );
}