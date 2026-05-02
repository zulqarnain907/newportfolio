// BestWorstAndAverageCasePage.tsx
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

const BestWorstAndAverageCasePage = () => {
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
    accentColor = "border-orange-500",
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
//   const str   = "text-green-700";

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
              <span className="text-gray-900 font-medium">Best, Worst & Average Case</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Big O, Omega & Theta
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                Arrays
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">
                Best, Worst & Average Case
              </h1>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> The <strong>same algorithm</strong> can behave very
                  differently depending on the input it receives. Understanding all three cases
                  helps you predict real-world performance — not just the lucky or unlucky runs.
                </p>
              </div>

              {/* What are cases */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  What Are Cases?
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  A <strong className="text-gray-900">"case"</strong> describes a specific type of input
                  and how the algorithm behaves on it. There are three cases we always analyze:
                </p>

                <div className="grid md:grid-cols-3 gap-4 my-6">
                  <div className="rounded-xl overflow-hidden border-2 border-green-400">
                    <div className="bg-green-500 px-4 py-3 text-center">
                      <div className="text-3xl">🟢</div>
                      <h3 className="font-bold text-white text-lg mt-1">Best Case</h3>
                    </div>
                    <div className="bg-green-50 p-4">
                      <p className="text-sm text-gray-700 text-center">
                        The most <strong>favourable</strong> possible input.
                        The algorithm finishes as fast as it ever can.
                      </p>
                      <div className="mt-3 text-center font-mono font-bold text-green-600 text-sm bg-green-100 rounded-lg py-2">
                        Notation: Ω (Omega)
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden border-2 border-red-400">
                    <div className="bg-red-500 px-4 py-3 text-center">
                      <div className="text-3xl">🔴</div>
                      <h3 className="font-bold text-white text-lg mt-1">Worst Case</h3>
                    </div>
                    <div className="bg-red-50 p-4">
                      <p className="text-sm text-gray-700 text-center">
                        The most <strong>unfavourable</strong> possible input.
                        The algorithm takes as long as it ever can.
                      </p>
                      <div className="mt-3 text-center font-mono font-bold text-red-600 text-sm bg-red-100 rounded-lg py-2">
                        Notation: O (Big O)
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden border-2 border-yellow-400">
                    <div className="bg-yellow-500 px-4 py-3 text-center">
                      <div className="text-3xl">🟡</div>
                      <h3 className="font-bold text-white text-lg mt-1">Average Case</h3>
                    </div>
                    <div className="bg-yellow-50 p-4">
                      <p className="text-sm text-gray-700 text-center">
                        A <strong>typical random</strong> input. What you'd expect
                        on most real-world runs.
                      </p>
                      <div className="mt-3 text-center font-mono font-bold text-yellow-700 text-sm bg-yellow-100 rounded-lg py-2">
                        Notation: Θ (Theta)
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Real life analogy */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Real Life Analogy 📚
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Imagine you are looking for a name in a <strong className="text-gray-900">physical phonebook</strong> (remember those?) by flipping page by page from the beginning:
                </p>

                <div className="bg-[#E7E9EB] rounded-xl p-6 my-6">
                  <div className="space-y-4">
                    {[
                      { emoji: "🟢", case: "Best Case", scenario: "The name you want is \"Aaron\" — it's on the very first page!", steps: "1 step", color: "text-green-600", bg: "bg-green-100" },
                      { emoji: "🔴", case: "Worst Case", scenario: "The name is \"Zara\" — you flip through every single page.", steps: "n steps", color: "text-red-600", bg: "bg-red-100" },
                      { emoji: "🟡", case: "Average Case", scenario: "The name is somewhere in the middle — you flip about half the pages.", steps: "n/2 steps ≈ O(n)", color: "text-yellow-700", bg: "bg-yellow-100" },
                    ].map((row) => (
                      <div key={row.case} className="flex items-start gap-4 bg-white rounded-lg p-4 border border-gray-200">
                        <span className="text-2xl">{row.emoji}</span>
                        <div className="flex-1">
                          <h4 className={`font-bold ${row.color} mb-1`}>{row.case}</h4>
                          <p className="text-sm text-gray-700">{row.scenario}</p>
                        </div>
                        <div className={`${row.bg} ${row.color} font-mono font-bold text-sm px-3 py-1 rounded-full whitespace-nowrap`}>
                          {row.steps}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Linear Search — All 3 Cases */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Linear Search — All 3 Cases in Java
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Let's write one Linear Search and then test all three cases with different inputs:
                </p>

                {/* Best Case */}
                <ExampleShell
                  id="best"
                  label="🟢 Best Case — Target is First Element"
                  accentColor="border-green-500"
                  code={`int[] arr = {42, 7, 15, 23, 8};\n// Best case: target=42 is at index 0\nSystem.out.println(linearSearch(arr, 42)); // found in 1 step → Ω(1)`}
                >
                  <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "42", color: num }, { text: ", ", color: plain }, { text: "7", color: num }, { text: ", ", color: plain }, { text: "15", color: num }, { text: ", ", color: plain }, { text: "23", color: num }, { text: ", ", color: plain }, { text: "8", color: num }, { text: "};", color: plain }]} />
                  <CodeLine tokens={[{ text: "// Best case: target=42 is at index 0", color: cm }]} />
                  <CodeLine tokens={[{ text: "System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "linearSearch", color: fn }, { text: "(arr, ", color: plain }, { text: "42", color: num }, { text: ")); ", color: plain }, { text: "// found in 1 step → Ω(1)", color: cm }]} />
                </ExampleShell>

                {/* Worst Case */}
                <ExampleShell
                  id="worst"
                  label="🔴 Worst Case — Target Not Found"
                  accentColor="border-red-500"
                  code={`int[] arr = {42, 7, 15, 23, 8};\n// Worst case: target=99 not in array → checks all 5\nSystem.out.println(linearSearch(arr, 99)); // -1 → checked all n → O(n)`}
                >
                  <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "42", color: num }, { text: ", ", color: plain }, { text: "7", color: num }, { text: ", ", color: plain }, { text: "15", color: num }, { text: ", ", color: plain }, { text: "23", color: num }, { text: ", ", color: plain }, { text: "8", color: num }, { text: "};", color: plain }]} />
                  <CodeLine tokens={[{ text: "// Worst case: target=99 not in array → checks all 5", color: cm }]} />
                  <CodeLine tokens={[{ text: "System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "linearSearch", color: fn }, { text: "(arr, ", color: plain }, { text: "99", color: num }, { text: ")); ", color: plain }, { text: "// -1 → checked all n → O(n)", color: cm }]} />
                </ExampleShell>

                {/* Average Case */}
                <ExampleShell
                  id="avg"
                  label="🟡 Average Case — Target in the Middle"
                  accentColor="border-yellow-500"
                  code={`int[] arr = {42, 7, 15, 23, 8};\n// Average case: target=15 is in the middle → ~n/2 steps\nSystem.out.println(linearSearch(arr, 15)); // found at index 2 → ~O(n)`}
                >
                  <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "42", color: num }, { text: ", ", color: plain }, { text: "7", color: num }, { text: ", ", color: plain }, { text: "15", color: num }, { text: ", ", color: plain }, { text: "23", color: num }, { text: ", ", color: plain }, { text: "8", color: num }, { text: "};", color: plain }]} />
                  <CodeLine tokens={[{ text: "// Average case: target=15 is in the middle → ~n/2 steps", color: cm }]} />
                  <CodeLine tokens={[{ text: "System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "linearSearch", color: fn }, { text: "(arr, ", color: plain }, { text: "15", color: num }, { text: ")); ", color: plain }, { text: "// found at index 2 → ~O(n)", color: cm }]} />
                </ExampleShell>

                {/* Full implementation */}
                <ExampleShell
                  id="full"
                  label="Full Implementation"
                  accentColor="border-orange-500"
                  code={`public class AllThreeCases {\n    public static int linearSearch(int[] arr, int target) {\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] == target) return i;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {42, 7, 15, 23, 8};\n\n        // Best Case  → Ω(1)\n        System.out.println(linearSearch(arr, 42));  // index 0\n\n        // Average    → Θ(n/2) ≈ O(n)\n        System.out.println(linearSearch(arr, 15));  // index 2\n\n        // Worst Case → O(n)\n        System.out.println(linearSearch(arr, 99));  // -1\n    }\n}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "AllThreeCases {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "linearSearch", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr, ", color: plain }, { text: "int ", color: type }, { text: "target) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < arr.length; i++) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "            ", color: plain }, { text: "if ", color: kw }, { text: "(arr[i] == target) ", color: plain }, { text: "return ", color: kw }, { text: "i;", color: plain }]} />
                  <CodeLine tokens={[{ text: "        }", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "return ", color: kw }, { text: "-", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "42", color: num }, { text: ", ", color: plain }, { text: "7", color: num }, { text: ", ", color: plain }, { text: "15", color: num }, { text: ", ", color: plain }, { text: "23", color: num }, { text: ", ", color: plain }, { text: "8", color: num }, { text: "};", color: plain }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Best Case  → Ω(1)", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "linearSearch", color: fn }, { text: "(arr, ", color: plain }, { text: "42", color: num }, { text: "));  ", color: plain }, { text: "// index 0", color: cm }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Average    → Θ(n/2) ≈ O(n)", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "linearSearch", color: fn }, { text: "(arr, ", color: plain }, { text: "15", color: num }, { text: "));  ", color: plain }, { text: "// index 2", color: cm }]} />
                  <div className="mt-2" />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "// Worst Case → O(n)", color: cm }]} />
                  <CodeLine tokens={[{ text: "        System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "linearSearch", color: fn }, { text: "(arr, ", color: plain }, { text: "99", color: num }, { text: "));  ", color: plain }, { text: "// -1", color: cm }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Cases for popular algorithms table */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Cases for Popular Algorithms
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Here's how the three cases look for algorithms you'll study in this series:
                </p>

                <div className="overflow-x-auto rounded-lg border border-gray-300 my-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#E7E9EB] border-b border-gray-300">
                        {["Algorithm", "🟢 Best Case", "🟡 Average Case", "🔴 Worst Case", "Notes"].map((h) => (
                          <th key={h} className="text-left px-4 py-3 font-bold text-gray-900 whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Linear Search",  "Ω(1)",       "Θ(n/2)",     "O(n)",       "Target at start / end"],
                        ["Binary Search",  "Ω(1)",       "Θ(log n)",   "O(log n)",   "Works on sorted arrays only"],
                        ["Bubble Sort",    "Ω(n)",       "Θ(n²)",      "O(n²)",      "Best case: already sorted"],
                        ["Merge Sort",     "Ω(n log n)", "Θ(n log n)", "O(n log n)", "Always the same — Θ applies!"],
                        ["Quick Sort",     "Ω(n log n)", "Θ(n log n)", "O(n²)",      "Worst: pivot always smallest/largest"],
                        ["Insertion Sort", "Ω(n)",       "Θ(n²)",      "O(n²)",      "Best: nearly sorted input"],
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#f9f9f9]"}>
                          <td className="px-4 py-3 font-semibold text-gray-900">{row[0]}</td>
                          <td className="px-4 py-3 font-mono font-bold text-green-600">{row[1]}</td>
                          <td className="px-4 py-3 font-mono font-bold text-yellow-600">{row[2]}</td>
                          <td className="px-4 py-3 font-mono font-bold text-red-600">{row[3]}</td>
                          <td className="px-4 py-3 text-gray-500 text-xs">{row[4]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> Notice that <strong>Merge Sort</strong> has the same
                    best, average, and worst case — that's why we can use Θ(n log n) for it.
                    Quick Sort's worst case O(n²) is why Merge Sort is preferred for guaranteed performance.
                  </p>
                </div>
              </section>

              {/* Why worst case matters most */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Why Worst Case Matters Most
                </h2>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  {[
                    { emoji: "🏥", title: "Hospital systems", desc: "You can't afford slow search when patient records need to be found instantly in an emergency." },
                    { emoji: "✈️", title: "Airline booking", desc: "Peak holiday season = worst case input volume. The system must handle it without crashing." },
                    { emoji: "🏦", title: "Banking transactions", desc: "Security checks must complete fast even with millions of accounts to scan." },
                    { emoji: "🎮", title: "Game engines", desc: "Frame rendering must stay fast even in the most complex scenes — the worst frame decides the game's smoothness." },
                  ].map((c) => (
                    <div key={c.title} className="bg-[#E7E9EB] p-5 rounded-lg border-l-4 border-red-400">
                      <div className="text-2xl mb-2">{c.emoji}</div>
                      <h3 className="font-bold text-gray-900 mb-1">{c.title}</h3>
                      <p className="text-sm text-gray-700 m-0">{c.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>🔴 Key Takeaway:</strong> In production software, you always design for the
                    <strong> worst case</strong>. Best case and average case are nice, but
                    your system must never break under the worst possible load.
                  </p>
                </div>
              </section>

              {/* Summary visual */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Summary — The Three Cases at a Glance
                </h2>

                <div className="bg-[#E7E9EB] rounded-xl p-6 my-6">
                  <div className="grid md:grid-cols-3 gap-6 text-center">
                    {[
                      { emoji: "🟢", label: "Best Case", notation: "Ω (Omega)", desc: "Lucky input. Algorithm finishes as fast as possible.", example: "Target at index 0", color: "text-green-600", bg: "bg-green-100" },
                      { emoji: "🟡", label: "Average Case", notation: "Θ (Theta)", desc: "Typical input. Expected real-world performance.", example: "Target in the middle", color: "text-yellow-700", bg: "bg-yellow-100" },
                      { emoji: "🔴", label: "Worst Case", notation: "O (Big O)", desc: "Hardest input. Maximum possible runtime.", example: "Target not in array", color: "text-red-600", bg: "bg-red-100" },
                    ].map((c) => (
                      <div key={c.label} className="bg-white rounded-xl p-5 border border-gray-200">
                        <div className="text-4xl mb-2">{c.emoji}</div>
                        <h3 className={`font-bold text-lg ${c.color} mb-1`}>{c.label}</h3>
                        <div className={`${c.bg} ${c.color} text-xs font-mono font-bold rounded-lg px-2 py-1 mb-3`}>
                          {c.notation}
                        </div>
                        <p className="text-xs text-gray-600 mb-2">{c.desc}</p>
                        <div className="text-xs bg-gray-100 rounded px-2 py-1 font-mono text-gray-700">
                          e.g. {c.example}
                        </div>
                      </div>
                    ))}
                  </div>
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
                      "Quick Sort's worst case O(n²) happens when the pivot is always the smallest or largest element — this is why randomized pivots are used in practice.",
                      "Java's Arrays.sort() uses a variant of Quick Sort for primitives but switches to merge sort for objects — choosing best algorithm per use case.",
                      "The average case is mathematically computed by averaging over all possible inputs — not just a gut feeling.",
                      "In competitive programming, you almost always optimize for worst case — test cases are specifically designed to break slow algorithms.",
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
                  Big O, Omega & Theta
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  Arrays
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
                    Run the full Linear Search example and test all three cases — change the target and observe the difference.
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
                    Interviewers often ask for all three cases — practice giving best, average, and worst case for every algorithm.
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

export default BestWorstAndAverageCasePage;