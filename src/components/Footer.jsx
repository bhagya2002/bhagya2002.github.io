import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data.js';

const clamp = (v) => Math.min(1, Math.max(0, v));
const range = (p, [a, b]) => clamp((p - a) / (b - a));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
// Classic bounce-out: the dot drops in and bounces a couple of times.
const bounceOut = (t) => {
  const n = 7.5625, d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
};

// Phases of the scroll-driven animation (0 → 1 as you scroll through the footer).
const PHASE = {
  drop: [0.02, 0.3], // "." falls in and bounces
  fold: [0.3, 0.72], // "hagya " and "atel" fold away
  swap: [0.5, 0.72], // B/P → b/p
  zoom: [0.34, 0.8], // "bp." grows
  accent: [0.72, 0.86], // dot picks up the accent color
};

/*
 * Big wordmark: "Bhagya Patel" — as you scroll through the footer, a dot
 * bounces in, the middle letters fold away and the name becomes "bp."
 */
function Wordmark() {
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
      const full = root.scrollWidth;
      root.style.setProperty('--full', `${full}px`);
    };

    const draw = (p) => {
      const drop = bounceOut(range(p, PHASE.drop));
      const fold = easeInOut(range(p, PHASE.fold));
      const swap = easeInOut(range(p, PHASE.swap));
      const zoom = easeInOut(range(p, PHASE.zoom));
      const accent = range(p, PHASE.accent);

      dot.style.transform = `translateY(${(1 - drop) * -1.6}em)`;
      dot.style.opacity = String(Math.min(1, range(p, PHASE.drop) * 6));
      dot.style.color = `color-mix(in srgb, var(--accent) ${Math.round(accent * 100)}%, var(--text))`;

      folds.forEach((f, i) => {
        f.style.width = `${widths[i] * (1 - fold)}px`;
        f.style.opacity = String(1 - fold * 1.4);
        f.style.filter = `blur(${fold * 10}px)`;
      });
      uppers.forEach((u) => (u.style.opacity = String(1 - swap)));
      lowers.forEach((l) => (l.style.opacity = String(swap)));

      // Grow "bp." so the final mark fills a good chunk of the stage.
      const fit = Math.min(2.4, (stage.current.clientWidth * 0.55) / root.scrollWidth);
      const scale = 1 + (Math.max(1, fit) - 1) * zoom;
      root.style.transform = `scale(${scale})`;
    };

    const update = () => {
      raf = 0;
      if (reduced) return draw(1);
      const rect = stage.current.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = travel > 0 ? clamp(-rect.top / travel) : 1;
      draw(p);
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
          <span data-fold className="wm-fold">hagya&nbsp;</span>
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

function LocalTime() {
  const ref = useRef(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-CA', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'America/Toronto',
      timeZoneName: 'short',
    });
    const tick = () => ref.current && (ref.current.textContent = fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span ref={ref} />;
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <strong>{profile.name}</strong>
            <p className="muted">
              Build <span className="sep">·</span> Learn <span className="sep">·</span> Push boundaries
            </p>
          </div>
          <div className="footer-cols">
            <div>
              <p className="eyebrow">Pages</p>
              <Link to="/about">About</Link>
              <Link to="/work">Work</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/resume">Résumé</Link>
            </div>
            <div>
              <p className="eyebrow">Connect</p>
              <a href={`mailto:${profile.email}`}>Email</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>
            {profile.location} · <LocalTime />
          </span>
        </div>
      </div>
      <Wordmark />
    </footer>
  );
}
