import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

export default function Liens() {
  const liens = [
    {
      title: "Label musical",
      to: "https://www.plazamayorcompany.com/",
      color: "from-blue-500 to-indigo-500",
    },
    {
      title: "Live galerie",
      to: "https://frednalpas.livegalerie.com/",
      color: "from-pink-500 to-purple-500",
    },
    {
      title: "Facebook",
      to: "https://www.facebook.com/frederique.nalpas",
      color: "from-orange-400 to-pink-500",
    },
    {
      title: "Billet reduc'",
      to: "https://www.billetreduc.com/spectacle-frederique-nalpas.htm",
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Deezer",
      to: "https://www.deezer.com/fr/album/1075471",
      color: "from-emerald-400 to-teal-500",
    },
    {
      title: "Amazon",
      to: "https://www.amazon.fr/frederique-nalpas/s?k=frederique+nalpas",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Wikipedia",
      to: "https://fr.wikipedia.org/wiki/Fr%C3%A9d%C3%A9rique_Nalpas",
      color: "from-orange-400 to-pink-500",
    },
  ];

  return (
    <>
  <Helmet>
    <title>
      Liens | Frédérique Nalpas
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
      <div className="relative z-10 max-w-5xl mx-auto">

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
            Liens utiles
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
            Retrouvez les plateformes, réseaux et contenus officiels.
          </p>

        </motion.div>

        {/* GRID */}
        <div className="flex flex-col gap-6 max-w-3xl mx-auto">

          {liens.map((item, index) => (
            <motion.a
              key={index}
              href={item.to}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
                duration: 0.6,
              }}
              whileHover={{
                y: -6,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="
                relative
                overflow-hidden
                group
                p-8
                border border-white/10
                rounded-3xl
                shadow-2xl
                bg-gradient-to-br
                from-blue-950/80
                via-slate-800/70
                to-cyan-400/20
                backdrop-blur-sm
              "
            >

              {/* GLOW */}
              <div
                className={`
                  absolute inset-0 opacity-20
                  bg-gradient-to-br ${item.color}
                `}
              />

              {/* LIGHT */}
              <motion.div
                animate={{
                  x: ["-150%", "250%"],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "linear",
                  delay: index * 0.4,
                }}
                className="
                  absolute
                  inset-0
                  opacity-10
                  bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.8),transparent)]
                "
              />

              {/* CONTENT */}
              <div className="relative z-10">

                <div
                  className={`
                    w-14
                    h-14
                    rounded-full
                    mb-5
                    bg-gradient-to-br ${item.color}
                    flex
                    items-center
                    justify-center
                    shadow-lg
                  `}
                >
                  <span className="text-white text-xl">
                    ↗
                  </span>
                </div>

                <h2
                  className="
                    text-2xl
                    font-bold
                    text-white
                    mb-2
                  "
                >
                  {item.title}
                </h2>

                <p className="text-slate-300 text-sm">
                  Ouvrir le lien externe
                </p>

              </div>

            </motion.a>
          ))}

        </div>

      </div>
    </section>
    </>
  );
}