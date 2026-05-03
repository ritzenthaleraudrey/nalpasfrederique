import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-gray-800">

      {/* HERO */}
      <section className="mx-auto max-w-5xl mt-10 p-10 text-center text-white
        bg-gradient-to-r from-blue-600 via-pink-500 to-orange-400 shadow-lg">

        <h1 className="text-4xl font-bold mb-4">
          L’énergie en live ⚡
        </h1>

        <p className="mb-6 text-lg">
          Concerts, vidéos, presse… tout au même endroit.
        </p>
      </section>

      {/* CARTES */}
      <section className="mx-auto max-w-5xl mt-6 p-6 grid grid-cols-2 md:grid-cols-3 gap-4 bg-gray-100">

        <Link
          to="/galerie"
          className="p-6 text-white font-semibold text-center
          border-2 border-white
          shadow-md
          bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500
          hover:scale-[1.03] hover:shadow-xl transition"
        >
          📸 Galerie
        </Link>

        <Link
          to="/videos"
          className="p-6 text-white font-semibold text-center
          border-2 border-white
          shadow-md
          bg-gradient-to-br from-orange-400 via-pink-500 to-red-500
          hover:scale-[1.03] hover:shadow-xl transition"
        >
          🎬 Vidéos
        </Link>

        <Link
          to="/presse"
          className="p-6 text-white font-semibold text-center
          border-2 border-white
          shadow-md
          bg-gradient-to-br from-blue-500 via-cyan-400 to-indigo-500
          hover:scale-[1.03] hover:shadow-xl transition"
        >
          📰 Presse
        </Link>

        <Link
          to="/radio"
          className="p-6 text-white font-semibold text-center
          border-2 border-white
          shadow-md
          bg-gradient-to-br from-purple-500 via-fuchsia-500 to-pink-500
          hover:scale-[1.03] hover:shadow-xl transition"
        >
          🎤 TV / Radio
        </Link>

        <Link
          to="/agenda"
          className="p-6 text-white font-semibold text-center
          border-2 border-white
          shadow-md
          bg-gradient-to-br from-emerald-400 via-teal-400 to-blue-500
          hover:scale-[1.03] hover:shadow-xl transition"
        >
          📅 Agenda
        </Link>

      </section>

    </div>
  );
}