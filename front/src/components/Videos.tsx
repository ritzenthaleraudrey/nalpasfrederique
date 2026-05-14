import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Piazzolla from "../assets/videos/Astor Piazzolla1.mp4";
import mairie from "../assets/videos/captation mairie.mp4";
import frantz from "../assets/videos/Franz Liszt.mp4";
import nalpas1 from "../assets/videos/Nalpas vidéo 1.mp4";
import nalpas2 from "../assets/videos/Nalpas Vidéo 2.mp4";
import nalpas3 from "../assets/videos/Nalpas video 3.mp4";
import nice from "../assets/videos/PERFORMANCE NICE1.mp4";
import piece from "../assets/videos/petite pièce nadia boulanger.mp4";
import variations from "../assets/videos/variations lili boulanger.mp4";

type VideoType = {
  title: string;
  src: string;
};

export default function Videos() {
  const [activeVideo, setActiveVideo] =
    useState<VideoType | null>(null);

  const videos: VideoType[] = [
    {
      title: "Saint Louis en l'Ile, Piazzolla",
      src: Piazzolla,
    },
    {
      title: "Captation Mairie",
      src: mairie,
    },
    {
      title: "Franz Liszt",
      src: frantz,
    },
    {
      title: "Frédérique Nalpas Vidéo 1",
      src: nalpas1,
    },
    {
      title: "Frédérique Nalpas Vidéo 2",
      src: nalpas2,
    },
    {
      title: "Frédérique Nalpas Vidéo 3",
      src: nalpas3,
    },
    {
      title: "Performance Nice",
      src: nice,
    },
    {
      title: "Petite pièce Nadia Boulanger",
      src: piece,
    },
    {
      title: "Variations Lili Boulanger",
      src: variations,
    },
  ];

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

          <p className="text-white/70 mt-5 text-sm md:text-base">
            Concerts, performances et captations artistiques.
          </p>

        </motion.div>

        {/* RESPONSIVE LAYOUT */}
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
                duration: 0.6,
              }}
              whileHover={{
                y: -6,
                scale: 1.01,
              }}
              className="
                group
                relative
                cursor-pointer
              "
              onClick={() =>
                setActiveVideo(video)
              }
            >

              <div
                className="
                  overflow-hidden
                  border
                  border-white/10
                  shadow-2xl
                  bg-gradient-to-br
                  from-blue-950/70
                  via-slate-800/60
                  to-cyan-500/20
                  h-full
                  flex
                  flex-col
                "
              >

                {/* VIDEO */}
                <div className="relative overflow-hidden">

                  <video
                    src={video.src}
                    className="
                      w-full
                      h-[240px]
                      sm:h-[260px]
                      md:h-[300px]
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-105
                    "
                    muted
                  />

                  {/* OVERLAY */}
                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/70
                      via-black/10
                      to-transparent
                    "
                  />

                  {/* PLAY BUTTON */}
                  <motion.div
                    whileHover={{
                      scale: 1.08,
                    }}
                    className="
                      absolute
                      inset-0
                      flex
                      items-center
                      justify-center
                    "
                  >

                    <div
                      className="
                        w-14
                        h-14
                        md:w-16
                        md:h-16
                        flex
                        items-center
                        justify-center
                        rounded-full
                        bg-white/90
                        text-black
                        text-xl
                        md:text-2xl
                        shadow-2xl
                      "
                    >
                      ▶
                    </div>

                  </motion.div>

                </div>

                {/* TITLE */}
                <div
                  className="
                    p-4
                    md:p-5
                    min-h-[95px]
                    md:min-h-[110px]
                    flex
                    items-center
                    justify-center
                    text-center
                  "
                >

                  <p
                    className="
                      text-white
                      font-semibold
                      text-base
                      md:text-lg
                      group-hover:text-cyan-200
                      transition-colors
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
              z-50
              p-4
              md:p-6
            "
            onClick={() =>
              setActiveVideo(null)
            }
          >

            {/* CLOSE */}
            <motion.button
              whileHover={{
                scale: 1.1,
              }}
              className="
                absolute
                top-4
                right-4
                md:top-6
                md:right-6
                text-white
                text-3xl
                md:text-4xl
                z-50
              "
              onClick={() =>
                setActiveVideo(null)
              }
            >
              ✕
            </motion.button>

            {/* MODAL */}
            <motion.div
              initial={{
                scale: 0.92,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.92,
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className="w-full max-w-5xl"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <video
                src={activeVideo.src}
                controls
                autoPlay
                className="
                  w-full
                  max-h-[75vh]
                  object-contain
                  shadow-2xl
                  border
                  border-white/10
                "
              />

              <p
                className="
                  text-white
                  text-center
                  mt-4
                  md:mt-5
                  text-base
                  md:text-lg
                  font-medium
                "
              >
                {activeVideo.title}
              </p>

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </section>
  );
}