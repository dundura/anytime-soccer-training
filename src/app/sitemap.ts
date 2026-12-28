import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/posts";
import { getIndexableCatchAllSlugs } from "@/lib/pages";
import { getTotalPages } from "@/lib/blogArchive";
import { MOVES } from "@/data/moves";

const BASE = "https://www.anytime-soccer.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const blogSlugs = getAllSlugs();
  // Team "getting started" pages are noindex and left out (see isTeamGettingStartedPage)
  const catchAllSlugs = getIndexableCatchAllSlugs().filter((s) => s !== "getting-started-with-anytime-soccer-training") /* 301s to the blog post */;

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    ...[
      "pricing", "for-coaches", "compare", "best-soccer-training-app-for-kids",
    ].map((p) => ({
      url: `${BASE}/${p}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    // Skill Moves library (2026-12-20)
    ...["moves", ...MOVES.map((m) => `moves/${m.slug}`)].map((p) => ({
      url: `${BASE}/${p}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...[
      "programs/ball-mastery", "programs/juggling", "programs/dribbling",
      "programs/wall-passing", "programs/1v1-finishing",
    ].map((p) => ({
      url: `${BASE}/${p}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...[
      "blog", "camps", "contact", "podcast",
      "free-training-plan", "free-resource-hub", "free-soccer-drills-for-kids", "free-10-minute-ball-mastery-session",
      "for-coaches-learn", "club-partnership", "getting-started",
      "getting-started-guide-for-parents-anytime-soccer-training",
      "coach-onboarding", "homework", "install", "our-picks",
      "guest-playing-guide", "dribbling-program", "elite-academy-report",
      "must-have-guide-for-serious-soccer-parents", "soccer-development-scorecard",
      "creating-an-account", "soccer-training-survey",
      "competitions-worksheet", "tournament-budget-worksheet",
      "soccer-club-cost-calculator", "coach-salary-schedule",
      // Free resource landing pages (dedicated routes since 2026-12-18)
      "free-soccer-training-videos-100-youtube-drills-by-age-group",
      "the-most-important-skill-in-youth-soccer", "20-questions-every-parent-should-ask",
      "become-a-rec-coach-superhero", "everything-you-need-to-know-about-guest-playing",
      "monopoly-addressing-issues-facing-youth-soccer-ebook", "the-parent-trainers-playbook",
      "everything-you-need-to-know-about-player-cards",
    ].map((p) => ({
      url: `${BASE}/${p}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  // Posts that now 301 elsewhere (SEO Phase 3, 2026-12-08)
  const redirected = new Set([
    "9-best-soccer-training-apps-for-players-and-coaches-2024",
    "9473-2",
    "8974-2",
    "help-bring-anytime-soccer-training-to-your-team-for-free",
    "7-best-soccer-coaching-apps",
    "5-best-soccer-rebounders-for-players-and-coaches-in-2025",
    // SEO check 2026-12-20: these 301 too
    "free-7-day-soccer-skills-challenge",
    // Exact duplicates, 301 to full versions (2026-12-20)
    "the-hidden-problem-with-overcrowded-soccer-practices-2",
    "the-idiot-parents-guide-to-training-your-own-child",
  ]);
  const blogPages: MetadataRoute.Sitemap = blogSlugs.filter((slug) => !redirected.has(slug)).map((slug) => ({
    url: `${BASE}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Paginated blog archive (/blog/page/2..N) so every post is reachable
  const blogArchivePages: MetadataRoute.Sitemap = Array.from({ length: Math.max(0, getTotalPages() - 1) }, (_, i) => ({
    url: `${BASE}/blog/page/${i + 2}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.4,
  }));

  const catchAllPages: MetadataRoute.Sitemap = catchAllSlugs.map((slug) => ({
    url: `${BASE}/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticPages, ...blogPages, ...blogArchivePages, ...catchAllPages];
}
