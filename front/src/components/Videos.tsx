import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";

// import Piazzolla from "../assets/videos/Astor Piazzolla1.mp4";
import mairie from "../assets/videos/captation mairie.mp4";
// import frantz from "../assets/videos/Franz Liszt.mp4";
import nalpas1 from "../assets/videos/Nalpas vidéo 1.mp4";
import nalpas3 from "../assets/videos/Nalpas video 3.mp4";
// import nice from "../assets/videos/PERFORMANCE NICE1.mp4";
import piece from "../assets/videos/petite pièce nadia boulanger.mp4";
import variations from "../assets/videos/variations lili boulanger.mp4";

type VideoType = {
  title: string;
  src: string;
  isYoutube?: boolean;
};

export default function Videos() {
  const [activeVideo, setActiveVideo] =
    useState<VideoType | null>(null);

  const videos: VideoType[] = [
    {
      title: "Performance en live de Frédérique Nalpas avec Chopin et Liszt",
      src: "https://www.youtube.com/embed/dWtciaIBaas",
      isYoutube: true,
    },
    {
      title: "C'est l'amour, Astor Piazzolla",
      src: "https://www.youtube.com/embed/JQpNEHe-cYc",
      isYoutube: true,
    },
    {
      title: "2 talents ! Piano painting",
      src: "https://www.youtube.com/embed/VLxeHpuFvuM",
      isYoutube: true,
    },
    // {
    //   title: "Les jeux d'eau à la Villa d'Est, Franz Liszt",
    //   src: frantz,
    // },
    
    // {
    //   title: "Performance Nice",
    //   src: nice,
    // },
    {
      title: "Performance Mairie Paris 7",
      src: mairie,
    },
    {
      title: "Petite pièce Nadia Boulanger n°3",
      src: variations,
    },
    {
      title: "Variation Lili Boulanger",
      src: piece,
    },
    // {
    //   title: "D'un vieux jardin",
    //   src: "https://www.youtube.com/embed/MI0HRzbDLL0",
    //   isYoutube: true,
    // },
    {
      title: "Baisers",
      src: "https://www.youtube.com/embed/q8dDxouLYgk",
      isYoutube: true,
    },
    {
      title: "Variation n°6 Lili Boulanger",
      src: nalpas1,
    },
    {
      title: "Petite pièce n°2 Nadia Boulanger",
      src: nalpas3,
    },
    // {
    //   title: "Feministival",
    //   src: "https://www.youtube.com/embed/QizmbphJ5uQ",
    //   isYoutube: true,
    // },
  ];

  return (
    <>
  <Helmet>
    <title>
      Vidéos et performances | Frédérique Nalpas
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
        bg-[radial-gradient(circle_at_top_left,#38bdf822,transparent_25%),radial-gradient(circle_at_bottom_right,#06b6d422,transparent_25%),linear-gradient(135deg,#0b1020_0%,#10224f_45%,#1d4ed8_100%)]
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

      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-10">

          <h1 className="text-4xl md:text-3xl font-black text-white mb-4">
            Vidéos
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
            Concerts, performances et captations artistiques
          </p>

        </div>

        {/* VIDEOS */}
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

          {videos.map((video, index) => (
            <motion.div
              key={video.title}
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
              }}
              whileHover={{
                y: -6,
              }}
              onClick={() =>
                setActiveVideo(video)
              }
              className="
                group
                cursor-pointer
              "
            >

              <div
                className="
  overflow-hidden
  border
  border-white/10
  shadow-xl
  bg-gradient-to-br
  from-blue-950/70
  via-slate-800/60
  to-cyan-500/20
"
              >

                {/* PREVIEW */}
                <div className="relative">

                  {video.isYoutube ? (

                    <iframe
                      src={video.src}
                      title={video.title}
                      className="
                        w-full
                        h-[180px]
sm:h-[200px]
md:h-[220px]
                        pointer-events-none
                      "
                      allowFullScreen
                    />

                  ) : (

                    <video
                      src={video.src}
                      className="
                        w-full
                        h-[180px]
sm:h-[200px]
md:h-[220px]
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-105
                      "
                      muted
                    />

                  )}

                  {/* OVERLAY */}
                  <div
                    className="
                      absolute
                      inset-0
                      bg-black/20
                      flex
                      items-center
                      justify-center
                    "
                  >

                    <div
                      className="
  w-12
  h-12
  md:w-14
  md:h-14
  rounded-full
  bg-white/90
  flex
  items-center
  justify-center
  text-black
  text-lg
  shadow-lg
"
                    >
                      ▶
                    </div>

                  </div>

                </div>

                {/* TITLE */}
                <div className="p-3 md:p-4 text-center">

                  <p
  className="
    text-white
    font-semibold
    text-sm
    md:text-base
    leading-snug
  "
>
                    {video.title}
                  </p>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>

        {activeVideo && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={() =>
              setActiveVideo(null)
            }
            className="
  fixed
  inset-0
  bg-black/90
  flex
  items-center
  justify-center
  pt-20
  px-4
  pb-4
  z-[9999]
"
          >

            <button
              onClick={() =>
                setActiveVideo(null)
              }
             className="
  absolute
  top-20
  right-6
  text-white
  text-4xl
  z-[10000]
"
            >
              ✕
            </button>

            <div
              className="
                w-full
                max-w-5xl
              "
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              {activeVideo.isYoutube ? (

                <iframe
                  src={`${activeVideo.src}?autoplay=1`}
                  title={activeVideo.title}
                  className="
                    w-full
                    h-[300px]
                    md:h-[650px]
                    border
                    border-white/10
                  "
                  allow="
                    autoplay;
                    fullscreen
                  "
                  allowFullScreen
                />

              ) : (

                <video
                  src={activeVideo.src}
                  controls
                  autoPlay
                  className="
                    w-full
                    max-h-[75vh]
                  "
                />

              )}

              <p className="text-white text-center mt-5">
                {activeVideo.title}
              </p>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
    </>
  );
}