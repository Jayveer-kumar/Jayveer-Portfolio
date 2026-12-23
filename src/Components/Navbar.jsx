import { useState } from "react";

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);

  const links = [
  ["home", "Home"], ["about", "About"], ["services", "Services"],
  ["portfolio", "Portfolio"], ["contact", "Contact"],
  ];
  return (
    <nav className="nav">
      <a href="#home" className="logo pill-border"><span className="grad">Jayveer</span></a>
      <div id="menu" className={`menu ${open ? "open" : ""}`}>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </div>
      <a href="#contact" className="btn btn-grad nav-cta">Let's Collaborate ↗</a>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>
    </nav>
  );
}