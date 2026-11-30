"use client";

import ScrollReveal from "./ScrollReveal";

interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tools: string[];
}

const experiences: Experience[] = [
  {
    company: "PT Socfin Indonesia (SOCFINDO)",
    role: "IT Intern",
    period: "Jul 2026 — Sep 2026",
    location: "Medan · On-site",
    summary:
      "Part of a four-person intern team migrating the company's internal helpdesk from VersaSRS to osTicket and extending it with custom modules.",
    highlights: [
      "Built an ETL pipeline from SQL Server to MySQL with ID mapping and reconciliation checks to keep reruns duplicate-free (67,000+ tickets and 142,000+ attachments in production)",
      "Developed custom osTicket modules: asset management with ticket linking, multi-level escalation rules per department, notification logs, ticket billing, and email logs",
      "Ran end-to-end testing and UAT, deployed to production, and handled knowledge transfer to the internal IT team",
    ],
    tools: ["PHP", "MySQL", "SQL Server", "osTicket", "ETL"],
  },
  {
    company: "Temucita",
    role: "Software Engineer Intern",
    period: "Apr 2026 — Jul 2026",
    location: "Remote",
    summary:
      "Worked on the Session Booking feature of a mental health platform where users browse, book, and pay for counseling sessions.",
    highlights: [
      "Built the session and booking APIs with Next.js, TypeScript, Prisma, and PostgreSQL",
      "Implemented slot-hold logic during checkout using Serializable transactions with retries to prevent double-booking under concurrent requests",
      "Containerized the backend with Docker and deployed it to Amazon ECS via ECR, with configuration managed in AWS Secrets Manager",
    ],
    tools: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Docker", "AWS"],
  },
  {
    company: "Pemerintah Desa Slamparejo",
    role: "Full-Stack Web Developer (KKN)",
    period: "Jul 2025 — Aug 2025",
    location: "Malang · On-site",
    summary:
      "Digital project during the university Community Service Program (KKN).",
    highlights: [
      "Built the official village website to improve public access to village information and services",
      "Developed a custom CMS so village officials can publish and update content without a developer",
    ],
    tools: ["Next.js", "REST API", "Custom CMS"],
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full overflow-hidden py-24 md:py-36"
      style={{ background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)" }}
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-12">
        <ScrollReveal>
          <p
            className="mb-4 text-[10px] font-semibold tracking-[0.35em] uppercase text-white/40"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            {"// EXPERIENCE"}
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2
            className="mb-16 text-white uppercase leading-[0.95]"
            style={{
              fontFamily: "var(--font-anton), sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 72px)",
              letterSpacing: "0.03em",
            }}
          >
            WHERE I&apos;VE
            <br />
            <span className="text-white/50">WORKED</span>
          </h2>
        </ScrollReveal>

        <ol className="border-t border-white/10">
          {experiences.map((exp, i) => (
            <li key={exp.company} className="border-b border-white/10">
              <ScrollReveal delay={i * 0.1}>
                <div
                  className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-10"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  <div className="md:col-span-4">
                    <p className="text-[10px] font-medium tracking-[0.2em] text-white/40 uppercase">
                      {exp.period}
                    </p>
                    <h3
                      className="mt-2 text-2xl text-white uppercase md:text-3xl"
                      style={{
                        fontFamily: "var(--font-anton), sans-serif",
                        letterSpacing: "0.03em",
                      }}
                    >
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm text-white/70">{exp.company}</p>
                    <p className="mt-1 text-xs text-white/40">{exp.location}</p>
                  </div>

                  <div className="md:col-span-8">
                    <p className="mb-4 text-base leading-relaxed text-white/60">
                      {exp.summary}
                    </p>
                    <ul className="mb-6 space-y-2">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-white/50"
                        >
                          <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium tracking-[0.15em] text-white/60 uppercase"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
