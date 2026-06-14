import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

import balladeMusicale1 from "../assets/audio/20190304-ballademusicale-frederiquenalpas1.mp3";
import generation from "../assets/audio/generation_africa_-_25_05_16_frederique_nalpas.ogg";
import passion from "../assets/audio/lesfruitsdemapassion22-08-2016.ogg";
import jb from "../assets/audio/jb_2016-03-26.ogg";

import logoIDFM from "../assets/idfm.jpeg";
import logoAfrica from "../assets/africa.png";
import logoPassion from "../assets/passion.jpg";
import logoAligre from "../assets/aligre.jpg";
import FRInter from "../assets/franceInter.jpeg";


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
        rounded-3xl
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
  className="
    w-20
    h-20
    mx-auto
    mb-3
    overflow-hidden
    rounded-full
    bg-white
    p-1
  "
>
  <img
    src={FRInter}
    alt="France Inter, peinture, piano, musique, art, performance, concert, vidéo-projection, exposition, œuvre, couleur, jaune, bleu, rouge, clavier, voyage, pictural, sonore, enregistrement, écran, pastel, émotion, Liszt, Piazzolla, Chopin, livegalerie, prestation, presse, blanc, noir, lumière, carrière, Lyon, Paris, pianiste, peintre, Parisienne, Zaïre, Belgique, amour, femme, figuratif"
    className="
      w-full
      h-full
      object-contain
    "
  />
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

type AudioItem = {
  title: string;
  file: string;
  logo: string;
};

const radio: AudioItem[] = [
  {
    title: "Ballade Musicale, radio IDFM, région Paris Ile de France",
    file: balladeMusicale1,
    logo: logoIDFM,
  },
  {
    title: "Africa n°1, émission La grande Matinale, Afrique, monde entier",
    file: generation,
    logo: logoAfrica,
  },
  {
    title: "Radio Passion, émission Les Fruits de ma passion, Toute la Belgique Francophone",
    file: passion,
    logo: logoPassion,
  },
  {
    title: "Radio Aligre, émission Jazz Box, Paris, France",
    file: jb,
    logo: logoAligre,
  },
];

const colors = [
  {
    icon: "from-blue-500 to-indigo-500",
    active: "from-blue-500/20 via-indigo-500/10 to-cyan-500/20",
  },
  {
    icon: "from-pink-500 to-purple-500",
    active: "from-pink-500/20 via-purple-500/10 to-indigo-500/20",
  },
  {
    icon: "from-orange-400 to-pink-500",
    active: "from-orange-400/20 via-pink-500/10 to-red-500/20",
  },
  {
    icon: "from-cyan-500 to-blue-500",
    active: "from-cyan-500/20 via-sky-500/10 to-blue-500/20",
  },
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
    <>
  <Helmet>
    <title>
      Radios et télévisions | Frédérique Nalpas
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
              md:text-3xl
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
  whileHover={{
    y: -4,
  }}
  className="
    relative
    overflow-hidden
    rounded-xl
    border border-white/10
    shadow-2xl
    ${colors[index % colors.length].active}
    backdrop-blur-sm
    p-6
  "
>

  {/* GLOW */}
  <div
    className="
      absolute
      inset-0
      opacity-20
      bg-gradient-to-br
      from-cyan-400/10
      via-transparent
      to-indigo-400/20
    "
  />

  {/* FILIGRANE */}
  <div
    className="
      absolute
      bottom-[-30px]
      right-[-10px]
      text-[220px]
      text-white/5
      font-black
      pointer-events-none
    "
  >
    ♫
  </div>

  <div className="relative z-10">

    {/* TOP */}
    <div className="flex items-center gap-5 mb-8">

      {/* COVER */}
      <motion.div
        animate={{
          rotate: isPlaying
            ? [0,360]
            : 0
        }}
        transition={{
          duration:10,
          repeat:isPlaying
            ? Infinity
            : 0,
          ease:"linear"
        }}
        className="
          w-24
          h-24
          rounded-full
          flex
          items-center
          justify-center
          bg-gradient-to-br
          from-cyan-400
          to-indigo-500
          shadow-xl
          text-4xl
          border-4
          border-white/10
          flex-shrink-0
        "
      >
        <img
  src={currentAudio.logo}
  alt={`${currentAudio.title}, peinture, piano, musique, art, performance, concert, vidéo-projection, exposition, œuvre, couleur, jaune, bleu, rouge, clavier, voyage, pictural, sonore, enregistrement, écran, pastel, émotion, Liszt, Piazzolla, Chopin, livegalerie, prestation, presse, blanc, noir, lumière, carrière, Lyon, Paris, pianiste, peintre, Parisienne, Zaïre, Belgique, amour, femme, figuratif`}
  className="
    w-full
    h-full
    object-cover
    rounded-full
  "
/>
      </motion.div>

      {/* INFOS */}
      <div className="flex-1">

        <p
          className="
            text-cyan-200
            text-sm
            uppercase
            tracking-[0.2em]
            mb-2
          "
        >
          Lecture en cours
        </p>

        <h3
          className="
            text-white
            text-xl
            font-bold
            leading-tight
          "
        >
          {currentAudio.title}
        </h3>

        <motion.div
          animate={{
            opacity:isPlaying
            ? [0.5,1,0.5]
            : 1
          }}
          transition={{
            duration:1.5,
            repeat:Infinity
          }}
          className="
            flex
            gap-1
            mt-4
          "
        >
          {[...Array(5)].map((_,i)=>(
            <motion.div
              key={i}
              animate={{
                height:isPlaying
                ? [8,18,8]
                : 8
              }}
              transition={{
                duration:0.7,
                repeat:Infinity,
                delay:i*0.1
              }}
              className="
                w-1
                rounded-full
                bg-cyan-300
              "
            />
          ))}
        </motion.div>

      </div>

    </div>

    <audio
      ref={audioRef}
      src={currentAudio.file}
    />

    {/* CONTROLES */}
    <div className="flex items-center gap-5">

      <motion.button
        whileHover={{
          scale:1.08
        }}
        whileTap={{
          scale:0.95
        }}
        onClick={togglePlay}
        className="
          w-16
          h-16
          rounded-full
          bg-gradient-to-br
          from-cyan-400
          to-indigo-500
          flex
          items-center
          justify-center
          text-2xl
          shadow-xl
        "
      >
        {isPlaying
          ? "⏸"
          : "▶"}
      </motion.button>

      {/* PROGRESS */}
      <div
        onClick={handleSeek}
        className="
          flex-1
          h-4
          bg-white/10
          rounded-full
          overflow-hidden
          cursor-pointer
        "
      >

        <motion.div
          animate={{
            width:`${progress}%`
          }}
          className="
            relative
            h-full
            bg-gradient-to-r
            from-cyan-300
            via-sky-400
            to-indigo-400
          "
        >

          <motion.div
            animate={{
              x:["-100%","100%"]
            }}
            transition={{
              duration:2,
              repeat:Infinity,
              ease:"linear"
            }}
            className="
              absolute
              inset-0
              opacity-40
              bg-[linear-gradient(120deg,transparent,white,transparent)]
            "
          />

        </motion.div>

      </div>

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
            ${colors[index % colors.length].active}
            rounded-3xl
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
      x: 6,
      scale: 1.01,
    }}
    whileTap={{
      scale: 0.98,
    }}
    onClick={() => selectAudio(index)}
    className={`
  relative
  overflow-hidden
  p-4
  rounded-2xl
  cursor-pointer
  transition-all
  flex
  items-center
  gap-4
  mb-3
  border

  ${
    index % 4 === 0
      ? "bg-gradient-to-br from-blue-500/15 to-indigo-500/15"
      : index % 4 === 1
      ? "bg-gradient-to-br from-pink-500/15 to-purple-500/15"
      : index % 4 === 2
      ? "bg-gradient-to-br from-orange-400/15 to-pink-500/15"
      : "bg-gradient-to-br from-cyan-500/15 to-blue-500/15"
  }

  ${
    index === currentIndex
      ? "border-white/20 shadow-lg scale-[1.01]"
      : "border-white/5"
  }
`}
  >

    {/* lumière */}
    {index === currentIndex && (
      <motion.div
        animate={{
          x:["-100%","200%"]
        }}
        transition={{
          duration:3,
          repeat:Infinity,
          ease:"linear"
        }}
        className="
          absolute
          inset-0
          opacity-10
          bg-[linear-gradient(120deg,transparent,white,transparent)]
        "
      />
    )}

    {/* RADIO ICON */}
    {/* RADIO ICON */}
