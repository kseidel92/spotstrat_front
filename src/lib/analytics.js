const GA_ID = String(import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const META_ID = String(import.meta.env.VITE_META_PIXEL_ID || '').trim();

function dataLayer() {
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

function loadScript(src, attrs = {}) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const el = document.createElement('script');
  el.src = src;
  el.async = true;
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
  document.head.appendChild(el);
}

function initGa() {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
}

function initMeta() {
  if (!META_ID || window.fbq) return;
  const fbq = function fbq(...args) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;
  fbq('init', META_ID);
  fbq('track', 'PageView');
  loadScript('https://connect.facebook.net/en_US/fbevents.js');
}

export function initAnalytics() {
  if (typeof window === 'undefined') return;
  dataLayer();
  initGa();
  initMeta();
}

export function trackSignupClick(placement) {
  if (typeof window === 'undefined') return;
  const place = String(placement || 'unknown');
  dataLayer().push({
    event: 'signup_click',
    event_category: 'conversion',
    event_label: place,
    placement: place,
  });
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'sign_up', {
      method: 'landing',
      placement: place,
    });
    if (GA_ID) {
      window.gtag('event', 'conversion', {
        send_to: GA_ID,
        event_label: place,
      });
    }
  }
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', { content_name: place, content_category: 'signup' });
    window.fbq('trackCustom', 'SignupClick', { placement: place });
  }
}
