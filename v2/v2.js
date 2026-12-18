/* Neri v2 · script comune a tutte le pagine. I contenuti stanno in dati.js */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const D = window.NERI;
const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tocco = matchMedia('(hover: none)').matches;
const gs = !!(window.gsap && window.ScrollTrigger) && !ridotto;
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const oggi = new Date(), mese = oggi.getMonth();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- pagina attuale nel menu ---------- */
const pagina = (location.pathname.split('/').pop() || 'index.html');
$$('.nav a, .tendina nav a').forEach(a => { if (a.getAttribute('href') === pagina) a.setAttribute('aria-current', 'page'); });

/* ---------- scroll morbido ---------- */
let lenis;
if (window.Lenis && !ridotto) {
  lenis = new Lenis({ lerp: .1 });
  if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
}
if (gs) gsap.registerPlugin(ScrollTrigger);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href'); const t = id === '#' ? 0 : $(id);
  if (t === null) return;
  e.preventDefault();
  lenis ? lenis.scrollTo(t, { offset: -70 }) : (t === 0 ? scrollTo(0, 0) : t.scrollIntoView());
});

/* testata: scendendo diventa una fascia di vetro, così il logo non va sopra i testi */
addEventListener('scroll', () => {
  $('#top').classList.toggle('vetro', scrollY > 30);
}, { passive: true });

/* menu sul telefono */
const tend = $('#tendina'), mb = $('#menuBtn');
function tendina(ap) {
  tend.classList.toggle('aperta', ap); tend.setAttribute('aria-hidden', !ap); tend.inert = !ap;
  mb.setAttribute('aria-expanded', ap);
  if (lenis) ap ? lenis.stop() : lenis.start();
  document.body.style.overflow = ap ? 'hidden' : '';
  if (ap) $('#chiudi').focus(); else mb.focus();
}
tend.inert = true;
mb.addEventListener('click', () => tendina(true));
$('#chiudi').addEventListener('click', () => tendina(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && tend.classList.contains('aperta')) tendina(false); });

/* ---------- puntatore ---------- */
const pt = $('#puntatore');
if (!tocco) {
  addEventListener('pointermove', e => { pt.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });
  document.addEventListener('pointerover', e => pt.classList.toggle('grande', !!e.target.closest('a,button,[role=button],input')));
} else pt.remove();

/* ---------- la festa di questo mese (o la prossima) ---------- */
function festaVicina() {
  for (let i = 0; i < 12; i++) {
    const m = (mese + i) % 12, f = D.feste.find(x => x.m.includes(m));
    if (f) return { f, ora: i === 0 };
  }
}

/* ================= HOME ================= */
if ($('#avviso')) {
  const { f, ora } = festaVicina();
  $('#avviso').textContent = ora ? `${f.quando} · I dolci di ${f.n}` : `Prossima festa · ${f.n}, ${f.quando.toLowerCase()}`;
}
if ($('#nastro')) {
  const fig = D.lavori.map(l => `<figure><img src="${l.f}" alt="${esc(l.t)}" loading="lazy"><figcaption>${esc(l.t)}</figcaption></figure>`).join('');
  $('#nastro .in').innerHTML = fig + fig.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');
}
if ($('#recs')) {
  $('#recs').innerHTML = D.recensioni.map((r, i) => `<figure class="rec c${i % 4}">
    
    <span class="virg" aria-hidden="true">«</span>
    <blockquote><p>${esc(r.t)}</p></blockquote>
    <figcaption><span class="av" aria-hidden="true">${r.chi ? esc(r.chi[0]) : '★'}</span><span><b>${r.chi ? esc(r.chi) : 'Recensione anonima'}</b><small>su Google</small></span></figcaption>
  </figure>`).join('');
}

