import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative flex items-center justify-between px-6 py-4 bg-white shadow-md z-40">

      {/* TITLE */}
      <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-blue-500 to-indigo-500">
        <Link to="/" className="hover:opacity-80 transition">
          Frédérique Nalpas
        </Link>
      </h1>

      {/* BURGER (mobile only) */}
      <button
        className="md:hidden text-3xl"
        onClick={() => setOpen(true)}
      >
        ☰
      </button>

      {/* DESKTOP MENU */}
      <nav className="hidden md:flex gap-6 text-sm font-semibold">
        <Link to="/">Accueil</Link>
        <Link to="/galerie">Galerie</Link>
        <Link to="/videos">Vidéos</Link>
        <Link to="/agenda">Agenda</Link>
        <Link to="/bio">Bio</Link>
        <Link to="/presse">Presse</Link>
        <Link to="/radio">Radio / TV</Link>
        <Link to="/liens">Liens</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      {/* OVERLAY MOBILE */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR MOBILE */}
      <nav
        className={`
          fixed top-0 right-0 h-full w-44 z-50
          bg-gradient-to-b from-purple-600 via-pink-500 to-orange-400
          text-white
          px-3 py-4
          flex flex-col items-center gap-2
          transform transition-transform duration-300
          md:hidden
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >

        {/* CLOSE */}
        <button
          className="text-lg mb-2"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>

        <Link className="text-sm font-semibold text-center w-full" onClick={() => setOpen(false)} to="/">Accueil</Link>
        <Link className="text-sm font-semibold text-center w-full" onClick={() => setOpen(false)} to="/galerie">Galerie</Link>
        <Link className="text-sm font-semibold text-center w-full" onClick={() => setOpen(false)} to="/videos">Vidéos</Link>
        <Link className="text-sm font-semibold text-center w-full" onClick={() => setOpen(false)} to="/agenda">Agenda</Link>
        <Link className="text-sm font-semibold text-center w-full" onClick={() => setOpen(false)} to="/bio">Bio</Link>
        <Link className="text-sm font-semibold text-center w-full" onClick={() => setOpen(false)} to="/presse">Presse</Link>
        <Link className="text-sm font-semibold text-center w-full" onClick={() => setOpen(false)} to="/radio">Radio / TV</Link>
        <Link className="text-sm font-semibold text-center w-full" onClick={() => setOpen(false)} to="/liens">Liens</Link>
        <Link className="text-sm font-semibold text-center w-full" onClick={() => setOpen(false)} to="/contact">Contact</Link>

      </nav>
    </header>
  );
}