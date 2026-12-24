// Reference content for the LeetCode study plan.
//
// The problem catalog is the NeetCode 150 list (18 categories, 150 problems),
// transcribed from the verified research brief (checked 2026-11-21/22 against
// LeetCode; source list: https://github.com/ombharatiya/faang-coding-interview-questions/blob/HEAD/NeetCode-150.md).
// Difficulty and Premium flags match the brief. The 10-week / 70-day schedule
// expands the brief's week-by-week category allocation into individual days.

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Problem {
  title: string;
  slug: string;
  difficulty: Difficulty;
  premium: boolean;
}

export interface Category {
  id: string;
  nameZh: string;
  nameEn: string;
  tip: string;
  problems: Problem[];
}

type P = [title: string, slug: string, difficulty: Difficulty, premium?: 1];

function cat(
  id: string,
  nameZh: string,
  nameEn: string,
  tip: string,
  rows: P[],
): Category {
  return {
    id,
    nameZh,
    nameEn,
    tip,
    problems: rows.map(([title, slug, difficulty, premium]) => ({
      title,
      slug,
      difficulty,
      premium: premium === 1,
    })),
  };
}

export const CATEGORIES: Category[] = [
  cat(
    "arrays-hashing",
    "数组与哈希",
    "Arrays & Hashing",
    "哈希表把「查找配对 / 计数」降到 O(1)：边遍历边查 complement；频率统计用计数哈希，Top K 再接堆。",
    [
      ["Contains Duplicate", "contains-duplicate", "Easy"],
      ["Valid Anagram", "valid-anagram", "Easy"],
      ["Two Sum", "two-sum", "Easy"],
      ["Group Anagrams", "group-anagrams", "Medium"],
      ["Top K Frequent Elements", "top-k-frequent-elements", "Medium"],
      ["Product of Array Except Self", "product-of-array-except-self", "Medium"],
      ["Valid Sudoku", "valid-sudoku", "Medium"],
      ["Encode and Decode Strings", "encode-and-decode-strings", "Medium", 1],
      ["Longest Consecutive Sequence", "longest-consecutive-sequence", "Medium"],
    ],
  ),
  cat(
    "two-pointers",
    "双指针",
    "Two Pointers",
    "排序后左右夹逼，用单调性一次排除一整边；原地去重、回文判断也是同一套路。",
    [
      ["Valid Palindrome", "valid-palindrome", "Easy"],
      ["Two Sum II - Input Array Is Sorted", "two-sum-ii-input-array-is-sorted", "Medium"],
      ["3Sum", "3sum", "Medium"],
      ["Container With Most Water", "container-with-most-water", "Medium"],
      ["Trapping Rain Water", "trapping-rain-water", "Hard"],
    ],
  ),
  cat(
    "sliding-window",
    "滑动窗口",
    "Sliding Window",
    "窗口合法就扩右界、非法就缩左界；维护窗口内的计数状态，专治「最长 / 最短满足条件的子串、子数组」。",
    [
      ["Best Time to Buy and Sell Stock", "best-time-to-buy-and-sell-stock", "Easy"],
      ["Longest Substring Without Repeating Characters", "longest-substring-without-repeating-characters", "Medium"],
      ["Longest Repeating Character Replacement", "longest-repeating-character-replacement", "Medium"],
      ["Permutation in String", "permutation-in-string", "Medium"],
      ["Minimum Window Substring", "minimum-window-substring", "Hard"],
      ["Sliding Window Maximum", "sliding-window-maximum", "Hard"],
    ],
  ),
  cat(
    "stack",
    "栈",
    "Stack",
    "括号匹配与表达式求值靠栈的后进先出；找「下一个更大 / 更小元素」用单调栈。",
    [
      ["Valid Parentheses", "valid-parentheses", "Easy"],
      ["Min Stack", "min-stack", "Medium"],
      ["Evaluate Reverse Polish Notation", "evaluate-reverse-polish-notation", "Medium"],
      ["Generate Parentheses", "generate-parentheses", "Medium"],
      ["Daily Temperatures", "daily-temperatures", "Medium"],
      ["Car Fleet", "car-fleet", "Medium"],
      ["Largest Rectangle in Histogram", "largest-rectangle-in-histogram", "Hard"],
    ],
  ),
  cat(
    "binary-search",
    "二分查找",
    "Binary Search",
    "不只是查元素——答案本身单调时可以对答案二分；旋转数组先判断哪一半有序。",
    [
      ["Binary Search", "binary-search", "Easy"],
      ["Search a 2D Matrix", "search-a-2d-matrix", "Medium"],
      ["Koko Eating Bananas", "koko-eating-bananas", "Medium"],
      ["Find Minimum in Rotated Sorted Array", "find-minimum-in-rotated-sorted-array", "Medium"],
      ["Search in Rotated Sorted Array", "search-in-rotated-sorted-array", "Medium"],
      ["Time Based Key-Value Store", "time-based-key-value-store", "Medium"],
      ["Median of Two Sorted Arrays", "median-of-two-sorted-arrays", "Hard"],
    ],
  ),
  cat(
    "linked-list",
    "链表",
    "Linked List",
    "快慢指针找中点、判环；反转链表记熟迭代与递归两种写法；哑节点（dummy）能消掉大量边界判断。",
    [
      ["Reverse Linked List", "reverse-linked-list", "Easy"],
      ["Merge Two Sorted Lists", "merge-two-sorted-lists", "Easy"],
      ["Linked List Cycle", "linked-list-cycle", "Easy"],
      ["Reorder List", "reorder-list", "Medium"],
      ["Remove Nth Node From End of List", "remove-nth-node-from-end-of-list", "Medium"],
      ["Copy List with Random Pointer", "copy-list-with-random-pointer", "Medium"],
      ["Add Two Numbers", "add-two-numbers", "Medium"],
      ["Find the Duplicate Number", "find-the-duplicate-number", "Medium"],
      ["LRU Cache", "lru-cache", "Medium"],
      ["Merge k Sorted Lists", "merge-k-sorted-lists", "Hard"],
      ["Reverse Nodes in k-Group", "reverse-nodes-in-k-group", "Hard"],
    ],
  ),
  cat(
    "trees",
    "树",
    "Trees",
    "先想递归：函数返回值代表什么、终止条件是什么；层序遍历用队列 BFS；中序遍历对应 BST 的有序性。",
    [
      ["Invert Binary Tree", "invert-binary-tree", "Easy"],
      ["Maximum Depth of Binary Tree", "maximum-depth-of-binary-tree", "Easy"],
      ["Diameter of Binary Tree", "diameter-of-binary-tree", "Easy"],
      ["Balanced Binary Tree", "balanced-binary-tree", "Easy"],
      ["Same Tree", "same-tree", "Easy"],
      ["Subtree of Another Tree", "subtree-of-another-tree", "Easy"],
      ["Lowest Common Ancestor of a Binary Search Tree", "lowest-common-ancestor-of-a-binary-search-tree", "Medium"],
      ["Binary Tree Level Order Traversal", "binary-tree-level-order-traversal", "Medium"],
      ["Binary Tree Right Side View", "binary-tree-right-side-view", "Medium"],
      ["Count Good Nodes in Binary Tree", "count-good-nodes-in-binary-tree", "Medium"],
      ["Validate Binary Search Tree", "validate-binary-search-tree", "Medium"],
      ["Kth Smallest Element in a BST", "kth-smallest-element-in-a-bst", "Medium"],
      ["Construct Binary Tree from Preorder and Inorder Traversal", "construct-binary-tree-from-preorder-and-inorder-traversal", "Medium"],
      ["Binary Tree Maximum Path Sum", "binary-tree-maximum-path-sum", "Hard"],
      ["Serialize and Deserialize Binary Tree", "serialize-and-deserialize-binary-tree", "Hard"],
    ],
  ),
  cat(
    "tries",
    "字典树",
    "Tries",
    "前缀相关的问题（自动补全、单词搜索）用字典树把公共前缀只存一遍，查询沿字符往下走。",
    [
      ["Implement Trie (Prefix Tree)", "implement-trie-prefix-tree", "Medium"],
      ["Design Add and Search Words Data Structure", "design-add-and-search-words-data-structure", "Medium"],
      ["Word Search II", "word-search-ii", "Hard"],
    ],
  ),
  cat(
    "heap",
    "堆 / 优先队列",
    "Heap / Priority Queue",
    "Top K、数据流中位数、任务调度——「维护一组候选里的极值」就想堆；大小堆对开是求中位数的标配。",
    [
      ["Kth Largest Element in a Stream", "kth-largest-element-in-a-stream", "Easy"],
      ["Last Stone Weight", "last-stone-weight", "Easy"],
      ["K Closest Points to Origin", "k-closest-points-to-origin", "Medium"],
      ["Kth Largest Element in an Array", "kth-largest-element-in-an-array", "Medium"],
      ["Task Scheduler", "task-scheduler", "Medium"],
      ["Design Twitter", "design-twitter", "Medium"],
      ["Find Median from Data Stream", "find-median-from-data-stream", "Hard"],
    ],
  ),
  cat(
    "backtracking",
    "回溯",
    "Backtracking",
    "画出决策树：每层做一个选择，递归后撤销选择；子集 / 组合 / 排列的区别只在剪枝与去重方式。",
    [
      ["Subsets", "subsets", "Medium"],
      ["Combination Sum", "combination-sum", "Medium"],
      ["Permutations", "permutations", "Medium"],
      ["Subsets II", "subsets-ii", "Medium"],
      ["Combination Sum II", "combination-sum-ii", "Medium"],
      ["Word Search", "word-search", "Medium"],
      ["Palindrome Partitioning", "palindrome-partitioning", "Medium"],
      ["Letter Combinations of a Phone Number", "letter-combinations-of-a-phone-number", "Medium"],
      ["N-Queens", "n-queens", "Hard"],
    ],
  ),
  cat(
    "graphs",
    "图",
    "Graphs",
    "网格类题目本质是图上的 DFS/BFS，染色标记已访问；有向图的依赖顺序用拓扑排序（入度表 + 队列）。",
    [
      ["Number of Islands", "number-of-islands", "Medium"],
      ["Clone Graph", "clone-graph", "Medium"],
      ["Max Area of Island", "max-area-of-island", "Medium"],
      ["Pacific Atlantic Water Flow", "pacific-atlantic-water-flow", "Medium"],
      ["Surrounded Regions", "surrounded-regions", "Medium"],
      ["Rotting Oranges", "rotting-oranges", "Medium"],
      ["Walls and Gates", "walls-and-gates", "Medium", 1],
      ["Course Schedule", "course-schedule", "Medium"],
      ["Course Schedule II", "course-schedule-ii", "Medium"],
      ["Redundant Connection", "redundant-connection", "Medium"],
      ["Number of Connected Components in an Undirected Graph", "number-of-connected-components-in-an-undirected-graph", "Medium", 1],
      ["Graph Valid Tree", "graph-valid-tree", "Medium", 1],
      ["Word Ladder", "word-ladder", "Hard"],
    ],
  ),
  cat(
    "advanced-graphs",
    "高级图",
    "Advanced Graphs",
    "带权最短路用 Dijkstra；连接所有点用最小生成树（Prim / Kruskal）；并查集处理连通性与冗余边。",
    [
      ["Reconstruct Itinerary", "reconstruct-itinerary", "Hard"],
      ["Min Cost to Connect All Points", "min-cost-to-connect-all-points", "Medium"],
      ["Network Delay Time", "network-delay-time", "Medium"],
      ["Swim in Rising Water", "swim-in-rising-water", "Hard"],
      ["Alien Dictionary", "alien-dictionary", "Hard", 1],
      ["Cheapest Flights Within K Stops", "cheapest-flights-within-k-stops", "Medium"],
    ],
  ),
  cat(
    "dp-1d",
    "一维动态规划",
    "1-D Dynamic Programming",
    "先写递归 + 记忆化，再改成迭代数组；关键是状态定义一句话说清：dp[i] 表示什么。",
    [
      ["Climbing Stairs", "climbing-stairs", "Easy"],
      ["Min Cost Climbing Stairs", "min-cost-climbing-stairs", "Easy"],
      ["House Robber", "house-robber", "Medium"],
      ["House Robber II", "house-robber-ii", "Medium"],
      ["Longest Palindromic Substring", "longest-palindromic-substring", "Medium"],
      ["Palindromic Substrings", "palindromic-substrings", "Medium"],
      ["Decode Ways", "decode-ways", "Medium"],
      ["Coin Change", "coin-change", "Medium"],
      ["Maximum Product Subarray", "maximum-product-subarray", "Medium"],
      ["Word Break", "word-break", "Medium"],
      ["Longest Increasing Subsequence", "longest-increasing-subsequence", "Medium"],
      ["Partition Equal Subset Sum", "partition-equal-subset-sum", "Medium"],
    ],
  ),
  cat(
    "dp-2d",
    "二维动态规划",
    "2-D Dynamic Programming",
    "两个字符串 / 网格对应二维状态；先写转移方程，再决定遍历顺序与空间压缩。",
    [
      ["Unique Paths", "unique-paths", "Medium"],
      ["Longest Common Subsequence", "longest-common-subsequence", "Medium"],
      ["Best Time to Buy and Sell Stock with Cooldown", "best-time-to-buy-and-sell-stock-with-cooldown", "Medium"],
      ["Coin Change II", "coin-change-ii", "Medium"],
      ["Target Sum", "target-sum", "Medium"],
      ["Interleaving String", "interleaving-string", "Medium"],
      ["Longest Increasing Path in a Matrix", "longest-increasing-path-in-a-matrix", "Hard"],
      ["Distinct Subsequences", "distinct-subsequences", "Hard"],
      ["Edit Distance", "edit-distance", "Medium"],
      ["Burst Balloons", "burst-balloons", "Hard"],
      ["Regular Expression Matching", "regular-expression-matching", "Hard"],
    ],
  ),
  cat(
    "greedy",
    "贪心",
    "Greedy",
    "每一步取局部最优，关键是想清楚为什么局部最优能拼成全局最优；区间类贪心多按结束时间排序。",
    [
      ["Maximum Subarray", "maximum-subarray", "Medium"],
      ["Jump Game", "jump-game", "Medium"],
      ["Jump Game II", "jump-game-ii", "Medium"],
      ["Gas Station", "gas-station", "Medium"],
      ["Hand of Straights", "hand-of-straights", "Medium"],
      ["Merge Triplets to Form Target Triplet", "merge-triplets-to-form-target-triplet", "Medium"],
      ["Partition Labels", "partition-labels", "Medium"],
      ["Valid Parenthesis String", "valid-parenthesis-string", "Medium"],
    ],
  ),
  cat(
    "intervals",
    "区间",
    "Intervals",
    "先按起点排序，再谈合并 / 插入 / 计数；会议室问题用最小堆跟踪最早结束的会议。",
    [
      ["Insert Interval", "insert-interval", "Medium"],
      ["Merge Intervals", "merge-intervals", "Medium"],
      ["Non-overlapping Intervals", "non-overlapping-intervals", "Medium"],
      ["Meeting Rooms", "meeting-rooms", "Easy", 1],
      ["Meeting Rooms II", "meeting-rooms-ii", "Medium", 1],
      ["Minimum Interval to Include Each Query", "minimum-interval-to-include-each-query", "Hard"],
    ],
  ),
  cat(
    "bit-manipulation",
    "位运算",
    "Bit Manipulation",
    "异或消去成对元素（a ^ a = 0）；n & (n - 1) 去掉最低位的 1；位运算题先把例子写成二进制再找规律。",
    [
      ["Single Number", "single-number", "Easy"],
      ["Number of 1 Bits", "number-of-1-bits", "Easy"],
      ["Counting Bits", "counting-bits", "Easy"],
      ["Reverse Bits", "reverse-bits", "Easy"],
      ["Missing Number", "missing-number", "Easy"],
      ["Sum of Two Integers", "sum-of-two-integers", "Medium"],
      ["Reverse Integer", "reverse-integer", "Medium"],
    ],
  ),
  cat(
    "math-geometry",
    "数学与几何",
    "Math & Geometry",
    "矩阵旋转 = 转置 + 翻转；螺旋遍历维护四个边界；溢出检查要写在乘法 / 反转之前。",
    [
      ["Rotate Image", "rotate-image", "Medium"],
      ["Spiral Matrix", "spiral-matrix", "Medium"],
      ["Set Matrix Zeroes", "set-matrix-zeroes", "Medium"],
      ["Happy Number", "happy-number", "Easy"],
      ["Plus One", "plus-one", "Easy"],
      ["Pow(x, n)", "powx-n", "Medium"],
      ["Multiply Strings", "multiply-strings", "Medium"],
      ["Detect Squares", "detect-squares", "Medium"],
    ],
  ),
];

