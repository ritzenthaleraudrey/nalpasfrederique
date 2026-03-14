type Props = {
  images: string[];
  index: number;
  setIndex: (i: number | null) => void;
};

export default function Lightbox({ images, index, setIndex }: Props) {
  const prev = () => setIndex(index > 0 ? index - 1 : index);
  const next = () => setIndex(index < images.length - 1 ? index + 1 : index);
  return (
    <div className="lightbox" onClick={() => setIndex(null)}>
      <button
        className="prev"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
      >
        ‹
      </button>
      <img src={images[index]} alt="Lightbox" />
      <button
        className="next"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
      >
        ›
      </button>
    </div>
  );
}
