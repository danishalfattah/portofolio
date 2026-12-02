import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 text-white"
      style={{ background: "linear-gradient(180deg, #111 0%, #1a1a1a 100%)" }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center whitespace-nowrap text-[45vw] leading-none uppercase select-none"
        style={{
          fontFamily: "var(--font-anton), sans-serif",
          opacity: 0.05,
          filter: "blur(4px)",
        }}
      >
        404
      </span>

      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 z-0 h-[300px] w-[300px] rounded-full opacity-30 mix-blend-screen"
        style={{ background: "#444", filter: "blur(80px)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-[300px] w-[600px] rounded-full opacity-30 mix-blend-screen"
        style={{ background: "#333", filter: "blur(80px)" }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="mb-4 text-[10px] font-semibold tracking-[0.3em] uppercase opacity-40">
          Error 404
        </p>
        <h1
          className="uppercase leading-[0.9]"
          style={{
            fontFamily: "var(--font-anton), sans-serif",
            fontSize: "clamp(3rem, 9vw, 128px)",
            letterSpacing: "0.04em",
          }}
        >
          Page Not Found
        </h1>
        <p className="mt-6 max-w-sm text-sm leading-relaxed font-light text-white/60">
          The page you are looking for does not exist or has been moved.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-white px-7 py-3 text-xs font-semibold tracking-[0.2em] text-black uppercase transition-opacity hover:opacity-80"
          >
            Back to Home
          </Link>
          <Link
            href="/projects"
            className="rounded-full border border-white/20 px-7 py-3 text-xs font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:border-white/60"
          >
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
