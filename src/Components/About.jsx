import { profile } from "../data";

export default function About() {
  return (
    <section id="about" className="section">
      <span className="tag reveal">About</span>
      <h2 className="headline reveal">
        <span className="grad-warm">I Turn Ideas Into</span> Working Products. Clean Code,{" "}
        <span className="grad-warm">Thoughtful Design</span> <em>And Reliable Backends.</em>
      </h2>
      <p className="lead reveal">
        I am a BCA 2026 graduate from Badaun who loves building things independently. I work across the whole
        stack: interface, APIs, database and deployment, with a fast-learning and ownership-driven mindset.
      </p>
      <div className="stats">
        <article className="stat holo reveal"><strong>20+</strong><p>Full stack projects built and deployed live.</p></article>
        <div className="stat-col">
          <article className="stat night reveal"><strong>Java + MERN</strong><p>Two stacks, one developer.</p></article>
          <article className="stat peach reveal"><strong className="grad">30–40s</strong><p>Song to spatial audio in HoloSound.</p></article>
        </div>
        <article className="stat quote reveal">
          <p>“Build it properly, ship it, then keep improving it.”</p>
          <a href={profile.resume} download>Get my resume ↓</a>
        </article>
      </div>
    </section>
  );
}