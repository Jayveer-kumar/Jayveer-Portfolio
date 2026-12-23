import { services } from "../data";

export default function Services() {
  return (
    <section id="services" className="section">
      <span className="tag reveal">Services</span>
      <h2 className="headline reveal"><span className="grad-warm">What I Do</span> And What I Can Build <em>For You.</em></h2>
      <div className="services">
        {services.map((s) => (
          <article key={s.title} className="service reveal">
            <span className="icon">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul className="chips">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}