import type { Roadmap } from "@/lib/learning/types";
export const roadmaps: Roadmap[] = [
  {
    slug: "dsa-foundations",
    title: "DSA foundations",
    summary:
      "Build a strong base, one data structure and one clear explanation at a time.",
    track: "dsa",
    level: "beginner",
    prerequisites: [],
    milestones: [
      {
        id: "dsa-foundations-language",
        title: "Choose your language",
        goal: "Write small programs using variables, conditions, loops and functions.",
        resourceIds: ["cs50-python", "cs50"],
        checklist: [
          "Write a function that processes a list of numbers.",
          "Explain its inputs, output and edge cases.",
        ],
      },
      {
        id: "dsa-foundations-complexity",
        title: "Think about complexity",
        goal: "Compare time and space costs before choosing an approach.",
        resourceIds: ["gfg-dsa"],
        checklist: [
          "Describe linear and quadratic work using a small example.",
          "Identify the extra memory used by your solution.",
        ],
      },
      {
        id: "dsa-foundations-arrays",
        title: "Start with arrays",
        goal: "Practice traversal, indexing and simple array or string transformations.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Solve and explain three array or string problems.",
          "Test empty inputs, repeated values and boundary indexes.",
        ],
      },
      {
        id: "dsa-foundations-search-sort",
        title: "Search and sort with intent",
        goal: "Understand sorted inputs, binary search and basic sorting tradeoffs.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Implement binary search with a clear interval invariant.",
          "Compare two sorting approaches on the same input.",
        ],
      },
      {
        id: "dsa-foundations-hashing",
        title: "Make lookups work for you",
        goal: "Use a map or set to count values and avoid repeated searches.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Solve a frequency-counting or pair-lookup problem.",
          "Explain the memory tradeoff of your lookup structure.",
        ],
      },
      {
        id: "dsa-foundations-linked-lists",
        title: "Follow the pointers",
        goal: "Understand linked-list traversal, insertion and reversal.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Draw the pointer changes for reversing a short list.",
          "Test a one-node list and an empty list.",
        ],
      },
      {
        id: "dsa-foundations-stacks-queues",
        title: "Use the right order",
        goal: "Apply last-in-first-out and first-in-first-out reasoning.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Solve one stack and one queue exercise.",
          "Explain why the processing order matches the problem.",
        ],
      },
      {
        id: "dsa-foundations-trees",
        title: "Explore trees",
        goal: "Recognize tree structure and practice depth-first and breadth-first traversal.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Write and trace a traversal on a small tree.",
          "Explain the recursion or queue memory cost.",
        ],
      },
      {
        id: "dsa-foundations-graphs",
        title: "Connect the ideas",
        goal: "Represent a graph and use a visited set in basic traversal.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Implement a graph traversal with cycle protection.",
          "Test disconnected nodes and repeated edges.",
        ],
      },
      {
        id: "dsa-foundations-review",
        title: "Reflect and practice",
        goal: "Review your approaches and build a small, repeatable practice routine.",
        resourceIds: ["gfg-practice"],
        checklist: [
          "Re-solve two earlier problems without reading the solution.",
          "Write one lesson learned and choose your next topic.",
        ],
      },
    ],
  },
  {
    slug: "dsa-interview",
    title: "DSA interview patterns",
    summary:
      "Recognize useful patterns and communicate the reasoning behind your solutions.",
    track: "dsa",
    level: "intermediate",
    prerequisites: ["Comfort with arrays, maps, recursion and complexity"],
    milestones: [
      {
        id: "dsa-interview-review",
        title: "Revisit the foundations",
        goal: "Check that your basic structures and complexity explanations are reliable.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Explain a previous solution from constraints to complexity.",
          "Identify one gap to revisit before moving on.",
        ],
      },
      {
        id: "dsa-interview-two-pointers",
        title: "Two pointers",
        goal: "Maintain a clear relationship between two positions in a sequence.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Solve a two-pointer problem and state its invariant.",
          "Test duplicate values and crossing-pointer boundaries.",
        ],
      },
      {
        id: "dsa-interview-sliding-window",
        title: "Sliding windows",
        goal: "Track a contiguous range while adding and removing its state correctly.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Solve one fixed-window and one variable-window exercise.",
          "Explain when the window expands and when it shrinks.",
        ],
      },
      {
        id: "dsa-interview-binary-search",
        title: "Binary search patterns",
        goal: "Use a monotonic condition to search values or an answer space.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Write the monotonic condition before coding.",
          "Test the smallest feasible answer and no-answer case.",
        ],
      },
      {
        id: "dsa-interview-backtracking",
        title: "Recursion and backtracking",
        goal: "Explore choices while restoring state between branches.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Trace a small decision tree.",
          "Check that your code undoes state changes correctly.",
        ],
      },
      {
        id: "dsa-interview-trees",
        title: "Trees and search trees",
        goal: "Combine traversal, structural reasoning and ordering properties.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Solve a tree-path or search-tree problem.",
          "Test an unbalanced tree and missing values.",
        ],
      },
      {
        id: "dsa-interview-heaps",
        title: "Prioritize with heaps",
        goal: "Use a priority structure when only the next best item matters.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Solve a top-k or merge exercise.",
          "Explain heap size and operation complexity.",
        ],
      },
      {
        id: "dsa-interview-graphs",
        title: "Graph patterns",
        goal: "Choose traversal or shortest-path reasoning from the graph constraints.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Solve a reachability or shortest-path problem.",
          "Explain assumptions about edge weights and connectivity.",
        ],
      },
      {
        id: "dsa-interview-greedy",
        title: "Justify a greedy choice",
        goal: "Check whether a local decision can be shown to preserve an optimal outcome.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "State why your chosen step is safe.",
          "Try to construct a counterexample before coding.",
        ],
      },
      {
        id: "dsa-interview-dynamic-programming",
        title: "Dynamic programming and review",
        goal: "Define states, transitions and base cases, then practice explaining a mixed problem.",
        resourceIds: ["gfg-dsa", "gfg-practice"],
        checklist: [
          "Solve a small dynamic-programming problem with clear state definitions.",
          "Complete a mixed practice session and review the tradeoffs.",
        ],
      },
    ],
  },
  {
    slug: "web-foundations",
    title: "Web foundations",
    summary:
      "Learn the platform and ship a responsive, accessible project you can share.",
    track: "development",
    level: "beginner",
    prerequisites: [],
    milestones: [
      {
        id: "web-foundations-html",
        title: "Structure with semantic HTML",
        goal: "Create a meaningful page structure before focusing on appearance.",
        resourceIds: ["mdn"],
        checklist: [
          "Build an event page with headings, sections and useful links.",
          "Give every form control an accessible label.",
        ],
      },
      {
        id: "web-foundations-css",
        title: "Lay out your ideas",
        goal: "Use the box model, spacing and modern layout tools deliberately.",
        resourceIds: ["mdn"],
        checklist: [
          "Create a card grid using Grid or Flexbox.",
          "Check spacing without relying on fixed-position content.",
        ],
      },
      {
        id: "web-foundations-responsive",
        title: "Design for smaller screens",
        goal: "Make the page usable on narrow viewports and with larger text.",
        resourceIds: ["mdn"],
        checklist: [
          "Check the page at 360px and 1440px widths.",
          "Verify that 200% text zoom does not hide actions.",
        ],
      },
      {
        id: "web-foundations-accessibility",
        title: "Make the basics accessible",
        goal: "Use keyboard navigation, readable contrast and appropriate semantics.",
        resourceIds: ["mdn"],
        checklist: [
          "Complete the main flow using only the keyboard.",
          "Check focus styles, image alternatives and contrast.",
        ],
      },
      {
        id: "web-foundations-javascript",
        title: "Learn JavaScript fundamentals",
        goal: "Work with values, functions, arrays and objects in small programs.",
        resourceIds: ["mdn"],
        checklist: [
          "Transform an array of event objects.",
          "Explain the difference between a value and a reference.",
        ],
      },
      {
        id: "web-foundations-dom",
        title: "Connect interface and behavior",
        goal: "Update the DOM in response to meaningful user actions.",
        resourceIds: ["mdn"],
        checklist: [
          "Build a filter or a labeled interactive form.",
          "Handle empty results and validation errors clearly.",
        ],
      },
      {
        id: "web-foundations-async",
        title: "Handle asynchronous data",
        goal: "Use fetch and promises with clear loading and error states.",
        resourceIds: ["mdn"],
        checklist: [
          "Load a small public dataset without blocking the page.",
          "Keep the interface useful when the request fails.",
        ],
      },
      {
        id: "web-foundations-git",
        title: "Keep a useful history",
        goal: "Record your work and practice a branch-based workflow.",
        resourceIds: ["git-book"],
        checklist: [
          "Create meaningful commits and inspect a diff.",
          "Merge a small feature branch without losing changes.",
        ],
      },
      {
        id: "web-foundations-deploy",
        title: "Publish your campus page",
        goal: "Prepare and deploy a small static project with working navigation.",
        resourceIds: ["mdn", "git-book"],
        checklist: [
          "Verify all links and assets on the hosted version.",
          "Check the main mobile and desktop flows after deployment.",
        ],
      },
      {
        id: "web-foundations-reflect",
        title: "Review what you shipped",
        goal: "Collect concrete observations and choose one focused improvement.",
        resourceIds: ["mdn"],
        checklist: [
          "Ask someone to complete the page’s main task.",
          "Write down a usability fix and implement it.",
        ],
      },
    ],
  },
  {
    slug: "react-projects",
    title: "React projects",
    summary: "Move from reusable components to a tested, deployed application.",
    track: "development",
    level: "intermediate",
    prerequisites: ["JavaScript, HTML and CSS fundamentals"],
    milestones: [
      {
        id: "react-projects-javascript",
        title: "Check your JavaScript base",
        goal: "Review the language tools needed for clear component code.",
        resourceIds: ["mdn"],
        checklist: [
          "Use array mapping and object updates without mutation.",
          "Explain async request handling in your own words.",
        ],
      },
      {
        id: "react-projects-components",
        title: "Think in components",
        goal: "Split a screen into meaningful components with explicit props.",
        resourceIds: ["react"],
        checklist: [
          "Build a reusable event card component.",
          "Keep state out of components that only display props.",
        ],
      },
      {
        id: "react-projects-state",
        title: "Use state and events",
        goal: "Model the smallest state that makes an interaction work.",
        resourceIds: ["react"],
        checklist: [
          "Implement a controlled filter or selection.",
          "Avoid storing values that can be derived from other state.",
        ],
      },
      {
        id: "react-projects-forms",
        title: "Build helpful forms",
        goal: "Keep inputs labeled and show useful validation and submission feedback.",
        resourceIds: ["react", "mdn"],
        checklist: [
          "Handle an invalid submission accessibly.",
          "Prevent accidental duplicate submissions.",
        ],
      },
      {
        id: "react-projects-data",
        title: "Load data thoughtfully",
        goal: "Handle effects, loading, errors and stale responses deliberately.",
        resourceIds: ["react", "fullstackopen"],
        checklist: [
          "Keep last useful content visible during a retry.",
          "Avoid applying a stale response after the selection changes.",
        ],
      },
      {
        id: "react-projects-routing",
        title: "Connect the screens",
        goal: "Give meaningful pages stable URLs and clear navigation.",
        resourceIds: ["fullstackopen"],
        checklist: [
          "Create list and detail views with useful URLs.",
          "Check browser Back and a direct detail-page visit.",
        ],
      },
      {
        id: "react-projects-testing",
        title: "Test the important behavior",
        goal: "Verify the user’s main task and basic keyboard accessibility.",
        resourceIds: ["fullstackopen", "mdn"],
        checklist: [
          "Write a regression test for a real interaction.",
          "Complete the flow with keyboard and enlarged text.",
        ],
      },
      {
        id: "react-projects-project",
        title: "Build the campus event app",
        goal: "Bring components, navigation and data states together in a focused project.",
        resourceIds: ["react", "fullstackopen"],
        checklist: [
          "Show an event list and a useful detail view.",
          "Include honest empty and unavailable states.",
        ],
      },
      {
        id: "react-projects-deploy",
        title: "Ship and verify",
        goal: "Deploy the application and test the actual hosted experience.",
        resourceIds: ["fullstackopen", "git-book"],
        checklist: [
          "Check links, refreshes and assets on the deployed site.",
          "Document configuration without exposing secrets.",
        ],
      },
      {
        id: "react-projects-reflect",
        title: "Refine what matters",
        goal: "Review feedback and improve one user-facing behavior at a time.",
        resourceIds: ["react", "mdn"],
        checklist: [
          "Record what a user found confusing.",
          "Make one focused improvement and verify it.",
        ],
      },
    ],
  },
];
