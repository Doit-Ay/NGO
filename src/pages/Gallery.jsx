import { useState } from "react";
import Lightbox from "../components/Lightbox.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useSeo } from "../lib/useSeo";

const files = [
  "event1.jpg","event2.jpg","event3.jpg",
  "planting1.jpg","children1.jpg","distribution1.jpg"
];

export default function Gallery() {
  useSeo({ title: "Gallery — NGO Name", description: "Photos from our events and field work." });

  const [current, setCurrent] = useState(null);
  return (
    <div className="container">
      <PageHeader title="Gallery" subtitle="Events & field moments" />
      <div className="gallery-grid">
        {files.map((f,i)=>(
          <img
            key={i}
            className="gallery-thumb"
            src={`/gallery/${f}`}
            alt=""
            onClick={()=>setCurrent(`/gallery/${f}`)}
          />
        ))}
      </div>
      <Lightbox src={current} onClose={()=>setCurrent(null)} />
    </div>
  );
}
