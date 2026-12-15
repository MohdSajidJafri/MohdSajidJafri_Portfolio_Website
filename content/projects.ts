import type { Picture } from "./profile";

export type Diagram = "pipeline" | "network" | "ledger" | "fold" | "playback";
export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  date?: string;
  category: string;
  summary: string;
  description: string;
  technologies: string[];
  collaboration?: {
    collaborator: string;
    role: string;
    tools: { label: string; items: string[] }[];
  };
  journey?: { title: string; steps: { title: string; detail: string }[] };
  links?: { label: string; href: string }[];
  featured: boolean;
  order: number;
  status: "published" | "draft";
  visual?: Diagram;
  showcase?: Required<Pick<Picture, "alt" | "caption">> & { directory: string };
  media?: Picture[];
  outcomes?: { figure: string; label: string }[];
  sections?: { title: string; body: string }[];
  process?: { title: string; detail: string }[];
}

const writifyTools = [
  { label: "UI implementation", items: ["React 18", "TypeScript", "React Router v6", "Tailwind CSS", "Framer Motion", "Lucide React", "Sonner", "clsx", "tailwind-merge"] },
  { label: "Project test suites", items: ["Jest", "React Testing Library"] },
  { label: "Application backend & infrastructure", items: ["Node.js", "Express.js", "PostgreSQL", "Passport.js", "Google OAuth 2.0", "Vercel", "Render", "Railway"] },
];

