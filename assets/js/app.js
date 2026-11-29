/* Pracownia DOBRO. — wspólny skrypt prototypu: nagłówek, stopka, koszyk, wyszukiwarka i logika podstron. */
(function () {
  'use strict';
  const D = window.DOBRO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zl = (n) => (Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')) + ' zł';
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LOGO = 'https://pracowniadobro.pl/wp-content/uploads/2025/11/logo-anita-4.png';
  const LOGO_S = 'https://pracowniadobro.pl/wp-content/uploads/2025/11/logo-anita-4-150x150.png';

  /* ---------- Ikony ---------- */
  const I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13"/><path d="M12 7c-1.5-3-5-3.5-5-1.2C7 7 9.5 7 12 7Zm0 0c1.5-3 5-3.5 5-1.2C17 7 14.5 7 12 7Z"/></svg>',
    hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c-2 3-4 4.5-4 7.5a4 4 0 0 0 8 0C16 7.5 14 6 12 3Z"/><path d="M12 14.5V21M9 21h6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.2"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M14 8h2.5V4.5H14c-2.2 0-3.5 1.5-3.5 3.7V10H8v3.5h2.5V20H14v-6.5h2.4l.6-3.5h-3V8.6c0-.4.3-.6.6-.6Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c.5 3 4 4.5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 1.5.8 2.4 1.6 2.4C12.6 7.8 11 6 12 3Z"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    child: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="6" r="2.5"/><path d="M8 21v-5l-2-3 3-3h6l3 3-2 3v5M12 13v8"/></svg>',
    gap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 8v9M19 8v9M8 12h8M8 12l2-2M8 12l2 2M16 12l-2-2M16 12l-2 2"/></svg>',
    wind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 9h11a2.5 2.5 0 1 0-2.5-2.5M3 14h15a2.5 2.5 0 1 1-2.5 2.5M3 19h7"/></svg>',
    scissors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6.5" r="2.5"/><circle cx="6" cy="17.5" r="2.5"/><path d="M8 8.2 20 18M8 15.8 20 6"/></svg>'
  };
  const BUTTERFLY = '<svg class="butterfly" viewBox="0 0 120 90" aria-hidden="true"><g class="wing-l"><path d="M59 34C48 12 20 6 10 16 2 26 16 40 36 44c10 2 18 0 23-4Z"/><path d="M57 38C44 30 28 22 16 18"/><path d="M59 44c-13 2-31 10-31 22 0 12 16 14 24 4 4-6 6-14 7-22Z"/><path d="M57 48c-9 8-17 16-21 24"/></g><g class="wing-r"><path d="M61 34c11-22 39-28 49-18 8 10-6 24-26 28-10 2-18 0-23-4Z"/><path d="M63 38c13-8 29-16 41-20"/><path d="M61 44c13 2 31 10 31 22 0 12-16 14-24 4-4-6-6-14-7-22Z"/><path d="M63 48c9 8 17 16 21 24"/></g><path d="M60 30v38"/><path d="M59.5 29C56 20 52 15 47 12M60.5 29C64 20 68 15 73 12"/></svg>';
  window.DOBRO.ICONS = I; window.DOBRO.BUTTERFLY = BUTTERFLY;

  /* ---------- Nagłówek i stopka ---------- */
  const page = document.body.dataset.page || '';
  const params = new URLSearchParams(location.search);
  const NAV = [
    ['sklep.html', 'Sklep', 'sklep'],
    ['sklep.html?k=swiece', 'Świece', 'swiece'],
    ['sklep.html?k=zima', 'Edycja zimowa', 'zima'],
    ['zestawy.html', 'Zestawy', 'zestawy'],
    ['bon.html', 'Bon', 'bon'],
    ['pracownia.html', 'Pracownia', 'pracownia']
  ];
  /* Na sklep.html: kategoria z ?k= podświetla swoją pozycję; „Sklep” tylko wtedy, gdy żadna inna pozycja menu nie pasuje (brak ?k= albo kategoria spoza menu). */
  function current(key) {
    if (page !== 'sklep') return page === key;
    const k = params.get('k') || '';
    if (key === 'sklep') return !NAV.some(([, , nk]) => nk !== 'sklep' && nk === k);
    return k === key;
  }
  function header() {
    const nav = NAV.map(([h, t, k]) => `<a href="${h}"${current(k) ? ' aria-current="page"' : ''}>${t}</a>`).join('');
    return `<a class="skip" href="#main">Przejdź do treści</a>
<div class="protobar" role="note"><div class="wrap"><p>To prototyp nowej strony i nie realizuję tu zamówień. Sklep działa pod adresem <a href="https://pracowniadobro.pl">pracowniadobro.pl</a>.</p></div></div>
<div class="announce"><div class="wrap"><span><b>Na Święta zamów do <span class="tbc" title="Termin do potwierdzenia">${D.deadline}</span></b></span><span class="hide-sm"><i></i>Darmowa dostawa od 250 zł</span><span class="hide-sm"><i></i>Wysyłka w 1–3 dni robocze</span></div></div>
<header class="site-header" id="top"><div class="wrap head">
  <button class="icon-btn menu-btn" type="button" data-open="menu" aria-expanded="false" aria-controls="menu" aria-label="Otwórz menu">${I.menu}</button>
  <nav class="nav" aria-label="Główna">${nav}</nav>
  <a class="brand" href="index.html" aria-label="Pracownia DOBRO., strona główna"><img src="${LOGO}" width="92" height="92" alt="Pracownia DOBRO."></a>
  <div class="tools">
    <a class="link-b2b" href="dla-firm.html"${page === 'b2b' ? ' aria-current="page"' : ''}>Dla firm</a>
    <button class="icon-btn" type="button" data-open="search" aria-label="Szukaj w sklepie">${I.search}</button>
    <button class="icon-btn" type="button" data-cart-open aria-controls="drawer" aria-expanded="false" aria-label="Koszyk">${I.bag}<span class="cart-count" data-cart-count>0</span></button>
  </div>
</div></header>
<div class="overlay" id="menu" role="dialog" aria-modal="true" aria-label="Menu">
  <div class="overlay__top"><img src="${LOGO_S}" width="56" height="56" alt=""><button class="icon-btn" type="button" data-close aria-label="Zamknij menu">${I.close}</button></div>
  <nav class="mnav" aria-label="Menu mobilne">
    <a href="sklep.html">Sklep</a><a href="sklep.html?k=swiece">Świece sojowe</a><a href="sklep.html?k=zima">Edycja zimowa</a><a href="sklep.html?k=tabliczki">Tabliczki zapachowe</a><a href="sklep.html?k=kartki">Kartki Dobre Słowo</a><a href="zestawy.html">Zestawy z motylem</a><a href="bon.html">Bon podarunkowy</a><a href="pracownia.html">Pracownia</a><a href="dla-firm.html">Dla firm</a>
  </nav>
  <div class="mnav-small"><a href="jak-palic.html">Jak palić świecę</a><a href="kontakt.html">Kontakt</a><span>${D.contact.email}</span></div>
</div>
<div class="overlay" id="search" role="dialog" aria-modal="true" aria-label="Wyszukiwarka">
  <div class="overlay__top"><img src="${LOGO_S}" width="56" height="56" alt=""><button class="icon-btn" type="button" data-close aria-label="Zamknij wyszukiwarkę">${I.close}</button></div>
  <div class="search-box"><label for="q">Czego szukasz?</label>
    <div class="search-field">${I.search}<input id="q" type="search" autocomplete="off" placeholder="np. lawenda, prezent, tabliczka"></div>
    <p class="search-hint" id="search-hint">Wpisz nazwę albo nutę zapachową.</p>
    <div class="search-results" id="search-results"></div>
  </div>
</div>
<div class="drawer" id="drawer" aria-hidden="true">
  <div class="drawer__shade" data-cart-close></div>
  <aside class="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
    <div class="drawer__head"><h2 id="drawer-title">Twój koszyk</h2><button class="icon-btn" type="button" data-cart-close aria-label="Zamknij koszyk">${I.close}</button></div>
    <div class="drawer__body" id="drawer-body"></div>
    <div class="drawer__foot" id="drawer-foot"></div>
  </aside>
</div>`;
  }
  function footer() {
    return `<section class="sec sec--tight g-krem" aria-labelledby="news-h"><div class="wrap news">
  <h2 id="news-h">Dam znać o nowych zapachach i świątecznych terminach</h2>
  <form data-demo-form="Dziękuję. To prototyp strony, więc zapis jeszcze nie działa." novalidate>
    <label class="sr" for="news-email">Adres e-mail</label>
    <div class="row"><input id="news-email" name="email" type="email" required placeholder="Twój adres e-mail" autocomplete="email"><button class="btn" type="submit">Zapisz mnie</button></div>
    <small>Piszę rzadko, tylko gdy mam coś dobrego do powiedzenia.</small>
  </form>
</div></section>
<footer class="site-footer"><div class="wrap">
  <div class="foot">
    <div class="foot__brand"><img src="${LOGO}" width="96" height="96" alt="Pracownia DOBRO.">
      <p>Ręcznie rozlewane świece sojowe, tabliczki zapachowe i kartki Dobre Słowo z małej pracowni na Mazowszu.</p>
      <div class="socials"><a href="${D.contact.ig}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a><a href="${D.contact.fb}" target="_blank" rel="noopener" aria-label="Facebook">${I.fb}</a></div>
    </div>
    <div><h3>Sklep</h3><ul><li><a href="sklep.html?k=swiece">Świece sojowe</a></li><li><a href="sklep.html?k=zima">Edycja zimowa</a></li><li><a href="sklep.html?k=tabliczki">Tabliczki zapachowe</a></li><li><a href="sklep.html?k=kartki">Kartki Dobre Słowo</a></li><li><a href="zestawy.html">Zestawy z motylem</a></li><li><a href="bon.html">Bon podarunkowy</a></li></ul></div>
    <div><h3>Pomoc</h3><ul><li><a href="jak-palic.html">Jak palić świecę</a></li><li><a href="jak-palic.html#dostawa">Dostawa i zwroty</a></li><li><a href="${D.legal.regulamin}" target="_blank" rel="noopener">Regulamin</a></li><li><a href="${D.legal.prywatnosc}" target="_blank" rel="noopener">Polityka prywatności</a></li></ul></div>
    <div><h3>Pracownia</h3><ul><li><a href="pracownia.html">O mnie</a></li><li><a href="dla-firm.html">Prezenty firmowe</a></li><li><a href="kontakt.html">Kontakt</a></li><li><a href="mailto:${D.contact.email}">${D.contact.email}</a></li></ul></div>
  </div>
  <div class="foot__bottom"><span>© 2026 Pracownia DOBRO. Wysyłka InPost: Paczkomaty i kurier.</span><span class="proto">Prototyp nowej strony, grudzień 2026</span></div>
</div></footer>`;
  }
  /* Dolny pasek nawigacji na telefonach (CSS pokazuje go poniżej 768 px). Na kasie go nie ma: tam liczy się
     formularz, a w górnym nagłówku zostają ikony menu, wyszukiwarki i koszyka. */
  const TB = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10 12 4l7.5 6v9.2a.8.8 0 0 1-.8.8H5.3a.8.8 0 0 1-.8-.8Z"/><path class="tb-cut" d="M10 20v-5.2h4V20"/></svg>',
    shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="tb-fill" d="M4.6 4h14.8L21 9H3Z"/><path d="M3 9a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0"/><path d="M5 11.6V20h14v-8.4M10 20v-4.6h4V20"/></svg>'
  };
  function tabbar() {
    if (page === 'kasa') return '';
    const on = page === 'home' ? 'start' : ['sklep', 'produkt', 'zestawy', 'bon'].includes(page) ? 'sklep' : page === 'koszyk' ? 'koszyk' : 'menu';
    const act = (k) => (on === k ? ' is-active' : '');
    const cur = (yes) => (yes ? ' aria-current="page"' : '');
    return `<nav class="tabbar" aria-label="Skróty">
  <div class="tabbar__bg" aria-hidden="true"><svg class="tabbar__hump" viewBox="0 0 110 34" focusable="false"><path d="M0 32H16.17A10 10 0 0 0 25.42 25.81A32 32 0 0 1 84.58 25.81A10 10 0 0 0 93.83 32H110V34H0Z"/></svg></div>
  <a class="tabbar__item${act('start')}" href="index.html"${cur(page === 'home')}><span class="tabbar__ico">${TB.home}</span><span class="tabbar__txt">Start</span></a>
  <button class="tabbar__item" type="button" data-open="search" aria-expanded="false" aria-controls="search"><span class="tabbar__ico">${I.search}</span><span class="tabbar__txt">Szukaj</span></button>
  <a class="tabbar__item tabbar__item--shop${act('sklep')}" href="sklep.html"${cur(page === 'sklep')}><span class="tabbar__fab"><span class="scallop">${TB.shop}</span></span><span class="tabbar__txt">Sklep</span></a>
  <button class="tabbar__item${act('koszyk')}" type="button" data-cart-open aria-controls="drawer" aria-expanded="false" aria-label="Koszyk"${cur(page === 'koszyk')}><span class="tabbar__ico">${I.bag}<span class="cart-count" data-cart-count hidden>0</span></span><span class="tabbar__txt">Koszyk</span></button>
  <button class="tabbar__item${act('menu')}" type="button" data-open="menu" aria-expanded="false" aria-controls="menu"><span class="tabbar__ico">${I.menu}</span><span class="tabbar__txt">Menu</span></button>
</nav>`;
  }
  const headSlot = $('#site-header'); if (headSlot) headSlot.outerHTML = header();
  const footSlot = $('#site-footer'); if (footSlot) footSlot.outerHTML = footer();
  const tb = tabbar(); if (tb) { document.body.insertAdjacentHTML('beforeend', tb); document.body.classList.add('has-tabbar'); }
  $$('[data-icon]').forEach((el) => { el.outerHTML = I[el.dataset.icon] || ''; });
  $$('[data-butterfly]').forEach((el) => { el.outerHTML = BUTTERFLY; });

  /* ---------- Header: przewinięcie, overlaye ----------
     Kompakt (.is-scrolled) włącza się, gdy nagłówek już przylgnął do góry (+12 px), a wyłącza dopiero 36 px wyżej
     (histereza). Zmiana stanu nie zmienia układu strony (patrz style.css), więc nie ma sprzężenia ze scrollY.
     Pasywny listener: przeglądarka i tak wysyła scroll raz na klatkę, a klasa zmienia się tylko przy przejściu progu. */
  const siteHeader = $('.site-header');
  if (siteHeader) {
    const annBar = $('.announce');
    let stickAt = 0; let compact = false;
    const measure = () => { stickAt = annBar ? annBar.offsetTop + annBar.offsetHeight : 0; };
    const onScroll = () => {
      const y = window.scrollY;
      const next = compact ? y > Math.max(16, stickAt - 24) : y > Math.max(80, stickAt + 12);
      if (next !== compact) { compact = next; siteHeader.classList.toggle('is-scrolled', compact); }
    };
    measure(); onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { measure(); onScroll(); }, { passive: true });
  }

  let lastFocus = null;
  function openOverlay(id) {
    const o = document.getElementById(id); if (!o) return;
    lastFocus = document.activeElement; o.classList.add('is-open'); document.body.style.overflow = 'hidden';
    $$('[data-open="' + id + '"]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
    const f = id === 'search' ? $('#q') : $('[data-close]', o); setTimeout(() => f && f.focus(), 60);
  }
  function closeOverlays() {
    $$('.overlay.is-open').forEach((o) => { o.classList.remove('is-open'); $$('[data-open="' + o.id + '"]').forEach((b) => b.setAttribute('aria-expanded', 'false')); });
    document.body.style.overflow = ''; if (lastFocus) lastFocus.focus();
  }
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]'); if (o) { openOverlay(o.dataset.open); return; }
    if (e.target.closest('[data-close]')) closeOverlays();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeOverlays(); closeCart(); } });

  /* Wyszukiwarka */
  const q = $('#q');
  if (q) q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase(); const box = $('#search-results'); const hint = $('#search-hint');
    if (v.length < 2) { box.innerHTML = ''; hint.textContent = 'Wpisz nazwę albo nutę zapachową.'; return; }
    const hits = D.products.filter((p) => (p.title + ' ' + (p.mood || '') + ' ' + (p.notes ? Object.values(p.notes).join(' ') : '')).toLowerCase().includes(v));
    hint.textContent = hits.length ? 'Znalazłam: ' + hits.length : 'Nic nie znalazłam. Spróbuj innego słowa, np. „wanilia”.';
    box.innerHTML = hits.slice(0, 8).map((p) => `<a href="${link(p)}"><img src="${D.img(p.imgs[0])}" alt="" loading="lazy"><span><b class="serif">${esc(p.title)}</b><br><small class="muted">${esc(p.mood || '')}</small></span><span class="price">${p.fromMulti ? 'od ' : ''}${zl(p.from)}</span></a>`).join('');
  });

  /* ---------- Pomocnicze ---------- */
  function link(p) {
    if (p.type === 'bon') return 'bon.html';
    if (p.type === 'zestaw' || p.type === 'zestaw-swiec') return 'zestawy.html#' + p.id;
    return 'produkt.html?p=' + p.id;
  }
  function short(p) {
    if (p.notes) return [p.notes.g, p.notes.s, p.notes.b].map((s) => s.split(',')[0].trim()).join(' · ');
    if (p.contains) return p.contains.join(' · ');
    return p.mood || '';
  }
  function tagOf(p) {
    if (!p.inStock) return '<span class="tag tag--dark">Chwilowo brak</span>';
    if (p.tag) return `<span class="tag tag--winter">${p.tag}</span>`;
    if (p.allLow) return '<span class="tag">Ostatnie sztuki</span>';
    return '';
  }
  function card(p) {
    const multi = p.variants.length > 1; const needsConfig = p.type === 'zestaw' || p.type === 'zestaw-swiec' || p.type === 'bon';
    const btn = !p.inStock ? `<button class="quick" type="button" disabled>Brak</button>`
      : needsConfig ? `<a class="quick" href="${link(p)}">${I.arrow}<span>${p.type === 'bon' ? 'Wybierz kwotę' : 'Skomponuj'}</span></a>`
      : `<button class="quick" type="button" data-quick="${p.id}" aria-label="Dodaj do koszyka: ${esc(p.title)}${multi ? ', ' + firstVariant(p).label : ''}">${I.plus}<span>Do koszyka</span></button>`;
    return `<article class="pcard">
  <a class="pcard__media" href="${link(p)}" tabindex="-1" aria-hidden="true"><img src="${D.img(p.imgs[0])}" alt="" loading="lazy">${p.imgs[1] ? `<img class="alt" src="${D.img(p.imgs[1])}" alt="" loading="lazy">` : ''}${tagOf(p)}</a>
  <div class="pcard__body"><a class="pcard__title" href="${link(p)}">${esc(p.title)}</a><p class="pcard__notes">${esc(short(p))}</p>
  <div class="pcard__foot"><span class="price">${p.fromMulti ? '<small>od </small>' : ''}${zl(p.from)}</span>${btn}</div></div>
</article>`;
  }
  function firstVariant(p) { return p.variants.find((v) => v.stock !== 'brak') || p.variants[0]; }
  window.DOBRO.card = card; window.DOBRO.link = link;

  /* ---------- Koszyk ---------- */
  const KEY = 'dobro-koszyk-v1';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* tryb prywatny */ } };
  const subtotal = () => cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = () => cart.reduce((s, i) => s + i.qty, 0);

  function addToCart(item, open = true) {
    item.key = [item.id, item.v, item.wrap ? 'w' : '', item.conf || '', item.extra ? JSON.stringify(item.extra) : ''].join('|');
    const ex = cart.find((i) => i.key === item.key);
    if (ex) ex.qty += item.qty; else cart.push(item);
    save(); renderCart(true); if (open) openCart();
  }
  window.DOBRO.addToCart = addToCart;
  function quickAdd(id) {
    const p = D.byId(id); if (!p) return; const v = firstVariant(p);
    addToCart({ id: p.id, v: v.id, title: p.title, label: p.variants.length > 1 ? v.label : '', price: v.price, qty: 1, img: p.imgs[0] });
  }
  window.DOBRO.quickAdd = quickAdd;
  document.addEventListener('click', (e) => {
    const qb = e.target.closest('[data-quick]'); if (qb) { e.preventDefault(); quickAdd(qb.dataset.quick); }
    if (e.target.closest('[data-cart-open]')) { e.preventDefault(); openCart(); }
    if (e.target.closest('[data-cart-close]')) closeCart();
    const rm = e.target.closest('[data-rm]'); if (rm) { cart = cart.filter((i) => i.key !== rm.dataset.rm); save(); renderCart(); }
    const st = e.target.closest('[data-step]'); if (st) {
      const it = cart.find((i) => i.key === st.dataset.key); if (it) { it.qty = Math.max(1, Math.min(20, it.qty + Number(st.dataset.step))); save(); renderCart(); }
    }
  });
  const drawer = $('#drawer');
  const cartBtns = (open) => $$('[data-cart-open]').forEach((b) => b.setAttribute('aria-expanded', String(open)));
  function openCart() { if (!drawer) return; lastFocus = document.activeElement; drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); cartBtns(true); document.body.style.overflow = 'hidden'; setTimeout(() => { const c = $('[data-cart-close].icon-btn', drawer); c && c.focus(); }, 80); }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const box = $('.overlay.is-open') || (drawer && drawer.classList.contains('is-open') ? $('.drawer__panel', drawer) : null);
    if (!box) return;
    const f = $$('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', box).filter((el) => el.getClientRects().length);
    if (!f.length) return;
    const first = f[0]; const last = f[f.length - 1]; const a = document.activeElement;
    if (e.shiftKey && (a === first || !box.contains(a))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (a === last || !box.contains(a))) { e.preventDefault(); first.focus(); }
  });
  function closeCart() { if (!drawer || !drawer.classList.contains('is-open')) return; drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); cartBtns(false); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }

  function shipBox() {
    const s = subtotal(); const left = D.shipping.free - s; const pct = Math.min(100, (s / D.shipping.free) * 100);
    return `<div class="ship">${left > 0 ? `<span>Do darmowej dostawy brakuje Ci <b>${zl(left)}</b></span>` : '<span><b>Masz darmową dostawę.</b> Dziękuję.</span>'}<div class="bar${left <= 0 ? ' full' : ''}" role="progressbar" aria-valuemin="0" aria-valuemax="${D.shipping.free}" aria-valuenow="${Math.min(s, D.shipping.free)}" aria-label="Postęp do darmowej dostawy"><i style="width:${pct}%"></i></div></div>`;
  }
  function lineHTML(i) {
    const meta = [i.label, i.conf, i.wrap ? 'pakowanie na prezent' : '', i.extra && i.extra.to ? 'dla: ' + i.extra.to : ''].filter(Boolean).map(esc).join(' · ');
    return `<div class="line"><img src="${D.img(i.img)}" alt="" loading="lazy"><div><h3>${esc(i.title)}</h3>${meta ? `<p class="meta">${meta}</p>` : ''}
  <div class="ctrl"><div class="qty" role="group" aria-label="Ilość"><button type="button" data-step="-1" data-key="${esc(i.key)}" aria-label="Mniej">−</button><input type="text" inputmode="numeric" value="${i.qty}" aria-label="Ilość" readonly><button type="button" data-step="1" data-key="${esc(i.key)}" aria-label="Więcej">+</button></div><button class="remove" type="button" data-rm="${esc(i.key)}">Usuń</button></div></div>
  <span class="price">${zl(i.price * i.qty)}</span></div>`;
  }
  function upsell() {
    const inCart = new Set(cart.map((i) => i.id));
    const left = D.shipping.free - subtotal();
    const pool = D.products.filter((p) => (p.type === 'tabliczka' || p.type === 'kartka') && p.inStock && !inCart.has(p.id));
    const pick = [pool.find((p) => p.type === 'tabliczka'), pool.find((p) => p.type === 'kartka')].filter(Boolean);
    if (!pick.length || left <= 0) return '';
    return `<div class="upsell"><h3>Dobierz do prezentu</h3>${pick.map((p) => `<div class="upsell__row"><img src="${D.img(p.imgs[0])}" alt="" loading="lazy"><div><b>${esc(p.title)}</b><small>${zl(p.from)}</small></div><button class="quick" type="button" data-quick="${p.id}" aria-label="Dodaj: ${esc(p.title)}">${I.plus}<span>Dodaj</span></button></div>`).join('')}</div>`;
  }
  function renderCart(bump) {
    $$('[data-cart-count]').forEach((c) => { c.textContent = count(); c.hidden = count() === 0; if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); } });
    $$('[data-cart-open]').forEach((b) => b.setAttribute('aria-label', 'Koszyk, produktów: ' + count()));
    const body = $('#drawer-body'); const foot = $('#drawer-foot');
    if (body) {
      if (!cart.length) {
        body.innerHTML = `<div class="cart-empty">${BUTTERFLY}<p class="serif" style="font-size:1.375rem">Koszyk czeka na dobro</p><p class="muted">Zajrzyj do świec albo zestawów z motylem.</p><a class="btn" href="sklep.html">Przejdź do sklepu</a></div>`;
        foot.innerHTML = ''; foot.hidden = true;
      } else {
        body.innerHTML = shipBox() + cart.map(lineHTML).join('') + upsell();
        foot.hidden = false;
        foot.innerHTML = `<div class="sum"><div class="total"><span>Suma</span><span>${zl(subtotal())}</span></div></div><p class="muted" style="font-size:.8125rem">Dostawę wybierzesz w kasie: Paczkomat InPost ${zl(D.shipping.paczkomat)} albo kurier ${zl(D.shipping.kurier)}.</p><a class="btn btn--block" href="kasa.html">Przejdź do kasy ${I.arrow}</a><a class="link" href="koszyk.html" style="justify-self:center">Zobacz cały koszyk</a>`;
      }
    }
    if (page === 'koszyk') renderCartPage();
    if (page === 'kasa') renderCheckoutSummary();
  }

  /* ---------- Formularze demonstracyjne ---------- */
  function validate(form) {
    let ok = true;
    $$('[required]', form).forEach((f) => {
      const wrap = f.closest('.field-wrap'); let err = wrap && $('.err', wrap);
      const bad = f.type === 'checkbox' ? !f.checked : f.type === 'email' ? !/^\S+@\S+\.\S+$/.test(f.value.trim()) : !f.value.trim();
      f.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (wrap) {
        if (bad && !err) { err = document.createElement('span'); err.className = 'err'; err.id = (f.id || f.name) + '-err'; wrap.appendChild(err); f.setAttribute('aria-describedby', err.id); }
        if (err) err.textContent = bad ? (f.type === 'email' ? 'Wpisz poprawny adres e-mail.' : f.type === 'checkbox' ? 'Zaznacz, aby kontynuować.' : 'Uzupełnij to pole.') : '';
      }
      if (bad && ok) { f.focus(); ok = false; }
    });
    return ok;
  }
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-demo-form]'); if (!f) return;
    e.preventDefault(); if (!validate(f)) return;
    const msg = document.createElement('p'); msg.className = 'form-msg'; msg.setAttribute('role', 'status'); msg.textContent = f.dataset.demoForm;
    if (f.dataset.replace !== undefined) { f.innerHTML = `<div class="success"><h2>Dziękuję za wiadomość</h2><p>${esc(f.dataset.demoForm)}</p><p class="muted">Napisz bezpośrednio: <b>${D.contact.email}</b></p></div>`; }
    else { const old = $('.form-msg', f); if (old) old.remove(); f.appendChild(msg); }
  });

  /* ---------- Wejście hero ---------- */
  $$('[data-enter]').forEach((el) => requestAnimationFrame(() => setTimeout(() => el.classList.add('is-in'), 60)));

  /* ========== STRONA GŁÓWNA ========== */
  if (page === 'home') {
    const dob = $('#dobre');
    if (dob) dob.innerHTML = D.products.filter((p) => p.family === 'dobre').map((p) => `<a class="dcard" href="${link(p)}">
  <img src="${D.img(p.imgs[0])}" alt="" loading="lazy"><img class="alt" src="${D.img(p.imgs[1])}" alt="" loading="lazy">
  <div class="dcard__body"><span class="dcard__num">${p.no} · ${esc(p.mood)}</span><h3>${esc(p.name)}</h3><p>${esc(p.lead)}</p>
  <div class="dcard__notes">${[p.notes.g, p.notes.s, p.notes.b].map((n) => `<span>${esc(n.split(',')[0])}</span>`).join('')}</div>
  <div class="dcard__foot"><span>180 ml ${zl(70)} · 250 ml ${zl(90)}</span>${I.arrow}</div></div></a>`).join('');

    const wl = $('#winter-list');
    if (wl) wl.innerHTML = D.products.filter((p) => p.family === 'zima').map((p) => `<a class="witem" href="${link(p)}"><img src="${D.img(p.imgs[0])}" alt="" loading="lazy"><div><h3>${esc(p.name)}</h3><p>${esc(short(p))}</p></div><span class="price">${zl(p.from)}</span></a>`).join('');

    const cab = $('#cabinet');
    if (cab) cab.innerHTML = D.products.filter((p) => p.type === 'zestaw').map((p) => `<a class="specimen" href="${link(p)}"><div class="specimen__photo"><img src="${D.img(p.imgs[0])}" alt="" loading="lazy"></div>
  <div class="label"><span class="label__no">${p.no}</span><h3>${esc(p.name)}</h3><p class="latin">${esc(p.latin)}</p><ul>${p.contains.map((c) => `<li>${esc(c)}</li>`).join('')}</ul><div class="label__foot"><span class="price">${zl(p.from)}</span><span class="link">Skomponuj ${I.arrow}</span></div></div></a>`).join('');

    const sm = $('#smalls');
    if (sm) sm.innerHTML = D.products.filter((p) => p.type === 'tabliczka' || p.type === 'kartka').map(card).join('');

    initQuiz();
  }

  function initStatement() {
    const bq = $('[data-highlight]'); if (!bq) return;
    const html = bq.innerHTML.replace(/<em>(.*?)<\/em>/g, (m, t) => t.split(/\s+/).map((w) => `@@${w}`).join(' '));
    bq.innerHTML = html.split(/\s+/).filter(Boolean).map((w) => w.startsWith('@@') ? `<span class="w em">${w.slice(2)}</span>` : `<span class="w">${w}</span>`).join(' ');
    const words = $$('.w', bq);
    if (reduced()) { words.forEach((w) => w.classList.add('on')); return; }
    const sec = bq.closest('section');
    const tick = () => {
      const r = sec.getBoundingClientRect(); const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.8 - r.top) / (r.height * 0.75)));
      const n = Math.round(p * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n));
    };
    window.addEventListener('scroll', tick, { passive: true }); window.addEventListener('resize', tick); tick();
  }

  function initQuiz() {
    const form = $('#quiz'); if (!form) return;
    const TAGS = {
      'dobra-dusza': [['dla-siebie'], ['kwiatowe', 'drzewne']],
      'dobra-milosc': [['we-dwoje'], ['kwiatowe', 'owocowe']],
      'dobre-sny': [['sen', 'dla-siebie'], ['kwiatowe', 'drzewne']],
      'dobry-czas': [['bliscy'], ['drzewne', 'owocowe']],
      'gozdziki-i-tonka': [['zima', 'bliscy'], ['korzenne', 'owocowe']],
      'klementynka-i-smietanka': [['zima', 'dla-siebie'], ['owocowe', 'korzenne']],
      'zurawina-i-szalwia': [['zima', 'bliscy'], ['owocowe', 'drzewne']]
    };
    const out = $('#quiz-result');
    const run = (animate) => {
      const m = (form.querySelector('[name=chwila]:checked') || {}).value; const n = (form.querySelector('[name=nuty]:checked') || {}).value;
      let best = null; let bs = -1;
      Object.keys(TAGS).forEach((id) => { const p = D.byId(id); const [mm, nn] = TAGS[id]; let s = (mm.includes(m) ? 2 : 0) + (nn.includes(n) ? 1 : 0) + (p.inStock ? 0.2 : 0) + (mm[0] === m ? 0.3 : 0); if (s > bs) { bs = s; best = p; } });
      const v = firstVariant(best);
      const paint = () => {
        out.innerHTML = `<div class="qresult__img"><img src="${D.img(best.imgs[2] || best.imgs[1] || best.imgs[0])}" alt="${esc(best.title)}"></div>
<div class="qresult__body"><span class="match">Twój zapach</span><h3>${esc(best.name)}</h3><p class="muted">${esc(best.lead)}</p>
<dl class="spec" style="grid-template-columns:auto 1fr;font-size:.875rem"><dt>Głowa</dt><dd>${esc(best.notes.g)}</dd><dt>Serce</dt><dd>${esc(best.notes.s)}</dd><dt>Baza</dt><dd>${esc(best.notes.b)}</dd></dl>
<div class="actions"><button class="btn" type="button" data-quick="${best.id}">Do koszyka · ${zl(v.price)}</button><a class="link" href="${link(best)}">Poznaj świecę ${I.arrow}</a></div></div>`;
        out.classList.remove('swap');
      };
      if (animate && !reduced()) { out.classList.add('swap'); setTimeout(paint, 220); } else paint();
    };
    form.addEventListener('change', () => run(true)); run(false);
  }

  function initChapters() {
    const box = $('[data-chapters]'); if (!box) return;
    const imgs = $$('.chapters__img', box); const n = imgs.length; box.style.setProperty('--n', n);
    const data = JSON.parse($('script[type="application/json"]', box).textContent);
    const panel = $('.chapters__panel', box); const dots = $('.chapters__dots', box);
    dots.innerHTML = data.map(() => '<i><b></b></i>').join('');
    const bars = $$('b', dots);
    const still = () => reduced() || window.innerWidth < 640 || window.innerHeight < 560;
    let active = -1;
    const show = (i) => { if (i === active) return; active = i; const c = data[i]; panel.innerHTML = `<span class="no">${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</span><h3>${esc(c.t)}</h3><p>${esc(c.p)}</p>`; panel.appendChild(dots); };
    const tick = () => {
      if (box.classList.contains('chapters--still')) return;
      const track = $('.chapters__track', box); const r = track.getBoundingClientRect(); const range = r.height - window.innerHeight * 0.85;
      const p = Math.max(0, Math.min(0.999, -r.top / Math.max(1, range))); const s = p * n;
      imgs.forEach((im, i) => { if (!i) return; const t = Math.max(0, Math.min(1, (s - (i - 0.35)) / 0.35)); im.style.clipPath = `inset(${(1 - t) * 100}% 0 0 0)`; });
      bars.forEach((b, j) => { b.style.transform = `scaleX(${Math.max(0, Math.min(1, s - j))})`; });
      show(Math.min(n - 1, Math.floor(s)));
    };
    const mode = () => { box.classList.toggle('chapters--still', still()); active = -1; tick(); };
    window.addEventListener('scroll', tick, { passive: true }); window.addEventListener('resize', mode); mode();
  }

  /* Świeca w częściach: klatki wideo (data-frames, data-count) rysowane na canvasie, sterowane przewijaniem.
     Przewijanie jest podzielone na takty: wstęp (złożona świeca w przybliżeniu, tekst odpływa, zakrętka się unosi),
     potem dla każdej części z listy po kolei przejazd wideo do klatki, w której ta część jest już osobno (FR),
     i postój, w którym wideo ledwo się porusza, a wchodzi opis tej części. Na końcu krótki postój na gotowym widoku.
     Dzięki temu opisy idą ściśle w kolejności listy 01→07, choć w wideo zapach (03) wyłania się dopiero po wosku,
     etykiecie i słoiku: wideo po prostu dojeżdża do niego w takcie 03, a 04–06 dostają swoje takty później.
     Wejście opisów jest czasowe, a przewijanie mówi tylko, ile opisów ma być widać. Kolejka kroków (tytuł, opis,
     tytuł, opis…) nigdy nie przeskakuje kroku, więc późniejszy opis nie pojawi się przed pełnym wejściem
     wcześniejszego, także przy szybkim przewijaniu (wtedy kroki idą szybciej). Cofanie zdejmuje je od końca.
     Klatki ładują się, gdy sekcja jest blisko. */
  function initExplode() {
    const box = $('[data-explode]'); if (!box) return;
    const track = $('.xv__track', box); const stage = $('.xv__stage', box); const cv = $('.xv__media', box);
    const ctx = cv.getContext('2d'); const hint = $('.xv__hint', box); const intro = $('.xv__intro', box); const items = $$('.xv__item', box);
    const N = +box.dataset.count; const src = (i) => `${box.dataset.frames}f-${String(i).padStart(3, '0')}.webp`;
    const clamp = (v) => Math.max(0, Math.min(1, v));
    /* Tor każdej części w wideo: [klatka, środek części jako ułamek wysokości klatki] (zmierzone na klatkach 45–120),
       r = pół szerokości części jako ułamek szerokości klatki, at = klatka, od której część jest wyraźnie osobno. */
    const TRACK = {
      lid: { at: 42, r: 0.174, y: [[42, 0.31], [45, 0.298], [60, 0.223], [80, 0.146], [100, 0.092], [120, 0.073]] },
      wick: { at: 50, r: 0.033, y: [[50, 0.36], [60, 0.327], [80, 0.241], [100, 0.191], [120, 0.172]] },
      drops: { at: 76, r: 0.089, y: [[76, 0.31], [80, 0.298], [100, 0.258], [120, 0.242]] },
      wax: { at: 52, r: 0.15, y: [[45, 0.45], [60, 0.42], [80, 0.392], [100, 0.361], [120, 0.353]] },
      label: { at: 56, r: 0.174, y: [[45, 0.57], [60, 0.566], [80, 0.56], [100, 0.543], [120, 0.534]] },
      jar: { at: 66, r: 0.167, y: [[45, 0.71], [60, 0.735], [80, 0.758], [100, 0.763], [120, 0.761]] },
      sticker: { at: 94, r: 0.1, y: [[80, 0.875], [100, 0.916], [120, 0.925]] }
    };
    const order = items.map((it) => it.dataset.for);

    /* Takty. Waga = udział w długości przewijania. FR = klatka, w której zaczyna się postój danej części:
       co najmniej 2 klatki po jej wyłonieniu (at) i co najmniej GAP klatek po poprzedniej. Wynik: 44, 52, 78, 86, 94, 102, 110.
       W postoju wideo pełznie o CREEP klatek (żyje, ale nie ucieka), przejazdy mają wagę zależną od liczby klatek. */
    const INTRO = 1.4; const HOLD = 1; const OUTRO = 0.8; const GAP = 8; const CREEP = 4;
    const move = (d) => 0.16 + 0.028 * d;
    const easeOut = (u) => 1 - Math.pow(1 - u, 1.7); /* wstęp: wideo zaczyna się bardzo powoli, więc tu ruszamy szybciej */
    const easeInOut = (u) => 0.5 - Math.cos(Math.PI * u) / 2; /* przejazd: łagodnie rusza z postoju i łagodnie do niego dojeżdża */
    const linear = (u) => u;
    const FR = {}; order.reduce((prev, k) => (FR[k] = Math.max(TRACK[k].at + 2, prev + GAP)), -Infinity);
    const SEG = [{ w: INTRO, a: 0, b: FR[order[0]], e: easeOut }];
    let end = 0;
    order.forEach((k, i) => {
      if (i) SEG.push({ w: move(FR[k] - end), a: end, b: FR[k], e: easeInOut });
      SEG.push({ w: HOLD, a: FR[k], b: FR[k] + CREEP, e: linear, beat: i });
      end = FR[k] + CREEP;
    });
    SEG.push({ w: move(N - 1 - end), a: end, b: N - 1, e: easeInOut }, { w: OUTRO, a: N - 1, b: N - 1, e: linear });
    const W = SEG.reduce((s, g) => s + g.w, 0); let acc = 0;
    SEG.forEach((g) => { g.p0 = acc / W; acc += g.w; g.p1 = acc / W; });
    /* Opis wchodzi chwilę po tym, jak wideo dojedzie do części (8% postoju), a przy cofaniu schodzi wcześniej (przy 40%),
       żeby zdążył zniknąć, zanim wideo ruszy wstecz i część schowa się z powrotem. */
    const HOLDS = SEG.filter((g) => g.beat !== undefined);
    const BEAT = HOLDS.map((g) => g.p0 + (g.p1 - g.p0) * 0.08); const BACK = HOLDS.map((g) => g.p0 + (g.p1 - g.p0) * 0.4);
    const INTRO_END = SEG[0].p1; const ZOOM_END = SEG[1].p1; /* przybliżenie znika do końca postoju zakrętki */
    const frameAt = (p) => { const g = SEG.find((s) => p <= s.p1) || SEG[SEG.length - 1]; return g.a + (g.b - g.a) * g.e(clamp((p - g.p0) / (g.p1 - g.p0))); };

    const frames = new Array(N); let want = 0; let drawn = -1;
    /* Na starcie złożona świeca (w klatce 0 zajmuje 0,36–0,67 wysokości) ma stać pod tekstem i zmieścić się w scenie.
       Z0 = przybliżenie na starcie, ZY = przesunięcie w dół (px); oba maleją do zera do ZOOM_END. */
    const C0 = 0.36; const C1 = 0.67; const O = 0.515; let Z0 = 1.7; let ZY = 0;
    const fit = () => {
      const H = cv.offsetHeight; const S = stage.offsetHeight; const top = (S - H) / 2;
      const below = intro.offsetTop + intro.offsetHeight + Math.max(16, S * 0.03); const room = S - 12 - below;
      Z0 = Math.max(1, Math.min(1.7, room / (H * (C1 - C0))));
      ZY = Math.max(0, below - (top + H * (O + (C0 - O) * Z0)));
    };
    const ready = (im) => im && im.complete && im.naturalWidth > 0;
    const draw = (i) => {
      let j = i; while (j > 0 && !ready(frames[j])) j--;
      if (!ready(frames[j]) || j === drawn) return;
      ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(frames[j], 0, 0, cv.width, cv.height); drawn = j;
    };
    const load = (i) => {
      if (frames[i]) return;
      const im = new Image(); im.decoding = 'async';
      im.onload = () => { if (i <= want && i > drawn) draw(want); };
      im.src = src(i); frames[i] = im;
    };
    let started = false;
    const start = (all) => {
      load(0); load(N - 1); if (!all || started) return; started = true;
      [16, 8, 4, 2, 1].forEach((s) => { for (let i = 0; i < N; i += s) load(i); }); /* najpierw co 16. klatka, potem gęściej */
    };

    /* Kolejka wejść: krok 2i+1 = tytuł części i (kropka, linia od części, numer i nazwa), krok 2i+2 = jej opis.
       Czasy kroków (ms) odpowiadają przejściom w CSS. Przy zaległości większej niż jeden opis kroki i przejścia
       przyspieszają (--xk). Zmiana kierunku działa od razu: przerwane wejście po prostu się cofa. */
    const DUR = { title: 700, desc: 460, titleOut: 300, descOut: 180 };
    let shown = 0; let target = 0; let busy = 0; let dir = 0; let timer = 0; let wait = false;
    const paint = () => items.forEach((it, i) => { it.classList.toggle('is-on', shown > 2 * i); it.classList.toggle('is-full', shown > 2 * i + 1); });
    const pump = () => {
      clearTimeout(timer); timer = 0;
      if (shown === target || wait) return; /* dir zostaje: następny krok w tę samą stronę i tak odczeka do końca bieżącego */
      const d = target > shown ? 1 : -1; const now = performance.now();
      if (d === dir && now < busy) { timer = setTimeout(pump, busy - now); return; }
      const lag = Math.abs(target - shown); const xk = lag > 6 ? 0.3 : lag > 2 ? 0.45 : 1; box.style.setProperty('--xk', xk);
      shown += d; dir = d; paint();
      const desc = d > 0 ? shown % 2 === 0 : shown % 2 === 1;
      const ms = (desc && box.classList.contains('xv--compact') ? 0 : DUR[(desc ? 'desc' : 'title') + (d > 0 ? '' : 'Out')]) * xk;
      if (!ms) { busy = now; pump(); return; }
      /* czas kroku liczymy od klatki, w której przejście naprawdę rusza (przy przyciętym wątku bywa to później) */
      wait = true; requestAnimationFrame(() => { wait = false; busy = performance.now() + ms; pump(); });
    };

    const lerp = (kf, f) => { let i = 0; while (i < kf.length - 2 && f > kf[i + 1][0]) i++; const [f0, y0] = kf[i]; const [f1, y1] = kf[i + 1]; return y0 + (y1 - y0) * clamp((f - f0) / (f1 - f0)); };
    let lastP = 0; let back = false;
    const render = (p, tour) => {
      const fr = tour ? frameAt(p) : N - 1; want = Math.round(fr); draw(want);
      const k = tour ? Math.pow(1 - clamp(p / ZOOM_END), 1.6) : 0; const z = 1 + (Z0 - 1) * k; const zy = ZY * k;
      cv.style.setProperty('--z', z.toFixed(4)); cv.style.setProperty('--zy', zy.toFixed(1) + 'px');
      const q = tour ? clamp(p / (INTRO_END * 0.55)) : 0; intro.style.opacity = (1 - q).toFixed(3); intro.style.transform = q ? `translateY(${(-48 * q).toFixed(1)}px)` : '';
      if (hint) hint.style.opacity = 1 - clamp(p / 0.04);
      /* linia opisu jedzie za swoją częścią (tor z TRACK, przeliczony przez przybliżenie) */
      const H = cv.offsetHeight || 1;
      items.forEach((it) => {
        const tr = TRACK[it.dataset.for]; if (!tr) return;
        it.style.setProperty('--y', (O + (lerp(tr.y, fr) - O) * z + zy / H).toFixed(4));
        it.style.setProperty('--reach', (tr.r * z).toFixed(4));
      });
      /* ile opisów ma być widać: tyle, ile taktów już się zaczęło, i nigdy opis części, której nie ma jeszcze osobno
         w klatce (z zapasem 1,5 klatki). Gdy szybkie cofanie wyprzedzi kolejkę, takie opisy (także te w trakcie
         znikania) gasną od razu: is-cut wyłącza im przejścia. */
      let sep = 0; while (sep < order.length && fr >= TRACK[order[sep]].at + 1.5) sep++;
      items.forEach((it, i) => it.classList.toggle('is-cut', tour && i >= sep));
      if (p !== lastP) { back = p < lastP; lastP = p; }
      const beats = tour ? Math.min(sep, (back ? BACK : BEAT).filter((b) => p >= b).length) : order.length;
      if (shown > sep * 2) { shown = sep * 2; paint(); busy = 0; }
      box.xv = { p, f: fr, z, zy, shown, target: beats * 2, beats: BEAT }; /* stan do diagnostyki i testów */
      if (beats * 2 !== target || (shown !== target && !timer)) { target = beats * 2; pump(); }
    };
    let raf = 0;
    const tick = () => {
      raf = 0; if (box.classList.contains('xv--still')) return;
      const r = track.getBoundingClientRect(); const top = parseFloat(getComputedStyle(stage).top) || 0;
      render(clamp((top - r.top) / Math.max(1, r.height - stage.offsetHeight)), true);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const mode = () => {
      const still = reduced() || window.innerHeight < 560;
      box.classList.toggle('xv--still', still); box.classList.toggle('xv--compact', !still && window.innerWidth < 960);
      drawn = -1;
      if (still) { start(false); clearTimeout(timer); timer = 0; render(1, false); shown = target; paint(); } else { fit(); tick(); }
    };
    new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) start(!box.classList.contains('xv--still')); }, { rootMargin: '150% 0px' }).observe(box);
    window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', mode); mode();
    if (document.fonts) document.fonts.ready.then(mode);
  }

  /* ========== SKLEP ========== */
  if (page === 'sklep') {
    const F = [['', 'Wszystko'], ['swiece', 'Świece sojowe'], ['zima', 'Edycja zimowa'], ['tabliczki', 'Tabliczki zapachowe'], ['kartki', 'Kartki Dobre Słowo'], ['zestawy', 'Zestawy z motylem'], ['zestawy-swiec', 'Zestawy świec'], ['bon', 'Bon podarunkowy'], ['dodatki', 'Dodatki']];
    const INTRO = {
      '': ['Sklep', 'Wszystko, co powstaje w mojej pracowni: świece sojowe, tabliczki zapachowe, kartki Dobre Słowo i zestawy gotowe do wręczenia.'],
      swiece: ['Świece sojowe', 'Ręcznie rozlewane z naturalnego wosku sojowego, z bawełnianym knotem, w szklanych słoikach z aluminiową zakrętką. 180 ml za 70 zł, 250 ml za 90 zł.'],
      zima: ['Edycja zimowa', 'Trzy zapachy na zimowe wieczory i Święta. Tylko w pojemności 180 ml i tylko w tym sezonie.'],
      tabliczki: ['Tabliczki zapachowe', 'Perfumy dla domu z wosku sojowego, ozdobione suszonymi kwiatami z polskiej uprawy. Do szafy, szuflady albo na wieszak.'],
      kartki: ['Kartki Dobre Słowo', 'Autorskie kartki na fakturowanym papierze z domieszką włókien lnu, każda w kopercie w kolorze jasnego ecru.'],
      zestawy: ['Zestawy z motylem', 'Cztery zestawy nazwane imionami polskich motyli. Zapachy i kartkę wybierasz Ty, a ja pakuję wszystko w kartonik z bibułą.'],
      'zestawy-swiec': ['Zestawy świec', 'Dwie, trzy albo cztery świece 180 ml w dowolnym połączeniu zapachów.'],
      bon: ['Bon podarunkowy', 'Nie wiesz, który zapach wybrać? Wybierz kwotę od 100 do 1000 zł.'],
      dodatki: ['Dodatki', 'Drobiazgi przydatne przy zapalaniu świec.']
    };
    const k = params.get('k') || ''; const [h, l] = INTRO[k] || INTRO[''];
    $('#shop-title').textContent = h; $('#shop-lead').textContent = l; document.title = h + ' · Pracownia DOBRO.';
    $('#shop-crumb').textContent = h;
    $('#filters').innerHTML = F.map(([key, t]) => `<a href="sklep.html${key ? '?k=' + key : ''}"${key === k ? ' aria-current="true"' : ''}>${t}</a>`).join('');
    const sortSel = $('#sort');
    const draw = () => {
      let list = D.products.filter((p) => !k || p.cat.includes(k));
      const s = sortSel.value;
      if (s === 'asc') list = list.slice().sort((a, b) => a.from - b.from);
      if (s === 'desc') list = list.slice().sort((a, b) => b.from - a.from);
      if (s === 'az') list = list.slice().sort((a, b) => a.title.localeCompare(b.title, 'pl'));
      list = list.slice().sort((a, b) => (b.inStock ? 1 : 0) - (a.inStock ? 1 : 0));
      const n = list.length; const n10 = n % 10; const n100 = n % 100;
      $('#shop-count').textContent = n + ' ' + (n === 1 ? 'produkt' : n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14) ? 'produkty' : 'produktów');
      $('#shop-grid').innerHTML = list.length ? list.map(card).join('') : '<p class="empty">Brak produktów w tej kategorii.</p>';
    };
    sortSel.addEventListener('change', draw); draw();
  }

  /* ========== KARTA PRODUKTU ========== */
  if (page === 'produkt') {
    const p = D.byId(params.get('p')) || D.byId('dobry-czas');
    if (p.type === 'bon') location.replace('bon.html');
    if (p.type === 'zestaw' || p.type === 'zestaw-swiec') location.replace('zestawy.html#' + p.id);
    document.title = p.title + ' · Pracownia DOBRO.';
    let metaD = document.querySelector('meta[name="description"]');
    if (!metaD) { metaD = document.createElement('meta'); metaD.name = 'description'; document.head.appendChild(metaD); }
    metaD.setAttribute('content', p.title + '. ' + p.lead);
    const isCandle = p.type === 'swieca';
    const catLink = p.family === 'zima' ? ['sklep.html?k=zima', 'Edycja zimowa'] : isCandle ? ['sklep.html?k=swiece', 'Świece sojowe'] : p.type === 'tabliczka' ? ['sklep.html?k=tabliczki', 'Tabliczki zapachowe'] : p.type === 'kartka' ? ['sklep.html?k=kartki', 'Kartki Dobre Słowo'] : ['sklep.html?k=dodatki', 'Dodatki'];
    const v0 = firstVariant(p);
    const sizes = p.variants.length > 1 ? `<div class="opt"><h2 id="size-h">Pojemność</h2><div class="sizes" role="radiogroup" aria-labelledby="size-h">${p.variants.map((v) => `<label class="size"><input type="radio" name="size" value="${v.id}"${v.id === v0.id ? ' checked' : ''}${v.stock === 'brak' ? ' disabled' : ''}><span><b>${v.label}</b><small>${zl(v.price)} · ${v.stock === 'brak' ? 'chwilowo brak' : v.stock === 'ostatnie' ? 'ostatnie sztuki' : 'dostępna'}</small></span></label>`).join('')}</div></div>` : '';
    const cards = D.products.filter((x) => x.type === 'kartka');
    const extras = isCandle ? `<div class="opts"><label class="check"><input type="checkbox" id="wrap"> Zapakuj na prezent <small>+ ${zl(D.wrapPrice)}</small></label>
  <div class="select-row"><label class="sr" for="addcard">Dołącz kartkę</label><select class="field" id="addcard"><option value="">Bez kartki</option>${cards.map((c) => `<option value="${c.id}">Kartka „${esc(c.name)}”, + ${zl(c.from)}</option>`).join('')}</select></div></div>` : '';
    const stockLine = (v) => v.stock === 'brak' ? '<span class="stock out"><i></i>Chwilowo brak</span>' : v.stock === 'ostatnie' ? '<span class="stock low"><i></i>Ostatnie sztuki</span>' : '<span class="stock"><i></i>Dostępna, wysyłka w 1–3 dni robocze</span>';
    $('#pdp').innerHTML = `<nav class="crumbs" aria-label="Ścieżka"><a href="index.html">Strona główna</a><span aria-hidden="true">/</span><a href="${catLink[0]}">${catLink[1]}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span></nav>
<div class="pdp">
  <div class="gallery${p.imgs.length < 2 ? ' gallery--single' : ''}"><div class="gallery__thumbs">${p.imgs.map((im, i) => `<button type="button" data-img="${i}" aria-label="Zdjęcie ${i + 1}"${i ? '' : ' aria-current="true"'}><img src="${D.img(im)}" alt="" loading="lazy"></button>`).join('')}</div>
  <div class="gallery__main"><img id="main-img" src="${D.img(p.imgs[0], 'l')}" alt="${esc(p.title)}">${tagOf(p)}</div></div>
  <div class="buy" id="buy">
    <div><h1>${esc(p.name)}</h1><p class="mood" style="margin-top:12px">${esc(p.mood)}</p>${p.family === 'dobre' ? `<p class="fam">Rodzina Dobrych · ${p.no}</p>` : ''}</div>
    <p class="muted">${esc(p.lead)}</p>
    <div class="price-row"><span class="price" id="price">${zl(v0.price)}</span><span id="stock">${stockLine(v0)}</span></div>
    ${sizes}${extras}
    <div class="buyrow"><div class="qty" role="group" aria-label="Ilość"><button type="button" data-q="-1" aria-label="Mniej">−</button><input id="qty" type="text" inputmode="numeric" value="1" aria-label="Ilość"><button type="button" data-q="1" aria-label="Więcej">+</button></div>
    <button class="btn btn--block" type="button" id="add"${p.inStock ? '' : ' disabled'}>${p.inStock ? 'Dodaj do koszyka' : 'Chwilowo niedostępna'}</button></div>
    <div class="perks"><div>${I.truck}<span>Darmowa dostawa od 250 zł. Paczkomat InPost ${zl(D.shipping.paczkomat)}, kurier ${zl(D.shipping.kurier)}.</span></div><div>${I.clock}<span>Na Święta zamów do <span class="tbc" title="Termin do potwierdzenia">${D.deadline}</span>, a zdążę przed Wigilią.</span></div>${isCandle ? `<div>${I.hand}<span>Rozlewana ręcznie w mojej pracowni na Mazowszu.</span></div>` : ''}</div>
  </div>
</div>`;
    const priceEl = $('#price'); const stockEl = $('#stock');
    const selVariant = () => { const r = $('input[name=size]:checked'); return r ? p.variants.find((v) => v.id === r.value) : v0; };
    const upd = () => { const v = selVariant(); const w = $('#wrap') && $('#wrap').checked ? D.wrapPrice : 0; priceEl.textContent = zl(v.price + w); stockEl.innerHTML = stockLine(v); $('#mbar-price') && ($('#mbar-price').textContent = zl(v.price + w)); };
    $$('input[name=size]').forEach((r) => r.addEventListener('change', upd)); $('#wrap') && $('#wrap').addEventListener('change', upd);
    $$('[data-q]').forEach((b) => b.addEventListener('click', () => { const q = $('#qty'); q.value = Math.max(1, Math.min(20, (parseInt(q.value, 10) || 1) + Number(b.dataset.q))); }));
    $$('.gallery__thumbs button').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.img); const m = $('#main-img'); m.style.opacity = '.2';
      setTimeout(() => { m.src = D.img(p.imgs[i], 'l'); m.onload = () => (m.style.opacity = '1'); }, reduced() ? 0 : 160);
      $$('.gallery__thumbs button').forEach((x) => x.setAttribute('aria-current', String(x === b)));
    }));
    const doAdd = () => {
      const v = selVariant(); const wrap = $('#wrap') && $('#wrap').checked; const qn = Math.max(1, parseInt($('#qty').value, 10) || 1);
      addToCart({ id: p.id, v: v.id, title: p.title, label: p.variants.length > 1 ? v.label : '', price: v.price + (wrap ? D.wrapPrice : 0), wrap, qty: qn, img: p.imgs[0] }, false);
      const c = $('#addcard') && $('#addcard').value; if (c) { const cp = D.byId(c); addToCart({ id: cp.id, v: 'std', title: cp.title, label: '', price: cp.from, qty: 1, img: cp.imgs[0] }, false); }
      openCart();
    };
    $('#add').addEventListener('click', doAdd);

    // Piramida, opis, szczegóły, polecane
    const pyr = p.notes ? `<section class="sec g-jkrem" aria-labelledby="pyr-h"><div class="wrap pyramid"><div><h2 id="pyr-h">Nuty zapachowe</h2><p class="lead" style="margin-top:18px">${esc(p.desc ? p.desc[0] : p.lead)}</p></div>
<div class="tiers"><div class="tier"><span>Nuty głowy</span><b>${esc(p.notes.g)}</b><small>${isCandle ? 'Czujesz je pierwsze, zaraz po zapaleniu' : 'Czujesz je pierwsze'}</small></div><div class="tier"><span>Nuty serca</span><b>${esc(p.notes.s)}</b><small>Charakter zapachu</small></div><div class="tier"><span>Nuty bazy</span><b>${esc(p.notes.b)}</b><small>Zostają najdłużej</small></div></div></div></section>` : '';
    const specs = isCandle ? `<dl class="spec"><dt>Wosk</dt><dd>naturalny wosk sojowy</dd><dt>Knot</dt><dd>bawełniany</dd><dt>Naczynie</dt><dd>szklany słoik z aluminiową zakrętką</dd><dt>Pojemność</dt><dd>${p.variants.map((v) => v.label).join(' lub ')}</dd><dt>Czas palenia</dt><dd><span class="todo">do uzupełnienia</span></dd><dt>Etykieta</dt><dd>papier, często z odpadów rolniczych</dd><dt>Wykonanie</dt><dd>ręcznie, w małych partiach</dd></dl>`
      : p.type === 'tabliczka' ? `<dl class="spec"><dt>Skład</dt><dd>wosk sojowy, kompozycje zapachowe, suszone polskie kwiaty</dd><dt>Dekoracja</dt><dd>suszony kwiat kocanki z polskiej uprawy</dd><dt>Zawieszka</dt><dd>wstążka do powieszenia</dd><dt>Ważne</dt><dd>nie kładź tabliczki bezpośrednio na ubraniach, bo może je ubrudzić</dd></dl><p>Pomysł zaczerpnęłam z florenckich domów, gdzie już w XIII wieku z ziół, kwiatów i olejków powstawały pachnące tabliczki, perfumy dla domu.</p>`
      : p.type === 'kartka' ? `<dl class="spec"><dt>Papier</dt><dd>fakturowany, z domieszką włókien lnu</dd><dt>Koperta</dt><dd>w kolorze jasnego ecru</dd><dt>Projekt</dt><dd>autorski, każdą kartkę rysuję sama</dd><dt>Rewers</dt><dd>miejsce na Twoje dobre słowa</dd></dl>`
      : `<dl class="spec"><dt>W buteleczce</dt><dd>40 długich zapałek</dd></dl>`;
    const safety = isCandle ? `<div class="safety">
  <div>${I.eye}<span>Nie zostawiaj palącej się świecy bez dozoru.</span></div><div>${I.child}<span>Trzymaj z dala od dzieci i zwierząt.</span></div><div>${I.gap}<span>Zachowaj min. 10 cm odstępu między palącymi się świecami.</span></div><div>${I.flame}<span>Nie stawiaj świecy na łatwopalnych przedmiotach ani obok nich.</span></div><div>${I.wind}<span>Nie stawiaj w przeciągu ani przy źródłach ciepła.</span></div><div>${I.scissors}<span>Przed zapaleniem skróć knot do ok. 0,5 cm.</span></div></div>
  <p><b>Alergeny i oznaczenia z etykiety ostrzegawczej:</b> <span class="todo">do uzupełnienia dla tego zapachu</span></p>` : p.type === 'tabliczka' ? '<p>Nie kładź tabliczki bezpośrednio na ubraniach. Przechowuj poza zasięgiem dzieci i zwierząt.</p><p><b>Alergeny i oznaczenia z etykiety:</b> <span class="todo">do uzupełnienia</span></p>' : p.type === 'dodatek' ? '<p>Zapałki są łatwopalne. Przechowuj je w suchym miejscu, z dala od dzieci i źródeł ognia.</p>' : '<p>Produkt nie wymaga szczególnych ostrzeżeń.</p>';
    const related = D.products.filter((x) => x.id !== p.id && x.inStock && (x.family && x.family === p.family || x.type === p.type)).slice(0, 3).concat(D.products.filter((x) => x.type === (isCandle ? 'tabliczka' : 'swieca') && x.inStock).slice(0, 1));
    $('#pdp-more').innerHTML = pyr + `<section class="sec" aria-labelledby="det-h"><div class="wrap split" style="align-items:start">
  <div class="story"><h2 id="det-h" style="font-size:var(--fs-h2)">${esc(p.mood)}</h2>${(p.desc || [p.lead]).map((t, i) => `<p class="${i ? '' : 'lead'}" style="margin-top:18px">${esc(t)}</p>`).join('')}${isCandle ? '<p class="sign">Ania</p>' : ''}</div>
  <div class="acc">
    <details open><summary>Skład i parametry</summary><div class="acc__body">${specs}</div></details>
    ${isCandle ? `<details><summary>Jak palić świecę</summary><div class="acc__body"><ul><li>Przy pierwszym paleniu pozwól woskowi roztopić się aż do krawędzi szkła.</li><li>Przed każdym zapaleniem skróć knot do ok. 0,5 cm.</li><li>Oczyszczaj wosk z resztek zapałek.</li><li>Nie zapalaj świecy, gdy zostanie mniej niż 10 mm wosku.</li></ul><a class="link" href="jak-palic.html">Cały poradnik ${I.arrow}</a></div></details>` : ''}
    <details><summary>Bezpieczeństwo i producent</summary><div class="acc__body">${safety}<p><b>Producent:</b> Pracownia DOBRO., ${D.contact.email}, adres pocztowy <span class="todo">do uzupełnienia</span></p></div></details>
    <details id="dostawa"><summary>Dostawa i zwroty</summary><div class="acc__body"><ul><li>Wysyłka w 1–3 dni robocze.</li><li>Paczkomat InPost ${zl(D.shipping.paczkomat)}, kurier InPost ${zl(D.shipping.kurier)}.</li><li>Darmowa dostawa od 250 zł.</li><li>Masz 14 dni na odstąpienie od umowy. Szczegóły w <a href="${D.legal.regulamin}" target="_blank" rel="noopener">regulaminie</a>.</li></ul></div></details>
  </div></div></section>
<section class="sec g-jkrem" aria-labelledby="rel-h"><div class="wrap"><div class="sec-head"><h2 id="rel-h">Dobierz coś jeszcze</h2><p>Do darmowej dostawy od 250 zł często brakuje tylko tabliczki albo kartki.</p></div><div class="grid">${related.map(card).join('')}</div></div></section>
<div class="mbar" id="mbar"><img src="${D.img(p.imgs[0])}" alt="" width="44" height="56" style="width:44px;height:56px;object-fit:cover;border-radius:4px"><div><b>${esc(p.name)}</b><span class="price" id="mbar-price">${zl(v0.price)}</span></div><button class="btn" type="button" id="mbar-add"${p.inStock ? '' : ' disabled'}>Do koszyka</button></div>`;
    $('#mbar-add').addEventListener('click', doAdd);
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => $('#mbar').classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe($('#add'));
  }

  /* ========== ZESTAWY ========== */
  if (page === 'zestawy') {
    const candles = D.products.filter((x) => x.type === 'swieca');
    const tabs = D.products.filter((x) => x.type === 'tabliczka'); const cardsL = D.products.filter((x) => x.type === 'kartka');
    const opt = (list, small) => list.map((x) => { const v = x.variants.find((y) => y.id === '180') || x.variants[0]; const out = v.stock === 'brak'; return `<option value="${esc(x.name)}"${out ? ' disabled' : ''}>${esc(small ? x.name : x.name)}${out ? ' (chwilowo brak)' : ''}</option>`; }).join('');
    const selFor = (k) => k === 'swieca' ? opt(candles) : k === 'tabliczka' ? opt(tabs) : k === 'kartka' ? opt(cardsL) : `<optgroup label="Kartki">${opt(cardsL)}</optgroup><optgroup label="Tabliczki">${opt(tabs)}</optgroup>`;
    const sets = D.products.filter((x) => x.type === 'zestaw' || x.type === 'zestaw-swiec');
    const html = (list) => list.map((s) => `<article class="set" id="${s.id}" aria-labelledby="${s.id}-h">
  <div class="set__photo"><img src="${D.img(s.imgs[0], 'l')}" alt="${esc(s.title)}" loading="lazy"></div>
  <div><h2 id="${s.id}-h">${esc(s.name)}</h2>${s.latin ? `<p class="latin">${esc(s.latin)}</p>` : ''}
    <p class="about">${esc(s.butterfly || s.lead)}</p>
    <ul class="ticks">${s.contains.map((c) => `<li>${I.check}<span>${esc(c)}</span></li>`).join('')}${s.type === 'zestaw' ? `<li>${I.gift}<span>kartonik z naturalnym papierowym wypełnieniem i prezentową bibułą</span></li>` : ''}</ul>
    <form class="slots" data-set="${s.id}" aria-label="Skomponuj zestaw ${esc(s.name)}">${s.slots.map((sl, i) => `<div class="slot"><label for="${s.id}-${i}">${esc(sl.label)}</label><select class="field" id="${s.id}-${i}" data-label="${esc(sl.label)}">${selFor(sl.k)}</select></div>`).join('')}
    <div class="set__buy"><span class="price">${zl(s.from)}</span><button class="btn" type="submit">Dodaj zestaw do koszyka</button>${s.id === 'zestaw-4-swiece' ? '<span class="muted" style="font-size:.875rem">Przy tym zestawie dostawa jest darmowa.</span>' : ''}</div></form>
  </div></article>`).join('');
    $('#sets-motyl').innerHTML = html(sets.filter((x) => x.type === 'zestaw'));
    $('#sets-swiece').innerHTML = html(sets.filter((x) => x.type === 'zestaw-swiec'));
    $$('form[data-set]').forEach((f) => {
      $$('select', f).forEach((s) => { const o = $$('option', s).find((x) => !x.disabled); if (o) s.value = o.value; });
      f.addEventListener('submit', (e) => {
        e.preventDefault(); const s = D.byId(f.dataset.set);
        const conf = $$('select', f).map((x) => x.value).join(', ');
        addToCart({ id: s.id, v: 'std', title: s.title, label: '', conf, price: s.from, qty: 1, img: s.imgs[0] });
      });
    });
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }), 120); }
  }

  /* ========== BON ========== */
  if (page === 'bon') {
    const p = D.byId('bon-podarunkowy');
    $('#amounts').innerHTML = p.amounts.map((a, i) => `<label class="chip"><input type="radio" name="kwota" value="${a}"${a === 200 ? ' checked' : ''}><span>${zl(a)}</span></label>`).join('');
    const f = $('#bon-form');
    const upd = () => {
      const a = Number(f.kwota.value); const to = f.dla.value.trim(); const from = f.od.value.trim(); const msg = f.zyczenia.value.trim();
      $('#v-amount').textContent = zl(a); $('#v-to').textContent = to ? 'Dla ' + to + (from ? ', od ' + from : '') : 'Dla kogoś bliskiego';
      $('#v-msg').textContent = msg || 'Na zapach, który wybierzesz.'; $('#bon-price').textContent = zl(a);
      $('#msg-count').textContent = msg.length + '/160';
    };
    f.addEventListener('input', upd); f.addEventListener('change', upd); upd();
    f.addEventListener('submit', (e) => {
      e.preventDefault(); const a = Number(f.kwota.value); const forma = f.forma.value;
      addToCart({ id: p.id, v: String(a), title: 'Bon podarunkowy ' + zl(a), label: forma === 'pdf' ? 'e-mail (PDF)' : 'w kopercie', price: a, qty: 1, img: p.imgs[0], extra: { to: f.dla.value.trim(), from: f.od.value.trim(), msg: f.zyczenia.value.trim(), forma } });
    });
  }

  /* ========== KOSZYK (strona) ========== */
  function shippingCost(method) { return subtotal() >= D.shipping.free ? 0 : D.shipping[method] || 0; }
  function renderCartPage() {
    const box = $('#cart-page'); if (!box) return;
    if (!cart.length) { box.innerHTML = `<div class="cart-empty" style="padding:80px 0">${BUTTERFLY}<h2 class="serif" style="font-size:2rem">Koszyk czeka na dobro</h2><p class="muted">Zajrzyj do świec albo zestawów z motylem.</p><a class="btn" href="sklep.html">Przejdź do sklepu</a></div>`; return; }
    const m = (document.querySelector('input[name=ship]:checked') || {}).value || 'paczkomat';
    const ship = shippingCost(m);
    box.innerHTML = `<div class="cartpage"><div><div class="lines">${cart.map(lineHTML).join('')}</div><div style="margin-top:28px">${upsell()}</div></div>
<aside class="panel" aria-labelledby="sum-h"><h2 id="sum-h">Podsumowanie</h2>${shipBox()}
<fieldset class="group"><legend class="sr">Dostawa</legend>
<label class="radio-card"><input type="radio" name="ship" value="paczkomat"${m === 'paczkomat' ? ' checked' : ''}><span>Paczkomat InPost<small>1–3 dni robocze</small></span><b>${subtotal() >= D.shipping.free ? '0 zł' : zl(D.shipping.paczkomat)}</b></label>
<label class="radio-card"><input type="radio" name="ship" value="kurier"${m === 'kurier' ? ' checked' : ''}><span>Kurier InPost<small>1–3 dni robocze</small></span><b>${subtotal() >= D.shipping.free ? '0 zł' : zl(D.shipping.kurier)}</b></label></fieldset>
<div class="sum"><div><span>Produkty</span><span>${zl(subtotal())}</span></div><div><span>Dostawa</span><span>${ship ? zl(ship) : 'gratis'}</span></div><div class="total"><span>Do zapłaty</span><span>${zl(subtotal() + ship)}</span></div></div>
<p class="muted" style="font-size:.8125rem">Kod z bonu podarunkowego wpiszesz w kasie.</p>
<a class="btn btn--block" href="kasa.html?d=${m}">Przejdź do kasy ${I.arrow}</a></aside></div>`;
    $$('input[name=ship]', box).forEach((r) => r.addEventListener('change', renderCartPage));
  }

  /* ========== KASA ========== */
  function renderCheckoutSummary() {
    const box = $('#co-summary'); if (!box) return;
    const m = (document.querySelector('input[name=dostawa]:checked') || {}).value || 'paczkomat';
    const ship = shippingCost(m); const free = subtotal() >= D.shipping.free;
    $$('#checkout input[name=dostawa]').forEach((r) => { const b = $('b', r.closest('.radio-card')); if (b) b.textContent = free ? '0 zł' : zl(D.shipping[r.value]); });
    box.innerHTML = cart.length ? `<h2 id="co-sum-h">Twoje zamówienie</h2>${shipBox()}<div class="lines" style="display:grid;gap:16px">${cart.map((i) => `<div class="line" style="grid-template-columns:56px 1fr auto"><img src="${D.img(i.img)}" alt="" style="width:56px;height:70px"><div><h3 style="font-size:.9375rem">${esc(i.title)}</h3><p class="meta">${esc([i.label, i.conf, i.wrap ? 'pakowanie na prezent' : ''].filter(Boolean).join(' · '))}${i.qty > 1 ? ' · ' + i.qty + ' szt.' : ''}</p></div><span class="price" style="font-size:.9375rem">${zl(i.price * i.qty)}</span></div>`).join('')}</div>
<div class="sum"><div><span>Produkty</span><span>${zl(subtotal())}</span></div><div><span>Dostawa</span><span>${ship ? zl(ship) : 'gratis'}</span></div><div class="total"><span>Do zapłaty</span><span>${zl(subtotal() + ship)}</span></div></div>`
      : `<h2 id="co-sum-h">Twoje zamówienie</h2><p class="muted">Koszyk jest pusty.</p><a class="btn" href="sklep.html">Przejdź do sklepu</a>`;
  }
  if (page === 'kasa') {
    const pre = params.get('d'); if (pre) { const r = document.querySelector(`input[name=dostawa][value=${pre}]`); if (r) r.checked = true; }
    const toggleShip = () => { const m = (document.querySelector('input[name=dostawa]:checked') || {}).value; $('#paczkomat-fields').hidden = m !== 'paczkomat'; $('#kurier-fields').hidden = m !== 'kurier'; $$('#kurier-fields [data-req]').forEach((f) => (f.required = m === 'kurier')); $$('#paczkomat-fields [data-req]').forEach((f) => (f.required = m === 'paczkomat')); renderCheckoutSummary(); };
    $$('input[name=dostawa]').forEach((r) => r.addEventListener('change', toggleShip)); toggleShip();
    $('#checkout').addEventListener('submit', (e) => {
      e.preventDefault(); if (!validate(e.target)) return;
      $('#checkout').innerHTML = `<div class="success"><h2>Dziękuję, ${esc($('#imie').value.trim())}</h2><p>To prototyp nowej strony, więc zamówienie nie zostało wysłane, a płatność nie została pobrana.</p><p class="muted">W gotowym sklepie pojawi się tu numer zamówienia i link do płatności.</p><a class="btn" href="index.html">Wróć na stronę główną</a></div>`;
      window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
    });
  }

  initStatement(); initChapters(); initExplode();
  renderCart();
})();
