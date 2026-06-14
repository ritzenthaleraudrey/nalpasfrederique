import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

import agenda from "../../src/assets/agenda.jpg";
import { events } from "../data/events";

export default function Agenda() {
  return (
    <>
  <Helmet>
    <title>
      Agenda des concerts | Frédérique Nalpas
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

      {/* HALOS BLEUS ANIMÉS */}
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

      {/* CONTENEUR */}
      <div
        className="
          relative z-10
          max-w-7xl
          mx-auto
          flex
          flex-col
          lg:flex-row
          gap-12
          items-start
        "
      >

        {/* TEXTE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2"
        >

          {/* TITRE */}
          <div className="mb-10">

            <h2
              className="
                text-4xl
                md:text-3xl
                font-black
                text-white
                mb-4
              "
            >
              Agenda
            </h2>

            <div
              className="
                w-24
                h-[3px]
                bg-gradient-to-r
                from-sky-400
                via-cyan-300
                to-indigo-400
              "
            />

          </div>

          {/* EVENTS */}
          <div className="space-y-10">

            {events.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.7,
                }}
              >

                {/* YEAR */}
                <h3
                  className="
    text-3xl
    font-black
    mb-5
    text-white
    inline-flex
    px-4
    py-2
    rounded-full
    bg-white/10
    backdrop-blur
  "
                >
                  {section.year}
                </h3>

                {/* ITEMS */}
                <ul className="space-y-4">

                  {section.items.map((event, i) => (
                    <motion.li
  key={i}
  whileHover={{
    y: -4,
    scale: 1.01,
  }}
  className="
    relative
    overflow-hidden
    group
    p-5
    border border-white/10
    shadow-2xl
    bg-gradient-to-br
    from-blue-950/80
    via-slate-800/70
    to-cyan-400/20
    backdrop-blur-sm
    rounded-xl
  "
>
  <div
    className={`
      absolute inset-0 opacity-20
      bg-gradient-to-br ${section.color}
    `}
  />

  <motion.div
    animate={{
      x: ["-150%", "250%"],
    }}
    transition={{
      duration: 7,
      repeat: Infinity,
      ease: "linear",
      delay: i * 0.4,
    }}
    className="
      absolute
      inset-0
      opacity-10
      bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.8),transparent)]
    "
  />

  <div className="relative z-10 flex gap-4">

    <div>

      <p
        className={`
          text-sm
          font-semibold
          bg-gradient-to-r ${section.color}
          bg-clip-text
          text-transparent
        `}
      >
        {event.date}
      </p>

      <p className="font-bold text-white text-lg mt-1">
        {event.title}
      </p>

      <p className="text-sm text-slate-300 mt-1">
        {event.place}
      </p>

    </div>

  </div>
</motion.li>
                  ))}

                </ul>

              </motion.div>
            ))}

          </div>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="
            lg:w-1/2
            flex
            justify-center
            lg:sticky
            lg:top-10
          "
        >

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              relative
              overflow-hidden
              shadow-2xl
              border border-white/10
            "
          >

            <img
              src={agenda}
              alt="Agenda artistique, peinture, piano, musique, art, performance, concert, vidéo-projection, exposition, œuvre, couleur, jaune, bleu, rouge, clavier, voyage, pictural, sonore, enregistrement, écran, pastel, émotion, Liszt, Piazzolla, Chopin, livegalerie, prestation, presse, blanc, noir, lumière, carrière, Lyon, Paris, pianiste, peintre, Parisienne, Zaïre, Belgique, amour, femme, figuratif"
              className="
                w-full
                max-w-lg
                h-[450px]
                md:h-[650px]
                object-cover
              "
            />

            {/* OVERLAY */}
            <div
              className="
                absolute inset-0
                bg-gradient-to-t
                from-black/40
                via-transparent
                to-transparent
              "
            />

          </motion.div>

        </motion.div>

      </div>
    </section>
    </>
  );
}