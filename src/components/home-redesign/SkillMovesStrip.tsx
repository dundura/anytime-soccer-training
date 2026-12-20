import Link from 'next/link';
import './skill-moves-strip.css';

/** Homepage banner linking to the Skill Moves library (/moves). */
export default function SkillMovesStrip() {
  return (
    <Link className="ast-library" href="/moves">
      <span className="inner">
        <span className="action" aria-hidden="true" />
        <span>
          <span className="headline">Every Skill. <b>One Click Away.</b></span>
          <span className="sub">Search 1,000s of free soccer skill moves.</span>
        </span>
        <span className="link">
          Explore Free Drills
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7" /></svg>
        </span>
      </span>
    </Link>
  );
}
