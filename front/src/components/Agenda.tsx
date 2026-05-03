import agenda from "../../src/assets/agenda.jpg";
import {events} from "../data/events"

export default function Agenda() {

  return (
    <section className="py-16 px-6 bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100">

      {/* CONTENEUR */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10">

        {/* TEXTE */}
        <div className="md:w-1/2 order-1 md:order-1">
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
                      <p className="text-sm text-gray-500">{event.date}</p>
                      <p className="font-semibold text-gray-800">
                        {event.title}
                      </p>
                      <p className="text-sm text-gray-600">{event.place}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* IMAGE */}
        <div className="md:w-1/2 order-2 md:order-2 flex justify-center">
          <img
            src={agenda}
            alt="Agenda artistique"
            className="w-full max-w-md h-[400px] md:h-[500px] object-cover rounded-2xl shadow-md"
          />
        </div>

      </div>
    </section>
  );
}