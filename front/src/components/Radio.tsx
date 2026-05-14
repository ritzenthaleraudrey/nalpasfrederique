import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

import balladeMusicale1 from "../assets/audio/20190304-ballademusicale-frederiquenalpas1.mp3";
import generation from "../assets/audio/generation_africa_-_25_05_16_frederique_nalpas.ogg";
import passion from "../assets/audio/lesfruitsdemapassion22-08-2016.ogg";
import jb from "../assets/audio/jb_2016-03-26.ogg";

type AudioItem = {
  title: string;
  file: string;
};

function RadioCard() {
  return (
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.01,
      }}
      className="
        relative
        overflow-hidden
        border border-white/10
        shadow-2xl
        bg-gradient-to-br
        from-blue-950/80
        via-slate-800/70
        to-cyan-400/20
        backdrop-blur-sm
        p-6
      "
    >

      {/* FILIGRANE */}
      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          text-[120px]
          text-white/5
          font-black
          rotate-[-12deg]
          pointer-events-none
        "
      >
        ♫
      </div>

      {/* HEADER */}
      <div className="relative z-10 text-center mb-5">

        <motion.div
          animate={{
            y: [0, -4, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-4xl mb-3"
        >
          🎙️
        </motion.div>

        <h2 className="font-bold text-white text-xl">
          France Inter — Déjà debout
        </h2>

        <p className="text-sm text-cyan-100/70 mt-1">
          Frédérique Nalpas
        </p>

      </div>

      {/* LIEN */}
      <a
        href="https://www.radiofrance.fr/franceinter/podcasts/deja-debout/frederique-nalpas-2358840"
        target="_blank"
        rel="noopener noreferrer"
        className="
          relative z-10
          block
          text-center
          text-cyan-300
          hover:text-cyan-200
          transition
          text-sm
        "
      >
        Écouter sur Radio France →
      </a>

    </motion.div>
  );
}

const radio: AudioItem[] = [
  { title: "Ballade Musicale 1", file: balladeMusicale1 },
  { title: "Génération africa", file: generation },
  { title: "Les fruits de ma passion", file: passion },
  { title: "JB", file: jb },
];

export default function Radio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [currentIndex, setCurrentIndex] =
    useState<number>(0);

  const [isPlaying, setIsPlaying] =
    useState<boolean>(false);

  const [progress, setProgress] =
    useState<number>(0);

  const currentAudio = radio[currentIndex];

  // PLAY / PAUSE
  const togglePlay = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }

    setIsPlaying(!isPlaying);
  };

  // CHANGER TRACK
  const selectAudio = (index: number) => {
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  // PROGRESS
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const updateProgress = () => {
      if (!audio.duration) return;

      const percent =
        (audio.currentTime / audio.duration) * 100;

      setProgress(percent);
    };

    audio.addEventListener(
      "timeupdate",
      updateProgress
    );

    return () => {
      audio.removeEventListener(
        "timeupdate",
        updateProgress
      );
    };
  }, [currentIndex]);

  // AUTOPLAY
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {});
    }
  }, [currentIndex, isPlaying]);

  // SEEK
  const handleSeek = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    const audio = audioRef.current;

    if (!audio || !audio.duration) return;

    const rect =
      e.currentTarget.getBoundingClientRect();

    const clickX = e.clientX - rect.left;

    const percent = clickX / rect.width;

    audio.currentTime = percent * audio.duration;
  };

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

      {/* FILIGRANES */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {/* NOTE 1 */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 4, 0],
            opacity: [0.05, 0.12, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            top-[8%]
            left-[6%]
            text-[180px]
            md:text-[260px]
            font-black
            text-cyan-200
            select-none
          "
        >
          ♪
        </motion.div>

        {/* NOTE 2 */}
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, -6, 0],
            opacity: [0.04, 0.1, 0.04],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            bottom-[5%]
            right-[4%]
            text-[220px]
            md:text-[320px]
            font-black
            text-pink-200
            select-none
          "
        >
          ♫
        </motion.div>

        {/* NOTE 3 */}
        <motion.div
          animate={{
            x: [0, 15, 0],
            opacity: [0.03, 0.08, 0.03],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            top-[42%]
            left-[42%]
            text-[140px]
            md:text-[200px]
            font-black
            text-sky-100
            select-none
          "
        >
          ♬
        </motion.div>

        {/* TEXTE */}
        <motion.div
          animate={{
            opacity: [0.02, 0.05, 0.02],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
            rotate-[-12deg]
            text-[60px]
            md:text-[120px]
            font-black
            tracking-[0.25em]
            text-white
            whitespace-nowrap
            uppercase
            select-none
          "
        >
          Frédérique Nalpas
        </motion.div>

      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-3xl mx-auto space-y-10">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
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
            Radio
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

        </motion.div>

        {/* PLAYER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="
            relative
            overflow-hidden
            border border-white/10
            shadow-2xl
            bg-gradient-to-br
            from-blue-950/80
            via-slate-800/70
            to-cyan-400/20
            backdrop-blur-sm
            p-8
          "
        >

          {/* FILIGRANE PLAYER */}
          <div
            className="
              absolute
              right-[-20px]
              bottom-[-30px]
              text-[180px]
              text-white/5
              font-black
              pointer-events-none
            "
          >
            ♫
          </div>

          <p
            className="
              relative z-10
              text-center
              font-bold
              text-white
              text-xl
              mb-6
            "
          >
            {currentAudio.title}
          </p>

          <audio
            ref={audioRef}
            src={currentAudio.file}
          />

          <div className="relative z-10 flex items-center gap-5">

            {/* BTN */}
            <motion.button
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={togglePlay}
              className="
                w-14
                h-14
                flex
                items-center
                justify-center
                rounded-full
                bg-cyan-400
                text-black
                text-2xl
                shadow-xl
              "
            >
              {isPlaying ? "⏸" : "▶"}
            </motion.button>

            {/* PROGRESS */}
            <div
              className="
                flex-1
                h-3
                bg-white/10
                rounded-full
                cursor-pointer
                overflow-hidden
              "
              onClick={handleSeek}
            >

              <motion.div
                className="
                  h-full
                  bg-gradient-to-r
                  from-cyan-300
                  to-sky-400
                "
                animate={{
                  width: `${progress}%`,
                }}
              />

            </div>

          </div>
        </motion.div>

        {/* PLAYLIST */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.15,
            duration: 0.7,
          }}
          className="
            relative
            overflow-hidden
            border border-white/10
            shadow-2xl
            bg-gradient-to-br
            from-blue-950/80
            via-slate-800/70
            to-cyan-400/20
            backdrop-blur-sm
            p-4
          "
        >

          {/* FILIGRANE */}
          <div
            className="
              absolute
              top-1/2
              right-[-10px]
              -translate-y-1/2
              text-[160px]
              text-white/5
              font-black
              pointer-events-none
            "
          >
            ♪
          </div>

          {radio.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                x: 4,
              }}
              onClick={() => selectAudio(index)}
              className={`
                relative z-10
                p-4
                rounded-xl
                cursor-pointer
                transition
                flex
                justify-between
                items-center
                mb-2
                border border-transparent

                ${
                  index === currentIndex
                    ? "bg-cyan-400/20 border-cyan-300/20 text-white"
                    : "hover:bg-white/5 text-slate-200"
                }
              `}
            >

              <span className="font-medium">
                {item.title}
              </span>

              {index === currentIndex &&
                isPlaying && (
                  <motion.span
                    animate={{
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                  >
                    🎵
                  </motion.span>
                )}

            </motion.div>
          ))}

        </motion.div>

        {/* RADIO CARD */}
        <RadioCard />

      </div>
    </section>
  );
}