import { CERTIFICATIONS, EDUCATION, PROFILE, SPECIALIZATION } from "../data/cv";
import { asset } from "../lib/hooks";
import Reveal, { SectionHeader } from "./Reveal";
import Icon from "./Icon";

function Verify({ url, label = "Verify" }) {
  if (!url) return <span className="cert__plain">Certificate of completion</span>;
  return (
    <a className="link-more" href={url} target="_blank" rel="noopener noreferrer">
      {label} <Icon name="arrowUpRight" size={14} stroke={2} />
    </a>
  );
}

export default function Credentials() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <SectionHeader
          index="05"
          eyebrow="Certifications & Education"
          title="Always learning."
          lead="A university specialization in the software development lifecycle, plus focused courses in Flutter, APIs, and project management."
        />

        <Reveal className="spec card ticks">
          <div className="spec__intro">
            <span className={`spec__badge ${SPECIALIZATION.logo ? "spec__badge--logo" : ""}`}>
              {SPECIALIZATION.logo ? (
                <img src={asset(SPECIALIZATION.logo)} alt={SPECIALIZATION.issuer} width="56" height="56" loading="lazy" />
              ) : (
                <Icon name="award" size={28} />
              )}
            </span>
            <p className="eyebrow">
              {SPECIALIZATION.issuer} · {SPECIALIZATION.platform}
            </p>
            <h3 className="spec__title">{SPECIALIZATION.title}</h3>
            <p className="spec__date">
              <span className="pill pill--accent">Completed {SPECIALIZATION.date}</span>
            </p>
            <a className="btn btn--ghost btn--sm" href={SPECIALIZATION.url} target="_blank" rel="noopener noreferrer">
              View specialization <Icon name="arrowUpRight" size={14} stroke={2} className="icon--nudge" />
            </a>
          </div>
          <ol className="spec__courses">
            {SPECIALIZATION.courses.map((c, i) => (
              <li key={c.title}>
                <a href={c.url} target="_blank" rel="noopener noreferrer">
                  <span className="spec__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="spec__course">{c.title}</span>
                  <Icon name="arrowUpRight" size={16} stroke={1.8} />
                </a>
              </li>
            ))}
          </ol>
        </Reveal>

        <ul className="certs">
          {CERTIFICATIONS.map((c, i) => (
            <Reveal as="li" key={c.title} className="cert card" delay={(i % 3) * 70}>
              {c.logo ? (
                <span className="cert__mark cert__mark--logo">
                  <img src={asset(c.logo)} alt="" width="40" height="40" loading="lazy" />
                </span>
              ) : (
                <span className="cert__mark" aria-hidden="true">{c.mark}</span>
              )}
              <div className="cert__text">
                <h4 className="cert__title">{c.title}</h4>
                <p className="cert__issuer">
                  {c.issuer}
                  {c.date ? <> · {c.date}</> : null}
                </p>
                <Verify url={c.url} />
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="edu">
          <Reveal className="edu__card card">
            <span className="skill__icon"><Icon name="cap" size={20} /></span>
            <p className="eyebrow">Education · {EDUCATION.years}</p>
            <h3 className="edu__title">{EDUCATION.degree}</h3>
            <p className="edu__school">{EDUCATION.school}</p>
            <p className="edu__meta">
              <span className="pill pill--accent">Grade: {EDUCATION.grade}</span>
              <span><Icon name="pin" size={14} /> {EDUCATION.location}</span>
            </p>
          </Reveal>
          <Reveal className="edu__card card" delay={90}>
            <span className="skill__icon"><Icon name="globe" size={20} /></span>
            <p className="eyebrow">Languages</p>
            <ul className="langs">
              {PROFILE.languages.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
