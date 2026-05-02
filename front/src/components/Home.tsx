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
      <section className="mx-auto max-w-5xl mt-6 p-6 grid grid-cols-2 md:grid-cols-3 gap-4 bg-gray-200 ">

        {/* Cartes colorées */}
        <div className="p-6 text-white font-semibold bg-gradient-to-r from-purple-500 to-pink-500 shadow">
          📸 Galerie
        </div>

        <div className="p-6 text-white font-semibold bg-gradient-to-r from-pink-500 to-orange-400 shadow">
          🎬 Vidéos
        </div>

        <div className="p-6 text-white font-semibold bg-gradient-to-r from-blue-500 via-pink-500 to-orange-400 shadow">
          📰 Presse
        </div>

        <div className="p-6 text-white font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 shadow">
          🎤 TV / Radio
        </div>

        <div className="p-6 text-white font-semibold bg-gradient-to-r from-purple-500 to-pink-500 shadow">
          📅 Agenda
        </div>
      </section>

    </div>
  );
}
