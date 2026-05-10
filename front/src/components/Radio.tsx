import { useRef, useState, useEffect } from "react";

type AudioItem = {
  title: string;
  file: string;
};

import balladeMusicale1 from "../assets/audio/20190304-ballademusicale-frederiquenalpas1.mp3"
import generation from '../assets/audio/generation_africa_-_25_05_16_frederique_nalpas.ogg'
import passion from "../assets/audio/lesfruitsdemapassion22-08-2016.ogg"
import jb from "../assets/audio/jb_2016-03-26.ogg"

function RadioCard() {
  return (
    <div className="max-w-md mx-auto bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-white/40">
      
      {/* Header */}
      <div className="text-center mb-4">
        <div className="text-3xl mb-2">🎙️</div>
        <h2 className="font-semibold text-gray-800">
          France Inter — Déjà debout
        </h2>
        <p className="text-sm text-gray-500">
          Frédérique Nalpas
        </p>
      </div>

      {/* Lien externe */}
      <a
        href="https://www.radiofrance.fr/franceinter/podcasts/deja-debout/frederique-nalpas-2358840"
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center text-purple-600 hover:underline text-sm"
      >
        Écouter sur Radio France →
      </a>

    </div>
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

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);

  const currentAudio = radio[currentIndex];

  // ▶️ Play / Pause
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

  // 🔄 Changer de track
  const selectAudio = (index: number) => {
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  // ⏱️ Progression
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      if (!audio.duration) return;
      const percent = (audio.currentTime / audio.duration) * 100;
      setProgress(percent);
    };

    audio.addEventListener("timeupdate", updateProgress);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
    };
  }, [currentIndex]);

  // ▶️ autoplay
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {}); // évite erreur autoplay
    }
  }, [currentIndex, isPlaying]);

  // 🎯 Seek
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;

    const percent = clickX / rect.width;
    audio.currentTime = percent * audio.duration;
  };

  return (
    <section className="min-h-screen py-12 px-6 bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100">
      <div className="max-w-3xl mx-auto space-y-10">

        <h1 className="text-3xl font-bold text-center mb-8">
          Radio
        </h1>
        

        {/* PLAYER */}
        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <p className="text-center font-semibold mb-4">
            {currentAudio.title}
          </p>

          <audio ref={audioRef} src={currentAudio.file} />

          <div className="flex items-center gap-4">
            
            {/* bouton */}
            <button
              onClick={togglePlay}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-500 text-white text-xl hover:bg-purple-600 transition"
            >
              {isPlaying ? "⏸" : "▶️"}
            </button>

            {/* progress */}
            <div
              className="flex-1 h-2 bg-gray-200 rounded cursor-pointer"
              onClick={handleSeek}
            >
              <div
                className="h-2 bg-purple-500 rounded"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* PLAYLIST */}
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-4 shadow">
          {radio.map((item, index) => (
            <div
              key={index}
              onClick={() => selectAudio(index)}
              className={`
                p-3 rounded-lg cursor-pointer transition flex justify-between items-center
                ${index === currentIndex ? "bg-purple-100" : "hover:bg-gray-100"}
              `}
            >
              <span>{item.title}</span>
              {index === currentIndex && isPlaying && "🎵"}
            </div>
          ))}
        </div>
      <RadioCard />

      </div>
    </section>
  );
}