import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Book,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Binary,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#E76F00"; // Java orange
// const ACCENT_BLUE = "#5382A1"; // Java blue

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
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
      "Searching in Array",
      "Sorting in Arrays",
      "Advanced Array Problems",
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

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeComplexityAnalysis = `// Example: Understanding Time Complexity

// O(1) - Constant Time
public int getFirstElement(int[] arr) {
    return arr[0];  // Always takes same time
}

// O(n) - Linear Time
public int findMax(int[] arr) {
    int max = arr[0];
    for (int i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;  // Time grows linearly with input size
}

// O(n²) - Quadratic Time
public void printPairs(int[] arr) {
    for (int i = 0; i < arr.length; i++) {
        for (int j = 0; j < arr.length; j++) {
            System.out.println(arr[i] + "," + arr[j]);
        }
    }
}

// O(log n) - Logarithmic Time
public int binarySearch(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`;

const codeBinarySearch = `public class BinarySearch {
    // Iterative Binary Search
    public static int binarySearchIterative(int[] arr, int target) {
        int left = 0;
        int right = arr.length - 1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;  // Avoid overflow
            
            if (arr[mid] == target) {
                return mid;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;  // Not found
    }
    
    // Recursive Binary Search
    public static int binarySearchRecursive(int[] arr, int target, int left, int right) {
        if (left > right) return -1;
        
        int mid = left + (right - left) / 2;
        
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            return binarySearchRecursive(arr, target, mid + 1, right);
        } else {
            return binarySearchRecursive(arr, target, left, mid - 1);
        }
    }
    
    public static void main(String[] args) {
        int[] arr = {1, 3, 5, 7, 9, 11, 13, 15};
        int target = 7;
        
        int result = binarySearchIterative(arr, target);
        System.out.println("Element found at index: " + result);
        
        // Expected output: Element found at index: 3
    }
}`;

const codeBubbleSort = `public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    // Swap
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            
            // If no swaps, array is sorted
            if (!swapped) break;
        }
    }
    
    public static void main(String[] args) {
        int[] arr = {64, 34, 25, 12, 22, 11, 90};
        bubbleSort(arr);
        
        System.out.println("Sorted array: " + Arrays.toString(arr));
        // Output: [11, 12, 22, 25, 34, 64, 90]
    }
}

// Time Complexity: O(n²) worst case, O(n) best case
// Space Complexity: O(1)`;

const codeMergeSort = `public class MergeSort {
    public static void mergeSort(int[] arr, int left, int right) {
        if (left < right) {
            int mid = left + (right - left) / 2;
            
            // Recursively sort halves
            mergeSort(arr, left, mid);
            mergeSort(arr, mid + 1, right);
            
            // Merge sorted halves
            merge(arr, left, mid, right);
        }
    }
    
    public static void merge(int[] arr, int left, int mid, int right) {
        int n1 = mid - left + 1;
        int n2 = right - mid;
        
        int[] leftArr = new int[n1];
        int[] rightArr = new int[n2];
        
        // Copy data
        for (int i = 0; i < n1; i++)
            leftArr[i] = arr[left + i];
        for (int j = 0; j < n2; j++)
            rightArr[j] = arr[mid + 1 + j];
        
        // Merge
        int i = 0, j = 0, k = left;
        while (i < n1 && j < n2) {
            if (leftArr[i] <= rightArr[j]) {
                arr[k] = leftArr[i];
                i++;
            } else {
                arr[k] = rightArr[j];
                j++;
            }
            k++;
        }
        
        // Copy remaining elements
        while (i < n1) {
            arr[k] = leftArr[i];
            i++;
            k++;
        }
        while (j < n2) {
            arr[k] = rightArr[j];
            j++;
            k++;
        }
    }
    
    public static void main(String[] args) {
        int[] arr = {38, 27, 43, 3, 9, 82, 10};
        mergeSort(arr, 0, arr.length - 1);
        System.out.println("Sorted: " + Arrays.toString(arr));
    }
}

// Time Complexity: O(n log n) in all cases
// Space Complexity: O(n)`;

