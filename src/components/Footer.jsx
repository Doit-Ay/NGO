export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
        <div>© {new Date().getFullYear()} NGO Name</div>
        <div className="muted">Regd. No.: ______ • City, State</div>
      </div>
    </footer>
  );
}
