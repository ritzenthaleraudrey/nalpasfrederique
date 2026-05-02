import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">

<h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-blue-500 to-indigo-500">
  <Link to="/" className="hover:opacity-80 transition">
    Frédérique Nalpas
  </Link>
</h1>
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
