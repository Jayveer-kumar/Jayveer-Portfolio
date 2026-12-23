import { projects  , profile } from "../data";

export default function Footer() {
  const links = [
  ["home", "Home"], ["about", "About"], ["services", "Services"],
  ["portfolio", "Portfolio"], ["contact", "Contact"],
];  
  return (
    <footer className="footer">
      <div className="foot-grid">
        <div>
          <span className="logo pill-border"><span className="grad">Jayveer</span></span>
          <p>Full Stack Developer building clean, useful web products.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          {links.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}
        </div>
        <div>
          <h4>Best Projects</h4>
          {projects.filter((p) => p.live).map((p) => (
            <a key={p.live} href={p.live} target="_blank" rel="noreferrer">{p.title + p.accent}</a>
          ))}
        </div>
        <div>
          <h4>Follow Me</h4>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.resume} download>Resume</a>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {profile.name}</p>
      <div className="wordmark" aria-hidden="true">JAYVEER</div>
    </footer>
  );
}