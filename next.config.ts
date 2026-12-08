import type { NextConfig } from "next";
import postsData from "./src/data/posts.json";

// Generate redirects for old WordPress blog URLs (root-level) to /blog/slug
const blogRedirects = (postsData as { slug: string }[]).map((post) => ({
  source: `/${post.slug}`,
  destination: `/blog/${post.slug}`,
  permanent: true,
}));

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'd2vm0l3c6tu9qp.cloudfront.net' },
      { protocol: 'https', hostname: 'media.anytime-soccer.com' },
      { protocol: 'https', hostname: 'img.mailinblue.com' },
      { protocol: 'https', hostname: 'pacificfc.org' },
    ],
  },
  async redirects() {
    return [
      {
        source: '/best-youth-soccer-tournaments',
        destination: '/blog/4-best-european-youth-soccer-tournaments',
        permanent: true,
      },
      {
        source: '/blog/best-youth-soccer-tournaments',
        destination: '/blog/4-best-european-youth-soccer-tournaments',
        permanent: true,
      },
      {
        source: '/blog/15-minute-daily-soccer-routine',
        destination: '/blog/the-15-minute-daily-soccer-routine-i-used-to-train-my-sons-rec-to-academy',
        permanent: true,
      },
      {
        source: '/blog/free-7-day-soccer-skills-challenge',
        destination: '/free-soccer-drills-for-kids',
        permanent: true,
      },
      {
        source: '/free-7-day-soccer-skills-challenge',
        destination: '/free-soccer-drills-for-kids',
        permanent: true,
      },
      {
        source: '/start-training-with-anytime-soccer-training',
        destination: '/pricing',
        permanent: true,
      },
      {
        source: '/coming',
        destination: '/pricing',
        permanent: true,
      },
      {
        source: '/podcast/soccer-training-starts-at-home',
        destination: '/blog/soccer-training-starts-at-home-best-practice-happens-before-practice',
        permanent: true,
      },
      // Old URLs found broken in the 2026-12-08 crawl
      { source: '/when-should-my-child-leave-rec-for-competitive-soccer', destination: '/blog/the-difference-between-recreational-and-competitive-soccer-explained', permanent: true },
      { source: '/five-reasons-soccer-players-must-practice-ball-mastery', destination: '/blog/five-pillars-of-ball-mastery', permanent: true },
      { source: '/us-soccer-coaching-licenses-guide', destination: '/blog/a-complete-guide-to-soccer-coaching-licenses-in-the-usa', permanent: true },
      { source: '/soccer-coaching-licenses-usa', destination: '/blog/a-complete-guide-to-soccer-coaching-licenses-in-the-usa', permanent: true },
      { source: '/soccer-tactical-models-drills-guide', destination: '/blog/soccer-dads-guide-top-10-game-models-every-parent-and-coach-should-know', permanent: true },
      { source: '/learn-the-first-steps-to-unlocking-your-childs-soccer-potential-secrets-to-effective-training-that-experts-dont-share', destination: '/blog/essential-tips-for-structuring-your-childs-soccer-training', permanent: true },
      { source: '/free-30-day-juggling-training-session', destination: '/programs/juggling', permanent: true },
      { source: '/1v1-soccer-games-against-friends', destination: '/blog/day-4-play-1v1-against-teammates-friends-family', permanent: true },
      { source: '/category/our-programs', destination: '/our-programs', permanent: true },
      { source: '/category/podcast', destination: '/podcast', permanent: true },
      { source: '/most-expensive-cities-youth-soccer-2026', destination: '/blog/most-least-expensive-us-cities-for-club-soccer-in-2026-cost-guide', permanent: true },
      { source: '/balancing-fun-skill-development-youth-soccer', destination: '/blog/the-elephant-in-the-room-balancing-fun-and-skill-development', permanent: true },
      { source: '/balancing-fun-and-skill-development-soccer', destination: '/blog/the-elephant-in-the-room-balancing-fun-and-skill-development', permanent: true },
      { source: '/best-soccer-rebounders-2025', destination: '/blog/5-best-soccer-rebounders-for-players-and-coaches-in-2025', permanent: true },
      { source: '/what-if-your-child-played-soccer-in-manchester-england', destination: '/blog/what-if-your-child-played-soccer-in-luton-town-england', permanent: true },
      { source: '/soccer-development-milestones-by-age', destination: '/blog/soccer-development-milestones-by-age-what-your-child-should-know-at-every-stage', permanent: true },
      { source: '/1000-touch-ball-mastery', destination: '/blog/anytime-soccer-training-1000-touch-ball-mastery-program', permanent: true },
      { source: '/learn-how-anytime-soccer-trainings-video-format-improves-player-development', destination: '/blog/anytime-soccer-trainings-video-format', permanent: true },
      { source: '/7-best-soccer-training-apps-for-players-and-coaches-2024', destination: '/blog/9-best-soccer-training-apps-for-players-and-coaches-2024', permanent: true },
      { source: '/barefoot-soccer-training-complete-guide', destination: '/blog/back-to-basics-how-barefoot-soccer-training-is-changing-the-game', permanent: true },
      { source: '/college-soccer-showcases-guide', destination: '/blog/the-complete-college-soccer-showcase-guide-top-10-for-boys-top-10-for-girls-by-region-2026', permanent: true },
      { source: '/complete-mls-academy-rankings-2026', destination: '/blog/complete-mls-academy-rankings-mls-next-vs-ecnl-2026', permanent: true },
      { source: '/10-great-small-college-soccer-programs', destination: '/blog/10-great-college-soccer-programs-youve-probably-never-heard-of', permanent: true },
      { source: '/score-big-with-these-fun-and-engaging-soccer-drills-and-games-for-kids', destination: '/blog/4-fun-soccer-drills-games-to-keep-kids-engaged', permanent: true },
      { source: '/podcast/master-the-basics-first-why-core-soccer-skills-matter-more-than-training-formats', destination: '/podcast', permanent: true },
      { source: '/podcast/the-idiot-parents-guide-to-training-your-own-child', destination: '/blog/the-idiot-parents-guide-to-training-your-own-child', permanent: true },
      { source: '/30-day-plan', destination: '/free-30-day-training-plan', permanent: true },
      { source: '/six-mistakes-all-parents-trainers-and-coachesshould-avoid', destination: '/blog/six-mistakes-all-parents-should-avoid', permanent: true },
      { source: '/complete-in-home-soccer-training-guide', destination: '/blog/the-definitive-guide-to-in-home-soccer-training', permanent: true },
      { source: '/in-home-soccer-training-guide', destination: '/blog/the-definitive-guide-to-in-home-soccer-training', permanent: true },
      { source: '/improve-your-close-control-dribbling-with-one-drill', destination: '/blog/this-one-drill-will-improve-your-close-control-dribbling', permanent: true },
      { source: '/honoring-the-legacy-of-pele', destination: '/blog/celebrating-the-life-of-pele', permanent: true },
      { source: '/celebrating-pele-a-tribute-to-the-king-on-the-day-of-his-passing', destination: '/blog/celebrating-the-life-of-pele', permanent: true },
      { source: '/unleashing-the-potential-8-essential-traits-of-elite-youth-soccer-players', destination: '/blog/4-essential-skills-for-youth-soccer-players', permanent: true },
      { source: '/ball-mastery-drills-10-minutes', destination: '/blog/10-ball-mastery-drills-your-child-can-do-in-10-minutes', permanent: true },
      { source: '/how-to-train-your-child-in-soccer', destination: '/blog/how-to-train-your-child-in-soccer-even-if-you-never-played', permanent: true },
      { source: '/fivestar-cone-dribble', destination: '/blog/fivestar', permanent: true },
      { source: '/1v1-domination-change-direction-series', destination: '/programs/1v1-finishing', permanent: true },
      { source: '/score-big-the-power-of-1v1-soccer-games-for-kids', destination: '/blog/1v1-soccer-battles-score-series', permanent: true },
      { source: '/stop-wasting-time-searching-youtube', destination: '/blog/stop-wasting-time-searching-youtube-and-try-this-ball-mastery-drill-for-free', permanent: true },
      { source: '/9-tips-on-raising-successful-soccer-players-insights-from-a-soccer-dad', destination: '/blog/tips-on-raising-successful-soccer-players-insights-from-a-soccer-dad', permanent: true },
      { source: '/complete-guide-to-youth-soccer-player-cards-2026', destination: '/blog/everything-you-need-to-know-about-player-cards-in-youth-soccer', permanent: true },
      { source: '/top-soccer-drills-for-10-year-olds-improve-your-childs-skills-with-anytime-soccer-training', destination: '/blog/4-tips-to-help-your-10-year-old-improve-their-soccer-skills', permanent: true },
      { source: '/college-soccer-id-camps-guide', destination: '/blog/complete-guide-to-college-soccer-id-camps-top-programs-for-boys-girls-by-region-2026', permanent: true },
      { source: '/hbcu-soccer-programs-guide', destination: '/blog/complete-hbcu-soccer-guide-all-programs-by-region-2026', permanent: true },
      { source: '/debunking-the-myths-10-misconceptions-about-early-sports-specialization', destination: '/blog/10-misconceptions-about-early-sports-specialization', permanent: true },
      { source: '/the-forgotten-importance-of-free-play', destination: '/blog/the-importance-of-free-play', permanent: true },
      { source: '/elevate-your-soccer-game-by-mastering-the-7-cs-of-dribbling', destination: '/blog/do-you-practice-the-the-7-cs-of-dribbling', permanent: true },
      { source: '/the-ultimate-guide-to-dynamic-soccer-warm-ups-for-kids', destination: '/blog/prevent-injuries-and-play-longer-the-importance-of-dynamic-warm-ups-in-soccer', permanent: true },
      { source: '/soccer-chasing-anytime-soccer-fun-games-series', destination: '/blog/4-fun-soccer-drills-games-to-keep-kids-engaged', permanent: true },
      { source: '/6-drills-to-improve-your-ball-control-dribbling-and-foot-skills', destination: '/blog/5-drills-to-improve-your-ball-control-dribbling-and-foot-skills', permanent: true },
      { source: '/figure-8-dribbling-ball-mastery-series', destination: '/blog/anytime-soccer-training-figure-8-dribbling-program', permanent: true },
      { source: '/help-bring-anytime-soccer-training-to-your-team-for-free-:rest', destination: '/blog/help-bring-anytime-soccer-training-to-your-team-for-free', permanent: true },
      { source: '/blog/help-bring-anytime-soccer-training-to-your-team-for-free-:rest', destination: '/blog/help-bring-anytime-soccer-training-to-your-team-for-free', permanent: true },
      { source: '/blogs/:slug', destination: '/blog/:slug', permanent: true },
      { source: '/tag/:path*', destination: '/blog', permanent: true },
      { source: '/category/:path*', destination: '/blog', permanent: true },
      {
        source: '/wp-login.php',
        destination: 'https://media.anytime-soccer.com/wp-login.php',
        permanent: false,
      },
      {
        source: '/wp-admin/:path*',
        destination: 'https://media.anytime-soccer.com/wp-admin/:path*',
        permanent: false,
      },
...blogRedirects,
    ];
  },
};

export default nextConfig;
