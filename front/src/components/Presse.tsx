import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

import { articles } from "../data/articles";

export default function Presse() {
  return (
    <>
  <Helmet>
    <title>
      Presse et médias | Frédérique Nalpas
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
        py-12
        md:py-16
        px-4
        sm:px-6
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
            w-[260px]
            h-[260px]
            md:w-[420px]
            md:h-[420px]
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
            w-[240px]
            h-[240px]
            md:w-[380px]
            md:h-[380px]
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
            w-[220px]
            h-[220px]
            md:w-[300px]
            md:h-[300px]
            rounded-full
            bg-indigo-300/10
            blur-3xl
          "
        />

      </div>
      {/* PIANOS FILIGRANES */}
<div
  className="
    absolute
    inset-0
    overflow-hidden
    pointer-events-none
    z-0
  "
>

  {[
    {
      top: "15%",
      left: "10%",
      rotate: -25,
      scale: "scale-50 md:scale-75",
      opacity: "opacity-[0.12]",
      duration: 18,
    },
    {
      top: "50%",
      left: "50%",
      rotate: -15,
      scale: "scale-75 md:scale-100",
      opacity: "opacity-[0.20]",
      duration: 12,
    },
    {
      top: "82%",
      left: "75%",
      rotate: 20,
      scale: "scale-50 md:scale-75",
      opacity: "opacity-[0.15]",
      duration: 15,
    },
  ].map((piano, index) => (

    <motion.div
      key={index}
      animate={{
        y: [0, -10, 0],
        rotate: [
          piano.rotate,
          piano.rotate + 2,
          piano.rotate,
        ],
      }}
      transition={{
        duration: piano.duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        top: piano.top,
        left: piano.left,
      }}
      className={`
        absolute
        ${piano.scale}
        ${piano.opacity}
      `}
    >

      <div className="relative flex">

        {/* TOUCHES BLANCHES */}
        {[...Array(16)].map((_, i) => (
          <div
            key={i}
            className="
              w-10
              md:w-14
              h-[220px]
              md:h-[320px]
              bg-white
              border-r
              border-black/10
            "
          />
        ))}

        {/* TOUCHES NOIRES */}
        <div className="absolute inset-0">

          {[
            1,2,
            4,5,6,
            8,9,
            11,12,13
          ].map((key, i) => (

            <div
              key={i}
              className="
                absolute
                top-0
                w-6
                md:w-8
                h-[120px]
                md:h-[170px]
                bg-black
              "
              style={{
                left: `${key * 40 - 12}px`,
              }}
            />

          ))}

        </div>

      </div>

    </motion.div>

  ))}

</div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 md:mb-14"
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
            Presse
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

          <p className="text-white/70 mt-5 text-sm md:text-base">
            Articles, publications et revues de presse.
          </p>

        </motion.div>

        {/* MOBILE = COLONNE / TABLET = 2 / DESKTOP = 3 */}
        <div
          className="
            flex
            flex-col
            gap-5

            md:grid
            md:grid-cols-2

            xl:grid-cols-3
            md:gap-8
          "
        >

          {articles.map((item, index) => (
            <motion.a
              key={index}
              href={item.file}
              target="_blank"
              rel="noopener noreferrer"
              initial={{
                opacity: 0,
                y: 35,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.06,
                duration: 0.6,
              }}
              whileHover={{
                y: -6,
                scale: 1.01,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="
  relative
  overflow-hidden
  group
  min-h-[140px]
  md:min-h-[170px]
  border border-white/10
  shadow-xl
  rounded-3xl
  bg-gradient-to-br
  from-blue-950/80
  via-slate-800/70
  to-cyan-400/20
  backdrop-blur-sm
  flex
  flex-col
  items-center
  justify-center
  text-center
  p-4
"
            >

              {/* GLOW */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-20
                  bg-gradient-to-br
                  from-cyan-400/20
                  to-indigo-500/20
                "
              />

              {/* LIGHT */}
              <motion.div
                animate={{
                  x: ["-150%", "250%"],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                  delay: index * 0.5,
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

                {/* ICON */}
                <motion.div
                  whileHover={{
                    rotate: 6,
                    scale: 1.08,
                  }}
                  className="
  w-12
  h-12
  md:w-14
  md:h-14
  flex
  items-center
  justify-center
  rounded-full
  bg-gradient-to-br
  from-cyan-300
  to-indigo-500
  text-white
  text-xl
  mb-3
  shadow-lg
  mx-auto
"
                >
                  📄
                </motion.div>

                {/* TITLE */}
                <p
                  className="
  text-white
  text-sm
  md:text-base
  font-semibold
  leading-snug
"
                >
                  {item.title}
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