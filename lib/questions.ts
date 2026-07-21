import type { Card } from "./types";

export const CARDS: Card[] = [
  // ─── JavaScript ───────────────────────────────
  {
    id: "js-filter-evens",
    mode: "javascript",
    topic: "filter",
    difficulty: 1,
    type: "guided",
    question: "Return a new array containing only the even numbers.",
    steps: [
      {
        kind: "choice",
        prompt: "What should the function return?",
        choices: ["Number", "String", "Array", "Object"],
        answer: "Array",
      },
      {
        kind: "choice",
        prompt: "Which pattern fits?",
        choices: ["map()", "filter()", "reduce()", "find()"],
        answer: "filter()",
      },
      {
        kind: "input",
        prompt: "Complete the template.",
        code: "arr._____(item => {\n  // keep or drop each item\n})",
        accept: ["filter"],
        placeholder: "method name",
      },
      {
        kind: "input",
        prompt: "Write only the condition that keeps a number.",
        code: "arr.filter(item => _____)",
        accept: ["item%2===0", "item%2==0"],
        placeholder: "item % 2 === 0",
      },
    ],
    solution: "arr.filter(item => item % 2 === 0)",
    explanation:
      "filter keeps items where the callback returns true. item % 2 === 0 is only true for even numbers, so only evens survive into the new array.",
  },
  {
    id: "js-map-double",
    mode: "javascript",
    topic: "map",
    difficulty: 1,
    type: "multiple-choice",
    question: "You need to double every number in an array. Which method?",
    steps: [
      {
        kind: "choice",
        prompt: "Pick the pattern.",
        choices: ["map()", "filter()", "forEach()", "find()"],
        answer: "map()",
      },
    ],
    solution: "arr.map(n => n * 2)",
    explanation:
      "Same length in, same length out, every item transformed — that's the map signal. filter changes the length; forEach returns nothing.",
  },
  {
    id: "js-reduce-sum",
    mode: "javascript",
    topic: "reduce",
    difficulty: 2,
    type: "guided",
    question: "Sum all the numbers in an array into one total.",
    steps: [
      {
        kind: "choice",
        prompt: "What should this return?",
        choices: ["Array", "Number", "Boolean", "Object"],
        answer: "Number",
      },
      {
        kind: "choice",
        prompt: "Many values in, ONE value out. Which pattern?",
        choices: ["map()", "filter()", "reduce()", "some()"],
        answer: "reduce()",
      },
      {
        kind: "input",
        prompt: "Complete the template.",
        code: "arr._____((total, item) => total + item, 0)",
        accept: ["reduce"],
        placeholder: "method name",
      },
    ],
    solution: "arr.reduce((total, item) => total + item, 0)",
    explanation:
      "reduce folds many values into one. Whenever the answer is a single value built from a whole array, reach for reduce. The 0 is the starting total.",
  },
  {
    id: "js-predict-map",
    mode: "javascript",
    topic: "map",
    difficulty: 1,
    type: "predict-output",
    question: "What does this log?",
    steps: [
      {
        kind: "choice",
        prompt: "Predict the output.",
        code: "console.log([1, 2, 3].map(n => n * 2))",
        choices: ["[2, 4, 6]", "[1, 2, 3]", "6", "undefined"],
        answer: "[2, 4, 6]",
      },
    ],
    explanation:
      "map returns a NEW array of the same length with each item transformed. The original [1, 2, 3] is untouched.",
  },
  {
    id: "js-find-first",
    mode: "javascript",
    topic: "find",
    difficulty: 1,
    type: "template",
    question: "Get the FIRST number greater than 10.",
    steps: [
      {
        kind: "input",
        prompt: "Complete the template.",
        code: "arr._____(item => item > 10)",
        accept: ["find"],
        placeholder: "method name",
      },
    ],
    solution: "arr.find(item => item > 10)",
    explanation:
      "find stops at the first match and returns the item itself — not an array. If you wanted ALL matches, that would be filter.",
  },
  {
    id: "js-bug-map-filter",
    mode: "javascript",
    topic: "filter",
    difficulty: 2,
    type: "find-bug",
    question:
      "This should return only even numbers, but it returns [false, true, false, ...]. What's the bug?",
    steps: [
      {
        kind: "choice",
        prompt: "Find the bug.",
        code: "const evens = nums.map(n => n % 2 === 0)",
        choices: [
          "map should be filter",
          "n % 2 === 0 is wrong",
          "Missing a return statement",
          "nums is undefined",
        ],
        answer: "map should be filter",
      },
    ],
    solution: "const evens = nums.filter(n => n % 2 === 0)",
    explanation:
      "map transforms each item INTO the callback's return value — here, booleans. filter uses that boolean to decide what to keep. Same callback, different job.",
  },
  {
    id: "js-some-admin",
    mode: "javascript",
    topic: "some",
    difficulty: 2,
    type: "multiple-choice",
    question: "Check whether AT LEAST ONE user is an admin.",
    steps: [
      {
        kind: "choice",
        prompt: "Pick the pattern.",
        choices: ["some()", "every()", "filter()", "map()"],
        answer: "some()",
      },
    ],
    solution: "users.some(u => u.isAdmin)",
    explanation:
      "some returns true if ANY item passes the test. every requires ALL of them. Both return a boolean, not an array.",
  },
  {
    id: "js-every-valid",
    mode: "javascript",
    topic: "every",
    difficulty: 2,
    type: "multiple-choice",
    question: "Check whether ALL form fields are filled in.",
    steps: [
      {
        kind: "choice",
        prompt: "Pick the pattern.",
        choices: ["every()", "some()", "find()", "includes()"],
        answer: "every()",
      },
    ],
    solution: "fields.every(f => f.value !== '')",
    explanation:
      "every returns true only if the test passes for every single item. One failure and the whole thing is false — perfect for validation.",
  },
  {
    id: "js-includes",
    mode: "javascript",
    topic: "includes",
    difficulty: 1,
    type: "multiple-choice",
    question: "Check whether an array contains the value 'admin'.",
    steps: [
      {
        kind: "choice",
        prompt: "Pick the pattern.",
        choices: ["includes()", "find()", "indexOf() > 0", "has()"],
        answer: "includes()",
      },
    ],
    solution: "roles.includes('admin')",
    explanation:
      "includes returns a clean boolean. indexOf() > 0 is a classic bug — it misses matches at index 0. (has() belongs to Set and Map, not arrays.)",
  },
  {
    id: "js-chain-active-names",
    mode: "javascript",
    topic: "filter + map",
    difficulty: 2,
    type: "guided",
    question: "From a list of users, get the NAMES of only the ACTIVE ones.",
    steps: [
      {
        kind: "choice",
        prompt: "What should this return?",
        choices: ["An array of strings", "A single user", "A boolean", "A number"],
        answer: "An array of strings",
      },
      {
        kind: "choice",
        prompt: "Two jobs: narrow the list, then reshape it. Which combo?",
        choices: ["filter() then map()", "map() only", "reduce() only", "find() then map()"],
        answer: "filter() then map()",
      },
      {
        kind: "input",
        prompt: "Write the condition that keeps active users.",
        code: "users.filter(u => _____).map(u => u.name)",
        accept: ["u.active", "u.active===true", "u.active==true", "u.isactive"],
        placeholder: "u.active",
      },
    ],
    solution: "users.filter(u => u.active).map(u => u.name)",
    explanation:
      "Big problems are usually two small patterns chained. filter narrows WHICH items, map reshapes WHAT each item looks like. Narrow first, transform second.",
  },
  {
    id: "js-predict-filter-empty",
    mode: "javascript",
    topic: "filter",
    difficulty: 2,
    type: "predict-output",
    question: "What does this log?",
    steps: [
      {
        kind: "choice",
        prompt: "Predict the output.",
        code: "console.log([1, 2, 3].filter(n => n > 5))",
        choices: ["[]", "undefined", "null", "[1, 2, 3]"],
        answer: "[]",
      },
    ],
    explanation:
      "filter ALWAYS returns an array — empty if nothing matches, never undefined. That's why you can safely chain .map() after it.",
  },

  // ─── React ────────────────────────────────────
  {
    id: "r-usestate-mc",
    mode: "react",
    topic: "useState",
    difficulty: 1,
    type: "multiple-choice",
    question: "Which hook stores component state?",
    steps: [
      {
        kind: "choice",
        prompt: "Pick the hook.",
        choices: ["useEffect", "useState", "useMemo", "useRef"],
        answer: "useState",
      },
    ],
    solution: "const [value, setValue] = useState(initial)",
    explanation:
      "useState is for values that change over time AND should re-render the UI when they do. That second part is the key signal.",
  },
  {
    id: "r-counter-guided",
    mode: "react",
    topic: "useState",
    difficulty: 1,
    type: "guided",
    question: "Build a counter that starts at 0.",
    steps: [
      {
        kind: "choice",
        prompt: "What do you need to store?",
        choices: [
          "A value that changes and re-renders the UI",
          "A value that never changes",
          "A reference to a DOM node",
          "A side effect",
        ],
        answer: "A value that changes and re-renders the UI",
      },
      {
        kind: "input",
        prompt: "Complete the template.",
        code: "const [count, setCount] = _____(0)",
        accept: ["usestate"],
        placeholder: "hook name",
      },
    ],
    solution: "const [count, setCount] = useState(0)",
    explanation:
      "useState returns the current value plus a setter. Calling setCount(next) re-renders the component with the new value.",
  },
  {
    id: "r-effect-mount",
    mode: "react",
    topic: "useEffect",
    difficulty: 2,
    type: "multiple-choice",
    question: "What does the empty array mean here?",
    steps: [
      {
        kind: "choice",
        prompt: "Pick the meaning.",
        code: "useEffect(() => {\n  fetchData()\n}, [])",
        choices: [
          "Run once after the first render",
          "Run on every render",
          "Run whenever fetchData changes",
          "Never run",
        ],
        answer: "Run once after the first render",
      },
    ],
    explanation:
      "The dependency array lists what re-triggers the effect. Empty means nothing ever re-triggers it, so it runs once on mount — the classic place for initial data fetching.",
  },
  {
    id: "r-usememo-mc",
    mode: "react",
    topic: "useMemo",
    difficulty: 2,
    type: "multiple-choice",
    question: "Which hook memoizes an expensive computed VALUE?",
    steps: [
      {
        kind: "choice",
        prompt: "Pick the hook.",
        choices: ["useMemo", "useState", "useRef", "useEffect"],
        answer: "useMemo",
      },
    ],
    solution: "const sorted = useMemo(() => sort(items), [items])",
    explanation:
      "useMemo caches a computed value and only recomputes when a dependency changes. It's for values; its sibling useCallback is for functions.",
  },
  {
    id: "r-deps-fill",
    mode: "react",
    topic: "useEffect",
    difficulty: 2,
    type: "fill-blank",
    question: "Re-run this effect whenever `query` changes.",
    steps: [
      {
        kind: "input",
        prompt: "Fill in the dependency array.",
        code: "useEffect(() => {\n  search(query)\n}, [_____])",
        accept: ["query"],
        placeholder: "dependency",
      },
    ],
    solution: "useEffect(() => {\n  search(query)\n}, [query])",
    explanation:
      "Dependencies are the outside values your effect reads. The effect reads query, so query goes in the array — that's what makes it re-run at the right time.",
  },
  {
    id: "r-bug-infinite",
    mode: "react",
    topic: "useState",
    difficulty: 2,
    type: "find-bug",
    question: "This component freezes the browser. Why?",
    steps: [
      {
        kind: "choice",
        prompt: "Find the bug.",
        code: "function Counter() {\n  const [n, setN] = useState(0)\n  setN(n + 1)\n  return <p>{n}</p>\n}",
        choices: [
          "setN during render causes an infinite loop",
          "useState can't start at 0",
          "n is not defined",
          "Missing an import",
        ],
        answer: "setN during render causes an infinite loop",
      },
    ],
    explanation:
      "Setting state triggers a re-render, which runs setN again, which re-renders again... forever. State updates belong in event handlers or effects, never the render body.",
  },
  {
    id: "r-useref-mc",
    mode: "react",
    topic: "useRef",
    difficulty: 2,
    type: "multiple-choice",
    question: "Which hook holds a value across renders WITHOUT causing re-renders?",
    steps: [
      {
        kind: "choice",
        prompt: "Pick the hook.",
        choices: ["useRef", "useState", "useMemo", "useEffect"],
        answer: "useRef",
      },
    ],
    solution: "const timerId = useRef(null)",
    explanation:
      "A ref is a mutable box: changing .current never re-renders. Use it for timer IDs, DOM nodes, or any value the UI doesn't need to react to.",
  },
  {
    id: "r-usecallback-mc",
    mode: "react",
    topic: "useCallback",
    difficulty: 3,
    type: "multiple-choice",
    question: "Which hook memoizes a FUNCTION so its identity stays stable between renders?",
    steps: [
      {
        kind: "choice",
        prompt: "Pick the hook.",
        choices: ["useCallback", "useMemo", "useState", "useRef"],
        answer: "useCallback",
      },
    ],
    solution: "const onSave = useCallback(() => save(id), [id])",
    explanation:
      "useCallback is useMemo for functions. Handy when passing callbacks to memoized children that would otherwise re-render every time.",
  },
  {
    id: "r-predict-effect-once",
    mode: "react",
    topic: "useEffect",
    difficulty: 2,
    type: "predict-output",
    question: "In production, how many times does this log 'mounted'?",
    steps: [
      {
        kind: "choice",
        prompt: "Predict it.",
        code: "useEffect(() => {\n  console.log('mounted')\n}, [])",
        choices: ["Once", "Every render", "Twice", "Never"],
        answer: "Once",
      },
    ],
    explanation:
      "Empty deps = runs once on mount. (Heads up: in development, React StrictMode intentionally runs effects twice to surface bugs — in production it's once.)",
  },
];