const codeLinkedList = `// Node class for Linked List
class ListNode {
    int val;
    ListNode next;
    
    ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}

public class LinkedList {
    private ListNode head;
    
    // Insert at beginning
    public void insertAtBeginning(int val) {
        ListNode newNode = new ListNode(val);
        newNode.next = head;
        head = newNode;
    }
    
    // Insert at end
    public void insertAtEnd(int val) {
        ListNode newNode = new ListNode(val);
        if (head == null) {
            head = newNode;
            return;
        }
        
        ListNode current = head;
        while (current.next != null) {
            current = current.next;
        }
        current.next = newNode;
    }
    
    // Delete by value
    public void delete(int val) {
        if (head == null) return;
        
        if (head.val == val) {
            head = head.next;
            return;
        }
        
        ListNode current = head;
        while (current.next != null && current.next.val != val) {
            current = current.next;
        }
        
        if (current.next != null) {
            current.next = current.next.next;
        }
    }
    
    // Reverse linked list
    public void reverse() {
        ListNode prev = null;
        ListNode current = head;
        ListNode next = null;
        
        while (current != null) {
            next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        head = prev;
    }
    
    // Print list
    public void printList() {
        ListNode current = head;
        while (current != null) {
            System.out.print(current.val + " -> ");
            current = current.next;
        }
        System.out.println("null");
    }
    
    public static void main(String[] args) {
        LinkedList list = new LinkedList();
        list.insertAtEnd(1);
        list.insertAtEnd(2);
        list.insertAtEnd(3);
        list.insertAtBeginning(0);
        list.printList();  // 0 -> 1 -> 2 -> 3 -> null
        
        list.reverse();
        list.printList();  // 3 -> 2 -> 1 -> 0 -> null
    }
}`;

const codeStack = `// Stack implementation using array
public class Stack {
    private int[] arr;
    private int top;
    private int capacity;
    
    public Stack(int size) {
        arr = new int[size];
        capacity = size;
        top = -1;
    }
    
    // Push element
    public void push(int val) {
        if (isFull()) {
            System.out.println("Stack Overflow");
            return;
        }
        arr[++top] = val;
    }
    
    // Pop element
    public int pop() {
        if (isEmpty()) {
            System.out.println("Stack Underflow");
            return -1;
        }
        return arr[top--];
    }
    
    // Peek top element
    public int peek() {
        if (!isEmpty()) {
            return arr[top];
        }
        return -1;
    }
    
    public boolean isEmpty() {
        return top == -1;
    }
    
    public boolean isFull() {
        return top == capacity - 1;
    }
    
    // Check if parentheses are balanced
    public static boolean isBalanced(String expr) {
        Stack stack = new Stack(expr.length());
        
        for (char ch : expr.toCharArray()) {
            if (ch == '(' || ch == '{' || ch == '[') {
                stack.push(ch);
            } else if (ch == ')' || ch == '}' || ch == ']') {
                if (stack.isEmpty()) return false;
                char top = (char) stack.pop();
                if (!isMatchingPair(top, ch)) return false;
            }
        }
        return stack.isEmpty();
    }
    
    private static boolean isMatchingPair(char open, char close) {
        return (open == '(' && close == ')') ||
               (open == '{' && close == '}') ||
               (open == '[' && close == ']');
    }
    
    public static void main(String[] args) {
        String expr = "{[()]}";
        System.out.println("Balanced: " + isBalanced(expr));  // true
    }
}`;

const codeQueue = `// Queue implementation using array
public class Queue {
    private int[] arr;
    private int front;
    private int rear;
    private int size;
    private int capacity;
    
    public Queue(int capacity) {
        this.capacity = capacity;
        arr = new int[capacity];
        front = 0;
        rear = -1;
        size = 0;
    }
    
    // Enqueue element
    public void enqueue(int val) {
        if (isFull()) {
            System.out.println("Queue is full");
            return;
        }
        rear = (rear + 1) % capacity;
        arr[rear] = val;
        size++;
    }
    
    // Dequeue element
    public int dequeue() {
        if (isEmpty()) {
            System.out.println("Queue is empty");
            return -1;
        }
        int val = arr[front];
        front = (front + 1) % capacity;
        size--;
        return val;
    }
    
    // Get front element
    public int peek() {
        if (isEmpty()) return -1;
        return arr[front];
    }
    
    public boolean isEmpty() {
        return size == 0;
    }
    
    public boolean isFull() {
        return size == capacity;
    }
    
    public static void main(String[] args) {
        Queue queue = new Queue(5);
        queue.enqueue(1);
        queue.enqueue(2);
        queue.enqueue(3);
        
        System.out.println("Dequeued: " + queue.dequeue());  // 1
        System.out.println("Front: " + queue.peek());       // 2
    }
}`;

