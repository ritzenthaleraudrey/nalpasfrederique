import genreClimat from "../../public/pdfs/Genre et climat.pdf"

export default function Presse() {
  const articles = [
    {
      title: "COP 22 Marrakech 2016 ",
      file: genreClimat,
    },
    {
      title: "Interview Culture",
      file: "/pdfs/interview-culture.pdf",
    },
    {
      title: "Critique Concert",
      file: "/pdfs/critique-concert.pdf",
    },
    {
      title: "Dossier de Presse",
      file: "/pdfs/dossier-presse.pdf",
    },
  ];

  return (
    <section className="min-h-screen py-16 px-6 bg-gray-100">
      <div className="max-w-5xl mx-auto">
        
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Presse
        </h1>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {articles.map((item, index) => (
            <a
              key={index}
              href={item.file}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <div className="flex flex-col items-center text-center">
                
                {/* Icône PDF */}
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-pink-100 text-pink-500 text-2xl mb-4 group-hover:bg-pink-500 group-hover:text-white transition">
                  📄
                </div>

                {/* Titre */}
                <p className="font-semibold text-gray-800 group-hover:text-pink-500 transition">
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