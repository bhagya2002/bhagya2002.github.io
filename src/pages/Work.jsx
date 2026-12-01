import { experience } from '../data.js';
import { PageIntro, Tags } from '../components/Bits.jsx';

export default function Work() {
  return (
    <>
      <PageIntro label="Work" title="Experience">
        <p>From Salesforce migrations at ATB Financial to on-device AI for Alexa at Amazon.</p>
      </PageIntro>

      <section className="container section">
        <ol className="timeline">
          {experience.map((job) => (
            <li className="job" key={job.role + job.period}>
              <div className="job-side">
                <span className="mono">{job.period}</span>
                <span className="muted">{job.location}</span>
              </div>
              <div className="job-body">
                <span className="job-dot" aria-hidden="true" />
                <p className="eyebrow">{job.company}</p>
                <h3>{job.role}</h3>
                <p className="muted">{job.team}</p>
                <ul className="bullets">
                  {job.points.map((pt) => (
                    <li key={pt.slice(0, 24)}>{pt}</li>
                  ))}
                </ul>
                <Tags items={job.tags} />
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
