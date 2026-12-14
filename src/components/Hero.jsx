import { PROFILE } from "../data/cv";
import { asset, useScrollProgress } from "../lib/hooks";
import Icon from "./Icon";

// a running strip of the core stack
const STACK = ["Flutter", "Dart", "Apache APISIX", "Keycloak", "BLoC", "Clean Architecture", "REST", "WebSockets", "OpenAPI", "GitHub Actions", "Shorebird", "Firebase", "SQL Server", "Microservices"];

const SPEC = [
  { k: "based", v: "Al Khobar, KSA" },
  { k: "focus", v: "Flutter · API Gateway" },
  { k: "speaks", v: PROFILE.languages.join(" / ") },
];

export default function Hero() {
  // 0 at rest, 1 once the hero has scrolled most of the way out
  const ref = useScrollProgress("--out", { start: 0, end: -0.85 });
  const [first, ...rest] = PROFILE.name.split(" ");

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="hero__status intro" style={{ "--delay": "0ms" }}>
            <span className="live-dot" aria-hidden="true" />
            <span>
              {PROFILE.location}
            </span>
          </p>

          <h1 className="hero__name intro" style={{ "--delay": "80ms" }}>
            <span>{first}</span>
            <span className="hero__name-2">{rest.join(" ")}</span>
          </h1>

          <p className="hero__tagline intro" style={{ "--delay": "160ms" }}>{PROFILE.titles}</p>
          <p className="hero__availability">{PROFILE.availability}</p>

          <div className="hero__ctas intro" style={{ "--delay": "320ms" }}>
            <a className="btn btn--primary" href={asset(PROFILE.cv)} download>
              <Icon name="download" size={18} /> Download CV
            </a>
            <a className="btn btn--ghost" href={PROFILE.linkedin}>LinkedIn</a>
            <a className="btn btn--ghost" href={`mailto:${PROFILE.email}`}>Email</a>
          </div>
        </div>

        <aside className="hero__card intro" style={{ "--delay": "200ms" }} aria-label="Profile summary">
          <div className="hero__portrait ticks">
            <img src={asset(PROFILE.photo)} alt={`Portrait of ${PROFILE.name}`} width="400" height="400" fetchpriority="high" />
            <span className="hero__shade" aria-hidden="true" />
          </div>
          <dl className="hero__spec">
            {SPEC.map((s) => (
              <div key={s.k}>
                <dt>{s.k}</dt>
                <dd>{s.v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="marquee intro" style={{ "--delay": "420ms" }} aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <ul key={k}>
              {STACK.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
