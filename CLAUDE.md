# Portfolio — Project Guide for Claude

Personal portfolio for **Smit Chavan** (Full Stack Developer, Mumbai, India).

## Stack & Commands
- **Framework**: Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion, Lenis, Lucide React.
- **Commands**:
  - `npm run dev` — local dev server
  - `npm run typecheck` — `tsc --noEmit`
  - `npm run lint` — `next lint`
  - `npm run build` — production build

## Architecture & Key Files
- **Shell**: `src/app/layout.tsx` wraps `<main id="top">` inside `.page` (`max-width: 720px` centered), alongside `Navbar`, `LeftMarginSidebar`, `RightMarginSidebar`, `CustomCursor`, `SmoothScroll`, and `Footer`.
- **Styling & Tokens**: `src/app/globals.css` defines light/dark CSS variables (`--bg`, `--card`, `--hover`, `--fg`, `--fg-2`, `--fg-3`, `--muted`, `--soft`, `--line`, `--line-2`, `--edge`), `.band`, `.sec`, `.sec-head.wide-line`, `.sec-body`, `.pill`, `.live-dot`, `.has-custom-cursor`, and font classes (`.font-serif-editorial`, `.font-mono-tech`, `.font-hand`).
- **Theme Sync**: Dark mode toggles `.dark` on `<html>`, persists to `localStorage("theme")`, and syncs between `Navbar.tsx` and `ProfileIdentity.tsx` via the `sc-theme-change` window event.
- **Clean URL Navigation**: `Navbar.tsx` smooth-scrolls to section IDs on `/` without appending `/#section` hashes to the URL.

## Homepage Sections (`src/app/page.tsx` order)
1. `AnimatedGardenScene.tsx` — Top `4:1` panoramic video banner (`/konoha-sunset-banner.mp4`).
2. `Hero.tsx` + `ProfileIdentity.tsx` — Editorial headline, rotating designations/thoughts, `/api/visitors` counter, Moon/Sun toggle.
3. `About.tsx` — Editorial bio + Education timeline. (`CertificationsFolder3D.tsx` is mounted in `LeftMarginSidebar.tsx`.)
4. `Skills.tsx` + `ToolkitIcons.tsx` — `"What I Build With"` filterable tech chips, typewriter intro, inline brand SVGs (`src/data/skills.ts`).
5. `Projects.tsx` + `ProjectFolderCard.tsx` — `"The Build Archive"` 2×2 folder grid (`src/data/projects.ts`) linking to `/projects/[slug]`.
6. `Experience.tsx` — `"experience"` (`src/data/experience.ts`).
7. `Exploring.tsx` + `BrainstormWhiteboard.tsx` — `"beyond the stack"` self-writing/self-erasing whiteboard with hover pause & cursor message.
8. `Interests.tsx` — `"human side"` 3×2 grid with hover-only handwritten tooltips.
9. `Contact.tsx` — `"say hi"` single-box correspondence form + email copy.

## Sidebars & Global UI
- `src/components/layout/LeftMarginSidebar.tsx` (`xl:block`, `w-[240px]`): status badge, vertical note, floating socials, `CertificationsFolder3D`, and floating handwritten margin notes.
- `src/components/layout/RightMarginSidebar.tsx` (`xl:block`, `w-[224px]`): `HIRE ME` button, margin notes, `VisitorThoughtBoard`, `SdlcCycleWidget.tsx`, and `"back up we go!"` scroll-to-top pill.
- `src/components/ui/CustomCursor.tsx`: Desktop-only Kunai cursor (`useMotionValue`), restores OS cursor over inputs and `BrainstormWhiteboard`.

## Token-Saving Guidelines
- Do **not** scan `node_modules/`, `.next/`, or binary assets in `public/`.
- Read only the specific component/data files you are auditing.
- Respect `prefers-reduced-motion` on all animations and verify changes with `npm run typecheck` and `npm run lint`.
