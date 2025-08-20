import PageHeader from "../components/PageHeader.jsx";
import { useSeo } from "../lib/useSeo";
import { useState } from "react";

export default function Contact() {
  useSeo({ title: "Contact — NGO Name", description: "Reach out to our team." });

  const [sent, setSent] = useState(false);
  const onSubmit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <div className="container">
      <PageHeader title="Contact" subtitle="We’d love to hear from you" />
      {!sent ? (
        <form className="form" onSubmit={onSubmit}>
          <input className="input" required placeholder="Full Name" />
          <input className="input" type="email" required placeholder="Email" />
          <input className="input" required placeholder="Phone" />
          <textarea className="textarea" placeholder="Your message" />
          <button className="button primary">Send</button>
        </form>
      ) : (
        <div className="card">Thanks! We’ll get back to you soon.</div>
      )}
      <hr className="hr" />
      <div className="row">
        <div className="card">
          <h3>Address</h3>
          <p>NGO Name, Street, Area, City, PIN</p>
          <p><strong>Email:</strong> info@ngo.org</p>
          <p><strong>Phone:</strong> +91-__________</p>
        </div>
        <div className="card">
          <h3>Find us</h3>
          <p>Embed a map iframe here if you want.</p>
        </div>
      </div>
    </div>
  );
}
