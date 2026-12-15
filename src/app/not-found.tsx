import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="px-[var(--pad)] py-20">
      <div className="rounded-[10px] border border-[var(--edge)] bg-[var(--card)] p-8">
        <p className="font-mono-tech text-xs text-[var(--muted)]">
          404 / not found
        </p>
        <h1 className="mt-3 font-serif-editorial text-4xl font-normal text-[var(--fg)]">
          Page not found.
        </h1>
        <p className="mt-3 text-[15px] leading-[1.7] text-[var(--fg-2)]">
          The page or case study you&apos;re looking for doesn&apos;t exist or
          may have been moved.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="pill !border-[var(--fg)] !bg-[var(--fg)] !text-[var(--bg)] hover:opacity-90"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>back to home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