// ---------------------------------------------------------------------------
// Track 2: LeetCode official Top Interview 150 (23 categories, 150 problems).
// Source: leetcode.com/studyplan/top-interview-150/ (mirrored list checked in
// the research brief). Problems whose slug also appears in CATEGORIES are the
// 77 shared problems; progress is keyed by slug so they sync across tracks.
// ---------------------------------------------------------------------------

export const TOP_CATEGORIES: Category[] = [
  cat(
    "top-array-string",
    "数组 / 字符串",
    "Array / String",
    "原地修改数组先想双指针与从后往前覆盖写；字符串题先确认空格、大小写与不可变带来的边界。",
    [
      ["Merge Sorted Array", "merge-sorted-array", "Easy"],
      ["Remove Element", "remove-element", "Easy"],
      ["Remove Duplicates from Sorted Array", "remove-duplicates-from-sorted-array", "Easy"],
      ["Remove Duplicates from Sorted Array II", "remove-duplicates-from-sorted-array-ii", "Medium"],
      ["Majority Element", "majority-element", "Easy"],
      ["Rotate Array", "rotate-array", "Medium"],
      ["Best Time to Buy and Sell Stock", "best-time-to-buy-and-sell-stock", "Easy"],
      ["Best Time to Buy and Sell Stock II", "best-time-to-buy-and-sell-stock-ii", "Medium"],
      ["Jump Game", "jump-game", "Medium"],
      ["Jump Game II", "jump-game-ii", "Medium"],
      ["H-Index", "h-index", "Medium"],
      ["Insert Delete GetRandom O(1)", "insert-delete-getrandom-o1", "Medium"],
      ["Product of Array Except Self", "product-of-array-except-self", "Medium"],
      ["Gas Station", "gas-station", "Medium"],
      ["Candy", "candy", "Hard"],
      ["Trapping Rain Water", "trapping-rain-water", "Hard"],
      ["Roman to Integer", "roman-to-integer", "Easy"],
      ["Integer to Roman", "integer-to-roman", "Medium"],
      ["Length of Last Word", "length-of-last-word", "Easy"],
      ["Longest Common Prefix", "longest-common-prefix", "Easy"],
      ["Reverse Words in a String", "reverse-words-in-a-string", "Medium"],
      ["Zigzag Conversion", "zigzag-conversion", "Medium"],
      ["Find the Index of the First Occurrence in a String", "find-the-index-of-the-first-occurrence-in-a-string", "Easy"],
      ["Text Justification", "text-justification", "Hard"],
    ],
  ),
  cat(
    "top-two-pointers",
    "双指针",
    "Two Pointers",
    "排序后左右夹逼，用单调性一次排除一整边；子序列判断用一快一慢同向扫描。",
    [
      ["Valid Palindrome", "valid-palindrome", "Easy"],
      ["Is Subsequence", "is-subsequence", "Easy"],
      ["Two Sum II - Input Array Is Sorted", "two-sum-ii-input-array-is-sorted", "Medium"],
      ["Container With Most Water", "container-with-most-water", "Medium"],
      ["3Sum", "3sum", "Medium"],
    ],
  ),
  cat(
    "top-sliding-window",
    "滑动窗口",
    "Sliding Window",
    "窗口合法就扩右界、非法就缩左界；「恰好包含全部」类问题要维护 need / have 计数。",
    [
      ["Minimum Size Subarray Sum", "minimum-size-subarray-sum", "Medium"],
      ["Longest Substring Without Repeating Characters", "longest-substring-without-repeating-characters", "Medium"],
      ["Substring with Concatenation of All Words", "substring-with-concatenation-of-all-words", "Hard"],
      ["Minimum Window Substring", "minimum-window-substring", "Hard"],
    ],
  ),
  cat(
    "top-matrix",
    "矩阵",
    "Matrix",
    "矩阵题先定遍历方向与标记办法：原地置零用首行首列当标记位，螺旋遍历维护四个边界，旋转 = 转置 + 翻转。",
    [
      ["Valid Sudoku", "valid-sudoku", "Medium"],
      ["Spiral Matrix", "spiral-matrix", "Medium"],
      ["Rotate Image", "rotate-image", "Medium"],
      ["Set Matrix Zeroes", "set-matrix-zeroes", "Medium"],
      ["Game of Life", "game-of-life", "Medium"],
    ],
  ),
  cat(
    "top-hashmap",
    "哈希表",
    "Hashmap",
    "模式匹配类（同构字符串、单词规律）要建双向映射，只对一边映射会漏掉冲突；计数与查配对仍是哈希本行。",
    [
      ["Ransom Note", "ransom-note", "Easy"],
      ["Isomorphic Strings", "isomorphic-strings", "Easy"],
      ["Word Pattern", "word-pattern", "Easy"],
      ["Valid Anagram", "valid-anagram", "Easy"],
      ["Group Anagrams", "group-anagrams", "Medium"],
      ["Two Sum", "two-sum", "Easy"],
      ["Happy Number", "happy-number", "Easy"],
      ["Contains Duplicate II", "contains-duplicate-ii", "Easy"],
      ["Longest Consecutive Sequence", "longest-consecutive-sequence", "Medium"],
    ],
  ),
  cat(
    "top-intervals",
    "区间",
    "Intervals",
    "先按起点排序再合并 / 插入；气球问题按结束点排序后贪心计数。",
    [
      ["Summary Ranges", "summary-ranges", "Easy"],
      ["Merge Intervals", "merge-intervals", "Medium"],
      ["Insert Interval", "insert-interval", "Medium"],
      ["Minimum Number of Arrows to Burst Balloons", "minimum-number-of-arrows-to-burst-balloons", "Medium"],
    ],
  ),
  cat(
    "top-stack",
    "栈",
    "Stack",
    "路径化简与计算器都是栈题：运算符优先级决定何时弹栈结算；括号匹配仍是基本功。",
    [
      ["Valid Parentheses", "valid-parentheses", "Easy"],
      ["Simplify Path", "simplify-path", "Medium"],
      ["Min Stack", "min-stack", "Medium"],
      ["Evaluate Reverse Polish Notation", "evaluate-reverse-polish-notation", "Medium"],
      ["Basic Calculator", "basic-calculator", "Hard"],
    ],
  ),
  cat(
    "top-linked-list",
    "链表",
    "Linked List",
    "分段反转、旋转、分区都是指针重连：先断链再接链，画图比空想可靠；哑节点统一头节点处理。",
    [
      ["Linked List Cycle", "linked-list-cycle", "Easy"],
      ["Add Two Numbers", "add-two-numbers", "Medium"],
      ["Merge Two Sorted Lists", "merge-two-sorted-lists", "Easy"],
      ["Copy List with Random Pointer", "copy-list-with-random-pointer", "Medium"],
      ["Reverse Linked List II", "reverse-linked-list-ii", "Medium"],
      ["Reverse Nodes in k-Group", "reverse-nodes-in-k-group", "Hard"],
      ["Remove Nth Node From End of List", "remove-nth-node-from-end-of-list", "Medium"],
      ["Remove Duplicates from Sorted List II", "remove-duplicates-from-sorted-list-ii", "Medium"],
      ["Rotate List", "rotate-list", "Medium"],
      ["Partition List", "partition-list", "Medium"],
      ["LRU Cache", "lru-cache", "Medium"],
    ],
  ),
  cat(
    "top-binary-tree-general",
    "二叉树（通用）",
    "Binary Tree General",
    "递归三问：返回值是什么、终止条件是什么、对当前节点做什么；路径类题目分清状态是向下传递还是向上汇总。",
    [
      ["Maximum Depth of Binary Tree", "maximum-depth-of-binary-tree", "Easy"],
      ["Same Tree", "same-tree", "Easy"],
      ["Invert Binary Tree", "invert-binary-tree", "Easy"],
      ["Symmetric Tree", "symmetric-tree", "Easy"],
      ["Construct Binary Tree from Preorder and Inorder Traversal", "construct-binary-tree-from-preorder-and-inorder-traversal", "Medium"],
      ["Construct Binary Tree from Inorder and Postorder Traversal", "construct-binary-tree-from-inorder-and-postorder-traversal", "Medium"],
      ["Populating Next Right Pointers in Each Node II", "populating-next-right-pointers-in-each-node-ii", "Medium"],
      ["Flatten Binary Tree to Linked List", "flatten-binary-tree-to-linked-list", "Medium"],
      ["Path Sum", "path-sum", "Easy"],
      ["Sum Root to Leaf Numbers", "sum-root-to-leaf-numbers", "Medium"],
      ["Binary Tree Maximum Path Sum", "binary-tree-maximum-path-sum", "Hard"],
      ["Binary Search Tree Iterator", "binary-search-tree-iterator", "Medium"],
      ["Count Complete Tree Nodes", "count-complete-tree-nodes", "Easy"],
      ["Lowest Common Ancestor of a Binary Tree", "lowest-common-ancestor-of-a-binary-tree", "Medium"],
    ],
  ),
  cat(
    "top-binary-tree-bfs",
    "二叉树层序",
    "Binary Tree BFS",
    "队列逐层处理，用当前队列长度做一层的快照切分；锯齿层序只是多一个方向标记。",
    [
      ["Binary Tree Right Side View", "binary-tree-right-side-view", "Medium"],
      ["Average of Levels in Binary Tree", "average-of-levels-in-binary-tree", "Easy"],
      ["Binary Tree Level Order Traversal", "binary-tree-level-order-traversal", "Medium"],
      ["Binary Tree Zigzag Level Order Traversal", "binary-tree-zigzag-level-order-traversal", "Medium"],
    ],
  ),
  cat(
    "top-bst",
    "二叉搜索树",
    "Binary Search Tree",
    "中序遍历即有序序列，很多 BST 题顺着这条线就解了；验证 BST 要传递上下界，不能只比父子节点。",
    [
      ["Minimum Absolute Difference in BST", "minimum-absolute-difference-in-bst", "Easy"],
      ["Kth Smallest Element in a BST", "kth-smallest-element-in-a-bst", "Medium"],
      ["Validate Binary Search Tree", "validate-binary-search-tree", "Medium"],
    ],
  ),
  cat(
    "top-graph-general",
    "图（通用）",
    "Graph General",
    "连通域用 DFS/BFS 染色；带比值的图（Evaluate Division）把边权沿路径连乘，查询即路径乘积。",
    [
      ["Number of Islands", "number-of-islands", "Medium"],
      ["Surrounded Regions", "surrounded-regions", "Medium"],
      ["Clone Graph", "clone-graph", "Medium"],
      ["Evaluate Division", "evaluate-division", "Medium"],
      ["Course Schedule", "course-schedule", "Medium"],
      ["Course Schedule II", "course-schedule-ii", "Medium"],
    ],
  ),
  cat(
    "top-graph-bfs",
    "图 BFS",
    "Graph BFS",
    "求最少步数 / 最短变换次数（无权图）就是 BFS；关键在状态建模：节点是什么、边是什么、如何去重。",
    [
      ["Snakes and Ladders", "snakes-and-ladders", "Medium"],
      ["Minimum Genetic Mutation", "minimum-genetic-mutation", "Medium"],
      ["Word Ladder", "word-ladder", "Hard"],
    ],
  ),
  cat(
    "top-trie",
    "字典树",
    "Trie",
    "前缀相关的问题用字典树把公共前缀只存一遍；通配符搜索在 '.' 处分叉尝试所有子节点。",
    [
      ["Implement Trie (Prefix Tree)", "implement-trie-prefix-tree", "Medium"],
      ["Design Add and Search Words Data Structure", "design-add-and-search-words-data-structure", "Medium"],
      ["Word Search II", "word-search-ii", "Hard"],
    ],
  ),
  cat(
    "top-backtracking",
    "回溯",
    "Backtracking",
    "画出决策树：每层做一个选择，递归后撤销；组合与排列的区别在起始下标与 used 数组。",
    [
      ["Letter Combinations of a Phone Number", "letter-combinations-of-a-phone-number", "Medium"],
      ["Combinations", "combinations", "Medium"],
      ["Permutations", "permutations", "Medium"],
      ["Combination Sum", "combination-sum", "Medium"],
      ["N-Queens II", "n-queens-ii", "Hard"],
      ["Generate Parentheses", "generate-parentheses", "Medium"],
      ["Word Search", "word-search", "Medium"],
    ],
  ),
  cat(
    "top-divide-conquer",
    "分治",
    "Divide & Conquer",
    "把问题切成同型子问题再合并：排序链表用归并，建平衡树取中点递归；合并步骤往往是真正的难点。",
    [
      ["Convert Sorted Array to Binary Search Tree", "convert-sorted-array-to-binary-search-tree", "Easy"],
      ["Sort List", "sort-list", "Medium"],
      ["Construct Quad Tree", "construct-quad-tree", "Medium"],
      ["Merge k Sorted Lists", "merge-k-sorted-lists", "Hard"],
    ],
  ),
  cat(
    "top-kadane",
    "Kadane 算法",
    "Kadane's Algorithm",
    "最大子数组和：以 i 结尾的最大和，要么接上前面、要么从 i 重新开始；环形数组拆成「最大和」与「总数 − 最小和」两种情况。",
    [
      ["Maximum Subarray", "maximum-subarray", "Medium"],
      ["Maximum Sum Circular Subarray", "maximum-sum-circular-subarray", "Medium"],
    ],
  ),
  cat(
    "top-binary-search",
    "二分查找",
    "Binary Search",
    "先定清循环不变量与开闭区间；找峰值、找边界都是「二分答案空间」，比较 mid 与邻居决定去向。",
    [
      ["Search Insert Position", "search-insert-position", "Easy"],
      ["Search a 2D Matrix", "search-a-2d-matrix", "Medium"],
      ["Find Peak Element", "find-peak-element", "Medium"],
      ["Search in Rotated Sorted Array", "search-in-rotated-sorted-array", "Medium"],
      ["Find First and Last Position of Element in Sorted Array", "find-first-and-last-position-of-element-in-sorted-array", "Medium"],
      ["Find Minimum in Rotated Sorted Array", "find-minimum-in-rotated-sorted-array", "Medium"],
      ["Median of Two Sorted Arrays", "median-of-two-sorted-arrays", "Hard"],
    ],
  ),
  cat(
    "top-heap",
    "堆",
    "Heap",
    "Top K 与数据流中位数仍是堆的主场；IPO 是贪心 + 两个堆（可达项目按利润、未达按门槛）。",
    [
      ["Kth Largest Element in an Array", "kth-largest-element-in-an-array", "Medium"],
      ["IPO", "ipo", "Hard"],
      ["Find K Pairs with Smallest Sums", "find-k-pairs-with-smallest-sums", "Medium"],
      ["Find Median from Data Stream", "find-median-from-data-stream", "Hard"],
    ],
  ),
  cat(
    "top-bit-manipulation",
    "位运算",
    "Bit Manipulation",
    "只出现一次的数用异或；「出现三次」类要按位计数取模；区间按位与只需把右端不断抹掉低位 1。",
    [
      ["Add Binary", "add-binary", "Easy"],
      ["Reverse Bits", "reverse-bits", "Easy"],
      ["Number of 1 Bits", "number-of-1-bits", "Easy"],
      ["Single Number", "single-number", "Easy"],
      ["Single Number II", "single-number-ii", "Medium"],
      ["Bitwise AND of Numbers Range", "bitwise-and-of-numbers-range", "Medium"],
    ],
  ),
  cat(
    "top-math",
    "数学",
    "Math",
    "数学题先找规律再写代码：阶乘零的个数数因子 5，开方用二分，溢出与负数边界先想清再动手。",
    [
      ["Palindrome Number", "palindrome-number", "Easy"],
      ["Plus One", "plus-one", "Easy"],
      ["Factorial Trailing Zeroes", "factorial-trailing-zeroes", "Medium"],
      ["Sqrt(x)", "sqrtx", "Easy"],
      ["Pow(x, n)", "powx-n", "Medium"],
      ["Max Points on a Line", "max-points-on-a-line", "Hard"],
    ],
  ),
  cat(
    "top-dp-1d",
    "一维 DP",
    "1D DP",
    "先写递归 + 记忆化，再改成迭代数组；状态定义一句话说清：dp[i] 表示什么。",
    [
      ["Climbing Stairs", "climbing-stairs", "Easy"],
      ["House Robber", "house-robber", "Medium"],
      ["Word Break", "word-break", "Medium"],
      ["Coin Change", "coin-change", "Medium"],
      ["Longest Increasing Subsequence", "longest-increasing-subsequence", "Medium"],
    ],
  ),
  cat(
    "top-multidimensional-dp",
    "多维 DP",
    "Multidimensional DP",
    "状态维度跟着约束走（天数、交易次数、是否持有）；股票系列用状态机 DP 一次理清，网格路径先写转移方程。",
    [
      ["Triangle", "triangle", "Medium"],
      ["Minimum Path Sum", "minimum-path-sum", "Medium"],
      ["Unique Paths II", "unique-paths-ii", "Medium"],
      ["Longest Palindromic Substring", "longest-palindromic-substring", "Medium"],
      ["Interleaving String", "interleaving-string", "Medium"],
      ["Edit Distance", "edit-distance", "Medium"],
      ["Best Time to Buy and Sell Stock III", "best-time-to-buy-and-sell-stock-iii", "Hard"],
      ["Best Time to Buy and Sell Stock IV", "best-time-to-buy-and-sell-stock-iv", "Hard"],
      ["Maximal Square", "maximal-square", "Medium"],
    ],
  ),
];

