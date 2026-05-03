import { useState } from "react";

// baiser
import baiser1 from '../../src/assets/baiser/baiser1.jpg';
import baiser2 from '../../src/assets/baiser/baiser2.jpg';
import flirt1 from '../../src/assets/baiser/flirt.jpg'
import flirt2 from '../../src/assets/baiser/flirt-2.jpg';
import fougueuse from '../../src/assets/baiser/Fougueuse.jpg';
import sensuialite from '../../src/assets/baiser/sensualite1.jpg';

// amor
import espace from '../../src/assets/amor/espace.jpg';
import jamaisSansToi from '../../src/assets/amor/Jamais-sans-toi.jpg';
import labas from '../../src/assets/amor/labas.jpg';
import lorientale from '../../src/assets/amor/Lorientale.jpg';

// envol
import autoPortrait1 from '../../src/assets/envol/autoportrait1.jpg';
import autoPortrait2 from '../../src/assets/envol/autoportrait2.jpg';
import envol1 from '../../src/assets/envol/envol1.jpg';
import envol2 from '../../src/assets/envol/envol2.jpg';
import errante from '../../src/assets/envol/errante.jpg';

// esquisses
import cleFemme from '../../src/assets/esquisses/clefemme.jpg';
import freeJazz from '../../src/assets/esquisses/freejazz.jpg';
import pasDeDeux from '../../src/assets/esquisses/pasdedeux.jpg';
import tribalPoursuite from '../../src/assets/esquisses/tribalpoursuite.jpg';

// musique
import violoncelliste1 from '../../src/assets/musique/violoncelliste.jpg';
import violoncelliste2 from '../../src/assets/musique/violoncelliste2.jpg';

// tango passion
import passion from '../../src/assets/tango_passion/passion.jpg';
import rougeTango from '../../src/assets/tango_passion/rougetango.jpg';
import tangoPassion from '../../src/assets/tango_passion/tangopassion.jpg';
import tanguez from '../../src/assets/tango_passion/tanguez.jpg';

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
    images: [] as string[],
    index: 0,
  });

  const openLightbox = (images: string[], index: number) => {
    setLightbox({ isOpen: true, images, index });
  };

  const closeLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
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
      index: (prev.index - 1 + prev.images.length) % prev.images.length,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-orange-100 py-10 px-6">
      
      <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-10">
        Galerie Artistique
      </h1>

      {sections.map((section, idx) => (
        <div key={idx} className="mb-14 max-w-6xl mx-auto">
          
          <h2 className="text-2xl font-bold text-gray-800 mb-6 border-l-4 border-pink-400 pl-4">
            {section.title}
          </h2>

          {/* MOBILE = colonne | DESKTOP = ligne scroll */}
          <div className="flex flex-col md:flex-row gap-6 md:overflow-x-auto md:pb-2">
            {section.images.map((img, i) => (
              <div
                key={i}
                onClick={() => openLightbox(section.images, i)}
                className="
                  cursor-pointer
                  flex-shrink-0
                  w-full md:w-72
                  rounded-2xl overflow-hidden
                  bg-white/70 backdrop-blur-md
                  shadow-md border border-white/40
                  hover:shadow-xl hover:-translate-y-1
                  transition
                "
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
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-6 right-6 text-white text-3xl"
            onClick={closeLightbox}
          >
            ✕
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-6 text-white text-4xl"
          >
            ‹
          </button>

          <img
            src={lightbox.images[lightbox.index]}
            alt="preview"
            className="max-h-[85%] max-w-[90%] rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-6 text-white text-4xl"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}