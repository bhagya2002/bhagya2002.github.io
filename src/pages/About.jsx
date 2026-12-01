import { about, education, skills, profile } from '../data.js';
import { PageIntro, SectionHead, Tags } from '../components/Bits.jsx';

export default function About() {
  return (
    <>
      <PageIntro label="About" title="Making hard problems feel simple.">
        <p>Software engineer at {profile.company}, based in {profile.location}.</p>
      </PageIntro>

      <section className="container section split">
        <SectionHead label="Who I am" />
        <div className="prose">
          {about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </section>

      <section className="container section split">
        <SectionHead label="Education" />
        <div>
          <div className="line-head">
            <h3>{education.school}</h3>
            <span className="mono muted">{education.period}</span>
          </div>
          <p>{education.degree}</p>
          <p className="muted">
            {education.location} · {education.detail}
          </p>
        </div>
      </section>

      <section className="container section split">
        <SectionHead label="Skills" />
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
      </section>
    </>
  );
}
