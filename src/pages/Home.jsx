import { Link } from 'react-router-dom';
import { profile, experience, projects } from '../data.js';
import { DotField, Highlighted, SectionHead, Tags } from '../components/Bits.jsx';

const stats = [
  { value: '98%', label: 'lower transcription cost', sub: '$3.6M → $84K' },
  { value: '74%', label: 'faster incident resolution', sub: 'with AI on-call agents' },
  { value: '4×', label: 'ambient-insight accuracy', sub: 'at half the tokens' },
  { value: '2–6s', label: 'per on-device agent turn', sub: 'on NVIDIA Jetson Thor' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <DotField />
        <div className="container hero-inner">
          <p className="status reveal">
            <span className="pulse" aria-hidden="true" />
            SDE II at {profile.company} · {profile.location}
          </p>
          <p className="hello reveal" style={{ '--i': 1 }}>Hello! I’m a</p>
          <h1 className="hero-title reveal" style={{ '--i': 2 }}>
            {profile.role}
          </h1>
          <p className="motto reveal" style={{ '--i': 3 }}>
            <Highlighted text={profile.motto} />
          </p>
          <div className="actions reveal" style={{ '--i': 4 }}>
            <Link to="/work" className="btn btn-primary">See my work</Link>
            <Link to="/resume" className="btn">Résumé</Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <SectionHead label="Impact" />
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
              <span className="stat-sub muted">{s.sub}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <SectionHead label="Experience" to="/work" cta="All experience" />
        <ul className="rows">
          {experience.slice(0, 4).map((r) => (
            <li key={r.role + r.period}>
              <Link to="/work" className="row">
                <span className="row-main">
                  <strong>{r.role}</strong>
                  <span className="muted">{r.company}</span>
                </span>
                <span className="row-meta mono muted">{r.period}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section">
        <SectionHead label="Selected projects" to="/projects" cta="All projects" />
        <div className="cards">
          {projects.slice(0, 3).map((p) => (
            <article className="card" key={p.name}>
              <div className="card-top mono muted">
                <span>{p.kind}</span>
                <span>{p.year}</span>
              </div>
              <h3>{p.name}</h3>
              <p className="muted">{p.description}</p>
              <div className="card-bottom">
                <Tags items={p.stack} />
                <span className="metric">{p.metric}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
