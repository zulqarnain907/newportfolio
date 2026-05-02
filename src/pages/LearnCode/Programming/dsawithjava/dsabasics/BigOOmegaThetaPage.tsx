// BigOOmegaThetaPage.tsx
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

const BigOOmegaThetaPage = () => {
  const [copied, setCopied] = useState<string | null>(null);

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
  }: {
    id: string;
    code: string;
    children: React.ReactNode;
    showTry?: boolean;
    label?: string;
  }) => (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <CopyButton code={code} id={id} />
      </div>
      <div className="bg-white p-6 border-l-4 border-orange-500 overflow-x-auto">
        <pre className="text-sm font-mono leading-6">{children}</pre>
      </div>
      {showTry && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button size="sm" className="w-full sm:w-auto font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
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
              <span className="text-gray-900 font-medium">Big O, Omega & Theta</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Space Complexity
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                Best/Worst/Average
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">
                Big O, Omega & Theta Notation
              </h1>

              {/* Intro Note */}
              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> There are <strong>three</strong> notations to describe
                  algorithm complexity. Most people only learn Big O — but understanding all three
                  gives you a complete picture of how an algorithm behaves.
                </p>
              </div>

              {/* Big Picture */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  The Big Picture — Three Notations
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Every algorithm can be described from <strong className="text-gray-900">three angles</strong> —
                  the best it can do, the worst it can do, and what it does on average.
                  Each angle has its own mathematical notation:
                </p>

                {/* 3 Hero Cards */}
                <div className="grid md:grid-cols-3 gap-4 my-6">
                  <div className="bg-red-50 border-2 border-red-400 rounded-xl p-6 text-center">
                    <div className="text-5xl font-black text-red-500 mb-2">O</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-red-400 mb-3">Big O</div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2">Worst Case</h3>
                    <p className="text-sm text-gray-600">
                      The <strong>maximum</strong> steps an algorithm ever needs.
                      An <strong>upper bound</strong>.
                    </p>
                    <div className="mt-4 bg-red-100 rounded-lg px-3 py-2 text-xs font-mono text-red-700 font-bold">
                      "It will take AT MOST this long"
                    </div>
                  </div>

                  <div className="bg-green-50 border-2 border-green-400 rounded-xl p-6 text-center">
                    <div className="text-5xl font-black text-green-500 mb-2">Ω</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-green-400 mb-3">Omega</div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2">Best Case</h3>
                    <p className="text-sm text-gray-600">
                      The <strong>minimum</strong> steps an algorithm needs.
                      A <strong>lower bound</strong>.
                    </p>
                    <div className="mt-4 bg-green-100 rounded-lg px-3 py-2 text-xs font-mono text-green-700 font-bold">
                      "It will take AT LEAST this long"
                    </div>
                  </div>

                  <div className="bg-blue-50 border-2 border-blue-400 rounded-xl p-6 text-center">
                    <div className="text-5xl font-black text-blue-500 mb-2">Θ</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">Theta</div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2">Average Case</h3>
                    <p className="text-sm text-gray-600">
                      The algorithm <strong>always</strong> takes this long —
                      upper and lower bound are the same.
                    </p>
                    <div className="mt-4 bg-blue-100 rounded-lg px-3 py-2 text-xs font-mono text-blue-700 font-bold">
                      "It ALWAYS takes exactly this long"
                    </div>
                  </div>
                </div>
              </section>

              {/* Real World Analogy */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Real World Analogy 🚗
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Imagine you drive from home to office every day:
                </p>
                <div className="grid md:grid-cols-3 gap-4 my-6">
                  <div className="bg-green-50 border-l-4 border-green-500 p-5 rounded-lg">
                    <div className="text-2xl mb-2">🟢</div>
                    <h3 className="font-bold text-green-700 mb-1">Omega Ω — Best Case</h3>
                    <p className="text-sm text-gray-700">
                      Zero traffic, all green lights. You reach in <strong>15 minutes</strong>.
                      This is the <strong>fastest possible</strong>.
                    </p>
                  </div>
                  <div className="bg-red-50 border-l-4 border-red-500 p-5 rounded-lg">
                    <div className="text-2xl mb-2">🔴</div>
                    <h3 className="font-bold text-red-700 mb-1">Big O — Worst Case</h3>
                    <p className="text-sm text-gray-700">
                      Heavy traffic + accident. You reach in <strong>90 minutes</strong>.
                      This is the <strong>slowest possible</strong>.
                    </p>
                  </div>
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-lg">
                    <div className="text-2xl mb-2">🔵</div>
                    <h3 className="font-bold text-blue-700 mb-1">Theta Θ — Tight Bound</h3>
                    <p className="text-sm text-gray-700">
                      You always take the highway — always exactly <strong>30 minutes</strong>.
                      Best and worst are the same.
                    </p>
                  </div>
                </div>
              </section>

              {/* Big O Deep Dive */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-red-500 mr-3 rounded inline-block" />
                  <span className="text-red-500 mr-2">O</span> — Big O (Worst Case Upper Bound)
                </h2>
                <p className="text-gray-700 leading-relaxed mb-2">
                  Big O is the most commonly used notation. It tells you the{" "}
                  <strong className="text-gray-900">maximum time</strong> an algorithm can take.
                  It gives you a <strong className="text-gray-900">guarantee</strong> — "it will never
                  be worse than this."
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  In Linear Search, if the target is the <strong className="text-gray-900">last element</strong>{" "}
                  or <strong className="text-gray-900">not present</strong>, we check all <em>n</em> elements.
                  So worst case = <code className="bg-gray-200 px-2 py-1 rounded text-sm font-mono text-red-600">O(n)</code>.
                </p>

                <ExampleShell
                  id="bigo"
                  label="Big O — Worst Case O(n)"
                  code={`public class BigOExample {\n    public static int search(int[] arr, int target) {\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] == target) return i;\n        }\n        return -1; // target not found — checked ALL n elements\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {3, 7, 1, 9, 4};\n        // Worst case: target=4 is at the end → checks all 5\n        System.out.println(search(arr, 4)); // O(n)\n        // Also worst: target=99 not found → checks all 5\n        System.out.println(search(arr, 99)); // O(n)\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "BigOExample {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "search", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr, ", color: plain }, { text: "int ", color: type }, { text: "target) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < arr.length; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(arr[i] == target) ", color: plain }, { text: "return ", color: kw }, { text: "i;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "-", color: plain }, { text: "1", color: num }, { text: "; ", color: plain }, { text: "// target not found — checked ALL n elements", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "3", color: num }, { text: ", ", color: plain }, { text: "7", color: num }, { text: ", ", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "9", color: num }, { text: ", ", color: plain }, { text: "4", color: num }, { text: "};", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Worst case: target=4 is at the end → checks all 5", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "search", color: fn }, { text: "(arr, ", color: plain }, { text: "4", color: num }, { text: ")); ", color: plain }, { text: "// O(n)", color: cm }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Also worst: target=99 not found → checks all 5", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "search", color: fn }, { text: "(arr, ", color: plain }, { text: "99", color: num }, { text: ")); ", color: plain }, { text: "// O(n)", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>

                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>🔴 Big O Rule:</strong> We always ask —
                    "What is the <strong>worst possible scenario</strong> for this input?"
                    That answer is our Big O.
                  </p>
                </div>
              </section>

              {/* Omega Deep Dive */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-green-500 mr-3 rounded inline-block" />
                  <span className="text-green-600 mr-2">Ω</span> — Omega (Best Case Lower Bound)
                </h2>
                <p className="text-gray-700 leading-relaxed mb-2">
                  Omega notation describes the <strong className="text-gray-900">best possible scenario</strong>.
                  It is a <strong className="text-gray-900">lower bound</strong> — the algorithm will
                  never be <em>faster</em> than this.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  In Linear Search, if the target is the <strong className="text-gray-900">first element</strong>,
                  we find it in 1 step. Best case ={" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm font-mono text-green-600">Ω(1)</code>.
                </p>

                <ExampleShell
                  id="omega"
                  label="Omega Ω — Best Case Ω(1)"
                  code={`public class OmegaExample {\n    public static int search(int[] arr, int target) {\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] == target) return i;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {3, 7, 1, 9, 4};\n        // Best case: target=3 is at index 0 → found in 1 step!\n        System.out.println(search(arr, 3)); // Ω(1)\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "OmegaExample {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "search", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr, ", color: plain }, { text: "int ", color: type }, { text: "target) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < arr.length; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(arr[i] == target) ", color: plain }, { text: "return ", color: kw }, { text: "i;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "-", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "3", color: num }, { text: ", ", color: plain }, { text: "7", color: num }, { text: ", ", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "9", color: num }, { text: ", ", color: plain }, { text: "4", color: num }, { text: "};", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Best case: target=3 is at index 0 → found in 1 step!", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "search", color: fn }, { text: "(arr, ", color: plain }, { text: "3", color: num }, { text: ")); ", color: plain }, { text: "// Ω(1)", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>

                <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>🟢 Omega Rule:</strong> We ask —
                    "What is the <strong>luckiest possible scenario</strong> for this input?"
                    That answer is our Omega.
                  </p>
                </div>
              </section>

              {/* Theta Deep Dive */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-blue-500 mr-3 rounded inline-block" />
                  <span className="text-blue-600 mr-2">Θ</span> — Theta (Tight Bound)
                </h2>
                <p className="text-gray-700 leading-relaxed mb-2">
                  Theta means the algorithm's best and worst case are{" "}
                  <strong className="text-gray-900">the same</strong>. The runtime is{" "}
                  <strong className="text-gray-900">always</strong> within a constant factor of f(n).
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  A simple loop that always visits every element is a perfect example —
                  there's no lucky shortcut. It always does exactly <em>n</em> iterations.
                  So it is{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm font-mono text-blue-600">Θ(n)</code>.
                </p>

                <ExampleShell
                  id="theta"
                  label="Theta Θ — Always Θ(n)"
                  code={`public class ThetaExample {\n    // This ALWAYS visits every element — no early exit\n    // Best case = Worst case = Θ(n)\n    public static long sumAll(int[] arr) {\n        long sum = 0;\n        for (int x : arr) {\n            sum += x; // always runs n times\n        }\n        return sum;\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};\n        System.out.println(sumAll(arr)); // always 10 iterations\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "ThetaExample {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// This ALWAYS visits every element — no early exit", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "// Best case = Worst case = Θ(n)", color: cm }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "long ", color: type }, { text: "sumAll", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "long ", color: type }, { text: "sum = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "x : arr) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            sum += x; ", color: plain }, { text: "// always runs n times", color: cm }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "sum;", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "1", color: num }, { text: ", ", color: plain }, { text: "2", color: num }, { text: ", ", color: plain }, { text: "3", color: num }, { text: ", ", color: plain }, { text: "4", color: num }, { text: ", ", color: plain }, { text: "5", color: num }, { text: ", ", color: plain }, { text: "6", color: num }, { text: ", ", color: plain }, { text: "7", color: num }, { text: ", ", color: plain }, { text: "8", color: num }, { text: ", ", color: plain }, { text: "9", color: num }, { text: ", ", color: plain }, { text: "10", color: num }, { text: "};", color: plain }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "sumAll", color: fn }, { text: "(arr)); ", color: plain }, { text: "// always 10 iterations", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>

                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>🔵 Theta Rule:</strong> Theta only applies when there is
                    <strong> no lucky shortcut</strong>. The algorithm must behave the same
                    regardless of input content.
                  </p>
                </div>
              </section>

              {/* Side by Side Comparison */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Linear Search — All Three Notations
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Let's apply all three notations to the same algorithm — Linear Search on an
                  array of size <em>n</em>:
                </p>

                <div className="overflow-x-auto rounded-lg border border-gray-300 my-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#E7E9EB] border-b border-gray-300">
                        {["Notation", "Symbol", "Scenario", "Linear Search", "Meaning"].map((h) => (
                          <th key={h} className="text-left px-4 py-3 font-bold text-gray-900">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-red-50">
                        <td className="px-4 py-3 font-bold text-red-600">Big O</td>
                        <td className="px-4 py-3 text-2xl font-black text-red-500">O</td>
                        <td className="px-4 py-3 text-gray-700">Target not found / last element</td>
                        <td className="px-4 py-3 font-mono font-bold text-red-600">O(n)</td>
                        <td className="px-4 py-3 text-gray-600 text-xs">Checks all n elements</td>
                      </tr>
                      <tr className="bg-green-50">
                        <td className="px-4 py-3 font-bold text-green-600">Omega</td>
                        <td className="px-4 py-3 text-2xl font-black text-green-500">Ω</td>
                        <td className="px-4 py-3 text-gray-700">Target is first element</td>
                        <td className="px-4 py-3 font-mono font-bold text-green-600">Ω(1)</td>
                        <td className="px-4 py-3 text-gray-600 text-xs">Found immediately</td>
                      </tr>
                      <tr className="bg-blue-50">
                        <td className="px-4 py-3 font-bold text-blue-600">Theta</td>
                        <td className="px-4 py-3 text-2xl font-black text-blue-500">Θ</td>
                        <td className="px-4 py-3 text-gray-700">N/A — best ≠ worst</td>
                        <td className="px-4 py-3 font-mono font-bold text-blue-400">No Θ here</td>
                        <td className="px-4 py-3 text-gray-600 text-xs">Can't use Θ when cases differ</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Important:</strong> Theta <strong>cannot</strong> be used for Linear Search
                    because the best case (Ω(1)) and worst case (O(n)) are different.
                    Theta only applies when they are equal.
                  </p>
                </div>
              </section>

              {/* When does Theta apply */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  When Can You Use Theta?
                </h2>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    {
                      title: "✅ Theta applies",
                      bg: "bg-green-50",
                      border: "border-green-400",
                      items: [
                        "Summing all elements in an array — always O(n)",
                        "Printing every element — always O(n)",
                        "Merge Sort — always O(n log n)",
                        "Matrix multiplication — always O(n³)",
                      ],
                    },
                    {
                      title: "❌ Theta does NOT apply",
                      bg: "bg-red-50",
                      border: "border-red-400",
                      items: [
                        "Linear Search — best O(1), worst O(n)",
                        "Binary Search — best O(1), worst O(log n)",
                        "Bubble Sort — best O(n), worst O(n²)",
                        "Quick Sort — best O(n log n), worst O(n²)",
                      ],
                    },
                  ].map((col) => (
                    <div key={col.title} className={`${col.bg} border-l-4 ${col.border} p-5 rounded-lg`}>
                      <h3 className="font-bold text-gray-900 mb-3">{col.title}</h3>
                      <ul className="space-y-2">
                        {col.items.map((item) => (
                          <li key={item} className="flex items-start text-sm text-gray-700">
                            <span className="mr-2 mt-0.5">→</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Quick Reference */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Quick Reference Cheatsheet
                </h2>

                <div className="grid md:grid-cols-3 gap-4 my-6">
                  {[
                    { symbol: "O", name: "Big O", color: "text-red-500", bg: "bg-red-50", border: "border-red-300", question: "What's the WORST that can happen?", bound: "Upper Bound", used: "Most commonly used in interviews & practice" },
                    { symbol: "Ω", name: "Omega", color: "text-green-600", bg: "bg-green-50", border: "border-green-300", question: "What's the BEST that can happen?", bound: "Lower Bound", used: "Theoretical analysis, rarely asked in interviews" },
                    { symbol: "Θ", name: "Theta", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-300", question: "Does it ALWAYS take the same time?", bound: "Tight Bound", used: "When best = worst case (e.g. Merge Sort)" },
                  ].map((n) => (
                    <div key={n.name} className={`${n.bg} border ${n.border} rounded-xl p-5`}>
                      <div className={`text-4xl font-black ${n.color} mb-2`}>{n.symbol}</div>
                      <h3 className={`font-bold text-lg ${n.color} mb-3`}>{n.name}</h3>
                      <div className="space-y-2 text-sm text-gray-700">
                        <p><strong>Question:</strong> {n.question}</p>
                        <p><strong>Type:</strong> {n.bound}</p>
                        <p><strong>When used:</strong> {n.used}</p>
                      </div>
                    </div>
                  ))}
                </div>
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
                      "In 99% of technical interviews, when someone says 'what's the complexity?' they mean Big O (worst case). Always answer with O notation first.",
                      "The symbol Ω (Omega) is the last letter of the Greek alphabet — fitting for the 'minimum' bound.",
                      "Θ (Theta) is used heavily in academic computer science papers, but rarely in industry conversations.",
                      "Merge Sort is one of the few sorting algorithms with Θ(n log n) — it's always the same speed regardless of input.",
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
                  Space Complexity
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  Best/Worst/Average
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
                    Try running the Linear Search examples with different targets to see best and worst case in action.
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
                    Interviewers love asking "what's the Big O of this?" — practice identifying all three notations.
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

export default BigOOmegaThetaPage;