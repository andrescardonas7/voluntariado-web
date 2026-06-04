import { NAV_SHORT_TITLE, SITE_TITLE } from '../config';
import { scrollToRegister } from '../utils/scrollToRegister';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand/10 bg-cream/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-cream"
      >
        Saltar al contenido
      </a>
      <nav className="section-container flex h-16 max-h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="min-w-0 font-display text-base font-bold text-brand-ink sm:text-lg"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="hidden sm:inline">{SITE_TITLE}</span>
          <span className="sm:hidden">{NAV_SHORT_TITLE}</span>
        </a>
        <button
          type="button"
          className="btn-primary shrink-0 whitespace-nowrap px-5 py-2.5 text-sm sm:px-7 sm:py-3 sm:text-base"
          onClick={scrollToRegister}
        >
          Quiero unirme
        </button>
      </nav>
    </header>
  );
}
