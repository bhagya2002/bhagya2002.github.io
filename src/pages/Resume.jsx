import { profile, experience, education, skills, projects } from '../data.js';
import { PageIntro } from '../components/Bits.jsx';

// Roles shown on the résumé (skips the short sustainment term and first co-op).
const roles = experience.filter((j) => j.role.includes('Development') || j.role.includes('Intern')).slice(0, 4);

export default function Resume() {
  return (
    <>
      <PageIntro label="Résumé" title="The one-page version">
        <div className="actions">
          <a className="btn btn-primary" href={profile.resume} download>Download PDF</a>
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Open in new tab ↗</a>
        </div>
      </PageIntro>

      <section className="container section">
        <article className="resume">
          <header className="resume-head">
            <h2>{profile.name}</h2>
            <p className="muted">
              {profile.location} · <a href={`mailto:${profile.email}`}>{profile.email}</a> ·{' '}
              <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/bhagyap</a> ·{' '}
              <a href={profile.github} target="_blank" rel="noreferrer">github.com/bhagya2002</a>
            </p>
          </header>

          <h4 className="resume-h">Experience</h4>
          {roles.map((j) => (
            <div className="resume-item" key={j.role + j.period}>
              <div className="line-head">
                <strong>{j.role}</strong>
                <span className="mono muted">{j.period}</span>
              </div>
              <div className="line-head muted">
                <em>{j.company}</em>
                <em>{j.location}</em>
              </div>
              <ul className="bullets">
                {j.points.filter((p) => !p.startsWith('Contributed')).map((p) => (
                  <li key={p.slice(0, 24)}>{p}</li>
                ))}
              </ul>
            </div>
          ))}

          <h4 className="resume-h">Projects</h4>
          {projects.filter((p) => p.kind === 'Hackathon').map((p) => (
            <div className="resume-item" key={p.name}>
              <div className="line-head">
                <strong>
                  {p.name} <span className="muted">· {p.stack.join(', ')}</span>
                </strong>
                <span className="mono muted">{p.year}</span>
              </div>
              <ul className="bullets">
                <li>{p.description}</li>
              </ul>
            </div>
          ))}

          <h4 className="resume-h">Education</h4>
          <div className="resume-item">
            <div className="line-head">
              <strong>{education.school}</strong>
              <span className="mono muted">{education.period}</span>
            </div>
            <div className="line-head muted">
              <em>{education.degree} · GPA 3.5/4.0</em>
              <em>{education.location}</em>
            </div>
          </div>

          <h4 className="resume-h">Skills</h4>
          {Object.entries(skills).map(([g, items]) => (
            <p key={g} className="resume-skill">
              <strong>{g}:</strong> <span className="muted">{items.join(', ')}</span>
            </p>
          ))}
        </article>
      </section>
    </>
  );
}
