import type { ReactNode } from "react";
import {
  Bot,
  BrainCircuit,
  Cloud,
  Database,
  FileCode2,
  KeyRound,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
} from "lucide-react";

function Svg({
  children,
  viewBox = "0 0 24 24",
}: {
  children: ReactNode;
  viewBox?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      {children}
    </svg>
  );
}

const BRAND_ICONS: Record<string, ReactNode> = {
  C: (
    <Svg>
      <path
        d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
        fill="#00599C"
      />
      <path
        d="M15.4 9.2A4.4 4.4 0 1 0 15.4 14.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </Svg>
  ),
  "C++": (
    <Svg>
      <path
        d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
        fill="#00599C"
      />
      <path
        d="M13 9.4A3.8 3.8 0 1 0 13 14.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M14.3 12h2.8M15.7 10.6v2.8M17.8 12h2.4M19 10.8v2.4"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </Svg>
  ),
  Java: (
    <Svg>
      <path
        d="M8.5 16.5c3.5.9 7.8.4 8.7-.6.8-.9-1.4-1.5-1.4-1.5s2.8.4 3.1 1.6c.4 1.5-3.6 2.7-10.4 1.8"
        fill="#5382A1"
      />
      <path
        d="M9.6 13.8c2.6.5 5.6.2 6.2-.5.6-.7-1.1-1.1-1.1-1.1s2.1.3 2.3 1.2c.3 1.1-2.6 2-7.4 1.3M11.6 4.2c1.8 1.5-.4 3.1-1 4.4-.5 1 .4 2 1.4 2.7-.8-.9-1-1.8-.4-2.8.8-1.3 2-2.5 0-4.3ZM14.5 5.7c1.2 1.2-.2 2.4-.7 3.4-.4.8.2 1.5.9 2-.6-.7-.7-1.4-.2-2.2.6-1 1.4-1.9 0-3.2Z"
        fill="#E76F00"
      />
      <path
        d="M6.8 19.2c3.8.7 8.8.4 10.4-.5"
        fill="none"
        stroke="#5382A1"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </Svg>
  ),
  Python: (
    <Svg>
      <path
        d="M11.9 2.5c-3.3 0-3.1 1.4-3.1 1.4v2.1h3.2v.8H6.8S4 6.5 4 10.9c0 4.3 2.5 4.2 2.5 4.2h1.5v-2s-.1-2.5 2.4-2.5h4.2s2.3.1 2.3-2.3V4.8s.4-2.3-5-2.3Z"
        fill="#3776AB"
      />
      <path
        d="M12.1 21.5c3.3 0 3.1-1.4 3.1-1.4V18H12v-.8h5.2s2.8.3 2.8-4.1c0-4.3-2.5-4.2-2.5-4.2H16v2s.1 2.5-2.4 2.5H9.4s-2.3-.1-2.3 2.3v3.5s-.4 2.3 5 2.3Z"
        fill="#FFD43B"
      />
      <circle cx="10.2" cy="4.7" r="0.85" fill="#FFFFFF" />
      <circle cx="13.8" cy="19.3" r="0.85" fill="#FFFFFF" />
    </Svg>
  ),
  JavaScript: (
    <Svg>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
      <path
        d="M11.1 11.4v4.9c0 1.4-.75 2.1-1.95 2.1-.8 0-1.4-.35-1.75-1M18 12.6c-.3-.7-.95-1.1-1.85-1.1-1.05 0-1.75.55-1.75 1.35 0 1.8 3.75 1.1 3.75 3.3 0 1.1-.9 1.85-2.2 1.85-1.1 0-1.9-.45-2.35-1.2"
        fill="none"
        stroke="#1E1E1E"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </Svg>
  ),
  TypeScript: (
    <Svg>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6" />
      <path
        d="M6.6 11.5h4.8M9 11.5v6.4M18 12.6c-.3-.7-.95-1.1-1.85-1.1-1.05 0-1.75.55-1.75 1.35 0 1.8 3.75 1.1 3.75 3.3 0 1.1-.9 1.85-2.2 1.85-1.1 0-1.9-.45-2.35-1.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
    </Svg>
  ),
  SQL: <Database className="h-4 w-4 text-[#0284C7]" strokeWidth={1.9} />,
  HTML5: (
    <Svg>
      <path
        d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3Z"
        fill="#E34F26"
      />
      <path
        d="M15.8 7.3H8.3l.3 3.4h6.8l-.5 4.9-2.9.85-2.9-.85-.2-2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  CSS3: (
    <Svg>
      <path
        d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3Z"
        fill="#1572B6"
      />
      <path
        d="M8.1 7.4h7.8l-.35 3.3H9m6.4 0-.5 4.9-2.9.85-2.9-.85-.2-1.9"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  "React.js": (
    <Svg>
      <circle cx="12" cy="12" r="2.1" fill="#0891B2" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.9"
        fill="none"
        stroke="#06B6D4"
        strokeWidth="1.6"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.9"
        transform="rotate(60 12 12)"
        fill="none"
        stroke="#06B6D4"
        strokeWidth="1.6"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.9"
        transform="rotate(120 12 12)"
        fill="none"
        stroke="#06B6D4"
        strokeWidth="1.6"
      />
    </Svg>
  ),
  "Next.js": (
    <Svg>
      <circle cx="12" cy="12" r="9.5" fill="currentColor" className="text-[var(--fg)]" />
      <path
        d="M8.8 15.8V8.4l7.9 9.7M15.2 8.4v5.1"
        fill="none"
        stroke="var(--bg)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  "Tailwind CSS": (
    <Svg>
      <path
        d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.46 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.46 12 7 12Z"
        fill="#06B6D4"
      />
    </Svg>
  ),
  Bootstrap: (
    <Svg>
      <rect x="2.5" y="3.5" width="19" height="17" rx="4" fill="#7952B3" />
      <path
        d="M9 7.8h3.7c1.45 0 2.4.75 2.4 1.95 0 .9-.6 1.6-1.5 1.8 1.15.2 1.9 1 1.9 2.1 0 1.35-1.1 2.3-2.7 2.3H9V7.8Zm0 3.9h3.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  "Framer Motion": (
    <Svg>
      <path
        d="M5 3.5h14v5.7H12L5 3.5Zm0 5.7h7l7 5.7H5V9.2Zm0 5.7h7v5.6l-7-5.6Z"
        fill="currentColor"
        className="text-[var(--fg)]"
      />
    </Svg>
  ),
  "Node.js": (
    <Svg>
      <path
        d="M12 2.2L20.5 7.1v9.8L12 21.8l-8.5-4.9V7.1L12 2.2Z"
        fill="#539E43"
      />
      <path
        d="M9.3 15V9l5.4 6V9"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  "Express.js": (
    <Svg>
      <rect
        x="2.5"
        y="5.5"
        width="19"
        height="13"
        rx="3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="text-[var(--fg)]"
      />
      <path
        d="M6.4 12h4c0-1.4-.9-2.2-2-2.2-1.2 0-2.1.9-2.1 2.2s.9 2.2 2.2 2.2c.8 0 1.4-.3 1.8-.8M13.2 9.9l3.6 4.2M16.8 9.9l-3.6 4.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[var(--fg)]"
      />
    </Svg>
  ),
  "REST APIs": <Webhook className="h-4 w-4 text-[#0D9488]" strokeWidth={1.9} />,
  "Socket.IO": (
    <Svg>
      <circle
        cx="12"
        cy="12"
        r="9.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="text-[var(--fg)]"
      />
      <path
        d="M13.3 6.5L8.2 12.6h4.4l-1.9 4.9 5.1-6.1h-4.4l1.9-4.9Z"
        fill="currentColor"
        className="text-[var(--fg)]"
      />
    </Svg>
  ),
  Authentication: (
    <KeyRound className="h-4 w-4 text-[#D97706]" strokeWidth={1.9} />
  ),
  Authorization: (
    <ShieldCheck className="h-4 w-4 text-[#059669]" strokeWidth={1.9} />
  ),
  CRUD: <Layers className="h-4 w-4 text-[#6366F1]" strokeWidth={1.9} />,
  MongoDB: (
    <Svg>
      <path
        d="M12 2.5s5.2 5.4 5.2 10.7c0 3.3-2.2 5.8-5.2 7.1-3-1.3-5.2-3.8-5.2-7.1C6.8 7.9 12 2.5 12 2.5Z"
        fill="#47A248"
      />
      <path
        d="M12 10.5v11"
        stroke="#B8E986"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Svg>
  ),
  MySQL: (
    <Svg>
      <circle cx="12" cy="12" r="9.5" fill="#00758F" />
      <path
        d="M7.5 14.5c1.5-3.5 4.2-6 7.5-6.2-.9 1.6-.6 3.5.8 4.8-1.8-.3-3.4.3-4.6 1.7-1.1-.8-2.3-.9-3.7-.3Z"
        fill="#FFFFFF"
      />
    </Svg>
  ),
  PostgreSQL: (
    <Svg>
      <path
        d="M7.2 11.4c-1.6-3 0-7 4.8-7s6.4 4 4.8 7c-.8 1.6-1.3 3.4-1.3 5.3 0 1.5-1.3 2.7-3.5 2.7s-3.5-1.2-3.5-2.7c0-1.9-.5-3.7-1.3-5.3Z"
        fill="#336791"
      />
      <circle cx="9.9" cy="10.2" r="0.9" fill="#FFFFFF" />
      <circle cx="14.1" cy="10.2" r="0.9" fill="#FFFFFF" />
      <path
        d="M12 12.2v4.6"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </Svg>
  ),
  Supabase: (
    <Svg>
      <path
        d="M13.5 2.8L5.2 13.4h6.7l-1.4 7.8 8.3-10.6h-6.7l1.4-7.8Z"
        fill="#3ECF8E"
      />
    </Svg>
  ),
  "Prisma ORM": (
    <Svg>
      <path
        d="M12.4 2.8L4.5 16.7l4.3 4.5 10.7-3.4L12.4 2.8Z"
        fill="#2D3748"
        className="dark:fill-[#E2E8F0]"
      />
      <path
        d="M12.4 6.2l-3.3 12.6 7.6-2.4-4.3-10.2Z"
        fill="#FFFFFF"
        className="dark:fill-[#0A0A0A]"
      />
    </Svg>
  ),
  Git: (
    <Svg>
      <path
        d="M21.1 11.1L12.9 2.9a1.3 1.3 0 0 0-1.8 0L9.4 4.6l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.2a1.5 1.5 0 1 1-1.2-.1V9.5a1.5 1.5 0 0 1-.8-2L8.5 5.4l-5.6 5.7a1.3 1.3 0 0 0 0 1.8l8.2 8.2a1.3 1.3 0 0 0 1.8 0l8.2-8.2a1.3 1.3 0 0 0 0-1.8Z"
        fill="#F05032"
      />
    </Svg>
  ),
  GitHub: (
    <Svg>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.5a9.5 9.5 0 0 0-3 18.51c.47.09.65-.2.65-.45v-1.6c-2.65.57-3.2-1.27-3.2-1.27-.44-1.1-1.06-1.4-1.06-1.4-.87-.59.06-.58.06-.58.96.07 1.46.99 1.46.99.85 1.46 2.24 1.04 2.78.79.09-.61.33-1.03.6-1.27-2.12-.24-4.34-1.06-4.34-4.71 0-1.04.37-1.89.98-2.56-.1-.24-.42-1.21.09-2.53 0 0 .8-.25 2.61.98a9.1 9.1 0 0 1 4.76 0c1.82-1.23 2.61-.98 2.61-.98.52 1.32.19 2.29.1 2.53.61.67.98 1.52.98 2.56 0 3.66-2.23 4.47-4.35 4.7.34.3.65.88.65 1.77v2.62c0 .25.17.55.65.45A9.5 9.5 0 0 0 12 2.5Z"
        fill="currentColor"
        className="text-[var(--fg)]"
      />
    </Svg>
  ),
  Postman: (
    <Svg>
      <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
      <path
        d="M15.6 8.4l-6.8 3.2 2.7 1.1 1.1 2.7 3-7Z"
        fill="#FFFFFF"
      />
    </Svg>
  ),
  Figma: (
    <Svg>
      <path d="M9 3h3v6H9a3 3 0 1 1 0-6Z" fill="#F24E1E" />
      <path d="M12 3h3a3 3 0 1 1 0 6h-3V3Z" fill="#FF7262" />
      <path d="M9 9h3v6H9a3 3 0 1 1 0-6Z" fill="#A259FF" />
      <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
      <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
    </Svg>
  ),
  Linux: <Terminal className="h-4 w-4 text-[#EAB308]" strokeWidth={1.9} />,
  Vercel: (
    <Svg>
      <path
        d="M12 4L21 19.5H3L12 4Z"
        fill="currentColor"
        className="text-[var(--fg)]"
      />
    </Svg>
  ),
  Render: (
    <Svg>
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#111827" />
      <path
        d="M7.5 16.5V8.5h4.7a2.8 2.8 0 0 1 0 5.6H9.8l4.7 2.4"
        fill="none"
        stroke="#46E3B7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  Docker: (
    <Svg>
      <path
        d="M3 13.5h16.5c-.7 3.8-3.7 6.5-8.2 6.5-4.8 0-8.3-2.5-8.3-6.5Z"
        fill="#2496ED"
      />
      <path
        d="M6.5 10h2.6v2.8H6.5zm3.2 0h2.6v2.8H9.7zm3.2 0h2.6v2.8h-2.6zm-3.2-3.2h2.6v2.8H9.7z"
        fill="#2496ED"
      />
    </Svg>
  ),
  n8n: <Workflow className="h-4 w-4 text-[#EA4B71]" strokeWidth={1.9} />,
  "Artificial Intelligence": (
    <BrainCircuit className="h-4 w-4 text-[#8B5CF6]" strokeWidth={1.9} />
  ),
  LLMs: <Bot className="h-4 w-4 text-[#0EA5E9]" strokeWidth={1.9} />,
  "Generative AI": (
    <Sparkles className="h-4 w-4 text-[#EC4899]" strokeWidth={1.9} />
  ),
  AWS: (
    <Svg>
      <path
        d="M4.5 15.2c4.5 3.3 10.5 3.3 15 0m-2-1.1 2.3.6-.6 2.2"
        fill="none"
        stroke="#FF9900"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 11.4l1.9-5.4 1.9 5.4M7.7 9.8h2.8M13.5 6l1.1 5.4 1.2-4.1 1.2 4.1 1.1-5.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[var(--fg)]"
      />
    </Svg>
  ),
  Azure: (
    <Svg>
      <path
        d="M10.7 4L4.2 19h4.6l2.3-5 4 5h4.7L13.7 11.2l2.6-7.2h-5.6Z"
        fill="#0078D4"
      />
    </Svg>
  ),
  "Mobile Development": (
    <Smartphone className="h-4 w-4 text-[#10B981]" strokeWidth={1.9} />
  ),
  "Cloud Computing": (
    <Cloud className="h-4 w-4 text-[#0284C7]" strokeWidth={1.9} />
  ),
};

export function TechIcon({ name }: { name: string }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center transition-transform duration-200 group-hover/chip:scale-110">
      {BRAND_ICONS[name] ?? (
        <FileCode2 className="h-4 w-4 text-[var(--fg-3)]" strokeWidth={1.8} />
      )}
    </span>
  );
}
