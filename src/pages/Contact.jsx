import { useState } from 'react';
import { profile } from '../data.js';
import { PageIntro } from '../components/Bits.jsx';

const channels = [
  { label: 'LinkedIn', value: 'in/bhagyap', href: profile.linkedin },
  { label: 'GitHub', value: '@bhagya2002', href: profile.github },
  { label: 'Location', value: profile.location },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <PageIntro label="Contact" title="Let’s talk.">
        <p>Roles, collaborations, or just a good conversation about AI — my inbox is open.</p>
      </PageIntro>

      <section className="container section">
        <div className="email-block">
          <a className="big-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button className="btn" onClick={copy}>{copied ? 'Copied ✓' : 'Copy email'}</button>
        </div>

        <ul className="rows">
          {channels.map((c) => (
            <li key={c.label}>
              {c.href ? (
                <a className="row" href={c.href} target="_blank" rel="noreferrer">
                  <span className="muted">{c.label}</span>
                  <span>{c.value} ↗</span>
                </a>
              ) : (
                <div className="row">
                  <span className="muted">{c.label}</span>
                  <span>{c.value}</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
