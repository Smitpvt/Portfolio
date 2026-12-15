export interface Project {
  slug: string;
  number: string;
  title: string;
  industry: string;
  location?: string;
  website: string;
  websiteLabel: string;
  shortDescription: string;
  overview: string[];
  technologies: string[];
  contribution: string;
  collaborationNote?: string;
  features: string[];
  contextNote?: string;
  designDirection?: string[];
  layoutVariant: "editorial-left" | "editorial-right" | "wide-split" | "asymmetric-grid";
  visualTheme: {
    bg: string;
    accent: string;
    secondary: string;
    label: string;
  };
  image: string;
  imageAlt: string;
}

export const projects: Project[] = [
  {
    slug: "renuka-tours-and-travels",
    number: "01",
    title: "Renuka Tours & Travels",
    industry: "Travel & Tourism",
    website: "https://renukatourandtravels.com/",
    websiteLabel: "renukatourandtravels.com",
    shortDescription:
      "A business website for a travel and transportation company established in 2002, presenting tour packages, fleet details, and customer inquiry workflows.",
    overview: [
      "A full-stack business platform built for Renuka Tours & Travels, a travel and transportation company established in 2002.",
      "The platform presents the company's travel services, tour packages, customer testimonials, and an approximate fleet of 15 vehicles spanning cars, minibuses, and buses.",
      "Includes an admin dashboard backed by custom REST APIs and MongoDB Atlas for managing packages, fleet listings, testimonials, and incoming customer inquiries.",
    ],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Cloudinary",
    ],
    contribution:
      "End-to-end full-stack implementation across responsive UI, backend REST APIs, database integration, media handling, and admin dashboard.",
    features: [
      "Responsive business website",
      "Tour package management",
      "Fleet management (approx. 15 vehicles: cars, minibuses, buses)",
      "Testimonials management",
      "Customer inquiry management",
      "Admin dashboard",
      "Backend APIs and MongoDB Atlas integration",
      "Cloudinary media management",
    ],
    layoutVariant: "editorial-left",
    visualTheme: {
      bg: "#EFECE6",
      accent: "#FF5C35",
      secondary: "#171717",
      label: "TRAVEL / FLEET / ADMIN",
    },
    image: "/images/projects/renuka-tours.png",
    imageAlt: "Renuka Tours & Travels live website homepage",
  },
  {
    slug: "mhatre-traders",
    number: "02",
    title: "Mhatre Traders",
    industry: "Building Materials",
    location: "Chaul, Alibaug, Maharashtra",
    website: "https://mhatretraders.com/",
    websiteLabel: "mhatretraders.com",
    shortDescription:
      "A business website and operations platform for a building materials supplier, featuring enquiry tracking, billing, inventory logic, and PDF invoice generation.",
    overview: [
      "A business website and internal operations system designed for Mhatre Traders, a building materials supplier in Chaul, Alibaug.",
      "Built to improve digital presence while streamlining customer inquiries and day-to-day billing and inventory workflows.",
      "Enquiries are tracked in a PostgreSQL database with structured lifecycle statuses: NEW, CONTACTED, and COMPLETED.",
    ],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Supabase",
      "Prisma ORM",
    ],
    contribution:
      "Billing, inventory management, and PDF invoice generation logic.",
    collaborationNote:
      "SMTP invoice emailing was implemented collaboratively with Saniya Burande.",
    features: [
      "Responsive business website",
      "Database-backed enquiry tracking (NEW, CONTACTED, COMPLETED)",
      "Admin functionality",
      "Billing and inventory logic",
      "PDF invoice generation",
      "Email integration for sending invoices",
    ],
    layoutVariant: "editorial-right",
    visualTheme: {
      bg: "#EAECE8",
      accent: "#2C4A3E",
      secondary: "#171717",
      label: "BILLING / INVENTORY / POSTGRES",
    },
    image: "/images/projects/mhatre-traders.png",
    imageAlt: "Mhatre Traders live website homepage",
  },
  {
    slug: "natyasastra-gurukulam",
    number: "03",
    title: "Natyasastra Gurukulam",
    industry: "Education & Performing Arts",
    website: "https://natyasastragurukulam.org/",
    websiteLabel: "natyasastragurukulam.org",
    shortDescription:
      "An educational and institutional website for an organization dedicated to traditional performing arts and learning, built with motion and structured SEO.",
    overview: [
      "An institutional web presence created for Natyasastra Gurukulam, an organization focused on traditional performing arts and classical learning.",
      "Structured around a clean component architecture with intentional typography, emblem integration, fluid Framer Motion transitions, and JSON-LD structured data for search visibility.",
    ],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide Icons",
    ],
    contribution: "Frontend development, responsive layouts, motion, and SEO structured data.",
    features: [
      "Responsive institutional layouts",
      "Component-based architecture",
      "Animation and interaction implementation",
      "Typography and visual design",
      "Emblem integration",
      "SEO structured data using JSON-LD",
    ],
    layoutVariant: "wide-split",
    visualTheme: {
      bg: "#F2ECE4",
      accent: "#9B3D24",
      secondary: "#171717",
      label: "INSTITUTION / MOTION / JSON-LD",
    },
    image: "/images/projects/natyasastra-gurukulam.png",
    imageAlt: "Natyasastra Gurukulam live website homepage",
  },
  {
    slug: "sampann-resort-and-restaurant",
    number: "04",
    title: "Sampann Resort & Restaurant",
    industry: "Hospitality & Restaurant",
    location: "Chaul, Alibaug, Maharashtra",
    website: "https://sampannalibaug.com/",
    websiteLabel: "sampannalibaug.com",
    shortDescription:
      "An editorial digital platform for Sampann Resort & Restaurant in Chaul, Alibaug, pairing a terracotta-and-turquoise visual identity with categorized menus and reservations.",
    overview: [
      "A digital platform for Sampann Resort & Restaurant in Chaul, Alibaug, showcasing its dining experience, food offerings, hospitality, and interior ambience.",
      "Designed with an editorial presentation and a terracotta-and-turquoise palette that balances contemporary web design with regional character.",
      "The content spans Maharashtrian, Konkani, Indian, Tandoor, Oriental, and Continental offerings, organized around a substantial visual library of approximately 150 images including 92 food-related photographs.",
    ],
    technologies: ["Next.js", "Tailwind CSS", "Vercel"],
    contribution:
      "Frontend presentation, categorized menu showcase, gallery organization, and responsive hospitality experience deployed on Vercel.",
    features: [
      "Restaurant and resort introduction",
      "Categorized food and menu showcase (Maharashtrian, Konkani, Indian, Tandoor, Oriental, Continental)",
      "Food photography and gallery",
      "Restaurant ambience and interior showcase",
      "Guest testimonials & Google review integration",
      "Table reservation request interface",
      "Contact and location information",
      "Responsive website experience",
    ],
    designDirection: [
      "Inspired by the brand's hospitality identity",
      "Terracotta and turquoise color palette",
      "Editorial-style presentation",
      "Rich food and interior photography",
      "Balance between contemporary design and regional character",
    ],
    contextNote:
      "Worked with an image collection of approximately 150 images, including 92 food-related image files. Deployed on Vercel.",
    layoutVariant: "asymmetric-grid",
    visualTheme: {
      bg: "#F3EAE4",
      accent: "#C85A32",
      secondary: "#1A6B6E",
      label: "HOSPITALITY / EDITORIAL / VERCEL",
    },
    image: "/images/projects/sampann-resort.png",
    imageAlt: "Sampann Resort & Restaurant live website homepage",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
