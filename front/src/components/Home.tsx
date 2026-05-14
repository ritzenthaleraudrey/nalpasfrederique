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
    <div className="relative isolate text-white min-h-screen bg-black overflow-hidden">

      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="
          fixed
          top-0
          left-0
          w-full
          h-full
          object-cover
          z-0
        "
      >
        <source
          src={bgVideo}
          type="video/mp4"
        />
      </video>

      {/* OVERLAY TRÈS LÉGER */}
      <div className="fixed inset-0 bg-black/5 z-0" />

      {/* LUMIÈRES */}
      <div className="absolute inset-0 overflow-hidden z-0">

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
            w-[420px]
            h-[420px]
            bg-blue-900/25
            blur-3xl
            top-[-120px]
            left-[-120px]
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
            w-[420px]
            h-[420px]
            bg-indigo-900/20
            blur-3xl
            bottom-[-120px]
            right-[-120px]
          "
        />

        <motion.div
          animate={{
            opacity: [0.08, 0.2, 0.08],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
          }}
          className="
            absolute
            top-[35%]
            left-[30%]
            w-[320px]
            h-[320px]
            rounded-full
            bg-sky-500/10
            blur-3xl
          "
        />

      </div>

      {/* CONTENU */}
      <div className="relative z-10">

        {/* HERO */}
        <section className="mx-auto max-w-6xl pt-10 px-6">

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
              p-10
              md:p-16
              bg-white/5
              border
              border-white/10
              shadow-2xl
            "
          >

            <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">

              {/* TEXTE */}
              <div>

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
                    text-6xl
                    md:text-7xl
                    text-white
                    mb-6
                    leading-[0.9]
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
                    text-xl
                    md:text-2xl
                    text-white/90
                    font-['Instrument_Serif']
                    italic
                    leading-relaxed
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
                  className="mt-8"
                >

                  <Link
                    to="/agenda"
                    className="
                      inline-block
                      px-6
                      py-3
                      bg-white/90
                      text-slate-900
                      text-lg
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
                  y: [0, -15, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="relative"
              >

                <img
                  src={frederique}
                  alt="Concert live"
                  className="
                    w-full
                    h-[350px]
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
        <section className="mx-auto max-w-6xl mt-8 px-6 pb-16">

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">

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
                  scale: 1.04,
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
                    block
                    p-8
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

                  {/* FILIGRANE */}
                  <div
                    className="
                      absolute
                      bottom-[-10px]
                      right-2
                      text-white/5
                      text-8xl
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