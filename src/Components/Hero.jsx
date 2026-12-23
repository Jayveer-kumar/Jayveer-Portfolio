import { profile , skills } from "../data";

export default function Hero() {
  return (
    <header id="home" className="hero panel">
      <img src="/hero.webp" alt={profile.name} className="hero-img" />
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="hello rise">I Am {profile.name}</p>
        <h1>
          <span className="line-1 rise d1">FULL STACK</span>
          <span className="line-2 rise d2">
            <a href="#portfolio" className="arrow" aria-label="See my projects">→</a>
            <span className="grad-warm">DEVELOPER</span>
          </span>
        </h1>
        <p className="hero-sub rise d3">
          Java · Spring Boot · React · MERN. I design, build and deploy web apps from idea to live product.
        </p>
        <div className="hero-actions rise d4">
          <a href={profile.resume} download className="btn btn-grad">Download Resume ↓</a>
          <a href="#contact" className="btn btn-glass">Contact Me</a>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[...skills, ...skills].map((s, i) => <span key={i}><i />{s}</span>)}
        </div>
      </div>
    </header>
  );
}