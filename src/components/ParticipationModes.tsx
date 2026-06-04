import { scrollToRegister } from '../utils/scrollToRegister';

const MODES = [
  {
    id: 'virtual',
    title: 'Virtual',
    description: 'Diseño, código, contenido e ideas desde cualquier lugar.',
  },
  {
    id: 'presencial',
    title: 'Presencial',
    description: 'Eventos, territorio y movilización donde la gente está.',
  },
] as const;

export function ParticipationModes() {
  return (
    <section className="section-padding border-y border-brand/10 bg-cream-card">
      <div className="section-container">
        <h2 className="font-display text-3xl font-bold text-brand-ink sm:text-4xl">
          Elige cómo quieres participar
        </h2>

        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-brand/15 bg-brand/15 sm:grid-cols-2">
          {MODES.map((mode) => (
            <article key={mode.id} className="bg-cream-card p-8 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-brand">{mode.title}</h3>
              <p className="mt-3 text-ink-muted">{mode.description}</p>
            </article>
          ))}
        </div>

        <button type="button" className="btn-ghost mt-10" onClick={scrollToRegister}>
          Completar registro
        </button>
      </div>
    </section>
  );
}
