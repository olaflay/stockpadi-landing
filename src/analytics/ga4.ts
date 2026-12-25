declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;
let initialized = false;

function readMeasurementId(): string | null {
  const raw = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim();
  return GA_ID_PATTERN.test(raw) ? raw : null;
}

/**
 * Loads Google Analytics 4 only when VITE_GA_MEASUREMENT_ID is configured.
 * Zero scripts, zero requests, and zero errors when left blank.
 */
export function initGa4(): void {
  if (typeof window === 'undefined' || initialized) return;
  const id = readMeasurementId();
  if (!id) return;

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer?.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>): void {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', eventName, params);
}
