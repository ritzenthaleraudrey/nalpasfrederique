export default function Contact() {
  const contacts = [
    {
      name: "Contact principal",
      phone: "+33600000000",
      displayPhone: "+33 6 00 00 00 00",
      email: "contact@frederique-nalpas.com",
    },
    {
      name: "Booking / Presse",
      phone: "+33611111111",
      displayPhone: "+33 6 11 11 11 11",
      email: "booking@frederique-nalpas.com",
    },
  ];

  return (
    <section className="min-h-screen py-16 px-6 bg-gray-100 flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Contact
        </h1>

        <div className="flex flex-wrap gap-6 justify-center">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className="w-full sm:w-[45%] bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-lg transition"
            >
              <h2 className="text-lg font-semibold text-gray-800 mb-6">
                {contact.name}
              </h2>

              {/* Téléphone */}
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center justify-center gap-3 mb-4 text-gray-700 hover:text-blue-500 transition"
              >
                <span className="text-xl">📞</span>
                <span>{contact.displayPhone}</span>
              </a>

              {/* Email */}
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center justify-center gap-3 text-gray-700 hover:text-pink-500 transition"
              >
                <span className="text-xl">✉️</span>
                <span>{contact.email}</span>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}