/* ================= IL BANCO ================= */
if ($('#categorie')) {
  const col = ['latte', 'giallo', 'bordeaux', 'notte', 'giallo', 'latte'];
  $('#categorie').innerHTML = D.banco.map((c, i) => `<section class="sch ${col[i % col.length]}${c.foto ? '' : ' solo'}" id="${c.id}" style="--i:${i}"><div class="sch-in">
    <div class="sch-tx">
      <div>
        <h2>${c.nome}</h2>
      </div>
      <div class="sch-giu">
        <p>${esc(c.riga)}</p>
        ${c.link ? `<a class="btn pieno" href="${c.link.href}">${c.link.testo} <span class="fr">→</span></a>` : ''}
      </div>
    </div>
    ${c.foto ? `<div class="sch-ft"><img src="${c.foto}" alt="${esc(c.alt)}" style="object-position:${c.pos || 'center'}"></div>` : ''}
  </div></section>`).join('');
  if (window.gsap && matchMedia('(min-width:901px) and (min-height:740px) and (prefers-reduced-motion:no-preference)').matches) {
    const s = $$('.sch');
    s.slice(0, -1).forEach((el, i) => gsap.to(el.firstElementChild, { scale: .93, ease: 'none', scrollTrigger: { trigger: s[i + 1], start: 'top bottom', end: 'top 110px', scrub: true } }));
  }
}

/* ================= TORTE ================= */
if ($('#gusti')) {
  $('#gusti').innerHTML = D.torte.map(t => `<a href="ordina.html?torta=${t.id}"><img src="${t.foto}" alt="" loading="lazy"><span class="et"><b>${esc(t.nome)}</b><span>Ordina questa →</span></span></a>`).join('');
}
if ($('#galleria')) {
  const fila = $('#galleria');
  fila.innerHTML = D.lavori.map((l, i) => `<button type="button" data-i="${i}"><img src="${l.f}" alt="${esc(l.t)}" loading="lazy" draggable="false"><span>${esc(l.t)}</span></button>`).join('');
  const lente = $('#lente');
  // si trascina con il mouse; col dito scorre da sola
  let giu = false, x0 = 0, s0 = 0, mosso = false;
  fila.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; giu = true; mosso = false; x0 = e.clientX; s0 = fila.scrollLeft; });
  addEventListener('pointermove', e => { if (!giu) return; const dx = e.clientX - x0; if (Math.abs(dx) > 6) { mosso = true; fila.classList.add('presa'); } fila.scrollLeft = s0 - dx; });
  addEventListener('pointerup', () => { giu = false; fila.classList.remove('presa'); });
  fila.addEventListener('click', e => {
    if (mosso) { mosso = false; return; }
    const bt = e.target.closest('button'); if (!bt) return;
    const l = D.lavori[+bt.dataset.i];
    $('img', lente).src = l.f; $('img', lente).alt = l.t; $('span', lente).textContent = l.t;
    lente.showModal();
  });
  $('button', lente).addEventListener('click', () => lente.close());
  lente.addEventListener('click', e => { if (e.target === lente) lente.close(); });
}

/* ================= FESTE ================= */
if ($('#anno')) {
  const { f, ora } = festaVicina();
  const k = D.feste.indexOf(f), ord = [...D.feste.slice(k), ...D.feste.slice(0, k)];
  const col = ['bordeaux', 'giallo', 'notte', 'latte', 'giallo'];
  const bn = $('#anno');
  bn.innerHTML = ord.map((x, i) => `<article class="festa ${col[i % col.length]}">
    <div class="ft"><img src="${x.foto}" alt="${esc(x.dolci[0])}"${i > 1 ? ' loading="lazy"' : ''}></div>
    <div class="tx">
      <span class="q">${i === 0 ? `<b>${ora ? 'Adesso' : 'La prossima'}</b>` : ''}${x.quando}</span>
      <div>
        <h2>${x.n}</h2>
        ${i === 0 ? `<div class="fila-b"><a class="btn giallo" href="tel:+390516446666">Prenota al telefono <span class="fr">→</span></a><a class="btn chiaro" href="ordina.html">Ordina una torta</a></div>` : ''}
      </div>
    </div>
  </article>`).join('');
  if (window.gsap && matchMedia('(min-width:901px) and (prefers-reduced-motion:no-preference)').matches) {
    bn.classList.add('orizz');
    const quanto = () => Math.max(0, bn.scrollWidth - innerWidth);
    gsap.to(bn, { x: () => -quanto(), ease: 'none', scrollTrigger: { trigger: '#festeOr', start: 'top top', end: () => '+=' + quanto(), pin: true, scrub: .5, invalidateOnRefresh: true } });
  }
}

