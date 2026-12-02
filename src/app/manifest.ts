import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Muhammad Danish Alfattah Lubis — Portfolio",
    short_name: "Muhammad Danish Alfattah Lubis",
    description:
          "Portfolio of Muhammad Danish Alfattah Lubis, a full-stack software engineer and final-year Informatics Engineering student at Universitas Brawijaya. Web, mobile, and AI projects built with Next.js, TypeScript, PostgreSQL, Docker, and AWS.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
