import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data.js';
import { Eyebrow, CopyButton } from '../components/Bits.jsx';

// Minutes a time zone is ahead of UTC at a given moment.
function tzOffset(timeZone, date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value])
  );
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
  return Math.round((asUtc - Math.floor(date.getTime() / 60000) * 60000) / 60000);
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const tz = profile.timeZone;
  const fmt = (o) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, ...o }).format(now);
  const [hm, ampm] = fmt({ hour: 'numeric', minute: '2-digit', hour12: true }).split(/\s/);
  const sec = fmt({ second: '2-digit' }).padStart(2, '0');
  const date = fmt({ weekday: 'short', day: 'numeric', month: 'short' }).replace(/,/g, '');

  const diff = tzOffset(tz, now) + now.getTimezoneOffset(); // minutes Toronto is ahead of viewer
  const h = Math.floor(Math.abs(diff) / 60);
  const m = Math.abs(diff) % 60;
  const rel =
    diff === 0
      ? 'Same time as you'
      : `${h ? `${h} h ` : ''}${m ? `${m} m ` : ''}${diff > 0 ? 'ahead of' : 'behind'} you`;

  return (
    <div className="clock">
      <p className="mono-label live">
        <span className="live-dot" aria-hidden="true" /> Right now, for me
      </p>
      <p className="clock-time">
        {hm}
        <span className="clock-sec">:{sec}</span>
        <span className="clock-ampm">{(ampm || '').replace(/\./g, '').toLowerCase()}</span>
      </p>
      <p className="mono-label">
        <strong>Toronto</strong> <span className="sep">·</span> {date} <span className="sep">·</span> {rel}
      </p>
    </div>
  );
}

export default function Contact() {
  return (
    <section className="contact">
      <div className="contact-left">
        <div className="contact-left-inner">
          <Eyebrow accent>Contact</Eyebrow>
          <h1 className="contact-title reveal">Let’s talk.</h1>
          <hr />
          <Clock />
        </div>
      </div>

      <div className="contact-right">
        <div className="contact-right-inner">
          <div className="email-card reveal" style={{ '--i': 1 }}>
            <div className="email-card-main">
              <p className="email-card-label">Email me</p>
              <div className="email-card-row">
                <a href={`mailto:${profile.email}`} className="email-card-address">{profile.email}</a>
                <CopyButton text={profile.email} className="btn btn-primary" />
              </div>
            </div>
            <p className="mono-label email-card-foot">
              <span className="live-dot" aria-hidden="true" /> Usually reply within 24 hours
            </p>
          </div>

          <Eyebrow>More ways</Eyebrow>
          <dl className="ways">
            <div>
              <dt className="mono-label">Profiles</dt>
              <dd>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                <Link to="/resume">Resume →</Link>
              </dd>
            </div>
            <div>
              <dt className="mono-label">Based in</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
