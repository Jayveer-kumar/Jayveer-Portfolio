import { useState } from "react";
import { faqs , profile } from "../data";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq  panel">
      {/* <div> */}
      <span className="tag light reveal">Frequently Asked Questions</span>
      <h2 className="headline reveal"><span className="grad-warm">Have A Question?</span> Here Are Quick Answers.</h2>
      <div className="faq-grid">
        <div className="call holo reveal">
          <h3>LET'S TALK</h3>
          <p>Have a role or a project in mind? Message me directly.</p>
          <a className="btn btn-grad" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a>
        </div>
        <div className="questions">
          {faqs.map((f, i) => (
            <div key={f.q} className={`qa ${open === i ? "open" : ""}`}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}<span>{open === i ? "−" : "+"}</span>
              </button>
              <div className="answer"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
      {/* </div> */}
    </section>
  );
}