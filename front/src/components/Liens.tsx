import { Link } from "react-router-dom";

export default function Liens() {
  const liens = [
    { title: "Label musical", to: "https://www.plazamayorcompany.com/", color: "from-blue-500 to-indigo-500" },
    { title: "Live gallerie", to: "https://frednalpas.livegalerie.com/", color: "from-pink-500 to-purple-500" },
    { title: "Facebook", to: "https://www.facebook.com/frederique.nalpas", color: "from-orange-400 to-pink-500" },
    { title: "Billet reduc'", to: "https://www.billetreduc.com/spectacle-frederique-nalpas.htm", color: "from-cyan-500 to-blue-500" },
    { title: "Deezer", to: "https://www.deezer.com/fr/album/1075471", color: "from-emerald-400 to-teal-500" },
    { title: "Amazon", to: "https://www.amazon.fr/frederique-nalpas/s?k=frederique+nalpas", color: "from-purple-500 to-pink-500" },
  ];

    return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 py-12 px-6">

      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Liens utiles
      </h1>

      {/* FLEX CONTAINER */}
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:flex-wrap gap-4">

        {liens.map((item, index) => (
          <Link
            key={index}
            to={item.to}
            className={`
              w-full md:w-[calc(50%-0.5rem)]
              p-6 text-white font-semibold text-center
              border border-white/50
              shadow-md
              bg-gradient-to-br ${item.color}
              hover:scale-[1.03] hover:shadow-xl
              transition
            `}
          >
            {item.title}
          </Link>
        ))}

      </div>
    </div>
  );
}