import { useState } from "react";
import { Play, Trash2 } from "lucide-react";

type Language = {
  id: number;
  name: string;
  value: string;
  template: string;
};

const languages: Language[] = [
  {
    id: 63,
    name: "JavaScript",
    value: "javascript",
    template: `console.log("Hello JavaScript");`,
  },
  {
    id: 71,
    name: "Python",
    value: "python",
    template: `print("Hello Python")`,
  },
  {
    id: 62,
    name: "Java",
    value: "java",
    template: `class Main {
  public static void main(String[] args) {
    System.out.println("Hello Java");
  }
}`,
  },
  {
    id: 54,
    name: "C++",
    value: "cpp",
    template: `#include <iostream>
using namespace std;

int main() {
  cout << "Hello C++";
  return 0;
}`,
  },
  {
    id: 50,
    name: "C",
    value: "c",
    template: `#include <stdio.h>

int main() {
  printf("Hello C");
  return 0;
}`,
  },
];

const CompilerPage = () => {
  const [selectedLang, setSelectedLang] = useState<Language>(languages[0]);
  const [code, setCode] = useState(selectedLang.template);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("// Output will appear here");

  const handleLanguageChange = (langValue: string) => {
    const lang = languages.find(l => l.value === langValue)!;
    setSelectedLang(lang);
    setCode(lang.template);
    setOutput("// Output will appear here");
  };

  const handleRun = () => {
    // API will be connected later
    setOutput("⚙️ Code execution will be added using API");
  };

  const handleClear = () => {
    setCode("");
    setInput("");
    setOutput("");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white pt-20 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <h1 className="text-3xl font-bold mb-2">Online Compiler</h1>
        <p className="text-gray-400 text-sm">
          Write, run and test code in multiple languages
        </p>
      </div>

      {/* Controls */}
      <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center mb-4">
        <select
          value={selectedLang.value}
          onChange={(e) => handleLanguageChange(e.target.value)}
          className="bg-[#1e293b] border border-gray-600 px-4 py-2 rounded outline-none"
        >
          {languages.map((lang) => (
            <option key={lang.value} value={lang.value}>
              {lang.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleRun}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
        >
          <Play size={16} />
          Run
        </button>

        <button
          onClick={handleClear}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
        >
          <Trash2 size={16} />
          Clear
        </button>
      </div>

      {/* Editor Layout */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-4">
        {/* Code Editor */}
        <div className="lg:col-span-2 bg-[#020617] border border-gray-700 rounded">
          <div className="px-4 py-2 border-b border-gray-700 text-sm font-mono">
            {selectedLang.name} Code
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-[400px] bg-transparent p-4 text-sm font-mono outline-none resize-none"
          />
        </div>

        {/* Input */}
        <div className="bg-[#020617] border border-gray-700 rounded">
          <div className="px-4 py-2 border-b border-gray-700 text-sm font-mono">
            Input (stdin)
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-[180px] bg-transparent p-4 text-sm font-mono outline-none resize-none"
          />
        </div>
      </div>

      {/* Output */}
      <div className="max-w-7xl mx-auto mt-4 bg-[#020617] border border-gray-700 rounded">
        <div className="px-4 py-2 border-b border-gray-700 text-sm font-mono">
          Output
        </div>
        <pre className="p-4 text-sm font-mono text-green-400 min-h-[120px] whitespace-pre-wrap">
          {output}
        </pre>
      </div>
    </div>
  );
};

export default CompilerPage;
