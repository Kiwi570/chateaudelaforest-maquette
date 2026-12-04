/* Château de Laforest : effets propres au client. Chaque effet porte data-effet="nom-du-plan".
   Le socle gère l'ouverture, le voile, l'en-tête, le menu, les mesures et la bibliothèque d'effets. */
import { demarrer, boucle, etat, versObjet, suivre, lacher } from './socle/index.js?v=4';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
/* Déclencheur « à l'entrée » posé sur la section (jamais sur un élément data-anime), sans once. */
function aLEntree(section, fn, start = 'top 72%') {
  if (!section) return;
  let fait = false;
  if (!ST) { fn(); return; }
  ST.create({ trigger: section, start, onEnter: () => { if (!fait) { fait = true; fn(); } }, onEnterBack: () => { if (!fait) { fait = true; fn(); } } });
}

/* ---------- LE MOMENT : les pierres du fort ---------- */
function pierresDuFort() {
  const sec = $('.pierres');
  if (!sec || !gsap || !ST) return;
  const tas = $('.pierres-tas', sec);
  const tout = JSON.parse(tas.dataset.positions);
  const etroit = window.matchMedia('(max-width: 760px)').matches;
  const P = etroit ? tout.etroit : tout;
  const svg = $('.pierres-dessin', sec);
  if (etroit) svg.setAttribute('viewBox', '370 40 460 660');
  const J = 3;
  const pierres = $$('.pierre', tas);
  pierres.forEach((r, i) => { r._i = i; r.removeAttribute('transform'); r.setAttribute('width', P.fort[i].w - J); gsap.set(r, { x: P.fort[i].x, y: P.fort[i].y, rotation: 0, transformOrigin: '50% 50%' }); });
  gsap.set(sec, { '--toits': 0, '--lumiere': 0, '--drapeau': 0, '--eau': 0, '--fort': 1, '--portes': 0 });
  const douves = $$('.pierres-douve', sec);
  gsap.set(douves, { strokeDashoffset: 1 });
  const poussiere = $$('.pierres-poussiere circle', sec);
  gsap.set(poussiere, { transformOrigin: '50% 50%' });
  const chute = [...pierres].sort((a, b) => P.fort[a._i].y - P.fort[b._i].y);
  const montee = [...pierres].sort((a, b) => P.tours[b._i].y - P.tours[a._i].y || P.tours[a._i].x - P.tours[b._i].x);
  const R = (el) => P.ruines[el._i], T = (el) => P.tours[el._i];

  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  tl.to(sec, { '--drapeau': 1, duration: 0.05, ease: 'back.out(2)' }, 0.15)
    .to(sec, { '--fort': 0, '--drapeau': 0, duration: 0.03 }, 0.42)
    /* La chute : en arc, rebond à l'atterrissage, en commençant par le haut. */
    .to(chute, { x: (i, el) => R(el).x, rotation: (i, el) => R(el).r, attr: { width: (i, el) => R(el).w }, duration: 0.07, ease: 'power1.out', stagger: { amount: 0.08 } }, 0.44)
    .to(chute, { y: (i, el) => R(el).y, duration: 0.07, ease: 'bounce.out', stagger: { amount: 0.08 } }, 0.44)
    .fromTo(poussiere, { scale: 0.3, opacity: 0 }, { scale: 1.3, opacity: 0.6, duration: 0.035, stagger: 0.003, ease: 'power2.out' }, 0.48)
    .to(poussiere, { scale: 1.9, opacity: 0, duration: 0.06, stagger: 0.003, ease: 'power1.in' }, 0.53)
    /* La montée : chaque pierre vole jusqu'à sa place, avec un léger dépassement. */
    .to(montee, { x: (i, el) => T(el).x, attr: { width: (i, el) => T(el).w - J }, rotation: 0, duration: 0.06, ease: 'power2.inOut', stagger: { amount: 0.13 } }, 0.6)
    .to(montee, { y: (i, el) => T(el).y, duration: 0.06, ease: 'back.out(1.6)', stagger: { amount: 0.13 } }, 0.6)
    .to(douves, { strokeDashoffset: 0, duration: 0.08 }, 0.72)
    .to(sec, { '--eau': 1, duration: 0.06 }, 0.72)
    .to(sec, { '--toits': 1, duration: 0.05, ease: 'back.out(1.6)' }, 0.81)
    .to(sec, { '--portes': 1, duration: 0.03 }, 0.84)
    .to(sec, { '--lumiere': 1, duration: 0.05 }, 0.87)
    .to({}, { duration: 0.08 }, 0.92);

  /* Le temps qui passe : la lune traverse le ciel, les collines et les cèdres glissent légèrement (profondeur). */
  const lune = $('.pierres-lune-g', sec);
  const loin = $('.pierres-colline--loin', sec), pres = $('.pierres-colline--pres', sec), cedres = $$('.pierres-cedres', sec);
  const [lx0, lx1, ly] = etroit ? [780, 400, 150] : [960, 290, 230];
  const decor = (p) => {
    lune.setAttribute('transform', `translate(${lx0 + (lx1 - lx0) * p} ${ly - Math.sin(Math.PI * p) * 80 - p * 40})`);
    loin.setAttribute('transform', `translate(${(p - 0.5) * -24} 0)`);
    pres.setAttribute('transform', `translate(${(p - 0.5) * -52} 0)`);
    cedres.forEach((g) => g.setAttribute('transform', `translate(${(p - 0.5) * -80} 0)`));
  };

  const seuils = [0, 0.14, 0.28, 0.42, 0.58, 0.8, 1];
  const etapes = $$('.pierres-etape', sec), rails = $$('[data-rail]', sec);
  let courante = -1;
  const poser = (p) => {
    let n = 0; for (let i = 0; i < 6; i++) if (p >= seuils[i]) n = i;
    rails.forEach((r, i) => r.style.setProperty('--rempli', String(Math.max(0, Math.min(1, (p - seuils[i]) / (seuils[i + 1] - seuils[i]))))));
    decor(p);
    if (n === courante) return;
    courante = n;
    etapes.forEach((e, i) => e.classList.toggle('actif', i === n));
  };
  /* Les étoiles scintillent ; la brume du sol et le reflet de l'eau dérivent. */
  const etoiles = $$('.pierres-ciel circle', sec), brume = $('.pierres-brume', sec), reflets = $$('.pierres-reflet', sec);
  boucle($('.pierres-ciel', sec), (dt, t) => {
    etoiles.forEach((e, i) => { e.style.opacity = String(0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t * (0.7 + (i % 5) * 0.25) + i))); });
    brume.setAttribute('transform', `translate(${Math.sin(t * 0.12) * 60} 0)`);
    reflets.forEach((r) => r.setAttribute('transform', `translate(${Math.sin(t * 0.6) * 40} 0)`));
  });
  ST.create({ trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 1, animation: tl, onUpdate: (s) => poser(s.progress), onRefresh: (s) => poser(s.progress) });
  poser(0);
}

