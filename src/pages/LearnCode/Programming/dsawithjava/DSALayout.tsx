import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Code } from "lucide-react";
import Sidebar from "../../../../components/section/SideBarSection";
import { ToggleSideBarButton } from "../../../../components/ui/TogleSideBarButton";



const sidebarSections= [
  {
    title: "DSA Basics",
    items: [
      "DSA HOME",
      "Introduction to DSA",
      "Why Learn DSA?",
      "Types of Data Structures",
      "Algorithms Basics",
      "Complexity Analysis",
      "Time Complexity",
      "Space Complexity",
      "Big O, Omega, Theta",
      "Best, Worst, Average Case",
      "Amortized Analysis",
    ],
  },

  {
    title: "Arrays",
    items: [
      "Arrays Introduction",
      "Memory Representation",
      "Array Operations",
      "Prefix Sum",
      "Kadane’s Algorithm",
      "Sliding Window",
      "Two Pointer Technique",
      "2D Arrays",
      "Matrix Problems",
      "Array Rotation",
      // "Searching in Array",
      // "Sorting in Arrays",
      // "Advanced Array Problems",
    ],
  },

  {
    title: "Strings",
    items: [
      "String Basics",
      "String Operations",
      "Palindrome Problems",
      "Anagram Problems",
      "Pattern Matching",
      "Rabin-Karp Algorithm",
      "KMP Algorithm",
      "Z Algorithm",
      "String Hashing",
    ],
  },

  {
    title: "Searching & Sorting",
    items: [
      "Linear Search",
      "Binary Search",
      "Binary Search on Answer",
      "Ternary Search",
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Merge Sort",
      "Quick Sort",
      "Heap Sort",
      "Counting Sort",
      "Radix Sort",
      "Bucket Sort",
      "Sorting Stability",
    ],
  },

  {
    title: "Recursion & Backtracking",
    items: [
      "Recursion Basics",
      "Recursive Tree",
      "Tail Recursion",
      "Backtracking Basics",
      "Subsets",
      "Permutations",
      "N-Queens Problem",
      "Sudoku Solver",
      "Maze Problems",
    ],
  },

  {
    title: "Linked Lists",
    items: [
      "Singly Linked List",
      "Doubly Linked List",
      "Circular Linked List",
      "Insertion & Deletion",
      "Reverse Linked List",
      "Detect Cycle",
      "Floyd’s Cycle Algorithm",
      "Merge Two Lists",
      "LRU Cache",
    ],
  },

  {
    title: "Stacks",
    items: [
      "Stack Basics",
      "Implementation (Array & LL)",
      "Balanced Parentheses",
      "Next Greater Element",
      "Min Stack",
      "Infix, Prefix, Postfix",
      "Expression Evaluation",
      "Monotonic Stack",
    ],
  },

  {
    title: "Queues",
    items: [
      "Queue Basics",
      "Circular Queue",
      "Deque",
      "Priority Queue",
      "Queue using Stack",
      "Sliding Window Maximum",
    ],
  },

  {
    title: "Hashing",
    items: [
      "Hash Table Basics",
      "Hash Functions",
      "Collision Handling",
      "Chaining",
      "Open Addressing",
      "HashMap vs HashSet",
      "Frequency Count Problems",
    ],
  },

  {
    title: "Trees",
    items: [
      "Tree Basics",
      "Binary Tree",
      "Tree Traversals (DFS)",
      "Level Order Traversal (BFS)",
      "Binary Search Tree",
      "BST Operations",
      "AVL Tree",
      "Segment Tree",
      "Fenwick Tree (BIT)",
      "Trie",
      "Lowest Common Ancestor",
    ],
  },

  {
    title: "Heaps",
    items: [
      "Heap Basics",
      "Min Heap",
      "Max Heap",
      "Heap Operations",
      "Priority Queue",
      "Heap Sort",
      "Top K Elements",
    ],
  },

  {
    title: "Graphs",
    items: [
      "Graph Basics",
      "Graph Representation",
      "BFS",
      "DFS",
      "Connected Components",
      "Cycle Detection",
      "Topological Sort",
      "Shortest Path (Dijkstra)",
      "Bellman-Ford",
      "Floyd Warshall",
      "Minimum Spanning Tree",
      "Kruskal Algorithm",
      "Prim Algorithm",
      "Union Find (DSU)",
    ],
  },

  {
    title: "Dynamic Programming",
    items: [
      "DP Introduction",
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack Problem",
      "Longest Common Subsequence",
      "Longest Increasing Subsequence",
      "Matrix Chain Multiplication",
      "DP on Trees",
      "DP on Graphs",
    ],
  },

  {
    title: "Greedy Algorithms",
    items: [
      "Greedy Basics",
      "Activity Selection",
      "Fractional Knapsack",
      "Huffman Coding",
      "Interval Problems",
    ],
  },

  {
    title: "Bit Manipulation",
    items: [
      "Bit Basics",
      "Bitwise Operators",
      "Set, Clear, Toggle Bits",
      "Power of Two",
      "XOR Tricks",
      "Subset Generation",
    ],
  },

  {
    title: "Advanced Topics",
    items: [
      "Divide & Conquer",
      "Randomized Algorithms",
      "String Algorithms Advanced",
      "Game Theory Basics",
      "Advanced Graphs",
    ],
  },

  {
    title: "Interview Preparation",
    items: [
      "Patterns in DSA",
      "Top Interview Questions",
      "Company-wise Questions",
      "Mock Interviews",
      "Time Management",
    ],
  },
];

const DSALayout = () => {
    const navigate = useNavigate()
  const [activeItem, setActiveItem] = useState(localStorage.getItem("activeItem") || "DSA Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  localStorage.setItem("activeItem", activeItem);
useEffect(() => {
 const saved = localStorage.getItem("activeItem");
 if(saved) setActiveItem(saved);
}, []);
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        marginTop: 96,
      }}
    >
      <div className="flex flex-col lg:flex-row relative">

        {/* Sidebar */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
        onItemClick={(item) => {
  setActiveItem(item);

  const slug = item
    .toLowerCase()
    .replace(/\s+/g, "-"); // convert to URL

  navigate(`/DSA-with-java/${slug}`);
}}
          title="DSA Tutorial"
          icon={<Code className="w-5 h-5 text-[#04AA6D]" />}
          accentBgClass="bg-[#04AA6D]"
        />

        {/* Mobile toggle */}
        <ToggleSideBarButton
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          bg="bg-[#04AA6D]"
        />

        {/* Page content injected here by React Router */}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default DSALayout;