export interface Career {
  id: string;

  slug: string;

  title: string;

  category: string;

  description: string;

  image: string;

  level: "Beginner" | "Intermediate" | "Advanced";

  duration: string;

  averageSalary: string;

  demand: "Low" | "Medium" | "High" | "Very High";

  skills: string[];

  featured: boolean;
}