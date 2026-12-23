import { useEffect, useState } from "react";
import About from "./Components/About.jsx";
import Services from "./Components/Services.jsx";
import Portfolio from "./Components/Portfolio.jsx";
import Faq from "./Components/Faq.jsx";
import Contact from "./Components/Contact.jsx";
import Hero from "./Components/Hero.jsx";
import Navbar from "./Components/Navbar.jsx";
import Footer from "./Components/Footer.jsx";

const links = [
  ["home", "Home"], ["about", "About"], ["services", "Services"],
  ["portfolio", "Portfolio"], ["contact", "Contact"],
];


/* Scroll animationn */
function useScrollEffects(setActive) {
  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          reveal.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(([id]) => spy.observe(document.getElementById(id)));

    return () => { reveal.disconnect(); spy.disconnect(); };
  }, [setActive]);
}


export default function App() {
  const [active, setActive] = useState("home");
  useScrollEffects(setActive);
  return (
    <>
      <Navbar active={active} />
      <main className="main-content" >
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
