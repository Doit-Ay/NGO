import PageHeader from "../components/PageHeader.jsx";
import { useSeo } from "../lib/useSeo";

const programs = [
  {
    title: "Social Welfare",
    desc: "Essential items distribution, livelihood support, and crisis response.",
    points: ["Essential daily-use kits", "Livelihood assistance", "Local volunteer network"]
  },
  {
    title: "Education",
    desc: "Awareness sessions, study materials, and digital literacy.",
    points: ["Awareness content", "Learning kits", "Mentorship circles"]
  },
  {
    title: "Culture",
    desc: "Community events that build trust and belonging.",
    points: ["Festivals & arts", "Community gatherings", "Local heritage"]
  },
  {
    title: "Health",
    desc: "Preventive care awareness and basic medical camps with partners.",
    points: ["Hygiene awareness", "Check-ups", "Referrals to clinics"]
  }
];

export default function Programs() {
  useSeo({ title: "Programs — NGO Name", description: "Our program areas across social welfare, education, culture, and health." });

  return (
    <div className="container">
      <PageHeader title="Programs" subtitle="What we do" />
      <div className="grid-cards">
        {programs.map(p=>(
          <div className="card" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <ul>
              {p.points.map((pt,i)=><li key={i}>{pt}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
