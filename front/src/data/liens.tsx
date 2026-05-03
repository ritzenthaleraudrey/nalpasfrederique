import Lien from "../components/Liens";

const liens = [
  {
    title: "Site officiel",
    to: "/",
    description: "Accueil du site",
    color: "from-blue-500 to-indigo-500",
  },
  {
    title: "Galerie",
    to: "/galerie",
    description: "Œuvres et images",
    color: "from-pink-500 to-purple-500",
  },
  {
    title: "Vidéos",
    to: "/videos",
    description: "Performances filmées",
    color: "from-orange-400 to-pink-500",
  },
  {
    title: "Presse",
    to: "/presse",
    description: "Articles et médias",
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Agenda",
    to: "/agenda",
    description: "Dates de concerts",
    color: "from-emerald-400 to-teal-500",
  },
  {
    title: "Contact",
    to: "/contact",
    description: "Me joindre",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "TV / Radio",
    to: "/radio",
    description: "Passages médias",
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    title: "YouTube",
    to: "https://youtube.com",
    description: "Chaîne officielle",
    color: "from-red-500 to-orange-500",
  },
  {
    title: "Instagram",
    to: "https://instagram.com",
    description: "Photos & coulisses",
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Booking",
    to: "/contact",
    description: "Spectacles & concerts",
    color: "from-indigo-500 to-purple-500",
  },
];

export default function Liens() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 py-12 px-6">

      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Liens utiles
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {liens.map((item, index) => (
          <Lien
            key={index}
            title={item.title}
            to={item.to}
            description={item.description}
            color={item.color}
          />
        ))}
      </div>

    </div>
  );
}