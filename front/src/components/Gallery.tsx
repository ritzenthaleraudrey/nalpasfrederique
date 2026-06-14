import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";

// baiser
import baiser1 from "../../src/assets/baiser/baiser1.jpg";
import baiser2 from "../../src/assets/baiser/baiser2.jpg";
import flirt1 from "../../src/assets/baiser/flirt.jpg";
import flirt2 from "../../src/assets/baiser/flirt-2.jpg";
import fougueuse from "../../src/assets/baiser/Fougueuse.jpg";
import sensuialite from "../../src/assets/baiser/sensualite1.jpg";

// amor
import espace from "../../src/assets/amor/espace.jpg";
import jamaisSansToi from "../../src/assets/amor/Jamais-sans-toi.jpg";
import labas from "../../src/assets/amor/labas.jpg";
import lorientale from "../../src/assets/amor/Lorientale.jpg";

// envol
import autoPortrait1 from "../../src/assets/envol/autoportrait1.jpg";
import autoPortrait2 from "../../src/assets/envol/autoportrait2.jpg";
import envol1 from "../../src/assets/envol/envol1.jpg";
import envol2 from "../../src/assets/envol/envol2.jpg";
import errante from "../../src/assets/envol/errante.jpg";

// esquisses
import cleFemme from "../../src/assets/esquisses/clefemme.jpg";
import freeJazz from "../../src/assets/esquisses/freejazz.jpg";
import pasDeDeux from "../../src/assets/esquisses/pasdedeux.jpg";
import tribalPoursuite from "../../src/assets/esquisses/tribalpoursuite.jpg";

// musique
import violoncelliste1 from "../../src/assets/musique/violoncelliste.jpg";
import violoncelliste2 from "../../src/assets/musique/violoncelliste2.jpg";

// tango passion
import passion from "../../src/assets/tango_passion/passion.jpg";
import rougeTango from "../../src/assets/tango_passion/rougetango.jpg";
import tangoPassion from "../../src/assets/tango_passion/tangopassion.jpg";
import tanguez from "../../src/assets/tango_passion/tanguez.jpg";

const sections = [
  {
    title: "Esquisse",
    images: [
      cleFemme,
      freeJazz,
      pasDeDeux,
      tribalPoursuite,
    ],
  },
  {
    title: "Musique",
    images: [
      violoncelliste1,
      violoncelliste2,
    ],
  },
  {
    title: "Envol",
    images: [
      autoPortrait1,
      autoPortrait2,
      envol1,
      envol2,
      errante,
    ],
  },
  {
    title: "Baiser",
    images: [
      baiser1,
      baiser2,
      flirt1,
      flirt2,
      sensuialite,
      fougueuse,
    ],
  },
  {
    title: "Amor",
    images: [
      espace,
      jamaisSansToi,
      labas,
      lorientale,
    ],
  },
  {
    title: "Tango passion",
    images: [
      tangoPassion,
      tanguez,
      rougeTango,
      passion,
    ],
  },
  
];

