import { useState } from "react";
import { projects } from "../data";

function ProjectImage({ src, name }) {
  const [missing, setMissing] = useState(false);
  return (
    <div className="shot">
      {missing ? (
        <span className="placeholder">{name}</span>
      ) : (
        <img src={src} alt={`${name} screenshot`} onError={() => setMissing(true)} />
      )}
    </div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio panel">
      <h2 className="giant" aria-label="Portfolio">PORTFOLIO</h2>
      <div className="project-list">
        {projects.map((p, i) => (
          <article key={p.heading} className={`project ${p.theme}`} style={{ "--i": i }}>
            <div className="info">
              <h3>{p.title}<span className="serif">{p.accent}</span></h3>
              {p.status && <span className="status">{p.status}</span>}
              <h4>{p.heading}</h4>
              <p>{p.text}</p>
              <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="actions">
                {p.live && <a className="btn btn-dark" href={p.live} target="_blank" rel="noreferrer">Live Preview ↗</a>}
                {p.github && <a className="btn btn-line" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
              </div>
            </div>
            <ProjectImage src={p.image} name={p.title + p.accent} />
          </article>
        ))}
      </div>
    </section>
  );
}