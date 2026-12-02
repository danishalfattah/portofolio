export interface Project {
    slug: string;
    title: string;
    category: string;
    year: string;
    gradient: string;
    thumbnail?: string; // Optional thumbnail image path
    summary: string; // One-line pitch shown on cards and lists
    description: string;
    client: string;
    role: string;
    duration: string;
    tools: string[];
    highlights: string[];
    link?: string; // Optional live website link
    github?: string; // Optional GitHub repository link
}

export const projects: Project[] = [
    {
        slug: "cvjitu",
        title: "CVJITU",
        category: "WEB APP · AI",
        year: "2025",
        gradient: "linear-gradient(135deg, #333 0%, #1a1a1a 50%, #555 100%)",
        thumbnail: "/projects/cvjitu-thumb.png",
        summary:
            "AI resume analyzer that scores a CV against a job description with Google Gemini, then generates an ATS-friendly PDF instantly.",
        description:
            "A web platform for building and improving CVs. Users write their CV with ATS-friendly templates, get a score from 1 to 100 with analysis and improvement suggestions from Google Gemini, and export the result as a PDF. Every version is saved in a personal CV repository, with authentication and data storage handled by Firebase.",
        client: "Competition Project",
        role: "Full-Stack Developer",
        duration: "2 months",
        tools: ["Next.js", "TypeScript", "Google Gemini API", "Firebase", "React PDF", "Shadcn UI"],
        highlights: [
            "AI CV scoring from 1 to 100 with analysis and improvement suggestions, powered by Google Gemini",
            "CV builder with ATS-friendly templates and PDF export using React PDF",
            "CV repository where users save and manage multiple versions of their CV",
            "User authentication and data storage with Firebase",
        ],
        link: "https://cvjitu.vercel.app",
        github: "https://github.com/danishalfattah/cvjitu",
    },
    {
        slug: "lapor-warga",
        title: "LAPOR WARGA",
        category: "WEB APP · CIVIC TECH",
        year: "2025",
        gradient: "linear-gradient(135deg, #111 0%, #2a2a2a 50%, #444 100%)",
        thumbnail: "/projects/lapor-warga-thumb.png",
        summary:
            "Citizen reporting prototype with a custom glassmorphism design system and an interactive map for pinning report locations.",
        description:
            "A high-fidelity frontend prototype for a citizen reporting system. Residents submit reports and pin the location on an interactive Google Maps view. The interface uses a custom glassmorphism design system built with Tailwind CSS, with page transitions and micro-animations from Framer Motion, and works on both mobile and desktop.",
        client: "Competition Project",
        role: "Frontend Engineer",
        duration: "1 month",
        tools: ["Next.js", "Framer Motion", "Google Maps API", "Tailwind CSS"],
        highlights: [
            "Custom glassmorphism design system built with Tailwind CSS",
            "Interactive Google Maps interface for pinning report locations",
            "Page transitions and micro-animations with Framer Motion",
            "Mobile-first reporting flow that also works on desktop",
        ],
        link: "https://lapor-warga.vercel.app/",
        github: "https://github.com/danishalfattah/lapor-warga",
    },
    {
        slug: "vgym",
        title: "VGYM",
        category: "WEB APP · 3D",
        year: "2025",
        gradient: "linear-gradient(135deg, #444 0%, #222 50%, #111 100%)",
        thumbnail: "/projects/vgym-thumb.png",
        summary:
            "First-person 3D virtual gym in the browser where users walk around, explore equipment, and learn which muscles each one trains.",
        description:
            "A first-person 3D virtual gym that runs in the browser. Users walk through the gym with WASD and mouse-look controls, explore 8 pieces of equipment, and look at each one to see how to use it, proper form, and the muscle groups it targets. Built with Astro, React Three Fiber, and Three.js.",
        client: "Academic Project",
        role: "Frontend Developer",
        duration: "2 months",
        tools: ["Astro", "React Three Fiber (R3F)", "Three.js", "WebGL"],
        highlights: [
            "First-person navigation with WASD movement, mouse-look, and collision detection",
            "8 interactive gym equipment models in a 3D environment",
            "Look-to-reveal panels showing usage, proper form, and targeted muscle groups",
            "Astro islands so client-side JavaScript loads only for the 3D scene",
        ],
        link: "https://vgym.ahargunyllib.dev/",
        github: "https://github.com/ahargunyllib/vgym",
    },
    {
        slug: "growth",
        title: "GROWTH",
        category: "MOBILE APP · SUSTAINABILITY",
        year: "2025",
        gradient: "linear-gradient(135deg, #222 0%, #111 50%, #3a3a3a 100%)",
        thumbnail: "/projects/growth-thumb.png",
        summary:
            "Gamified Android app that rewards users with points for depositing waste, with QR scanning and a map of nearby partners.",
        description:
            "A native Android app for waste management, built by a team of four. Users deposit waste at a nearby partner or schedule a pickup from home, earn points for every deposit, and exchange the points for rewards. Daily missions and achievements keep users coming back. The app uses QR code scanning for deposits and Google Maps to find nearby waste deposit partners.",
        client: "Academic Project",
        role: "Android Developer",
        duration: "3 months",
        tools: ["Kotlin", "Jetpack Compose", "Firebase", "Google Maps SDK", "ZXing (QR)"],
        highlights: [
            "Waste deposit flow with points that can be exchanged for rewards",
            "Daily missions and achievements as the gamification layer",
            "QR code scanning with the ZXing library",
            "Google Maps SDK integration to find nearby waste deposit partners",
        ],
        github: "https://github.com/ahargunyllib/growth",
    },
    {
        slug: "website-desa-slamparejo",
        title: "DESA SLAMPAREJO",
        category: "WEB · CMS",
        year: "2025",
        gradient: "linear-gradient(135deg, #1a1a1a 0%, #333 50%, #222 100%)",
        thumbnail: "/projects/desa-thumb.png",
        summary:
            "Official village website with a custom CMS so village officials can publish news and public information on their own.",
        description:
            "Built during the university Community Service Program (KKN) from July to August 2025. The official website for Slamparejo Village comes with a custom CMS so village officials can publish news, administrative data, and public information without a developer. The site is no longer online because the village did not renew its domain.",
        client: "Desa Slamparejo (KKN)",
        role: "Full-Stack Developer",
        duration: "1 month",
        tools: ["Next.js", "Custom CMS", "REST API"],
        highlights: [
            "Custom CMS so non-technical village staff can publish and update content on their own",
            "Village news, administrative data, and public information moved onto one website",
            "Responsive layout for desktop and mobile",
        ],
    },
    {
        slug: "vestra",
        title: "VESTRA",
        category: "WEB APP · FINTECH",
        year: "2024",
        gradient: "linear-gradient(135deg, #555 0%, #1a1a1a 50%, #333 100%)",
        thumbnail: "/projects/vestra-thumb.png",
        summary:
            "Financial literacy app for Gen Z with budgeting tools, expense tracking, and financial health scoring.",
        description:
            "A financial literacy and money management web app for Gen Z. Users set budgets, track expenses, see their cash flow in charts, and get a financial health score along with progress on their savings goals.",
        client: "Competition Project",
        role: "Frontend Engineer",
        duration: "1 month",
        tools: ["Next.js", "TypeScript", "Tailwind CSS"],
        highlights: [
            "Budgeting tools and expense tracking",
            "Charts that show users their cash flow",
            "Financial health score and savings goal tracking",
            "Responsive UI designed for a Gen Z audience",
        ],
        link: "https://vestra-intechfest.vercel.app/",
    },
];

export function getAllProjects(): Project[] {
    return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}
