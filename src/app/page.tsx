import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://danishalfattah.vercel.app/#website",
      url: "https://danishalfattah.vercel.app",
      name: "Muhammad Danish Alfattah Lubis",
      description:
        "Portfolio of Muhammad Danish Alfattah Lubis — Informatics Engineering at University of Brawijaya.",
      publisher: {
        "@id": "https://danishalfattah.vercel.app/#person",
      },
    },
    {
      "@type": "Person",
      "@id": "https://danishalfattah.vercel.app/#person",
      name: "Muhammad Danish Alfattah Lubis",
      url: "https://danishalfattah.vercel.app",
      jobTitle: "Software Engineer",
      description:
        "Final-year Informatics Engineering student at University of Brawijaya building backend APIs and full-stack web applications.",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Brawijaya",
      },
      sameAs: [
        "https://github.com/danishalfattah",
        "https://www.linkedin.com/in/danishalfattah/",
        "https://www.instagram.com/danishalfattah/",
      ],
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Kotlin",
        "Node.js",
        "Firebase",
        "MongoDB",
        "PostgreSQL",
        "MySQL",
        "Prisma",
        "Docker",
        "AWS",
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <Navbar />
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
