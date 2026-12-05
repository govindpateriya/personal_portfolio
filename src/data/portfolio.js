// Single source of truth for all portfolio content.
// Update your resume details here — components read from this file.

export const profile = {
  name: "Govind Pateriya",
  role: "MERN Stack Developer",
  location: "Jaipur, India",
  email: "govpateriya07@gmail.com",
  phone: "+91 9109351616",
  phoneHref: "tel:+919109351616",
  // PDF served from /public — replace the file there to update it.
  resumeUrl: "/Govind_Pateriya_MERN_Stack_Resume.pdf",
  availableForWork: true,
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  // First line renders in full colour, second line muted.
  headline: ["Building fast, scalable", "web products for real users."],
  tagline: "I'm a MERN Stack Developer.",
  summary:
    "MERN Stack Developer with 3+ years of experience designing and delivering scalable, production-grade web applications serving 10,000+ active users. Proficient in React.js, Next.js, Node.js, Express.js, MongoDB, and TypeScript.",
};

export const socials = [
  { name: "GitHub", url: "https://github.com/govindpateriya", icon: "github" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/govind-r-pateriya-97842a218/",
    icon: "linkedin",
  },
];

export const navLinks = [
  { name: "Work", id: "work" },
  { name: "About", id: "about" },
  { name: "Experience", id: "experience" },
  { name: "Stack", id: "stack" },
  { name: "Process", id: "process" },
  { name: "Contact", id: "contact" },
];

// Impact strip under the hero.
export const impact = [
  { value: "30%", label: "faster page loads", context: "Core Web Vitals: Poor → Good" },
  { value: "25%", label: "faster feature delivery", context: "20+ shared components, 3 teams" },
  { value: "40%", label: "faster critical bug fixes", context: "10K+ active users in production" },
  { value: "35%", label: "fewer state bugs", context: "Redux across a 10K-line codebase" },
];

export const experiences = [
  {
    company: "Dev Technosys",
    badge: "CMMI Level 3",
    location: "Jaipur, India",
    role: "MERN Stack Developer",
    duration: "Apr 2024 – SEP 2026",
    isCurrent: true,
    bullets: [
      "Diagnosed and eliminated rendering bottlenecks using React.memo, lazy loading, and code splitting, reducing page load time by 30% and improving Core Web Vitals (LCP, FID, CLS) from Poor to Good rating.",
      "Engineered a library of 20+ reusable React.js components adopted across 3 product teams, cutting feature delivery time by 25% and standardizing UI consistency platform-wide.",
      "Optimized and maintained production applications for 10,000+ active users, achieving consistent uptime and reducing critical frontend bug resolution time by 40% in collaboration with cross-functional Agile teams.",
    ],
  },
  {
    company: "Synarion IT Solutions",
    badge: null,
    location: "Jaipur, India",
    role: "React JS Developer",
    duration: "Dec 2023 – Mar 2024",
    isCurrent: false,
    bullets: [
      "Designed and delivered full-stack web applications with end-to-end REST API integration, enabling seamless data flow between React.js frontend and backend services.",
      "Implemented Redux-based state management, reducing state-related bugs by 35% and improving codebase predictability and maintainability across a 10,000+ line codebase.",
    ],
  },
];