<motion.div
  animate={
    index === currentIndex && isPlaying
      ? {
          rotate: [-5, 5, -5],
        }
      : {}
  }
  transition={{
    duration: 1,
    repeat: Infinity,
  }}
  className={`
    w-12
    h-12
    flex
    items-center
    justify-center
    rounded-full
    flex-shrink-0
    text-xl
    text-white
    bg-gradient-to-br
    ${colors[index % colors.length].icon}
  `}
>
  <img
  src={item.logo}
  alt="peinture, piano, musique, art, performance, concert, vidéo-projection, exposition, œuvre, couleur, jaune, bleu, rouge, clavier, voyage, pictural, sonore, enregistrement, écran, pastel, émotion, Liszt, Piazzolla, Chopin, livegalerie, prestation, presse, blanc, noir, lumière, carrière, Lyon, Paris, pianiste, peintre, Parisienne, Zaïre, Belgique, amour, femme, figuratif"
  className="
    w-full
    h-full
    object-cover
    rounded-full
  "
/>
</motion.div>

    {/* TITRE */}
    <div className="flex-1">

      <p
        className={`
          font-medium
          leading-snug
          transition

          ${
            index===currentIndex
            ? "text-white"
            : "text-slate-200"
          }
        `}
      >
        {item.title}
      </p>

      {index===currentIndex && (
        <div className="flex items-center gap-2 mt-2">

          <motion.div
            animate={{
              opacity:[0.5,1,0.5]
            }}
            transition={{
              duration:1.2,
              repeat:Infinity
            }}
            className="
              px-2
              py-1
              rounded-full
              bg-red-500/20
              text-red-300
              text-[10px]
              font-bold
              tracking-wider
            "
          >
            ● ON AIR
          </motion.div>

        </div>
      )}

    </div>

    {/* NOTE */}
    {index === currentIndex &&
      isPlaying && (
        <motion.div
          animate={{
            scale:[1,1.2,1],
            rotate:[0,10,0]
          }}
          transition={{
            duration:1.5,
            repeat:Infinity
          }}
          className="
            text-cyan-300
            text-xl
          "
        >
          🎵
        </motion.div>
      )}

  </motion.div>
))}

        </motion.div>

        {/* RADIO CARD */}
        <RadioCard />

      </div>
    </section>
    </>
  );
}