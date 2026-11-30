"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects, type Project } from "@/lib/projects";
import ScrollReveal from "./ScrollReveal";
import { useEffect, useRef } from "react";
import {
  trackProjectsSectionView,
  trackProjectCardClick,
  trackViewAllProjectsClick,
} from "@/lib/analytics";

const inter = { fontFamily: "var(--font-inter), sans-serif" };
const anton = { fontFamily: "var(--font-anton), sans-serif" };
const mono = {
  fontFamily:
    "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace",
};

export default function ProjectsSection() {
  const projects = getAllProjects().slice(0, 3);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackProjectsSectionView();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full overflow-hidden py-24 md:py-36"
      style={{
        background: "linear-gradient(180deg, #1a1a1a 0%, #111 100%)",
      }}
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:mb-16 md:flex-row md:items-end">
          <div>
            <ScrollReveal>
              <p
                className="mb-4 text-[10px] font-semibold tracking-[0.35em] uppercase text-white/40"
                style={inter}
              >
                {"// PORTFOLIO"}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2
                className="text-white uppercase leading-[0.95]"
                style={{
                  ...anton,
                  fontSize: "clamp(2.5rem, 6vw, 72px)",
                  letterSpacing: "0.03em",
                }}
              >
                SELECTED
                <br />
                <span className="text-white/50">WORKS</span>
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal direction="right" delay={0.2}>
            <Link
              href="/projects"
              className="group flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase transition-opacity hover:text-white"
              style={inter}
              onClick={trackViewAllProjectsClick}
            >
              VIEW ALL PROJECTS
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 transition-colors group-hover:bg-white">
                <ArrowUpRight className="h-3.5 w-3.5 text-white transition-colors group-hover:text-[#111]" />
              </span>
            </Link>
          </ScrollReveal>
        </div>

        {/* Case studies */}
        <div>
          {projects.map((project, i) => (
            <CaseStudy
              key={project.slug}
              project={project}
              index={i}
              total={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudy({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const reversed = index % 2 === 1;
  const href = `/projects/${project.slug}`;
  const facts = [
    {
      value: project.role.replace(/ (Developer|Engineer)$/, ""),
      label: "Role",
    },
    { value: project.duration, label: "Duration" },
    { value: project.client.replace(/ Project$/, ""), label: "Context" },
  ];
  const urlLabel = project.link
    ? project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : project.slug;
  const track = () => trackProjectCardClick(project.title, project.slug);

  return (
    <article className="grid grid-cols-1 items-center gap-8 border-t border-white/10 py-12 md:grid-cols-12 md:gap-14 md:py-16">
      {/* Text */}
      <ScrollReveal
        direction={reversed ? "right" : "left"}
        className={`order-2 md:col-span-5 ${reversed ? "md:order-2" : "md:order-1"}`}
      >
        <p
          className="text-[11px] tracking-[0.2em] text-white/40 uppercase"
          style={mono}
        >
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")} — {project.category} · {project.year}
        </p>
        <h3
          className="mt-3 mb-4 text-white uppercase leading-[0.95]"
          style={{
            ...anton,
            fontSize: "clamp(2.75rem, 6vw, 88px)",
            letterSpacing: "0.02em",
          }}
        >
          {project.title}
        </h3>
        <p
          className="max-w-md text-[15px] leading-relaxed text-white/60"
          style={inter}
        >
          {project.summary}
        </p>

        <dl className="mt-7 mb-6 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-5">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse">
              <dt
                className="mt-1 text-[10px] tracking-[0.15em] text-white/40 uppercase"
                style={inter}
              >
                {fact.label}
              </dt>
              <dd
                className="text-lg text-white capitalize sm:text-xl lg:text-2xl"
                style={{ ...anton, letterSpacing: "0.02em" }}
              >
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mb-7 flex flex-wrap gap-2">
          {project.tools.slice(0, 4).map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium tracking-[0.15em] text-white/60 uppercase"
              style={inter}
            >
              {tool}
            </span>
          ))}
        </div>

        <Link
          href={href}
          className="group inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-white uppercase"
          style={inter}
          onClick={track}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4 text-[#111]" />
          </span>
          VIEW CASE STUDY
        </Link>
      </ScrollReveal>

      {/* Browser-framed screenshot */}
      <ScrollReveal
        direction={reversed ? "left" : "right"}
        delay={0.1}
        className={`order-1 md:col-span-7 ${reversed ? "md:order-1" : "md:order-2"}`}
      >
        <Link
          href={href}
          aria-label={`View ${project.title} case study`}
          className="group block overflow-hidden rounded-xl border border-white/15 bg-[#1c1c1c] shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
          onClick={track}
        >
          <div className="flex h-8 items-center gap-1.5 border-b border-white/10 bg-[#202020] px-3.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span
              className="ml-3 flex h-5 flex-1 items-center truncate rounded-md bg-white/5 px-2.5 text-[10px] text-white/45"
              style={mono}
            >
              {urlLabel}
            </span>
          </div>
          <div
            className="relative aspect-[16/10] overflow-hidden"
            style={{ background: project.gradient }}
          >
            {project.thumbnail && (
              <Image
                src={project.thumbnail}
                alt={`${project.title} screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            )}
          </div>
        </Link>
      </ScrollReveal>
    </article>
  );
}