// ---------------------------------------------------------------------------
// Derived indexes
// ---------------------------------------------------------------------------

export interface ProblemInfo extends Problem {
  shared: boolean;
  neetCategory: Category | null;
  topCategory: Category | null;
}

export const PROBLEM_INDEX: Map<string, ProblemInfo> = (() => {
  const map = new Map<string, ProblemInfo>();
  for (const c of CATEGORIES) {
    for (const p of c.problems) {
      map.set(p.slug, { ...p, shared: false, neetCategory: c, topCategory: null });
    }
  }
  for (const c of TOP_CATEGORIES) {
    for (const p of c.problems) {
      const existing = map.get(p.slug);
      if (existing) {
        existing.shared = true;
        existing.topCategory = c;
      } else {
        map.set(p.slug, { ...p, shared: false, neetCategory: null, topCategory: c });
      }
    }
  }
  return map;
})();

export const TOTAL_UNIQUE = PROBLEM_INDEX.size; // 223
export const NEET_TOTAL = CATEGORIES.reduce((n, c) => n + c.problems.length, 0); // 150
export const TOP_TOTAL = TOP_CATEGORIES.reduce((n, c) => n + c.problems.length, 0); // 150
export const SHARED_TOTAL = [...PROBLEM_INDEX.values()].filter((p) => p.shared).length; // 77

