import { useState } from "react";
import Piazzolla from '../assets/videos/Astor Piazzolla1.mp4'
import mairie from '../assets/videos/captation mairie.mp4'
import frantz from '../assets/videos/Franz Liszt.mp4'
import nalpas1 from '../assets/videos/Nalpas vidéo 1.mp4'
import nalpas2 from '../assets/videos/Nalpas Vidéo 2.mp4'
import nalpas3 from '../assets/videos/Nalpas video 3.mp4'
import nice from '../assets/videos/PERFORMANCE NICE1.mp4'
import piece from '../assets/videos/petite pièce nadia boulanger.mp4'
import variations from '../assets/videos/variations lili boulanger.mp4'

type VideoType = {
  title: string;
  src: string;
};

export default function Videos() {
  const [activeVideo, setActiveVideo] = useState<VideoType | null>(null);

  const videos: VideoType[] = [
    { title: "Saint Louis en l'Ile, 'Piazzolla'", src: Piazzolla },
    { title: "Captation Mairie", src: mairie },
    { title: "Franz Liszt", src: frantz },
    { title: "Frédérique Nalpas Vidéo 1", src: nalpas1 },
    { title: "Frédérique Nalpas Vidéo 2", src: nalpas2 },
    { title: "Frédérique Nalpas Vidéo 3", src: nalpas3 },
    { title: "Performance Nice", src: nice },
    { title: "Petite pièce nadia boulanger", src: piece },
    { title: "Variations lili boulanger", src: variations },
  ];

  return (
    <section className="min-h-screen py-12 px-6 bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Vidéos
        </h1>

        {/* FLEX RESPONSIVE */}
        <div className="flex flex-col md:flex-row md:flex-wrap gap-6 justify-center">

          {videos.map((video, index) => (
            <div
              key={index}
              onClick={() => setActiveVideo(video)}
              className="
                w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)]
                group cursor-pointer
                bg-white/70 backdrop-blur-md
                rounded-2xl overflow-hidden
                shadow-md border border-white/40
                hover:shadow-xl hover:-translate-y-1
                transition
              "
            >
              {/* PREVIEW */}
              <div className="relative">
                <video
                  src={video.src}
                  className="w-full h-56 object-cover"
                  muted
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-white/80 text-black text-xl group-hover:scale-110 transition">
                    ▶
                  </div>
                </div>
              </div>

              {/* TITLE */}
              <div className="p-4 text-center">
                <p className="font-semibold text-gray-800 group-hover:text-purple-600 transition">
                  {video.title}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* LIGHTBOX */}
      {activeVideo && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setActiveVideo(null)}
        >
          <button
            className="absolute top-6 right-6 text-white text-3xl"
            onClick={() => setActiveVideo(null)}
          >
            ✕
          </button>

          <div className="w-[90%] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <video
              src={activeVideo.src}
              controls
              autoPlay
              className="w-full rounded-xl shadow-2xl"
            />
            <p className="text-white text-center mt-4">
              {activeVideo.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
