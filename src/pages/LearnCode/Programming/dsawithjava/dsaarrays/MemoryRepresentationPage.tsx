// MemoryRepresentationPage.tsx
import { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Home,
  Book,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "../../../../../components/ui/button";

const MemoryRepresentationPage = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [activeCell, setActiveCell] = useState<number | null>(null);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  type Token = { text: string; color: string };

  const CodeLine = ({ tokens }: { tokens: Token[] }) => (
    <div>
      {tokens.map((t, i) => (
        <span key={i} className={t.color}>{t.text}</span>
      ))}
    </div>
  );

  const CopyButton = ({ code, id }: { code: string; id: string }) => (
    <Button
      size="sm"
      variant="ghost"
      onClick={() => copyCode(code, id)}
      className="h-8 text-gray-700 hover:text-gray-900"
    >
      {copied === id ? (
        <Check className="w-4 h-4 text-green-500" />
      ) : (
        <Copy className="w-4 h-4" />
      )}
    </Button>
  );

  const ExampleShell = ({
    id,
    code,
    children,
    showTry = true,
    label = "Example",
    accentColor = "border-blue-500",
  }: {
    id: string;
    code: string;
    children: React.ReactNode;
    showTry?: boolean;
    label?: string;
    accentColor?: string;
  }) => (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <CopyButton code={code} id={id} />
      </div>
      <div className={`bg-white p-6 border-l-4 ${accentColor} overflow-x-auto`}>
        <pre className="text-sm font-mono leading-6">{children}</pre>
      </div>
      {showTry && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0"
          >
            <Play className="w-4 h-4 mr-2" />
            Try it Yourself »
          </Button>
        </div>
      )}
    </div>
  );

  const kw    = "text-blue-600 font-medium";
  const type  = "text-blue-500";
  const fn    = "text-red-500";
  const num   = "text-orange-500";
  const cm    = "text-gray-400 italic";
  const plain = "text-gray-900";

  const memoryData = [
    { index: 0, value: 10, addr: "0x100", color: "bg-blue-100 border-blue-400 text-blue-800" },
    { index: 1, value: 20, addr: "0x104", color: "bg-purple-100 border-purple-400 text-purple-800" },
    { index: 2, value: 30, addr: "0x108", color: "bg-pink-100 border-pink-400 text-pink-800" },
    { index: 3, value: 40, addr: "0x10C", color: "bg-orange-100 border-orange-400 text-orange-800" },
    { index: 4, value: 50, addr: "0x110", color: "bg-green-100 border-green-400 text-green-800" },
  ];

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">
        <main className="flex-1 w-full bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-4 h-4" />
              <span>DSA with Java</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Memory Representation</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Arrays Introduction
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                Array Operations
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">

              {/* Hero Banner */}
              <div className="bg-gradient-to-r from-indigo-600 to-blue-500 rounded-2xl p-8 mb-8 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-white bg-opacity-20 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    DSA Series — Arrays
                  </span>
                </div>
                <h1 className="text-4xl font-extrabold mb-3 text-white">Memory Representation</h1>
                <p className="text-indigo-100 text-lg leading-relaxed m-0">
                  Understanding <strong className="text-white">how arrays live in memory</strong> is
                  what separates good programmers from great ones.
                  This is where O(1) access comes from.
                </p>
              </div>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> You don't need to memorize memory addresses.
                  But understanding <strong>why arrays are fast</strong> will help you make
                  better decisions in every DSA problem you solve.
                </p>
              </div>

              {/* What is Memory */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  How Computer Memory Works
                </h2>
                <div className="space-y-3 text-gray-700 leading-relaxed">
                  <p>
                    Computer memory (RAM) is like a <strong className="text-gray-900">giant row of boxes</strong>.
                    Each box has a unique <strong className="text-gray-900">address</strong> (like a house number)
                    and can store a fixed amount of data.
                  </p>
                  <p>
                    When you declare an array in Java, the JVM finds a{" "}
                    <strong className="text-gray-900">block of consecutive empty boxes</strong> in memory
                    and reserves them all for your array.
                  </p>
                </div>

                {/* RAM Visual */}
                <div className="my-8 bg-gray-900 rounded-2xl p-6 overflow-x-auto">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                    RAM — simplified view
                  </p>
                  <div className="flex gap-1 flex-wrap">
                    {Array.from({ length: 20 }, (_, i) => {
                      const isArray = i >= 4 && i <= 8;
                      const arrayIndex = i - 4;
                      return (
                        <div
                          key={i}
                          className={`w-12 h-12 rounded-lg border-2 flex flex-col items-center justify-center text-xs font-mono cursor-pointer transition-all
                            ${isArray
                              ? `${memoryData[arrayIndex]?.color} border-opacity-80 scale-105`
                              : "bg-gray-800 border-gray-600 text-gray-500"
                            }`}
                          onMouseEnter={() => isArray ? setActiveCell(arrayIndex) : setActiveCell(null)}
                          onMouseLeave={() => setActiveCell(null)}
                        >
                          {isArray ? (
                            <>
                              <span className="font-bold text-sm">{memoryData[arrayIndex].value}</span>
                              <span className="text-xs opacity-70">[{arrayIndex}]</span>
                            </>
                          ) : (
                            <span className="text-gray-600">···</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-xs text-gray-400 mt-4 m-0">
                    🔵 Highlighted cells = your array &nbsp;|&nbsp; Gray cells = other programs' memory
                  </p>
                </div>
              </section>

              {/* Contiguous Memory */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  Contiguous Memory — The Secret of O(1) Access
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The word <strong className="text-gray-900">contiguous</strong> means{" "}
                  <strong className="text-gray-900">next to each other without gaps</strong>.
                  This is the most important property of arrays.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Because elements are stored side by side, the computer can calculate the exact
                  memory address of any element using a simple formula:
                </p>

                {/* Formula Box */}
                <div className="bg-indigo-50 border-2 border-indigo-300 rounded-2xl p-6 my-6">
                  <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">
                    Address Formula
                  </p>
                  <div className="text-center">
                    <code className="text-xl font-mono font-bold text-indigo-700 bg-white px-4 py-2 rounded-lg border border-indigo-200 inline-block">
                      address(i) = baseAddress + (i × elementSize)
                    </code>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4 mt-6 text-sm">
                    {[
                      { label: "baseAddress", desc: "Memory address of arr[0]", color: "text-blue-600" },
                      { label: "i", desc: "The index you want to access", color: "text-purple-600" },
                      { label: "elementSize", desc: "Bytes per element (int = 4 bytes)", color: "text-green-600" },
                    ].map((f) => (
                      <div key={f.label} className="bg-white rounded-lg p-3 border border-indigo-100 text-center">
                        <code className={`font-bold font-mono ${f.color}`}>{f.label}</code>
                        <p className="text-gray-600 text-xs mt-1 m-0">{f.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Memory Map */}
                <div className="my-8">
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">
                    Click a cell to see its address calculation
                  </p>
                  <div className="overflow-x-auto">
                    <div className="inline-flex flex-col gap-2 min-w-max">
                      <div className="flex gap-2">
                        {memoryData.map((cell) => (
                          <button
                            key={cell.index}
                            onClick={() => setActiveCell(activeCell === cell.index ? null : cell.index)}
                            className={`w-20 rounded-xl border-2 p-3 text-center transition-all cursor-pointer
                              ${cell.color}
                              ${activeCell === cell.index ? "scale-110 shadow-lg ring-2 ring-offset-2 ring-blue-400" : "hover:scale-105"}`}
                          >
                            <div className="text-xs font-mono text-gray-500 mb-1">{cell.addr}</div>
                            <div className="text-2xl font-black">{cell.value}</div>
                            <div className="text-xs font-bold mt-1">arr[{cell.index}]</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Active cell calculation */}
                  {activeCell !== null && (
                    <div className="mt-4 bg-indigo-50 border-2 border-indigo-300 rounded-xl p-5">
                      <p className="text-sm font-bold text-indigo-700 mb-2">
                        📍 Address calculation for arr[{activeCell}]:
                      </p>
                      <code className="text-sm font-mono text-gray-800 block">
                        address = 0x100 + ({activeCell} × 4) = 0x{(0x100 + activeCell * 4).toString(16).toUpperCase()}
                      </code>
                      <p className="text-xs text-gray-500 mt-2 m-0">
                        Base address 0x100 + index {activeCell} × 4 bytes per int
                        = <strong>{memoryData[activeCell]?.addr}</strong>
                      </p>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>🔵 Why O(1)?</strong> The formula{" "}
                    <code className="bg-white px-1 rounded font-mono">baseAddress + (i × size)</code>{" "}
                    is just <strong>one multiplication and one addition</strong> — no matter how
                    large the array is. That's why access is always O(1)!
                  </p>
                </div>
              </section>

              {/* int vs other types */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  How Much Memory Does Each Type Use?
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Each data type in Java occupies a fixed number of bytes.
                  This determines how far apart array elements are in memory:
                </p>

                <div className="overflow-x-auto rounded-xl border border-gray-200 my-6 shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-indigo-600 text-white">
                        {["Data Type", "Size", "Range", "Memory Layout (5 elements)"].map((h) => (
                          <th key={h} className="text-left px-5 py-4 font-bold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { type: "byte",    size: "1 byte",  range: "-128 to 127",          layout: "100 101 102 103 104", color: "text-green-600" },
                        { type: "short",   size: "2 bytes", range: "-32,768 to 32,767",     layout: "100 102 104 106 108", color: "text-blue-600" },
                        { type: "int",     size: "4 bytes", range: "-2B to 2B",             layout: "100 104 108 10C 110", color: "text-indigo-600" },
                        { type: "long",    size: "8 bytes", range: "-9.2Q to 9.2Q",         layout: "100 108 110 118 120", color: "text-purple-600" },
                        { type: "float",   size: "4 bytes", range: "±3.4×10³⁸",             layout: "100 104 108 10C 110", color: "text-orange-600" },
                        { type: "double",  size: "8 bytes", range: "±1.8×10³⁰⁸",            layout: "100 108 110 118 120", color: "text-red-600" },
                        { type: "char",    size: "2 bytes", range: "0 to 65,535 (Unicode)", layout: "100 102 104 106 108", color: "text-teal-600" },
                        { type: "boolean", size: "1 byte",  range: "true or false",          layout: "100 101 102 103 104", color: "text-pink-600" },
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-indigo-50"}>
                          <td className={`px-5 py-3 font-mono font-bold ${row.color}`}>{row.type}</td>
                          <td className="px-5 py-3 font-semibold text-gray-800">{row.size}</td>
                          <td className="px-5 py-3 text-gray-600 text-xs">{row.range}</td>
                          <td className="px-5 py-3 font-mono text-xs text-gray-500">{row.layout}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Note:</strong> For an <code className="bg-white px-1 rounded font-mono">int[]</code> of
                    size 1000, Java allocates exactly <strong>4000 bytes</strong> (1000 × 4).
                    For a <code className="bg-white px-1 rounded font-mono">double[]</code> of size 1000,
                    it's <strong>8000 bytes</strong>.
                  </p>
                </div>
              </section>

              {/* Heap vs Stack */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  Where Does the Array Live? Stack vs Heap
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  In Java, memory is split into two areas —{" "}
                  <strong className="text-gray-900">Stack</strong> and{" "}
                  <strong className="text-gray-900">Heap</strong>. Arrays always live on the Heap:
                </p>

                <div className="grid md:grid-cols-2 gap-6 my-6">
                  {/* Stack */}
                  <div className="bg-orange-50 border-2 border-orange-300 rounded-2xl overflow-hidden">
                    <div className="bg-orange-500 px-5 py-3">
                      <h3 className="font-bold text-white text-lg">📚 Stack Memory</h3>
                    </div>
                    <div className="p-5 space-y-3">
                      <div className="bg-white rounded-lg p-3 border border-orange-200 font-mono text-sm">
                        <span className="text-blue-600">int[]</span>
                        <span className="text-gray-700"> arr </span>
                        <span className="text-gray-500">→ </span>
                        <span className="text-orange-600 font-bold">ref: 0x100</span>
                      </div>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li className="flex items-center gap-2"><span className="text-orange-500">→</span> Stores the <strong>reference (address)</strong> to the array</li>
                        <li className="flex items-center gap-2"><span className="text-orange-500">→</span> Very small — just a pointer</li>
                        <li className="flex items-center gap-2"><span className="text-orange-500">→</span> Automatically freed when method ends</li>
                        <li className="flex items-center gap-2"><span className="text-orange-500">→</span> Fast access</li>
                      </ul>
                    </div>
                  </div>

                  {/* Heap */}
                  <div className="bg-blue-50 border-2 border-blue-300 rounded-2xl overflow-hidden">
                    <div className="bg-blue-500 px-5 py-3">
                      <h3 className="font-bold text-white text-lg">🗃️ Heap Memory</h3>
                    </div>
                    <div className="p-5 space-y-3">
                      <div className="bg-white rounded-lg p-3 border border-blue-200">
                        <div className="flex gap-1">
                          {[10, 20, 30, 40, 50].map((v, i) => (
                            <div key={i} className="flex-1 bg-blue-100 border border-blue-300 rounded text-center py-1 text-xs font-mono">
                              <div className="font-bold text-blue-700">{v}</div>
                              <div className="text-gray-400">[{i}]</div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li className="flex items-center gap-2"><span className="text-blue-500">→</span> Stores the <strong>actual array data</strong></li>
                        <li className="flex items-center gap-2"><span className="text-blue-500">→</span> Large — can store millions of elements</li>
                        <li className="flex items-center gap-2"><span className="text-blue-500">→</span> Managed by <strong>Garbage Collector</strong></li>
                        <li className="flex items-center gap-2"><span className="text-blue-500">→</span> Slightly slower than Stack</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <ExampleShell
                  id="heap"
                  label="Stack Reference → Heap Data"
                  code={`public class MemoryDemo {\n    public static void main(String[] args) {\n        // 'arr' variable lives on the STACK\n        // The actual {10,20,30,40,50} data lives on the HEAP\n        int[] arr = {10, 20, 30, 40, 50};\n\n        // 'arr2' is a second reference to the SAME heap data!\n        int[] arr2 = arr;\n\n        arr2[0] = 999; // modifies heap\n\n        System.out.println(arr[0]); // 999 ← both point to same data!\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "MemoryDemo {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// 'arr' variable lives on the STACK", color: cm }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// The actual {10,20,30,40,50} data lives on the HEAP", color: cm }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "10", color: num }, { text: ", ", color: plain }, { text: "20", color: num }, { text: ", ", color: plain }, { text: "30", color: num }, { text: ", ", color: plain }, { text: "40", color: num }, { text: ", ", color: plain }, { text: "50", color: num }, { text: "};", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// 'arr2' is a second reference to the SAME heap data!", color: cm }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr2 = arr;", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        arr2[", color: plain }, { text: "0", color: num }, { text: "] = ", color: plain }, { text: "999", color: num }, { text: "; ", color: plain }, { text: "// modifies heap", color: cm }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(arr[", color: plain }, { text: "0", color: num }, { text: "]); ", color: plain }, { text: "// 999 ← both point to same data!", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>

                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>⚠️ Warning:</strong> In Java, assigning one array to another variable does NOT
                    copy the data — it copies the <strong>reference</strong>. Both variables now point
                    to the <strong>same array in heap memory</strong>. Use{" "}
                    <code className="bg-white px-1 rounded font-mono">Arrays.copyOf()</code> to make a real copy.
                  </p>
                </div>
              </section>

              {/* 2D Array Memory */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  2D Arrays in Memory
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  A <strong className="text-gray-900">2D array</strong> is actually an{" "}
                  <strong className="text-gray-900">array of arrays</strong> in Java.
                  Each row is a separate array stored on the heap:
                </p>

                {/* 2D Visual */}
                <div className="my-6 bg-gray-50 border-2 border-gray-200 rounded-2xl p-6 overflow-x-auto">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                    int[][] matrix = {"{{1,2,3}, {4,5,6}, {7,8,9}}"}
                  </p>
                  <div className="flex gap-8 items-start">
                    {/* Row references */}
                    <div className="flex flex-col gap-2">
                      <p className="text-xs font-bold text-gray-500 mb-1">Row Refs (Stack)</p>
                      {[0,1,2].map((r) => (
                        <div key={r} className="w-24 h-10 bg-orange-100 border-2 border-orange-300 rounded-lg flex items-center justify-center">
                          <span className="text-xs font-mono font-bold text-orange-700">matrix[{r}] →</span>
                        </div>
                      ))}
                    </div>
                    {/* Arrow */}
                    <div className="flex flex-col gap-2 items-center justify-center pt-6">
                      {[0,1,2].map((r) => (
                        <div key={r} className="h-10 flex items-center">
                          <span className="text-gray-400 text-xl">→</span>
                        </div>
                      ))}
                    </div>
                    {/* Actual rows */}
                    <div className="flex flex-col gap-2">
                      <p className="text-xs font-bold text-gray-500 mb-1">Actual Data (Heap)</p>
                      {[[1,2,3],[4,5,6],[7,8,9]].map((row, r) => (
                        <div key={r} className="flex gap-1">
                          {row.map((val, c) => (
                            <div
                              key={c}
                              className={`w-12 h-10 rounded-lg border-2 flex flex-col items-center justify-center text-xs font-mono
                                ${r === 0 ? "bg-blue-100 border-blue-300 text-blue-800" :
                                  r === 1 ? "bg-purple-100 border-purple-300 text-purple-800" :
                                  "bg-green-100 border-green-300 text-green-800"}`}
                            >
                              <span className="font-bold">{val}</span>
                              <span className="text-gray-400 text-xs">[{r}][{c}]</span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <ExampleShell
                  id="2d"
                  label="2D Array — Declaration & Access"
                  code={`public class TwoDArray {\n    public static void main(String[] args) {\n        int[][] matrix = {\n            {1, 2, 3},\n            {4, 5, 6},\n            {7, 8, 9}\n        };\n\n        // Access element at row 1, col 2\n        System.out.println(matrix[1][2]); // 6\n\n        // Traverse entire 2D array\n        for (int i = 0; i < matrix.length; i++) {\n            for (int j = 0; j < matrix[i].length; j++) {\n                System.out.print(matrix[i][j] + " ");\n            }\n            System.out.println();\n        }\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "TwoDArray {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[][] matrix = {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            {", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: ", ", color: plain }, { text: "3", color: num }, { text: "},", color: plain }]} />
                  <CodeLine tokens={[{ text: "            {", color: plain }, { text: "4", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: ", ", color: plain }, { text: "6", color: num }, { text: "},", color: plain }]} />
                  <CodeLine tokens={[{ text: "            {", color: plain }, { text: "7", color: num }, { text: ", ", color: plain }, { text: "8", color: num }, { text: ", ", color: plain }, { text: "9", color: num }, { text: "}", color: plain }]} />
                  <CodeLine tokens={[{ text: "        };", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Access element at row 1, col 2", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(matrix[", color: plain }, { text: "1", color: num }, { text: "][", color: plain }, { text: "2", color: num }, { text: "]); ", color: plain }, { text: "// 6", color: cm }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Traverse entire 2D array", color: cm }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < matrix.length; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "j = ", color: plain }, { text: "0", color: num }, { text: "; j < matrix[i].length; j++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "                System.out.", color: plain }, { text: "print", color: fn }, { text: "(matrix[i][j] + ", color: plain }, { text: '" "', color: "text-green-700" }, { text: ");", color: plain }]} />
                  <CodeLine tokens={[{ text: "            }", color: plain }]} />
                  <CodeLine tokens={[{ text: "            System.out.", color: plain }, { text: "println", color: fn }, { text: "();", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Did You Know */}
              <section className="mb-8">
                <div className="bg-[#d9eee1] border border-[#04AA6D] rounded-lg p-6">
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 text-[#04AA6D] mr-2" />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none">
                    {[
                      "Java's int is always 4 bytes on every platform — unlike C/C++ where int size can vary. This makes Java programs predictable.",
                      "When you pass an array to a method in Java, only the reference (8 bytes) is copied — not all the data. This is why methods can modify your array!",
                      "Java's garbage collector automatically frees heap memory when no variable references an array anymore — no manual memory management needed.",
                      "In C/C++, arrays don't have bounds checking. Accessing arr[100] on a size-5 array can corrupt memory silently — Java protects you with ArrayIndexOutOfBoundsException.",
                    ].map((f) => (
                      <li key={f} className="flex items-start">
                        <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Bottom Nav */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Arrays Introduction
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  Array Operations
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* Practice Cards */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                      <Play className="w-6 h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">Practice with Java Compiler</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Try the reference sharing example — modify arr2 and see arr change too. Then use Arrays.copyOf() to make a real copy.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                    Open Java Compiler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                      <Book className="w-6 h-6 text-[#04AA6D]" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">DSA Interview Prep</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Interviewers often ask about pass-by-reference vs pass-by-value in Java arrays. Practice explaining it clearly.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                    Start Interview Prep
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

            </article>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MemoryRepresentationPage;