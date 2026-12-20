import Link from 'next/link';
import './skill-moves-strip.css';

/** Homepage strip linking to the Skill Moves library (/moves). */
export default function SkillMovesStrip() {
  return (
    <Link className="ast-moves" href="/moves">
      <span className="strip">
        <span className="name">
          <span className="player">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/moves/strip-player.webp" alt="" width={64} height={76} />
            <span className="play" aria-hidden="true">
              <svg viewBox="0 0 12 12" width="9" height="9"><path fill="white" d="M3 1.5 10 6 3 10.5Z" /></svg>
            </span>
          </span>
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
