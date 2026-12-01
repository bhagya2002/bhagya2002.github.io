import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../data.js';

const links = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/resume', label: 'Resume' },
];

function useTheme() {
  const [theme, setTheme] = useState(() => {
    const set = document.documentElement.dataset.theme;
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable */
    }
    setTheme(next);
  };
  return [theme, toggle];
}

/* Floating nav dock, pinned to the bottom of the screen. */
export default function Header() {
  const [theme, toggleTheme] = useTheme();
  const { pathname } = useLocation();
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showCaption = pathname === '/' && atTop;

  return (
    <div className="dock-bar">
      <div className={`dock ${showCaption ? 'has-caption' : ''}`}>
        <p className="dock-caption" aria-hidden={!showCaption}>
          {profile.caption[0]} <span className="sep">·</span> {profile.caption[1]}
        </p>
        <nav className="toolbar" aria-label="Main navigation">
          <Link
            to="/"
            className="logo"
            aria-label={`${profile.name}, home`}
            onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            {profile.initials}
            <span className="accent">.</span>
          </Link>
          <span className="toolbar-sep" aria-hidden="true" />
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="nav-item">
              <span className="torch" aria-hidden="true" />
              <span className="nav-label">{l.label}</span>
            </NavLink>
          ))}
          <span className="toolbar-sep" aria-hidden="true" />
          <button
            className="nav-item icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
            )}
          </button>
        </nav>
      </div>
    </div>
  );
}