export function leetcodeUrl(slug: string): string {
  return `https://leetcode.com/problems/${slug}/`;
}

export const NEETCODE_PRACTICE_URL = "https://neetcode.io/practice";
export const NEETCODE_LIST_SOURCE_URL =
  "https://github.com/ombharatiya/faang-coding-interview-questions/blob/HEAD/NeetCode-150.md";
export const TOP_STUDYPLAN_URL = "https://leetcode.com/studyplan/top-interview-150/";
export const TOP_LIST_SOURCE_URL = "https://github.com/harshitgindra/LeetCode.TopInterview";

// ---------------------------------------------------------------------------
// The 98-day schedule.
// Phase 1 (days 1-70): NeetCode 150 in 10 weeks, per the research brief's
// week table — each category's problems are spread evenly over the total
// number of days that category gets across the phase.
// Phase 2 (days 71-98): the 73 Top-Interview-only problems, grouped by theme
// per the brief, then 2 review days and a final mock-interview day.
// ---------------------------------------------------------------------------

export interface DayPlan {
  day: number;
  week: number;
  phase: 1 | 2;
  kind: "study" | "review" | "mock";
  label: string;
  tip: string | null;
  slugs: string[];
}

interface Segment {
  week: number;
  categoryId: string | null; // null = special day (review / mock)
  kind: "study" | "review" | "mock";
  days: number;
}

