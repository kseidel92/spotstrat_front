import posthog from 'posthog-js';

const GA_ID = String(import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const POSTHOG_KEY = String(import.meta.env.VITE_POSTHOG_KEY || '').trim();
const POSTHOG_HOST = String(
  import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com',
).trim();
const META_ID = String(import.meta.env.VITE_META_PIXEL_ID || '').trim();
/** Google Ads tag + conversão "Visualização de página" (conta 2122461543). */
const GOOGLE_ADS_ID = String(
  import.meta.env.VITE_GOOGLE_ADS_ID || 'AW-10942011234',
).trim();
const GOOGLE_ADS_PAGE_VIEW_SEND_TO = String(
  import.meta.env.VITE_GOOGLE_ADS_PAGE_VIEW_SEND_TO || 'AW-10942011234/7DMrCL-J2MoDEOKux-Eo',
).trim();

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

function ensureGtagBootstrap() {
  if (typeof window === 'undefined') return false;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
  }
  return true;
}

function loadGtagJs(primaryMeasurementId) {
  if (!primaryMeasurementId) return;
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryMeasurementId)}`);
}

function initGa() {
  if (!GA_ID || !ensureGtagBootstrap()) return;
  window.gtag('config', GA_ID, { anonymize_ip: true });
}

function initGoogleAds() {
  if (!GOOGLE_ADS_ID || !ensureGtagBootstrap()) return;
  window.gtag('config', GOOGLE_ADS_ID);
  if (GOOGLE_ADS_PAGE_VIEW_SEND_TO) {
    window.gtag('event', 'conversion', { send_to: GOOGLE_ADS_PAGE_VIEW_SEND_TO });
  }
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

function initPosthog() {
  if (!POSTHOG_KEY) return;
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    person_profiles: 'identified_only',
    capture_pageview: true,
    capture_pageleave: true,
  });
}

export function initAnalytics() {
  if (typeof window === 'undefined') return;
  dataLayer();
  const gtagPrimaryId = GA_ID || GOOGLE_ADS_ID;
  if (gtagPrimaryId) {
    ensureGtagBootstrap();
    loadGtagJs(gtagPrimaryId);
  }
  initGa();
  initGoogleAds();
  initMeta();
  initPosthog();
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
  }
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', { content_name: place, content_category: 'signup' });
    window.fbq('trackCustom', 'SignupClick', { placement: place });
  }
  if (POSTHOG_KEY) {
    posthog.capture('signup_click', { placement: place });
  }
}
