import { useLayoutEffect, useRef } from 'react';
import { profile } from '../data.js';

const clamp = (v) => Math.min(1, Math.max(0, v));
const range = (p, [a, b]) => clamp((p - a) / (b - a));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
// Bounce-out: the dot drops in and bounces a couple of times.
const bounceOut = (t) => {
  const n = 7.5625, d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
};

// Phases of the scroll-driven animation (0 → 1 while the stage is pinned).
const PHASE = {
  ink: [0, 0.25], // faded bottom of the name fills in
  fold: [0.3, 0.62], // "hagya " and "atel" fold away
  swap: [0.46, 0.62], // B/P → b/p
  zoom: [0.36, 0.72], // "bp" grows
  drop: [0.66, 0.88], // "." drops in and bounces
  accent: [0.84, 0.94], // dot takes the accent color
};

/*
 * The wordmark stage that leads into the footer: "Bhagya Patel" folds down
 * into "bp", then the dot bounces in → "bp."
 */
export function Wordmark() {
  const stage = useRef(null);
  const mark = useRef(null);

  useLayoutEffect(() => {
    const root = mark.current;
    const folds = [...root.querySelectorAll('[data-fold]')];
    const uppers = [...root.querySelectorAll('[data-upper]')];
    const lowers = [...root.querySelectorAll('[data-lower]')];
    const dot = root.querySelector('[data-dot]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let widths = [];
    let raf = 0;

    const measure = () => {
      folds.forEach((f) => (f.style.width = 'auto'));
      widths = folds.map((f) => f.getBoundingClientRect().width);
    };

    const draw = (p) => {
      const ink = easeInOut(range(p, PHASE.ink));
      const fold = easeInOut(range(p, PHASE.fold));
      const swap = easeInOut(range(p, PHASE.swap));
      const zoom = easeInOut(range(p, PHASE.zoom));
      const dropT = range(p, PHASE.drop);
      const drop = bounceOut(dropT);
      const accent = range(p, PHASE.accent);

      root.style.setProperty('--ink', String(ink));
      folds.forEach((f, i) => {
        f.style.width = `${widths[i] * (1 - fold)}px`;
        f.style.opacity = String(1 - fold * 1.3);
        f.style.filter = `blur(${fold * 8}px)`;
      });
      uppers.forEach((u) => (u.style.opacity = String(1 - swap)));
      lowers.forEach((l) => (l.style.opacity = String(swap)));

      dot.style.width = `${dropT > 0 ? 0.32 : 0}em`;
      dot.style.opacity = dropT > 0 ? '1' : '0';
      dot.style.transform = `translateY(${(1 - drop) * -2.2}em)`;
      dot.style.color = `color-mix(in srgb, var(--accent) ${Math.round(accent * 100)}%, var(--text))`;

      const fit = Math.min(2.6, (stage.current.clientWidth * 0.5) / Math.max(1, root.scrollWidth));
      root.style.transform = `scale(${1 + (Math.max(1, fit) - 1) * zoom})`;
    };

    const update = () => {
      raf = 0;
      const rect = stage.current.getBoundingClientRect();
      const vh = window.innerHeight;
      // Hide the nav dock while the wordmark is pinned on screen.
      const pinned = rect.top <= 1 && rect.bottom >= vh - 1;
      document.documentElement.toggleAttribute('data-footer-solo', pinned);
      if (reduced) return draw(1);
      const travel = rect.height - vh;
      draw(travel > 0 ? clamp(-rect.top / travel) : 1);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const remeasure = () => {
      root.style.transform = 'none';
      measure();
      update();
    };

    remeasure();
    document.fonts?.ready.then(remeasure);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', remeasure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', remeasure);
      document.documentElement.removeAttribute('data-footer-solo');
    };
  }, []);

  return (
    <div ref={stage} className="wm-stage">
      <div className="wm-sticky">
        <div ref={mark} className="wordmark" role="img" aria-label={`${profile.name}, reduced to bp.`}>
          <span className="wm-cap">
            <span data-upper>B</span>
            <span data-lower className="wm-lower">b</span>
          </span>
          <span data-fold className="wm-fold">hagya&nbsp;&#8201;</span>
          <span className="wm-cap">
            <span data-upper>P</span>
            <span data-lower className="wm-lower">p</span>
          </span>
          <span data-fold className="wm-fold">atel</span>
          <span data-dot className="wm-dot">.</span>
        </div>
      </div>
    </div>
  );
}

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM8 19H5V9h3v10zM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4zM19 19h-3v-5c0-1.2-.4-2-1.5-2-.8 0-1.3.6-1.5 1.1-.1.2-.1.5-.1.8V19h-3V9h3v1.3c.4-.6 1.1-1.5 2.7-1.5 2 0 3.4 1.3 3.4 4.1V19z" /></svg>
);
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z" /></svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
);

export default function Footer({ withMark = true }) {
  return (
    <>
      {withMark && <Wordmark />}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <strong className="footer-name">{profile.name}</strong>
              <p className="footer-stages">
                {profile.stages.map((s, i) => (
                  <span key={s}>
                    {i > 0 && <span className="sep">·</span>}
                    {s}
                  </span>
                ))}
              </p>
            </div>
            <div className="footer-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
              <a href={profile.instagram} target="_blank" rel="noreferrer"><InstagramIcon /> Instagram</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()}</span>
            <span>Designed and built by {profile.firstName}.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
