import type { NextConfig } from "next";
import postsData from "./src/data/posts.json";

// Generate redirects for old WordPress blog URLs (root-level) to /blog/slug
const blogRedirects = (postsData as { slug: string }[]).map((post) => ({
  source: `/${post.slug}`,
  destination: `/blog/${post.slug}`,
  permanent: true,
}));

const nextConfig: NextConfig = {
  // The link-preview card reads its font and logo from disk at request time.
  outputFileTracingIncludes: { '/og-card': ['./src/app/og-card/*.ttf', './src/app/og-card/*.png'] },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'd2vm0l3c6tu9qp.cloudfront.net' },
      { protocol: 'https', hostname: 'media.anytime-soccer.com' },
      { protocol: 'https', hostname: 'www.anytime-soccer.com' }, // catalog photos in public/picks
      { protocol: 'https', hostname: 'img.mailinblue.com' },
      { protocol: 'https', hostname: 'pacificfc.org' },
    ],
  },
  async redirects() {
    return [
      // Rewritten 2026-12-28 as an honest training plan (the old post told an invented family story).
      { source: '/blog/from-backyard-to-club-team-how-one-familys-home-training-journey-changed-everything-complete-guide-training-plan', destination: '/blog/backyard-to-club-soccer-training-plan', permanent: true },
      { source: '/from-backyard-to-club-team-how-one-familys-home-training-journey-changed-everything-complete-guide-training-plan', destination: '/blog/backyard-to-club-soccer-training-plan', permanent: true },
      // Free 30-Day plan retired 2026-12-25 (Neil: "it's not needed").
      { source: '/free-30-day-plan', destination: '/free-training-plan', permanent: true },
      { source: '/free-30-day-training-plan', destination: '/free-training-plan', permanent: true },
      // How It Works retired 2026-12-19: the three steps now live on the homepage at #tonight.
      { source: '/freebook', destination: '/the-most-important-skill-in-youth-soccer', permanent: true },
      { source: '/how-it-works', destination: '/#tonight', permanent: true },
      { source: '/how-it-works/index.html', destination: '/#tonight', permanent: true },
      // Merch page removed 2026-12-18 (Neil).
      { source: '/merch', destination: '/free-resource-hub', permanent: true },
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
        destination: '/free-training-plan', // the 10-Minute Ball Mastery 7-Day Plan (Neil 2026-12-23)
        permanent: true,
      },
      {
        source: '/free-7-day-soccer-skills-challenge',
        destination: '/free-training-plan', // the 10-Minute Ball Mastery 7-Day Plan (Neil 2026-12-23)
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
      // SEO Phase 3 (2026-12-08): consolidate app listicles
      { source: '/blog/9-best-soccer-training-apps-for-players-and-coaches-2024', destination: '/best-soccer-training-app-for-kids', permanent: true },
      { source: '/9-best-soccer-training-apps-for-players-and-coaches-2024', destination: '/best-soccer-training-app-for-kids', permanent: true },
      // Gear guides (2026-12-20): old rebounder post -> new one
      { source: '/blog/5-best-soccer-rebounders-for-players-and-coaches-in-2025', destination: '/blog/best-soccer-rebounders-for-kids', permanent: true },
      { source: '/5-best-soccer-rebounders-for-players-and-coaches-in-2025', destination: '/blog/best-soccer-rebounders-for-kids', permanent: true },
      { source: '/blog/9473-2', destination: '/blog/best-soccer-coaching-apps-2025', permanent: true },
      { source: '/9473-2', destination: '/blog/best-soccer-coaching-apps-2025', permanent: true },
      { source: '/blog/7-best-soccer-coaching-apps', destination: '/blog/best-soccer-coaching-apps-2025', permanent: true },
      { source: '/7-best-soccer-coaching-apps', destination: '/blog/best-soccer-coaching-apps-2025', permanent: true },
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
      { source: '/best-soccer-rebounders-2025', destination: '/blog/best-soccer-rebounders-for-kids', permanent: true },
      { source: '/what-if-your-child-played-soccer-in-manchester-england', destination: '/blog/what-if-your-child-played-soccer-in-luton-town-england', permanent: true },
      { source: '/soccer-development-milestones-by-age', destination: '/blog/soccer-development-milestones-by-age-what-your-child-should-know-at-every-stage', permanent: true },
      { source: '/1000-touch-ball-mastery', destination: '/blog/anytime-soccer-training-1000-touch-ball-mastery-program', permanent: true },
      { source: '/learn-how-anytime-soccer-trainings-video-format-improves-player-development', destination: '/blog/anytime-soccer-trainings-video-format', permanent: true },
      { source: '/7-best-soccer-training-apps-for-players-and-coaches-2024', destination: '/best-soccer-training-app-for-kids', permanent: true },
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
      { source: '/help-bring-anytime-soccer-training-to-your-team-for-free-:rest', destination: '/team-demo-request-anytime-soccer-training', permanent: true },
      { source: '/blog/help-bring-anytime-soccer-training-to-your-team-for-free-:rest', destination: '/team-demo-request-anytime-soccer-training', permanent: true },
      { source: '/blogs/:slug', destination: '/blog/:slug', permanent: true },
      { source: '/tag/:path*', destination: '/blog', permanent: true },
      { source: '/category/:path*', destination: '/blog', permanent: true },
      // Search Console 404s, 2026-12-08
      { source: '/most-least-', destination: '/blog/most-least-expensive-us-cities-for-club-soccer-in-2026-cost-guide', permanent: true },
      { source: '/mic24-soccer-experience-in-barcelona', destination: '/blog/4-best-european-youth-soccer-tournaments', permanent: true },
      { source: '/5-essential-skills-for-youth-soccer-players', destination: '/blog/4-essential-skills-for-youth-soccer-players', permanent: true },
      { source: '/breaking-down-the-maze-of-youth-so', destination: '/blog/breaking-down-the-maze-of-youth-soccer-ecnl-ga-npl-mls-next-mls-next-pro', permanent: true },
      { source: '/become-a-rec-', destination: '/become-a-rec-coach-superhero', permanent: true },
      { source: '/complete-', destination: '/blog/complete-guide-to-u-s-youth-soccer-structure-2026', permanent: true },
      { source: '/unlocking-us-soccer-maze-guide-player-pathways', destination: '/blog/breaking-down-the-maze-of-youth-soccer-ecnl-ga-npl-mls-next-mls-next-pro', permanent: true },
      { source: '/8-reasons-your-child-may-not-be-developing-in-soccer-and-how-you-can-help', destination: '/blog/7-reasons-your-child-may-not-be-developing-in-soccer-and-how-you-can-help', permanent: true },
      { source: '/master-soccer-training-at-home-a-anytime-soccer-training', destination: '/blog/the-ultimate-guide-to-at-home-soccer-training', permanent: true },
      { source: '/helping-your-child-improve-their-soccer-iq', destination: '/blog/let-them-think-youth-soccer-players-develop-problem-solvers', permanent: true },
      { source: '/monopoly-', destination: '/monopoly-addressing-issues-facing-youth-soccer-ebook', permanent: true },
      { source: '/what-do-you-offer-to-', destination: '/for-coaches', permanent: true },
      { source: '/comparing-mls-to-english-professional-leagues-a-personal-perspective', destination: '/blog/the-bottom-teams-in-the-english-championship-would-be-favored-to-win-the-mls-true-false', permanent: true },
      { source: '/we-cracked-the-code-how-mls-player-development-is-meeting-the-worlds-best', destination: '/blog/complete-mls-academy-rankings-mls-next-vs-ecnl-2026', permanent: true },
      { source: '/parents-stop-telling-youth-players-to-pass', destination: '/blog/stop-telling-youth-players-to-pass', permanent: true },
      { source: '/soccer-clubs-north-carolina', destination: '/blog/the-ultimate-guide-to-youth-soccer-clubs-in-north-carolina', permanent: true },
      { source: '/juggling-and-aerial-mastery-a-parents-guide-to-supporting-your-childs-skills-development', destination: '/blog/anytime-soccer-training-aerial-control-juggling-program', permanent: true },
      { source: '/insider-tips-for-soccer-parents-helping-your-child-reach-their-full-potential', destination: '/blog/five-ways-soccer-parents-can-help-their-child-that-coaches-will-never-tell-you', permanent: true },
      { source: '/how-to-improve-your-soccer-skills-in-just-9.6-minutes-a-day-the-power-of-micro-habits', destination: '/blog/improve-your-youth-soccer-game-with-9-6-minutes-of-work-each-day-the-power-of-micro-habits', permanent: true },
      { source: '/big-news-usa-moves-up-in-latest-fifa-rankings', destination: '/blog', permanent: true },
      { source: '/how-it-', destination: '/#tonight', permanent: true },
      { source: '/the-playbook-20', destination: '/blog/the-playbook-20-unconventional-tips-for-raising-a-competitive-soccer-player-thus-far', permanent: true },
      { source: '/debunking', destination: '/blog/10-misconceptions-about-early-sports-specialization', permanent: true },
      { source: '/summer-sale-50', destination: '/pricing', permanent: true },
      { source: '/breaking-', destination: '/blog/breaking-down-the-maze-of-youth-soccer-ecnl-ga-npl-mls-next-mls-next-pro', permanent: true },
      { source: '/podcast/:path+', destination: '/podcast', permanent: true },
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
      // Form-only posts hidden by Neil, 2026-12-28. Temporary so they can come back.
      { source: '/blog/help-bring-anytime-soccer-training-to-your-team-for-free', destination: '/team-demo-request-anytime-soccer-training', permanent: false },
      { source: '/help-bring-anytime-soccer-training-to-your-team-for-free', destination: '/team-demo-request-anytime-soccer-training', permanent: false },
      { source: '/blog/8974-2', destination: '/getting-started', permanent: false },
      { source: '/8974-2', destination: '/getting-started', permanent: false },
      // Exact-duplicate posts 301 to their full versions (Neil, 2026-12-20).
      { source: '/blog/the-hidden-problem-with-overcrowded-soccer-practices-2', destination: '/blog/the-hidden-problem-with-overcrowded-soccer-practices', permanent: true },
      { source: '/the-hidden-problem-with-overcrowded-soccer-practices-2', destination: '/blog/the-hidden-problem-with-overcrowded-soccer-practices', permanent: true },
      { source: '/blog/the-idiot-parents-guide-to-training-your-own-child', destination: '/blog/theidiotsguidetotrainingyourchild', permanent: true },
      { source: '/the-idiot-parents-guide-to-training-your-own-child', destination: '/blog/theidiotsguidetotrainingyourchild', permanent: true },
...blogRedirects,
    ];
  },
};

export default nextConfig;
