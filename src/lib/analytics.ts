/**
 * analytics.ts
 * Typed GA4 event helpers — semua custom event tracking dipusatkan di sini.
 * Gunakan fungsi-fungsi ini di seluruh komponen.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Low-level wrapper — safely fires a GA4 event */
function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}

// ─── Navigation ────────────────────────────────────────────────────────────

/** Klik link navigasi di Navbar (ABOUT, PROJECTS, CONTACT) */
export function trackNavClick(section: string) {
  trackEvent("nav_click", { section });
}

/** Klik tombol "CONTACT ME" (arrow) di Navbar */
export function trackNavContactClick() {
  trackEvent("nav_contact_click");
}

// ─── Hero ───────────────────────────────────────────────────────────────────

// (tidak ada CTA di hero, cukup page_view otomatis)

// ─── About ──────────────────────────────────────────────────────────────────

/** Section About mulai terlihat di viewport */
export function trackAboutSectionView() {
  trackEvent("section_view", { section_name: "about" });
}

// ─── Projects ───────────────────────────────────────────────────────────────

/** Section Projects mulai terlihat di viewport */
export function trackProjectsSectionView() {
  trackEvent("section_view", { section_name: "projects" });
}

/** Klik card project dari homepage / projects page */
export function trackProjectCardClick(projectTitle: string, projectSlug: string) {
  trackEvent("project_card_click", {
    project_title: projectTitle,
    project_slug: projectSlug,
  });
}

/** Klik "VIEW ALL PROJECTS" */
export function trackViewAllProjectsClick() {
  trackEvent("view_all_projects_click");
}

/** Klik "LIVE WEBSITE" di halaman detail project */
export function trackProjectLiveLinkClick(projectTitle: string, url: string) {
  trackEvent("project_live_link_click", {
    project_title: projectTitle,
    url,
  });
}

/** Klik "GITHUB REPO" di halaman detail project */
export function trackProjectGithubClick(projectTitle: string, url: string) {
  trackEvent("project_github_click", {
    project_title: projectTitle,
    url,
  });
}

/** Navigasi prev/next project */
export function trackProjectNavigation(
  direction: "prev" | "next",
  targetTitle: string
) {
  trackEvent("project_navigation", { direction, target_title: targetTitle });
}

// ─── Contact ────────────────────────────────────────────────────────────────

/** Section Contact mulai terlihat di viewport */
export function trackContactSectionView() {
  trackEvent("section_view", { section_name: "contact" });
}

/** Klik Email CTA */
export function trackEmailClick() {
  trackEvent("email_click", { method: "mailto" });
}

/** Klik Download CV */
export function trackCVDownload() {
  trackEvent("cv_download");
}

/** Klik link sosial media */
export function trackSocialClick(platform: string) {
  trackEvent("social_click", { platform });
}
