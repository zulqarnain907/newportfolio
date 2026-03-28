// Portfolio data - API-ready structure
// These types match planned MongoDB schemas

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  featured: boolean;
  category: "fullstack" | "frontend" | "backend" | "teaching";
}

export interface Skill {
  name: string;
  icon: string;
  level: number; // 1-100
  category: "frontend" | "backend" | "database" | "devops" | "language";
}

export interface Bio {
  name: string;
  title: string;
  tagline: string;
  company: string;
  location: string;
  about: string[];
  email: string;
  phone: string;
  github: string;
  linkedin: string;
}

// Static data - will be replaced with API calls
export const bio: Bio = {
  name: "Zulqarnain",
  title: "Full Stack Developer & Tech Educator",
  tagline: "Crafting digital experiences. Teaching tomorrow's developers.",
  company: "Sofyrus Technologies",
  location: "India",
  about: [
    "I'm a passionate full-stack developer with deep expertise in modern web technologies, specializing in building scalable, production-ready applications that make a real impact.",
    "With years of experience in the MERN stack, I architect robust solutions that handle real-world challenges. My focus is on writing clean, maintainable code that teams can build upon and scale.",
    "Beyond coding, I'm dedicated to teaching and mentoring the next generation of developers. I believe knowledge should be shared freely, helping others master technologies like React, Node.js, NestJS, and modern JavaScript.",
  ],
  email: "zulqarnainthedev@gmail.com",
  phone: "+91 7983757174",
  github: "https://github.com/zulqarnain",
  linkedin: "https://linkedin.com/in/zulqarnain",
};

export const skills: Skill[] = [
  // Frontend
  { name: "React", icon: "react", level: 95, category: "frontend" },
  { name: "Next.js", icon: "nextjs", level: 85, category: "frontend" },
  { name: "Redux Toolkit", icon: "redux", level: 90, category: "frontend" },
  { name: "TypeScript", icon: "typescript", level: 88, category: "frontend" },
  { name: "Tailwind CSS", icon: "tailwind", level: 92, category: "frontend" },

  // Backend
  { name: "Node.js", icon: "nodejs", level: 92, category: "backend" },
  { name: "NestJS", icon: "nestjs", level: 88, category: "backend" },
  { name: "Express.js", icon: "express", level: 90, category: "backend" },
  { name: "REST APIs", icon: "api", level: 95, category: "backend" },
  { name: "GraphQL", icon: "graphql", level: 75, category: "backend" },

  // Database
  { name: "MongoDB", icon: "mongodb", level: 90, category: "database" },
  { name: "PostgreSQL", icon: "postgresql", level: 80, category: "database" },
  { name: "Redis", icon: "redis", level: 70, category: "database" },

  // DevOps
  { name: "Git", icon: "git", level: 95, category: "devops" },
  { name: "Docker", icon: "docker", level: 75, category: "devops" },
  { name: "AWS", icon: "aws", level: 70, category: "devops" },

  // Languages
  { name: "JavaScript", icon: "javascript", level: 95, category: "language" },
  { name: "Python", icon: "python", level: 75, category: "language" },
  { name: "C/C++", icon: "cpp", level: 70, category: "language" },
  { name: "Java", icon: "java", level: 65, category: "language" },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "Portfolio Website",
    description:
      "A modern, dark-themed developer portfolio built with React, TypeScript, and Tailwind CSS. Features a terminal-inspired design with API-ready architecture.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "NestJS", "MongoDB"],
    liveUrl: "#",
    githubUrl: "https://github.com/mohdaamir/portfolio",
    featured: true,
    category: "fullstack",
  },
  {
    id: "2",
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce solution with payment integration, inventory management, and real-time order tracking. Built for scale.",
    techStack: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    category: "fullstack",
  },
  {
    id: "3",
    title: "Learning Management System",
    description:
      "Comprehensive LMS for online courses with video streaming, progress tracking, and interactive quizzes. Used by 500+ students.",
    techStack: ["Next.js", "NestJS", "PostgreSQL", "AWS S3"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    category: "fullstack",
  },
  {
    id: "4",
    title: "Real-time Chat Application",
    description:
      "Scalable chat application with WebSocket support, message encryption, and file sharing capabilities.",
    techStack: ["React", "Socket.io", "Node.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    category: "fullstack",
  },
  {
    id: "5",
    title: "Task Management API",
    description:
      "RESTful API for task management with authentication, role-based access control, and webhook integrations.",
    techStack: ["NestJS", "TypeScript", "MongoDB", "JWT"],
    githubUrl: "#",
    featured: false,
    category: "backend",
  },
  {
    id: "6",
    title: "Developer Dashboard",
    description:
      "Analytics dashboard for developers to track GitHub stats, project metrics, and productivity insights.",
    techStack: ["React", "D3.js", "GitHub API", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    category: "frontend",
  },
];

// API service functions (placeholder for NestJS integration)
export const portfolioService = {
  async getBio(): Promise<Bio> {
    // TODO: Replace with API call
    // return fetch('/api/bio').then(res => res.json());
    return bio;
  },

  async getSkills(): Promise<Skill[]> {
    // TODO: Replace with API call
    // return fetch('/api/skills').then(res => res.json());
    return skills;
  },

  async getProjects(): Promise<Project[]> {
    // TODO: Replace with API call
    // return fetch('/api/projects').then(res => res.json());
    return projects;
  },

  async getFeaturedProjects(): Promise<Project[]> {
    // TODO: Replace with API call
    return projects.filter((p) => p.featured);
  },
};
export const skillsForSidebar = [{name:"React", Topics: ["Introduction", "Components", "Props & State", "Hooks", "Context API", "React Router", "Forms", "Lifecycle Methods", "Performance Optimization", "Testing"]}

,{name:"Node.js", Topics: ["Getting Started", "Modules", "File System", "Events", "Streams", "Express.js", "Middleware", "REST APIs", "Authentication", "Testing"]}
,{name:"JavaScript", Topics: ["Basics", "Functions", "Objects", "Arrays", "ES6+ Features", "Asynchronous JS", "DOM Manipulation", "Event Handling", "Error Handling", "Best Practices"]}]





export const componentsOfTopicForspecificSkill ={
  Topic:"React", components: [{topic: "introduction", componentName: "ReactIntroduction"},
{topic: "components", componentName: "ReactComponents"},
{topic: "props & state", componentName: "ReactPropsState"},
{topic: "hooks", componentName: "ReactHooks"},
{topic: "context api", componentName: "ReactContextAPI"},
{topic: "react router", componentName: "ReactRouter"},
{topic: "forms", componentName: "ReactForms"},
{topic: "lifecycle methods", componentName: "ReactLifecycleMethods"},
{topic: "performance optimization", componentName: "ReactPerformanceOptimization"},
{topic: "testing", componentName: "ReactTesting"}]



}