/* ================= DOVE + DOMANDE ================= */
if ($('#faq')) {
  const FC = ['Tutte', ...new Set(D.faq.map(f => f[0]))];
  const fl = $('#filtri'); if (fl) fl.innerHTML = FC.map((c, i) => `<button role="tab" aria-selected="${i === 0}" data-c="${c}">${c}<sup>${c === 'Tutte' ? D.faq.length : D.faq.filter(f => f[0] === c).length}</sup></button>`).join('');
  $('#faq').innerHTML = D.faq.map((f, i) => `<div class="dom${i === 0 ? ' aperta' : ''}" data-c="${f[0]}">
    <button type="button" aria-expanded="${i === 0}">${esc(f[1])}<i></i></button>
    <div class="risp"><div><p>${esc(f[2])}</p></div></div></div>`).join('');
  $('#faq').addEventListener('click', e => {
    const b = e.target.closest('.dom > button'); if (!b) return;
    const d = b.parentNode, ap = !d.classList.contains('aperta');
    d.classList.toggle('aperta', ap); b.setAttribute('aria-expanded', ap);
  });
  if (fl) fl.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    $$('#filtri button').forEach(b => b.setAttribute('aria-selected', b === t));
    $$('.dom').forEach(d => d.classList.toggle('nascosta', t.dataset.c !== 'Tutte' && d.dataset.c !== t.dataset.c));
  });
}

/* ================= ORDINA ================= */
if ($('#ordina')) {
  const TORTE = [...D.torte, { id: 'idea', nome: 'Un’altra idea' }];
  const PERS = ['6–8 persone', '10–12 persone', '15–20 persone', 'Più di 20 persone'];
  const q = new URLSearchParams(location.search).get('torta');
  let tk = TORTE.some(t => t.id === q) ? q : 'frutta', tp = 1;
  $('#chTorta').innerHTML = TORTE.map(t => `<button type="button" data-k="${t.id}">${esc(t.nome)}</button>`).join('');
  $('#chPers').innerHTML = PERS.map((p, i) => `<button type="button" data-i="${i}">${p}</button>`).join('');
  const g = $('#giorno'), dom = new Date(oggi); dom.setDate(dom.getDate() + 1);
  g.min = dom.toISOString().slice(0, 10);
  const scritta = $('#scritta'), nome = $('#nome');

  function quando() {
    if (!g.value) return '';
    const d = new Date(g.value + 'T12:00');
    return d.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
  }
  function testo() {
    const t = TORTE.find(x => x.id === tk), s = scritta.value.trim(), n = nome.value.trim(), w = quando();
    const cosa = tk === 'idea' ? 'una torta su un’idea mia, ve la racconto' : 'una ' + (/^(torta|crostata|red velvet)/i.test(t.nome) ? '' : 'torta ') + t.nome.toLowerCase();
    return `Buongiorno, ${n ? 'sono ' + n + '. V' : 'v'}orrei ordinare ${cosa}, per ${PERS[tp].toLowerCase()}` +
      (s ? `, con la scritta «${s}»` : ', senza scritta') +
      (w ? `. Passo a ritirarla ${w}.` : '. Il giorno lo decidiamo al telefono.');
  }
  function aggiorna(cambiata) {
    $$('#chTorta button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === tk));
    $$('#chPers button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === tp));
    const t = TORTE.find(x => x.id === tk), img = $('#palcoImg'), idea = $('#palcoIdea');
    if (cambiata !== false) {
      if (t.id === 'idea') { img.hidden = true; idea.hidden = false; }
      else {
        idea.hidden = true; img.hidden = false;
        img.src = t.ritaglio || t.foto; img.alt = t.nome; img.classList.toggle('foto', !t.ritaglio);
        if (gs && cambiata) gsap.fromTo(img, { y: -30, opacity: 0, rotate: -6 }, { y: 0, opacity: 1, rotate: 0, duration: .6, ease: 'back.out(1.6)' });
      }
    }
    $('#schTorta').textContent = t.nome; $('#schPers').textContent = PERS[tp];
    const s = scritta.value.trim();
    $('#bandTesto').textContent = s || '…'; $('#bandiera').style.opacity = s ? 1 : .35;
    const r = 30 - scritta.value.length;
    $('#resta').textContent = r === 1 ? '1 lettera ancora' : r + ' lettere ancora';
    $('#testoOrdine').textContent = testo();
  }
  aggiorna(null);
  $('#chTorta').addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.k !== tk) { tk = b.dataset.k; aggiorna(true); } });
  $('#chPers').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tp = +b.dataset.i; aggiorna(false); } });
  [scritta, nome, g].forEach(i => i.addEventListener('input', () => aggiorna(false)));
  $('#copia').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(testo()); $('#copia').textContent = 'Copiato ✓'; }
    catch { $('#copia').textContent = 'Selezionalo e copialo'; }
    setTimeout(() => { $('#copia').textContent = 'Copia il testo'; }, 2200);
  });

  /* una domanda alla volta */
  const fm = $('#ordina'), pf = [...fm.querySelectorAll('.passo-f, .riep')]; let ps = 0;
  fm.classList.add('uno');
  fm.insertAdjacentHTML('afterbegin', '<div class="avanz"><i></i></div>');
  fm.insertAdjacentHTML('beforeend', '<div class="av-ind"><button type="button" class="btn vuoto" id="ind">Indietro</button><button type="button" class="btn pieno" id="av">Avanti <span class="fr">→</span></button></div>');
  function passo(n, muovi) {
    ps = Math.max(0, Math.min(pf.length - 1, n));
    pf.forEach((el, i) => el.classList.toggle('ora', i === ps));
    $('#ind').hidden = ps === 0; $('#av').hidden = ps === pf.length - 1;
    $('.avanz i').style.transform = `scaleX(${(ps + 1) / pf.length})`;
    if (!muovi) return;
    if (gs) gsap.fromTo(pf[ps], { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: 'power3.out' });
    const c = pf[ps].querySelector('input'); if (c && matchMedia('(hover:hover)').matches) c.focus({ preventScroll: true });
  }
  $('#av').addEventListener('click', () => passo(ps + 1, true));
  $('#ind').addEventListener('click', () => passo(ps - 1, true));
  fm.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); passo(ps + 1, true); } });
  passo(0);
}