const PHASE1_SEGMENTS: Segment[] = [
  { week: 1, categoryId: "arrays-hashing", kind: "study", days: 4 },
  { week: 1, categoryId: "two-pointers", kind: "study", days: 2 },
  { week: 1, categoryId: "sliding-window", kind: "study", days: 1 },
  { week: 2, categoryId: "sliding-window", kind: "study", days: 2 },
  { week: 2, categoryId: "stack", kind: "study", days: 3 },
  { week: 2, categoryId: "binary-search", kind: "study", days: 2 },
  { week: 3, categoryId: "binary-search", kind: "study", days: 1 },
  { week: 3, categoryId: "linked-list", kind: "study", days: 5 },
  { week: 3, categoryId: "trees", kind: "study", days: 1 },
  { week: 4, categoryId: "trees", kind: "study", days: 5 },
  { week: 4, categoryId: "tries", kind: "study", days: 2 },
  { week: 5, categoryId: "heap", kind: "study", days: 3 },
  { week: 5, categoryId: "backtracking", kind: "study", days: 4 },
  { week: 6, categoryId: "graphs", kind: "study", days: 5 },
  { week: 6, categoryId: "advanced-graphs", kind: "study", days: 2 },
  { week: 7, categoryId: "advanced-graphs", kind: "study", days: 1 },
  { week: 7, categoryId: "dp-1d", kind: "study", days: 5 },
  { week: 7, categoryId: "dp-2d", kind: "study", days: 1 },
  { week: 8, categoryId: "dp-2d", kind: "study", days: 4 },
  { week: 8, categoryId: "greedy", kind: "study", days: 3 },
  { week: 9, categoryId: "intervals", kind: "study", days: 3 },
  { week: 9, categoryId: "bit-manipulation", kind: "study", days: 3 },
  { week: 9, categoryId: "math-geometry", kind: "study", days: 1 },
  { week: 10, categoryId: "math-geometry", kind: "study", days: 2 },
  { week: 10, categoryId: null, kind: "review", days: 2 },
  { week: 10, categoryId: null, kind: "mock", days: 3 },
];

