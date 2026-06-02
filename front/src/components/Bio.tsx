import { motion } from "framer-motion";

export default function Bio() {
  return (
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

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            relative
            overflow-hidden
            border border-white/10
            shadow-2xl
            bg-gradient-to-br
            from-blue-950/80
            via-slate-800/70
            to-cyan-400/20
            rounded-3xl
            backdrop-blur-sm
            p-8
            md:p-12
          "
        >

          {/* GLOW */}
          <motion.div
            animate={{
              x: ["-150%", "250%"],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute
              inset-0
              opacity-10
              rounded-3xl
              bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.8),transparent)]
            "
          />

          <div className="relative z-10 rounded-3xl">

            {/* TITLE */}
            <div className="text-center mb-10 rounded-3xl">

              <h1
                className="
                  text-4xl
                  md:text-4xl
                  font-black
                  text-white
                  mb-4
                "
              >
                Frédérique Nalpas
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

            </div>

            {/* TEXT */}
            <div className="space-y-6">

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="
                  text-slate-100
                  leading-relaxed
                  text-lg
                "
              >
                La pianiste et peintre parisienne{" "}
                <span className="font-bold text-cyan-300 text-xl md:text-1xl lg:text-2xl">
  Frédérique Nalpas
</span>{" "}
                renouvelle sur scène le concert classique en public.
                Pianiste et peintre, elle rêvait dès son plus jeune âge
                de devenir pianiste… et elle le deviendra.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="
                  text-slate-100
                  leading-relaxed
                  text-lg
                "
              >
                Enfant, elle admirait Degas et reproduisait ses danseuses,
                comme une intuition de son avenir artistique.
                Petite-nièce d’Antonin Artaud,
                elle hérite d’une sensibilité intense et singulière.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="
                  text-slate-100
                  leading-relaxed
                  text-lg
                "
              >
                Sa passion la mène au Conservatoire Royal de Bruxelles
                après une grande distinction à l’Académie d’Ottignies.
                Elle poursuit ensuite ses études au Trinity College de Londres
                et se perfectionne auprès de grands pianistes.
              </motion.p>

              {/* QUOTE */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="
                  border-l-4
                  border-cyan-300
                  pl-6
                  py-2
                  my-8
                "
              >

                <p
                  className="
                    italic
                    text-cyan-100
                    text-xl
                    leading-relaxed
                  "
                >
                  « C’est le mode le plus tactile dans la peinture,
                  cela rejoint le contact que j’ai avec les touches du piano »
                </p>

              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="
                  text-slate-100
                  leading-relaxed
                  text-lg
                "
              >
                Aujourd’hui, elle fusionne ses deux arts dans une
                performance unique mêlant piano et projection de ses œuvres.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="
                  text-slate-100
                  leading-relaxed
                  text-lg
                "
              >
                Présentée en France et à l’international,
                cette expérience immersive séduit par son originalité
                et son émotion.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="
                  text-slate-100
                  leading-relaxed
                  text-lg
                "
              >
                Sa démarche picturale, liée à la musique,
                explore la danse, la sensualité et l’amour
                à travers des œuvres vibrantes et expressives.
              </motion.p>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}