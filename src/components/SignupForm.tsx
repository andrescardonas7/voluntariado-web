import { TYPEFORM_PLACEHOLDER } from '../config';
import { REGISTER_SECTION_ID } from '../utils/scrollToRegister';
import { BrandFrame } from './BrandFrame';
import { TypeformLive } from './TypeformLive';

export function SignupForm() {
  return (
    <section id={REGISTER_SECTION_ID} className="section-padding scroll-mt-20">
      <div className="section-container">
        <div className="relative mx-auto max-w-3xl">
          <BrandFrame />
          <div className="relative rounded-2xl border border-brand/15 bg-cream-card p-6 shadow-brand sm:p-10">
            <h2 className="text-center font-display text-3xl font-bold text-brand-ink sm:text-4xl">
              Súmate ahora
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-center text-lg text-ink-muted">
              Cuéntanos cómo quieres ayudar. Te contactamos pronto para sumarte al equipo.
            </p>

            <div className="mt-8 overflow-hidden rounded-xl border border-brand/10 bg-cream">
              {TYPEFORM_PLACEHOLDER ? (
                <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 p-8 text-center">
                  <p className="text-lg font-semibold text-brand-ink">Configura tu formulario de Typeform</p>
                  <p className="max-w-md text-ink-muted">
                    Abre <code className="rounded bg-cream-deep px-2 py-1 text-sm">src/config.ts</code> y
                    asigna <code className="rounded bg-cream-deep px-2 py-1 text-sm">TYPEFORM_LIVE_ID</code> con el
                    valor de <code className="rounded bg-cream-deep px-2 py-1 text-sm">data-tf-live</code>.
                  </p>
                </div>
              ) : (
                <TypeformLive />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
