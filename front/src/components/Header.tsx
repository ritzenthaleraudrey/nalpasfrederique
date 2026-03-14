import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <h1>Frédérique Nalpas</h1>
      <button className="burger" onClick={() => setOpen(!open)}>
        ☰
      </button>
      <nav className={open ? "nav open" : "nav"}>
        <Link to="/">Accueil</Link>
        <Link to="/galerie">Galerie</Link>
        <Link to="/videos">Vidéos</Link>
        <Link to="/agenda">Agenda</Link>
        <Link to="/bio">Bio</Link>
        <Link to="/presse">Presse</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}
