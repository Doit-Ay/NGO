import PageHeader from "../components/PageHeader.jsx";
import { useSeo } from "../lib/useSeo";

export default function Donate() {
  useSeo({ title: "Donate — NGO Name", description: "Support our programs with a contribution." });

  return (
    <div className="container">
      <PageHeader title="Donate" subtitle="Your support powers our programs" />
      <div className="row">
        <div className="card">
          <h3>UPI</h3>
          <p>ngo@bank (Example)</p>
        </div>
        <div className="card">
          <h3>Bank Transfer</h3>
          <p><strong>Account:</strong> NGO NAME</p>
          <p><strong>Number:</strong> ______</p>
          <p><strong>IFSC:</strong> ______</p>
          <p><strong>Branch:</strong> ______</p>
        </div>
      </div>
      <p style={{marginTop:16}} className="muted">For 80G/CSR receipts, email: donate@ngo.org</p>
    </div>
  );
}
