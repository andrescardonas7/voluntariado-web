import { SITE_TITLE } from '../config';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand/10 bg-cream-deep py-10">
      <div className="section-container flex flex-col items-center gap-2 px-4 text-center sm:px-6 lg:px-8">
        <p className="font-display text-lg font-bold text-brand-ink">{SITE_TITLE}</p>
        <p className="text-sm text-ink-muted">© {year}</p>
      </div>
    </footer>
  );
}
