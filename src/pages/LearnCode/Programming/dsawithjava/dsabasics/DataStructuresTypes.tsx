import React, { useState } from 'react';
import { 
  Database, 
  Hash, 
  Link, 
  GitBranch, 
  BarChart3,
  ArrowRight,
  Cpu,
  HardDrive,
  TrendingUp,
  Grid,
  List,
  Workflow,
  Layers,
} from 'lucide-react';

const TypesOfDataStructuresPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'linear' | 'non-linear'>('all');

  const dataStructures = {
    linear: [
      {
        name: "Arrays",
        icon: Grid,
        description: "Contiguous memory locations storing elements of same type",
        operations: ["Access: O(1)", "Search: O(n)", "Insert: O(n)", "Delete: O(n)"],
        examples: ["Student records", "Matrix operations", "Buffer implementations"],
        color: "bg-blue-500",
        lightColor: "bg-blue-50",
        textColor: "text-blue-600"
      },
      {
        name: "Linked Lists",
        icon: Link,
        description: "Sequence of nodes where each node points to the next",
        operations: ["Access: O(n)", "Search: O(n)", "Insert: O(1)*", "Delete: O(1)*"],
        examples: ["Music playlist", "Browser history", "Image viewer"],
        color: "bg-green-500",
        lightColor: "bg-green-50",
        textColor: "text-green-600"
      },
      {
        name: "Stacks",
        icon: Layers,
        description: "LIFO (Last In First Out) data structure",
        operations: ["Push: O(1)", "Pop: O(1)", "Peek: O(1)", "Search: O(n)"],
        examples: ["Undo/Redo", "Function calls", "Browser back button"],
        color: "bg-purple-500",
        lightColor: "bg-purple-50",
        textColor: "text-purple-600"
      },
      {
        name: "Queues",
        icon: Workflow,
        description: "FIFO (First In First Out) data structure",
        operations: ["Enqueue: O(1)", "Dequeue: O(1)", "Peek: O(1)", "Search: O(n)"],
        examples: ["Print spooler", "Task scheduling", "Message queue"],
        color: "bg-orange-500",
        lightColor: "bg-orange-50",
        textColor: "text-orange-600"
      }
    ],
    nonLinear: [
      {
        name: "Trees",
        icon: GitBranch,
        description: "Hierarchical structure with root and child nodes",
        operations: ["Search: O(log n)", "Insert: O(log n)", "Delete: O(log n)", "Traversal: O(n)"],
        examples: ["File system", "HTML DOM", "Organization chart"],
        color: "bg-red-500",
        lightColor: "bg-red-50",
        textColor: "text-red-600"
      },
      {
        name: "Graphs",
        icon: BarChart3,
        description: "Collection of vertices connected by edges",
        operations: ["BFS: O(V+E)", "DFS: O(V+E)", "Search: O(V+E)", "Shortest path: O(E log V)"],
        examples: ["Social networks", "GPS navigation", "Network routing"],
        color: "bg-indigo-500",
        lightColor: "bg-indigo-50",
        textColor: "text-indigo-600"
      },
      {
        name: "Hash Tables",
        icon: Hash,
        description: "Key-value pairs with direct access via hash function",
        operations: ["Insert: O(1)", "Delete: O(1)", "Search: O(1)", "Worst case: O(n)"],
        examples: ["Database indexing", "Caches", "Symbol tables"],
        color: "bg-pink-500",
        lightColor: "bg-pink-50",
        textColor: "text-pink-600"
      },
      {
        name: "Heaps",
        icon: TrendingUp,
        description: "Complete binary tree with heap property (min/max)",
        operations: ["Insert: O(log n)", "Delete: O(log n)", "Get Min/Max: O(1)", "Heapify: O(n)"],
        examples: ["Priority queue", "Heap sort", "Task scheduling"],
        color: "bg-cyan-500",
        lightColor: "bg-cyan-50",
        textColor: "text-cyan-600"
      }
    ]
  };

  const allStructures = [...dataStructures.linear, ...dataStructures.nonLinear];
  const displayedStructures = selectedCategory === 'all' 
    ? allStructures 
    : selectedCategory === 'linear' 
    ? dataStructures.linear 
    : dataStructures.nonLinear;

  const categories = [
    { id: 'all', name: 'All Structures', icon: Database },
    { id: 'linear', name: 'Linear DS', icon: List },
    { id: 'non-linear', name: 'Non-Linear DS', icon: Grid }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Database className="w-4 h-4" />
            Complete Guide
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Types of Data Structures
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Understanding the building blocks of efficient programming
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Introduction */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            What are Data Structures?
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Data structures are specialized formats for organizing, processing, and storing data 
            in computer memory. Choosing the right data structure can make your program 100x faster.
          </p>
        </div>

        {/* Classification Diagram */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-12">
          <h3 className="text-xl font-bold text-slate-900 text-center mb-6">
            Classification of Data Structures
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Linear DS */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <List className="w-6 h-6 text-blue-600" />
                <h4 className="text-lg font-bold text-blue-800">Linear Data Structures</h4>
              </div>
              <p className="text-sm text-blue-700 mb-3">Elements arranged in sequential order</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-sm">Arrays</span>
                <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full text-sm">Linked Lists</span>
                <span className="px-3 py-1 bg-purple-200 text-purple-800 rounded-full text-sm">Stacks</span>
                <span className="px-3 py-1 bg-orange-200 text-orange-800 rounded-full text-sm">Queues</span>
              </div>
            </div>

            {/* Non-Linear DS */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Grid className="w-6 h-6 text-purple-600" />
                <h4 className="text-lg font-bold text-purple-800">Non-Linear Data Structures</h4>
              </div>
              <p className="text-sm text-purple-700 mb-3">Elements arranged hierarchically</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-red-200 text-red-800 rounded-full text-sm">Trees</span>
                <span className="px-3 py-1 bg-indigo-200 text-indigo-800 rounded-full text-sm">Graphs</span>
                <span className="px-3 py-1 bg-pink-200 text-pink-800 rounded-full text-sm">Hash Tables</span>
                <span className="px-3 py-1 bg-cyan-200 text-cyan-800 rounded-full text-sm">Heaps</span>
              </div>
            </div>
          </div>

          {/* Primitive vs Non-Primitive */}
          <div className="mt-6 pt-6 border-t border-slate-200">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-slate-600" />
                </div>
                <div>
                  <h5 className="font-semibold text-slate-900">Primitive Data Types</h5>
                  <p className="text-sm text-slate-500">int, char, float, double, boolean</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                  <HardDrive className="w-5 h-5 text-slate-600" />
                </div>
                <div>
                  <h5 className="font-semibold text-slate-900">Derived Data Types</h5>
                  <p className="text-sm text-slate-500">Arrays, Classes, Structures, Unions</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Data Structures Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {displayedStructures.map((ds, index) => (
            <div key={index} className={`${ds.lightColor} rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-all`}>
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 ${ds.color} rounded-xl flex items-center justify-center shrink-0`}>
                  <ds.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className={`text-xl font-bold ${ds.textColor} mb-2`}>{ds.name}</h3>
                  <p className="text-slate-600 text-sm mb-3">{ds.description}</p>
                  
                  {/* Operations */}
                  <div className="mb-3">
                    <p className="text-xs font-semibold text-slate-500 mb-1">Time Complexities:</p>
                    <div className="flex flex-wrap gap-2">
                      {ds.operations.map((op, i) => (
                        <span key={i} className="text-xs bg-white px-2 py-1 rounded border border-slate-200">
                          {op}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Examples */}
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">Real-world Examples:</p>
                    <div className="flex flex-wrap gap-2">
                      {ds.examples.map((ex, i) => (
                        <span key={i} className="text-xs text-slate-600">• {ex}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-16">
          <div className="bg-slate-800 text-white px-6 py-4">
            <h3 className="text-xl font-bold">Linear vs Non-Linear Data Structures</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Parameter</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Linear DS</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Non-Linear DS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-6 py-3 text-sm text-slate-700 font-medium">Arrangement</td>
                  <td className="px-6 py-3 text-sm text-slate-600">Sequential order</td>
                  <td className="px-6 py-3 text-sm text-slate-600">Hierarchical/Network</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 text-sm text-slate-700 font-medium">Memory</td>
                  <td className="px-6 py-3 text-sm text-slate-600">Contiguous/Non-contiguous</td>
                  <td className="px-6 py-3 text-sm text-slate-600">Non-contiguous</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 text-sm text-slate-700 font-medium">Traversal</td>
                  <td className="px-6 py-3 text-sm text-slate-600">Single level</td>
                  <td className="px-6 py-3 text-sm text-slate-600">Multiple levels</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 text-sm text-slate-700 font-medium">Examples</td>
                  <td className="px-6 py-3 text-sm text-slate-600">Arrays, Lists, Stacks, Queues</td>
                  <td className="px-6 py-3 text-sm text-slate-600">Trees, Graphs, Hash Tables</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 text-sm text-slate-700 font-medium">Time Complexity</td>
                  <td className="px-6 py-3 text-sm text-slate-600">Usually O(n) for search</td>
                  <td className="px-6 py-3 text-sm text-slate-600">Can be O(log n) for search</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Choosing the Right DS */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-16">
          <h3 className="text-2xl font-bold mb-4 text-center">
            How to Choose the Right Data Structure?
          </h3>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">🎯</div>
              <h4 className="font-semibold mb-2">Operation Type</h4>
              <p className="text-sm text-blue-100">What operations are frequent? (Search, Insert, Delete)</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">📊</div>
              <h4 className="font-semibold mb-2">Data Size</h4>
              <p className="text-sm text-blue-100">How much data will you store? Will it grow?</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">⚡</div>
              <h4 className="font-semibold mb-2">Performance Needs</h4>
              <p className="text-sm text-blue-100">What time/memory constraints do you have?</p>
            </div>
          </div>
        </div>

        {/* Quick Reference */}
        <div className="bg-slate-100 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-6">
            Quick Reference Guide
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-3 text-center">
              <div className="text-blue-600 font-bold text-lg mb-1">Array</div>
              <p className="text-xs text-slate-500">Fixed size, index access</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <div className="text-green-600 font-bold text-lg mb-1">Linked List</div>
              <p className="text-xs text-slate-500">Dynamic size, pointers</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <div className="text-purple-600 font-bold text-lg mb-1">Stack</div>
              <p className="text-xs text-slate-500">LIFO, undo features</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <div className="text-orange-600 font-bold text-lg mb-1">Queue</div>
              <p className="text-xs text-slate-500">FIFO, scheduling</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <div className="text-red-600 font-bold text-lg mb-1">Tree</div>
              <p className="text-xs text-slate-500">Hierarchical, fast search</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <div className="text-indigo-600 font-bold text-lg mb-1">Graph</div>
              <p className="text-xs text-slate-500">Networks, relationships</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <div className="text-pink-600 font-bold text-lg mb-1">Hash Table</div>
              <p className="text-xs text-slate-500">Key-value, O(1) access</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <div className="text-cyan-600 font-bold text-lg mb-1">Heap</div>
              <p className="text-xs text-slate-500">Priority queue, max/min</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold inline-flex items-center gap-2 transition-all">
            Start Learning DSA with Java
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-slate-900 text-white py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            © 2024 DSA with Java | Master Data Structures & Algorithms
          </p>
        </div>
      </div>
    </div>
  );
};

export default TypesOfDataStructuresPage;