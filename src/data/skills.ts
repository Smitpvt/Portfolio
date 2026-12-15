export interface SkillCategory {
  id: string;
  label: string;
  code: string;
  items: string[];
  isExploring?: boolean;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Languages",
    code: "01",
    items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    id: "frontend",
    label: "Frontend",
    code: "02",
    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    code: "03",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "Authentication",
      "Authorization",
      "CRUD",
    ],
  },
  {
    id: "databases",
    label: "Databases & ORM",
    code: "04",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Supabase", "Prisma ORM"],
  },
  {
    id: "tools",
    label: "Tools & Infrastructure",
    code: "05",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Figma",
      "Linux",
      "Vercel",
      "Render",
      "Docker",
      "n8n",
    ],
  },
  {
    id: "exploring",
    label: "Exploring",
    code: "06",
    isExploring: true,
    items: [
      "Artificial Intelligence",
      "LLMs",
      "Generative AI",
      "AWS",
      "Azure",
      "Mobile Development",
      "Cloud Computing",
    ],
  },
];

export const exploringTopics: Array<{
  title: string;
  category: string;
}> = [
  { title: "Advanced React and Next.js", category: "Frontend" },
  { title: "Backend engineering", category: "Architecture" },
  { title: "System design", category: "Architecture" },
  { title: "AI-powered applications", category: "AI & ML" },
  { title: "LLM integrations", category: "AI & ML" },
  { title: "Mobile application development", category: "Cross-Platform" },
  { title: "Docker and containerization", category: "DevOps" },
  { title: "AWS and Azure", category: "Cloud" },
  { title: "n8n workflow automation", category: "Automation" },
  { title: "SaaS product development", category: "Product" },
];

export const personalInterests: string[] = [
  "Technology",
  "Entrepreneurship",
  "Building products",
  "Fitness and strength training",
  "Cricket and sports",
  "Creative design",
];
