import { Link } from 'react-router-dom';

// Turns "a [highlighted] word" into text with marker-style highlights.
export function Highlighted({ text }) {
  return text.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith('[') ? (
      <mark key={i} className="marker" style={{ '--d': `${0.5 + i * 0.12}s` }}>
        {part.slice(1, -1)}
      </mark>
    ) : (
      part
    )
  );
}

export function SectionHead({ label, title, to, cta }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{label}</p>
        {title && <h2>{title}</h2>}
      </div>
      {to && (
        <Link to={to} className="link-arrow">
          {cta} <span>→</span>
        </Link>
      )}
    </div>
  );
}

// Two-layer dot grid that fades out toward the bottom of the hero.
export function DotField() {
  return <div className="dot-field" aria-hidden="true" />;
}

export function PageIntro({ label, title, children }) {
  return (
    <section className="page-intro">
      <DotField />
      <div className="container">
        <p className="eyebrow reveal">{label}</p>
        <h1 className="reveal" style={{ '--i': 1 }}>{title}</h1>
        {children && <div className="lede reveal" style={{ '--i': 2 }}>{children}</div>}
      </div>
    </section>
  );
}

export function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
