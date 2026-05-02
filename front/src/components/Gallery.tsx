import { useState } from "react";

// baiser
import baiser1 from '../../public/baiser/baiser1.jpg';
import baiser2 from '../../public/baiser/baiser2.jpg';
import flirt1 from '../../public/baiser/flirt.jpg'
import flirt2 from '../../public/baiser/flirt-2.jpg';
import fougueuse from '../../public/baiser/Fougueuse.jpg';
import sensuialite from '../../public/baiser/sensualite1.jpg';

// amor
import espace from '../../public/amor/espace.jpg';
import jamaisSansToi from '../../public/amor/Jamais-sans-toi.jpg';
import labas from '../../public/amor/labas.jpg';
import lorientale from '../../public/amor/Lorientale.jpg';

// envol
import autoPortrait1 from '../../public/envol/autoportrait1.jpg';
import autoPortrait2 from '../../public/envol/autoportrait2.jpg';
import envol1 from '../../public/envol/envol1.jpg';
import envol2 from '../../public/envol/envol2.jpg';
import errante from '../../public/envol/errante.jpg';

// esquisses
import cleFemme from '../../public/esquisses/clefemme.jpg';
import freeJazz from '../../public/esquisses/freejazz.jpg';
import pasDeDeux from '../../public/esquisses/pasdedeux.jpg';
import tribalPoursuite from '../../public/esquisses/tribalpoursuite.jpg';

// musique
import violoncelliste1 from '../../public/musique/violoncelliste.jpg';
import violoncelliste2 from '../../public/musique/violoncelliste2.jpg';

// tango passion
import passion from '../../public/tango_passion/passion.jpg';
import rougeTango from '../../public/tango_passion/rougetango.jpg';
import tangoPassion from '../../public/tango_passion/tangopassion.jpg';
import tanguez from '../../public/tango_passion/tanguez.jpg';

const sections = [
  {
    title: "Esquisse",
    images: [
      cleFemme,
      freeJazz,
      pasDeDeux,
      tribalPoursuite
    ],
  },
  {
    title: "Envole",
    images: [
      autoPortrait1, autoPortrait2, envol1, envol2, errante
    ],
  },
  {
    title: "Baiser",
    images: [
      baiser1, baiser2, flirt1, flirt2, sensuialite, fougueuse
    ],
  },
  {
    title: "Amor",
    images: [
      espace, jamaisSansToi, labas, lorientale
    ],
  },
  {
    title: "Tango passion",
    images: [
      tangoPassion, tanguez, rougeTango, passion
    ],
  },
   {
    title: "Musique",
    images: [
      violoncelliste1, violoncelliste2
    ],
  },
];

export default function Galerie() {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    images: [],
    index: 0,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openLightbox = (images: any, index: number) => {
    setLightbox({ isOpen: true, images, index });
  };

  const closeLightbox = () => {
    setLightbox({ ...lightbox, isOpen: false });
  };

  const nextImage = () => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index + 1) % prev.images.length,
    }));
  };

  const prevImage = () => {
    setLightbox((prev) => ({
      ...prev,
      index:
        (prev.index - 1 + prev.images.length) % prev.images.length,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-red-500 to-yellow-400 p-6">
      <h1 className="text-4xl font-extrabold text-white text-center mb-10 drop-shadow-lg">
        Galerie Artistique
      </h1>

      {sections.map((section, idx) => (
        <div key={idx} className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-white pl-3">
            {section.title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {section.images.map((img, i) => (
              <div
                key={i}
                onClick={() => openLightbox(section.images, i)}
                className="cursor-pointer rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition duration-300 bg-white"
              >
                <img
                  src={img}
                  alt={section.title}
                  className="w-full h-64 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* LIGHTBOX */}
      {lightbox.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white text-3xl"
          >
            ✕
          </button>

          <button
            onClick={prevImage}
            className="absolute left-5 text-white text-4xl"
          >
            ‹
          </button>

          <img
            src={lightbox.images[lightbox.index]}
            alt="preview"
            className="max-h-[80%] max-w-[90%] rounded-xl shadow-2xl"
          />

          <button
            onClick={nextImage}
            className="absolute right-5 text-white text-4xl"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}