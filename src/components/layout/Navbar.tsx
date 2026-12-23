"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "about", href: "/#about", id: "about" },
  { label: "what i build with", href: "/#skills", id: "skills" },
  { label: "work", href: "/#work", id: "work" },
  { label: "experience", href: "/#experience", id: "experience" },
  { label: "open source", href: "/#open-source", id: "open-source" },
  { label: "contact", href: "/#contact", id: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    // The inline script in layout.tsx applies the saved theme before paint;
    // here we only mirror it into state.
    const syncTheme = () => {
      setDark(document.documentElement.classList.contains("dark"));
    };
    syncTheme();
    window.addEventListener("sc-theme-change", syncTheme);
    return () => window.removeEventListener("sc-theme-change", syncTheme);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["home", ...navItems.map((i) => i.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;
    const pendingTarget = window.sessionStorage.getItem("sc_scroll_target");
    if (pendingTarget) {
      window.sessionStorage.removeItem("sc_scroll_target");
      const el = document.getElementById(pendingTarget);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 80);
      }
    }
  }, [pathname]);

  const navigateToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    if (id === "top") {
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (window.location.hash) {
          window.history.replaceState(null, "", "/");
        }
      } else {
        router.push("/");
      }
      return;
    }

    setActiveSection(id);
    if (pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
    } else {
      window.sessionStorage.setItem("sc_scroll_target", id);
      router.push("/");
    }
  };

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
    window.dispatchEvent(new Event("sc-theme-change"));
  };

  return (
    <header className="wide-line sticky top-0 z-40 flex h-14 items-center justify-between bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] px-[var(--pad)] backdrop-blur-md">
      <Link
        href="/"
        onClick={(e) => navigateToSection(e, "top")}
        aria-label="smit chavan, back to the top"
        className="font-serif-editorial text-2xl italic leading-none tracking-[-0.01em] text-[var(--fg)] transition-opacity hover:opacity-75"
      >
        s.
      </Link>

      <nav aria-label="site" className="flex items-center gap-0.5 sm:gap-1">
        {navItems.map((item) => {
          const isActive =
            pathname === "/"
              ? activeSection === item.id
              : item.id === "work" && pathname.startsWith("/projects");

          return (
            <Link
              key={item.id}
              href="/"
              onClick={(e) => navigateToSection(e, item.id)}
              className={cn(
                "rounded-[8px] px-2 py-1.5 text-[13px] whitespace-nowrap transition-colors duration-150 sm:px-2.5 sm:text-[14px]",
                // Phones keep the four core links; these two show from tablet width up
                item.id === "skills" && "hidden sm:inline-block",
                item.id === "open-source" && "hidden md:inline-block",
                isActive
                  ? "bg-[var(--hover)] text-[var(--fg)]"
                  : "text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)]"
              )}
            >
              {item.label}
            </Link>
          );
        })}

        <span
          className="mx-1.5 h-4 w-px bg-[var(--line-2)]"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="switch between light and dark"
          className="grid h-8 w-8 place-items-center rounded-[8px] text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--fg)]"
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </nav>
    </header>
  );
}