interface Phase2Group {
  label: string;
  categoryIds: string[];
  days: number;
}

const PHASE2_GROUPS: Phase2Group[] = [
  { label: "Array / String 新题", categoryIds: ["top-array-string"], days: 6 },
  {
    label: "双指针 · 滑动窗口 · 矩阵 · 哈希表 新题",
    categoryIds: ["top-two-pointers", "top-sliding-window", "top-matrix", "top-hashmap"],
    days: 3,
  },
  {
    label: "区间 · 栈 · 链表 新题",
    categoryIds: ["top-intervals", "top-stack", "top-linked-list"],
    days: 3,
  },
  {
    label: "二叉树（通用 · 层序 · BST）新题",
    categoryIds: ["top-binary-tree-general", "top-binary-tree-bfs", "top-bst"],
    days: 4,
  },
  {
    label: "图 · 回溯 · 分治 · Kadane 新题",
    categoryIds: ["top-graph-general", "top-graph-bfs", "top-backtracking", "top-divide-conquer", "top-kadane"],
    days: 3,
  },
  {
    label: "二分查找 · 堆 · 位运算 · 数学 新题",
    categoryIds: ["top-binary-search", "top-heap", "top-bit-manipulation", "top-math"],
    days: 4,
  },
  { label: "多维 DP 新题", categoryIds: ["top-multidimensional-dp"], days: 2 },
];

