export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(" ");
}

export const SITE_CONFIG = {
  name: "Smit Chavan",
  monogram: "SC.",
  role: "Full Stack Developer & Software Engineer",
  location: "Mumbai, Maharashtra, India",
  shortLocation: "MUMBAI, INDIA",
  availability: "Open to opportunities & freelance",
  emailPlaceholder: "smitchavan1104@gmail.com",
  githubPlaceholder: "https://github.com/Smitpvt",
  linkedinPlaceholder: "https://www.linkedin.com/in/smit-chavan11",
  twitterUrl: "https://x.com/Smit_1104",
  instagramUrl: "https://www.instagram.com/smit.1104/",
  resumePath: "/resume.pdf",
  // Set NEXT_PUBLIC_SITE_URL in Vercel/env for production canonical URLs
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
} as const;
