import agenda from "../../public/agenda.jpg"

export default function Agenda() {
  const events = [
    {
      year: "2026",
      items: [
        {
          date: "21 février - 20h",
          title: "Frédéric Chopin",
          place: "MJC Les Hauts de Belleville, Paris",
        },
      ],
    },
    {
      year: "2024",
      items: [
        {
          date: "16 octobre - 18h",
          title: 'Concert-vernissage "ÉCLAT"',
          place: "Au Bouffadou, Paris",
        },
      ],
    },
    {
      year: "2022",
      items: [
        {
          date: "8 avril - 16h",
          title: '"Souffles de femmes"',
          place: "CUM de Nice",
        },
        {
          date: "Mars",
          title: "Mairie de Nice",
          place: "Nice",
        },
      ],
    },
    {
      year: "2021",
      items: [
        {
          date: "25 novembre - 19h",
          title: "Concert",
          place: "La Crémaillère, Paris",
        },
        {
          date: "25 octobre",
          title: "Art Expo Paris",
          place: "Concert vernissage",
        },
      ],
    },
    {
      year: "2020",
      items: [
        {
          date: "11 avril",
          title: "Concert",
          place: "MAMAC Nice",
        },
        {
          date: "7 mars",
          title: '"Souffles de femmes"',
          place: "Paris 20",
        },
      ],
    },
  ];

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* IMAGE */}
        <div className="h-80 md:h-[500px]">
          <img
            src={agenda}
            alt="Agenda artistique"
            className="w-full h-full object-cover rounded-2xl shadow-md"
          />
        </div>

        {/* TEXTE */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-gray-900 border-l-4 border-pink-400 pl-4">
            Agenda
          </h2>

          <div className="space-y-8">
            {events.map((section, index) => (
              <div key={index}>
                <h3 className="text-xl font-semibold text-pink-500 mb-2">
                  {section.year}
                </h3>

                <ul className="space-y-3">
                  {section.items.map((event, i) => (
                    <li
                      key={i}
                      className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition"
                    >
                      <p className="text-sm text-gray-500">
                        {event.date}
                      </p>
                      <p className="font-semibold text-gray-800">
                        {event.title}
                      </p>
                      <p className="text-sm text-gray-600">
                        {event.place}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}


