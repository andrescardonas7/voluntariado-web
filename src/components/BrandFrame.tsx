interface BrandFrameProps {
  className?: string;
  /** `full`: cuatro esquinas (tarjetas, imagen). `text`: solo arriba-izquierda para no invadir el CTA. */
  variant?: 'full' | 'text';
}

/** Esquinas en L inspiradas en la pieza gráfica de campaña */
export function BrandFrame({ className = '', variant = 'full' }: BrandFrameProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <span className="absolute left-0 top-0 h-16 w-1.5 rounded-full bg-brand sm:h-20 sm:w-2" />
      <span className="absolute left-0 top-0 h-1.5 w-16 rounded-full bg-brand sm:h-2 sm:w-20" />
      {variant === 'full' ? (
        <>
          <span className="absolute bottom-0 right-0 h-16 w-1.5 rounded-full bg-brand sm:h-20 sm:w-2" />
          <span className="absolute bottom-0 right-0 h-1.5 w-16 rounded-full bg-brand sm:h-2 sm:w-20" />
        </>
      ) : null}
    </div>
  );
}
