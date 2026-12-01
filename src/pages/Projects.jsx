import { projects } from '../data.js';
import { PageIntro, Tags } from '../components/Bits.jsx';

export default function Projects() {
  return (
    <>
      <PageIntro label="Projects" title="Things I’ve built">
        <p>Production systems from work, and things I’ve made for fun.</p>
      </PageIntro>

      <section className="container section">
        <div className="cards cards-2">
          {projects.map((p) => {
            const El = p.link ? 'a' : 'article';
            const linkProps = p.link ? { href: p.link, target: '_blank', rel: 'noreferrer' } : {};
            return (
              <El className={`card ${p.link ? 'card-link' : ''}`} key={p.name} {...linkProps}>
                <div className="card-top mono muted">
                  <span>{p.kind}</span>
                  <span>{p.year}</span>
                </div>
                <h3>
                  {p.name} {p.link && <span className="arrow">↗</span>}
                </h3>
                <p className="muted">{p.description}</p>
                <div className="card-bottom">
                  <Tags items={p.stack} />
                  <span className="metric">{p.metric}</span>
                </div>
              </El>
            );
          })}
        </div>
      </section>
    </>
  );
}
