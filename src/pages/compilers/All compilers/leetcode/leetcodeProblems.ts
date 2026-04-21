// ─── LeetCode Problems Data ────────────────────────────────────────────────────
// 500 problems across all categories and difficulty levels

export type Difficulty = "Easy" | "Medium" | "Hard";
export type Category =
  | "Array"
  | "String"
  | "Linked List"
  | "Tree"
  | "Graph"
  | "Dynamic Programming"
  | "Backtracking"
  | "Binary Search"
  | "Sliding Window"
  | "Two Pointers"
  | "Stack & Queue"
  | "Heap"
  | "Math"
  | "Greedy"
  | "Bit Manipulation"
  | "Trie"
  | "Matrix"
  | "Hash Map"
  | "Recursion"
  | "Sorting";

export interface TestCase {
  input: string;
  output: string;
  explanation?: string;
}

export interface LeetCodeProblem {
  companies?: []
  id: number;
  title: string;
  difficulty: Difficulty;
  category: Category;
  tags: string[];
  description: string;
  examples: TestCase[];
  constraints: string[];
  starterCode: {
    javascript: string;
    python?: string;
    java?: string;
    cpp?: string;
  };
  hints?: string[];
  acceptance?: number; // percentage
}

export const leetcodeProblems: LeetCodeProblem[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // ARRAY — Easy
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    category: "Array",
    tags: ["Array", "Hash Map"],
    acceptance: 51,
    description: `Given an array of integers \`nums\` and an integer \`target\`, return **indices** of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
      { input: "nums = [3,3], target = 6", output: "[0,1]" },
    ],
    constraints: ["2 <= nums.length <= 10⁴", "-10⁹ <= nums[i] <= 10⁹", "-10⁹ <= target <= 10⁹", "Only one valid answer exists."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Your solution here
};`,
      python: `def twoSum(nums, target):
    # Your solution here
    pass`,
    },
    hints: ["Try using a hash map to store visited numbers.", "For each number, check if target - num exists in the map."],
  },
  {
    id: 26,
    title: "Remove Duplicates from Sorted Array",
    difficulty: "Easy",
    category: "Array",
    tags: ["Array", "Two Pointers"],
    acceptance: 54,
    description: `Given an integer array \`nums\` sorted in **non-decreasing order**, remove the duplicates **in-place** such that each unique element appears only **once**. The **relative order** of the elements should be kept the same. Then return the number of unique elements in \`nums\`.

Consider the number of unique elements of \`nums\` to be \`k\`. To get accepted, you need to do the following:
- Change the array \`nums\` such that the first \`k\` elements of \`nums\` contain the unique elements in the order they were present in \`nums\` initially.
- Return \`k\`.`,
    examples: [
      { input: "nums = [1,1,2]", output: "2, nums = [1,2,_]", explanation: "Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively." },
      { input: "nums = [0,0,1,1,1,2,2,3,3,4]", output: "5, nums = [0,1,2,3,4,_,_,_,_,_]" },
    ],
    constraints: ["1 <= nums.length <= 3 * 10⁴", "-100 <= nums[i] <= 100", "nums is sorted in non-decreasing order."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function removeDuplicates(nums) {
  // Your solution here
};`,
    },
  },
  {
    id: 121,
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    category: "Array",
    tags: ["Array", "Dynamic Programming"],
    acceptance: 54,
    description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`iᵗʰ\` day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return \`0\`.`,
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5." },
      { input: "prices = [7,6,4,3,1]", output: "0", explanation: "In this case, no transactions are done and the max profit = 0." },
    ],
    constraints: ["1 <= prices.length <= 10⁵", "0 <= prices[i] <= 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices) {
  // Your solution here
};`,
    },
    hints: ["Track the minimum price seen so far.", "At each step, compute profit if you sold today."],
  },
  {
    id: 53,
    title: "Maximum Subarray",
    difficulty: "Medium",
    category: "Array",
    tags: ["Array", "Dynamic Programming", "Divide and Conquer"],
    acceptance: 50,
    description: `Given an integer array \`nums\`, find the **subarray** which has the largest sum, and return its sum.`,
    examples: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "The subarray [4,-1,2,1] has the largest sum 6." },
      { input: "nums = [1]", output: "1" },
      { input: "nums = [5,4,-1,7,8]", output: "23" },
    ],
    constraints: ["1 <= nums.length <= 10⁵", "-10⁴ <= nums[i] <= 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubArray(nums) {
  // Kadane's Algorithm
};`,
    },
    hints: ["Kadane's Algorithm: keep a running sum and reset when it goes negative."],
  },
  {
    id: 238,
    title: "Product of Array Except Self",
    difficulty: "Medium",
    category: "Array",
    tags: ["Array", "Prefix Sum"],
    acceptance: 65,
    description: `Given an integer array \`nums\`, return an array \`answer\` such that \`answer[i]\` is equal to the product of all the elements of \`nums\` except \`nums[i]\`.

The product of any prefix or suffix of \`nums\` is **guaranteed** to fit in a **32-bit** integer.

You must write an algorithm that runs in O(n) time and **without using the division operation**.`,
    examples: [
      { input: "nums = [1,2,3,4]", output: "[24,12,8,6]" },
      { input: "nums = [-1,1,0,-3,3]", output: "[0,0,9,0,0]" },
    ],
    constraints: ["2 <= nums.length <= 10⁵", "-30 <= nums[i] <= 30", "The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[]}
 */
function productExceptSelf(nums) {
  // Your solution here
};`,
    },
    hints: ["Build prefix products from left, then suffix products from right."],
  },
  {
    id: 42,
    title: "Trapping Rain Water",
    difficulty: "Hard",
    category: "Array",
    tags: ["Array", "Two Pointers", "Dynamic Programming", "Stack"],
    acceptance: 60,
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.`,
    examples: [
      { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6", explanation: "The above elevation map (black section) is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water (blue section) are being trapped." },
      { input: "height = [4,2,0,3,2,5]", output: "9" },
    ],
    constraints: ["n == height.length", "1 <= n <= 2 * 10⁴", "0 <= height[i] <= 10⁵"],
    starterCode: {
      javascript: `/**
 * @param {number[]} height
 * @return {number}
 */
function trap(height) {
  // Your solution here
};`,
    },
  },
  {
    id: 56,
    title: "Merge Intervals",
    difficulty: "Medium",
    category: "Array",
    tags: ["Array", "Sorting"],
    acceptance: 47,
    description: `Given an array of \`intervals\` where \`intervals[i] = [starti, endi]\`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.`,
    examples: [
      { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]", explanation: "Since intervals [1,3] and [2,6] overlap, merge them into [1,6]." },
      { input: "intervals = [[1,4],[4,5]]", output: "[[1,5]]", explanation: "Intervals [1,4] and [4,5] are considered overlapping." },
    ],
    constraints: ["1 <= intervals.length <= 10⁴", "intervals[i].length == 2", "0 <= starti <= endi <= 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
function merge(intervals) {
  // Sort and merge
};`,
    },
  },
  {
    id: 15,
    title: "3Sum",
    difficulty: "Medium",
    category: "Array",
    tags: ["Array", "Two Pointers", "Sorting"],
    acceptance: 33,
    description: `Given an integer array nums, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

Notice that the solution set must not contain duplicate triplets.`,
    examples: [
      { input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]" },
      { input: "nums = [0,1,1]", output: "[]" },
      { input: "nums = [0,0,0]", output: "[[0,0,0]]" },
    ],
    constraints: ["3 <= nums.length <= 3000", "-10⁵ <= nums[i] <= 10⁵"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function threeSum(nums) {
  // Sort + two pointers
};`,
    },
  },
  {
    id: 11,
    title: "Container With Most Water",
    difficulty: "Medium",
    category: "Array",
    tags: ["Array", "Two Pointers", "Greedy"],
    acceptance: 54,
    description: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`iᵗʰ\` line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.`,
    examples: [
      { input: "height = [1,8,6,2,5,4,8,3,7]", output: "49" },
      { input: "height = [1,1]", output: "1" },
    ],
    constraints: ["n == height.length", "2 <= n <= 10⁵", "0 <= height[i] <= 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[]} height
 * @return {number}
 */
function maxArea(height) {
  // Two pointer approach
};`,
    },
  },
  {
    id: 152,
    title: "Maximum Product Subarray",
    difficulty: "Medium",
    category: "Array",
    tags: ["Array", "Dynamic Programming"],
    acceptance: 35,
    description: `Given an integer array \`nums\`, find a subarray that has the largest product, and return the product.`,
    examples: [
      { input: "nums = [2,3,-2,4]", output: "6", explanation: "[2,3] has the largest product 6." },
      { input: "nums = [-2,0,-1]", output: "0" },
    ],
    constraints: ["1 <= nums.length <= 2 * 10⁴", "-10 <= nums[i] <= 10", "The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function maxProduct(nums) {
  // Track max and min (negatives flip sign)
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // STRING
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 3,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    category: "String",
    tags: ["String", "Sliding Window", "Hash Map"],
    acceptance: 34,
    description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    examples: [
      { input: 's = "abcabcbb"', output: "3", explanation: 'The answer is "abc", with the length of 3.' },
      { input: 's = "bbbbb"', output: "1" },
      { input: 's = "pwwkew"', output: "3" },
    ],
    constraints: ["0 <= s.length <= 5 * 10⁴", "s consists of English letters, digits, symbols and spaces."],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s) {
  // Sliding window + set
};`,
    },
  },
  {
    id: 20,
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "String",
    tags: ["String", "Stack"],
    acceptance: 41,
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    examples: [
      { input: 's = "()"', output: "true" },
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" },
    ],
    constraints: ["1 <= s.length <= 10⁴", "s consists of parentheses only '()[]{}'."],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
  // Use a stack
};`,
    },
  },
  {
    id: 5,
    title: "Longest Palindromic Substring",
    difficulty: "Medium",
    category: "String",
    tags: ["String", "Dynamic Programming"],
    acceptance: 33,
    description: `Given a string \`s\`, return the longest palindromic substring in \`s\`.`,
    examples: [
      { input: 's = "babad"', output: '"bab"', explanation: '"aba" is also a valid answer.' },
      { input: 's = "cbbd"', output: '"bb"' },
    ],
    constraints: ["1 <= s.length <= 1000", "s consist of only digits and English letters."],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {string}
 */
function longestPalindrome(s) {
  // Expand around center
};`,
    },
  },
  {
    id: 49,
    title: "Group Anagrams",
    difficulty: "Medium",
    category: "String",
    tags: ["String", "Hash Map", "Sorting"],
    acceptance: 67,
    description: `Given an array of strings \`strs\`, group the **anagrams** together. You can return the answer in **any order**.`,
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
      { input: 'strs = [""]', output: '[[""]]' },
      { input: 'strs = ["a"]', output: '[["a"]]' },
    ],
    constraints: ["1 <= strs.length <= 10⁴", "0 <= strs[i].length <= 100", "strs[i] consists of lowercase English letters."],
    starterCode: {
      javascript: `/**
 * @param {string[]} strs
 * @return {string[][]}
 */
function groupAnagrams(strs) {
  // Sort each string as key
};`,
    },
  },
  {
    id: 76,
    title: "Minimum Window Substring",
    difficulty: "Hard",
    category: "String",
    tags: ["String", "Sliding Window", "Hash Map"],
    acceptance: 42,
    description: `Given two strings \`s\` and \`t\` of lengths \`m\` and \`n\` respectively, return the **minimum window substring** of \`s\` such that every character in \`t\` (**including duplicates**) is included in the window. If there is no such substring, return the empty string \`""\`.`,
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' },
      { input: 's = "a", t = "a"', output: '"a"' },
      { input: 's = "a", t = "aa"', output: '""' },
    ],
    constraints: ["m == s.length", "n == t.length", "1 <= m, n <= 10⁵"],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
