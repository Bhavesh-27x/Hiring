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

export interface TechQuestion {
  id: string;
  question: string;
  type: "mcq" | "short";
  options?: string[];
  correctAnswer: string;
}

export const TECH_QUESTIONS: Record<JobRole, TechQuestion[]> = {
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
  ],
};

export interface ScenarioQuestion {
  id: string;
  question: string;
  keywords: string[];
}

export const SCENARIO_QUESTIONS: ScenarioQuestion[] = [
  {
    id: "s1",
    question:
      "Your teammate consistently misses deadlines on a shared project. How would you handle this situation?",
    keywords: ["communication", "teamwork", "responsibility", "planning", "collaboration", "support", "discuss", "understand", "help"],
  },
  {
    id: "s2",
    question:
      "A critical bug is discovered just 2 hours before a production deployment. What steps would you take?",
    keywords: ["problem-solving", "ownership", "responsibility", "planning", "communication", "prioritize", "debug", "team", "escalate"],
  },
  {
    id: "s3",
    question:
      "You disagree with a technical decision made by a senior engineer. How do you approach this?",
    keywords: ["communication", "collaboration", "respect", "teamwork", "reasoning", "data", "evidence", "discuss", "constructive"],
  },
  {
    id: "s4",
    question:
      "You're asked to learn a completely new technology in a week for a project. How do you proceed?",
    keywords: ["planning", "ownership", "problem-solving", "learning", "resourceful", "documentation", "practice", "organize", "focus"],
  },
];
