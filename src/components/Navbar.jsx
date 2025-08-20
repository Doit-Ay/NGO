import { NavLink, Link } from "react-router-dom";

const links = [
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/initiatives", label: "Initiatives" },   // field/ashram work (no timeline)
  { to: "/gallery", label: "Gallery" },
  { to: "/volunteer", label: "Volunteer" },
  { to: "/donate", label: "Donate" },
  { to: "/news", label: "News" },
  { to: "/reports", label: "Reports" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" }
];

export default function Navbar() {
  return (
    <header className="header">
      <div className="container nav">
        <Link to="/" className="brand" style={{fontWeight:700}}>NGO Name</Link>
        <nav className="nav-links">
          {links.map(({to,label}) => (
            <NavLink
              key={to}
              to={to}
              className={({isActive}) => "nav-link" + (isActive ? " active" : "")}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
