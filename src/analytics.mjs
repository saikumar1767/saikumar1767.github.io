// One document, several section anchors. Only fixed event names leave this module.
const SITE = 'https://saikumar1767.github.io';
const PREFERENCE = 'portfolio.analytics.v1';
const PROJECTS = new Map([
  ['Renewable Energy Analytics', 'project_energy'],
  ['Fake News Detection System', 'project_news'],
  ['Event Search', 'project_search'],
  ['NHL Leaderboard Stats', 'project_nhl'],
  ['Slot Booking Application', 'project_booking'],
  ['SentinelOps', 'project_sentinelops'],
  ['Market Sentiment Risk Overlay', 'project_sentiment']
]);
const CAMPAIGNS = new Map([
  ['linkedin', 'social'], ['github', 'referral'], ['resume', 'pdf'],
  ['application', 'referral'], ['email', 'email']
]);
const REFERRERS = ['linkedin.com', 'lnkd.in', 'github.com', 'google.com',
  'bing.com', 'duckduckgo.com', 'indeed.com', 'greenhouse.io', 'lever.co'];

export function sourceFields(search, referrer) {
  const source = new URLSearchParams(search).get('utm_source')?.toLowerCase();
  // Never forward raw URLs, user-supplied campaigns, paths, or search parameters.
  const fields = { page_location: SITE + '/', page_referrer: '' };
  if (CAMPAIGNS.has(source)) {
    fields.campaign_source = source;
    fields.campaign_medium = CAMPAIGNS.get(source);
    fields.campaign_name = 'portfolio';
  } else if (referrer) {
    try {
      const host = new URL(referrer).hostname;
      const match = REFERRERS.find(h => host === h || host.endsWith('.' + h));
      if (match) fields.page_referrer = 'https://' + match + '/';
    } catch { /* Suppress invalid sources. */ }
  }
  return fields;
}

export function linkEvent(anchor) {
  if (!anchor) return;
  const project = anchor.closest('[data-project]');
  if (project) return PROJECTS.get(project.dataset.project);
  const href = anchor.getAttribute('href') || '';
  if (href.startsWith('mailto:')) return 'email_click';
  let url;
  try { url = new URL(href, SITE); } catch { return; }
  if (url.origin === SITE && url.pathname === '/Sai-Kumar-Reddy-Kasarla-Resume.pdf') return 'resume_open';
  if (url.hostname === 'www.linkedin.com') return 'linkedin_click';
  if (url.hostname === 'github.com') return 'github_click';
}

export function makeAnalytics(win, id) {
  const doc = win.document;
  const valid = /^G-[A-Z0-9]{6,20}$/.test(id || '') && win.location.origin === SITE;
  const optedOut = () => win.navigator.globalPrivacyControl === true ||
    win.navigator.doNotTrack === '1';
  const read = () => {
    if (!valid) return 'disabled';
    if (optedOut()) return 'blocked';
    try {
      const v = win.localStorage.getItem(PREFERENCE);
      return ['allow', 'decline'].includes(v) ? v : 'ask';
    } catch { return 'blocked'; }
  };
  let state = read();
  let installed = false;
  let active = false;
  const subscribers = new Set();
  const disableKey = 'ga-disable-' + id;
  const notify = () => subscribers.forEach(fn => fn());
  function gtag() { win.dataLayer.push(arguments); }
  function emit(name) {
    if (!name || !active || read() !== 'allow') return;
    try { gtag('event', name, { send_to: id }); } catch { /* Keep site actions independent. */ }
  }
  function click(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    emit(linkEvent(e.target?.closest?.('a[href], summary[data-project], button[data-project]')));
  }
  function forgetCookies() {
    try {
      for (const c of doc.cookie.split(';')) {
        const name = c.trim().split('=')[0];
        if (/^portfolio_+ga(?:_[A-Za-z0-9]+)?$/.test(name))
          doc.cookie = name + '=; Path=/; Max-Age=0; Secure; SameSite=Lax';
      }
    } catch { /* Storage unavailable. */ }
  }
  function disable() {
    win[disableKey] = true;
    if (active) {
      active = false;
      doc.removeEventListener('click', click, true);
      doc.removeEventListener('auxclick', click, true);
      gtag('consent', 'update', { analytics_storage: 'denied' });
    }
    forgetCookies();
  }
  function activate() {
    if (active || read() !== 'allow') return;
    win[disableKey] = false;
    win.dataLayer ||= [];
    if (!installed) {
      installed = true;
      gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied',
        ad_user_data: 'denied', ad_personalization: 'denied' });
      gtag('consent', 'update', { analytics_storage: 'granted' });
      gtag('js', new Date());
      gtag('set', { ...sourceFields(win.location.search, doc.referrer),
        page_title: 'Sai Kasarla | Portfolio', allow_google_signals: false,
        allow_ad_personalization_signals: false, cookie_domain: 'none',
        cookie_prefix: 'portfolio', cookie_flags: 'SameSite=Lax;Secure',
        cookie_expires: 60 * 60 * 24 * 30, cookie_update: false });
      gtag('config', id, { send_page_view: false });
      const script = doc.createElement('script');
      script.async = true;
      script.referrerPolicy = 'no-referrer';
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      doc.head.appendChild(script);
      gtag('event', 'page_view', { send_to: id });
    } else {
      gtag('consent', 'update', { analytics_storage: 'granted' });
    }
    active = true;
    doc.addEventListener('click', click, true);
    doc.addEventListener('auxclick', click, true);
  }
  function sync() {
    if (!valid) return;
    state = read();
    if (state === 'allow') activate();
    else disable();
    notify();
  }
  if (valid) {
    win.addEventListener('storage', e => { if (!e.key || e.key === PREFERENCE) sync(); });
    win.addEventListener('pageshow', sync);
    sync();
  }
  return {
    state: () => state,
    subscribe(fn) { subscribers.add(fn); return () => subscribers.delete(fn); },
    choose(value) {
      if (!valid || optedOut() || !['allow', 'decline'].includes(value)) return;
      try { win.localStorage.setItem(PREFERENCE, value); }
      catch { state = 'blocked'; disable(); notify(); return; }
      sync();
    },
    contactResult(ok) { emit(ok === true ? 'contact_success' : 'contact_error'); }
  };
}

const measurementId = import.meta.env?.VITE_GA4_MEASUREMENT_ID?.trim();
export const analytics = typeof window === 'undefined' || !measurementId
  ? null : makeAnalytics(window, measurementId);