/* ---------- Ouverture : la brume du matin qui passe sur la photo ---------- */
function brume() {
  const b = $('.brume');
  if (!b) return;
  const [a, c] = $$('span', b);
  boucle(b, (dt, t) => {
    a.style.transform = `translate3d(${Math.sin(t * 0.35) * 14}vw, ${Math.sin(t * 0.5) * 2}vh, 0)`;
    c.style.transform = `translate3d(${Math.cos(t * 0.3) * -16}vw, ${Math.cos(t * 0.45) * 2.4}vh, 0)`;
  });
}

/* ---------- Les deux portes qui s'ouvrent ---------- */
function portes() {
  $$('.porte').forEach((p) => aLEntree(p, () => p.classList.add('ouverte'), 'top 78%'));
}

/* ---------- Le panier qui descend au pied de la tour ---------- */
function panier() {
  const zone = $('.tours-photos');
  if (!zone || !gsap || !ST) return;
  const p = $('.panier', zone);
  gsap.fromTo(p, { '--corde': 30 }, {
    '--corde': () => Math.max(80, zone.offsetHeight * 0.62), ease: 'none', immediateRender: true,
    scrollTrigger: { trigger: zone, start: 'top 85%', end: 'bottom 70%', scrub: 0.8, invalidateOnRefresh: true },
  });
}

/* ---------- La cote de 12 m qui se trace ---------- */
function cote() {
  const t = $('[data-effet="cote-douze-metres"]');
  if (!t || !gsap || !ST) return;
  gsap.fromTo(t, { '--cote': 0 }, { '--cote': 1, ease: 'none', scrollTrigger: { trigger: t.closest('.espace'), start: 'top 85%', end: 'center 55%', scrub: 0.6 } });
}

