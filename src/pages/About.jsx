import PageHeader from "../components/PageHeader.jsx";
import { useSeo } from "../lib/useSeo";

export default function About() {
  useSeo({ title: "About — NGO Name", description: "Who we are, our registration, mission, and approach." });

  return (
    <div className="container">
      <PageHeader title="About Us" subtitle="Our mission, registration, and approach" />
      <div className="row" style={{gap:20}}>
        <div className="card">
          <h3>Who we are</h3>
          <p>NGO Name is a registered non-profit headquartered in ______. We work across social, cultural, educational, and medical domains to uplift communities.</p>
          <p><strong>Registration:</strong> Regd. No. ______ • Address: ______</p>
        </div>
        <div className="card">
          <h3>Our approach</h3>
          <ul>
            <li>Human-first programs with local partners</li>
            <li>Transparency and responsible stewardship</li>
            <li>Measurable outcomes and community feedback</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
