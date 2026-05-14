import { motion } from "framer-motion";
import { articles } from "../data/articles";

export default function Presse() {
  return (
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
              md:text-5xl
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
                min-h-[220px]
                md:h-56
                border
                border-white/10
                shadow-2xl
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
                p-6
                md:p-8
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
                    w-16
                    h-16
                    md:w-20
                    md:h-20
                    flex
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-cyan-300
                    to-indigo-500
                    text-white
                    text-2xl
                    md:text-3xl
                    mb-5
                    md:mb-6
                    shadow-xl
                    mx-auto
                  "
                >
                  📄
                </motion.div>

                {/* TITLE */}
                <p
                  className="
                    text-white
                    text-base
                    md:text-lg
                    font-bold
                    leading-snug
                    group-hover:text-cyan-200
                    transition-colors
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
  );
}