import { useEffect, useRef, useState } from "react";
import { OTHER_PROJECTS, PROJECTS, PROJECT_FILTERS } from "../data/cv";
import { asset } from "../lib/hooks";
import Reveal, { SectionHeader } from "./Reveal";
import Icon from "./Icon";

const featured = ["qiyasi", "ecommerce", "ezee-erp"];
const orderedProjects = [
  ...featured.map((id) => PROJECTS.find((project) => project.id === id)),
  ...PROJECTS.filter((project) => !featured.includes(project.id)),
];

const CATEGORY_LABEL = Object.fromEntries(PROJECT_FILTERS.map((f) => [f.key, f.label]));
const COUNTS = Object.fromEntries(
  PROJECT_FILTERS.map((f) => [f.key, f.key === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f.key).length])
);

const STORES = {
  play: { icon: "play", label: "Google Play" },
  appstore: { icon: "apple", label: "App Store" },
  github: { icon: "github", label: "GitHub" },
};

function StoreLink({ link, compact = false }) {
  if (!link) return null;
  const store = STORES[link.kind] || STORES.github;
  return (
    <a
      className={`store-link ${compact ? "store-link--compact" : ""}`}
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
    >
      <Icon name={store.icon} size={compact ? 14 : 16} />
      <span>{store.label}</span>
    </a>
  );
}

/* One button per store on cards; the first link of each kind is enough there. */
const firstPerStore = (links = []) => links.filter((l, i) => links.findIndex((x) => x.kind === l.kind) === i);

/* Links grouped by published app, for projects that ship more than one. */
function groupByApp(links = []) {
  const groups = [];
  links.forEach((l) => {
    const g = groups.find((x) => x.app === (l.app || ""));
    if (g) g.links.push(l);
    else groups.push({ app: l.app || "", links: [l] });
  });
  return groups;
}

function ProjectSheet({ project, onClose }) {
  const closeRef = useRef(null);
  const [leaving, setLeaving] = useState(false);

  const close = () => setLeaving(true);

  // let the exit animation finish before unmounting
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(onClose, 260);
    return () => clearTimeout(t);
  }, [leaving, onClose]);

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    document.body.classList.add("menu-open");
    const onKey = (e) => e.key === "Escape" && setLeaving(true);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
      prev?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <div className={`modal ${leaving ? "is-leaving" : ""}`} onClick={close}>
      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="modal__close icon-btn" onClick={close} aria-label="Close">
          <Icon name="close" size={18} />
        </button>
        <div className="modal__media">
          <img src={asset(project.image)} alt={`${project.title} preview`} />
        </div>
        <div className="modal__body">
          <p className="eyebrow">
            {CATEGORY_LABEL[project.category]}
            {project.status ? ` · ${project.status}` : ""}
          </p>
          <h3 id="sheet-title" className="modal__title">{project.title}</h3>
          <p className="modal__subtitle">{project.subtitle}</p>
          {project.role ? (
            <p className="modal__role">
              <Icon name="briefcase" size={16} /> Role: {project.role}
            </p>
          ) : null}
          {project.caseStudy?.map(([heading, body]) => (
            <section className="case-study__section" key={heading}>
              <h4>{heading}</h4>
              <p>{body}</p>
            </section>
          ))}
          {project.caseStudy ? <h4 className="modal__label">Engineering contributions</h4> : null}
          <ul className="job__bullets">
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className="modal__label">Technologies</p>
          <ul className="chips">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {project.links?.length ? (
            <div className="modal__actions">
              {groupByApp(project.links).map((g) => (
                <div key={g.app || "links"} className="modal__app">
                  {g.app ? <p className="modal__app-name">{g.app}</p> : null}
                  <div className="modal__stores">
                    {g.links.map((l) => (
                      <StoreLink key={l.url} link={l} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState(null);
  const visible = orderedProjects.filter((p) => filter === "all" || p.category === filter);
  const open = PROJECTS.find((p) => p.id === openId);

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="Projects"
          title="Work that's out in the world."
          lead="Production apps on Google Play and the App Store, gateway platforms, and QA programs, each built with the same care."
        />

        <Reveal className="segmented" role="group" aria-label="Filter projects">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={filter === f.key}
              className={filter === f.key ? "is-active" : ""}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
              <span className="count">{COUNTS[f.key]}</span>
            </button>
          ))}
        </Reveal>

        <div className="projects" key={filter}>
          {visible.map((p, i) => (
            <Reveal key={p.id} className="project card" delay={(i % 2) * 90}>
              <button type="button" className="project__hit" onClick={() => setOpenId(p.id)} aria-label={`Learn more about ${p.title}`} />
              <div className="project__media">
                <img src={asset(p.image)} alt="" loading="lazy" decoding="async" width="1200" height="750" />
              </div>
              <div className="project__body">
                <p className="project__cat">
                  <span>{CATEGORY_LABEL[p.category]}</span>
                  {p.status ? <span className="pill">{p.status}</span> : null}
                </p>
                <h3 className="project__title">{p.title}</h3>
                <p className="project__subtitle">{p.subtitle}</p>
                <p className="project__desc">{p.bullets[0]}</p>
                <ul className="chips">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="project__foot">
                  <span className="link-more">
                    {p.caseStudy ? "Read case study" : "View project"} <Icon name="arrowUpRight" size={14} stroke={2} />
                  </span>
                  <span className="project__stores">
                    {firstPerStore(p.links).map((l) => (
                      <StoreLink key={l.url} link={l} compact />
                    ))}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal as="h3" className="subhead">More projects</Reveal>
        <ul className="minis">
          {OTHER_PROJECTS.map((p, i) => (
            <Reveal as="li" key={p.title} className="mini" delay={i * 80}>
              <div className="mini__top">
                <h4>{p.title}</h4>
                {p.status ? <span className="pill">{p.status}</span> : null}
              </div>
              <p>{p.desc}</p>
              {p.links?.map((l) => <StoreLink key={l.url} link={l} compact />)}
            </Reveal>
          ))}
        </ul>
      </div>

      {open ? <ProjectSheet project={open} onClose={() => setOpenId(null)} /> : null}
    </section>
  );
}