/** Split `items` into `parts` consecutive chunks, sizes differing by at most 1. */
function distribute<T>(items: T[], parts: number): T[][] {
  const chunks: T[][] = [];
  const base = Math.floor(items.length / parts);
  const extra = items.length % parts;
  let i = 0;
  for (let p = 0; p < parts; p++) {
    const size = base + (p < extra ? 1 : 0);
    chunks.push(items.slice(i, i + size));
    i += size;
  }
  return chunks;
}

function buildSchedule(): DayPlan[] {
  const days: DayPlan[] = [];
  const categoryById = new Map(
    [...CATEGORIES, ...TOP_CATEGORIES].map((c) => [c.id, c]),
  );

  // Phase 1: collect each category's day-slots in order, then hand its
  // problems out across those slots.
  const slotsByCategory = new Map<string, number[]>();
  let day = 0;
  const phase1: DayPlan[] = [];
  for (const seg of PHASE1_SEGMENTS) {
    for (let i = 0; i < seg.days; i++) {
      day += 1;
      if (seg.kind !== "study" || seg.categoryId === null) {
        phase1.push({
          day,
          week: seg.week,
          phase: 1,
          kind: seg.kind,
          label: seg.kind === "review" ? "全量复习" : "模拟面试",
          tip: null,
          slugs: [],
        });
      } else {
        const list = slotsByCategory.get(seg.categoryId) ?? [];
        list.push(phase1.length);
        slotsByCategory.set(seg.categoryId, list);
        const category = categoryById.get(seg.categoryId);
        phase1.push({
          day,
          week: seg.week,
          phase: 1,
          kind: "study",
          label: category ? `${category.nameZh} ${category.nameEn}` : "",
          tip: category?.tip ?? null,
          slugs: [],
        });
      }
    }
  }
  for (const [categoryId, slotIdxs] of slotsByCategory) {
    const category = categoryById.get(categoryId);
    if (!category) continue;
    const chunks = distribute(
      category.problems.map((p) => p.slug),
      slotIdxs.length,
    );
    slotIdxs.forEach((slotIdx, i) => {
      const entry = phase1[slotIdx];
      if (entry) entry.slugs = chunks[i] ?? [];
    });
  }
  days.push(...phase1);

  // Phase 2: only problems that are new in the Top Interview 150 track.
  const neetSlugs = new Set(
    CATEGORIES.flatMap((c) => c.problems.map((p) => p.slug)),
  );
  for (const group of PHASE2_GROUPS) {
    const fresh = group.categoryIds.flatMap((id) => {
      const category = categoryById.get(id);
      if (!category) return [];
      return category.problems
        .filter((p) => !neetSlugs.has(p.slug))
        .map((p) => p.slug);
    });
    const chunks = distribute(fresh, group.days);
    for (const chunk of chunks) {
      day += 1;
      days.push({
        day,
        week: Math.ceil(day / 7),
        phase: 2,
        kind: "study",
        label: group.label,
        tip: null,
        slugs: chunk,
      });
    }
  }
  for (const kind of ["review", "review", "mock"] as const) {
    day += 1;
    days.push({
      day,
      week: Math.ceil(day / 7),
      phase: 2,
      kind,
      label: kind === "review" ? "全量复习" : "模拟面试",
      tip: null,
      slugs: [],
    });
  }
  return days;
}

export const SCHEDULE: DayPlan[] = buildSchedule();
export const TOTAL_DAYS = SCHEDULE.length; // 98

export interface WeekSummary {
  week: number;
  phase: 1 | 2;
  text: string;
}

export const WEEKS: WeekSummary[] = [
  { week: 1, phase: 1, text: "Arrays & Hashing（4 天）+ Two Pointers（2 天）+ Sliding Window 开头（1 天）" },
  { week: 2, phase: 1, text: "Sliding Window（2 天）+ Stack（3 天）+ Binary Search 开头（2 天）" },
  { week: 3, phase: 1, text: "Binary Search（1 天）+ Linked List（5 天）+ Trees 开头（1 天）" },
  { week: 4, phase: 1, text: "Trees（5 天）+ Tries（2 天）" },
  { week: 5, phase: 1, text: "Heap / Priority Queue（3 天）+ Backtracking（4 天）" },
  { week: 6, phase: 1, text: "Graphs（5 天）+ Advanced Graphs 开头（2 天）" },
  { week: 7, phase: 1, text: "Advanced Graphs（1 天）+ 1-D DP（5 天）+ 2-D DP 开头（1 天）" },
  { week: 8, phase: 1, text: "2-D DP（4 天）+ Greedy（3 天）" },
  { week: 9, phase: 1, text: "Intervals（3 天）+ Bit Manipulation（3 天）+ Math & Geometry 开头（1 天）" },
  { week: 10, phase: 1, text: "Math & Geometry（2 天）+ 全量复习（2 天）+ 模拟面试含 AI 面试形式（3 天）" },
  { week: 11, phase: 2, text: "Array / String 新题（6 天）+ 双指针 · 滑窗 · 矩阵 · 哈希新题开头（1 天）" },
  { week: 12, phase: 2, text: "双指针等四类新题（2 天）+ 区间 · 栈 · 链表新题（3 天）+ 二叉树新题开头（2 天）" },
  { week: 13, phase: 2, text: "二叉树新题（2 天）+ 图 · 回溯 · 分治 · Kadane 新题（3 天）+ 二分 · 堆 · 位运算 · 数学新题开头（2 天）" },
  { week: 14, phase: 2, text: "二分等四类新题（2 天）+ 多维 DP 新题（2 天）+ 全量复习（2 天）+ 模拟面试（1 天）" },
];

export const DAILY_RHYTHM =
  "每天约 60–90 分钟：15 分钟看模式要点 → 每题限时 25 分钟（超时先看思路、不看代码）→ 15 分钟复盘，写下关键点和复杂度。每周最后一天复习本周错题。";

// ---------------------------------------------------------------------------
// AI interview section (2026 landscape, from the research brief §三).
// ---------------------------------------------------------------------------

export interface AiForm {
  title: string;
  body: string;
  points: string[];
}

