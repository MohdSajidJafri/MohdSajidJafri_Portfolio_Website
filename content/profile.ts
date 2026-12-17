import { existsSync } from "node:fs";
import { join } from "node:path";

export type Picture = { src: string; width: number; height: number; alt: string; caption?: string };

const cv = "/resume/public-cv.pdf";

export const profile = {
  name: "Mohd Sajid Jafri",
  role: "Full-stack developer",
  city: "Lucknow",
  state: "Uttar Pradesh",
  country: "India",
  timezone: "Asia/Kolkata",
  email: "sajidjafri86@gmail.com",
  links: {
    GitHub: "https://github.com/MohdSajidJafri",
    LinkedIn: "https://linkedin.com/in/mohdsajidjafri/",
    Codolio: "https://codolio.com/profile/sajidjafri86",
  },
  resume: process.env.PUBLIC_RESUME !== "false" && existsSync(join(process.cwd(), "public", cv)) ? cv : null,
  portrait: null as Picture | null,
  headline: "Behind simplicity lies engineering.",
  intro: "I build intelligent systems that make complex things feel effortless.",
  principles: [
    { title: "Curiosity", phrase: "Question the obvious." },
    { title: "Clarity", phrase: "Understand before building." },
    { title: "Architecture", phrase: "Give complexity structure." },
    { title: "Engineering", phrase: "Turn intent into systems." },
    { title: "Precision", phrase: "Refine what others overlook." },
    { title: "Impact", phrase: "Make the work matter." },
  ],
  about: [
    "As a full-stack developer, I think about where complexity belongs. A shortcut in the code can mean an extra step for every user. A small change to how a system organizes information can make an entire screen unnecessary.",
    "I bring the same care to the experience of maintaining software. Someone returning to the code months later should be able to understand why a decision was made and what would change if they revisited it.",
  ],
};

export const education = [{
  school: "Integral University, Lucknow",
  degree: "Bachelor of Technology in Computer Science",
  dates: "August 2023 – ongoing",
  grade: "9.1 CGPA",
}, {
  school: "Boys' High School & College, Allahabad",
  results: [
    { level: "Class XII", year: 2023, percentage: 81 },
    { level: "Class X", year: 2021, percentage: 84 },
  ],
  estimateDivisor: 9.5,
}];

export type Comparison = {
  corpus: string;
  inputs: [string, string];
  representations: [string, string];
  classifier: string;
  metrics: [string, string][];
};

type Experience = {
  id: string;
  role: string;
  institution: string;
  dates: string;
  location?: string;
  field?: string;
} & (
  | { kind: "development"; work: [string, string][] }
  | { kind: "research"; question: string; overview: string; method: Comparison; details: string; explanation: string }
);

export const experience: Experience[] = [{
  id: "excelr",
  kind: "development",
  role: "Full Stack Java Development Intern",
  institution: "ExcelR",
  dates: "July – December 2026",
  work: [
    ["Backend", "I worked on Java web applications using Core Java, Spring Boot microservices and REST APIs."],
    ["Frontend", "I built responsive interfaces with ReactJS and Tailwind CSS and connected them to enterprise backend services."],
    ["Quality", "I contributed to database optimization, tested APIs with Postman and participated in CI/CD code reviews."],
  ],
}, {
  id: "amu",
  kind: "research",
  role: "Research Intern",
  field: "Natural Language Processing & Machine Learning",
  institution: "Aligarh Muslim University",
  location: "Aligarh, Uttar Pradesh",
  dates: "June – July 2025",
  question: "Does cleaning up a message change how well a classifier can spot spam?",
  overview: "At AMU, I compared different ways to prepare text and turn it into numbers a support vector machine could use. I ran the comparison on a corpus of about 83,000 records.",
  method: {
    corpus: "≈83,000 text records",
    inputs: ["Raw text", "Preprocessed text"],
    representations: ["TF-IDF", "BERT"],
    classifier: "Support vector classifier",
    metrics: [
      ["Precision", "Of the messages flagged as spam, how many really were spam?"],
      ["Recall", "Of all the spam messages, how many did the classifier catch?"],
    ],
  },
  details: "I compared TF-IDF + SVC and BERT + SVC on raw and preprocessed text, experimenting with RBF, sigmoid and polynomial kernels and varying C and gamma.",
  explanation: "TF-IDF weights words by how often they appear in a message and how rare they are across the corpus. BERT represents words in the context of the surrounding text.",
}];

