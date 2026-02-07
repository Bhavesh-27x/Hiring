export type JobRole =
  | "frontend-html"
  | "frontend-react"
  | "backend-python"
  | "backend-node";

export const JOB_ROLES: { value: JobRole; label: string }[] = [
  { value: "frontend-html", label: "Frontend Developer (HTML, CSS, JS)" },
  { value: "frontend-react", label: "Frontend Developer (React)" },
  { value: "backend-python", label: "Backend Developer (Python)" },
  { value: "backend-node", label: "Backend Developer (Node.js)" },
];

export const SKILLS_BY_ROLE: Record<JobRole, string[]> = {
  "frontend-html": [
    "HTML5 Semantics",
    "CSS Flexbox & Grid",
    "JavaScript ES6+",
    "Responsive Design",
    "DOM Manipulation",
    "CSS Animations",
    "Web Accessibility",
    "REST API Consumption",
    "Version Control (Git)",
    "Browser DevTools",
  ],
  "frontend-react": [
    "React Components & JSX",
    "React Hooks",
    "State Management",
    "React Router",
    "TypeScript",
    "CSS-in-JS / Tailwind",
    "REST API Integration",
    "Testing (Jest/RTL)",
    "Build Tools (Vite/Webpack)",
    "Performance Optimization",
  ],
  "backend-python": [
    "Python Core",
    "Django / Flask",
    "REST API Design",
    "SQL & Databases",
    "ORM (SQLAlchemy/Django ORM)",
    "Authentication & Auth",
    "Unit Testing",
    "Docker Basics",
    "Version Control (Git)",
    "Error Handling & Logging",
  ],
  "backend-node": [
    "Node.js Core",
    "Express.js",
    "REST API Design",
    "MongoDB / PostgreSQL",
    "Authentication (JWT)",
    "Middleware Patterns",
    "Async Programming",
    "Testing (Mocha/Jest)",
    "Docker Basics",
    "Version Control (Git)",
  ],
};

/* ─── Utilities ─── */

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function selectRandom<T>(pool: T[], count: number): T[] {
  return shuffleArray(pool).slice(0, Math.min(count, pool.length));
}

export function getShuffledSkills(role: JobRole): string[] {
  return shuffleArray(SKILLS_BY_ROLE[role]);
}

/* ─── Technical Questions ─── */

export interface TechQuestion {
  id: string;
  question: string;
  type: "mcq" | "short";
  options?: string[];
  correctAnswer: string;
}

