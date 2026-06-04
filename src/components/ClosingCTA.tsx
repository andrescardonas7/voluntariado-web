import { scrollToRegister } from '../utils/scrollToRegister';

export function ClosingCTA() {
  return (
    <section className="section-padding bg-brand text-cream">
      <div className="section-container text-center">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Este es el momento de sumar</h2>
        <p className="mx-auto mt-5 max-w-lg text-lg text-cream/90">
          No mires la campaña desde afuera. Puedes ser parte del equipo que la hace posible.
        </p>
        <button
          type="button"
          className="mt-10 inline-flex items-center justify-center rounded-full bg-cream px-10 py-4 text-base font-semibold text-brand shadow-brand transition-all hover:bg-cream-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          onClick={scrollToRegister}
        >
          Únete ahora
        </button>
      </div>
    </section>
  );
}
