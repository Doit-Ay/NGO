import PageHeader from "../components/PageHeader.jsx";
import { useSeo } from "../lib/useSeo";

const team = [
  { name: "Member 1", role: "Project Lead" },
  { name: "Member 2", role: "UI/UX" },
  { name: "Member 3", role: "Content" },
  { name: "Member 4", role: "Frontend" },
  { name: "Member 5", role: "Gallery/Media" },
  { name: "Member 6", role: "Deployment" },
  { name: "Member 7", role: "QA & A11y" }
];

export default function Team() {
  useSeo({ title: "Team — NGO Name", description: "Our contributors and volunteers." });

  return (
    <div className="container">
      <PageHeader title="Team" subtitle="People behind the work" />
      <div className="grid-cards">
        {team.map(t=>(
          <div className="card" key={t.name}>
            <h3>{t.name}</h3>
            <p>{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
