const P = { 'aria-hidden': true, width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, strokeWidth: 1.9 };
export const IconAll = () => <svg {...P} className="icon all"><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg>;
export const IconPlayers = () => <svg {...P} className="icon players"><circle cx="12" cy="12" r="9.7"/><path d="m12 7 5 3-2 6H9l-2-6 5-3Zm0 0V2M7 10 2.6 9M17 10l4.4-1M9 16l-3 4m9-4 3 4"/></svg>;
export const IconParents = () => <svg {...P} className="icon parents"><circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1.5C2 16 4 14 9 14s7 2 7 4.5V20M16 5a3.5 3.5 0 0 1 0 6.8M18 14c2.7.8 4 2.2 4 5v1"/></svg>;
export const IconCoaches = () => <svg {...P} className="icon coaches"><path d="M8 5H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3M8 11h8M8 16h5"/><rect x="8" y="2" width="8" height="5" rx="1.5"/></svg>;
export const IconMark = () => <svg {...P} className="icon mark"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>;
export const IconSearch = () => <svg {...P} className="icon search"><circle cx="10.6" cy="10.6" r="7.3"/><path d="m16 16 5 5"/></svg>;
export const IconX = () => <svg {...P} className="icon x"><path d="m6 6 12 12M6 18 18 6"/></svg>;
export const Chevron = () => <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="m5 9 7 7 7-7"/></svg>;
