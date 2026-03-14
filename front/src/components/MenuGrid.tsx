import { Link } from "react-router-dom";

const items = [
  { label: "Galerie", icon: "🎨", path: "/galerie" },
  { label: "Vidéos", icon: "▶️", path: "/videos" },
  { label: "Agenda", icon: "📅", path: "/agenda" },
  { label: "Presse", icon: "📰", path: "/presse" },
  { label: "Contact", icon: "✉️", path: "/contact" },
];

export default function MenuGrid() {
  return (
    <section className="menu-grid">
      {items.map((item) => (
        <Link to={item.path} key={item.label} className="menu-card">
          <span className="icon">{item.icon}</span>
          <p>{item.label}</p>
        </Link>
      ))}
    </section>
  );
}