const sg = $('.segno');
if (sg) $('.logo').addEventListener('mouseenter', () => { sg.classList.remove('va'); sg.getBoundingClientRect(); sg.classList.add('va'); });
/* ---------- piede: marchio da mordere ---------- */
function maschera(el, lista) {
  const g = lista.map(b => `radial-gradient(circle at ${b.x}% ${b.y}%, transparent ${b.r}px, #000 ${b.r + 1}px)`).join(',');
  el.style.webkitMaskImage = el.style.maskImage = g;
  el.style.webkitMaskComposite = 'source-in'; el.style.maskComposite = 'intersect';
}
function briciole(cx, cy, dove, n) {
  if (!gs) return;
  for (let i = 0; i < n; i++) {
    const b = document.createElement('i'); b.className = 'briciola';
    const s = 4 + Math.random() * 7; b.style.width = b.style.height = s + 'px';
    b.style.left = cx + 'px'; b.style.top = cy + 'px';
    dove.appendChild(b);
    gsap.to(b, { x: (Math.random() - .5) * 160, y: 80 + Math.random() * 140, rotation: Math.random() * 360, duration: .9 + Math.random() * .5, ease: 'power1.in', opacity: 0, onComplete: () => b.remove() });
  }
}
const mImg = $('#marchioImg'); const mm = [{ x: 98, y: 4, r: 0 }];
function morsiMarchio() { const w = mImg.offsetWidth; maschera(mImg, mm.map(b => ({ ...b, r: b.r || w * .075 }))); }
const PUNTI = [[2, 96], [99, 60], [40, 0], [1, 30], [70, 100], [99, 99], [0, 0], [20, 100]];
function mordiMarchio() {
  const p = PUNTI[(mm.length - 1) % PUNTI.length]; mm.push({ x: p[0], y: p[1], r: 0 }); morsiMarchio();
  const r = mImg.getBoundingClientRect(), pr = $('.piede').getBoundingClientRect();
  briciole(r.left - pr.left + r.width * p[0] / 100, r.top - pr.top + r.height * p[1] / 100, $('.piede'), 12);
}
mImg.addEventListener('load', morsiMarchio); morsiMarchio(); addEventListener('resize', morsiMarchio);
$('#marchio').addEventListener('click', mordiMarchio);
$('#marchio').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mordiMarchio(); } });