const codeBinaryTree = `// Binary Tree Node
class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;
    
    TreeNode(int val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

public class BinaryTree {
    TreeNode root;
    
    // Inorder Traversal (Left - Root - Right)
    public void inorder(TreeNode node) {
        if (node == null) return;
        inorder(node.left);
        System.out.print(node.val + " ");
        inorder(node.right);
    }
    
    // Preorder Traversal (Root - Left - Right)
    public void preorder(TreeNode node) {
        if (node == null) return;
        System.out.print(node.val + " ");
        preorder(node.left);
        preorder(node.right);
    }
    
    // Postorder Traversal (Left - Right - Root)
    public void postorder(TreeNode node) {
        if (node == null) return;
        postorder(node.left);
        postorder(node.right);
        System.out.print(node.val + " ");
    }
    
    // Level Order Traversal (BFS)
    public void levelOrder() {
        if (root == null) return;
        
        Queue<TreeNode> queue = new LinkedList<>();
        queue.add(root);
        
        while (!queue.isEmpty()) {
            TreeNode node = queue.poll();
            System.out.print(node.val + " ");
            
            if (node.left != null) queue.add(node.left);
            if (node.right != null) queue.add(node.right);
        }
    }
    
    // Find height of tree
    public int height(TreeNode node) {
        if (node == null) return 0;
        return 1 + Math.max(height(node.left), height(node.right));
    }
    
    public static void main(String[] args) {
        BinaryTree tree = new BinaryTree();
        tree.root = new TreeNode(1);
        tree.root.left = new TreeNode(2);
        tree.root.right = new TreeNode(3);
        tree.root.left.left = new TreeNode(4);
        tree.root.left.right = new TreeNode(5);
        
        System.out.print("Inorder: ");
        tree.inorder(tree.root);  // 4 2 5 1 3
        System.out.println();
        
        System.out.print("Preorder: ");
        tree.preorder(tree.root);  // 1 2 4 5 3
        System.out.println();
        
        System.out.print("Postorder: ");
        tree.postorder(tree.root);  // 4 5 2 3 1
        System.out.println();
        
        System.out.println("Height: " + tree.height(tree.root));  // 3
    }
}`;

const codeRecursion = `public class Recursion {
    // Factorial using recursion
    public static int factorial(int n) {
        if (n <= 1) return 1;  // Base case
        return n * factorial(n - 1);  // Recursive case
    }
    
    // Fibonacci using recursion
    public static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
    
    // Tower of Hanoi
    public static void towerOfHanoi(int n, char from, char to, char aux) {
        if (n == 1) {
            System.out.println("Move disk 1 from " + from + " to " + to);
            return;
        }
        towerOfHanoi(n - 1, from, aux, to);
        System.out.println("Move disk " + n + " from " + from + " to " + to);
        towerOfHanoi(n - 1, aux, to, from);
    }
    
    // Power function
    public static int power(int base, int exp) {
        if (exp == 0) return 1;
        if (exp % 2 == 0) {
            int half = power(base, exp / 2);
            return half * half;
        }
        return base * power(base, exp - 1);
    }
    
    public static void main(String[] args) {
        System.out.println("Factorial of 5: " + factorial(5));  // 120
        System.out.println("Fibonacci of 6: " + fibonacci(6));  // 8
        System.out.println("2^10: " + power(2, 10));  // 1024
        
        System.out.println("Tower of Hanoi with 3 disks:");
        towerOfHanoi(3, 'A', 'C', 'B');
    }
}`;