const entries: Project[] = [
  {
    id: "reels",
    slug: "content-pipeline",
    title: "AI Content Automation Pipeline",
    subtitle: "From source clip to published Reel",
    date: "August 2026",
    category: "AI & automation",
    summary: "A workflow scheduled twice daily that cuts footage into scenes, writes and voices a script, then publishes captioned Reels.",
    description: "Turning a clip into a short video involves several handoffs. An edit needs a script, the script needs a voice, and the final cut needs captions that follow the speaker. I built a Python workflow that carries the video through each step and on to two publishing platforms.",
    technologies: ["Python", "Groq LLM", "Edge TTS", "Cloudinary", "Meta Graph API", "GitHub Actions"],
    links: [{ label: "View repository", href: "https://github.com/MohdSajidJafri/Instagram-Facebook" }],
    featured: true, order: 1, status: "published", visual: "pipeline",
    process: [
      { title: "Source clips", detail: "Python downloads video clips as the starting material for the edit." },
      { title: "Find scenes", detail: "Scene-based segmentation splits the footage at changes in the source video." },
      { title: "Write the script", detail: "A language model through Groq generates the narration as text." },
      { title: "Give it a voice", detail: "Edge TTS synthesizes a spoken voiceover from the script." },
      { title: "Compose the Reel", detail: "The video renders in a vertical 9:16 frame with word-by-word captions alongside the voiceover." },
      { title: "Host the media", detail: "Cloudinary hosts the rendered media for the publishing step." },
      { title: "Publish", detail: "The Meta Graph API publishes the result to Instagram Reels and Facebook Page Reels." },
    ],
    sections: [
      { title: "Timing the edit", body: "The unit of work changes along the way. Cuts follow scenes in the source footage, while captions follow individual words in the narration. The vertical render brings those two timelines together." },
      { title: "One render, two destinations", body: "GitHub Actions is configured to run the workflow twice daily. Once the final render is on Cloudinary, the publishing step uses the Meta Graph API to send the hosted video to each destination." },
    ],
    outcomes: [{ figure: "59K+", label: "Facebook views" }, { figure: "4.8K+", label: "Instagram views" }],
  },
  {
    id: "watchsync",
    slug: "watchsync",
    title: "WatchSync",
    subtitle: "Real-Time Synchronized YouTube Watch Party Platform",
    category: "Full-Stack Development · Real-Time Systems",
    summary: "Watch YouTube together in a shared room. One person can pause for everyone, friends can suggest the next video, and the group can chat as it plays.",
    description: "When I pause a video for the room, everyone else’s player needs to stop too. But what if someone else skips ahead? And when their player pauses in response to mine, how does the room know that wasn’t a second request? In WatchSync, the server decides who can control playback and keeps a shared record of what should be playing and where.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "Socket.IO", "WebSockets", "YouTube Data API v3", "YouTube IFrame Player API", "Vercel", "Render"],
    links: [
      { label: "Open live app", href: "https://web3-task-mu.vercel.app/" },
      { label: "View on GitHub", href: "https://github.com/MohdSajidJafri/Web3Task" },
    ],
    featured: true, order: 2, status: "published", visual: "playback",
    showcase: {
      directory: "/projects/watchsync",
      alt: "WatchSync on a laptop showing a YouTube live stream and controls to host or join a room, beside an illustrative mobile view of watch parties.",
      caption: "WatchSync live watch parties · Illustrative mobile layout",
    },
    process: [
      { title: "A host presses pause", detail: "The host’s browser sends a pause request over Socket.IO. The server checks permission, updates the room’s playback state and sends that state to the connected players. Each browser applies the pause through the YouTube IFrame Player API." },
      { title: "A viewer tries to skip ahead", detail: "Imagine a room where only the host can seek. The server checks the request against the viewer’s role and the room’s settings. It refuses the change, so the other players keep their place." },
      { title: "A player responds to a remote pause", detail: "Applying a pause can itself trigger a YouTube player event. Anti-echo protection distinguishes the response to a remote update from a fresh user action. The browser applies the pause once and suppresses the return event." },
      { title: "One player falls behind", detail: "Two devices can receive the same command and still play different moments. WatchSync compares the local playback position with the room’s expected position. Drift compensation brings the affected player back toward the shared timeline." },
    ],
    sections: [
      { title: "Who controls the room?", body: "People join with a room code or invitation link. The server enforces four roles, Host, Moderator, Participant and Viewer. A host can lock the room or change playback permissions. Participants can suggest videos for the shared queue, and hosts or moderators can approve suggestions. Live chat and animated emoji reactions let everyone respond without interrupting playback." },
      { title: "Finding the next video", body: "I built a dark, Twitch-inspired interface for discovering live YouTube streams, browsing dedicated channel pages and scrolling through search results. YouTubeService can use the YouTube Data API v3 with an optional key or fall back to direct extraction. The IFrame Player API handles playback in the browser." },
      { title: "One source of playback state", body: "I split the Node.js backend into objects with distinct responsibilities. Room holds the shared session, Participant represents a person in it, and RoomManager manages rooms. WebSocketHandler handles real-time events over Socket.IO and WebSockets. This keeps the decisions about playback and permissions on the server, separate from the controls each person sees." },
      { title: "When a connection drops", body: "Reconnection handling and session recovery help a returning participant rejoin the room. Synchronization and drift telemetry expose differences in playback position as they happen. The GitHub repository also documents the automated end-to-end test suite." },
    ],
  },
  {
    id: "hostel",
    slug: "hostel-connect",
    title: "Hostel Connect",
    subtitle: "Student networking platform",
    date: "April 2025",
    category: "Real-time systems",
    summary: "A way for hostel residents to find someone by year, domain or room number and start a conversation.",
    description: "Knowing a room number and knowing who lives there are two different things. I built a mobile-first directory that connects student profiles to real-time direct messages. A resident can move from a partial clue to a conversation in the same app.",
    technologies: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    links: [{ label: "Open live project", href: "https://hostel-connect-mauve.vercel.app/" }],
    featured: true, order: 3, status: "published",
    showcase: {
      directory: "/projects/hostel-connect",
      alt: "Hostel Connect dashboard on a laptop, resident search on a phone and a student profile panel in a sunlit setting.",
      caption: "Resident details masked · Illustrative mobile search",
    },
    process: [
      { title: "Create a profile", detail: "Students sign in through Google OAuth and set up their profiles." },
      { title: "Narrow the search", detail: "Profile search and filters by year of study, domain and room number narrow the directory." },
      { title: "Start talking", detail: "A direct conversation connects two students, with new messages delivered in real time." },
    ],
    sections: [
      { title: "A directory built around clues", body: "The three filters reflect different kinds of questions. A room number points to a place, a year of study identifies a cohort and a domain can surface students who share an interest." },
      { title: "Identity and conversation", body: "Supabase provides authentication, database and storage services. Google OAuth handles sign-in, while the application brings profile discovery and real-time messaging together in a React and TypeScript interface." },
      { title: "Designed for a phone", body: "I used Tailwind CSS to build the responsive interface around a mobile layout and deployed the application on Vercel." },
    ],
  },
  {
    id: "writify",
    slug: "writify",
    title: "Writify",
    subtitle: "University-Focused Peer-to-Peer Assignment Marketplace",
    category: "Frontend Engineering · UI/UX · Software Quality",
    summary: "A university marketplace where students can compare peer portfolios, request writing support and track progress from one dashboard.",
    description: "A student looking for writing support needs to compare people and their work. A writer needs to see what a request involves and when it’s due. I built both sides of Writify’s interface, from the first guest visit to the dashboard where each person follows a request through to completion.",
    collaboration: {
      collaborator: "Abrar Husain",
      role: "End-to-end UI ownership & software testing",
      tools: writifyTools,
    },
    technologies: writifyTools.flatMap(group => group.items),
    links: [
      { label: "Open live app", href: "https://writify-app-huxg.vercel.app/" },
      { label: "View on GitHub", href: "https://github.com/Abrar-Husain-870/WritifyApp" },
    ],
    featured: true, order: 4, status: "published",
    showcase: {
      directory: "/projects/writify",
      alt: "Writify’s university marketplace landing page on a laptop beside an illustrative mobile layout, with callouts for access, writer discovery and reviews.",
      caption: "Writify landing page · Illustrative mobile layout",
    },
    journey: {
      title: "Following a request",
      steps: [
        { title: "Discover", detail: "Compare writer profiles, availability, portfolios and sample work." },
        { title: "Request", detail: "Contact a writer directly or broadcast a request with a deadline and price." },
        { title: "Accept", detail: "A writer reviews the pending request and can accept it." },
        { title: "Track", detail: "Follow active work and use a prefilled WhatsApp message to discuss details." },
        { title: "Complete", detail: "Find the finished request under completed work and leave a rating or optional review." },
      ],
    },
    sections: [
      { title: "One interface, two ways in", body: "Abrar Husain and I developed Writify together. I owned the frontend components, navigation and interactions across the application. That included both the guest browsing experience and the signed-in dashboard. The platform restricts Google sign-in to university email addresses and uses sessions and account lockout controls." },
      { title: "Choosing a writer", body: "I built the search and filtering interfaces so students can narrow the directory by academic stream and availability. Profiles bring together samples, average ratings, rating counts and reviews. The request interface supports course-specific categories and sorting by date, deadline or price." },
      { title: "Keeping work in view", body: "I built the assignment management screens around three states, pending, active and completed. I carried the same visual language through desktop, tablet and phone layouts. Light and dark themes retain the user’s preference. Page transitions, loading skeletons, notifications and error views give feedback as people move between screens." },
      { title: "Software testing", body: "I also contributed to testing and quality assurance. One important distinction is what a guest sees compared with a signed-in user. The repository documents frontend checks for both dashboard states, login and authentication flows, navigation and quick actions. It also covers theme persistence, dark-mode controls, error boundaries and API configuration utilities, alongside a backend test suite." },
    ],
  },
  {
    id: "finance",
    slug: "finsight-ai",
    title: "FinSight AI",
    subtitle: "Intelligent personal finance dashboard",
    date: "March 2024",
    category: "Full-stack development",
    summary: "A personal finance dashboard that puts individual transactions in the context of budgets, spending patterns and trends.",
    description: "A list of payments tells you where the money went. It takes a different view to see how quickly a budget is being used. I built FinSight AI to connect the records behind each payment with an overview of spending over time.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "JWT", "REST APIs", "Chart.js"],
    links: [{ label: "Open live project", href: "https://fin-sight-kappa.vercel.app/login" }],
    featured: true, order: 5, status: "published",
    showcase: {
      directory: "/projects/finsight-ai",
      alt: "FinSight cash flow and expense charts on a laptop and phone, with a spending alert and financial summaries alongside.",
      caption: "Demo financial data · Illustrative mobile dashboard",
    },
    process: [
      { title: "Record", detail: "Transactions persist in MongoDB. Category management gives each payment a place in the wider picture." },
      { title: "Calculate", detail: "Real-time spending calculations update the picture of budget usage as transactions change." },
      { title: "Compare", detail: "Chart.js visualizations show spending patterns, financial trends and budget utilization." },
      { title: "Look ahead", detail: "Historical transactions form the basis for spending predictions." },
    ],
    sections: [
      { title: "From storage to screen", body: "The Node.js backend exposes REST APIs with JWT-based authentication. MongoDB stores the financial records, while the React and TypeScript frontend presents the dashboard." },
      { title: "A budget in context", body: "Category management and automatic budget tracking put current spending next to a budget. Trend charts give a longer view, while predictions use the transaction history to look ahead." },
    ],
  },
];

export const projects = entries.filter(p => p.status === "published").sort((a, b) => a.order - b.order);
export const projectFor = (slug: string) => projects.find(p => p.slug === slug);