/* ---------- entrate e animazioni allo scroll ---------- */
if (!gs) {
  $$('.entra').forEach(e => e.classList.remove('entra'));
  $$('.conto b').forEach(b => { b.textContent = (+b.dataset.n).toFixed(+(b.dataset.d || 0)).replace('.', ',') + (b.dataset.s || ''); });
  return;
}
const su = (sel, trig, extra = {}) => { if ($(sel)) gsap.from(sel, { y: 40, opacity: 0, duration: .8, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: trig || sel, start: 'top 85%' }, ...extra }); };
if ($('.hero')) {
  gsap.from('.hero .tit', { yPercent: 30, opacity: 0, duration: 1, ease: 'power3.out' });
  gsap.from('#scatto img', { y: 40, opacity: 0, duration: 1, delay: .2, ease: 'power3.out' });
  gsap.from('.hero .basso > *', { y: 30, opacity: 0, duration: .8, delay: .35, stagger: .1, ease: 'power3.out' });
}
if ($('.pt')) gsap.from('.pt .wrap > *', { y: 40, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out' });
if ($('#striscia')) {
  gsap.from('#striscia figure', { y: 90, opacity: 0, duration: 1.1, delay: .25, stagger: .09, ease: 'power3.out' });
  // ogni foto scorre a una velocità diversa
  if (innerWidth > 700) $$('#striscia figure').forEach((f, i) => gsap.to(f, { y: [-14, 18, -26, 12, -20][i % 5], ease: 'none', scrollTrigger: { trigger: '#striscia', start: 'top 80%', end: 'bottom top', scrub: true } }));
}
$$('.entra').forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
su('.via', '.vie');
su('.rec', '#recs');
su('.gusto', '#gusti');
su('.passo', '.passi');
su('.mese', '#anno');
$$('.cat').forEach(c => gsap.from(c.children, { y: 50, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 80%' } }));
if ($('#galleria')) gsap.from('#galleria button', { y: 50, opacity: 0, duration: .8, stagger: .06, ease: 'power3.out', scrollTrigger: { trigger: '#galleria', start: 'top 85%' } });
if ($('.adesso')) gsap.from('.adesso .ft img', { scale: 1.15, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.adesso', start: 'top 80%' } });
$$('.conto b').forEach(b => {
  const n = +b.dataset.n, d = +(b.dataset.d || 0), s = b.dataset.s || '', o = { v: 0 };
  gsap.to(o, { v: n, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: b, start: 'top 90%' }, onUpdate: () => { b.textContent = o.v.toFixed(d).replace('.', ',') + s; } });
});
// il portico si disegna mentre si scende, dalla porta verso San Luca
if ($('.salita')) {
  $$('.salita path').forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
  gsap.to('.salita path', { strokeDashoffset: 0, ease: 'none', stagger: .08, scrollTrigger: { trigger: '.salita', start: 'top 90%', end: 'center 55%', scrub: .6 } });
  gsap.from('.salita .qui', { scale: 0, transformOrigin: 'center', duration: .6, ease: 'back.out(3)', scrollTrigger: { trigger: '.salita', start: 'top 75%' } });
}
if ($('#mappa')) {
  gsap.from('.pin', { y: -40, opacity: 0, duration: .7, stagger: .2, ease: 'bounce.out', scrollTrigger: { trigger: '#mappa', start: 'top 75%' } });
  gsap.from('#percorso', { attr: { d: 'M511 272 L511 272' }, duration: 1.2, delay: .4, ease: 'power2.inOut', scrollTrigger: { trigger: '#mappa', start: 'top 75%' } });
}
if ($('#bandiera')) gsap.from('.bandiera', { scaleY: 0, transformOrigin: '0 100%', duration: .6, delay: .5, ease: 'back.out(2)' });
// la scheda del marchio si alza mentre arrivi in fondo, poi segue il mouse
gsap.fromTo('.targa-s', { rotationX: 38, y: 60 }, { rotationX: 0, y: 0, ease: 'none', scrollTrigger: { trigger: '.marchio', start: 'top bottom', end: 'bottom 96%', scrub: .6 } });
if (matchMedia('(hover:hover)').matches) {
  const ca = $('#targa'), rx = gsap.quickTo(ca, 'rotationX', { duration: .6, ease: 'power3.out' }), ry = gsap.quickTo(ca, 'rotationY', { duration: .6, ease: 'power3.out' });
  $('#marchio').addEventListener('pointermove', e => { const r = ca.getBoundingClientRect(); rx(-((e.clientY - r.top) / r.height - .5) * 16); ry(((e.clientX - r.left) / r.width - .5) * 20); });
  $('#marchio').addEventListener('pointerleave', () => { rx(0); ry(0); });
}
})();
