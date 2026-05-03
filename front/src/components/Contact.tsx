export default function Contact() {
  const contacts = [
    {
      name: "Artiste : Frédérique Nalpas",
      phone: "+33664188068",
      displayPhone: "+33 6 64 18 80 68",
      email: "nalpas@hotmail.com",
    },
    {
      name: "Assitante : Isabelle Crémier",
      phone: "+32478539777",
      displayPhone: "+32 4 78 53 97 77",
      email: "assitante.nalpas@gmail.com",
    },
  ];

  return (
    <section className="min-h-screen pt-10 pb-16 px-6 bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100">
      <div className="max-w-4xl mx-auto w-full">
        
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Contact
        </h1>

        <div className="flex flex-wrap gap-6 justify-center">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className="
                w-full sm:w-[45%]
                bg-white/70 backdrop-blur-md
                rounded-2xl shadow-md p-8 text-center
                hover:shadow-xl hover:-translate-y-1
                transition
                border border-white/40
              "
            >
              <h2 className="text-lg font-semibold text-gray-800 mb-6">
                {contact.name}
              </h2>

              {/* Téléphone */}
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center justify-center gap-3 mb-4 text-gray-700 hover:text-purple-600 transition"
              >
                <span className="text-xl bg-purple-100 text-purple-600 p-2 rounded-full">
                  📞
                </span>
                <span>{contact.displayPhone}</span>
              </a>

              {/* Email */}
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center justify-center gap-3 text-gray-700 hover:text-pink-500 transition"
              >
                <span className="text-xl bg-pink-100 text-pink-500 p-2 rounded-full">
                  ✉️
                </span>
                <span>{contact.email}</span>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}