/* ---------- Saisons : 150 ou 75 invités ---------- */
function saisons() {
  const s = $('[data-saisons]');
  if (!s) return;
  const n = $('[data-nombre]', s), boutons = $$('[data-saison]', s);
  const val = { v: 150 };
  boutons.forEach((b) => b.addEventListener('click', () => {
    const haute = b.dataset.saison === 'haute';
    boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $('[data-detail-haute]', s).hidden = !haute;
    $('[data-detail-basse]', s).hidden = haute;
    const cible = haute ? 150 : 75;
    if (!gsap) { n.textContent = cible; return; }
    gsap.to(val, { v: cible, duration: 0.8, ease: 'power2.out', onUpdate: () => { n.textContent = Math.round(val.v); } });
  }));
}

/* ---------- Petites animations à l'entrée ---------- */
function entrees() {
  const m = $('.maisons-grille');
  aLEntree(m && m.closest('section'), () => m.classList.add('remplie'));
  const sc = $('.sceaux');
  aLEntree(sc && sc.closest('section'), () => sc.classList.add('poses'), 'top 80%');
  const e = $('.etincelles');
  aLEntree(e && e.closest('section'), () => e.classList.add('eclate'), 'top 55%');
}

/* ---------- Routes depuis Lyon, Roanne, Saint-Étienne et le lac ---------- */
function routes() {
  $$('.carte-acces').forEach(route);
}
function route(carte) {
  if (!gsap || !ST) return;
  const tl = gsap.timeline({ scrollTrigger: { trigger: carte, start: 'top 80%', end: 'bottom 65%', scrub: 0.8 } });
  tl.fromTo($$('.carte-riviere', carte), { '--riviere': 1 }, { '--riviere': 0, duration: 0.5, ease: 'none' }, 0)
    .fromTo($$('.carte-route', carte), { '--route': 1 }, { '--route': 0, duration: 0.6, stagger: 0.12, ease: 'none' }, 0.1);
  const blason = $('.carte-blason', carte);
  if (blason) tl.fromTo(blason, { y: -70, opacity: 0, scale: 0.6 }, { y: 0, opacity: 1, scale: 1, duration: 0.25, ease: 'bounce.out' }, 0.95);
  const onde = $('.carte-onde', carte);
  if (onde) boucle(onde, (dt, t) => { const k = (t * 0.6) % 1; onde.style.transform = `scale(${1 + k * 2.2})`; onde.style.opacity = String(1 - k); });
}

/* ---------- Le château ---------- */
function chateau() {
  const b = $('.bandeau');
  if (b && gsap && ST) gsap.fromTo(b, { '--ouvre': 10 }, { '--ouvre': 0, ease: 'none', immediateRender: true, scrollTrigger: { trigger: '.chateau-ouverture', start: 'top top', end: 'bottom 40%', scrub: 0.6 } });
  const fil = $('.frise-fil');
  if (fil && gsap && ST) gsap.fromTo(fil, { '--fil': 0 }, { '--fil': 1, ease: 'none', scrollTrigger: { trigger: '.frise', start: 'top 75%', end: 'bottom 60%', scrub: 0.5 } });
  $$('.frise-date').forEach((li) => { if (!ST) { li.classList.add('allume'); return; } ST.create({ trigger: li, start: 'top 86%', onEnter: () => li.classList.add('allume') }); });
  const tr = $('.trambouze svg');
  if (tr && gsap && ST) {
    gsap.timeline({ scrollTrigger: { trigger: tr, start: 'top 80%', end: 'bottom 60%', scrub: 0.6 } })
      .fromTo($('.tr-riviere', tr), { '--riviere': 1 }, { '--riviere': 0, duration: 1, ease: 'none' }, 0)
      .fromTo($('.tr-domaine', tr), { '--domaine': 1 }, { '--domaine': 0, duration: 0.8, ease: 'none' }, 0.2);
  }
  visionneuse();
}
function visionneuse() {
  const v = $('.visionneuse');
  if (!v) return;
  const img = $('img', v), cap = $('figcaption', v), fermer = $('[data-fermer]', v);
  let retour = null;
  const clore = () => { v.hidden = true; lacher(v); document.documentElement.classList.remove('defilement-bloque'); if (retour) retour.focus(); };
  $$('[data-visionneuse]').forEach((b) => b.addEventListener('click', () => {
    const fig = b.querySelector('img');
    img.src = b.dataset.grande || fig.currentSrc || fig.src;
    img.alt = b.dataset.legende; cap.textContent = b.dataset.legende;
    retour = b; v.hidden = false; suivre(v); document.documentElement.classList.add('defilement-bloque'); fermer.focus();
  }));
  fermer.addEventListener('click', clore);
  v.addEventListener('click', (e) => { if (e.target === v) clore(); });
  document.addEventListener('keydown', (e) => { if (!v.hidden && e.key === 'Escape') clore(); if (!v.hidden && e.key === 'Tab') { e.preventDefault(); fermer.focus(); } });
}

