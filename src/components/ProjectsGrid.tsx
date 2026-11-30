"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getAllProjects, type Project } from "@/lib/projects";
import ScrollReveal from "@/components/ScrollReveal";
import { trackProjectCardClick } from "@/lib/analytics";

const inter = { fontFamily: "var(--font-inter), sans-serif" };
const anton = { fontFamily: "var(--font-anton), sans-serif" };
const mono = {
  fontFamily:
    "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace",
};

const filters = ["All", "Web", "Mobile", "AI"] as const;
type Filter = (typeof filters)[number];

function matches(project: Project, filter: Filter) {
  const category = project.category.toUpperCase();
  if (filter === "All") return true;
  if (filter === "Web") return category.startsWith("WEB");
  if (filter === "Mobile") return category.startsWith("MOBILE");
  return /\bAI\b/.test(category);
}

const PREVIEW_W = 420;
const PREVIEW_H = (PREVIEW_W * 10) / 16;
const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeHover(callback: () => void) {
  const mql = window.matchMedia(HOVER_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

export default function ProjectsGrid() {
  const projects = getAllProjects();
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);
  const [flip, setFlip] = useState(false);
  // Previews only matter on devices with a mouse; phones skip the downloads
  const canHover = useSyncExternalStore(
    subscribeHover,
    () => window.matchMedia(HOVER_QUERY).matches,
    () => false,
  );
  const listRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });

  const visible = projects.filter((p) => matches(p, filter));

  const handleMove = (e: React.MouseEvent) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = e.clientX - rect.left;
    x.set(px);
    y.set(e.clientY - rect.top);
    // Show the preview left of the cursor when there is no room on the right
    setFlip(px > rect.width - PREVIEW_W - 64);
  };

  return (
    <main className="min-h-screen w-full" style={{ background: "#111" }}>
      {/* ── Top bar ── */}
      <nav className="flex items-center justify-between px-6 py-6 md:px-12">
        <Link
          href="/"
          className="group flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase transition-colors hover:text-white"
          style={inter}
        >
          <ArrowLeft className="h-4 w-4" />
          BACK HOME
        </Link>
        <span
          className="text-sm font-semibold tracking-[0.25em] text-white uppercase"
          style={inter}
        >
          ✱ DANISH
        </span>
      </nav>

      <div className="mx-auto max-w-6xl px-6 pt-8 pb-24 md:px-12 md:pt-16">
        {/* ── Header ── */}
        <ScrollReveal>
          <p
            className="mb-4 text-[10px] font-semibold tracking-[0.35em] uppercase text-white/50"
            style={inter}
          >
            {"// ARCHIVE"}
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1
            className="mb-4 text-white uppercase leading-[0.95]"
            style={{
              ...anton,
              fontSize: "clamp(3rem, 8vw, 96px)",
              letterSpacing: "0.03em",
            }}
          >
            ALL <span className="text-white/50">PROJECTS</span>
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p
            className="max-w-md text-sm leading-relaxed text-white/50"
            style={inter}
          >
            A collection of web, mobile, and AI projects I&apos;ve designed and
            built, from competitions to community work.
          </p>
        </ScrollReveal>

        {/* ── Filters ── */}
        <ScrollReveal delay={0.2}>
          <div className="mt-10 mb-6 flex flex-wrap gap-2" role="tablist">
            {filters.map((f) => {
              const count = projects.filter((p) => matches(p, f)).length;
              const on = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-4 py-2 text-[10px] font-medium tracking-[0.18em] uppercase transition-colors ${
                    on
                      ? "border-white bg-white text-[#111]"
                      : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
                  }`}
                  style={inter}
                >
                  {f} · {count}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* ── Column labels (desktop) ── */}
        <div
          className="hidden md:grid-cols-[48px_minmax(0,1fr)_190px_210px_80px] gap-4 pb-3 text-[11px] tracking-[0.14em] text-white/40 uppercase md:grid"
          style={mono}
        >
          <span>No</span>
          <span>Project</span>
          <span>Category</span>
          <span>Stack</span>
          <span className="text-right">Year</span>
        </div>

        {/* ── Index list ── */}
        <div
          ref={listRef}
          className="relative"
          onMouseMove={handleMove}
          onMouseLeave={() => setActive(null)}
        >
          <ul className="border-b border-white/10">
            {visible.map((project, i) => (
              <li key={project.slug} className="border-t border-white/10">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group grid grid-cols-[96px_1fr] items-center gap-4 py-4 md:grid-cols-[48px_minmax(0,1fr)_190px_210px_80px] md:py-5"
                  onMouseEnter={() => setActive(project)}
                  onFocus={() => setActive(project)}
                  onBlur={() => setActive(null)}
                  onClick={() =>
                    trackProjectCardClick(project.title, project.slug)
                  }
                >
                  {/* Mobile thumbnail (no hover on touch) */}
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded-lg md:hidden"
                    style={{ background: project.gradient }}
                  >
                    {project.thumbnail && (
                      <Image
                        src={project.thumbnail}
                        alt=""
                        fill
                        sizes="96px"
                        className={
                          project.category.startsWith("MOBILE")
                            ? "object-contain"
                            : "object-cover object-top"
                        }
                      />
                    )}
                  </div>

                  <span
                    className="hidden text-[11px] tracking-[0.14em] text-white/40 transition-colors group-hover:text-white md:block"
                    style={mono}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">
                    <p
                      className="mb-1 text-[9px] tracking-[0.14em] text-white/40 uppercase md:hidden"
                      style={mono}
                    >
                      {String(i + 1).padStart(2, "0")} · {project.category} —{" "}
                      {project.year}
                    </p>
                    <h2
                      className="truncate text-[26px] leading-none text-white uppercase transition-all duration-300 md:text-[clamp(2rem,4vw,52px)] md:text-white/35 md:group-hover:translate-x-4 md:group-hover:text-white md:group-focus-visible:text-white"
                      style={{ ...anton, letterSpacing: "0.02em" }}
                    >
                      {project.title}
                    </h2>
                  </div>

                  <span
                    className="hidden text-[11px] tracking-[0.14em] text-white/45 uppercase transition-colors group-hover:text-white md:block"
                    style={mono}
                  >
                    {project.category}
                  </span>
                  <span
                    className="hidden truncate text-[11px] tracking-[0.14em] text-white/45 uppercase transition-colors group-hover:text-white md:block"
                    style={mono}
                  >
                    {project.tools.slice(0, 2).join(" · ")}
                  </span>
                  <span
                    className="hidden items-center justify-end gap-4 text-[11px] tracking-[0.14em] text-white/45 transition-colors group-hover:text-white md:flex"
                    style={mono}
                  >
                    {project.year}
                    <ArrowUpRight className="h-5 w-5 shrink-0" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Floating preview following the cursor (desktop only) */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-20 hidden md:block"
            style={{ x: springX, y: springY }}
          >
            <motion.div
              animate={
                active
                  ? { opacity: 1, scale: 1, rotate: -3 }
                  : { opacity: 0, scale: 0.85, rotate: -6 }
              }
              initial={false}
              transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] }}
              className="absolute overflow-hidden rounded-xl border border-white/15 bg-[#1a1a1a] shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
              style={{
                width: PREVIEW_W,
                height: PREVIEW_H,
                left: flip ? -PREVIEW_W - 48 : 48,
                top: -PREVIEW_H / 2,
              }}
            >
              {/* All previews stay mounted so they load before the first hover */}
              {canHover &&
                projects.map(
                  (project) =>
                    project.thumbnail && (
                      <div
                        key={project.slug}
                        className="absolute inset-0 transition-opacity duration-200"
                        style={{
                          background: project.gradient,
                          opacity: active?.slug === project.slug ? 1 : 0,
                        }}
                      >
                        <Image
                          src={project.thumbnail}
                          alt=""
                          fill
                          loading="eager"
                          sizes={`${PREVIEW_W}px`}
                          className={
                            project.category.startsWith("MOBILE")
                              ? "object-contain py-3"
                              : "object-cover object-top"
                          }
                        />
                      </div>
                    ),
                )}
            </motion.div>
            <AnimatePresence>
              {active && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[11px] font-semibold tracking-[0.15em] text-[#111]"
                  style={inter}
                >
                  VIEW
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