export const AI_FORMS: AiForm[] = [
  {
    title: "AI-assisted 面试（考生用 AI）— 2026 年主流新形态",
    body: "面试时允许或要求使用 AI 助手。评分看的是你如何指挥 AI、能否发现它的错误、能否讲清楚最终代码，而不是 AI 会不会解题。",
    points: [
      "Meta：2025 年 10 月开始试点 AI-enabled coding 面试，替代 onsite 两轮 coding 中的一轮；60 分钟 CoderPad 环境，内置 AI 助手（GPT-4o mini、GPT-5、Claude Sonnet、Claude Haiku、Gemini 2.5 Pro、Llama 4 Maverick 可选）",
      "Canva：2025 年 6 月起，后端 / ML / 前端候选人可用自己带的 Copilot、Cursor、Claude",
      "DoorDash：2026 年 3 月起，60 分钟 engineering working session，用自己的机器和 IDE，agent 模式也允许",
      "Coinbase：2026 年 3 月前上线，基于真实仓库的 coding + debugging",
      "Datadog：部分岗位有指定的 AI coding 面试",
      "Google：2026 年 5 月报道在试点（初级 / 中级、部分美国团队，2026 下半年开始）",
      "Amazon：据报道面试中禁止用生成式 AI，除非明确允许",
    ],
  },
  {
    title: "AI 面试官（AI 主持面试）",
    body: "由测评厂商提供的 AI 主持面试产品，具体是否启用取决于雇主。",
    points: [
      "HackerRank 的 AI 面试官 Chakra",
      "CodeSignal 的助手 Cosmo",
    ],
  },
  {
    title: "三档政策",
    body: "同一家公司不同岗位也可能不同，面试前务必确认。",
    points: [
      "允许，并按协作过程打分",
      "允许，但考察是否过度依赖",
      "禁止 — 2026 年仍是多数公司的默认",
    ],
  },
];

export interface AiStage {
  title: string;
  body: string;
}

export const AI_STAGES: AiStage[] = [
  {
    title: "1 · 分解问题",
    body: "先不动代码、不动 AI，把问题拆解、讲清思路。这是强弱候选人差距最大的地方。",
  },
  {
    title: "2 · AI 辅助实现",
    body: "用 AI 当协作者写代码，评分看过程：怎么指挥、怎么验证、怎么修 AI 的错。2026 年 3 月的一项研究显示，AI 编码工具约 1/4 的输出有错 — 验证能力本身就是考点。",
  },
  {
    title: "3 · 答辩与复查",
    body: "逐行讲清代码，包括 AI 写的那几行：每部分是干什么的、为什么这么写、替代方案是什么。",
  },
];

export const AI_SCORING: string[] = [
  "问题分解",
  "指挥 AI 的清晰度",
  "验证与纠错",
  "代码质量",
  "沟通表达",
  "Tradeoff 讨论",
];

export interface AiExercise {
  id: number;
  title: string;
  description: string;
  goal: string;
  duration: string;
  scoring: string[];
}

export const AI_EXERCISES: AiExercise[] = [
  {
    id: 1,
    title: "调试 AI 生成的代码",
    description:
      "给你一段 AI 写好的函数，里面藏着 subtle bug（例如带 off-by-one 的二分查找，或边界条件错的滑动窗口）。在时限内找出 bug、修好，并讲清为什么错。",
    goal: "练「发现 AI 的错误」— AI 面试第二阶段的核心评分项。",
    duration: "15 分钟",
    scoring: ["能否定位 bug 而不是整段重写", "修复后是否补了边界测试", "能否讲清错误成因"],
  },
  {
    id: 2,
    title: "在陌生代码库里加功能",
    description:
      "给你一个 100 行左右的迷你代码库（例如一个只有 get / put 的简单缓存类），为它加上带 TTL 过期的 put 和按访问频率淘汰的功能，并写测试。",
    goal: "练「在真实仓库里指挥 AI」：先读懂已有代码，再让 AI 按现有风格扩展。",
    duration: "约 45 分钟",
    scoring: ["是否先读代码再动手", "给 AI 的指令是否具体", "测试是否同时覆盖新功能与旧功能"],
  },
  {
    id: 3,
    title: "先分解、再实现：限流器",
    description:
      "实现一个限流器（每用户每分钟最多 N 次请求）。要求先口述拆解（数据结构、时间窗口、并发），再动手写，AI 只用来补全。",
    goal: "练第一阶段「分解问题」— 强弱候选人差距最大的环节。",
    duration: "约 30 分钟",
    scoring: ["拆解是否覆盖数据结构 / 窗口 / 并发", "是否先讲清方案再写代码", "能否说出方案的 tradeoff"],
  },
  {
    id: 4,
    title: "审查 AI 的输出",
    description:
      "给你一段 AI 生成、看起来能跑但有问题的代码（例如声称 O(n) 实际是 O(n²)，或忽略整数溢出）。指出问题并给出修正版。",
    goal: "练「验证」：不默认 AI 是对的，用复杂度分析和边界用例核查它。",
    duration: "约 20 分钟",
    scoring: ["能否指出复杂度 / 溢出问题", "修正是否真正解决问题", "是否给出验证用例"],
  },
  {
    id: 5,
    title: "把 AI 代码改成生产质量",
    description:
      "给你一段能跑但没错误处理、没边界测试的 AI 代码，加上异常处理、边界用例和单元测试。",
    goal: "练「代码质量」：面试官看的是你对 AI 产出的把关标准。",
    duration: "约 30 分钟",
    scoring: ["异常与边界覆盖是否完整", "测试是否可运行且有断言", "代码风格是否统一"],
  },
  {
    id: 6,
    title: "60 分钟完整模拟",
    description:
      "一道 Medium 题（如 LRU Cache 或 Course Schedule）+ 两道 follow-up，全程出声讲思路、限时完成，最后 10 分钟逐行讲代码。",
    goal: "练完整三阶段流程，含第三阶段「答辩与复查」。",
    duration: "60 分钟",
    scoring: ["全程是否出声讲思路", "时间分配是否合理", "逐行讲解是否清楚"],
  },
];

export const AI_CHECKLIST: { id: number; text: string }[] = [
  { id: 101, text: "用 AI 助手练多段式题目（分解 → 实现 → 答辩全流程）" },
  { id: 102, text: "练习出声讲思路，边写边说" },
  { id: 103, text: "练习逐行讲代码，包括 AI 写的那几行" },
  { id: 104, text: "熟悉自己常用 AI 工具的快捷键和 agent 模式" },
  { id: 105, text: "面试前确认目标公司的 AI 政策（允许 / 禁止 / 指定工具）" },
];

export const AI_SOURCES: { label: string; url: string }[] = [
  { label: "bool.dev — AI-Assisted Coding Interviews", url: "https://bool.dev/blog/detail/ai-assisted-coding-interviews" },
  { label: "thita.ai — AI-Assisted Coding Interview Guide", url: "https://thita.ai/blog/interview/ai-assisted-coding-interview-guide" },
  { label: "dev.to — Technical Interviews in 2026", url: "https://dev.to/alexcloudstar/technical-interviews-in-2026-the-rules-changed-and-nobody-sent-a-memo-3ak1" },
  { label: "techinterview.org — Using AI Tools in Tech Interviews (2026 Canon)", url: "https://www.techinterview.org/post/3233474910/using-ai-tools-tech-interviews-2026-canon/" },
];
