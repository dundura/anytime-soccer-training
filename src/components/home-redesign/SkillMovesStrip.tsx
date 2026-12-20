import Link from 'next/link';
import './skill-moves-strip.css';

/** Homepage strip linking to the Skill Moves library (/moves). */
export default function SkillMovesStrip() {
  return (
    <Link className="ast-moves" href="/moves">
      <span className="strip">
        <span className="name">
          <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#0f3154" /><path fill="white" d="M16 12.5L28 20 16 27.5Z" /></svg>
          Soccer Skill Moves
        </span>
        <span className="description">Short videos your player can follow at home.</span>
        <span className="browse">
          <span>Browse<span className="long"> all</span> moves</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7" /></svg>
        </span>
      </span>
    </Link>
  );
}