const codeDynamicProgramming = `public class DynamicProgramming {
    // Fibonacci using DP (Memoization)
    public static int fibMemo(int n, int[] memo) {
        if (n <= 1) return n;
        if (memo[n] != 0) return memo[n];
        memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
        return memo[n];
    }
    
    // Fibonacci using DP (Tabulation)
    public static int fibTabulation(int n) {
        if (n <= 1) return n;
        int[] dp = new int[n + 1];
        dp[0] = 0;
        dp[1] = 1;
        for (int i = 2; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }
        return dp[n];
    }
    
    // Climbing Stairs (LeetCode 70)
    public static int climbStairs(int n) {
        if (n <= 2) return n;
        int[] dp = new int[n + 1];
        dp[1] = 1;
        dp[2] = 2;
        for (int i = 3; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }
        return dp[n];
    }
    
    // Maximum Subarray (Kadane's Algorithm)
    public static int maxSubArray(int[] nums) {
        int maxSoFar = nums[0];
        int maxEndingHere = nums[0];
        
        for (int i = 1; i < nums.length; i++) {
            maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]);
            maxSoFar = Math.max(maxSoFar, maxEndingHere);
        }
        return maxSoFar;
    }
    
    public static void main(String[] args) {
        int n = 10;
        int[] memo = new int[n + 1];
        System.out.println("Fibonacci(10) = " + fibMemo(10, memo));
        System.out.println("Fibonacci(10) = " + fibTabulation(10));
        System.out.println("Ways to climb 5 stairs: " + climbStairs(5));
        
        int[] nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
        System.out.println("Max subarray sum: " + maxSubArray(nums));  // 6
    }
}`;

// ─── Reusable Sub-components ──────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span
        className="w-2 h-8 mr-3 rounded shrink-0"
        style={{ backgroundColor: ACCENT }}
      />
      {children}
    </h2>
  );
}

function CodeBlock({
  id,
  code,
  label = "Example",
  showTryIt = true,
  copiedId,
  onCopy,
}: {
  id: string;
  code: string;
  label?: string;
  showTryIt?: boolean;
  copiedId: string | null;
  onCopy: (code: string, id: string) => void;
}) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onCopy(code, id)}
          className="h-8 text-gray-700 hover:text-gray-900"
        >
          {copiedId === id ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
      <div
        className="bg-white p-4 sm:p-6 overflow-x-auto"
        style={{ borderLeft: `4px solid ${ACCENT}` }}
      >
        <pre className="text-xs sm:text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>
      {showTryIt && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
            style={{ backgroundColor: ACCENT }}
          >
            <Play className="w-4 h-4 mr-2" />
            Run Code
          </Button>
        </div>
      )}
    </div>
  );
}