export const TECH_QUESTION_POOL: Record<JobRole, TechQuestion[]> = {
  "frontend-html": [
    {
      id: "fh1",
      question: "What does the 'defer' attribute do on a <script> tag?",
      type: "mcq",
      options: [
        "Downloads and executes the script immediately",
        "Downloads during parsing and executes after HTML is fully parsed",
        "Prevents the script from executing",
        "Loads the script asynchronously and executes immediately",
      ],
      correctAnswer: "Downloads during parsing and executes after HTML is fully parsed",
    },
    {
      id: "fh2",
      question: "Which CSS property is used to create a flexible box layout?",
      type: "mcq",
      options: ["display: block", "display: flex", "display: inline", "display: table"],
      correctAnswer: "display: flex",
    },
    {
      id: "fh3",
      question: "What is the difference between '==' and '===' in JavaScript?",
      type: "short",
      correctAnswer: "type coercion",
    },
    {
      id: "fh4",
      question: "Which HTML element is used for the main navigation of a page?",
      type: "mcq",
      options: ["<div>", "<nav>", "<header>", "<section>"],
      correctAnswer: "<nav>",
    },
    {
      id: "fh5",
      question: "What does 'event.preventDefault()' do?",
      type: "mcq",
      options: [
        "Stops event propagation",
        "Prevents the default browser action for the event",
        "Removes the event listener",
        "Triggers the event again",
      ],
      correctAnswer: "Prevents the default browser action for the event",
    },
    {
      id: "fh6",
      question: "What is the purpose of the 'alt' attribute on <img> tags?",
      type: "mcq",
      options: [
        "Adds a tooltip on hover",
        "Provides alternative text for screen readers and when the image fails to load",
        "Sets the image caption",
        "Defines the image source fallback",
      ],
      correctAnswer: "Provides alternative text for screen readers and when the image fails to load",
    },
    {
      id: "fh7",
      question: "What does 'box-sizing: border-box' do in CSS?",
      type: "short",
      correctAnswer: "padding border width",
    },
    {
      id: "fh8",
      question: "Which HTTP status code indicates a resource was not found?",
      type: "mcq",
      options: ["200", "301", "404", "500"],
      correctAnswer: "404",
    },
    {
      id: "fh9",
      question: "What is the purpose of localStorage in web applications?",
      type: "mcq",
      options: [
        "To store data on the server",
        "To store key-value pairs persistently in the browser",
        "To cache images and scripts",
        "To manage user sessions on the server",
      ],
      correctAnswer: "To store key-value pairs persistently in the browser",
    },
    {
      id: "fh10",
      question: "What is event delegation in JavaScript?",
      type: "short",
      correctAnswer: "parent listener",
    },
  ],
  "frontend-react": [
    {
      id: "fr1",
      question: "What hook is used to perform side effects in a functional component?",
      type: "mcq",
      options: ["useState", "useEffect", "useContext", "useMemo"],
      correctAnswer: "useEffect",
    },
    {
      id: "fr2",
      question: "What is the purpose of the 'key' prop in React lists?",
      type: "short",
      correctAnswer: "unique identification",
    },
    {
      id: "fr3",
      question: "Which hook would you use to memoize an expensive computation?",
      type: "mcq",
      options: ["useCallback", "useMemo", "useRef", "useReducer"],
      correctAnswer: "useMemo",
    },
    {
      id: "fr4",
      question: "What is the virtual DOM in React?",
      type: "mcq",
      options: [
        "A direct copy of the browser DOM",
        "A lightweight in-memory representation of the real DOM",
        "A server-side rendering technique",
        "A CSS optimization layer",
      ],
      correctAnswer: "A lightweight in-memory representation of the real DOM",
    },
    {
      id: "fr5",
      question: "How do you pass data from parent to child component?",
      type: "mcq",
      options: ["Using state", "Using props", "Using context only", "Using refs"],
      correctAnswer: "Using props",
    },
    {
      id: "fr6",
      question: "What is the purpose of React.Fragment?",
      type: "mcq",
      options: [
        "To add styling to components",
        "To group elements without adding an extra DOM node",
        "To create a new component",
        "To handle errors in components",
      ],
      correctAnswer: "To group elements without adding an extra DOM node",
    },
    {
      id: "fr7",
      question: "What is the difference between controlled and uncontrolled components?",
      type: "short",
      correctAnswer: "state controlled",
    },
    {
      id: "fr8",
      question: "Which hook is used to access context values in a component?",
      type: "mcq",
      options: ["useRef", "useContext", "useReducer", "useLayoutEffect"],
      correctAnswer: "useContext",
    },
    {
      id: "fr9",
      question: "What does React.memo do?",
      type: "mcq",
      options: [
        "Memoizes a function",
        "Prevents unnecessary re-renders by memoizing the component",
        "Stores data in localStorage",
        "Creates a new ref object",
      ],
      correctAnswer: "Prevents unnecessary re-renders by memoizing the component",
    },
    {
      id: "fr10",
      question: "What is prop drilling and how can you avoid it?",
      type: "short",
      correctAnswer: "context provider",
    },
  ],
  "backend-python": [
    {
      id: "bp1",
      question: "What is the difference between a list and a tuple in Python?",
      type: "short",
      correctAnswer: "mutable immutable",
    },
    {
      id: "bp2",
      question: "Which Python web framework follows the 'batteries-included' philosophy?",
      type: "mcq",
      options: ["Flask", "FastAPI", "Django", "Bottle"],
      correctAnswer: "Django",
    },
    {
      id: "bp3",
      question: "What does the 'with' statement do in Python?",
      type: "mcq",
      options: [
        "Creates a loop",
        "Handles context management and resource cleanup",
        "Defines a new class",
        "Imports a module",
      ],
      correctAnswer: "Handles context management and resource cleanup",
    },
    {
      id: "bp4",
      question: "What is a decorator in Python?",
      type: "mcq",
      options: [
        "A design pattern for UI",
        "A function that modifies the behavior of another function",
        "A type of variable",
        "A CSS styling tool",
      ],
      correctAnswer: "A function that modifies the behavior of another function",
    },
    {
      id: "bp5",
      question: "Which HTTP method is used to update a resource in a REST API?",
      type: "mcq",
      options: ["GET", "POST", "PUT", "DELETE"],
      correctAnswer: "PUT",
    },
    {
      id: "bp6",
      question: "What is the difference between a shallow copy and a deep copy?",
      type: "short",
      correctAnswer: "nested references",
    },
    {
      id: "bp7",
      question: "What is a virtual environment in Python?",
      type: "mcq",
      options: [
        "A cloud-based development environment",
        "An isolated environment for managing project-specific dependencies",
        "A Docker container for Python",
        "A testing sandbox",
      ],
      correctAnswer: "An isolated environment for managing project-specific dependencies",
    },
    {
      id: "bp8",
      question: "Which HTTP status code indicates successful resource creation?",
      type: "mcq",
      options: ["200", "201", "204", "301"],
      correctAnswer: "201",
    },
    {
      id: "bp9",
      question: "What is the Global Interpreter Lock (GIL) in Python?",
      type: "mcq",
      options: [
        "A security feature for encryption",
        "A mutex that allows only one thread to execute Python bytecode at a time",
        "A package management tool",
        "A database locking mechanism",
      ],
      correctAnswer: "A mutex that allows only one thread to execute Python bytecode at a time",
    },
    {
      id: "bp10",
      question: "What is the purpose of __init__.py in Python packages?",
      type: "short",
      correctAnswer: "package initializer",
    },
  ],
  "backend-node": [
    {
      id: "bn1",
      question: "What is the event loop in Node.js?",
      type: "short",
      correctAnswer: "asynchronous non-blocking",
    },
    {
      id: "bn2",
      question: "Which module is used to create an HTTP server in Node.js?",
      type: "mcq",
      options: ["fs", "path", "http", "url"],
      correctAnswer: "http",
    },
    {
      id: "bn3",
      question: "What middleware function parses incoming JSON payloads in Express?",
      type: "mcq",
      options: [
        "express.static()",
        "express.json()",
        "express.urlencoded()",
        "express.raw()",
      ],
      correctAnswer: "express.json()",
    },
    {
      id: "bn4",
      question: "What does 'npm init' do?",
      type: "mcq",
      options: [
        "Installs all dependencies",
        "Creates a package.json file",
        "Starts the application",
        "Runs the test suite",
      ],
      correctAnswer: "Creates a package.json file",
    },
    {
      id: "bn5",
      question: "How does JWT authentication work?",
      type: "mcq",
      options: [
        "Stores session data on the server",
        "Uses encrypted tokens sent with each request",
        "Requires a database lookup for every request",
        "Uses cookies only",
      ],
      correctAnswer: "Uses encrypted tokens sent with each request",
    },
    {
      id: "bn6",
      question: "What is the difference between require() and import in Node.js?",
      type: "short",
      correctAnswer: "commonjs esmodule",
    },
    {
      id: "bn7",
      question: "Which database is commonly used with Node.js for document storage?",
      type: "mcq",
      options: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
      correctAnswer: "MongoDB",
    },
    {
      id: "bn8",
      question: "What is the purpose of process.env in Node.js?",
      type: "mcq",
      options: [
        "To access command-line arguments",
        "To access environment variables",
        "To manage file system paths",
        "To control the event loop",
      ],
      correctAnswer: "To access environment variables",
    },
    {
      id: "bn9",
      question: "What is callback hell and how do you avoid it?",
      type: "short",
      correctAnswer: "promises async await",
    },
    {
      id: "bn10",
      question: "What does the 'next()' function do in Express middleware?",
      type: "mcq",
      options: [
        "Sends a response to the client",
        "Passes control to the next middleware function",
        "Restarts the server",
        "Closes the database connection",
      ],
      correctAnswer: "Passes control to the next middleware function",
    },
  ],
};

