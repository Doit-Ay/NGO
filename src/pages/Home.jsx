import { useSeo } from "../lib/useSeo";

export default function Home() {
  useSeo({
    title: "NGO Name — Building Stronger Communities",
    description: "Official website of NGO Name. Our programs focus on social welfare, education, culture, and health."
  });

  return (
    <div className="container">
      <section className="hero">
        <div className="row row-2" style={{alignItems:"center"}}>
          <div>
            <h1>Together, we enable dignity, opportunity, and hope.</h1>
            <p>We run people-first programs in social welfare, education, culture, and medical support.</p>
            <div style={{display:"flex", gap:10, marginTop:16}}>
              <a className="button primary" href="/volunteer">Become a Volunteer</a>
              <a className="button" href="/donate">Donate</a>
            </div>
          </div>
          <img src="/gallery/hero.jpg" alt="Community" />
        </div>
      </section>

      <section className="section">
        <div className="grid-cards">
          {[
            {k:"Programs", v:"Sustainable, local, and measurable"},
            {k:"Education", v:"Awareness drives & learning support"},
            {k:"Health", v:"Preventive care & hygiene essentials"},
            {k:"Culture", v:"Community events & engagement"}
          ].map((c)=>(
            <div key={c.k} className="card">
              <div className="badge">{c.k}</div>
              <p>{c.v}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
