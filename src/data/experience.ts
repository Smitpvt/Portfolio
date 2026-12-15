export interface ExperienceItem {
  role: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
}

export interface EducationInfo {
  degree: string;
  specialization: string;
  college: string;
  graduationYear: string;
  cgpi: string;
  location: string;
}

export const experienceList: ExperienceItem[] = [
  {
    role: "Freelance Full Stack Developer",
    period: "May 2026 – Present",
    location: "Mumbai, India",
    summary:
      "Working independently and collaboratively on client projects involving business websites and web applications.",
    responsibilities: [
      "Frontend development",
      "Backend API development",
      "Database integration",
      "Admin dashboards",
      "Application functionality",
      "Email integration",
      "PDF generation",
      "Deployment",
      "Client communication",
      "Requirements analysis",
    ],
  },
];

export const educationInfo: EducationInfo = {
  degree: "Bachelor of Engineering in Computer Science Engineering",
  specialization: "Artificial Intelligence & Machine Learning",
  college: "VIVA Institute of Technology, Virar",
  graduationYear: "2026",
  cgpi: "7.62",
  location: "Mumbai, Maharashtra, India",
};