/* ---------- Mariages ---------- */
function mariages() {
  const ph = $('.mariage-ouverture-photo');
  if (ph && gsap && ST) gsap.fromTo(ph, { '--arche-r': 0 }, { '--arche-r': () => ph.offsetWidth * 0.5, ease: 'none', immediateRender: true, scrollTrigger: { trigger: '.mariage-ouverture', start: 'top top', end: 'bottom 30%', scrub: 0.6, invalidateOnRefresh: true } });
  const ch = $('.chaises');
  if (ch) {
    aLEntree(ch.closest('section'), () => ch.classList.add('assis'), 'top 65%');
    const s = ch.closest('section'), n = $('[data-nombre]', s), val = { v: 150 };
    $$('[data-saison]', s).forEach((b) => b.addEventListener('click', () => {
      const haute = b.dataset.saison === 'haute';
      $$('[data-saison]', s).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $('[data-detail-haute]', s).hidden = !haute; $('[data-detail-basse]', s).hidden = haute;
      ch.classList.toggle('basse', !haute);
      if (gsap) gsap.to(val, { v: haute ? 150 : 75, duration: 0.8, ease: 'power2.out', onUpdate: () => { n.textContent = Math.round(val.v); } }); else n.textContent = haute ? 150 : 75;
    }));
  }
  const pg = $('.prevu-grille');
  aLEntree(pg && pg.closest('section'), () => pg.classList.add('dessine'), 'top 70%');
  const r = $('.details-rangee');
  if (r && gsap && ST) gsap.fromTo(r, { x: 0 }, { x: () => -Math.max(0, r.scrollWidth - window.innerWidth), ease: 'none', scrollTrigger: { trigger: r.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
}

/* ---------- Hébergements ---------- */
function hebergements() {
  const v = $('.vapeur');
  if (v) {
    const ps = $$('span', v);
    boucle(v, (dt, t) => ps.forEach((p, i) => {
      const k = ((t * 0.16) + i / ps.length) % 1;
      p.style.transform = `translate3d(${Math.sin(t * 0.7 + i * 2) * 14}%, ${-k * 120}%, 0) scale(${0.6 + k * 0.9})`;
      p.style.opacity = String(Math.sin(k * Math.PI) * 0.9);
    }));
  }
  const sec = $('.triplex');
  if (sec && ST) {
    const niv = $$('.niveau', sec), rects = $$('.tc-niveau', sec), svg = $('.tour-coupe', sec);
    let cour = -1;
    const poser = (p) => {
      const i = Math.min(3, Math.floor(p * 4.2));
      if (i === cour) return; cour = i;
      niv.forEach((li, k) => li.classList.toggle('allume', k === i));
      rects.forEach((r, k) => r.classList.toggle('allume', k === i));
      svg.style.setProperty('--eau-tour', i === 0 ? '1' : '0');
    };
    ST.create({ trigger: sec, start: 'top 60%', end: 'bottom 70%', onUpdate: (s) => poser(s.progress), onRefresh: (s) => poser(s.progress) });
    const bulles = $$('.tc-bulle', sec);
    boucle(svg, (dt, t) => bulles.forEach((b, i) => { const k = (t * 0.5 + i / bulles.length) % 1; b.setAttribute('transform', `translate(${Math.sin(t * 2 + i) * 3} ${-k * 34})`); }));
    if (gsap) gsap.fromTo(svg, { '--tc-y': 30 }, { '--tc-y': -30, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    poser(0);
  }
}

/* ---------- Carte cadeau ---------- */
async function carteCadeau() {
  const root = $('[data-module="carte-cadeau-qui-se-compose"]');
  if (!root) return;
  const sc = $('.ccq__scene', root);
  if (sc && gsap && ST) gsap.fromTo(sc, { '--flotte': 24 }, { '--flotte': -24, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 } });
  const fil = $('.etapes-cadeau');
  if (fil && gsap && ST) gsap.fromTo(fil, { '--fil-etapes': 0 }, { '--fil-etapes': 1, ease: 'none', scrollTrigger: { trigger: fil, start: 'top 80%', end: 'bottom 60%', scrub: 0.6 } });
  try { const m = await import('./modules/carte-cadeau.js?v=4'); await m.init(root, { min: 175, max: 300 }); } catch (e) { console.error('[carte cadeau]', e); }
}

/* ---------- Contact : la demande en trois étapes ---------- */
function demande() {
  const f = $('[data-etapes]');
  if (!f) return;
  const etapes = $$('.etape', f), pastilles = $$('.demande-etapes li');
  const recap = $('[data-recap]', f);
  const montrer = (n) => {
    etapes.forEach((e, i) => e.classList.toggle('courante', i === n));
    pastilles.forEach((p, i) => p.classList.toggle('actif', i === n));
    if (n === 2 && recap) {
      const v = (k) => (f.elements[k] && f.elements[k].value || '').trim();
      const sujet = f.elements.sujet.selectedOptions[0]?.textContent || '';
      recap.textContent = [sujet, v('date'), v('invites') && `${v('invites')} invités`, v('nom'), v('email')].filter(Boolean).join(' · ');
    }
  };
  const valide = (fs) => {
    let ok = true;
    $$('[required]', fs).forEach((c) => { if (!c.value.trim() || (c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.value.trim()))) { ok = false; c.setAttribute('aria-invalid', 'true'); } else c.removeAttribute('aria-invalid'); });
    if (!ok) { const p = fs.querySelector('[aria-invalid="true"]'); p && p.focus(); }
    return ok;
  };
  etapes.forEach((fs, i) => {
    fs.querySelectorAll('[data-suivant]').forEach((b) => b.addEventListener('click', () => { if (valide(fs)) { montrer(i + 1); (etapes[i + 1].querySelector('input, select, textarea') || etapes[i + 1]).focus(); window.ScrollTrigger && window.ScrollTrigger.refresh(); } }));
    fs.querySelectorAll('[data-precedent]').forEach((b) => b.addEventListener('click', () => { montrer(i - 1); (etapes[i - 1].querySelector('input, select, textarea') || etapes[i - 1]).focus(); window.ScrollTrigger && window.ScrollTrigger.refresh(); }));
  });
  montrer(0);
}

/* Arrivée sur une ancre (/le-chateau#histoire) : pendant ses mesures, ScrollTrigger remonte la page en haut puis
   la remet où elle était ; si une mesure commence avant le saut du navigateur vers l'ancre, la page reste en haut.
   Après chaque mesure, tant que le visiteur n'a pas bougé, on revise l'ancre. Pas au retour arrière (position rendue). */
function garderAncre() {
  if (!ST || !location.hash) return;
  const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (nav && nav.type === 'back_forward') return;
  let cible = null;
  try { cible = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch {}
  if (!cible) return;
  let bouge = false;
  const stop = () => { bouge = true; };
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((t) => addEventListener(t, stop, { once: true, passive: true }));
  const viser = () => {
    if (bouge) return;
    /* Même règle que le socle : sous l'en-tête, ou tout en haut pour une scène qui cache l'en-tête. */
    const marge = cible.closest('[data-entete-cache], [data-fx="plein-ecran"]') ? 0 : parseFloat(getComputedStyle(cible).scrollMarginTop) || 0;
    const top = cible.getBoundingClientRect().top;
    if (Math.abs(top - marge) > 60) window.scrollTo({ top: window.scrollY + top - marge, behavior: 'instant' });
  };
  ST.addEventListener('refresh', viser);
  setTimeout(() => ST.removeEventListener('refresh', viser), 5000);
}

demarrer({
  preparer() {
    garderAncre();
    chateau();
    mariages();
    hebergements();
    carteCadeau();
    demande();
    pierresDuFort();
    brume();
    portes();
    panier();
    cote();
    saisons();
    entrees();
    routes();
  },
  /* Intro (moins de 3 s) : fond cèdre, blason doré, nom, trait, une ligne ; puis le blason glisse jusqu'au blason
     de la page et le panneau s'ouvre en cercle depuis lui (versObjet, fin à 2,3 s). */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-nom', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.1)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.55 }, 0.35)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.55)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.95);
    versObjet(tl, { a: 1.0 });
    arriveePage(tl, 1.5);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.ot-ligne, .ouverture-intro, .ouverture-actions, .ouverture-info, [data-arrivee-page]', { opacity: 1, y: 0 });
  },
  arrivee() {
    if (!gsap) return;
    arriveePage(gsap.timeline({ delay: 0.12, defaults: { ease: 'power3.out' } }), 0);
  },
});

/* Premier écran de chaque page : lignes du titre, puis texte, actions et information clé. */
function arriveePage(tl, t) {
  if ($('.ot-ligne')) {
    tl.fromTo('.ot-ligne', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 }, t)
      .fromTo('.ouverture-intro, .ouverture-actions, .ouverture-info', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, t + 0.2);
  }
  const autres = $$('[data-arrivee-page]');
  if (autres.length) tl.fromTo(autres, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, t);
  return tl;
}
