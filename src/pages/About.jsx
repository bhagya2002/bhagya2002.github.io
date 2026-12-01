import { Link } from 'react-router-dom';
import { about, education, skills, profile } from '../data.js';
import { Eyebrow, Tags, Arrow } from '../components/Bits.jsx';

const next = [
  { label: 'Resume', title: 'Read my resume', text: 'One page: roles, projects and skills.', to: '/resume' },
  { label: 'Contact', title: 'Let’s talk', text: 'Email, LinkedIn or GitHub.', to: '/contact' },
  { label: 'Work', title: 'See the work', text: 'Amazon, ATB Financial, and side projects.', to: '/work' },
];

export default function About() {
  return (
    <>
      <section className="container page-head">
        <Eyebrow accent>About</Eyebrow>
        <h1 className="display-lg reveal">{about.headline}</h1>
        <p className="lede reveal" style={{ '--i': 1 }}>{about.intro}</p>
      </section>

      <section className="container section about-grid">
        <div>
          <Eyebrow>Who I am</Eyebrow>
          <div className="prose">
            {about.who.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>
        <div>
          <Eyebrow>Questions I can’t leave alone</Eyebrow>
          <ul className="questions">
            {about.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container section">
        <Eyebrow>Journey</Eyebrow>
        <ol className="journey">
          {about.journey.map((j, i) => (
            <li key={j.title} className={i === about.journey.length - 1 ? 'is-now' : ''}>
              <span className="mono muted">{j.years}</span>
              <h3>{j.title}</h3>
              <p className="muted">{j.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container section about-grid">
        <div>
          <Eyebrow>Education</Eyebrow>
          <h3 className="h3">{education.school}</h3>
          <p>{education.degree}</p>
          <p className="muted">
            {education.period} · GPA {education.gpa}
          </p>
        </div>
        <div>
          <Eyebrow>Skills</Eyebrow>
          <dl className="skills">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <dt className="muted">{group}</dt>
                <dd>
                  <Tags items={items} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container section">
        <Eyebrow>Where next</Eyebrow>
        <div className="next-grid">
          {next.map((n) => (
            <Link to={n.to} className="next-card" key={n.to}>
              <span className="mono-label">{n.label}</span>
              <strong>{n.title}</strong>
              <span className="muted">{n.text}</span>
              <Arrow />
            </Link>
          ))}
        </div>
        <p className="sr-only">{profile.name}</p>
      </section>
    </>
  );
}
