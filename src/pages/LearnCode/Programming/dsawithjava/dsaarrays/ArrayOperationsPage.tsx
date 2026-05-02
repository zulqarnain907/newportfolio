import { useState } from "react";
import { Button } from "../../../../../components/ui/button";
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
  AlertCircle
} from "lucide-react";

const ArrayOperationsPage = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"traversal" | "insert" | "delete" | "search" | "update">("traversal");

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
  const str   = "text-green-700";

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
              <span className="text-gray-900 font-medium">Array Operations</span>
            </div>

            {/* Top Nav */}
            <div className="flex justify-between items-center mb-8">
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Types of Data Structures
              </Button>
              <Button variant="outline" size="sm" className="font-mono bg-[#04AA6D] text-white border-[#04AA6D] hover:bg-[#059862] hover:text-white">
                Prefix Sum
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">
                Array Operations in Java
              </h1>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> Arrays store elements in contiguous memory locations. 
                  Understanding array operations is fundamental to mastering Data Structures & Algorithms.
                </p>
              </div>

              {/* Operations Overview */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Basic Array Operations
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Arrays support several core operations. Each operation has different time complexities 
                  depending on where it's performed (beginning, middle, or end).
                </p>

                <div className="grid md:grid-cols-5 gap-3 my-6">
                  {[
                    { op: "Traversal", icon: "👀", time: "O(n)", desc: "Visit each element" },
                    { op: "Access", icon: "🎯", time: "O(1)", desc: "Get by index" },
                    { op: "Search", icon: "🔍", time: "O(n)", desc: "Find element" },
                    { op: "Insertion", icon: "📝", time: "O(n)", desc: "Add element" },
                    { op: "Deletion", icon: "🗑️", time: "O(n)", desc: "Remove element" },
                  ].map((item) => (
                    <div key={item.op} className="bg-white rounded-xl p-4 text-center border-2 border-gray-200 hover:border-[#04AA6D] transition-all">
                      <div className="text-2xl mb-2">{item.icon}</div>
                      <h4 className="font-bold text-gray-900 text-sm">{item.op}</h4>
                      <p className="text-[#04AA6D] font-mono font-bold text-xs mt-1">{item.time}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Operation Tabs */}
              <section className="mb-8">
                <div className="border-b border-gray-300 mb-6">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "traversal", label: "Traversal", icon: "👀" },
                      { id: "insert", label: "Insertion", icon: "📝" },
                      { id: "delete", label: "Deletion", icon: "🗑️" },
                      { id: "search", label: "Search", icon: "🔍" },
                      { id: "update", label: "Update", icon: "✏️" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-4 py-2 rounded-t-lg font-medium transition-all ${
                          activeTab === tab.id
                            ? "bg-[#04AA6D] text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        <span className="mr-2">{tab.icon}</span>
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Traversal Operation */}
                {activeTab === "traversal" && (
                  <div>
                    <p className="text-gray-700 mb-4">
                      <strong>Traversal</strong> means visiting each element of the array exactly once. 
                      This is the most common operation and takes <strong className="text-[#04AA6D]">O(n) time</strong>.
                    </p>
                    <ExampleShell
                      id="traversal"
                      label="Array Traversal"
                      accentColor="border-blue-500"
                      code={`int[] arr = {10, 20, 30, 40, 50};

// Forward traversal
for (int i = 0; i < arr.length; i++) {
    System.out.println("Element at index " + i + ": " + arr[i]);
}

// Enhanced for loop
for (int num : arr) {
    System.out.println(num);
}

// Backward traversal
for (int i = arr.length - 1; i >= 0; i--) {
    System.out.println(arr[i]);
}`}
                    >
                      <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "10", color: num }, { text: ", ", color: plain }, { text: "20", color: num }, { text: ", ", color: plain }, { text: "30", color: num }, { text: ", ", color: plain }, { text: "40", color: num }, { text: ", ", color: plain }, { text: "50", color: num }, { text: "};", color: plain }]} />
                      <div className="mt-2" />
                      <CodeLine tokens={[{ text: "// Forward traversal", color: cm }]} />
                      <CodeLine tokens={[{ text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < arr.length; i++) {", color: plain }]} />
                      <CodeLine tokens={[{ text: "    System.out.", color: plain }, { text: "println", color: fn }, { text: "(", color: plain }, { text: "\"Element at index \" + i + \": \" + arr[i]);", color: str }]} />
                      <CodeLine tokens={[{ text: "}", color: plain }]} />
                      <div className="mt-2" />
                      <CodeLine tokens={[{ text: "// Enhanced for loop", color: cm }]} />
                      <CodeLine tokens={[{ text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "num : arr) {", color: plain }]} />
                      <CodeLine tokens={[{ text: "    System.out.", color: plain }, { text: "println", color: fn }, { text: "(num);", color: str }]} />
                      <CodeLine tokens={[{ text: "}", color: plain }]} />
                    </ExampleShell>
                  </div>
                )}

                {/* Insertion Operation */}
                {activeTab === "insert" && (
                  <div>
                    <p className="text-gray-700 mb-4">
                      <strong>Insertion</strong> adds a new element to the array. Time complexity depends on position:
                      <strong className="text-green-600"> O(1) at end</strong> (if space available), 
                      <strong className="text-yellow-600"> O(n) at beginning/middle</strong> (requires shifting).
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <ExampleShell
                        id="insert-end"
                        label="Insert at End"
                        accentColor="border-green-500"
                        code={`// Insert at end - O(1)
int[] arr = new int[10];
int size = 5;
int newElement = 60;

arr[size] = newElement;
size++;`}
                        showTry={false}
                      >
                        <CodeLine tokens={[{ text: "// Insert at end - O(1)", color: cm }]} />
                        <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = ", color: kw }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[", color: plain }, { text: "10", color: num }, { text: "];", color: plain }]} />
                        <CodeLine tokens={[{ text: "int", color: type }, { text: " size = ", color: plain }, { text: "5", color: num }, { text: ";", color: plain }]} />
                        <CodeLine tokens={[{ text: "int", color: type }, { text: " newElement = ", color: plain }, { text: "60", color: num }, { text: ";", color: plain }]} />
                        <CodeLine tokens={[{ text: "arr[size] = newElement;", color: plain }]} />
                        <CodeLine tokens={[{ text: "size++;", color: plain }]} />
                      </ExampleShell>

                      <ExampleShell
                        id="insert-beginning"
                        label="Insert at Beginning"
                        accentColor="border-red-500"
                        code={`// Insert at beginning - O(n)
int[] arr = {10, 20, 30, 40, 50};
int newElement = 5;

// Shift elements right
for (int i = arr.length - 1; i > 0; i--) {
    arr[i] = arr[i - 1];
}
arr[0] = newElement;`}
                        showTry={false}
                      >
                        <CodeLine tokens={[{ text: "// Insert at beginning - O(n)", color: cm }]} />
                        <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "10", color: num }, { text: ", ", color: plain }, { text: "20", color: num }, { text: ", ", color: plain }, { text: "30", color: num }, { text: ", ", color: plain }, { text: "40", color: num }, { text: ", ", color: plain }, { text: "50", color: num }, { text: "};", color: plain }]} />
                        <CodeLine tokens={[{ text: "int", color: type }, { text: " newElement = ", color: plain }, { text: "5", color: num }, { text: ";", color: plain }]} />
                        <div className="mt-2" />
                        <CodeLine tokens={[{ text: "// Shift elements right", color: cm }]} />
                        <CodeLine tokens={[{ text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = arr.length - 1; i > ", color: plain }, { text: "0", color: num }, { text: "; i--) {", color: plain }]} />
                        <CodeLine tokens={[{ text: "    arr[i] = arr[i - 1];", color: plain }]} />
                        <CodeLine tokens={[{ text: "}", color: plain }]} />
                        <CodeLine tokens={[{ text: "arr[0] = newElement;", color: plain }]} />
                      </ExampleShell>
                    </div>
                    <ExampleShell
                      id="insert-position"
                      label="Insert at Specific Position"
                      accentColor="border-orange-500"
                      code={`// Insert at position pos - O(n)
public static int[] insertAtPosition(int[] arr, int element, int position, int size) {
    for (int i = size; i > position; i--) {
        arr[i] = arr[i - 1];
    }
    arr[position] = element;
    return arr;
}`}
                    >
                      <CodeLine tokens={[{ text: "// Insert at position pos - O(n)", color: cm }]} />
                      <CodeLine tokens={[{ text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int", color: type }, { text: "[] ", color: plain }, { text: "insertAtPosition", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr, int element, int position, int size) {", color: plain }]} />
                      <CodeLine tokens={[{ text: "    for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = size; i > position; i--) {", color: plain }]} />
                      <CodeLine tokens={[{ text: "        arr[i] = arr[i - 1];", color: plain }]} />
                      <CodeLine tokens={[{ text: "    }", color: plain }]} />
                      <CodeLine tokens={[{ text: "    arr[position] = element;", color: plain }]} />
                      <CodeLine tokens={[{ text: "    ", color: plain }, { text: "return ", color: kw }, { text: "arr;", color: plain }]} />
                      <CodeLine tokens={[{ text: "}", color: plain }]} />
                    </ExampleShell>
                  </div>
                )}

                {/* Deletion Operation */}
                {activeTab === "delete" && (
                  <div>
                    <p className="text-gray-700 mb-4">
                      <strong>Deletion</strong> removes an element from the array. Like insertion, it takes
                      <strong className="text-green-600"> O(1) from end</strong> and 
                      <strong className="text-red-600"> O(n) from beginning/middle</strong> (requires shifting).
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <ExampleShell
                        id="delete-end"
                        label="Delete from End"
                        accentColor="border-green-500"
                        code={`// Delete from end - O(1)
int[] arr = {10, 20, 30, 40, 50};
int size = 5;

size--; // Just decrease size`}
                        showTry={false}
                      >
                        <CodeLine tokens={[{ text: "// Delete from end - O(1)", color: cm }]} />
                        <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "10", color: num }, { text: ", ", color: plain }, { text: "20", color: num }, { text: ", ", color: plain }, { text: "30", color: num }, { text: ", ", color: plain }, { text: "40", color: num }, { text: ", ", color: plain }, { text: "50", color: num }, { text: "};", color: plain }]} />
                        <CodeLine tokens={[{ text: "int", color: type }, { text: " size = ", color: plain }, { text: "5", color: num }, { text: ";", color: plain }]} />
                        <CodeLine tokens={[{ text: "size--; ", color: plain }, { text: "// Just decrease size", color: cm }]} />
                      </ExampleShell>

                      <ExampleShell
                        id="delete-beginning"
                        label="Delete from Beginning"
                        accentColor="border-red-500"
                        code={`// Delete from beginning - O(n)
int[] arr = {10, 20, 30, 40, 50};

// Shift elements left
for (int i = 0; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
}`}
                        showTry={false}
                      >
                        <CodeLine tokens={[{ text: "// Delete from beginning - O(n)", color: cm }]} />
                        <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "10", color: num }, { text: ", ", color: plain }, { text: "20", color: num }, { text: ", ", color: plain }, { text: "30", color: num }, { text: ", ", color: plain }, { text: "40", color: num }, { text: ", ", color: plain }, { text: "50", color: num }, { text: "};", color: plain }]} />
                        <div className="mt-2" />
                        <CodeLine tokens={[{ text: "// Shift elements left", color: cm }]} />
                        <CodeLine tokens={[{ text: "for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < arr.length - 1; i++) {", color: plain }]} />
                        <CodeLine tokens={[{ text: "    arr[i] = arr[i + 1];", color: plain }]} />
                        <CodeLine tokens={[{ text: "}", color: plain }]} />
                      </ExampleShell>
                    </div>
                    <ExampleShell
                      id="delete-position"
                      label="Delete at Specific Position"
                      accentColor="border-orange-500"
                      code={`// Delete at position pos - O(n)
public static void deleteAtPosition(int[] arr, int position, int size) {
    for (int i = position; i < size - 1; i++) {
        arr[i] = arr[i + 1];
    }
    arr[size - 1] = 0; // Optional: clear last element
}`}
                    >
                      <CodeLine tokens={[{ text: "// Delete at position pos - O(n)", color: cm }]} />
                      <CodeLine tokens={[{ text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "deleteAtPosition", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr, int position, int size) {", color: plain }]} />
                      <CodeLine tokens={[{ text: "    for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = position; i < size - 1; i++) {", color: plain }]} />
                      <CodeLine tokens={[{ text: "        arr[i] = arr[i + 1];", color: plain }]} />
                      <CodeLine tokens={[{ text: "    }", color: plain }]} />
                      <CodeLine tokens={[{ text: "    arr[size - 1] = ", color: plain }, { text: "0", color: num }, { text: "; ", color: plain }, { text: "// Optional: clear last element", color: cm }]} />
                      <CodeLine tokens={[{ text: "}", color: plain }]} />
                    </ExampleShell>
                  </div>
                )}

                {/* Search Operation */}
                {activeTab === "search" && (
                  <div>
                    <p className="text-gray-700 mb-4">
                      <strong>Search</strong> finds an element in the array. Linear search takes 
                      <strong className="text-yellow-600"> O(n) time</strong>. If the array is sorted, 
                      binary search can find elements in <strong className="text-green-600">O(log n) time</strong>.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <ExampleShell
                        id="linear-search"
                        label="Linear Search - O(n)"
                        accentColor="border-yellow-500"
                        code={`public static int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            return i; // Found at index i
        }
    }
    return -1; // Not found
}`}
                        showTry={false}
                      >
                        <CodeLine tokens={[{ text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "linearSearch", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr, int target) {", color: plain }]} />
                        <CodeLine tokens={[{ text: "    for ", color: kw }, { text: "(", color: plain }, { text: "int ", color: type }, { text: "i = ", color: plain }, { text: "0", color: num }, { text: "; i < arr.length; i++) {", color: plain }]} />
                        <CodeLine tokens={[{ text: "        if ", color: kw }, { text: "(arr[i] == target) {", color: plain }]} />
                        <CodeLine tokens={[{ text: "            ", color: plain }, { text: "return ", color: kw }, { text: "i; ", color: plain }, { text: "// Found at index i", color: cm }]} />
                        <CodeLine tokens={[{ text: "        }", color: plain }]} />
                        <CodeLine tokens={[{ text: "    }", color: plain }]} />
                        <CodeLine tokens={[{ text: "    ", color: plain }, { text: "return ", color: kw }, { text: "-", color: plain }, { text: "1", color: num }, { text: "; ", color: plain }, { text: "// Not found", color: cm }]} />
                        <CodeLine tokens={[{ text: "}", color: plain }]} />
                      </ExampleShell>

                      <ExampleShell
                        id="binary-search"
                        label="Binary Search - O(log n)"
                        accentColor="border-green-500"
                        code={`// Array must be sorted
public static int binarySearch(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`}
                        showTry={false}
                      >
                        <CodeLine tokens={[{ text: "// Array must be sorted", color: cm }]} />
                        <CodeLine tokens={[{ text: "public ", color: kw }, { text: "static ", color: kw }, { text: "int ", color: type }, { text: "binarySearch", color: fn }, { text: "(", color: plain }, { text: "int", color: type }, { text: "[] arr, int target) {", color: plain }]} />
                        <CodeLine tokens={[{ text: "    ", color: plain }, { text: "int ", color: type }, { text: "left = ", color: plain }, { text: "0", color: num }, { text: ", right = arr.length - 1;", color: plain }]} />
                        <div className="mt-2" />
                        <CodeLine tokens={[{ text: "    while ", color: kw }, { text: "(left <= right) {", color: plain }]} />
                        <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int ", color: type }, { text: "mid = left + (right - left) / 2;", color: plain }]} />
                        <div className="mt-2" />
                        <CodeLine tokens={[{ text: "        if ", color: kw }, { text: "(arr[mid] == target) ", color: plain }, { text: "return ", color: kw }, { text: "mid;", color: plain }]} />
                        <CodeLine tokens={[{ text: "        if ", color: kw }, { text: "(arr[mid] < target) left = mid + 1;", color: plain }]} />
                        <CodeLine tokens={[{ text: "        ", color: plain }, { text: "else ", color: kw }, { text: "right = mid - 1;", color: plain }]} />
                        <CodeLine tokens={[{ text: "    }", color: plain }]} />
                        <CodeLine tokens={[{ text: "    ", color: plain }, { text: "return ", color: kw }, { text: "-", color: plain }, { text: "1", color: num }, { text: ";", color: plain }]} />
                        <CodeLine tokens={[{ text: "}", color: plain }]} />
                      </ExampleShell>
                    </div>
                  </div>
                )}

                {/* Update Operation */}
                {activeTab === "update" && (
                  <div>
                    <p className="text-gray-700 mb-4">
                      <strong>Update</strong> modifies an existing element. This is the fastest operation 
                      because arrays support <strong className="text-green-600">O(1) random access</strong>.
                    </p>
                    <ExampleShell
                      id="update"
                      label="Array Update - O(1)"
                      accentColor="border-green-500"
                      code={`int[] arr = {10, 20, 30, 40, 50};

// Update element at index 2 to 99
arr[2] = 99;

// Now array becomes: {10, 20, 99, 40, 50}

// Update multiple elements
for (int i = 0; i < arr.length; i++) {
    arr[i] = arr[i] * 2; // Double each element
}`}
                    >
                      <CodeLine tokens={[{ text: "int", color: type }, { text: "[] arr = {", color: plain }, { text: "10", color: num }, { text: ", ", color: plain }, { text: "20", color: num }, { text: ", ", color: plain }, { text: "30", color: num }, { text: ", ", color: plain }, { text: "40", color: num }, { text: ", ", color: plain }, { text: "50", color: num }, { text: "};", color: plain }]} />
                      <div className="mt-2" />
                      <CodeLine tokens={[{ text: "// Update element at index 2 to 99", color: cm }]} />
                      <CodeLine tokens={[{ text: "arr[2] = ", color: plain }, { text: "99", color: num }, { text: ";", color: plain }]} />
                      <div className="mt-2" />
                      <CodeLine tokens={[{ text: "// Now array becomes: {10, 20, 99, 40, 50}", color: cm }]} />
                    </ExampleShell>
                  </div>
                )}
              </section>

              {/* Complete Example Section */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Complete Example Program
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Here's a complete Java program demonstrating all array operations:
                </p>

                <ExampleShell
                  id="complete"
                  label="Complete Array Operations Demo"
                  accentColor="border-purple-500"
                  code={`public class ArrayOperationsDemo {
    public static void main(String[] args) {
        int[] arr = new int[10];
        int size = 0;
        
        // Insert elements
        arr[size++] = 10;
        arr[size++] = 20;
        arr[size++] = 30;
        
        // Traverse
        System.out.print("Array: ");
        for (int i = 0; i < size; i++) {
            System.out.print(arr[i] + " ");
        }
        
        // Insert at position
        for (int i = size; i > 1; i--) {
            arr[i] = arr[i - 1];
        }
        arr[1] = 15;
        size++;
        
        // Delete from position
        for (int i = 2; i < size - 1; i++) {
            arr[i] = arr[i + 1];
        }
        size--;
        
        // Search
        int target = 20;
        int pos = -1;
        for (int i = 0; i < size; i++) {
            if (arr[i] == target) pos = i;
        }
        
        // Update
        if (pos != -1) arr[pos] = 25;
    }
}`}
                >
                  <CodeLine tokens={[{ text: "public ", color: kw }, { text: "class ", color: kw }, { text: "ArrayOperationsDemo {", color: plain }]} />
                  <CodeLine tokens={[{ text: "    ", color: plain }, { text: "public ", color: kw }, { text: "static ", color: kw }, { text: "void ", color: type }, { text: "main", color: fn }, { text: "(String[] args) {", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: "[] arr = ", color: kw }, { text: "new ", color: kw }, { text: "int", color: type }, { text: "[", color: plain }, { text: "10", color: num }, { text: "];", color: plain }]} />
                  <CodeLine tokens={[{ text: "        ", color: plain }, { text: "int", color: type }, { text: " size = ", color: plain }, { text: "0", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        arr[size++] = ", color: plain }, { text: "10", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        arr[size++] = ", color: plain }, { text: "20", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "        arr[size++] = ", color: plain }, { text: "30", color: num }, { text: ";", color: plain }]} />
                  <CodeLine tokens={[{ text: "    }", color: plain }]} />
                  <CodeLine tokens={[{ text: "}", color: plain }]} />
                </ExampleShell>
              </section>

              {/* Time Complexity Summary Table */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Time Complexity Summary
                </h2>

                <div className="overflow-x-auto rounded-lg border border-gray-300 my-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#E7E9EB] border-b border-gray-300">
                        {["Operation", "Beginning", "Middle", "End", "Best Case", "Worst Case"].map((h) => (
                          <th key={h} className="text-left px-4 py-3 font-bold text-gray-900 whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Access", "O(1)", "O(1)", "O(1)", "O(1)", "O(1)"],
                        ["Search", "O(n)", "O(n)", "O(n)", "O(1) (target at 0)", "O(n)"],
                        ["Insertion", "O(n)", "O(n)", "O(1)", "O(1) (at end)", "O(n)"],
                        ["Deletion", "O(n)", "O(n)", "O(1)", "O(1) (from end)", "O(n)"],
                        ["Update", "O(1)", "O(1)", "O(1)", "O(1)", "O(1)"],
                      ].map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#f9f9f9]"}>
                          <td className="px-4 py-3 font-semibold text-gray-900">{row[0]}</td>
                          <td className="px-4 py-3 font-mono">{row[1]}</td>
                          <td className="px-4 py-3 font-mono">{row[2]}</td>
                          <td className="px-4 py-3 font-mono">{row[3]}</td>
                          <td className="px-4 py-3 font-mono text-green-600">{row[4]}</td>
                          <td className="px-4 py-3 font-mono text-red-600">{row[5]}</td>
                        </tr>
                      ))}
                    </tbody>
                   </table>
                </div>

                <div className="bg-[#d9eee1] border-l-4 border-[#04AA6D] p-4 rounded my-4">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Key Insight:</strong> Array access is O(1) - this is why arrays are so powerful!
                    However, insertions and deletions (except at the end) require shifting elements,
                    making them O(n) operations.
                  </p>
                </div>
              </section>

              {/* Common Mistakes Section */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Common Mistakes to Avoid
                </h2>

                <div className="space-y-3 my-6">
                  {[
                    { mistake: "ArrayIndexOutOfBoundsException", fix: "Always ensure index < array.length" },
                    { mistake: "Off-by-one errors in loops", fix: "Use i < arr.length not i <= arr.length" },
                    { mistake: "Forgetting to shift elements during insertion/deletion", fix: "Always shift before insert/after delete" },
                    { mistake: "Not handling empty arrays", fix: "Check size before operations" },
                    { mistake: "Assuming arrays can grow dynamically", fix: "Use ArrayList for dynamic sizing" },
                  ].map((item, i) => (
                    <div key={i} className="bg-red-50 border-l-4 border-red-400 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-red-700">{item.mistake}</p>
                          <p className="text-sm text-gray-700">✓ {item.fix}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Practice Problems */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
                  <span className="w-2 h-8 bg-orange-500 mr-3 rounded inline-block" />
                  Practice Problems
                </h2>

                <div className="space-y-3 my-6">
                  {[
                    "Write a function to rotate an array by k positions",
                    "Implement a function to reverse an array in-place",
                    "Find the second largest element in an array",
                    "Remove duplicates from a sorted array",
                    "Move all zeros to the end of the array while preserving order",
                  ].map((q, i) => (
                    <div key={i} className="bg-[#E7E9EB] rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-[#04AA6D] shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700">{q}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Summary */}
              <section className="mb-8">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 text-[#04AA6D] mr-2" />
                    Summary
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none">
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                      <span><strong>Access</strong> and <strong>Update</strong> are O(1) - arrays excel at random access</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                      <span><strong>Insertion/Deletion</strong> at end is O(1), but O(n) at beginning/middle</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                      <span><strong>Linear Search</strong> is O(n), <strong>Binary Search</strong> is O(log n) for sorted arrays</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                      <span>Always check <strong>boundaries</strong> to avoid ArrayIndexOutOfBoundsException</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#04AA6D] mr-2 mt-0.5">✓</span>
                      <span>For dynamic sizing, use <strong>ArrayList</strong> instead of primitive arrays</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Bottom Nav */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Types of Data Structures
                </Button>
                <Button className="font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                  Prefix Sum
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
                    Run array operations in your browser and see how different operations affect performance.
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
                    <h3 className="font-bold text-lg text-gray-900">Next Topic: Prefix Sum</h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Learn how to optimize range sum queries using the prefix sum technique.
                  </p>
                  <Button className="w-full font-mono bg-[#04AA6D] hover:bg-[#059862] text-white border-0">
                    Continue Learning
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

export default ArrayOperationsPage;