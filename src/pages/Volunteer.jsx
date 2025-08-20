import PageHeader from "../components/PageHeader.jsx";
import { useSeo } from "../lib/useSeo";
import { useState } from "react";

export default function Volunteer() {
  useSeo({ title: "Volunteer — NGO Name", description: "Sign up to volunteer with us." });

  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true); // replace with real submission later
  };

  if (sent) {
    return (
      <div className="container section">
        <h3>Thanks for volunteering!</h3>
        <p>We’ll reach out to you shortly.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <PageHeader title="Volunteer" subtitle="Join our mission" />
      <form className="form" onSubmit={onSubmit}>
        <input className="input" required placeholder="Full Name" />
        <input className="input" type="email" required placeholder="Email" />
        <input className="input" required placeholder="Phone" />
        <select className="select" defaultValue="">
          <option value="" disabled>Area of Interest</option>
          <option>Social Welfare</option><option>Education</option>
          <option>Culture</option><option>Health</option>
        </select>
        <textarea className="textarea" placeholder="Tell us about yourself" />
        <button className="button primary">Submit</button>
      </form>
    </div>
  );
}
