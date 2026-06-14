import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

export default function Contact() {
  const contacts = [
    {
      name: "Artiste : Frédérique Nalpas",
      phone: "+33664188068",
      displayPhone: "+33 6 64 18 80 68",
      email: "nalpas@hotmail.com",
    },
    {
      name: "Assistante : Isabelle Crémer",
      phone: "+32478539777",
      displayPhone: "+32 4 78 53 97 77",
      email: "assistante.fnalpas@gmail.com",
    },
  ];

  return (
    <>
  <Helmet>
    <title>
      Contact | Frédérique Nalpas
    </title>

    <meta
      name="description"
      content="Découvrez les collections Envol, Tango Passion, Amor et les œuvres picturales de Frédérique Nalpas."
    />

    <meta
      name="keywords"
      content="Frédérique Nalpas, peinture, piano, musique, art, performance, concert, vidéo-projection, exposition, œuvre, couleur, jaune, bleu, rouge, clavier, voyage, pictural, sonore, enregistrement, écran, pastel, émotion, Liszt, Piazzolla, Chopin, livegalerie, prestation, presse, blanc, noir, lumière, carrière, Lyon, Paris, pianiste, peintre, Parisienne, Zaïre, Belgique, amour, femme, figuratif"
    />
  </Helmet>

  <section
      className="
        relative
        isolate
        overflow-hidden
        min-h-screen
        py-16
        px-6
        bg-[radial-gradient(circle_at_top_left,#38bdf833,transparent_25%),radial-gradient(circle_at_bottom_right,#06b6d433,transparent_25%),linear-gradient(135deg,#0b1020_0%,#10224f_45%,#1d4ed8_100%)]
      "
    >

      {/* HALOS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            top-[-120px]
            left-[-100px]
            w-[420px]
            h-[420px]
            rounded-full
            bg-sky-400/20
            blur-3xl
          "
        />

        <motion.div
          animate={{
            x: [0, -30, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            bottom-[-140px]
            right-[-80px]
            w-[380px]
            h-[380px]
            rounded-full
            bg-cyan-300/20
            blur-3xl
          "
        />

        <motion.div
          animate={{
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="
            absolute
            top-[40%]
            left-[35%]
            w-[300px]
            h-[300px]
            rounded-full
            bg-indigo-300/10
            blur-3xl
          "
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-4xl mx-auto">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >

          <h1
            className="
              text-4xl
              md:text-3xl
              font-black
              text-white
              mb-4
            "
          >
            Contact
          </h1>

          <div
            className="
              mx-auto
              w-24
              h-[3px]
              bg-gradient-to-r
              from-sky-400
              via-cyan-300
              to-indigo-400
            "
          />

          <p className="text-white/70 mt-5">
            Pour toute demande artistique, concert ou collaboration.
          </p>

        </motion.div>

        {/* CONTACTS */}
        <div className="flex flex-col gap-8 max-w-3xl mx-auto">

          {contacts.map((contact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
                duration: 0.7,
              }}
              whileHover={{
                y: -6,
                scale: 1.01,
              }}
              className="
                relative
                overflow-hidden
                border border-white/10
                rounded-3xl
                shadow-2xl
                bg-gradient-to-br
                from-blue-950/80
                via-slate-800/70
                to-cyan-400/20
                backdrop-blur-sm
                p-8
              "
            >

              {/* GLOW */}
              <motion.div
                animate={{
                  x: ["-150%", "250%"],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                  delay: index * 0.6,
                }}
                className="
                  absolute
                  inset-0
                  opacity-10
                  bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.8),transparent)]
                "
              />

              <div className="relative z-10 text-center">

                {/* NAME */}
                <h2
                  className="
                    text-2xl
                    font-bold
                    text-white
                    mb-8
                  "
                >
                  {contact.name}
                </h2>

                {/* PHONE */}
                <motion.a
                  whileHover={{
                    scale: 1.02,
                  }}
                  href={`tel:${contact.phone}`}
                  className="
                    flex
                    items-center
                    justify-center
                    gap-4
                    mb-5
                    text-slate-200
                    hover:text-cyan-200
                    transition
                    p-4
                    rounded-xl
                    hover:bg-white/5
                  "
                >

                  <span
                    className="
                      text-2xl
                      bg-cyan-400/20
                      text-cyan-200
                      p-3
                      rounded-full
                    "
                  >
                    📞
                  </span>

                  <span className="text-lg font-medium">
                    {contact.displayPhone}
                  </span>

                </motion.a>

                {/* EMAIL */}
                <motion.a
                  whileHover={{
                    scale: 1.02,
                  }}
                  href={`mailto:${contact.email}`}
                  className="
                    flex
                    items-center
                    justify-center
                    gap-4
                    text-slate-200
                    hover:text-cyan-200
                    transition
                    p-4
                    rounded-xl
                    hover:bg-white/5
                  "
                >

                  <span
                    className="
                      text-2xl
                      bg-indigo-400/20
                      text-indigo-200
                      p-3
                      rounded-full
                    "
                  >
                    ✉️
                  </span>

                  <span className="text-lg font-medium">
                    {contact.email}
                  </span>

                </motion.a>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
    </>
  );
}