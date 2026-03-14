import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© Frédérique Nalpas - Site Web par Audrey Ritzenthaler</p>
      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/galerie">Galerie</Link>
        <Link to="/agenda">Agenda</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </footer>
  );
}
