import { PRIORITY_ROLES } from '../config';

export function NeededRoles() {
  return (
    <section className="section-padding">
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-bold text-brand-ink sm:text-4xl">
              Tu talento puede marcar la diferencia
            </h2>
            <p className="mt-4 max-w-md text-lg text-ink-muted">
              Cada hora y cada habilidad suman. Buscamos especialmente personas con estas capacidades:
            </p>
          </div>

          <ul className="flex flex-wrap gap-3">
            {PRIORITY_ROLES.map((role) => (
              <li
                key={role}
                className="rounded-full border border-brand/20 bg-cream-card px-5 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:border-brand/40 hover:bg-brand/5"
              >
                {role}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
