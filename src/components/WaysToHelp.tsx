import { DIGITAL_ROLES, IN_PERSON_ROLES } from '../config';
import { scrollToRegister } from '../utils/scrollToRegister';

interface RoleColumnProps {
  title: string;
  subtitle: string;
  roles: readonly string[];
  variant: 'digital' | 'presencial';
}

function RoleColumn({ title, subtitle, roles, variant }: RoleColumnProps) {
  const isDigital = variant === 'digital';

  return (
    <div
      className={`rounded-2xl border p-8 sm:p-10 ${
        isDigital
          ? 'border-brand/15 bg-cream-card'
          : 'border-brand/25 bg-brand text-cream'
      }`}
    >
      <h3 className="font-display text-2xl font-bold sm:text-3xl">{title}</h3>
      <p className={`mt-2 text-base ${isDigital ? 'text-ink-muted' : 'text-cream/85'}`}>{subtitle}</p>
      <ul className="mt-8 space-y-3.5">
        {roles.map((role) => (
          <li key={role} className="flex items-start gap-3 text-base font-medium">
            <span
              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${isDigital ? 'bg-brand' : 'bg-cream'}`}
              aria-hidden
            />
            {role}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WaysToHelp() {
  return (
    <section className="section-padding bg-cream-deep">
      <div className="section-container">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-brand-ink sm:text-4xl">¿Cómo puedes aportar?</h2>
          <p className="mt-4 text-lg text-ink-muted">
            No importa si es tu primera vez en una campaña. Si quieres sumar, hay un lugar para ti.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <RoleColumn
            title="Voluntariado digital"
            subtitle="Crea, diseña y conecta desde donde estés."
            roles={DIGITAL_ROLES}
            variant="digital"
          />
          <RoleColumn
            title="Voluntariado presencial"
            subtitle="Mueve la campaña en el territorio, cara a cara."
            roles={IN_PERSON_ROLES}
            variant="presencial"
          />
        </div>

        <div className="mt-12">
          <button type="button" className="btn-primary" onClick={scrollToRegister}>
            Registrarme ahora
          </button>
        </div>
      </div>
    </section>
  );
}