export function getSessionTechQuestions(role: JobRole, count: number = 5): TechQuestion[] {
  return selectRandom(TECH_QUESTION_POOL[role], count);
}

export function getTechQuestionsByIds(role: JobRole, ids: string[]): TechQuestion[] {
  return ids
    .map((id) => TECH_QUESTION_POOL[role].find((q) => q.id === id))
    .filter((q): q is TechQuestion => q !== undefined);
}

/* ─── Scenario Questions ─── */

export interface ScenarioQuestion {
  id: string;
  question: string;
}

export const SCENARIO_QUESTION_POOL: ScenarioQuestion[] = [
  {
    id: "s1",
    question:
      "Your teammate consistently misses deadlines on a shared project. How would you handle this situation?",
  },
  {
    id: "s2",
    question:
      "A critical bug is discovered just 2 hours before a production deployment. What steps would you take?",
  },
  {
    id: "s3",
    question:
      "You disagree with a technical decision made by a senior engineer. How do you approach this?",
  },
  {
    id: "s4",
    question:
      "You're asked to learn a completely new technology in a week for a project. How do you proceed?",
  },
  {
    id: "s5",
    question:
      "You receive conflicting requirements from two stakeholders. How would you resolve this?",
  },
  {
    id: "s6",
    question:
      "A new team member is struggling to onboard and is falling behind. What would you do to help?",
  },
  {
    id: "s7",
    question:
      "You realize you introduced a bug that went to production undetected for a week. How do you handle this?",
  },
  {
    id: "s8",
    question:
      "You're overloaded with tasks and can't meet all deadlines. How do you manage the situation?",
  },
];

export function getSessionScenarioQuestions(count: number = 3): ScenarioQuestion[] {
  return selectRandom(SCENARIO_QUESTION_POOL, count);
}

export function getScenarioQuestionsByIds(ids: string[]): ScenarioQuestion[] {
  return ids
    .map((id) => SCENARIO_QUESTION_POOL.find((q) => q.id === id))
    .filter((q): q is ScenarioQuestion => q !== undefined);
}
