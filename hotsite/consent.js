/* hotsite/consent.js — aviso de cookies + Consent Mode v2 + Google Tag Manager (GTM-TJK3TF7S).
   Carregar no <head>, SEM defer/async, antes de qualquer outro script de terceiros.
   Usado pela página inicial, pelas páginas de privacidade e por toda a documentação em /docs/. */
(function () {
  var GTM_ID = 'GTM-TJK3TF7S';
  var STORAGE_KEY = 'nm-cookie-consent';
  var MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // 12 meses

  // Textos do aviso pelo <html lang> da página: "en" na documentação em inglês, pt-BR no resto do site
  var TEXT = {
    pt: {
      region: 'Aviso de cookies',
      message: 'Usamos cookies do Google Analytics e do Hotjar para entender como o site é usado e melhorá-lo. ' +
        'Eles só são ativados se você aceitar.',
      policy: 'Política de privacidade',
      policyUrl: '/privacidade.html',
      accept: 'Aceitar',
      decline: 'Recusar'
    },
    en: {
      region: 'Cookie notice',
      message: 'We use Google Analytics and Hotjar cookies to understand how the site is used and improve it. ' +
        'They are only enabled if you accept.',
      policy: 'Privacy policy',
      policyUrl: '/privacy.html',
      accept: 'Accept',
      decline: 'Decline'
    }
  };
  var lang = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'pt';
  var t = TEXT[lang];

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // 1. Padrão: tudo negado até o visitante escolher
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });

  function readChoice() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && (saved.value === 'accepted' || saved.value === 'declined') && Date.now() - saved.at < MAX_AGE_MS) return saved.value;
    } catch (err) { /* navegador sem localStorage: trata como sem escolha */ }
    return null;
  }

  function saveChoice(value) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ value: value, at: Date.now() })); } catch (err) { /* segue sem gravar */ }
  }

  function applyChoice(value) {
    gtag('consent', 'update', { analytics_storage: value === 'accepted' ? 'granted' : 'denied' });
  }

  // 2. Escolha de uma visita anterior vale desde o início
  var choice = readChoice();
  if (choice) applyChoice(choice);

  // 3. Google Tag Manager (as tags do GA4 e do Hotjar dentro dele só disparam com analytics_storage concedido)
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var gtmScript = document.createElement('script');
  gtmScript.async = true;
  gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
  document.head.appendChild(gtmScript);

  // 4. Aviso de cookies
  var CSS =
    '.nm-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:720px;margin:0 auto;' +
    'background:#23292C;color:#fff;border-radius:8px;padding:16px 20px;box-shadow:0 4px 24px rgba(0,0,0,.25);' +
    'font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
    '.nm-cookies p{margin:0 0 12px}.nm-cookies a{color:#fff;text-decoration:underline}' +
    '.nm-cookies__actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}' +
    '.nm-cookies button{font:inherit;cursor:pointer;border-radius:6px;padding:8px 16px;border:1px solid #fff}' +
    '.nm-cookies__accept{background:#fff;color:#23292C}.nm-cookies__decline{background:transparent;color:#fff}' +
    '.nm-cookies button:focus-visible{outline:3px solid #8ab4f8;outline-offset:2px}';

  function showNotice() {
    if (document.getElementById('nm-cookies')) return;
    if (!document.getElementById('nm-cookies-css')) {
      var style = document.createElement('style');
      style.id = 'nm-cookies-css';
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    var notice = document.createElement('div');
    notice.id = 'nm-cookies';
    notice.className = 'nm-cookies';
    notice.setAttribute('role', 'region');
    notice.setAttribute('aria-label', t.region);
    notice.innerHTML =
      '<p>' + t.message + ' <a href="' + t.policyUrl + '">' + t.policy + '</a></p>' +
      '<div class="nm-cookies__actions">' +
      '<button type="button" class="nm-cookies__decline">' + t.decline + '</button>' +
      '<button type="button" class="nm-cookies__accept">' + t.accept + '</button>' +
      '</div>';
    notice.querySelector('.nm-cookies__accept').addEventListener('click', function () { choose('accepted'); });
    notice.querySelector('.nm-cookies__decline').addEventListener('click', function () { choose('declined'); });
    document.body.appendChild(notice);
  }

  // Evento que o GTM usa como acionador do GA4 e do Hotjar: uma tag bloqueada pelo consentimento no
  // carregamento não dispara sozinha depois do aceite, e quem aceita e sai da página ficaria fora das contas.
  // No máximo uma vez por página (mesmo após Recusar e Aceitar de novo), para não contar a visualização em dobro.
  var ACCEPTED_EVENT = 'nm_cookie_consent_accepted';
  var pageTracked = choice === 'accepted';

  function choose(value) {
    saveChoice(value);
    applyChoice(value);
    if (value === 'accepted' && !pageTracked) {
      pageTracked = true;
      window.dataLayer.push({ event: ACCEPTED_EVENT });
    }
    var notice = document.getElementById('nm-cookies');
    if (notice) notice.remove();
  }

  // Botão "Preferências de cookies" no rodapé: <button type="button" data-nm-cookie-preferences>
  document.addEventListener('click', function (ev) {
    var target = ev.target.closest && ev.target.closest('[data-nm-cookie-preferences]');
    if (!target) return;
    ev.preventDefault();
    showNotice();
  });

  if (!choice) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showNotice);
    else showNotice();
  }
})();
