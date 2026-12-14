import { PILLARS, SUMMARY } from "../data/cv";
import Reveal from "./Reveal";
import Icon from "./Icon";

// the first sentence becomes the statement; the remainder reads as body copy
const cut = SUMMARY.indexOf(". ") + 1;
const LEAD = SUMMARY.slice(0, cut);
const REST = SUMMARY.slice(cut + 1);

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about">
          <Reveal as="h2" className="eyebrow about__label">
            <span className="idx">01</span>About
          </Reveal>
          <div className="about__body">
            <p className="statement">{LEAD}</p>
            <Reveal as="p" className="summary-rest">{REST}</Reveal>
          </div>
        </div>

        <div className="pillars">
          {PILLARS.map((p, i) => (
            <Reveal key={p.key} className={`pillar card pillar--${p.key}`} delay={i * 100}>
              <div className="pillar__top">
                <span className="pillar__icon">
                  <Icon name={p.key === "mobile" ? "phone" : "gateway"} size={22} />
                </span>
                <span className="pillar__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="pillar__eyebrow">{p.eyebrow}</p>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__body">{p.body}</p>
              <ul className="chips">
                {p.chips.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