export default function Galerie() {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    images: [] as string[],
    index: 0,
  });

  useEffect(() => {
  if (lightbox.isOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }

  return () => {
    document.body.style.overflow = "";
  };
}, [lightbox.isOpen]);

  const openLightbox = (
    images: string[],
    index: number
  ) => {
    setLightbox({
      isOpen: true,
      images,
      index,
    });
  };

  const closeLightbox = () => {
    setLightbox((prev) => ({
      ...prev,
      isOpen: false,
    }));
  };

  const nextImage = () => {
    setLightbox((prev) => ({
      ...prev,
      index:
        (prev.index + 1) % prev.images.length,
    }));
  };

  const prevImage = () => {
    setLightbox((prev) => ({
      ...prev,
      index:
        (prev.index - 1 + prev.images.length) %
        prev.images.length,
    }));
  };

  return (
    <>
  <Helmet>
    <title>
      Galerie | Frédérique Nalpas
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
      <div className="relative z-10">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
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
Galerie de peintures et œuvres de Frédérique Nalpas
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

    <div className="flex justify-center md:justify-end mt-6">
  <a
    href="https://frednalpas.livegalerie.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="
      inline-flex
      items-center
      gap-2

      px-5
      py-3

      rounded-2xl

      border
      border-white/10

      bg-gradient-to-br
      from-blue-950/80
      via-slate-800/70
      to-cyan-400/20

      text-white
      font-semibold

      shadow-xl
      backdrop-blur-sm

      hover:scale-105
      transition-all
    "
  >
    🖼️ Acheter les œuvres
  </a>
</div>

        </motion.div>
        

        {/* SECTIONS */}
        {sections.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: idx * 0.08,
              duration: 0.7,
            }}
            className="mb-16 max-w-7xl mx-auto"
          >

            {/* SECTION TITLE */}
            <div className="mb-7">

              <h2
                className="
                  text-3xl
                  font-black
                  text-white
                  mb-3
                "
              >
                Collection {section.title}
              </h2>

              <div
                className="
                  w-20
                  h-[3px]
                  bg-gradient-to-r
                  from-cyan-300
                  to-indigo-400
                "
              />

            </div>

            {/* SLIDER */}
            <div
              className="
                flex
                flex-col
                md:flex-row
                gap-6
                md:overflow-x-auto
                md:pb-4
                scrollbar-thin
                scrollbar-thumb-cyan-400/30
              "
            >

              {section.images.map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  onClick={() =>
                    openLightbox(
                      section.images,
                      i
                    )
                  }
                  className="
                    relative
                    overflow-hidden
                    cursor-pointer
                    flex-shrink-0
                    w-full
                    md:w-72
                    border border-white/10
                    shadow-2xl
                    bg-gradient-to-br
                    from-blue-950/80
                    via-slate-800/70
                    to-cyan-400/20
                    backdrop-blur-sm
                  "
                >

                  {/* IMAGE */}
                  <div className="relative overflow-hidden">

                    <img
                      src={img}
                      alt={`${section.title}, peinture, piano, musique, art, performance, concert, vidéo-projection, exposition, œuvre, couleur, jaune, bleu, rouge, clavier, voyage, pictural, sonore, enregistrement, écran, pastel, émotion, Liszt, Piazzolla, Chopin, livegalerie, prestation, presse, blanc, noir, lumière, carrière, Lyon, Paris, pianiste, peintre, Parisienne, Zaïre, Belgique, amour, femme, figuratif`}
                      className="
                        w-full
                        h-72
                        object-cover
                        transition-transform
                        duration-700
                        hover:scale-105
                      "
                    />

                    {/* OVERLAY */}
                    <div
                      className="
                        absolute inset-0
                        bg-gradient-to-t
                        from-black/50
                        via-transparent
                        to-transparent
                      "
                    />

                  </div>

                </motion.div>
              ))}

            </div>
          </motion.div>
        ))}

      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              bg-black/90
              backdrop-blur-sm
              flex
              items-center
              justify-center
              z-[9999]
              translate-y-[36px]
            "
            onClick={closeLightbox}
          >

            {/* CLOSE */}
            <button
              className="
                absolute
                top-6
                right-6
                text-white
                text-4xl
                z-50
              "
              onClick={closeLightbox}
            >
              ✕
            </button>

            {/* PREV */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="
                absolute
                left-6
                text-white
                text-5xl
                z-50
              "
            >
              ‹
            </button>

            {/* IMAGE */}
            <motion.img
  key={lightbox.index}
  initial={{
    opacity: 0,
    scale: 0.95,
  }}
  animate={{
    opacity: 1,
    scale: 1,
  }}
  exit={{
    opacity: 0,
  }}
  transition={{
    duration: 0.3,
  }}
  src={lightbox.images[lightbox.index]}
  alt="preview, peinture, piano, musique, art, performance, concert, vidéo-projection, exposition, œuvre, couleur, jaune, bleu, rouge, clavier, voyage, pictural, sonore, enregistrement, écran, pastel, émotion, Liszt, Piazzolla, Chopin, livegalerie, prestation, presse, blanc, noir, lumière, carrière, Lyon, Paris, pianiste, peintre, Parisienne, Zaïre, Belgique, amour, femme, figuratif"
  className="
    block
    h-auto
    w-auto
    max-h-[80vh]
    max-w-[80vw]
    object-contain
    shadow-2xl
  "
  onClick={(e) => e.stopPropagation()}
/>

            {/* NEXT */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="
                absolute
                right-6
                text-white
                text-5xl
                z-[99999]

              "
            >
              ›
            </button>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
    </>
  );
}