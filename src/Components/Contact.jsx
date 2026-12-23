import { profile } from "../data";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  const send = async (e) => {
    e.preventDefault();
    const form = e.target;
    const d = new FormData(form);
    
    // if not api key then open email 
    if(!profile.webformsKey){
      const subject = encodeURIComponent(`Portfolio enquiry from ${d.get("name")}`);
      const body = encodeURIComponent(`${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }
    d.append("access_key",profile.webformsKey);
    d.append("subject",`Portfolio enquiry from ${d.get("name")}`);
    setStatus("sending");
    try {
      const  res = await fetch("https://api.web3forms.com/submit",{method: "POST", body: d});
      const data = await res.json();
      if(!data.success) throw new Error(data.message);
      form.reset();
      setStatus("sent");      
    } catch {
      setStatus("error");      
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="reveal">
        <span className="tag">Contact</span>
        <h2 className="headline"><span className="grad-warm">Let's Build</span> Something Great Together.</h2>
        <ul className="details">
          <li><b>Email</b><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><b>Phone</b><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
          <li><b>Location</b><span>{profile.location}</span></li>
        </ul>
      </div>
      <form className="form reveal" onSubmit={send}>
        <input name="name" placeholder="Your name" aria-label="Your name" required />
        <input name="email" type="email" placeholder="Your email" aria-label="Your email" required />
        <textarea name="message" rows="5" placeholder="Tell me about your project" aria-label="Message" required />
        {/* hidden field for the spam bots */}
        <input type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" style={{display: "none"}} />

         <button className="btn btn-grad" disabled={status === "sending"} >
          {status === "sending" ? "Sending..." : "Send Message ↗"}
         </button>
         <small role="status">
          {status === "sent" && "Thank you! Your message has been sent."}
          {status === "error" && `Message could not be sent. Please email me at ${profile.email}.`}
          {status === "idle" && !profile.webformsKey && "This opens your email app with the message filled in."}
        </small>
      </form>
    </section>
  );
}