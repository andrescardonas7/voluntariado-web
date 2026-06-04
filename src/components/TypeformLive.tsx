import { useEffect } from 'react';
import { TYPEFORM_LIVE_ID } from '../config';

const TYPEFORM_SCRIPT_SRC = 'https://embed.typeform.com/next/embed.js';
const TYPEFORM_MIN_HEIGHT_PX = 600;

type TypeformWindow = Window & { tf?: { load?: () => void } };

function ensureTypeformScript(): Promise<void> {
  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${TYPEFORM_SCRIPT_SRC}"]`,
  );

  if (existing) {
    if (existing.dataset.loaded === 'true') {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Typeform script failed')), {
        once: true,
      });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = TYPEFORM_SCRIPT_SRC;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };
    script.onerror = () => reject(new Error('Typeform script failed'));
    document.body.appendChild(script);
  });
}

export function TypeformLive() {
  useEffect(() => {
    let active = true;

    void ensureTypeformScript()
      .then(() => {
        if (!active) return;
        (window as TypeformWindow).tf?.load?.();
      })
      .catch(() => {
        // El contenedor queda vacío; el usuario puede recargar la página.
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      data-tf-live={TYPEFORM_LIVE_ID}
      className="w-full"
      style={{ minHeight: TYPEFORM_MIN_HEIGHT_PX }}
    />
  );
}
