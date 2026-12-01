import { Link } from 'react-router-dom';
import { profile, heroWord, motto, featured } from '../data.js';
import { DotField, Eyebrow, Arrow, CopyButton } from '../components/Bits.jsx';

function Hero() {
  return (
    <section className="hero">
      <DotField />
      <div className="hero-intro">
        <p className="reveal">
          Hi, I’m <strong>{profile.name}</strong>
        </p>
        <p className="muted reveal" style={{ '--i': 1 }}>most people just call me</p>
      </div>

      <div className="hero-word" role="img" aria-label={profile.firstName}>
        {heroWord.map((l, i) => (
          <div className="hero-letter" key={i} style={{ '--i': i }}>
            <span className="hero-char" aria-hidden="true">{l.char}</span>
            <span className="hero-label" aria-hidden="true">
              <b>{l.label[0]}</b>
              {l.label.slice(1)}
            </span>
          </div>
        ))}
      </div>

      <div className="hero-tagline reveal" style={{ '--i': 8 }}>
        <p>{motto.lead}</p>
        <p className="muted">{motto.rest}</p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <section className="container section">
        <div className="split-head">
          <h2 className="display-md">Work I’m proud of</h2>
          <div>
            <p className="muted">Ambient and on-device AI at Amazon, and the banking systems where I started.</p>
            <Link to="/work" className="btn btn-soft">See all work</Link>
          </div>
        </div>

        <div className="feature-grid">
          {featured.map((w, i) => (
            <Link to="/work" className="feature" key={w.name}>
              <div className="feature-top">
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="chip">{w.org}</span>
              </div>
              <h3 className="feature-name">{w.name}</h3>
              <p className="feature-sub">{w.role}</p>
              <p className="feature-summary">{w.summary}</p>
              <p className="mono feature-meta">{w.timeline}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section talk-section">
        <div className="talk-box">
          <div>
            <Eyebrow>Let’s talk</Eyebrow>
            <h3 className="talk-title">Let’s talk AI, agents and what runs on the edge.</h3>
            <div className="talk-email">
              <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a>
              <CopyButton text={profile.email} />
            </div>
          </div>
          <div className="talk-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="talk-link">
              <span>
                <strong>Connect on LinkedIn</strong>
                <span className="muted">Roles, collaborations, or just to say hi</span>
              </span>
              <Arrow up />
            </a>
            <Link to="/resume" className="talk-link">
              <span>
                <strong>Resume</strong>
                <span className="muted">My experience, at a glance</span>
              </span>
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
