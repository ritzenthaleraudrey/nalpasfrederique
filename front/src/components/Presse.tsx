import { articles } from "../data/articles";

export default function Presse() {
  return (
    <section className="min-h-screen py-12 px-6 bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100">
      <div className="max-w-5xl mx-auto">
        
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Presse
        </h1>

        <div className="flex flex-wrap gap-6 justify-center">
          {articles.map((item, index) => (
            <a
              key={index}
              href={item.file}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group flex flex-col justify-between
                w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)]
                h-48
                bg-white/70 backdrop-blur-md
                rounded-2xl shadow-md p-6
                border border-white/40
                hover:shadow-xl hover:-translate-y-1
                transition
              "
            >
              <div className="flex flex-col items-center text-center flex-grow justify-center">
                
                {/* Icône */}
                <div className="
                  w-16 h-16 flex items-center justify-center rounded-full
                  bg-gradient-to-br from-pink-200 to-purple-200
                  text-purple-600 text-2xl mb-4
                  group-hover:from-pink-500 group-hover:to-purple-500
                  group-hover:text-white
                  transition
                ">
                  📄
                </div>

                {/* Titre */}
                <p className="font-semibold text-gray-800 group-hover:text-purple-600 transition">
                  {item.title}
                </p>

              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}