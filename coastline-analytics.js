(() => {
  'use strict';
  const id = 'G-8B3C4XRDHG';
  const key = 'coastline_analytics_choice_v1';
  const host = 'www.coastlinepoolsllc.com';
  const pages = new Set(["/","/weekly-pool-service.html","/pool-equipment-repair.html","/green-pool-recovery.html","/murrells-inlet-pool-service.html","/garden-city-beach-pool-service.html","/surfside-beach-pool-service.html","/myrtle-beach-pool-service.html","/carolina-forest-pool-service.html","/pawleys-island-pool-service.html","/georgetown-pool-service.html"]);
  let enabled = false;
  let loaded = false;
  const path = location.pathname === '/index.html' ? '/' : location.pathname;
  const live = location.hostname === host && location.protocol === 'https:' && pages.has(path);
  const page = 'https://' + host + path;
  // Only allow canonical, known paths; omit query strings, hashes and form values.
  let referrer = '';
  try {
    const r = new URL(document.referrer);
    if (r.protocol === 'http:' || r.protocol === 'https:') referrer = r.origin + '/';
  } catch {}
  function choice() { try { return localStorage.getItem(key); } catch { return null; } }
  function store(value) { try { localStorage.setItem(key, value); } catch {} }
  function enable() {
    if (!live || loaded) return;
    enabled = true; loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('consent', 'update', {analytics_storage:'granted'});
    gtag('js', new Date());
    gtag('config', id, {send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false,
      page_location:page, page_referrer:referrer, page_title:document.title});
    gtag('event','page_view',{send_to:id,page_location:page,page_referrer:referrer,page_title:document.title});
    const tag = document.createElement('script');
    tag.async = true; tag.referrerPolicy = 'strict-origin';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(tag);
  }
  window.coastlineTrackQuoteSuccess = () => {
    if (enabled && live && Array.isArray(window.dataLayer)) {
      window.dataLayer.push((function(){return arguments;})('event','generate_lead',{send_to:id,page_location:page,page_referrer:referrer}));
    }
  };
  document.addEventListener('click', (event) => {
    if (!enabled || !live || !Array.isArray(window.dataLayer) || !(event.target instanceof Element)) return;
    const link=event.target.closest('a[href^="tel:"],a[href^="sms:"]');
    if (!link) return;
    window.dataLayer.push((function(){return arguments;})('event',link.getAttribute('href').startsWith('tel:')?'click_to_call':'click_to_text',{send_to:id,page_location:page,page_referrer:referrer}));
  });
  function disable() {
    enabled = false;
    window['ga-disable-' + id] = true;
    // No further Google calls on decline; delete existing GA cookies for this site.
    for (const part of document.cookie.split(';')) {
      const name = part.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; Domain=www.coastlinepoolsllc.com','; Domain=coastlinepoolsllc.com']) {
        document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax' + domain;
      }
    }
    if (loaded) location.reload();
  }
  const mount = () => {
    const panel = document.getElementById('coastline-analytics-preferences');
    if (!panel) return;
    const buttons = panel.querySelector('.coastline-analytics-buttons');
    const summary = panel.querySelector('.coastline-analytics-status');
    const current = choice();
    if (current === 'allow') { enable(); summary.textContent = 'Analytics allowed.'; }
    else if (current === 'decline') { summary.textContent = 'Analytics declined.'; }
    else { summary.textContent = 'Analytics is optional and off until you allow it.'; }
    panel.querySelector('[data-analytics="allow"]').addEventListener('click', () => { store('allow'); summary.textContent = 'Analytics allowed.'; enable(); });
    panel.querySelector('[data-analytics="decline"]').addEventListener('click', () => { store('decline'); summary.textContent = 'Analytics declined.'; disable(); });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true}); else mount();
})();
