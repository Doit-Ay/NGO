import PageHeader from "../components/PageHeader.jsx";
import { useSeo } from "../lib/useSeo";

const posts = [
  { title: "Hygiene kits distributed", date: "2025-07-02", summary: "Collaborated with local volunteers to distribute daily-use hygiene kits." },
  { title: "Reading circle launched", date: "2025-06-18", summary: "Weekend reading sessions with children at partner center." }
];

export default function News() {
  useSeo({ title: "News — NGO Name", description: "Updates from our work." });

  return (
    <div className="container">
      <PageHeader title="News" subtitle="Latest updates" />
      <div className="grid-cards">
        {posts.map((p)=>(
          <div className="card" key={p.title}>
            <div className="badge">{new Date(p.date).toLocaleDateString()}</div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
