import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

import portrait from "../assets/portraitBio.jpeg"
import portrait2 from "../assets/portraitBio2.jpeg"

export default function Bio() {
  return (

    <>
  <Helmet>
    <title>
      Biographie | Frédérique Nalpas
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

          <div className="relative z-10">
           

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
<div className="hidden lg:block float-right ml-6 mb-4">
  <img
    src={portrait}
    alt="Frédérique Nalpas"
    className="
      w-[400px]
      rounded-3xl
      shadow-2xl
      border
      border-white/10
    "
  />
</div>
                  <>
                    La pianiste et peintre parisienne <span className="font-bold text-cyan-300">Frédérique Nalpas</span> renouvelle sur scène le concert classique en public.

                    <br />
                    <br />

                    Dès son plus jeune âge, Frédérique ressent le besoin d’exprimer sa créativité et de transmettre ses émotions à travers son art, qu’il soit musical ou pictural. Enfant, elle admirait Degas et s’amusait à reproduire ses danseuses, comme une intuition de son avenir artistique.

                    <br />
                    <br />

                    Elle est la petite-nièce de <span className="font-bold text-sky-300">Antonin Artaud</span>, poète, écrivain et metteur en scène majeur du XXe siècle.
                    <br />
                    <br />

                    Elle débute le piano à l’âge de 16 ans en autodidacte. Son talent et son potentiel lui ouvrent rapidement les portes de l’Académie de Musique d’Ottignies (Belgique), dont elle sort avec une grande distinction en supérieur de piano.

                    <br />
                    <br />

                    Elle poursuit ensuite sa formation au Conservatoire Royal de Bruxelles et se perfectionne auprès de professeurs du Trinity College de Londres ainsi qu’auprès de grands noms du piano tels que{" "}
                    <span className="font-bold text-cyan-300">
                      Georges Pludermacher
                    </span>
                    ,{" "}
                    <span className="font-bold text-cyan-300">
                      Anne Queffélec
                    </span>{" "}
                    et{" "}
                    <span className="font-bold text-cyan-300">
                      François-René Duchâble
                    </span>
                    .

                    <br />
                    <br />

                    Elle travaille également avec des maîtres de l'
                    <span className="font-bold text-sky-300">
                      école russe du piano
                    </span>
                    .

                    <br />
                    <br />

                    En parallèle, elle n’abandonne jamais son goût pour le dessin. Après des études à l’Académie de Bruxelles, elle intègre la prestigieuse École Supérieure des Arts de La Cambre dans l’atelier de pastel.

                    <br />
                    <br />

                    À propos du pastel, elle confie :

                    <br />

                    <span className="italic text-cyan-200 block mt-3 mb-3 border-l-2 border-cyan-400 pl-4">
                      « C’est le mode le plus tactile dans la peinture, cela rejoint le contact que j’ai avec les touches du piano. »
                    </span>
                    <div className="hidden lg:block float-left mr-6 mt-4 mb-4">
  <img
    src={portrait2}
    alt="Frédérique Nalpas en concert"
    className="
      w-[360px]
      rounded-3xl
      shadow-2xl
      border
      border-white/10
    "
  />
</div>

                    Aujourd’hui, Frédérique fusionne ses deux arts dans une performance unique mêlant piano et vidéoprojections de ses œuvres en mouvement.

                    <br />
                    <br />

                    De cette démarche sont nées plusieurs créations majeures :
                    <span className="font-semibold text-white">
                      {" "}
                      Femmes en Musique
                    </span>
                    ,{" "}
                    <span className="font-semibold text-white">
                      Couleur Tango
                    </span>{" "}
                    et{" "}
                    <span className="font-semibold text-white">
                      Souffles de Femmes
                    </span>
                    , véritables voyages émotionnels entre musique et peinture.

                    <br />
                    <br />

                    À l’issue d’une de ses représentations,{" "}
                    <span className="font-bold text-orange-300">
                      Lyon Mag
                    </span>{" "}
                    la décrit comme un véritable{" "}
                    <span className="font-bold text-orange-200">
                      « OVNI »
                    </span>{" "}
                    de la scène artistique.

                    <br />
                    <br />

                    De concerts en expositions, Frédérique se produit en France, notamment à Paris et Lyon, mais également aux Pays-Bas, à Bruxelles, en Allemagne, à Londres, à Milan lors de l'
                    <span className="font-bold text-pink-300">
                      Exposition Universelle de 2015
                    </span>
                    , ainsi qu’au Maroc à l’occasion de la{" "}
                    <span className="font-bold text-pink-300">
                      COP22
                    </span>
                    .
                  </>
                </motion.p>
                <div className="lg:hidden mt-8">
  <img
    src={portrait}
    alt="Frédérique Nalpas"
    className="
      w-full
      rounded-3xl
      shadow-2xl
      border
      border-white/10
    "
  />
</div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
    </>
  );
}