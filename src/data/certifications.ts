export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  previewImage: string;
  pdfUrl: string;
}

export const certifications: Certification[] = [
  {
    id: "ingenious-2025",
    title: "INGENIOUS 2025 — 2nd Place (Project Showcase)",
    issuer: "VIVA Institute of Technology · Dept. of CSE (AI & ML)",
    date: "5th April 2025",
    description:
      "Certificate of Appreciation awarded to Smit Chavan (Mati Mitra) for securing 2nd place in the project, poster, and video showcase competition Ingenious 2025.",
    previewImage: "/certificates/cert-4.png",
    pdfUrl: "/certificates/cert-4.pdf",
  },
  {
    id: "techchase-2025",
    title: "TECHCHASE 2025 — Organizing Member",
    issuer: "VIVA Institute of Technology · Dept. of CSE (AI & ML)",
    date: "22nd & 23rd August 2025",
    description:
      "Certificate of Appreciation awarded to Smit Chavan for dedication and service as an Organizing Member of Kaalantar: The Hidden Mystery during TECHCHASE 2025.",
    previewImage: "/certificates/cert-3.png",
    pdfUrl: "/certificates/cert-3.pdf",
  },
  {
    id: "sih-internal-2024",
    title: "Smart India Hackathon 2024 — Internal Hackathon",
    issuer: "VIVA Institute of Technology · MoE's Innovation Cell & AICTE",
    date: "4th September 2024",
    description:
      "Certificate awarded to Smit Chavan of team Krushisakha for participating in the Campus Internal Hackathon for Smart India Hackathon 2024.",
    previewImage: "/certificates/cert-2.png",
    pdfUrl: "/certificates/cert-2.pdf",
  },
  {
    id: "hitaishi-2024",
    title: "HITAISHI 2024 — First Place (Kho-Kho)",
    issuer: "VIVA Institute of Technology & VIVA Institute of Management & Research",
    date: "2024",
    description:
      "Certificate of Appreciation awarded to Smit Chavan (SE-AIML) for securing First place in the Kho-Kho event at HITAISHI 2024.",
    previewImage: "/certificates/cert-1.png",
    pdfUrl: "/certificates/cert-1.pdf",
  },
];
