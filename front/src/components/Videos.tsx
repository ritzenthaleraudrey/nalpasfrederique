export default function Videos() {
  return (
    <section className="card video-section">
      <h2>Vidéos</h2>
      <div className="grid">
        <iframe
          src="https://www.youtube.com/embed/VIDEOID1"
          title="Vidéo 1"
          allowFullScreen
        />
        <iframe
          src="https://www.youtube.com/watch?v=ioyctSEYbLI&t=1s"
          title="Vidéo 2"
          allowFullScreen
        />
      </div>
    </section>
  );
}
