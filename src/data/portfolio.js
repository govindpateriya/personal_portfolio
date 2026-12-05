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
  { name: "About", id: "about" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Skills", id: "skills" },
  { name: "Contact", id: "contact" },
];

export const stats = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 10, suffix: "K+", label: "Active Users" },
  { value: 30, suffix: "%", label: "Faster Load Times" },
];

// Extra resume metrics shown in the About "Impact" card.
export const impact = [
  { value: "30%", label: "faster page loads" },
  { value: "25%", label: "faster feature delivery" },
  { value: "40%", label: "faster critical bug fixes" },
  { value: "35%", label: "fewer state-related bugs" },
];

export const skillCategories = [
  {
    title: "Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "Redux", "TanStack Query (React Query)"],
  },
  { title: "UI/Styling", skills: ["Tailwind CSS", "Bootstrap", "Material UI"] },
  {
    title: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "REST API",
      "WebSockets",
      "Socket.io",
      "JWT",
    ],
  },
  {
    title: "Database & DevOps",
    skills: ["MongoDB", "Docker", "GitHub Actions", "CI/CD", "Vercel"],
  },
  {
    title: "Tools & AI",
    skills: [
      "Git",
      "Webpack",
      "Cypress",
      "Cursor IDE",
      "Antigravity",
      "Claude AI",
    ],
  },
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
