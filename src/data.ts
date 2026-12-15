export const personalData = {
  name: "Alvin Beldad",
  title: "Aspiring Software Developer",
  description: "Crafting exceptional digital experiences with modern web technologies. Specialized in React, Node.js, Next.js, TypeScript,PostgreSQL, MERN stack and performance optimization.",
  email: "yapalvin90@gmail.com",
  resumeUrl: "/Alvin_Beldad_Resume.pdf",
  github: "https://github.com/kaelfxxxc",
  linkedin: "https://www.linkedin.com/in/alvin-beldad-dev/",
  twitter: "https://twitter.com/alvinpogi",
  about: {
    intro: "Hi, I'm Alvin Beldad — an Aspiring Software Developer dedicated to building elegant, performant web applications that solve real-world problems.",
    paragraphs: [
      "With a strong foundation in modern web technologies, I specialize in creating seamless user experiences through clean code and thoughtful design. My journey in software development is driven by curiosity and a commitment to continuous learning.",
      "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community. I believe in writing code that not only works but is maintainable and scalable.",
      "I'm currently seeking opportunities to collaborate on innovative projects and contribute to teams that value quality, creativity, and technical excellence."
    ]
  }
};

export const techStack = [
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Next.js", category: "Framework" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Motion", category: "Animation" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "GraphQL", category: "API" },
  { name: "Jest", category: "Testing" },
  { name: "Git", category: "Version Control" },
];

export const projects = [
  {
    id: 1,
    title: "HealthBridge: Substance Abuse and Prevention Office MS",
    description: "A community Health Dashboard System for SAMHSO. Healthbridge is a centralized inventory, service bookings, transpo tracking, report and inter department communication.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    sourceUrl: "https://healthbridgems.me",
    size: "large",
  },
  {
    id: 2,
    title: "A Rent Room: E-commerce Platform",
    description: " Is a Platform that allows users to rent rooms and manage their bookings.",
    tech: ["Node.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
    sourceUrl: "https://a-rent-room.vercel.app",
    size: "medium",
  },
  {
    id: 3,
    title: "Design System Library",
    description: "Comprehensive component library with accessibility-first approach.",
    tech: ["React", "Storybook", "Tailwind"],
    sourceUrl: "https://github.com/kaelfxxxc/design-system",
    size: "medium",
  },
  {
    id: 4,
    title: "Mobile Fitness Tracker",
    description: "Cross-platform app for workout tracking and health metrics visualization.",
    tech: ["React Native", "Firebase"],
    sourceUrl: "https://github.com/kaelfxxxc/fitness-tracker",
    size: "small",
  },
  {
    id: 5,
    title: "AI Chat Interface",
    description: "Conversational UI with natural language processing capabilities.",
    tech: ["React", "OpenAI", "WebSocket"],
    sourceUrl: "https://github.com/kaelfxxxc/ai-chat",
    size: "small",
  },
  {
    id: 6,
    title: "Task Management Tool",
    description: "Collaborative workspace with real-time updates and team management features.",
    tech: ["Next.js", "PostgreSQL", "tRPC"],
    sourceUrl: "https://github.com/kaelfxxxc/task-manager",
    size: "small",
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Stack", href: "#stack" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
