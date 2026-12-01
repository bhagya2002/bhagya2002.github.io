import { useState } from 'react';
import { experience, work, projects } from '../data.js';
import { Eyebrow, Rich, Tags, Arrow } from '../components/Bits.jsx';

const byId = Object.fromEntries(experience.map((e) => [e.id, e]));

function Row({ index, name, variant, summary, meta, children, faded }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={`work-row ${open ? 'is-open' : ''}`}>
      <button className="work-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="work-index mono">{index}</span>
        <span className="work-main">
          <span className={`work-name ${faded ? 'is-faded' : ''}`}>
            {name}
            {variant && <span className="work-variant"> {variant}</span>}
          </span>
          <span className="work-summary">{summary}</span>
        </span>
        <span className="work-meta">
          {meta.map(([k, v]) => (
            <span key={k}>
              <span className="mono-label">{k}</span>
              <span>{v}</span>
            </span>
          ))}
        </span>
        <span className="work-arrow">
          <Arrow />
        </span>
      </button>
      <div className="work-body">
        <div className="work-body-inner">{children}</div>
      </div>
    </li>
  );
}

export default function Work() {
  return (
    <>
      <section className="container page-head">
        <Eyebrow accent>Work</Eyebrow>
        <h1 className="display-lg reveal">
          From the first commit
          <br />
          to what shipped.
        </h1>
        <p className="lede reveal" style={{ '--i': 1 }}>
          The systems I’ve built: what the problem was, what I did about it, and what changed.
        </p>
        <p className="mono-label reveal" style={{ '--i': 2 }}>
          {work.length} chapters <span className="sep">·</span> Amazon <span className="sep">·</span> ATB Financial
        </p>
        <p className="muted small reveal" style={{ '--i': 3 }}>Click any row to open it.</p>
        <a href="#rows" className="see-more mono-label">↓ See the work</a>
      </section>

      <section className="container" id="rows">
        <ol className="work-list">
          {work.map((w, i) => (
            <Row
              key={w.name + (w.variant || '')}
              variant={w.variant}
              index={String(i + 1).padStart(2, '0')}
              name={w.name}
              summary={w.summary}
              meta={[
                ['Role', w.role],
                ['Timeline', w.timeline],
              ]}
            >
              {w.roles.map((id) => {
                const r = byId[id];
                return (
                  <div className="role" key={id}>
                    <div className="role-side mono">
                      {r.period}
                      <span className="muted">{r.location}</span>
                    </div>
                    <div>
                      <h4>{r.role}</h4>
                      <p className="muted">{r.team}</p>
                      <ul className="bullets">
                        {r.points.map((p) => (
                          <li key={p.slice(0, 24)}><Rich text={p} /></li>
                        ))}
                      </ul>
                      <Tags items={r.tags} />
                    </div>
                  </div>
                );
              })}
            </Row>
          ))}
          <Row
            index="—"
            name="Projects"
            faded
            summary="Hackathons and things I build beyond the day job."
            meta={[['Beyond the day job', '2024 → now']]}
          >
            {projects.map((p) => (
              <div className="role" key={p.name}>
                <div className="role-side mono">{p.kind}</div>
                <div>
                  <h4>
                    <a href={p.link} target="_blank" rel="noreferrer" className="underline">{p.name}</a>
                  </h4>
                  <p className="muted">{p.description}</p>
                  <Tags items={p.stack} />
                </div>
              </div>
            ))}
          </Row>
        </ol>
      </section>
    </>
  );
}