// `github` / `live` are optional — links only render when a real URL is set.
export const projects = [
  {
    name: "MS Club — Video Streaming Application",
    shortName: "MS Club",
    slug: "ms-club",
    tag: "Video streaming platform",
    mock: "stream",
    summary:
      "A full-stack streaming platform with secure auth, payments and real-time data flow. I owned the React front end and its Node.js API integration.",
    caseStudy: [
      ["Problem", "Heavy video pages were slow to become interactive."],
      ["Approach", "Lazy loading, code splitting, and Socket.io for live updates."],
      ["Result", "Faster LCP and time-to-interactive for every viewer."],
    ],
    stack: ["React.js", "Node.js", "Socket.io", "REST API"],
    desc: "Developed a full-stack video streaming platform using React.js and Node.js, integrating secure REST APIs for authentication, payments, and real-time data flow via Socket.io. Optimized frontend performance through lazy loading and code splitting, improving LCP and reducing time-to-interactive for end users.",
    highlights: [
      "Secure auth & payment APIs",
      "Real-time data flow via Socket.io",
      "Lazy loading & code splitting for faster LCP",
    ],
    live: "https://msclublive.devtechnosys.tech/",
  },
  {
    name: "AIE Platform",
    shortName: "AIE Platform",
    slug: "aie-platform",
    tag: "Role-based user management",
    mock: "dashboard",
    summary:
      "Large-scale user management with server-rendered pages and a shared Material UI component library built on design tokens.",
    caseStudy: [
      ["Problem", "Public pages ranked poorly and loaded slowly."],
      ["Approach", "Next.js SSR plus a token-based MUI component library."],
      ["Result", "Better SEO, faster TTI, and consistent UI across the platform."],
    ],
    stack: ["Next.js", "Material UI", "REST API"],
    desc: "Engineered role-based frontend interfaces for large-scale user management leveraging Next.js SSR, boosting SEO rankings and cutting time-to-interactive across desktop and mobile. Built a Material UI component library with consistent design tokens, accelerating UI development and ensuring visual consistency platform-wide.",
    highlights: [
      "Next.js SSR for SEO & faster TTI",
      "Role-based user management UI",
      "MUI library with design tokens",
    ],
    live: "https://aie.ac/",
  },
  {
    name: "Law Firm Management Platform",
    shortName: "Law Firm Platform",
    slug: "law-firm-platform",
    tag: "Case & client management",
    mock: "table",
    summary:
      "Case and client management for a law firm, with live data sync, filtering, sorting and search across its records.",
    caseStudy: [
      ["Problem", "Admins, lawyers and staff needed different access."],
      ["Approach", "RBAC for 3 roles, real-time sync, and a responsive Tailwind UI."],
      ["Result", "One secure app that works on every device."],
    ],
    stack: ["React.js", "Tailwind CSS", "REST API"],
    desc: "Built scalable React.js components integrated with REST APIs, enabling real-time data sync, dynamic filtering, sorting, and search for case and client management. Enforced RBAC restricting module access for Admin, Lawyer, and Staff roles, and crafted fully responsive Tailwind CSS layouts across all devices.",
    highlights: [
      "RBAC: Admin, Lawyer & Staff roles",
      "Real-time sync, filtering, sorting & search",
      "Fully responsive Tailwind layouts",
    ],
  },
];

export const education = [
  {
    type: "degree",
    title: "Bachelor of Science, Computer Science",
    org: "Gramodaya University",
    location: "Chitrakoot, M.P.",
    period: "Aug 2018 – May 2021",
  },
  {
    type: "certificate",
    title: "Namaste React Certification",
    org: "Namaste Dev — Akshay Saini (NamasteDev.com)",
    location: "Online",
    period: "Certification",
  },
  {
    type: "certificate",
    title: "Full Stack development Certification",
    org: "Board infinity",
    location: "Online",
    period: "Certification",
  },
];

export const aboutFacts = [
  ["Based in", "Jaipur, India · IST (UTC+5:30)"],
  ["Experience", "3+ years, 2 companies"],
  ["Focus", "React, Next.js, Node.js, MongoDB"],
  ["Education", "B.Sc. Computer Science, 2021"],
  ["Open to", "Full-time roles · Freelance"],
];

// "What I bring" — first-person commitments, each backed by a resume fact.
export const principles = [
  {
    title: "Performance is part of the job",
    body: "I measure before I optimise. Core Web Vitals and bundle size are part of my definition of done — not an afterthought.",
    proof: "−30% load time at Dev Technosys",
  },
  {
    title: "Components other people want to use",
    body: "I build reusable pieces with clear props, sensible defaults and short docs, so the next developer moves faster, not slower.",
    proof: "20+ components used by 3 teams",
  },
  {
    title: "Clear updates, no surprises",
    body: "You’ll know what I’m working on, what’s blocked and when it ships. If a deadline is at risk, you hear it from me early.",
    proof: "Agile teams shipping to 10K+ users",
  },
];

export const processSteps = [
  ["Understand", "Clarify the goal, the users and what success looks like before writing code."],
  ["Architect", "Plan data flow, API contracts and a component structure that scales."],
  ["Build", "Ship in small, reviewed increments with tests and clean commits."],
  ["Optimise", "Measure Core Web Vitals, fix bottlenecks, and keep it fast after launch."],
];

// Bento grid in the Stack section. `feature` tiles show a large headline.
export const stack = [
  {
    title: "Frontend",
    tag: "core",
    skills: ["React.js", "Next.js", "TypeScript", "Redux", "TanStack Query", "JavaScript ES6+"],
    feature: "React · Next.js",
    note: "Where I spend most of my time — SSR, performance tuning and component systems that teams actually reuse.",
  },
  {
    title: "Backend & APIs",
    tag: "server",
    skills: ["Node.js", "Express.js", "REST API", "WebSockets", "Socket.io", "JWT"],
    feature: "Node · Express",
    note: "REST APIs, auth and real-time sockets — the plumbing behind every screen I ship.",
  },
  { title: "Database & DevOps", tag: "infra", skills: ["MongoDB", "Docker", "GitHub Actions", "CI/CD", "Vercel"] },
  { title: "UI & Styling", tag: "design", skills: ["Tailwind CSS", "Material UI", "Bootstrap", "HTML5", "CSS3"] },
  { title: "Tools & AI", tag: "workflow", skills: ["Git", "Webpack", "Cypress", "Cursor", "Claude AI"] },
];
