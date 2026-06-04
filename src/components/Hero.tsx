import { HERO_IMAGE } from '../config';
import { scrollToRegister } from '../utils/scrollToRegister';
import { BrandFrame } from './BrandFrame';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 sm:pt-12">
      <div className="section-container px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[min(100dvh,920px)] items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-16 lg:pt-4">
          <div className="relative flex flex-col justify-center py-4 sm:py-6 lg:py-12">
            <BrandFrame variant="text" />
            <div className="hero-copy">
              <h1 className="hero-animate hero-animate-delay font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-ink sm:text-5xl lg:text-[3.25rem]">
                Esta campaña la ganamos con la gente
              </h1>
              <p className="hero-animate hero-animate-delay-2 mt-5 text-lg leading-relaxed text-ink-muted">
                Tu energía y tu talento pueden mover la campaña desde lo digital o desde el territorio.
              </p>
              <div className="hero-animate hero-animate-delay-2 mt-8">
                <button type="button" className="btn-primary w-full sm:w-auto" onClick={scrollToRegister}>
                  Quiero ser voluntario
                </button>
              </div>
            </div>
          </div>

          <div className="hero-animate hero-animate-delay-2 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-none">
              <BrandFrame />
              <div className="relative overflow-hidden rounded-2xl bg-cream-deep p-3 shadow-brand-lg sm:p-4">
                <img
                  src={HERO_IMAGE}
                  alt="Iván: esta campaña la ganamos con la gente"
                  className="h-auto w-full object-contain"
                  width={800}
                  height={800}
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