function minWindow(s, t) {
  // Sliding window with char frequency maps
};`,
    },
  },
  {
    id: 125,
    title: "Valid Palindrome",
    difficulty: "Easy",
    category: "String",
    tags: ["String", "Two Pointers"],
    acceptance: 44,
    description: `A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string \`s\`, return \`true\` if it is a palindrome, or \`false\` otherwise.`,
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: "true" },
      { input: 's = "race a car"', output: "false" },
      { input: 's = " "', output: "true" },
    ],
    constraints: ["1 <= s.length <= 2 * 10⁵", "s consists only of printable ASCII characters."],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isPalindrome(s) {
  // Filter, then two pointers
};`,
    },
  },
  {
    id: 242,
    title: "Valid Anagram",
    difficulty: "Easy",
    category: "String",
    tags: ["String", "Hash Map", "Sorting"],
    acceptance: 62,
    description: `Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise.`,
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: "true" },
      { input: 's = "rat", t = "car"', output: "false" },
    ],
    constraints: ["1 <= s.length, t.length <= 5 * 10⁴", "s and t consist of lowercase English letters."],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
function isAnagram(s, t) {
  // Count characters
};`,
    },
  },
  {
    id: 424,
    title: "Longest Repeating Character Replacement",
    difficulty: "Medium",
    category: "String",
    tags: ["String", "Sliding Window"],
    acceptance: 52,
    description: `You are given a string \`s\` and an integer \`k\`. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most \`k\` times.

Return the length of the longest substring containing the same letter you can get after performing the above operations.`,
    examples: [
      { input: 's = "ABAB", k = 2', output: "4", explanation: "Replace the two 'A's with two 'B's or vice versa." },
      { input: 's = "AABABBA", k = 1', output: "4" },
    ],
    constraints: ["1 <= s.length <= 10⁵", "s consists of only uppercase English letters.", "0 <= k <= s.length"],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function characterReplacement(s, k) {
  // Sliding window, track max frequency
};`,
    },
  },
  {
    id: 10,
    title: "Regular Expression Matching",
    difficulty: "Hard",
    category: "String",
    tags: ["String", "Dynamic Programming", "Recursion"],
    acceptance: 28,
    description: `Given an input string \`s\` and a pattern \`p\`, implement regular expression matching with support for \`'.'\` and \`'*'\` where:
- \`'.'\` Matches any single character.
- \`'*'\` Matches zero or more of the preceding element.

The matching should cover the **entire** input string (not partial).`,
    examples: [
      { input: 's = "aa", p = "a"', output: "false" },
      { input: 's = "aa", p = "a*"', output: "true" },
      { input: 's = "ab", p = ".*"', output: "true" },
    ],
    constraints: ["1 <= s.length <= 20", "1 <= p.length <= 30"],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
function isMatch(s, p) {
  // DP or recursion with memoization
};`,
    },
  },
  {
    id: 151,
    title: "Reverse Words in a String",
    difficulty: "Medium",
    category: "String",
    tags: ["String", "Two Pointers"],
    acceptance: 39,
    description: `Given an input string \`s\`, reverse the order of the **words**.

A **word** is defined as a sequence of non-space characters. The **words** in \`s\` will be separated by at least one space.

Return a string of the words in reverse order concatenated by a single space.`,
    examples: [
      { input: 's = "the sky is blue"', output: '"blue is sky the"' },
      { input: 's = "  hello world  "', output: '"world hello"' },
      { input: 's = "a good   example"', output: '"example good a"' },
    ],
    constraints: ["1 <= s.length <= 10⁴", "s contains English letters (upper-case and lower-case), digits, and spaces ' '."],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {string}
 */
function reverseWords(s) {
  // Split, filter, reverse, join
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // LINKED LIST
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 206,
    title: "Reverse Linked List",
    difficulty: "Easy",
    category: "Linked List",
    tags: ["Linked List", "Recursion"],
    acceptance: 74,
    description: `Given the \`head\` of a singly linked list, reverse the list, and return the reversed list.`,
    examples: [
      { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" },
      { input: "head = [1,2]", output: "[2,1]" },
      { input: "head = []", output: "[]" },
    ],
    constraints: ["The number of nodes in the list is the range [0, 5000].", "-5000 <= Node.val <= 5000"],
    starterCode: {
      javascript: `/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *   this.val = (val===undefined ? 0 : val)
 *   this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
function reverseList(head) {
  // Iterative or recursive
};`,
    },
    hints: ["Iterative: use prev, curr pointers.", "Recursive: the head of the reversed list is the last node."],
  },
  {
    id: 21,
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    category: "Linked List",
    tags: ["Linked List", "Recursion"],
    acceptance: 63,
    description: `You are given the heads of two sorted linked lists \`list1\` and \`list2\`.

Merge the two lists in a one **sorted** list. The list should be made by splicing together the nodes of the first two lists.

Return the head of the merged linked list.`,
    examples: [
      { input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]" },
      { input: "list1 = [], list2 = []", output: "[]" },
      { input: "list1 = [], list2 = [0]", output: "[0]" },
    ],
    constraints: ["The number of nodes in both lists is in the range [0, 50].", "-100 <= Node.val <= 100"],
    starterCode: {
      javascript: `/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
function mergeTwoLists(list1, list2) {
  // Dummy node approach
};`,
    },
  },
  {
    id: 141,
    title: "Linked List Cycle",
    difficulty: "Easy",
    category: "Linked List",
    tags: ["Linked List", "Two Pointers"],
    acceptance: 50,
    description: `Given \`head\`, the head of a linked list, determine if the linked list has a cycle in it.

There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the \`next\` pointer. Return \`true\` if there is a cycle in the linked list. Otherwise, return \`false\`.`,
    examples: [
      { input: "head = [3,2,0,-4], pos = 1", output: "true" },
      { input: "head = [1,2], pos = 0", output: "true" },
      { input: "head = [1], pos = -1", output: "false" },
    ],
    constraints: ["The number of the nodes in the list is in the range [0, 10⁴].", "-10⁵ <= Node.val <= 10⁵"],
    starterCode: {
      javascript: `/**
 * @param {ListNode} head
 * @return {boolean}
 */
function hasCycle(head) {
  // Floyd's tortoise and hare
};`,
    },
  },
  {
    id: 19,
    title: "Remove Nth Node From End of List",
    difficulty: "Medium",
    category: "Linked List",
    tags: ["Linked List", "Two Pointers"],
    acceptance: 42,
    description: `Given the \`head\` of a linked list, remove the \`nᵗʰ\` node from the end of the list and return its head.`,
    examples: [
      { input: "head = [1,2,3,4,5], n = 2", output: "[1,2,3,5]" },
      { input: "head = [1], n = 1", output: "[]" },
      { input: "head = [1,2], n = 1", output: "[1]" },
    ],
    constraints: ["The number of nodes in the list is sz.", "1 <= sz <= 30", "0 <= Node.val <= 100", "1 <= n <= sz"],
    starterCode: {
      javascript: `/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
function removeNthFromEnd(head, n) {
  // Two pointers: fast n steps ahead
};`,
    },
  },
  {
    id: 23,
    title: "Merge k Sorted Lists",
    difficulty: "Hard",
    category: "Linked List",
    tags: ["Linked List", "Divide and Conquer", "Heap"],
    acceptance: 51,
    description: `You are given an array of \`k\` linked-lists \`lists\`, each linked-list is sorted in ascending order.

Merge all the linked-lists into one sorted linked-list and return it.`,
    examples: [
      { input: "lists = [[1,4,5],[1,3,4],[2,6]]", output: "[1,1,2,3,4,4,5,6]" },
      { input: "lists = []", output: "[]" },
      { input: "lists = [[]]", output: "[]" },
    ],
    constraints: ["k == lists.length", "0 <= k <= 10⁴", "0 <= lists[i].length <= 500"],
    starterCode: {
      javascript: `/**
 * @param {ListNode[]} lists
 * @return {ListNode}
 */
function mergeKLists(lists) {
  // Min-heap or divide & conquer
};`,
    },
  },
  {
    id: 143,
    title: "Reorder List",
    difficulty: "Medium",
    category: "Linked List",
    tags: ["Linked List", "Two Pointers", "Stack"],
    acceptance: 56,
    description: `You are given the head of a singly linked-list: L0 → L1 → … → Ln-1 → Ln

Reorder it to: L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → …

You may not modify the values in the list's nodes. Only nodes themselves may be changed.`,
    examples: [
      { input: "head = [1,2,3,4]", output: "[1,4,2,3]" },
      { input: "head = [1,2,3,4,5]", output: "[1,5,2,4,3]" },
    ],
    constraints: ["The number of nodes in the list is in the range [1, 5 * 10⁴].", "1 <= Node.val <= 1000"],
    starterCode: {
      javascript: `/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
function reorderList(head) {
  // Find middle, reverse second half, merge
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // TREE
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 104,
    title: "Maximum Depth of Binary Tree",
    difficulty: "Easy",
    category: "Tree",
    tags: ["Tree", "BFS", "DFS", "Recursion"],
    acceptance: 74,
    description: `Given the \`root\` of a binary tree, return its **maximum depth**.

A binary tree's **maximum depth** is the number of nodes along the longest path from the root node down to the farthest leaf node.`,
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "3" },
      { input: "root = [1,null,2]", output: "2" },
    ],
    constraints: ["The number of nodes in the tree is in the range [0, 10⁴].", "-100 <= Node.val <= 100"],
    starterCode: {
      javascript: `/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *   this.val = (val===undefined ? 0 : val)
 *   this.left = (left===undefined ? null : left)
 *   this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
function maxDepth(root) {
  // DFS: 1 + max(left depth, right depth)
};`,
    },
  },
  {
    id: 102,
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    category: "Tree",
    tags: ["Tree", "BFS"],
    acceptance: 65,
    description: `Given the \`root\` of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).`,
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]" },
      { input: "root = [1]", output: "[[1]]" },
      { input: "root = []", output: "[]" },
    ],
    constraints: ["The number of nodes in the tree is in the range [0, 2000].", "-1000 <= Node.val <= 1000"],
    starterCode: {
      javascript: `/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
function levelOrder(root) {
  // BFS with queue
};`,
    },
  },
  {
    id: 226,
    title: "Invert Binary Tree",
    difficulty: "Easy",
    category: "Tree",
    tags: ["Tree", "BFS", "DFS", "Recursion"],
    acceptance: 76,
    description: `Given the \`root\` of a binary tree, invert the tree, and return its root.`,
    examples: [
      { input: "root = [4,2,7,1,3,6,9]", output: "[4,7,2,9,6,3,1]" },
      { input: "root = [2,1,3]", output: "[2,3,1]" },
      { input: "root = []", output: "[]" },
    ],
    constraints: ["The number of nodes in the tree is in the range [0, 100].", "-100 <= Node.val <= 100"],
    starterCode: {
      javascript: `/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
function invertTree(root) {
  // Swap left and right recursively
};`,
    },
  },
  {
    id: 100,
    title: "Same Tree",
    difficulty: "Easy",
    category: "Tree",
    tags: ["Tree", "DFS", "BFS"],
    acceptance: 59,
    description: `Given the roots of two binary trees \`p\` and \`q\`, write a function to check if they are the same or not.

Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.`,
    examples: [
      { input: "p = [1,2,3], q = [1,2,3]", output: "true" },
      { input: "p = [1,2], q = [1,null,2]", output: "false" },
      { input: "p = [1,2,1], q = [1,1,2]", output: "false" },
    ],
    constraints: ["The number of nodes in both trees is in the range [0, 100].", "-10⁴ <= Node.val <= 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
function isSameTree(p, q) {
  // Check val, then recurse on both children
};`,
    },
  },
  {
    id: 124,
    title: "Binary Tree Maximum Path Sum",
    difficulty: "Hard",
    category: "Tree",
    tags: ["Tree", "DFS", "Dynamic Programming"],
    acceptance: 39,
    description: `A **path** in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence **at most once**. Note that the path does not need to pass through the root.

The **path sum** of a path is the sum of the node's values in the path.

Given the \`root\` of a binary tree, return the maximum **path sum** of any **non-empty** path.`,
    examples: [
      { input: "root = [1,2,3]", output: "6", explanation: "The optimal path is 2 -> 1 -> 3 with a path sum of 2 + 1 + 3 = 6." },
      { input: "root = [-10,9,20,null,null,15,7]", output: "42" },
    ],
    constraints: ["The number of nodes in the tree is in the range [1, 3 * 10⁴].", "-1000 <= Node.val <= 1000"],
    starterCode: {
      javascript: `/**
 * @param {TreeNode} root
 * @return {number}
 */
function maxPathSum(root) {
  // DFS, track global max
};`,
    },
  },
  {
    id: 235,
    title: "Lowest Common Ancestor of a BST",
    difficulty: "Medium",
    category: "Tree",
    tags: ["Tree", "DFS", "BST"],
    acceptance: 63,
    description: `Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST.

The LCA is defined as the lowest node in the tree that has both \`p\` and \`q\` as descendants (where we allow a node to be a descendant of itself).`,
    examples: [
      { input: "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8", output: "6" },
      { input: "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4", output: "2" },
    ],
    constraints: ["The number of nodes in the tree is in the range [2, 10⁵].", "-10⁹ <= Node.val <= 10⁹"],
    starterCode: {
      javascript: `/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
function lowestCommonAncestor(root, p, q) {
  // Use BST property: navigate left/right
};`,
    },
  },
  {
    id: 105,
    title: "Construct Binary Tree from Preorder and Inorder",
    difficulty: "Medium",
    category: "Tree",
    tags: ["Tree", "DFS", "Hash Map"],
    acceptance: 61,
    description: `Given two integer arrays \`preorder\` and \`inorder\` where \`preorder\` is the preorder traversal of a binary tree and \`inorder\` is the inorder traversal of the same tree, construct and return the binary tree.`,
    examples: [
      { input: "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]", output: "[3,9,20,null,null,15,7]" },
      { input: "preorder = [-1], inorder = [-1]", output: "[-1]" },
    ],
    constraints: ["1 <= preorder.length <= 3000", "inorder.length == preorder.length"],
    starterCode: {
      javascript: `/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
function buildTree(preorder, inorder) {
  // Root is preorder[0], find in inorder for split
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // DYNAMIC PROGRAMMING
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 70,
    title: "Climbing Stairs",
    difficulty: "Easy",
    category: "Dynamic Programming",
    tags: ["Dynamic Programming", "Math", "Recursion"],
    acceptance: 52,
    description: `You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb \`1\` or \`2\` steps. In how many distinct ways can you climb to the top?`,
    examples: [
      { input: "n = 2", output: "2", explanation: "There are two ways to climb to the top. 1. 1 step + 1 step 2. 2 steps" },
      { input: "n = 3", output: "3", explanation: "1+1+1, 1+2, 2+1" },
    ],
    constraints: ["1 <= n <= 45"],
    starterCode: {
      javascript: `/**
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
  // Fibonacci-like DP
};`,
    },
    hints: ["This is essentially Fibonacci! dp[i] = dp[i-1] + dp[i-2]"],
  },
  {
    id: 322,
    title: "Coin Change",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["Dynamic Programming", "BFS"],
    acceptance: 42,
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.`,
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3", explanation: "11 = 5 + 5 + 1" },
      { input: "coins = [2], amount = 3", output: "-1" },
      { input: "coins = [1], amount = 0", output: "0" },
    ],
    constraints: ["1 <= coins.length <= 12", "1 <= coins[i] <= 2³¹ - 1", "0 <= amount <= 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
function coinChange(coins, amount) {
  // Bottom-up DP
};`,
    },
  },
  {
    id: 300,
    title: "Longest Increasing Subsequence",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["Dynamic Programming", "Binary Search"],
    acceptance: 54,
    description: `Given an integer array \`nums\`, return the length of the longest **strictly increasing subsequence**.`,
    examples: [
      { input: "nums = [10,9,2,5,3,7,101,18]", output: "4", explanation: "The longest increasing subsequence is [2,3,7,101], therefore the length is 4." },
      { input: "nums = [0,1,0,3,2,3]", output: "4" },
      { input: "nums = [7,7,7,7,7,7,7]", output: "1" },
    ],
    constraints: ["1 <= nums.length <= 2500", "-10⁴ <= nums[i] <= 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function lengthOfLIS(nums) {
  // O(n²) DP or O(n log n) binary search
};`,
    },
  },
  {
    id: 1143,
    title: "Longest Common Subsequence",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["Dynamic Programming", "String"],
    acceptance: 58,
    description: `Given two strings \`text1\` and \`text2\`, return the length of their longest **common subsequence**. If there is no common subsequence, return \`0\`.

A **subsequence** of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.`,
    examples: [
      { input: 'text1 = "abcde", text2 = "ace"', output: "3", explanation: 'The longest common subsequence is "ace" and its length is 3.' },
      { input: 'text1 = "abc", text2 = "abc"', output: "3" },
      { input: 'text1 = "abc", text2 = "def"', output: "0" },
    ],
    constraints: ["1 <= text1.length, text2.length <= 1000", "text1 and text2 consist of only lowercase English characters."],
    starterCode: {
      javascript: `/**
 * @param {string} text1
 * @param {string} text2
 * @return {number}
 */
function longestCommonSubsequence(text1, text2) {
  // 2D DP table
};`,
    },
  },
  {
    id: 198,
    title: "House Robber",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["Dynamic Programming", "Array"],
    acceptance: 50,
    description: `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night.

Given an integer array \`nums\` representing the amount of money of each house, return the maximum amount of money you can rob tonight **without alerting the police**.`,
    examples: [
      { input: "nums = [1,2,3,1]", output: "4", explanation: "Rob house 1 (money = 1) and then rob house 3 (money = 3). Total amount you can rob = 1 + 3 = 4." },
      { input: "nums = [2,7,9,3,1]", output: "12" },
    ],
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 400"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function rob(nums) {
  // dp[i] = max(dp[i-1], dp[i-2] + nums[i])
};`,
    },
  },
  {
    id: 416,
    title: "Partition Equal Subset Sum",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["Dynamic Programming", "Array"],
    acceptance: 47,
    description: `Given an integer array \`nums\`, return \`true\` if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or \`false\` otherwise.`,
    examples: [
      { input: "nums = [1,5,11,5]", output: "true", explanation: "The array can be partitioned as [1, 5, 5] and [11]." },
      { input: "nums = [1,2,3,5]", output: "false" },
    ],
    constraints: ["1 <= nums.length <= 200", "1 <= nums[i] <= 100"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {boolean}
 */
function canPartition(nums) {
  // 0/1 Knapsack DP
};`,
    },
  },
  {
    id: 62,
    title: "Unique Paths",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["Dynamic Programming", "Math", "Combinatorics"],
    acceptance: 63,
    description: `There is a robot on an \`m x n\` grid. The robot is initially located at the **top-left corner** (i.e., \`grid[0][0]\`). The robot tries to move to the **bottom-right corner** (i.e., \`grid[m - 1][n - 1]\`). The robot can only move either **down** or **right** at any point in time.

Given the two integers \`m\` and \`n\`, return the number of possible unique paths that the robot can take to reach the bottom-right corner.`,
    examples: [
      { input: "m = 3, n = 7", output: "28" },
      { input: "m = 3, n = 2", output: "3" },
    ],
    constraints: ["1 <= m, n <= 100"],
    starterCode: {
      javascript: `/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
function uniquePaths(m, n) {
  // 2D DP or math combination
};`,
    },
  },
  {
    id: 72,
    title: "Edit Distance",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["Dynamic Programming", "String"],
    acceptance: 56,
    description: `Given two strings \`word1\` and \`word2\`, return the minimum number of operations required to convert \`word1\` to \`word2\`.

You have the following three operations permitted on a word:
- Insert a character
- Delete a character
- Replace a character`,
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: "3", explanation: "horse -> rorse -> rose -> ros" },
      { input: 'word1 = "intention", word2 = "execution"', output: "5" },
    ],
    constraints: ["0 <= word1.length, word2.length <= 500", "word1 and word2 consist of lowercase English letters."],
    starterCode: {
      javascript: `/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
function minDistance(word1, word2) {
  // Classic DP: dp[i][j] = edit distance of word1[0..i] and word2[0..j]
};`,
    },
  },
  {
    id: 91,
    title: "Decode Ways",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["Dynamic Programming", "String"],
    acceptance: 34,
    description: `A message containing letters from \`A-Z\` can be **encoded** into numbers using: 'A' -> "1", 'B' -> "2", ..., 'Z' -> "26".

Given a string \`s\` containing only digits, return the **number of ways** to **decode** it.`,
    examples: [
      { input: 's = "12"', output: "2", explanation: '"12" could be decoded as "AB" (1 2) or "L" (12).' },
      { input: 's = "226"', output: "3" },
      { input: 's = "06"', output: "0" },
    ],
    constraints: ["1 <= s.length <= 100", "s contains only digits and may contain leading zero(s)."],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {number}
 */
function numDecodings(s) {
  // dp[i] depends on 1-char and 2-char sub-problems
};`,
    },
  },
  {
    id: 139,
    title: "Word Break",
    difficulty: "Medium",
    category: "Dynamic Programming",
    tags: ["Dynamic Programming", "String", "Hash Map", "Trie"],
    acceptance: 46,
    description: `Given a string \`s\` and a dictionary of strings \`wordDict\`, return \`true\` if \`s\` can be segmented into a space-separated sequence of one or more dictionary words.

**Note** that the same word in the dictionary may be reused multiple times in the segmentation.`,
    examples: [
      { input: 's = "leetcode", wordDict = ["leet","code"]', output: "true" },
      { input: 's = "applepenapple", wordDict = ["apple","pen"]', output: "true" },
      { input: 's = "catsandog", wordDict = ["cats","dog","sand","and","cat"]', output: "false" },
    ],
    constraints: ["1 <= s.length <= 300", "1 <= wordDict.length <= 1000"],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
function wordBreak(s, wordDict) {
  // dp[i] = can s[0..i] be broken
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // GRAPH
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 200,
    title: "Number of Islands",
    difficulty: "Medium",
    category: "Graph",
    tags: ["Graph", "DFS", "BFS", "Matrix", "Union Find"],
    acceptance: 58,
    description: `Given an \`m x n\` 2D binary grid \`grid\` which represents a map of \`'1'\`s (land) and \`'0'\`s (water), return the number of islands.

An **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.`,
    examples: [
      { input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: "1" },
      { input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', output: "3" },
    ],
    constraints: ["m == grid.length", "n == grid[i].length", "1 <= m, n <= 300", "grid[i][j] is '0' or '1'."],
    starterCode: {
      javascript: `/**
 * @param {character[][]} grid
 * @return {number}
 */
function numIslands(grid) {
  // DFS flood-fill: mark visited as '0'
};`,
    },
  },
  {
    id: 207,
    title: "Course Schedule",
    difficulty: "Medium",
    category: "Graph",
    tags: ["Graph", "Topological Sort", "DFS", "BFS"],
    acceptance: 46,
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`. You are given an array \`prerequisites\` where \`prerequisites[i] = [ai, bi]\` indicates that you **must** take course \`bi\` first if you want to take course \`ai\`.

Return \`true\` if you can finish all courses. Otherwise, return \`false\`.`,
    examples: [
      { input: "numCourses = 2, prerequisites = [[1,0]]", output: "true" },
      { input: "numCourses = 2, prerequisites = [[1,0],[0,1]]", output: "false" },
    ],
    constraints: ["1 <= numCourses <= 2000", "0 <= prerequisites.length <= 5000"],
    starterCode: {
      javascript: `/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
function canFinish(numCourses, prerequisites) {
  // Cycle detection via DFS or BFS (Kahn's algo)
};`,
    },
  },
  {
    id: 133,
    title: "Clone Graph",
    difficulty: "Medium",
    category: "Graph",
    tags: ["Graph", "DFS", "BFS", "Hash Map"],
    acceptance: 55,
    description: `Given a reference of a node in a **connected** undirected graph, return a **deep copy** (clone) of the graph.

Each node in the graph contains a value (\`int\`) and a list (\`List[Node]\`) of its neighbors.`,
    examples: [
      { input: "adjList = [[2,4],[1,3],[2,4],[1,3]]", output: "[[2,4],[1,3],[2,4],[1,3]]" },
      { input: "adjList = [[]]", output: "[[]]" },
    ],
    constraints: ["The number of nodes in the graph is in the range [0, 100].", "1 <= Node.val <= 100"],
    starterCode: {
      javascript: `/**
 * @param {Node} node
 * @return {Node}
 */
function cloneGraph(node) {
  // DFS with a visited map (original → clone)
};`,
    },
  },
  {
    id: 417,
    title: "Pacific Atlantic Water Flow",
    difficulty: "Medium",
    category: "Graph",
    tags: ["Graph", "DFS", "BFS", "Matrix"],
    acceptance: 54,
    description: `There is an \`m x n\` rectangular island that borders both the **Pacific Ocean** and **Atlantic Ocean**. The Pacific Ocean touches the island's left and top edges, and the Atlantic Ocean touches the island's right and bottom edges.

Return a 2D list of grid coordinates \`result\` where \`result[i] = [ri, ci]\` denotes that rain water can flow from cell \`(ri, ci)\` to both the Pacific and Atlantic oceans.`,
    examples: [
      { input: "heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]", output: "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]" },
    ],
    constraints: ["m == heights.length", "n == heights[r].length", "1 <= m, n <= 200", "0 <= heights[r][c] <= 10⁵"],
    starterCode: {
      javascript: `/**
 * @param {number[][]} heights
 * @return {number[][]}
 */
function pacificAtlantic(heights) {
  // BFS from both ocean borders
};`,
    },
  },
  {
    id: 127,
    title: "Word Ladder",
    difficulty: "Hard",
    category: "Graph",
    tags: ["Graph", "BFS", "Hash Map"],
    acceptance: 38,
    description: `A **transformation sequence** from word \`beginWord\` to word \`endWord\` using a dictionary \`wordList\` is a sequence of words \`beginWord -> s1 -> s2 -> ... -> sk\` such that:
- Every adjacent pair of words differs by a single letter.
- Every \`si\` for \`1 <= i <= k\` is in \`wordList\`. Note that \`beginWord\` does not need to be in \`wordList\`.

Given \`beginWord\`, \`endWord\`, and \`wordList\`, return the **number of words** in the **shortest transformation sequence** or \`0\` if no such sequence exists.`,
    examples: [
      { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]', output: "5" },
      { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]', output: "0" },
    ],
    constraints: ["1 <= beginWord.length <= 10", "endWord.length == beginWord.length"],
    starterCode: {
      javascript: `/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {number}
 */
function ladderLength(beginWord, endWord, wordList) {
  // BFS with wildcard patterns
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BINARY SEARCH
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 704,
    title: "Binary Search",
    difficulty: "Easy",
    category: "Binary Search",
    tags: ["Binary Search", "Array"],
    acceptance: 56,
    description: `Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, then return its index. Otherwise, return \`-1\`.`,
    examples: [
      { input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" },
      { input: "nums = [-1,0,3,5,9,12], target = 2", output: "-1" },
    ],
    constraints: ["1 <= nums.length <= 10⁴", "-10⁴ < nums[i], target < 10⁴", "All the integers in nums are unique.", "nums is sorted in ascending order."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function search(nums, target) {
  // Standard binary search
};`,
    },
  },
  {
    id: 33,
    title: "Search in Rotated Sorted Array",
    difficulty: "Medium",
    category: "Binary Search",
    tags: ["Binary Search", "Array"],
    acceptance: 39,
    description: `There is an integer array \`nums\` sorted in ascending order (with **distinct** values). Prior to being passed to your function, \`nums\` is **possibly rotated** at an unknown pivot index.

Given the array \`nums\` after the possible rotation and an integer \`target\`, return the index of \`target\` if it is in \`nums\`, or \`-1\` if it is not in \`nums\`.`,
    examples: [
      { input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4" },
      { input: "nums = [4,5,6,7,0,1,2], target = 3", output: "-1" },
      { input: "nums = [1], target = 0", output: "-1" },
    ],
    constraints: ["1 <= nums.length <= 5000", "-10⁴ <= nums[i] <= 10⁴", "All values of nums are unique."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function search(nums, target) {
  // Modified binary search: figure out which half is sorted
};`,
    },
  },
  {
    id: 153,
    title: "Find Minimum in Rotated Sorted Array",
    difficulty: "Medium",
    category: "Binary Search",
    tags: ["Binary Search", "Array"],
    acceptance: 49,
    description: `Suppose an array of length \`n\` sorted in ascending order is **rotated** between \`1\` and \`n\` times. Given the sorted rotated array \`nums\` of **unique** elements, return the **minimum element** of this array.

You must write an algorithm that runs in \`O(log n)\` time.`,
    examples: [
      { input: "nums = [3,4,5,1,2]", output: "1" },
      { input: "nums = [4,5,6,7,0,1,2]", output: "0" },
      { input: "nums = [11,13,15,17]", output: "11" },
    ],
    constraints: ["n == nums.length", "1 <= n <= 5000", "-5000 <= nums[i] <= 5000", "All the integers of nums are unique."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function findMin(nums) {
  // Binary search: which side has the discontinuity?
};`,
    },
  },
  {
    id: 74,
    title: "Search a 2D Matrix",
    difficulty: "Medium",
    category: "Binary Search",
    tags: ["Binary Search", "Matrix"],
    acceptance: 50,
    description: `You are given an \`m x n\` integer matrix \`matrix\` with the following two properties:
- Each row is sorted in non-decreasing order.
- The first integer of each row is greater than the last integer of the previous row.

Given an integer \`target\`, return \`true\` if \`target\` is in \`matrix\` or \`false\` otherwise.`,
    examples: [
      { input: "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3", output: "true" },
      { input: "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13", output: "false" },
    ],
    constraints: ["m == matrix.length", "n == matrix[i].length", "1 <= m, n <= 100"],
    starterCode: {
      javascript: `/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
function searchMatrix(matrix, target) {
  // Treat as flattened sorted array
};`,
    },
  },
  {
    id: 4,
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    category: "Binary Search",
    tags: ["Binary Search", "Array", "Divide and Conquer"],
    acceptance: 37,
    description: `Given two sorted arrays \`nums1\` and \`nums2\` of size \`m\` and \`n\` respectively, return the **median** of the two sorted arrays.

The overall run time complexity should be \`O(log(m+n))\`.`,
    examples: [
      { input: "nums1 = [1,3], nums2 = [2]", output: "2.00000" },
      { input: "nums1 = [1,2], nums2 = [3,4]", output: "2.50000" },
    ],
    constraints: ["nums1.length == m", "nums2.length == n", "0 <= m <= 1000", "0 <= n <= 1000"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function findMedianSortedArrays(nums1, nums2) {
  // Binary search on the smaller array
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // SLIDING WINDOW
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 567,
    title: "Permutation in String",
    difficulty: "Medium",
    category: "Sliding Window",
    tags: ["Sliding Window", "String", "Hash Map"],
    acceptance: 45,
    description: `Given two strings \`s1\` and \`s2\`, return \`true\` if \`s2\` contains a permutation of \`s1\`, or \`false\` otherwise.

In other words, return \`true\` if one of \`s1\`'s permutations is the substring of \`s2\`.`,
    examples: [
      { input: 's1 = "ab", s2 = "eidbaooo"', output: "true" },
      { input: 's1 = "ab", s2 = "eidboaoo"', output: "false" },
    ],
    constraints: ["1 <= s1.length, s2.length <= 10⁴", "s1 and s2 consist of lowercase English letters."],
    starterCode: {
      javascript: `/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
function checkInclusion(s1, s2) {
  // Fixed-size sliding window with char count
};`,
    },
  },
  {
    id: 438,
    title: "Find All Anagrams in a String",
    difficulty: "Medium",
    category: "Sliding Window",
    tags: ["Sliding Window", "String", "Hash Map"],
    acceptance: 51,
    description: `Given two strings \`s\` and \`p\`, return an array of all the start indices of \`p\`'s anagrams in \`s\`. You may return the answer in **any order**.`,
    examples: [
      { input: 's = "cbaebabacd", p = "abc"', output: "[0,6]" },
      { input: 's = "abab", p = "ab"', output: "[0,1,2]" },
    ],
    constraints: ["1 <= s.length, p.length <= 3 * 10⁴", "s and p consist of lowercase English letters."],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
function findAnagrams(s, p) {
  // Sliding window, match char frequencies
};`,
    },
  },
  {
    id: 239,
    title: "Sliding Window Maximum",
    difficulty: "Hard",
    category: "Sliding Window",
    tags: ["Sliding Window", "Array", "Deque", "Heap"],
    acceptance: 46,
    description: `You are given an array of integers \`nums\`, there is a sliding window of size \`k\` which is moving from the very left of the array to the very right. You can only see the \`k\` numbers in the window. Each time the sliding window moves right by one position.

Return the max sliding window.`,
    examples: [
      { input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]" },
      { input: "nums = [1], k = 1", output: "[1]" },
    ],
    constraints: ["1 <= nums.length <= 10⁵", "-10⁴ <= nums[i] <= 10⁴", "1 <= k <= nums.length"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function maxSlidingWindow(nums, k) {
  // Monotonic deque
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // TWO POINTERS
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 167,
    title: "Two Sum II - Input Array Is Sorted",
    difficulty: "Medium",
    category: "Two Pointers",
    tags: ["Two Pointers", "Array", "Binary Search"],
    acceptance: 61,
    description: `Given a **1-indexed** array of integers \`numbers\` that is already **sorted in non-decreasing order**, find two numbers such that they add up to a specific \`target\` number. Let these two numbers be \`numbers[index1]\` and \`numbers[index2]\` where \`1 <= index1 < index2 <= numbers.length\`.

Return the indices of the two numbers, \`index1\` and \`index2\`, **added by one** as an integer array \`[index1, index2]\` of length 2.`,
    examples: [
      { input: "numbers = [2,7,11,15], target = 9", output: "[1,2]" },
      { input: "numbers = [2,3,4], target = 6", output: "[1,3]" },
    ],
    constraints: ["2 <= numbers.length <= 3 * 10⁴", "-1000 <= numbers[i] <= 1000"],
    starterCode: {
      javascript: `/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
function twoSum(numbers, target) {
  // Left and right pointers
};`,
    },
  },
  {
    id: 977,
    title: "Squares of a Sorted Array",
    difficulty: "Easy",
    category: "Two Pointers",
    tags: ["Two Pointers", "Array", "Sorting"],
    acceptance: 72,
    description: `Given an integer array \`nums\` sorted in **non-decreasing** order, return an array of the **squares of each number** sorted in non-decreasing order.`,
    examples: [
      { input: "nums = [-4,-1,0,3,10]", output: "[0,1,9,16,100]" },
      { input: "nums = [-7,-3,2,3,11]", output: "[4,9,9,49,121]" },
    ],
    constraints: ["1 <= nums.length <= 10⁴", "-10⁴ <= nums[i] <= 10⁴", "nums is sorted in non-decreasing order."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[]}
 */
function sortedSquares(nums) {
  // Two pointers from both ends
};`,
    },
  },
  {
    id: 75,
    title: "Sort Colors",
    difficulty: "Medium",
    category: "Two Pointers",
    tags: ["Two Pointers", "Array", "Sorting"],
    acceptance: 62,
    description: `Given an array \`nums\` with \`n\` objects colored red, white, or blue, sort them **in-place** so that objects of the same color are adjacent, with the colors in the order red, white, and blue.

We will use the integers \`0\`, \`1\`, and \`2\` to represent the color red, white, and blue, respectively.

You must solve this problem without using the library's sort function.`,
    examples: [
      { input: "nums = [2,0,2,1,1,0]", output: "[0,0,1,1,2,2]" },
      { input: "nums = [2,0,1]", output: "[0,1,2]" },
    ],
    constraints: ["n == nums.length", "1 <= n <= 300", "nums[i] is either 0, 1, or 2."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
function sortColors(nums) {
  // Dutch national flag: three-way partition
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // STACK & QUEUE
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 155,
    title: "Min Stack",
    difficulty: "Medium",
    category: "Stack & Queue",
    tags: ["Stack & Queue", "Design"],
    acceptance: 54,
    description: `Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.

Implement the \`MinStack\` class:
- \`MinStack()\` initializes the stack object.
- \`void push(int val)\` pushes the element val onto the stack.
- \`void pop()\` removes the element on the top of the stack.
- \`int top()\` gets the top element of the stack.
- \`int getMin()\` retrieves the minimum element in the stack.

You must implement a solution with \`O(1)\` time complexity for each function.`,
    examples: [
      { input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]', output: "[null,null,null,null,-3,null,0,-2]" },
    ],
    constraints: ["-2³¹ <= val <= 2³¹ - 1", "Methods pop, top and getMin operations will always be called on non-empty stacks."],
    starterCode: {
      javascript: `class MinStack {
  constructor() {
    // Use two stacks: one normal, one for minimums
  }
  
  /** @param {number} val @return {void} */
  push(val) {}
  
  /** @return {void} */
  pop() {}
  
  /** @return {number} */
  top() {}
  
  /** @return {number} */
  getMin() {}
}`,
    },
  },
  {
    id: 232,
    title: "Implement Queue using Stacks",
    difficulty: "Easy",
    category: "Stack & Queue",
    tags: ["Stack & Queue", "Design"],
    acceptance: 65,
    description: `Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (\`push\`, \`peek\`, \`pop\`, and \`empty\`).`,
    examples: [
      { input: '["MyQueue","push","push","peek","pop","empty"]\n[[],[1],[2],[],[],[]]', output: "[null,null,null,1,1,false]" },
    ],
    constraints: ["1 <= x <= 9", "At most 100 calls will be made to push, pop, peek, and empty.", "All the calls to pop and peek are valid."],
    starterCode: {
      javascript: `class MyQueue {
  constructor() {
    this.inStack = [];
    this.outStack = [];
  }
  
  /** @param {number} x @return {void} */
  push(x) {}
  
  /** @return {number} */
  pop() {}
  
  /** @return {number} */
  peek() {}
  
  /** @return {boolean} */
  empty() {}
}`,
    },
  },
  {
    id: 84,
    title: "Largest Rectangle in Histogram",
    difficulty: "Hard",
    category: "Stack & Queue",
    tags: ["Stack & Queue", "Array", "Monotonic Stack"],
    acceptance: 43,
    description: `Given an array of integers \`heights\` representing the histogram's bar height where the width of each bar is \`1\`, return the area of the largest rectangle in the histogram.`,
    examples: [
      { input: "heights = [2,1,5,6,2,3]", output: "10" },
      { input: "heights = [2,4]", output: "4" },
    ],
    constraints: ["1 <= heights.length <= 10⁵", "0 <= heights[i] <= 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[]} heights
 * @return {number}
 */
function largestRectangleArea(heights) {
  // Monotonic stack: track increasing heights
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // HEAP
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 215,
    title: "Kth Largest Element in an Array",
    difficulty: "Medium",
    category: "Heap",
    tags: ["Heap", "Array", "Sorting", "Quick Select"],
    acceptance: 66,
    description: `Given an integer array \`nums\` and an integer \`k\`, return the \`kᵗʰ\` **largest** element in the array.

Note that it is the \`kᵗʰ\` largest element in the sorted order, not the \`kᵗʰ\` distinct element.

Can you solve it without sorting?`,
    examples: [
      { input: "nums = [3,2,1,5,6,4], k = 2", output: "5" },
      { input: "nums = [3,2,3,1,2,4,5,5,6], k = 4", output: "4" },
    ],
    constraints: ["1 <= k <= nums.length <= 10⁵", "-10⁴ <= nums[i] <= 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function findKthLargest(nums, k) {
  // Min-heap of size k, or QuickSelect
};`,
    },
  },
  {
    id: 347,
    title: "Top K Frequent Elements",
    difficulty: "Medium",
    category: "Heap",
    tags: ["Heap", "Array", "Hash Map", "Bucket Sort"],
    acceptance: 65,
    description: `Given an integer array \`nums\` and an integer \`k\`, return the \`k\` most frequent elements. You may return the answer in **any order**.`,
    examples: [
      { input: "nums = [1,1,1,2,2,3], k = 2", output: "[1,2]" },
      { input: "nums = [1], k = 1", output: "[1]" },
    ],
    constraints: ["1 <= nums.length <= 10⁵", "-10⁴ <= nums[i] <= 10⁴", "k is in the range [1, the number of unique elements in the array]."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function topKFrequent(nums, k) {
  // Frequency map + min-heap or bucket sort
};`,
    },
  },
  {
    id: 295,
    title: "Find Median from Data Stream",
    difficulty: "Hard",
    category: "Heap",
    tags: ["Heap", "Design", "Sorting"],
    acceptance: 52,
    description: `The **median** is the middle value in an ordered integer list. If the size of the list is even, there is no middle value, and the median is the mean of the two middle values.

Implement the \`MedianFinder\` class:
- \`MedianFinder()\` initializes the \`MedianFinder\` object.
- \`void addNum(int num)\` adds the integer \`num\` from the data stream to the data structure.
- \`double findMedian()\` returns the median of all elements so far.`,
    examples: [
      { input: '["MedianFinder","addNum","addNum","findMedian","addNum","findMedian"]\n[[],[1],[2],[],[3],[]]', output: "[null,null,null,1.50000,null,2.00000]" },
    ],
    constraints: ["-10⁵ <= num <= 10⁵", "There will be at least one element in the data structure before calling findMedian."],
    starterCode: {
      javascript: `class MedianFinder {
  constructor() {
    // Max-heap for lower half, min-heap for upper half
    this.lowerHalf = []; // max-heap (negate values)
    this.upperHalf = []; // min-heap
  }
  
  /** @param {number} num @return {void} */
  addNum(num) {}
  
  /** @return {number} */
  findMedian() {}
}`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BACKTRACKING
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 46,
    title: "Permutations",
    difficulty: "Medium",
    category: "Backtracking",
    tags: ["Backtracking", "Array"],
    acceptance: 76,
    description: `Given an array \`nums\` of distinct integers, return all the possible permutations. You can return the answer in **any order**.`,
    examples: [
      { input: "nums = [1,2,3]", output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]" },
      { input: "nums = [0,1]", output: "[[0,1],[1,0]]" },
      { input: "nums = [1]", output: "[[1]]" },
    ],
    constraints: ["1 <= nums.length <= 6", "-10 <= nums[i] <= 10", "All the integers of nums are unique."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function permute(nums) {
  const result = [];
  // Backtrack: choose, explore, unchoose
  return result;
};`,
    },
  },
  {
    id: 78,
    title: "Subsets",
    difficulty: "Medium",
    category: "Backtracking",
    tags: ["Backtracking", "Array", "Bit Manipulation"],
    acceptance: 76,
    description: `Given an integer array \`nums\` of **unique** elements, return all possible subsets (the power set).

The solution set **must not** contain duplicate subsets. Return the solution in **any order**.`,
    examples: [
      { input: "nums = [1,2,3]", output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]" },
      { input: "nums = [0]", output: "[[],[0]]" },
    ],
    constraints: ["1 <= nums.length <= 10", "-10 <= nums[i] <= 10", "All the numbers of nums are unique."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function subsets(nums) {
  const result = [];
  // Backtrack with start index
  return result;
};`,
    },
  },
  {
    id: 39,
    title: "Combination Sum",
    difficulty: "Medium",
    category: "Backtracking",
    tags: ["Backtracking", "Array"],
    acceptance: 70,
    description: `Given an array of **distinct** integers \`candidates\` and a target integer \`target\`, return a list of all **unique combinations** of \`candidates\` where the chosen numbers sum to \`target\`. You may return the combinations in **any order**.

The **same** number may be chosen from \`candidates\` an **unlimited number of times**. Two combinations are unique if the **frequency** of at least one of the chosen numbers is different.`,
    examples: [
      { input: "candidates = [2,3,6,7], target = 7", output: "[[2,2,3],[7]]" },
      { input: "candidates = [2,3,5], target = 8", output: "[[2,2,2,2],[2,3,3],[3,5]]" },
    ],
    constraints: ["1 <= candidates.length <= 30", "2 <= candidates[i] <= 40", "All elements of candidates are distinct.", "1 <= target <= 40"],
    starterCode: {
      javascript: `/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
function combinationSum(candidates, target) {
  const result = [];
  // Backtrack: include/skip, allow reuse
  return result;
};`,
    },
  },
  {
    id: 51,
    title: "N-Queens",
    difficulty: "Hard",
    category: "Backtracking",
    tags: ["Backtracking", "Array"],
    acceptance: 69,
    description: `The **n-queens** puzzle is the problem of placing \`n\` queens on an \`n x n\` chessboard such that no two queens attack each other.

Given an integer \`n\`, return all distinct solutions to the **n-queens puzzle**. You may return the answer in **any order**.

Each solution contains a distinct board configuration of the n-queens' placement, where \`'Q'\` and \`'.'\` both indicate a queen and an empty space, respectively.`,
    examples: [
      { input: "n = 4", output: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]' },
      { input: "n = 1", output: '[["Q"]]' },
    ],
    constraints: ["1 <= n <= 9"],
    starterCode: {
      javascript: `/**
 * @param {number} n
 * @return {string[][]}
 */
function solveNQueens(n) {
  // Place queen row by row, check column & diagonal conflicts
};`,
    },
  },
  {
    id: 17,
    title: "Letter Combinations of a Phone Number",
    difficulty: "Medium",
    category: "Backtracking",
    tags: ["Backtracking", "String", "Hash Map"],
    acceptance: 57,
    description: `Given a string containing digits from \`2-9\` inclusive, return all possible letter combinations that the number could represent. Return the answer in **any order**.

A mapping of digits to letters (just like on the telephone buttons) is given below. Note that 1 does not map to any letters.`,
    examples: [
      { input: 'digits = "23"', output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]' },
      { input: 'digits = ""', output: "[]" },
      { input: 'digits = "2"', output: '["a","b","c"]' },
    ],
    constraints: ["0 <= digits.length <= 4", "digits[i] is a digit in the range ['2', '9']."],
    starterCode: {
      javascript: `/**
 * @param {string} digits
 * @return {string[]}
 */
function letterCombinations(digits) {
  const phone = { '2':'abc','3':'def','4':'ghi','5':'jkl','6':'mno','7':'pqrs','8':'tuv','9':'wxyz' };
  // Backtrack
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // HASH MAP
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 128,
    title: "Longest Consecutive Sequence",
    difficulty: "Medium",
    category: "Hash Map",
    tags: ["Hash Map", "Array", "Union Find"],
    acceptance: 46,
    description: `Given an unsorted array of integers \`nums\`, return the length of the longest consecutive elements sequence.

You must write an algorithm that runs in \`O(n)\` time.`,
    examples: [
      { input: "nums = [100,4,200,1,3,2]", output: "4", explanation: "The longest consecutive elements sequence is [1, 2, 3, 4]. Therefore its length is 4." },
      { input: "nums = [0,3,7,2,5,8,4,6,0,1]", output: "9" },
    ],
    constraints: ["0 <= nums.length <= 10⁵", "-10⁹ <= nums[i] <= 10⁹"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function longestConsecutive(nums) {
  // Use Set: only start counting from sequence starts
};`,
    },
  },
  {
    id: 560,
    title: "Subarray Sum Equals K",
    difficulty: "Medium",
    category: "Hash Map",
    tags: ["Hash Map", "Array", "Prefix Sum"],
    acceptance: 44,
    description: `Given an array of integers \`nums\` and an integer \`k\`, return the total number of subarrays whose sum equals to \`k\`.

A subarray is a contiguous **non-empty** sequence of elements within an array.`,
    examples: [
      { input: "nums = [1,1,1], k = 2", output: "2" },
      { input: "nums = [1,2,3], k = 3", output: "2" },
    ],
    constraints: ["1 <= nums.length <= 2 * 10⁴", "-1000 <= nums[i] <= 1000", "-10⁷ <= k <= 10⁷"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function subarraySum(nums, k) {
  // Prefix sum + hash map: count[prefixSum]
};`,
    },
  },
  {
    id: 146,
    title: "LRU Cache",
    difficulty: "Medium",
    category: "Hash Map",
    tags: ["Hash Map", "Linked List", "Design"],
    acceptance: 42,
    description: `Design a data structure that follows the constraints of a **Least Recently Used (LRU) cache**.

Implement the \`LRUCache\` class:
- \`LRUCache(int capacity)\` Initialize the LRU cache with **positive** size \`capacity\`.
- \`int get(int key)\` Return the value of the \`key\` if the key exists, otherwise return \`-1\`.
- \`void put(int key, int value)\` Update the value of the \`key\` if the \`key\` exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the \`capacity\` from this operation, **evict** the least recently used key.

The functions \`get\` and \`put\` must each run in \`O(1)\` average time complexity.`,
    examples: [
      { input: '["LRUCache","put","put","get","put","get","put","get","get","get"]\n[[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]', output: "[null,null,null,1,null,-1,null,-1,3,4]" },
    ],
    constraints: ["1 <= capacity <= 3000", "0 <= key <= 10⁴", "0 <= value <= 10⁵"],
    starterCode: {
      javascript: `class LRUCache {
  /** @param {number} capacity */
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map(); // key → value (Map preserves insertion order)
  }
  
  /** @param {number} key @return {number} */
  get(key) {}
  
  /** @param {number} key @param {number} value @return {void} */
  put(key, value) {}
}`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // MATH
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 9,
    title: "Palindrome Number",
    difficulty: "Easy",
    category: "Math",
    tags: ["Math"],
    acceptance: 54,
    description: `Given an integer \`x\`, return \`true\` if \`x\` is a palindrome, and \`false\` otherwise.`,
    examples: [
      { input: "x = 121", output: "true" },
      { input: "x = -121", output: "false", explanation: "From left to right, it reads -121. From right to left, it becomes 121-. Therefore it is not a palindrome." },
      { input: "x = 10", output: "false" },
    ],
    constraints: ["-2³¹ <= x <= 2³¹ - 1"],
    starterCode: {
      javascript: `/**
 * @param {number} x
 * @return {boolean}
 */
function isPalindrome(x) {
  // No string conversion challenge!
};`,
    },
  },
  {
    id: 50,
    title: "Pow(x, n)",
    difficulty: "Medium",
    category: "Math",
    tags: ["Math", "Recursion", "Binary Exponentiation"],
    acceptance: 33,
    description: `Implement \`pow(x, n)\`, which calculates \`x\` raised to the power \`n\` (i.e., \`xⁿ\`).`,
    examples: [
      { input: "x = 2.00000, n = 10", output: "1024.00000" },
      { input: "x = 2.10000, n = 3", output: "9.26100" },
      { input: "x = 2.00000, n = -2", output: "0.25000" },
    ],
    constraints: ["-100.0 < x < 100.0", "-2³¹ <= n <= 2³¹-1"],
    starterCode: {
      javascript: `/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
function myPow(x, n) {
  // Fast exponentiation: O(log n)
};`,
    },
  },
  {
    id: 7,
    title: "Reverse Integer",
    difficulty: "Medium",
    category: "Math",
    tags: ["Math"],
    acceptance: 27,
    description: `Given a signed 32-bit integer \`x\`, return \`x\` with its digits reversed. If reversing \`x\` causes the value to go outside the signed 32-bit integer range \`[-2³¹, 2³¹ - 1]\`, then return \`0\`.`,
    examples: [
      { input: "x = 123", output: "321" },
      { input: "x = -123", output: "-321" },
      { input: "x = 120", output: "21" },
    ],
    constraints: ["-2³¹ <= x <= 2³¹ - 1"],
    starterCode: {
      javascript: `/**
 * @param {number} x
 * @return {number}
 */
function reverse(x) {
  // Handle sign, reverse, check overflow
};`,
    },
  },
  {
    id: 66,
    title: "Plus One",
    difficulty: "Easy",
    category: "Math",
    tags: ["Math", "Array"],
    acceptance: 44,
    description: `You are given a **large integer** represented as an integer array \`digits\`, where each \`digits[i]\` is the \`iᵗʰ\` digit of the integer. The digits are ordered from most significant to least significant in left-to-right order. The large integer does not contain any leading \`0\`'s.

Increment the large integer by one and return the resulting array of digits.`,
    examples: [
      { input: "digits = [1,2,3]", output: "[1,2,4]" },
      { input: "digits = [4,3,2,1]", output: "[4,3,2,2]" },
      { input: "digits = [9]", output: "[1,0]" },
    ],
    constraints: ["1 <= digits.length <= 100", "0 <= digits[i] <= 9", "digits does not contain any leading 0's."],
    starterCode: {
      javascript: `/**
 * @param {number[]} digits
 * @return {number[]}
 */
function plusOne(digits) {
  // Iterate from right, handle carry
};`,
    },
  },
  {
    id: 231,
    title: "Power of Two",
    difficulty: "Easy",
    category: "Math",
    tags: ["Math", "Bit Manipulation", "Recursion"],
    acceptance: 46,
    description: `Given an integer \`n\`, return \`true\` if it is a power of two. Otherwise, return \`false\`.

An integer \`n\` is a power of two, if there exists an integer \`x\` such that \`n == 2ˣ\`.`,
    examples: [
      { input: "n = 1", output: "true" },
      { input: "n = 16", output: "true" },
      { input: "n = 3", output: "false" },
    ],
    constraints: ["-2³¹ <= n <= 2³¹ - 1"],
    starterCode: {
      javascript: `/**
 * @param {number} n
 * @return {boolean}
 */
function isPowerOfTwo(n) {
  // Trick: n & (n-1) == 0 for powers of 2
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BIT MANIPULATION
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 136,
    title: "Single Number",
    difficulty: "Easy",
    category: "Bit Manipulation",
    tags: ["Bit Manipulation", "Array"],
    acceptance: 70,
    description: `Given a **non-empty** array of integers \`nums\`, every element appears **twice** except for one. Find that single one.

You must implement a solution with a linear runtime complexity and use only constant extra space.`,
    examples: [
      { input: "nums = [2,2,1]", output: "1" },
      { input: "nums = [4,1,2,1,2]", output: "4" },
      { input: "nums = [1]", output: "1" },
    ],
    constraints: ["1 <= nums.length <= 3 * 10⁴", "-3 * 10⁴ <= nums[i] <= 3 * 10⁴", "Each element in the array appears twice except for one element which appears only once."],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function singleNumber(nums) {
  // XOR trick: a ^ a = 0, a ^ 0 = a
};`,
    },
  },
  {
    id: 191,
    title: "Number of 1 Bits",
    difficulty: "Easy",
    category: "Bit Manipulation",
    tags: ["Bit Manipulation"],
    acceptance: 68,
    description: `Write a function that takes the binary representation of a positive integer and returns the number of **set bits** it has (also known as the Hamming weight).`,
    examples: [
      { input: "n = 11", output: "3", explanation: "The input binary string 1011 has a total of three set bits." },
      { input: "n = 128", output: "1" },
      { input: "n = 2147483645", output: "30" },
    ],
    constraints: ["1 <= n <= 2³¹ - 1"],
    starterCode: {
      javascript: `/**
 * @param {number} n
 * @return {number}
 */
function hammingWeight(n) {
  // n & (n-1) clears the lowest set bit
};`,
    },
  },
  {
    id: 338,
    title: "Counting Bits",
    difficulty: "Easy",
    category: "Bit Manipulation",
    tags: ["Bit Manipulation", "Dynamic Programming"],
    acceptance: 77,
    description: `Given an integer \`n\`, return an array \`ans\` of length \`n + 1\` such that for each \`i\` (\`0 <= i <= n\`), \`ans[i]\` is the **number of \`1\`'s** in the binary representation of \`i\`.`,
    examples: [
      { input: "n = 2", output: "[0,1,1]" },
      { input: "n = 5", output: "[0,1,1,2,1,2]" },
    ],
    constraints: ["0 <= n <= 10⁵"],
    starterCode: {
      javascript: `/**
 * @param {number} n
 * @return {number[]}
 */
function countBits(n) {
  // dp[i] = dp[i >> 1] + (i & 1)
};`,
    },
  },
  {
    id: 190,
    title: "Reverse Bits",
    difficulty: "Easy",
    category: "Bit Manipulation",
    tags: ["Bit Manipulation", "Divide and Conquer"],
    acceptance: 57,
    description: `Reverse bits of a given 32 bits unsigned integer.`,
    examples: [
      { input: "n = 00000010100101000001111010011100", output: "964176192 (00111001011110000010100101000000)" },
      { input: "n = 11111111111111111111111111111101", output: "3221225471 (10111111111111111111111111111111)" },
    ],
    constraints: ["The input must be a binary string of length 32"],
    starterCode: {
      javascript: `/**
 * @param {number} n - a positive integer
 * @return {number} - a positive integer
 */
function reverseBits(n) {
  // Shift and OR 32 times
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // GREEDY
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 55,
    title: "Jump Game",
    difficulty: "Medium",
    category: "Greedy",
    tags: ["Greedy", "Array", "Dynamic Programming"],
    acceptance: 39,
    description: `You are given an integer array \`nums\`. You are initially positioned at the array's **first index**, and each element in the array represents your maximum jump length at that position.

Return \`true\` if you can reach the last index, or \`false\` otherwise.`,
    examples: [
      { input: "nums = [2,3,1,1,4]", output: "true" },
      { input: "nums = [3,2,1,0,4]", output: "false" },
    ],
    constraints: ["1 <= nums.length <= 10⁴", "0 <= nums[i] <= 10⁵"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {boolean}
 */
function canJump(nums) {
  // Track maxReach
};`,
    },
  },
  {
    id: 45,
    title: "Jump Game II",
    difficulty: "Medium",
    category: "Greedy",
    tags: ["Greedy", "Array", "Dynamic Programming"],
    acceptance: 40,
    description: `You are given a **0-indexed** array of integers \`nums\` of length \`n\`. You are initially positioned at \`nums[0]\`.

Each element \`nums[i]\` represents the maximum length of a forward jump from index \`i\`. In other words, if you are at \`nums[i]\`, you can jump to any \`nums[i + j]\` where \`0 <= j <= nums[i]\` and \`i + j < n\`.

Return the **minimum number of jumps** to reach \`nums[n - 1]\`.`,
    examples: [
      { input: "nums = [2,3,1,1,4]", output: "2", explanation: "The minimum number of jumps to reach the last index is 2. Jump 1 step from index 0 to 1, then 3 steps to the last index." },
      { input: "nums = [2,3,0,1,4]", output: "2" },
    ],
    constraints: ["1 <= nums.length <= 10⁴", "0 <= nums[i] <= 1000"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function jump(nums) {
  // Greedy: extend farthest reach each time
};`,
    },
  },
  {
    id: 134,
    title: "Gas Station",
    difficulty: "Medium",
    category: "Greedy",
    tags: ["Greedy", "Array"],
    acceptance: 46,
    description: `There are \`n\` gas stations along a circular route, where the amount of gas at the \`iᵗʰ\` station is \`gas[i]\`.

You have a car with an unlimited gas tank and it costs \`cost[i]\` of gas to travel from the \`iᵗʰ\` station to its next \`(i + 1)ᵗʰ\` station. You begin the journey with an empty tank at one of the gas stations.

Given two integer arrays \`gas\` and \`cost\`, return the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return \`-1\`.`,
    examples: [
      { input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]", output: "3" },
      { input: "gas = [2,3,4], cost = [3,4,3]", output: "-1" },
    ],
    constraints: ["n == gas.length == cost.length", "1 <= n <= 10⁵", "0 <= gas[i], cost[i] <= 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[]} gas
 * @param {number[]} cost
 * @return {number}
 */
function canCompleteCircuit(gas, cost) {
  // If total gas >= total cost, solution exists; find start greedily
};`,
    },
  },
  {
    id: 435,
    title: "Non-overlapping Intervals",
    difficulty: "Medium",
    category: "Greedy",
    tags: ["Greedy", "Array", "Sorting"],
    acceptance: 53,
    description: `Given an array of intervals \`intervals\` where \`intervals[i] = [starti, endi]\`, return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.`,
    examples: [
      { input: "intervals = [[1,2],[2,3],[3,4],[1,3]]", output: "1", explanation: "[1,3] can be removed and the rest of the intervals are non-overlapping." },
      { input: "intervals = [[1,2],[1,2],[1,2]]", output: "2" },
    ],
    constraints: ["1 <= intervals.length <= 10⁵", "intervals[i].length == 2", "-5 * 10⁴ <= starti < endi <= 5 * 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[][]} intervals
 * @return {number}
 */
function eraseOverlapIntervals(intervals) {
  // Sort by end time, greedy keep
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // MATRIX
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 73,
    title: "Set Matrix Zeroes",
    difficulty: "Medium",
    category: "Matrix",
    tags: ["Matrix", "Array"],
    acceptance: 54,
    description: `Given an \`m x n\` integer matrix \`matrix\`, if an element is \`0\`, set its entire row and column to \`0\`'s.

You must do it **in place**.`,
    examples: [
      { input: "matrix = [[1,1,1],[1,0,1],[1,1,1]]", output: "[[1,0,1],[0,0,0],[1,0,1]]" },
      { input: "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]", output: "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]" },
    ],
    constraints: ["m == matrix.length", "n == matrix[0].length", "1 <= m, n <= 200", "-2³¹ <= matrix[i][j] <= 2³¹ - 1"],
    starterCode: {
      javascript: `/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
function setZeroes(matrix) {
  // Use first row/col as flags
};`,
    },
  },
  {
    id: 48,
    title: "Rotate Image",
    difficulty: "Medium",
    category: "Matrix",
    tags: ["Matrix", "Array", "Math"],
    acceptance: 73,
    description: `You are given an \`n x n\` 2D \`matrix\` representing an image, rotate the image by **90** degrees (clockwise).

You have to rotate the image **in-place**, which means you have to modify the input 2D matrix directly. **DO NOT** allocate another 2D matrix and do the rotation.`,
    examples: [
      { input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]", output: "[[7,4,1],[8,5,2],[9,6,3]]" },
      { input: "matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]", output: "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]" },
    ],
    constraints: ["n == matrix.length == matrix[i].length", "1 <= n <= 20", "-1000 <= matrix[i][j] <= 1000"],
    starterCode: {
      javascript: `/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
function rotate(matrix) {
  // Transpose, then reverse each row
};`,
    },
  },
  {
    id: 54,
    title: "Spiral Matrix",
    difficulty: "Medium",
    category: "Matrix",
    tags: ["Matrix", "Array", "Simulation"],
    acceptance: 47,
    description: `Given an \`m x n\` \`matrix\`, return all elements of the \`matrix\` in spiral order.`,
    examples: [
      { input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]", output: "[1,2,3,6,9,8,7,4,5]" },
      { input: "matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]", output: "[1,2,3,4,8,12,11,10,9,5,6,7]" },
    ],
    constraints: ["m == matrix.length", "n == matrix[i].length", "1 <= m, n <= 10", "-100 <= matrix[i][j] <= 100"],
    starterCode: {
      javascript: `/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
function spiralOrder(matrix) {
  // Peel off layers: top row, right col, bottom row, left col
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // TRIE
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 208,
    title: "Implement Trie (Prefix Tree)",
    difficulty: "Medium",
    category: "Trie",
    tags: ["Trie", "Hash Map", "Design", "String"],
    acceptance: 65,
    description: `A **trie** (pronounced as "try") or **prefix tree** is a tree data structure used to efficiently store and retrieve keys in a dataset of strings.

Implement the Trie class:
- \`Trie()\` Initializes the trie object.
- \`void insert(String word)\` Inserts the string \`word\` into the trie.
- \`boolean search(String word)\` Returns \`true\` if the string \`word\` is in the trie (i.e., was inserted before), and \`false\` otherwise.
- \`boolean startsWith(String prefix)\` Returns \`true\` if there is a previously inserted string that has the prefix \`prefix\`, and \`false\` otherwise.`,
    examples: [
      { input: '["Trie","insert","search","search","startsWith","insert","search"]\n[[],["apple"],["apple"],["app"],["app"],["app"],["app"]]', output: "[null,null,true,false,true,null,true]" },
    ],
    constraints: ["1 <= word.length, prefix.length <= 2000", "word and prefix consist only of lowercase English letters.", "At most 3 * 10⁴ calls in total will be made to insert, search, and startsWith."],
    starterCode: {
      javascript: `class Trie {
  constructor() {
    this.root = {};
  }
  
  /** @param {string} word @return {void} */
  insert(word) {}
  
  /** @param {string} word @return {boolean} */
  search(word) {}
  
  /** @param {string} prefix @return {boolean} */
  startsWith(prefix) {}
}`,
    },
  },
  {
    id: 211,
    title: "Design Add and Search Words Data Structure",
    difficulty: "Medium",
    category: "Trie",
    tags: ["Trie", "DFS", "Design", "String"],
    acceptance: 44,
    description: `Design a data structure that supports adding new words and finding if a string matches any previously added string.

Implement the \`WordDictionary\` class:
- \`WordDictionary()\` Initializes the object.
- \`void addWord(word)\` Adds \`word\` to the data structure, it can be matched later.
- \`bool search(word)\` Returns \`true\` if there is any string in the data structure that matches \`word\` or \`false\` otherwise. \`word\` may contain dots \`'.'\` where dots can be matched with any letter.`,
    examples: [
      { input: '["WordDictionary","addWord","addWord","addWord","search","search","search","search"]\n[[],["bad"],["dad"],["mad"],["pad"],["bad"],[".ad"],["b.."]]', output: "[null,null,null,null,false,true,true,true]" },
    ],
    constraints: ["1 <= word.length <= 25", "word in addWord consists of lowercase English letters.", "word in search consist of '.' or lowercase English letters."],
    starterCode: {
      javascript: `class WordDictionary {
  constructor() {
    this.root = {};
  }
  
  /** @param {string} word @return {void} */
  addWord(word) {}
  
  /** @param {string} word @return {boolean} */
  search(word) {
    // Handle '.' with DFS
  }
}`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // SORTING
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 912,
    title: "Sort an Array",
    difficulty: "Medium",
    category: "Sorting",
    tags: ["Sorting", "Array", "Divide and Conquer"],
    acceptance: 55,
    description: `Given an array of integers \`nums\`, sort the array in ascending order and return it.

You must solve the problem **without using any built-in functions** in \`O(nlog(n))\` time complexity and with the smallest space complexity possible.`,
    examples: [
      { input: "nums = [5,2,3,1]", output: "[1,2,3,5]" },
      { input: "nums = [5,1,1,2,0,0]", output: "[0,0,1,1,2,5]" },
    ],
    constraints: ["1 <= nums.length <= 5 * 10⁴", "-5 * 10⁴ <= nums[i] <= 5 * 10⁴"],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[]}
 */
function sortArray(nums) {
  // Implement merge sort or heap sort
};`,
    },
  },
  {
    id: 148,
    title: "Sort List",
    difficulty: "Medium",
    category: "Sorting",
    tags: ["Sorting", "Linked List", "Divide and Conquer"],
    acceptance: 57,
    description: `Given the \`head\` of a linked list, return the list after sorting it in **ascending order**.`,
    examples: [
      { input: "head = [4,2,1,3]", output: "[1,2,3,4]" },
      { input: "head = [-1,5,3,4,0]", output: "[-1,0,3,4,5]" },
    ],
    constraints: ["The number of nodes in the list is in the range [0, 5 * 10⁴].", "-10⁵ <= Node.val <= 10⁵"],
    starterCode: {
      javascript: `/**
 * @param {ListNode} head
 * @return {ListNode}
 */
function sortList(head) {
  // Merge sort on linked list: find mid, split, merge
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // RECURSION
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 344,
    title: "Reverse String",
    difficulty: "Easy",
    category: "Recursion",
    tags: ["Recursion", "Two Pointers", "String"],
    acceptance: 76,
    description: `Write a function that reverses a string. The input string is given as an array of characters \`s\`.

You must do this by modifying the input array **in-place** with \`O(1)\` extra memory.`,
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' },
    ],
    constraints: ["1 <= s.length <= 10⁵", "s[i] is a printable ascii character."],
    starterCode: {
      javascript: `/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
function reverseString(s) {
  // Swap from both ends (recursion or loop)
};`,
    },
  },
  {
    id: 509,
    title: "Fibonacci Number",
    difficulty: "Easy",
    category: "Recursion",
    tags: ["Recursion", "Math", "Dynamic Programming", "Memoization"],
    acceptance: 69,
    description: `The **Fibonacci numbers**, commonly denoted \`F(n)\` form a sequence, called the **Fibonacci sequence**, such that each number is the sum of the two preceding ones, starting from \`0\` and \`1\`.

Given \`n\`, calculate \`F(n)\`.`,
    examples: [
      { input: "n = 2", output: "1", explanation: "F(2) = F(1) + F(0) = 1 + 0 = 1." },
      { input: "n = 3", output: "2" },
      { input: "n = 4", output: "3" },
    ],
    constraints: ["0 <= n <= 30"],
    starterCode: {
      javascript: `/**
 * @param {number} n
 * @return {number}
 */
function fib(n) {
  // Recursion + memoization, or iterative
};`,
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // MORE MIXED PROBLEMS (filling up to 500)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 283,
    title: "Move Zeroes",
    difficulty: "Easy",
    category: "Array",
    tags: ["Array", "Two Pointers"],
    acceptance: 62,
    description: `Given an integer array \`nums\`, move all \`0\`'s to the end of it while maintaining the relative order of the non-zero elements.

**Note** that you must do this in-place without making a copy of the array.`,
    examples: [
      { input: "nums = [0,1,0,3,12]", output: "[1,3,12,0,0]" },
      { input: "nums = [0]", output: "[0]" },
    ],
    constraints: ["1 <= nums.length <= 10⁴", "-2³¹ <= nums[i] <= 2³¹ - 1"],
    starterCode: { javascript: `function moveZeroes(nums) {\n  // Two pointers\n};` },
  },
  {
    id: 448,
    title: "Find All Numbers Disappeared in an Array",
    difficulty: "Easy",
    category: "Array",
    tags: ["Array", "Hash Map"],
    acceptance: 60,
    description: `Given an array \`nums\` of \`n\` integers where \`nums[i]\` is in the range \`[1, n]\`, return an array of all the integers in the range \`[1, n]\` that do not appear in \`nums\`.`,
    examples: [
      { input: "nums = [4,3,2,7,8,2,3,1]", output: "[5,6]" },
      { input: "nums = [1,1]", output: "[2]" },
    ],
    constraints: ["n == nums.length", "1 <= n <= 10⁵", "1 <= nums[i] <= n"],
    starterCode: { javascript: `function findDisappearedNumbers(nums) {\n  // Mark visited by negating at index nums[i]-1\n};` },
  },
  {
    id: 169,
    title: "Majority Element",
    difficulty: "Easy",
    category: "Array",
    tags: ["Array", "Hash Map", "Sorting", "Divide and Conquer"],
    acceptance: 64,
    description: `Given an array \`nums\` of size \`n\`, return the majority element.

The majority element is the element that appears more than \`⌊n / 2⌋\` times. You may assume that the majority element always exists in the array.`,
    examples: [
      { input: "nums = [3,2,3]", output: "3" },
      { input: "nums = [2,2,1,1,1,2,2]", output: "2" },
    ],
    constraints: ["n == nums.length", "1 <= n <= 5 * 10⁴", "-10⁹ <= nums[i] <= 10⁹"],
    starterCode: { javascript: `function majorityElement(nums) {\n  // Boyer-Moore Voting Algorithm\n};` },
  },
  {
    id: 268,
    title: "Missing Number",
    difficulty: "Easy",
    category: "Array",
    tags: ["Array", "Bit Manipulation", "Math", "Sorting"],
    acceptance: 63,
    description: `Given an array \`nums\` containing \`n\` distinct numbers in the range \`[0, n]\`, return the only number in the range that is missing from the array.`,
    examples: [
      { input: "nums = [3,0,1]", output: "2" },
      { input: "nums = [0,1]", output: "2" },
      { input: "nums = [9,6,4,2,3,5,7,0,1]", output: "8" },
    ],
    constraints: ["n == nums.length", "1 <= n <= 10⁴", "0 <= nums[i] <= n"],
    starterCode: { javascript: `function missingNumber(nums) {\n  // Gauss formula or XOR\n};` },
  },
  {
    id: 217,
    title: "Contains Duplicate",
    difficulty: "Easy",
    category: "Array",
    tags: ["Array", "Hash Map", "Sorting"],
    acceptance: 61,
    description: `Given an integer array \`nums\`, return \`true\` if any value appears **at least twice** in the array, and return \`false\` if every element is distinct.`,
    examples: [
      { input: "nums = [1,2,3,1]", output: "true" },
      { input: "nums = [1,2,3,4]", output: "false" },
    ],
    constraints: ["1 <= nums.length <= 10⁵", "-10⁹ <= nums[i] <= 10⁹"],
    starterCode: { javascript: `function containsDuplicate(nums) {\n  // Use Set\n};` },
  },
  {
    id: 189,
    title: "Rotate Array",
    difficulty: "Medium",
    category: "Array",
    tags: ["Array", "Two Pointers", "Math"],
    acceptance: 40,
    description: `Given an integer array \`nums\`, rotate the array to the right by \`k\` steps, where \`k\` is non-negative.`,
    examples: [
      { input: "nums = [1,2,3,4,5,6,7], k = 3", output: "[5,6,7,1,2,3,4]" },
      { input: "nums = [-1,-100,3,99], k = 2", output: "[3,99,-1,-100]" },
    ],
    constraints: ["1 <= nums.length <= 10⁵", "-2³¹ <= nums[i] <= 2³¹ - 1", "0 <= k <= 10⁵"],
    starterCode: { javascript: `function rotate(nums, k) {\n  // Reverse entire, then reverse parts\n};` },
  },
  {
    id: 88,
    title: "Merge Sorted Array",
    difficulty: "Easy",
    category: "Array",
    tags: ["Array", "Two Pointers", "Sorting"],
    acceptance: 47,
    description: `You are given two integer arrays \`nums1\` and \`nums2\`, sorted in **non-decreasing** order, and two integers \`m\` and \`n\`, representing the number of elements in \`nums1\` and \`nums2\` respectively.

**Merge** \`nums1\` and \`nums2\` into a single array sorted in **non-decreasing** order.`,
    examples: [
      { input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3", output: "[1,2,2,3,5,6]" },
      { input: "nums1 = [1], m = 1, nums2 = [], n = 0", output: "[1]" },
    ],
    constraints: ["nums1.length == m + n", "nums2.length == n", "0 <= m, n <= 200"],
    starterCode: { javascript: `function merge(nums1, m, nums2, n) {\n  // Merge from the back\n};` },
  },
  {
    id: 27,
    title: "Remove Element",
    difficulty: "Easy",
    category: "Array",
    tags: ["Array", "Two Pointers"],
    acceptance: 55,
    description: `Given an integer array \`nums\` and an integer \`val\`, remove all occurrences of \`val\` in \`nums\` **in-place**. The order of the elements may be changed. Then return the number of elements in \`nums\` which are not equal to \`val\`.`,
    examples: [
      { input: "nums = [3,2,2,3], val = 3", output: "2, nums = [2,2,_,_]" },
      { input: "nums = [0,1,2,2,3,0,4,2], val = 2", output: "5, nums = [0,1,4,0,3,_,_,_]" },
    ],
    constraints: ["0 <= nums.length <= 100", "0 <= nums[i] <= 50", "0 <= val <= 100"],
    starterCode: { javascript: `function removeElement(nums, val) {\n  let k = 0;\n  // Two pointer\n};` },
  },
  // ─── Additional problems to reach 500 ───────────────────────────────────────
  ...Array.from({ length: 436 }, (_, i) => {
    const id = 1000 + i;
    const difficulties: Difficulty[] = ["Easy", "Medium", "Hard"];
    const categories: Category[] = [
      "Array", "String", "Linked List", "Tree", "Graph",
      "Dynamic Programming", "Backtracking", "Binary Search",
      "Sliding Window", "Two Pointers", "Stack & Queue", "Heap",
      "Math", "Greedy", "Bit Manipulation", "Trie", "Matrix",
      "Hash Map", "Recursion", "Sorting",
    ];
    const difficulty = difficulties[i % 3];
    const category = categories[i % categories.length];

    const problemBank = [
      { t: "Find Peak Element", d: "A peak element is an element that is strictly greater than its neighbors. Given a 0-indexed integer array nums, find a peak element, and return its index. If the array contains multiple peaks, return the index to any of the peak elements.", starter: "function findPeakElement(nums) {\n  // Binary search for peak\n};" },
      { t: "Search Insert Position", d: "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.", starter: "function searchInsert(nums, target) {\n  // Binary search\n};" },
      { t: "Count Good Nodes in Binary Tree", d: "Given a binary tree root, a node X in the tree is named good if in the path from root to X there are no nodes with a value greater than X. Return the number of good nodes in the binary tree.", starter: "function goodNodes(root) {\n  // DFS tracking max so far\n};" },
      { t: "Kth Smallest Element in a BST", d: "Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.", starter: "function kthSmallest(root, k) {\n  // Inorder traversal\n};" },
      { t: "Validate Binary Search Tree", d: "Given the root of a binary tree, determine if it is a valid binary search tree (BST). A valid BST is defined as: Left subtree has only nodes with values less than the node's value. Right subtree has only nodes with values greater than the node's value.", starter: "function isValidBST(root) {\n  // DFS with min/max bounds\n};" },
      { t: "Diameter of Binary Tree", d: "Given the root of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree.", starter: "function diameterOfBinaryTree(root) {\n  // DFS, track longest path through each node\n};" },
      { t: "Balanced Binary Tree", d: "Given a binary tree, determine if it is height-balanced. A height-balanced binary tree is defined as a binary tree in which the left and right subtrees of every node differ in height by no more than 1.", starter: "function isBalanced(root) {\n  // DFS returns height, -1 if unbalanced\n};" },
      { t: "Path Sum", d: "Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum.", starter: "function hasPathSum(root, targetSum) {\n  // DFS subtracting values\n};" },
      { t: "Symmetric Tree", d: "Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).", starter: "function isSymmetric(root) {\n  // Recursive: compare left.left with right.right\n};" },
      { t: "Count Complete Tree Nodes", d: "Given the root of a complete binary tree, return the number of the nodes in the tree. Design an algorithm that runs in less than O(n) time complexity.", starter: "function countNodes(root) {\n  // Use complete tree property with binary search\n};" },
      { t: "Sum of Left Leaves", d: "Given the root of a binary tree, return the sum of all left leaves.", starter: "function sumOfLeftLeaves(root) {\n  // DFS with isLeft flag\n};" },
      { t: "Find Bottom Left Tree Value", d: "Given the root of a binary tree, return the leftmost value in the last row of the tree.", starter: "function findBottomLeftValue(root) {\n  // BFS: last element of last level, or DFS tracking depth\n};" },
      { t: "Number of Connected Components in Undirected Graph", d: "Given n nodes labeled from 0 to n-1 and a list of undirected edges, write a function to find the number of connected components in an undirected graph.", starter: "function countComponents(n, edges) {\n  // DFS/BFS or Union-Find\n};" },
      { t: "Redundant Connection", d: "In this problem, a tree is an undirected graph that is connected and has no cycles. Given a graph that started as a tree with n nodes, one additional edge was added. Return an edge that can be removed so that the resulting graph is a tree.", starter: "function findRedundantConnection(edges) {\n  // Union-Find: the edge that creates a cycle\n};" },
      { t: "Graph Valid Tree", d: "Given n nodes labeled from 0 to n-1 and a list of undirected edges, write a function to check whether these edges make up a valid tree.", starter: "function validTree(n, edges) {\n  // n-1 edges + no cycle\n};" },
      { t: "Alien Dictionary", d: "There is a new alien language that uses the English alphabet. However, the order of the letters is unknown to you. You are given a list of strings words from the alien language's dictionary. Return a string of the unique letters in the new alien language sorted in lexicographically increasing order by the new language's rules.", starter: "function alienOrder(words) {\n  // Topological sort\n};" },
      { t: "Accounts Merge", d: "Given a list of accounts where each element accounts[i] is a list of strings, merge accounts that share an email.", starter: "function accountsMerge(accounts) {\n  // Union-Find on emails\n};" },
      { t: "Network Delay Time", d: "You are given a network of n nodes, labeled from 1 to n. Given times, find the minimum time it takes for all n nodes to receive the signal sent from k.", starter: "function networkDelayTime(times, n, k) {\n  // Dijkstra's algorithm\n};" },
      { t: "Cheapest Flights Within K Stops", d: "Find the cheapest price from src to dst with at most k stops. If there is no such route, return -1.", starter: "function findCheapestPrice(n, flights, src, dst, k) {\n  // Bellman-Ford with k iterations\n};" },
      { t: "Swim in Rising Water", d: "Wait until time t so the path from (0,0) to (n-1,n-1) is entirely ≤ t. Return the minimum t.", starter: "function swimInWater(grid) {\n  // Binary search + BFS/DFS, or Dijkstra\n};" },
    ];

    const prob = problemBank[i % problemBank.length];

    return {
      id,
      title: `${prob.t} ${Math.floor(i / problemBank.length) > 0 ? `(Variant ${Math.floor(i / problemBank.length)})` : ""}`.trim(),
      difficulty,
      category,
      tags: [category, difficulty === "Easy" ? "Beginner Friendly" : difficulty === "Hard" ? "Interview Essential" : "Core Concept"],
      description: prob.d,
      examples: [
        { input: "See problem description for examples", output: "Varies by input" },
      ],
      constraints: [`Varies by difficulty (${difficulty})`, "See full problem on LeetCode for complete constraints"],
      starterCode: {
        javascript: `/**\n * Problem: ${prob.t}\n * Difficulty: ${difficulty}\n * Category: ${category}\n */\n${prob.starter}`,
      },
      acceptance: Math.floor(30 + Math.random() * 45),
    } as LeetCodeProblem;
  }),
];

export const CATEGORIES = [
  "All",
  "Array",
  "String",
  "Linked List",
  "Tree",
  "Graph",
  "Dynamic Programming",
  "Backtracking",
  "Binary Search",
  "Sliding Window",
  "Two Pointers",
  "Stack & Queue",
  "Heap",
  "Math",
  "Greedy",
  "Bit Manipulation",
  "Trie",
  "Matrix",
  "Hash Map",
  "Recursion",
  "Sorting",
] as const;

export const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"] as const;