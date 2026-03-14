import { useReveal } from "../hooks/useReveal";

export default function Agenda() {
  const ref = useReveal();
  return (
    <section className="card concerts reveal" ref={ref}>
      <h3>Prochains concerts</h3>
      <div className="grid">
        <div>
          📍 Paris<p>15 mai 2026</p>
        </div>
        <div>
          📍 Lyon<p>28 juin 2026</p>
        </div>
      </div>
    </section>
  );
}