export const achievements = [
  { headline: "National semi-finalist", name: "Flipkart GRID 8.0",
    detail: "Among approximately the top 2,000 participants from over 160,000 registrations." },
  { headline: "Qualified for Round 1", name: "Google Big Code",
    detail: "I was one of 15,000 participants selected nationwide." },
  { headline: "1,000+ problems", name: "Competitive programming",
    detail: "Solved across programming platforms. My peak ratings were 1617 on LeetCode, 1429 on CodeChef (2 stars) and 972 on Codeforces." },
  { headline: "Two years leading", name: "Code Club",
    detail: "I headed the club for two consecutive years and ran 10+ events with 500+ participants." },
];

export const leadership = {
  role: "Campus Coordinator & Tech Lead",
  program: "Integral University Events & Hackathons",
  dates: "August 2024 – February 2025",
  events: [
    {
      date: "February 2025",
      institution: "Integral University",
      contributions: [
        "I served as a coordinator for Fiesta, the university’s cultural festival.",
        "I coordinated the Website Management Team.",
      ],
    },
    {
      date: "August 2024",
      institution: "IIT Kanpur",
      contributions: ["I led a team of five in a 12-hour hackathon."],
    },
  ],
};

export const distinctions = [
  ["CodeChef Starters", "Global rank 436 in Starters 199 and 988 in Starters 181, both in Division 4."],
  ["INTACT Software Developer Team", "Selected as a Student Developer for ISDT. The reported selection rate was under 1% of the CSE department."],
];

type Capability = {
  label: string;
  skills: [icon: string, name: string][];
  example?: string;
  href?: string;
};

export const capabilities: Capability[] = [
  {
    label: "Languages",
    skills: [
      ["java", "Java"], ["c", "C"], ["cplusplus", "C++"], ["python", "Python"],
      ["typescript", "TypeScript"], ["javascript", "JavaScript"], ["sql", "SQL"],
      ["html5", "HTML"], ["css3", "CSS"],
    ],
  },
  {
    label: "Web applications", example: "FinSight AI", href: "/work/finsight-ai",
    skills: [["react", "ReactJS"], ["tailwindcss", "Tailwind CSS"], ["nodejs", "Node.js"], ["express", "ExpressJS"]],
  },
  {
    label: "Frontend & testing", example: "Writify", href: "/work/writify",
    skills: [
      ["react", "Responsive React interfaces"], ["reactrouter", "React Router"],
      ["framermotion", "Framer Motion"], ["testing", "Software testing and quality assurance"],
    ],
  },
  {
    label: "Live playback", example: "WatchSync", href: "/work/watchsync",
    skills: [
      ["socketio", "Socket.IO"], ["websocket", "WebSockets"], ["access", "Server-side role checks"],
      ["youtube", "YouTube Data and IFrame Player APIs"],
    ],
  },
  {
    label: "Data & real time", example: "Hostel Connect", href: "/work/hostel-connect",
    skills: [["postgresql", "PostgreSQL"], ["mongodb", "MongoDB"], ["mysql", "MySQL"], ["supabase", "Supabase"]],
  },
  {
    label: "Integration", example: "Content automation", href: "/work/content-pipeline",
    skills: [["openapiinitiative", "REST APIs"], ["jwt", "JWT"], ["oauth", "OAuth"], ["ai", "AI/LLM APIs"]],
  },
  {
    label: "Text classification", example: "AMU research", href: "#amu",
    skills: [["tfidf", "TF-IDF"], ["bert", "BERT"], ["svm", "Support vector machines"]],
  },
  {
    label: "Development tools",
    skills: [
      ["git", "Git"], ["github", "GitHub"], ["postman", "Postman"], ["vscode", "VS Code"],
      ["cursor", "Cursor"], ["antigravity", "Antigravity"], ["claudecode", "Claude Code"], ["codex", "ChatGPT Codex"],
    ],
  },
];
