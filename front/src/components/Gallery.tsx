import { useState } from "react";
import Lightbox from "./Lightbox";
import { useReveal } from "../hooks/useReveal";

const images = ["/g1.jpg", "/g2.jpg", "/g3.jpg"];

export default function Gallery() {
  const ref = useReveal();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section className="card gallery reveal" ref={ref}>
      <h3>Galerie</h3>
      <p>Oeuvres en vente <a href="https://frednalpas.livegalerie.com/" target="_blank">ici</a></p>
      <div className="grid">
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Galerie ${i + 1}`}
            onClick={() => setLightboxIndex(i)}
          />
        ))}
      </div>
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          setIndex={setLightboxIndex}
        />
      )}
    </section>
  );
}
