import { Career } from "./types";

export const programmingCareers: Career[] = [
  {
    id: 1,
    slug: "frontend-developer",
    title: "Frontend Developer",
    icon: "💻",
    category: "Programming",
    level: "Beginner",
    duration: "6-8 Months",
    salary: "$90,000 / year",
    demand: "High",
    description:
      "Build modern websites using React, Next.js and TypeScript.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: 2,
    slug: "backend-developer",
    title: "Backend Developer",
    icon: "⚙️",
    category: "Programming",
    level: "Intermediate",
    duration: "7-10 Months",
    salary: "$105,000 / year",
    demand: "Very High",
    description:
      "Develop scalable APIs and server-side applications.",
    skills: ["Node.js", "Express", "SQL", "MongoDB"],
  },
  {
    id: 3,
    slug: "fullstack-developer",
    title: "Full Stack Developer",
    icon: "🚀",
    category: "Programming",
    level: "Intermediate",
    duration: "8-12 Months",
    salary: "$120,000 / year",
    demand: "Very High",
    description:
      "Work across frontend and backend technologies.",
    skills: ["React", "Next.js", "Node.js", "PostgreSQL"],
  },
];