function TipBox({
  emoji = "💡",
  title = "Tip",
  color = "yellow",
  children,
}: {
  emoji?: string;
  title?: string;
  color?: "yellow" | "blue" | "green" | "red";
  children: React.ReactNode;
}) {
  const map = {
    yellow: { bg: "bg-[#ffffcc]", border: "border-[#ffeb3b]" },
    blue:   { bg: "bg-[#eef4fb]", border: "border-[#3776ab]" },
    green:  { bg: "bg-[#f0f9eb]", border: "border-[#6db33f]" },
    red:    { bg: "bg-[#fff0f0]", border: "border-[#e53e3e]" },
  };
  const s = map[color];
  return (
    <div className={`${s.bg} border-l-4 ${s.border} p-4 rounded my-6`}>
      <p className="text-sm m-0 text-gray-800">
        <strong>
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

function ExplainTable({
  rows,
}: {
  rows: { concept: string; explanation: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        📚 Key DSA Concepts Explained
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ concept, explanation }) => (
          <div
            key={concept}
            className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start">
              {concept}
            </code>
            <span className="text-sm text-gray-600">→ {explanation}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const DSAWithJavaIntroPage = () => {
  const [activeItem, setActiveItem] = useState("DSA Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cbp = { copiedId, onCopy: handleCopy };

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">

        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ───────────────────────────────────────────────────────── */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={(item) => setActiveItem(item)}
          title="DSA with Java"
          icon={<Binary className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#E76F00]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-14 lg:hidden z-50 p-3 text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          style={{ backgroundColor: ACCENT }}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        {/* ── Main Content ──────────────────────────────────────────────────── */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>DSA</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>Java</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                DSA HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Next Topic
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                Data Structures & Algorithms with Java
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Master the fundamentals of coding interviews and efficient programming
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    The Foundation of Every Great Programmer — Master DSA to Ace Your Coding Interviews!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Data Structures and Algorithms (DSA) are the building blocks of efficient software.
                    Whether you're preparing for FAANG interviews or want to write better code, mastering
                    DSA is essential. This tutorial uses Java — one of the most popular languages for
                    DSA and technical interviews!
                  </p>
                </div>
              </div>

              {/* ── What is DSA ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What are Data Structures & Algorithms? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Data Structures</strong> are ways to organize and store
                    data efficiently. <strong className="text-gray-900">Algorithms</strong> are step-by-step
                    procedures for solving problems.
                  </p>
                  <p>
                    Together, they form the foundation of computer science. Choosing the right data structure
                    and algorithm can mean the difference between a program that runs in milliseconds vs one
                    that takes hours!
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>📚</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Think of a library: Data structures are like different ways to organize books
                    (by genre, author, or Dewey Decimal System). Algorithms are like different ways
                    to find a book (searching shelf by shelf, using the catalog, or asking a librarian).
                    The right combination makes finding books fast and efficient!
                  </p>
                </div>
              </section>

              {/* ── Why DSA ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Learn DSA? 🚀</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "💼", title: "Coding Interviews", desc: "90% of technical interviews focus on DSA. Essential for FAANG and top tech companies.", border: "border-blue-400" },
                    { emoji: "⚡", title: "Write Efficient Code", desc: "Learn to write code that scales from 100 to 1 million users.", border: "border-green-500" },
                    { emoji: "🧠", title: "Problem Solving", desc: "Develop logical thinking and systematic problem-solving skills.", border: "border-yellow-400" },
                    { emoji: "💰", title: "Higher Salary", desc: "DSA mastery correlates with higher-paying software engineering roles.", border: "border-red-400" },
                    { emoji: "🔧", title: "Optimization", desc: "Understand time/space trade-offs to optimize existing code.", border: "border-purple-400" },
                    { emoji: "🌍", title: "Universal Language", desc: "DSA concepts apply across all programming languages.", border: "border-orange-400" },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-4 sm:p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-2xl sm:text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-sm sm:text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Complexity Analysis ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Time & Space Complexity ⏱️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Before diving into specific data structures, understand how we measure efficiency.
                  <strong className="text-gray-900"> Big O Notation</strong> describes how runtime grows
                  with input size.
                </p>

                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Notation</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Name</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Example</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["O(1)", "Constant", "Array access by index"],
                        ["O(log n)", "Logarithmic", "Binary search"],
                        ["O(n)", "Linear", "Finding max in array"],
                        ["O(n log n)", "Linearithmic", "Merge sort, Quick sort"],
                        ["O(n²)", "Quadratic", "Bubble sort, Nested loops"],
                        ["O(2ⁿ)", "Exponential", "Recursive Fibonacci"],
                        ["O(n!)", "Factorial", "Traveling salesman"],
                      ].map(([notation, name, example]) => (
                        <tr key={notation} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs" style={{ color: ACCENT }}>{notation}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{name}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs">{example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <CodeBlock id="complexity" code={codeComplexityAnalysis} label="Complexity Examples" {...cbp} />

                <ExplainTable
                  rows={[
                    { concept: "Time Complexity", explanation: "How runtime increases with input size" },
                    { concept: "Space Complexity", explanation: "How memory usage increases with input size" },
                    { concept: "Big O", explanation: "Upper bound — worst-case scenario" },
                    { concept: "Ω (Omega)", explanation: "Lower bound — best-case scenario" },
                    { concept: "Θ (Theta)", explanation: "Tight bound — average-case scenario" },
                  ]}
                />
              </section>

              {/* ── Arrays ────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Arrays — The Simplest Data Structure 📊</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Arrays store elements of the same type in contiguous memory locations.
                  They offer O(1) access time but fixed size (in traditional arrays).
                </p>

                <div className="bg-gray-100 rounded-lg p-4 my-4 text-center">
                  <div className="font-mono text-sm">
                    <span className="inline-block border p-2 mx-1 bg-blue-100">[0]</span>
                    <span className="inline-block border p-2 mx-1 bg-green-100">[1]</span>
                    <span className="inline-block border p-2 mx-1 bg-yellow-100">[2]</span>
                    <span className="inline-block border p-2 mx-1 bg-red-100">[3]</span>
                    <span className="inline-block border p-2 mx-1 bg-purple-100">[4]</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">Contiguous memory locations → Fast access by index</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
                  {[
                    { op: "Access", time: "O(1)" },
                    { op: "Search", time: "O(n)" },
                    { op: "Insert", time: "O(n)" },
                    { op: "Delete", time: "O(n)" },
                  ].map(({ op, time }) => (
                    <div key={op} className="text-center p-2 bg-gray-50 rounded">
                      <p className="font-bold text-xs text-gray-900">{op}</p>
                      <code className="text-xs text-gray-600">{time}</code>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Searching Algorithms ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Searching Algorithms 🔍</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Linear Search</h3>
                    <p className="text-xs text-gray-600">Check each element sequentially</p>
                    <p className="text-xs font-mono mt-2">Time: O(n) | Space: O(1)</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Binary Search</h3>
                    <p className="text-xs text-gray-600">Divide and conquer (requires sorted array)</p>
                    <p className="text-xs font-mono mt-2">Time: O(log n) | Space: O(1)</p>
                  </div>
                </div>

                <CodeBlock id="binarysearch" code={codeBinarySearch} label="Binary Search Implementation" {...cbp} />
              </section>

              {/* ── Sorting Algorithms ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Sorting Algorithms 📊</SectionHeading>
                
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Algorithm</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Best</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Average</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Worst</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Space</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Bubble Sort", "O(n)", "O(n²)", "O(n²)", "O(1)"],
                        ["Selection Sort", "O(n²)", "O(n²)", "O(n²)", "O(1)"],
                        ["Insertion Sort", "O(n)", "O(n²)", "O(n²)", "O(1)"],
                        ["Merge Sort", "O(n log n)", "O(n log n)", "O(n log n)", "O(n)"],
                        ["Quick Sort", "O(n log n)", "O(n log n)", "O(n²)", "O(log n)"],
                        ["Heap Sort", "O(n log n)", "O(n log n)", "O(n log n)", "O(1)"],
                      ].map(([algo, best, avg, worst, space]) => (
                        <tr key={algo} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{algo}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-green-600">{best}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-700">{avg}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-red-600">{worst}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-700">{space}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <CodeBlock id="bubblesort" code={codeBubbleSort} label="Bubble Sort" {...cbp} />
                <CodeBlock id="mergesort" code={codeMergeSort} label="Merge Sort (Divide & Conquer)" {...cbp} />

                <TipBox emoji="⚡" title="Quick Sort vs Merge Sort" color="blue">
                  Quick Sort is generally faster in practice despite O(n²) worst case, thanks to
                  cache efficiency and in-place sorting. Merge Sort is preferred when stable sorting
                  is needed or when dealing with linked lists.
                </TipBox>
              </section>

              {/* ── Linked Lists ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Linked Lists 🔗</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Linked lists consist of nodes where each node contains data and a reference to the next node.
                  Unlike arrays, they offer O(1) insertion/deletion but O(n) access time.
                </p>

                <div className="bg-gray-100 rounded-lg p-4 my-4 text-center">
                  <div className="font-mono text-sm flex justify-center flex-wrap">
                    <span className="inline-block border p-2 mx-1 bg-blue-100">[Data|Next]</span>
                    <ArrowRight className="w-4 h-4 inline mx-1" />
                    <span className="inline-block border p-2 mx-1 bg-green-100">[Data|Next]</span>
                    <ArrowRight className="w-4 h-4 inline mx-1" />
                    <span className="inline-block border p-2 mx-1 bg-yellow-100">[Data|Next]</span>
                    <ArrowRight className="w-4 h-4 inline mx-1" />
                    <span className="inline-block border p-2 mx-1 bg-gray-400">null</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
                  {[
                    { type: "Singly Linked", desc: "Each node points to next node" },
                    { type: "Doubly Linked", desc: "Nodes point to next and previous" },
                    { type: "Circular", desc: "Last node points back to head" },
                    { type: "Skip List", desc: "Multiple layers for faster search" },
                  ].map(({ type, desc }) => (
                    <div key={type} className="p-2 bg-gray-50 rounded text-center">
                      <p className="font-bold text-xs text-gray-900">{type}</p>
                      <p className="text-xs text-gray-600">{desc}</p>
                    </div>
                  ))}
                </div>

                <CodeBlock id="linkedlist" code={codeLinkedList} label="Linked List Implementation" {...cbp} />
              </section>

              {/* ── Stacks & Queues ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Stacks & Queues 📚</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Stack (LIFO)</h3>
                    <p className="text-xs text-gray-600">Last In, First Out</p>
                    <div className="mt-2 text-xs font-mono">
                      <div>push() - Add to top</div>
                      <div>pop() - Remove from top</div>
                      <div>peek() - View top</div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Use: Function calls, undo/redo, expression evaluation</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Queue (FIFO)</h3>
                    <p className="text-xs text-gray-600">First In, First Out</p>
                    <div className="mt-2 text-xs font-mono">
                      <div>enqueue() - Add to back</div>
                      <div>dequeue() - Remove from front</div>
                      <div>peek() - View front</div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Use: Task scheduling, BFS, print spooler</p>
                  </div>
                </div>

                <CodeBlock id="stack" code={codeStack} label="Stack Implementation" {...cbp} />
                <CodeBlock id="queue" code={codeQueue} label="Queue Implementation" {...cbp} />
              </section>

              {/* ── Trees ────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Trees — Hierarchical Data 🌳</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Trees represent hierarchical relationships. Binary trees, Binary Search Trees (BST),
                  AVL trees, and heaps are common variations.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
                  {[
                    { type: "Binary Tree", desc: "Each node has ≤ 2 children" },
                    { type: "Binary Search Tree", desc: "Left < Root < Right" },
                    { type: "AVL Tree", desc: "Self-balancing BST" },
                    { type: "Heap", desc: "Complete binary tree (min/max heap)" },
                    { type: "Trie", desc: "Prefix tree for strings" },
                    { type: "Segment Tree", desc: "Range queries" },
                  ].map(({ type, desc }) => (
                    <div key={type} className="p-2 bg-gray-50 rounded text-center">
                      <p className="font-bold text-xs text-gray-900">{type}</p>
                      <p className="text-xs text-gray-600">{desc}</p>
                    </div>
                  ))}
                </div>

                <CodeBlock id="binarytree" code={codeBinaryTree} label="Binary Tree Traversals" {...cbp} />

                <ExplainTable
                  rows={[
                    { concept: "Inorder (LVR)", explanation: "Left → Root → Right. Gives sorted order in BST" },
                    { concept: "Preorder (VLR)", explanation: "Root → Left → Right. Used for copying trees" },
                    { concept: "Postorder (LRV)", explanation: "Left → Right → Root. Used for deleting trees" },
                    { concept: "Level Order", explanation: "BFS traversal. Processes level by level" },
                  ]}
                />
              </section>

              {/* ── Recursion ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Recursion — Functions Calling Themselves 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Recursion solves problems by breaking them into smaller subproblems.
                  Every recursive function needs a <strong className="text-gray-900">base case</strong> to stop.
                </p>

                <CodeBlock id="recursion" code={codeRecursion} label="Recursion Examples" {...cbp} />

                <TipBox emoji="⚠️" title="Stack Overflow Risk" color="red">
                  Recursion uses the call stack. Deep recursion can cause <strong>StackOverflowError</strong>.
                  Consider iterative solutions or tail recursion for deep recursive calls.
                </TipBox>
              </section>

              {/* ── Dynamic Programming ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Dynamic Programming — Optimize Recursion 💡</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Dynamic Programming (DP) optimizes recursive solutions by storing results of
                  subproblems (memoization) or building solutions iteratively (tabulation).
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Memoization (Top-Down)</h3>
                    <p className="text-xs text-gray-600">Store results of expensive function calls</p>
                    <p className="text-xs font-mono mt-2">Time: O(n) | Space: O(n)</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Tabulation (Bottom-Up)</h3>
                    <p className="text-xs text-gray-600">Fill DP table iteratively</p>
                    <p className="text-xs font-mono mt-2">Time: O(n) | Space: O(n) → can optimize to O(1)</p>
                  </div>
                </div>

                <CodeBlock id="dp" code={codeDynamicProgramming} label="Dynamic Programming Examples" {...cbp} />

                <div className="bg-yellow-50 rounded-lg p-4 my-4">
                  <p className="text-sm font-bold mb-2">🎯 Common DP Problems:</p>
                  <ul className="text-xs text-gray-700 space-y-1 list-disc pl-5">
                    <li>Fibonacci sequence</li>
                    <li>Climbing stairs</li>
                    <li>Maximum subarray (Kadane's Algorithm)</li>
                    <li>Knapsack problem</li>
                    <li>Longest common subsequence</li>
                    <li>Coin change</li>
                    <li>Edit distance</li>
                  </ul>
                </div>
              </section>

              {/* ── Graphs ────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Graphs — Networks & Connections 🌐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Graphs represent networks of nodes connected by edges. Used for social networks,
                  maps, recommendation systems, and more.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                  <div className="p-3 bg-gray-50 rounded">
                    <p className="font-bold text-sm">Representations:</p>
                    <ul className="text-xs text-gray-600 list-disc pl-4 mt-1">
                      <li>Adjacency Matrix — O(V²) space</li>
                      <li>Adjacency List — O(V+E) space (preferred)</li>
                      <li>Edge List — Simple list of edges</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-gray-50 rounded">
                    <p className="font-bold text-sm">Algorithms:</p>
                    <ul className="text-xs text-gray-600 list-disc pl-4 mt-1">
                      <li>BFS (Breadth-First Search)</li>
                      <li>DFS (Depth-First Search)</li>
                      <li>Dijkstra's — Shortest path</li>
                      <li>Topological Sort</li>
                      <li>Union-Find (Disjoint Set)</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* ── Problem-Solving Patterns ──────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Common Problem-Solving Patterns 🎯</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Pattern</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Description</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Example</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Two Pointers", "Use two pointers to traverse array", "Container with most water, 3Sum"],
                        ["Sliding Window", "Maintain window of elements", "Maximum subarray sum, Longest substring"],
                        ["Fast & Slow Pointers", "Detect cycles in linked lists", "Cycle detection, Find middle"],
                        ["Binary Search", "Divide search space in half", "Search in rotated array, Find peak"],
                        ["Backtracking", "Try all possibilities, backtrack", "N-Queens, Sudoku solver"],
                        ["Greedy", "Make optimal choice at each step", "Activity selection, Coin change"],
                        ["Divide & Conquer", "Split, solve, combine", "Merge sort, Quick sort"],
                        ["BFS/DFS", "Traverse trees/graphs", "Level order, Connected components"],
                      ].map(([pattern, desc, example]) => (
                        <tr key={pattern} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{pattern}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{desc}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-500 text-xs">{example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Quick Reference Cheat Sheet ───────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Data Structure</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Access</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Search</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Insert</th>
                      <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Delete</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Array", "O(1)", "O(n)", "O(n)", "O(n)"],
                        ["Stack", "O(n)", "O(n)", "O(1)", "O(1)"],
                        ["Queue", "O(n)", "O(n)", "O(1)", "O(1)"],
                        ["Singly Linked List", "O(n)", "O(n)", "O(1)", "O(1)"],
                        ["Hash Table", "N/A", "O(1)", "O(1)", "O(1)"],
                        ["Binary Search Tree", "O(log n)", "O(log n)", "O(log n)", "O(log n)"],
                        ["AVL Tree", "O(log n)", "O(log n)", "O(log n)", "O(log n)"],
                        ["Heap", "O(1)", "O(n)", "O(log n)", "O(log n)"],
                      ].map(([ds, access, search, insert, del]) => (
                        <tr key={ds} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{ds}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-700">{access}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-700">{search}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-700">{insert}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-700">{del}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-4 sm:p-6"
                  style={{ backgroundColor: "#fff8ee", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "Google processes over 3.5 billion searches per day using efficient data structures and algorithms!",
                      "The 'Tremaux's algorithm' for solving mazes is still used in modern robot vacuum cleaners.",
                      "Quicksort was invented by Tony Hoare in 1959 while he was a visiting student at Moscow State University.",
                      "The 'Dijkstra's shortest path algorithm' was invented in just 20 minutes over coffee!",
                      "Red-black trees (used in Java's TreeMap) were invented by Rudolf Bayer in 1972.",
                      "The first 'Hello World' of DSA is typically the Fibonacci sequence — dating back to 1202 AD!",
                      "A well-implemented hash table can search millions of items in microseconds.",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span className="mr-2 font-bold shrink-0" style={{ color: ACCENT }}>✓</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ── Bottom Navigation ────────────────────────────────────────── */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  DSA HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Practice on LeetCode
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Solve real coding interview problems categorized by difficulty and topic.
                    Start with easy problems and work your way up to hard!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Practicing
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Visualize Algorithms
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Use visualization tools to see how data structures and algorithms work in action.
                    Understanding visually makes complex concepts easier to grasp!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Visualize DSA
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

export default DSAWithJavaIntroPage;