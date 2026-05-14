import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import bgVideo from "../assets/videos/rounded.mp4";
import frederique from "../assets/Frederique_Nalpas.jpg";

/*
AJOUTE ÇA DANS TON index.css :

@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Luxurious+Script&display=swap');

*/

export default function Home() {
  const cards = [
    {
      title: "Galerie",
      to: "/galerie",
      gradient:
        "from-[#1e3a8a] via-[#312e81] to-[#4f46e5]",
    },
    {
      title: "Vidéos",
      to: "/videos",
      gradient:
        "from-[#172554] via-[#1e3a8a] to-[#2563eb]",
    },
    {
      title: "Presse",
      to: "/presse",
      gradient:
        "from-[#0f172a] via-[#1e293b] to-[#2563eb]",
    },
    {
      title: "TV / Radio",
      to: "/radio",
      gradient:
        "from-[#312e81] via-[#1e3a8a] to-[#3b82f6]",
    },
    {
      title: "Agenda",
      to: "/agenda",
      gradient:
        "from-[#0f172a] via-[#1e40af] to-[#38bdf8]",
    },
  ];

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-black text-white">

      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="
          fixed
          inset-0
          h-full
          w-full
          object-cover
          z-0
        "
      >
        <source
          src={bgVideo}
          type="video/mp4"
        />
      </video>

      {/* OVERLAY */}
      <div className="fixed inset-0 bg-black/5 z-0" />

      {/* HALOS */}
      <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">

        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            -top-32
            -left-32
            h-[320px]
            w-[320px]
            md:h-[420px]
            md:w-[420px]
            bg-blue-900/25
            blur-3xl
          "
        />

        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            -bottom-32
            -right-32
            h-[320px]
            w-[320px]
            md:h-[420px]
            md:w-[420px]
            bg-indigo-900/20
            blur-3xl
          "
        />

      </div>

      {/* CONTENT */}
      <div className="relative z-10">

        {/* HERO */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 md:pt-10">

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="
              relative
              overflow-hidden
              border
              border-white/10
              bg-white/5
              shadow-2xl
              p-5
              sm:p-8
              md:p-12
            "
          >

            {/* HERO CONTENT */}
            <div
              className="
                relative
                z-10
                flex
                flex-col-reverse
                lg:flex-row
                items-center
                gap-10
              "
            >

              {/* TEXTE */}
              <div className="flex-1 w-full">

                <motion.h1
                  initial={{
                    opacity: 0,
                    x: -30,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: 0.3,
                  }}
                  className="
                    text-3xl
                    sm:text-4xl
                    md:text-5xl
                    lg:text-7xl
                    text-white
                    mb-4
                    md:mb-6
                    leading-[0.9]
                    text-center
                    lg:text-left
                    [font-family:'Luxurious_Script',cursive]
                    drop-shadow-[0_2px_20px_rgba(255,255,255,0.1)]
                  "
                >
                  L’énergie en live
                </motion.h1>

                <motion.p
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.6,
                  }}
                  className="
                    text-lg
                    sm:text-xl
                    md:text-2xl
                    text-white/90
                    text-center
                    lg:text-left
                    font-['Instrument_Serif']
                    italic
                    leading-relaxed
                    max-w-2xl
                  "
                >
                  Concerts, vidéos, presse…
                  tout au même endroit.
                </motion.p>

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.9,
                  }}
                  className="
                    mt-6
                    md:mt-8
                    flex
                    justify-center
                    lg:justify-start
                  "
                >

                  <Link
                    to="/agenda"
                    className="
                      inline-block
                      px-5
                      py-3
                      md:px-6
                      bg-white/90
                      text-slate-900
                      text-base
                      md:text-lg
                      font-['Instrument_Serif']
                      italic
                      hover:scale-105
                      hover:bg-white
                      transition
                      shadow-xl
                    "
                  >
                    Voir les événements
                  </Link>

                </motion.div>

              </div>

              {/* IMAGE */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="
                  relative
                  w-full
                  lg:w-[42%]
                  flex-shrink-0
                "
              >

                <img
                  src={frederique}
                  alt="Concert live"
                  className="
                    w-full
                    h-[300px]
                    sm:h-[420px]
                    lg:h-[560px]
                    object-cover
                    shadow-2xl
                    border
                    border-white/10
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/20
                    to-transparent
                  "
                />

              </motion.div>

            </div>

          </motion.div>

        </section>

        {/* CARTES */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 mt-6 md:mt-8 pb-14 md:pb-16">

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-4
              md:gap-5
            "
          >

            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay:
                    index * 0.1 + 0.4,
                }}
                whileHover={{
                  scale: 1.03,
                  y: -4,
                }}
                whileTap={{
                  scale: 0.98,
                }}
              >

                <Link
                  to={card.to}
                  className={`
                    relative
                    overflow-hidden
                    flex
                    items-center
                    justify-center
                    min-h-[120px]
                    md:min-h-[150px]
                    p-6
                    md:p-8
                    text-white
                    text-center
                    border
                    border-white/10
                    shadow-2xl
                    bg-gradient-to-br ${card.gradient}
                  `}
                >

                  {/* REFLET */}
                  <div
                    className="
                      absolute
                      inset-0
                      opacity-10
                      bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.4),transparent)]
                      animate-[shine_5s_linear_infinite]
                    "
                  />

                  {/* NOTE */}
                  <div
                    className="
                      absolute
                      bottom-[-12px]
                      right-2
                      text-white/5
                      text-7xl
                      md:text-8xl
                      pointer-events-none
                    "
                  >
                    ♪
                  </div>

                  <span
                    className="
                      relative
                      z-10
                      text-2xl
                      md:text-3xl
                      font-['Instrument_Serif']
                      italic
                    "
                  >
                    {card.title}
                  </span>

                </Link>

              </motion.div>
            ))}

          </div>

        </section>

      </div>
    </div>
  );
}