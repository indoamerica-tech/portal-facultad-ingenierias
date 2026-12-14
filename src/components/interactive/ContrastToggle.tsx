import { useEffect, useState } from 'react';

/* ============================================================================
   INTERRUPTOR DE ALTO CONTRASTE AAA (WCAG 2.2 · Criterio 1.4.6 · ≥ 7:1)
   ----------------------------------------------------------------------------
   - Mejora opcional de accesibilidad con persistencia en localStorage.
   - Aplica data-contrast="high" sobre <html> para activar tokens de contraste
     extremo (>= 10:1) sin alterar la identidad visual del modo estándar.
   ============================================================================ */

function applyContrast(high: boolean) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-contrast', high ? 'high' : 'normal');
  try {
    localStorage.setItem('contrast', high ? 'high' : 'normal');
  } catch {
    /* noop */
  }
}

export default function ContrastToggle() {
  const [high, setHigh] = useState(false);

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-contrast') === 'high';
    setHigh(current);
  }, []);

  const toggle = () => {
    const next = !high;
    setHigh(next);
    applyContrast(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`contrast-toggle ${high ? 'is-active' : ''}`}
      aria-pressed={high}
      aria-label={high ? 'Desactivar modo de alto contraste AAA' : 'Activar modo de alto contraste AAA (7:1)'}
      title={high ? 'Alto contraste AAA activado' : 'Activar alto contraste AAA (7:1)'}
    >
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" />
      </svg>
      <span className="contrast-toggle__txt">AAA</span>
    </button>
  );
}
