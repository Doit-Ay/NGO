import PageHeader from "../components/PageHeader.jsx";
import { useSeo } from "../lib/useSeo";

export default function Initiatives() {
  useSeo({ title: "Initiatives — NGO Name", description: "Snapshots of our on-ground work and partnerships." });

  return (
    <div className="container">
      <PageHeader title="Initiatives" subtitle="On-ground support & partnerships" />
      <div className="grid-cards">
        <div className="card">
          <h3>Children’s Home Support</h3>
          <p>Support activities like nutrition, cleanliness, and campus upkeep conducted with partner homes.</p>
          <ul>
            <li>Nutritious food & milk drives</li>
            <li>Planting & campus upkeep</li>
            <li>Hygiene & daily-needs kits</li>
          </ul>
        </div>
        <div className="card">
          <h3>Community Hygiene</h3>
          <p>Workshops and material distribution to promote everyday hygiene practices.</p>
          <ul>
            <li>Awareness sessions</li>
            <li>Period hygiene kits</li>
            <li>Clean water habits</li>
          </ul>
        </div>
        <div className="card">
          <h3>Learning Support</h3>
          <p>Mentorship circles, basic digital literacy, and study materials.</p>
          <ul>
            <li>Reading circles</li>
            <li>Device basics</li>
            <li>Study kits</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
