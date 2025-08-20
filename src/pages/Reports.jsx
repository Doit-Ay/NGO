import PageHeader from "../components/PageHeader.jsx";
import { useSeo } from "../lib/useSeo";

export default function Reports() {
  useSeo({ title: "Reports — NGO Name", description: "Downloads and documents." });

  return (
    <div className="container">
      <PageHeader title="Reports & Downloads" />
      <div className="card">
        <h3>Brochure / Overview</h3>
        <p>Download our NGO overview.</p>
        <a className="button" href="/docs/Overview.pdf" target="_blank" rel="noreferrer">Download PDF</a>
      </div>
    </div>
  );
}
