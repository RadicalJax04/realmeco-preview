/* Shared chrome + interactions. Motion responds to scroll; it never controls it. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOVER = matchMedia('(hover: hover)').matches;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

/* theme */
(() => { const t = store.get('re-theme', null); if (t) document.documentElement.dataset.theme = t; })();

const ICON = {
  sun: '<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
  moon: '<svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  shop: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/></svg>',
};

const NAV = [['shop.html', 'Shop'], ['home.html#ingredients', 'Ingredients'], ['home.html#finder', 'Find your bar'], ['shop.html?c=towel', 'Linen towels'], ['home.html#about', 'Our story'], ['help.html', 'Help & FAQ']];
const here = location.pathname.split('/').pop() || 'home.html';

function chrome() {
  const h = $('#hdr');
  if (h) h.outerHTML = `
  <header class="hdr"><div class="wrap">
    <a class="brand" href="home.html" aria-label="Realmeco home"><img src="${IMG.logo}" alt="" width="60" height="48"><span><b>Realmeco</b><small>Solid cosmetics without compromise</small></span></a>
    <nav class="nav" aria-label="Main">${NAV.map(([u, t]) => `<a href="${u}"${u === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <div class="hdr-tools">
      <button class="icon-btn theme-ico" id="theme" aria-label="Switch light or dark">${ICON.sun}${ICON.moon}</button>
      <a class="icon-btn basket-btn" href="shop.html" aria-label="Basket">${ICON.bag}<span class="count" id="count">0</span></a>
      <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">${ICON.menu}</button>
    </div></div><div class="progress" id="progress"></div>
  </header>
  <nav class="sheet-menu" id="sheet" aria-label="Menu"><button class="icon-btn close" id="menuClose" aria-label="Close menu">${ICON.x}</button>${NAV.map(([u, t]) => `<a href="${u}">${t}</a>`).join('')}</nav>`;
  const f = $('#ftr');
  if (f) f.outerHTML = `
  <footer class="ftr"><div class="wrap">
    <div class="ftr-grid">
      <div><p class="big">Join the newsletter. New bars first.</p>
        <form class="news" id="news"><label class="sr" for="em">Email</label><input id="em" type="email" placeholder="you@example.com" required><button>Subscribe →</button></form>
        <label class="consent"><input type="checkbox" required form="news"> I agree to the privacy policy.</label><p class="news-ok" id="newsOk"></p></div>
      <div><h4>Shop</h4><ul><li><a href="shop.html?c=shampoo">Shampoo bars</a></li><li><a href="shop.html?c=conditioner">Conditioner</a></li><li><a href="shop.html?c=set">Bar sets</a></li><li><a href="shop.html?c=towel">Linen towels</a></li></ul></div>
      <div><h4>Customer care</h4><ul><li><a href="help.html">Help & FAQ</a></li><li><a href="help.html#contact">Contact us</a></li><li><a href="help.html#delivery">Delivery</a></li><li><a href="help.html#delivery">Cancellations & returns</a></li><li><a href="help.html">Terms · Privacy</a></li></ul></div>
      <div><h4>Follow</h4><ul><li><a href="https://www.instagram.com/realmecoshop/">Instagram</a></li><li><a href="https://www.facebook.com/realmecoshop">Facebook</a></li><li><a href="https://twitter.com/realmecoshop">X / Twitter</a></li><li><a href="https://www.linkedin.com/company/realmeco-ltd">LinkedIn</a></li></ul></div>
    </div>
    <div class="wordmark" aria-hidden="true">Realmeco</div>
    <div class="ftr-base"><span>© Realmeco Ltd · Proudly made in the United Kingdom</span><span>Redesign concept · Dec 2026</span></div>
  </div></footer>
  <nav class="quickbar" aria-label="Quick actions"><a href="shop.html">${ICON.shop}Shop</a><a href="home.html#finder">${ICON.spark}Find your bar</a><a href="shop.html">${ICON.bag}Basket</a></nav>
  <div class="toast" id="toast" role="status"></div><div class="glow" id="glow"></div>`;

  $('#theme').onclick = () => {
    const dark = getComputedStyle(document.documentElement).colorScheme === 'dark';
    document.documentElement.dataset.theme = dark ? 'light' : 'dark'; store.set('re-theme', dark ? 'light' : 'dark');
  };
  const sheet = $('#sheet');
  $('#menuBtn').onclick = () => { sheet.classList.add('open'); $('#menuBtn').setAttribute('aria-expanded', 'true'); };
  $('#menuClose').onclick = () => { sheet.classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false'); };
  $$('#sheet a').forEach(a => a.onclick = () => sheet.classList.remove('open'));
  $('#news').onsubmit = e => { e.preventDefault(); $('#newsOk').textContent = 'You’re on the list. (Demo — nothing was sent.)'; };
  setCount(false);
}

/* basket (demo, per-browser) */
function setCount(bump = true) {
  const n = store.get('re-basket', []).length, c = $('#count');
  if (!c) return; c.textContent = n;
  if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2400); }
function addToBasket(id) { const b = store.get('re-basket', []); b.push(id); store.set('re-basket', b); setCount(); toast(`${byId(id).name} added to your basket`); }
function notify(id) { toast(`We’ll email you when ${byId(id).name} is back`); }
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); addToBasket(a.dataset.add); }
  const n = e.target.closest('[data-notify]'); if (n) { e.preventDefault(); notify(n.dataset.notify); }
});

/* product card */
function card(p, i) {
  const pr = p.sale ? `<s>${money(p.price)}</s>${money(p.sale)}` : money(p.price);
  const badge = !p.inStock ? '<span class="badge out">Back soon</span>' : p.badge ? `<span class="badge lime">${p.badge}</span>` : '';
  const href = ['reflex', 'reboot', 'reborn', 'revive'].includes(p.id) ? `bar.html?id=${p.id}` : 'shop.html';
  return `<div class="pcard" style="--tone:${p.tone}">
    <a href="${href}" style="text-decoration:none;color:inherit;display:block">
      <div class="ph layered"><div class="paper"><span class="num">${String(i + 1).padStart(2, '0')}</span>${badge}<img src="${WIX(p.img, 800, 800, 'fit')}" alt="${p.name} ${p.kind}" loading="lazy"></div></div>
      <div class="meta"><div><h3>${p.name}</h3><div class="kind">${p.kind}</div></div><span class="price">${pr}</span></div>
      <p>${p.line}</p></a>
    <div class="card-actions">${p.inStock ? `<button class="btn small" data-add="${p.id}"><span>Add to basket</span></button>` : `<button class="btn small ghost" data-notify="${p.id}"><span>Notify me</span></button>`}
      <a class="btn small ghost" href="${href}"><span>Details</span> <span class="arr">→</span></a></div>
  </div>`;
}

/* reveal on scroll */
function reveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.rv, .acro, .bar-under, [data-count]').forEach(el => io.observe(el));
}

/* count-up */
function counts() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, to = +el.dataset.count; if (RM) { el.textContent = to; return; }
    const t0 = performance.now(); const tick = t => { const k = Math.min(1, (t - t0) / 1800); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  }), { threshold: .5 });
  $$('[data-count]').forEach(el => io.observe(el));
}

/* scroll-linked bits: progress line, hero parallax, marquee velocity, bottle drain */
function scrollFx() {
  const prog = $('#progress'), heroImg = $('.hero-photo img'), float = $('.hero-float'), tracks = $$('.mq-track');
  const drain = $('#drain'), rows = $$('.vs-rows li'), vsSec = $('#versus');
  let lastY = scrollY, vel = 0, mx = 0, my = 0;
  const offs = tracks.map(() => 0);
  if (HOVER) addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; const g = $('#glow'); if (g) { g.classList.add('on'); g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; } }, { passive: true });
  function frame() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    vel += ((y - lastY) - vel) * .12; lastY = y;
    if (prog) prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    if (!RM) {
      if (heroImg) heroImg.style.transform = `translateY(${-y * .12}px) scale(1.04)`;
      if (float) float.style.transform = `translate(${mx * -18}px, ${y * -.18 + my * -14}px)`;
      tracks.forEach((t, i) => {
        const dir = i % 2 ? 1 : -1, half = t.scrollWidth / 2;
        offs[i] += dir * (0.6 + Math.min(Math.abs(vel) * .35, 14));
        if (offs[i] <= -half) offs[i] += half; if (offs[i] > 0) offs[i] -= half;
        t.style.transform = `translateX(${offs[i]}px)`;
      });
    }
    if (vsSec) {
      const r = vsSec.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height * .8)));
      if (drain) drain.setAttribute('y', 60 + p * 250);
      rows.forEach((li, i) => li.style.setProperty('--p', Math.min(1, Math.max(0, p * 1.6 - i * .25))));
      const b = $('#bottleTxt'); if (b) b.textContent = p > .95 ? 'Empty. Into the bin.' : 'Mostly water, in plastic';
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* hero postcode check — RULE IS A PLACEHOLDER (EH = Edinburgh) until Realmeco confirms its delivery area */
function postcode() {
  const f = $('#pc'); if (!f) return;
  f.onsubmit = e => {
    e.preventDefault(); const v = $('#pcIn').value.trim().toUpperCase(), out = $('#pcOut');
    if (!v) { out.textContent = 'Type a postcode first.'; return; }
    out.innerHTML = /^EH\d/.test(v) ? `<b>Edinburgh postcode — you could qualify for free local delivery.</b> We confirm it at checkout.` : `Outside our free local area, but we deliver across the UK.`;
  };
}

document.addEventListener('DOMContentLoaded', () => { chrome(); reveal(); counts(); scrollFx(); postcode(); if (window.page) window.page(); });
