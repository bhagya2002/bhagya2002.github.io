import { useEffect, useState } from 'react';
import { profile, experience, education, skills, projects, resumeSummary } from '../data.js';
import { Eyebrow, Rich, DownloadIcon } from '../components/Bits.jsx';

const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
];

const DocIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>
);

function useActiveSection() {
  const [active, setActive] = useState(sections[0].id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

function Block({ id, label, children }) {
  return (
    <section id={id} className="cv-block">
      <div className="cv-rule">
        <Eyebrow accent>{label}</Eyebrow>
      </div>
      {children}
    </section>
  );
}

export default function Resume() {
  const active = useActiveSection();

  return (
    <>
      <section className="container page-head cv-head">
        <div>
          <Eyebrow accent>Resume</Eyebrow>
          <h1 className="display-xl reveal">{profile.name}</h1>
          <p className="cv-role reveal" style={{ '--i': 1 }}>
            {profile.title}
            <span className="muted"> · {profile.company} · {profile.location}</span>
          </p>
          <p className="lede reveal" style={{ '--i': 2 }}>{resumeSummary}</p>
          <div className="actions reveal" style={{ '--i': 3 }}>
            <a className="btn btn-primary" href={profile.resume} download>
              <DownloadIcon /> Download PDF
            </a>
            <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
              <DocIcon /> View the printed page
            </a>
          </div>
        </div>
        <div className="cv-contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/bhagyap</a>
          <a href={profile.github} target="_blank" rel="noreferrer">github.com/bhagya2002</a>
        </div>
      </section>

      <div className="container cv">
        <aside className="cv-nav">
          <nav aria-label="Resume sections">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'is-active' : ''}>
                <span className="cv-nav-line" />
                {s.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-sm" href={profile.resume} download>
            <DownloadIcon /> Download PDF
          </a>
        </aside>

        <div className="cv-main">
          <Block id="experience" label="Experience">
            {experience.map((r) => (
              <article className="cv-item" key={r.id}>
                <div className="cv-when mono">
                  {r.period}
                  {r.current && (
                    <span className="now">
                      <span className="live-dot" aria-hidden="true" /> Now
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="cv-title">
                    {r.role} <span className="muted">· {r.company}</span>
                  </h3>
                  <p className="muted">{r.team} · {r.location}</p>
                  <ul className="bullets">
                    {r.points.map((p) => (
                      <li key={p.slice(0, 24)}><Rich text={p} /></li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </Block>

          <Block id="projects" label="Projects">
            {projects.map((p) => (
              <article className="cv-item" key={p.name}>
                <div className="cv-when mono">{p.kind.split(' · ')[1]}</div>
                <div>
                  <h3 className="cv-title">
                    {p.name} <span className="muted">· {p.kind.split(' · ')[0]}</span>
                  </h3>
                  <p className="muted">{p.stack.join(', ')}</p>
                  <ul className="bullets">
                    <li>{p.description}</li>
                  </ul>
                </div>
              </article>
            ))}
          </Block>

          <Block id="skills" label="Skills">
            <dl className="cv-skills">
              {Object.entries(skills).map(([g, items]) => (
                <div key={g}>
                  <dt className="mono">{g}</dt>
                  <dd>{items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block id="education" label="Education">
            <article className="cv-item">
              <div className="cv-when mono">{education.period}</div>
              <div>
                <h3 className="cv-title">{education.school}</h3>
                <p className="muted">
                  {education.degree} · GPA {education.gpa} · {education.location}
                </p>
              </div>
            </article>
          </Block>
        </div>
      </div>
    </>
  );
}
