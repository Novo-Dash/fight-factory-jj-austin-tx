/*
 * Natal 2026: the seasonal layer that sits ON the landing page without touching it.
 *
 * Three looks that talk to each other (same snow, same gold, same felt volume) and
 * differ in what lives on the frame:
 *   a  Neve      snow ledge under the navbar, snowy pines, snowman
 *   b  Pinheiro  pine garland under the navbar, snowy pines, candy canes, small reindeer
 *   c  Doces     candy ribbon under the navbar, stocking, gifts, decorated tree,
 *                and the navbar's dropdown wrapped too (the one Lucas picked, 24/11)
 * Every stand-alone booking button gets snow that fits its real shape, and a
 * drawer with a short line that opens when it comes into view and on hover.
 *
 * The rules it keeps (from the Halloween rounds, 10/2026):
 *  - nothing clickable is covered: the layer is pointer-events none and sits under the
 *    header, so menus, dropdowns and the mobile sheet always paint above it;
 *  - the theme frames the viewport: left, right, bottom corners and the navbar edges,
 *    pieces bleed off the edge (peeking in) instead of walking into the content;
 *  - only a WIDTH change rebuilds it (the mobile address bar changes the height on
 *    every scroll and must not replay the entrance);
 *  - prefers-reduced-motion gets the finished frame, standing still.
 */
import * as A from './art';
import { sleighIntro, INTRO_MIN_WIDTH } from './intro';
import { mountFormCard } from './card';
import './natal.css';

export type Variant = 'a' | 'b' | 'c';

export interface NatalConfig {
  variant: Variant;
  /** the fixed header of the page */
  header: string;
  /** every booking button; the default covers the kit's #book/#start and data-book */
  cta?: string;
  /** dropdown panels and mobile sheets to dress (CSS only, never DOM) */
  dropdowns?: string[];
  /** header z-index; the layer goes one under it */
  headerZ?: number;
  /** z-index for the bottom scenes, when the page has a fixed effect above the layer
      (Campos: a bottom blur at 1100). The whole layer hides while the booking form is open. */
  bottomZ?: number;
  /** play the sleigh opening before the frame comes in (variation a test, 24/11) */
  intro?: boolean;
  /** academy name on the Christmas card in the booking form; defaults to the name in the kit's panel */
  academy?: string;
}

const DEFAULT_CTA = 'a[href="#book"], a[href="#start"], [data-book]';

const PALETTE = {
  a: { flake: '#9db6cf', flakeAlpha: 0.85 },
  b: { flake: '#ffffff', flakeAlpha: 0.9 },
  c: { flake: '#ffffff', flakeAlpha: 0.9 },
};

const svg = (vb: string, inner: string, cls = '', style = '') =>
  `<svg class="${cls}" viewBox="${vb}" style="${style}" overflow="visible" aria-hidden="true" focusable="false">${inner}</svg>`;

/* ------------------------------------------------------------------ scenes */

/** a pendant hanging from the navbar edge: thread + ornament, swaying from its hook */
function pendant(len: number, art: string, vb: string, w: number, delay: number, thread = '#c9a24c') {
  return `<div class="xm-pend" style="--len:${len}px;--d:${delay}s">
    <i class="xm-thread" style="background:${thread}"></i>
    ${svg(vb, art, 'xm-pend-art', `width:${w}px`)}
  </div>`;
}

function corners(v: Variant) {
  const cane = (pos: string, cls = '') => svg('0 0 60 150', A.candyCane(), `xm-p xm-cane ${cls}`, pos);
  if (v === 'a') {
    return {
      bl: `
        ${svg('0 0 100 130', A.pine(11, { back: true }), 'xm-p xm-p--back xm-tree', 'left:46%;width:40%;bottom:12%')}
        ${svg('0 0 100 130', A.pine(3, {}), 'xm-p xm-tree', 'left:-4%;width:62%;bottom:8%')}
        ${svg('0 0 100 100', A.gift('url(#xm-felt-red)', '#e6b85a', true), 'xm-p xm-p--pop', 'left:44%;width:26%;bottom:6%')}
        ${mound(260, 40, 4)}`,
      br: `
        ${svg('0 0 100 130', A.pine(7, { back: true }), 'xm-p xm-p--back xm-tree', 'right:-6%;width:52%;bottom:14%')}
        ${svg('0 0 120 160', A.snowman(), 'xm-p xm-snowman', 'right:30%;width:52%;bottom:7%')}
        ${mound(260, 40, 9)}`,
    };
  }
  if (v === 'b') {
    return {
      bl: `
        ${svg('0 0 100 130', A.pine(21, {}), 'xm-p xm-tree', 'left:-6%;width:56%;bottom:9%')}
        ${svg('0 0 160 150', A.reindeer(), 'xm-p xm-deer', 'left:36%;width:56%;bottom:7%')}
        ${cane('left:30%;width:12%;bottom:10%')}
        ${mound(260, 40, 14)}`,
      br: `
        ${svg('0 0 100 130', A.pine(5, { back: true }), 'xm-p xm-p--back xm-tree', 'right:30%;width:40%;bottom:12%')}
        ${svg('0 0 100 130', A.pine(9, {}), 'xm-p xm-tree', 'right:-6%;width:58%;bottom:8%')}
        ${cane('right:52%;width:12%;bottom:9%', 'xm-cane--r')}
        ${svg('0 0 100 100', A.gift('url(#xm-felt-red)', '#e6b85a', true), 'xm-p xm-p--pop', 'right:62%;width:24%;bottom:6%')}
        ${mound(260, 40, 17)}`,
    };
  }
  return {
    bl: `
      ${cane('left:2%;width:15%;bottom:12%')}
      ${svg('0 0 100 100', A.gift('url(#xm-felt-red)', '#e6b85a', true), 'xm-p xm-p--pop', 'left:10%;width:46%;bottom:6%')}
      ${svg('0 0 100 100', A.gift('url(#xm-felt-green)', '#d81f2a'), 'xm-p xm-p--pop', 'left:48%;width:30%;bottom:6%;--pd:.12s')}
      ${svg('0 0 100 100', A.gift('url(#xm-cream)', '#d81f2a'), 'xm-p xm-p--pop', 'left:20%;width:26%;bottom:40%;--pd:.24s')}
      ${mound(260, 40, 23)}`,
    br: `
      ${svg('0 0 100 130', A.pine(9, { decor: true, star: true }), 'xm-p xm-tree', 'right:-8%;width:70%;bottom:9%')}
      ${svg('0 0 100 100', A.gift('url(#xm-felt-green)', '#e6b85a'), 'xm-p xm-p--pop', 'right:52%;width:24%;bottom:6%')}
      ${mound(260, 40, 29)}`,
  };
}

/** the snow the scene stands on: a rounded heap that runs off the screen edge */
function mound(w: number, h: number, seed: number) {
  const r = A.rng(seed);
  const a = 0.3 + r() * 0.15;
  const d = `M0,${h} L0,${h * a} C${w * 0.25},${-h * 0.15} ${w * 0.55},${h * (0.05 + r() * 0.2)} ${w * 0.78},${h * 0.45} C${w * 0.88},${h * 0.62} ${w * 0.95},${h * 0.8} ${w},${h} Z`;
  return `<svg class="xm-mound" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${d}" fill="#6d879c" opacity=".35" transform="translate(0 -3)"/>
    <path d="${d}" fill="url(#xm-snow)"/>
  </svg>`;
}

function pendants(v: Variant) {
  if (v === 'a') {
    return {
      l: pendant(70, A.bauble('url(#xm-red)'), '-24 -30 48 56', 34, 0.1, '#b9a07a') + pendant(28, A.snowflake(30, '', '#8eaac4').replace(/<\/?svg[^>]*>/g, ''), '-24 -24 48 48', 26, 0.35, '#b9c7d4'),
      r: pendant(40, A.bauble('url(#xm-goldball)', '#fff'), '-24 -30 48 56', 30, 0.2, '#b9a07a') + pendant(84, A.bauble('url(#xm-green)'), '-24 -30 48 56', 34, 0.45, '#b9a07a'),
    };
  }
  if (v === 'b') {
    return {
      l: pendant(8, A.candyCane(), '0 0 60 150', 18, 0.1, '#d9a647') + pendant(54, A.starOrnament(), '-26 -26 52 52', 30, 0.35),
      r: pendant(40, A.starOrnament(), '-26 -26 52 52', 26, 0.25) + pendant(10, A.candyCane(), '0 0 60 150', 18, 0.5, '#d9a647'),
    };
  }
  return {
    l: pendant(6, A.candyCane(), '0 0 60 150', 22, 0.1, '#e6b85a') + pendant(66, A.bauble('url(#xm-red)'), '-24 -30 48 56', 32, 0.35, '#e6b85a'),
    r: pendant(18, A.stocking(), '0 0 100 150', 62, 0.2, 'transparent') ,
  };
}

/* ------------------------------------------------------------------ the strip under the navbar */

function navStrip(v: Variant, w: number) {
  const holly = svg('-30 -30 60 50', A.holly(), 'xm-nav-holly xm-nav-holly--l') + svg('-30 -30 60 50', A.holly(), 'xm-nav-holly xm-nav-holly--r');
  if (v === 'a') return A.snowCap(w + 20, 18, 31) + holly;
  if (v === 'b') return A.garland(w, 5, w < 700 ? 150 : 260);
  return `<div class="xm-ribbon"></div>${holly}`;
}

/* ------------------------------------------------------------------ CTA dressing */

/** snow resting on the button's top edge: the whole width for a pill, up to where the
    point starts for a clipped arrow button (the bow of round 1 was retired: "infantil") */
function ctaArt(v: Variant, w: number, h: number, radius: number, top: [number, number]) {
  const T = Math.max(5, Math.min(9, h * 0.17));
  return `<div style="position:absolute;left:${top[0] - A.SNOW_PAD}px;top:${-T - 6}px">${A.buttonSnow(top[1] - top[0], h, radius, Math.round(w * 7 + h), v === 'a')}</div>`;
}

/** the button's real outline: a clip-path polygon when it has one, else its rounded box */
type Shape = { poly: [number, number][] | null; top: [number, number]; insetR: number };
function shapeOf(el: HTMLElement, w: number, h: number): Shape {
  const cp = getComputedStyle(el).clipPath;
  const m = /^polygon\((.*)\)$/.exec(cp || '');
  if (!m) return { poly: null, top: [0, w], insetR: 0 };
  const len = (t: string, size: number): number => {
    t = t.trim();
    const c = /^calc\((.*)\)$/.exec(t);
    if (c) {
      const parts = c[1].split(/\s+([+-])\s+/);
      let acc = len(parts[0], size);
      for (let k = 1; k < parts.length; k += 2) acc += (parts[k] === '-' ? -1 : 1) * len(parts[k + 1], size);
      return acc;
    }
    if (t.endsWith('%')) return (parseFloat(t) / 100) * size;
    return parseFloat(t) || 0;
  };
  const poly = m[1].split(',').map((p) => {
    const [x, y] = p.trim().split(/\s+(?![^(]*\))/);
    return [len(x, w), len(y, h)] as [number, number];
  });
  const topXs = poly.filter(([, y]) => y <= 0.5).map(([x]) => x);
  const botXs = poly.filter(([, y]) => y >= h - 0.5).map(([x]) => x);
  return {
    poly,
    top: topXs.length >= 2 ? [Math.min(...topXs), Math.max(...topXs)] : [0, w],
    insetR: botXs.length ? w - Math.max(...botXs) : 0,
  };
}

/* the drawer: two tabs that slide out from behind the button, an icon above on the left
   and a short line below on the right (the Halloween effect, 10/2026). A mask with the
   button's exact shape hides the part that is "behind" it. */
const FX_PAD_X = 40;
const FX_PAD_Y = 64;
const FX_TUCK = 12;
const FX_TOP_H = 44;
const PHRASES = ['Merry Christmas!', 'Ho ho ho!', 'Happy holidays!'];
function fxIcon(v: Variant) {
  if (v === 'a') return A.snowflake(26, '', '#ffffff');
  if (v === 'b') return svg('-30 -30 60 50', A.holly(), '', 'width:30px');
  return svg('-30 -30 60 50', A.holly(), '', 'width:30px');
}
function drawer(v: Variant, w: number, h: number, R: number, i: number, sh: Shape) {
  const W = w + 2 * FX_PAD_X;
  const H = h + 2 * FX_PAD_Y;
  const x = FX_PAD_X;
  const y = FX_PAD_Y;
  const hole = sh.poly
    ? `M${sh.poly.map(([px, py]) => `${x + px} ${y + py}`).join('L')}Z`
    : `M${x + R} ${y}H${x + w - R}A${R} ${R} 0 0 1 ${x + w} ${y + R}V${y + h - R}A${R} ${R} 0 0 1 ${x + w - R} ${y + h}H${x + R}A${R} ${R} 0 0 1 ${x} ${y + h - R}V${y + R}A${R} ${R} 0 0 1 ${x + R} ${y}Z`;
  const m = `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}'><path fill='#000' fill-rule='evenodd' d='M0 0H${W}V${H}H0Z${hole}'/></svg>`;
  const url = `url("data:image/svg+xml;utf8,${encodeURIComponent(m)}")`;
  const side = Math.max(6, R - 6);
  return `<div class="xm-fx" data-mask="${encodeURIComponent(url)}" style="left:${-x}px;top:${-y}px;width:${W}px;height:${H}px">
    <div class="xm-fx-tab xm-fx-tab--top" style="left:${x + side}px;top:${y + FX_TUCK - FX_TOP_H}px">${fxIcon(v)}<span>${PHRASES[i % PHRASES.length]}</span></div>
    <div class="xm-fx-tab xm-fx-tab--bot" style="right:${x + side + sh.insetR}px;top:${y + h - FX_TUCK}px">${PHRASES[i % PHRASES.length]}</div>
  </div>`;
}


/* ------------------------------------------------------------------ snowfall */

function snowfall(canvas: HTMLCanvasElement, v: Variant, topOf: () => number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const dpr = Math.min(2, devicePixelRatio || 1);
  let w = 0;
  let h = 0;
  const mobile = innerWidth < 768;
  const N = mobile ? 26 : 64;
  const flakes = Array.from({ length: N }, () => ({ x: 0, y: 0, r: 0, s: 0, p: 0 }));
  const seed = (fl: (typeof flakes)[0], anywhere: boolean) => {
    // born only near the left or right edge: the snow frames, it never rains on the copy
    const side = Math.random() < 0.5 ? 0 : 1;
    const band = w * (mobile ? 0.16 : 0.2);
    fl.x = side ? w - Math.random() * band : Math.random() * band;
    fl.y = anywhere ? Math.random() * h : topOf() - 10;
    fl.r = 0.8 + Math.random() * (mobile ? 1.8 : 2.6);
    fl.s = 0.25 + Math.random() * 0.7 + fl.r * 0.12;
    fl.p = Math.random() * Math.PI * 2;
  };
  const size = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  size();
  flakes.forEach((fl) => seed(fl, true));
  const { flake, flakeAlpha } = PALETTE[v];
  let raf = 0;
  let last = performance.now();
  const tick = (now: number) => {
    const dt = Math.min(48, now - last) / 16.7;
    last = now;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = flake;
    const top = topOf();
    for (const fl of flakes) {
      fl.y += fl.s * dt;
      fl.p += 0.012 * dt;
      fl.x += Math.sin(fl.p) * 0.25 * dt;
      if (fl.y > h + 6) seed(fl, false);
      if (fl.y < top) continue;
      // fade toward the middle of the screen
      const edge = Math.min(fl.x, w - fl.x) / w;
      const a = flakeAlpha * Math.max(0, Math.min(1, (0.24 - edge) / 0.1)) * Math.min(1, (fl.y - top) / 40);
      if (a <= 0.02) continue;
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  };
  const vis = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  document.addEventListener('visibilitychange', vis);
  vis();
  return () => {
    cancelAnimationFrame(raf);
    document.removeEventListener('visibilitychange', vis);
  };
}

/* ------------------------------------------------------------------ dropdowns (CSS only) */

function dropdownCss(v: Variant, sels: string[]) {
  if (!sels.length) return '';
  const cap = A.snowCap(260, 16, 77).replace('class="xm-cap"', `xmlns="http://www.w3.org/2000/svg"`);
  const defs = A.DEFS.replace(/<\/?svg[^>]*>/g, '');
  const capUri = `url("data:image/svg+xml,${encodeURIComponent(cap.replace('>', `>${defs}`))}")`;
  const hollySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -30 60 50">${defs}${A.holly()}</svg>`;
  const hollyUri = `url("data:image/svg+xml,${encodeURIComponent(hollySvg)}")`;
  const before = sels.map((x) => `${x}::before`).join(',');
  const after = sels.map((x) => `${x}::after`).join(',');
  return `
  ${before}{content:"";position:absolute;left:-6px;right:-6px;top:-13px;height:26px;background:${capUri} 0 0/100% 100% no-repeat;pointer-events:none;z-index:2;filter:drop-shadow(0 2px 2px rgba(0,0,0,.18))}
  ${after}{content:"";position:absolute;right:-14px;top:-20px;width:${v === 'c' ? 54 : 44}px;height:44px;background:${hollyUri} center/contain no-repeat;pointer-events:none;z-index:3;transform:rotate(12deg)}`;
}

/* ------------------------------------------------------------------ mount */

export function mountNatal(cfg: NatalConfig): () => void {
  const v = cfg.variant;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctaSel = cfg.cta ?? DEFAULT_CTA;
  const header = () => document.querySelector<HTMLElement>(cfg.header);
  const z = cfg.headerZ ?? 50;

  const style = document.createElement('style');
  style.dataset.xm = '';
  style.textContent = dropdownCss(v, cfg.dropdowns ?? []);
  document.head.appendChild(style);
  document.documentElement.classList.add('xm-on', `xm-on--${v}`);

  // low layer: under the header, over the page
  const root = document.createElement('div');
  root.className = `xm xm--${v}`;
  root.setAttribute('aria-hidden', 'true');
  root.style.zIndex = String(z - 1);
  // top layer: only the dressing of the header's own button, which sits inside the bar
  const top = document.createElement('div');
  top.className = `xm-top xm--${v}`;
  top.setAttribute('aria-hidden', 'true');
  top.style.zIndex = String(z + 1);
  // document layer: buttons in the page, positioned in page coordinates so they scroll natively
  const doc = document.createElement('div');
  doc.className = `xm-doc xm--${v}`;
  doc.setAttribute('aria-hidden', 'true');
  doc.style.zIndex = String(z - 2);

  // bottom layer: corner scenes and the drift
  const bottom = document.createElement('div');
  bottom.className = `xm xm-bottom xm--${v}`;
  bottom.setAttribute('aria-hidden', 'true');
  bottom.style.zIndex = String(cfg.bottomZ ?? z - 1);

  document.body.append(root, bottom, top, doc);

  // the booking form (kit modal at z 1000, scroll locked on body) always wins: hide while open
  let mraf = 0;
  const checkModal = () => {
    cancelAnimationFrame(mraf);
    mraf = requestAnimationFrame(() => {
      const open = !!document.querySelector('.nd-overlay, [role="dialog"][aria-modal="true"]') || document.body.style.overflow === 'hidden';
      document.documentElement.classList.toggle('xm-hidden', open);
    });
  };
  const mo1 = new MutationObserver(checkModal);
  mo1.observe(document.body, { childList: true, subtree: true });
  const mo2 = new MutationObserver(checkModal);
  mo2.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });

  // the opening: large screens only, fresh top-of-page visit, never with reduced motion or a deep link
  const playIntro = !!cfg.intro && !reduce && innerWidth >= INTRO_MIN_WIDTH && scrollY < 10 && !location.hash;
  const introDone: Promise<void> = playIntro ? sleighIntro() : Promise.resolve();
  let stopSnow = () => {};
  let lastW = -1;
  let headBottom = 0;

  const measureHeader = () => {
    const hd = header();
    headBottom = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0;
    root.style.setProperty('--xm-top', `${headBottom}px`);
    // is the bar painted right now? (transparent over the hero on some pages, solid after scroll)
    const bg = hd ? getComputedStyle(hd).backgroundColor : '';
    const a = bg.startsWith('rgba') ? parseFloat(bg.split(',')[3]) : bg && bg !== 'transparent' ? 1 : 0;
    document.documentElement.classList.toggle('xm-solid', a >= 0.5);
  };

  const build = () => {
    lastW = innerWidth;
    measureHeader();
    const c = corners(v);
    const p = pendants(v);
    root.innerHTML = `${A.defsFor(v)}
      <canvas class="xm-snow"></canvas>
      ${v === 'a' ? '<i class="xm-band xm-band--l"></i><i class="xm-band xm-band--r"></i>' : ''}
      <div class="xm-nav">${navStrip(v, innerWidth)}</div>
      <div class="xm-pends xm-pends--l">${p.l}</div>
      <div class="xm-pends xm-pends--r">${p.r}</div>
`;
    bottom.innerHTML = `
      <div class="xm-corner xm-corner--bl">${c.bl}</div>
      <div class="xm-corner xm-corner--br">${c.br}</div>
      <svg class="xm-drift" viewBox="0 0 ${innerWidth} 26" preserveAspectRatio="none" aria-hidden="true">
        <path d="${A.driftPath(innerWidth, 26, 3)}" fill="#6d879c" opacity=".3" transform="translate(0 -2.5)"/>
        <path d="${A.driftPath(innerWidth, 26, 3)}" fill="url(#xm-snow)"/>
      </svg>`;
    stopSnow();
    if (!reduce) stopSnow = snowfall(root.querySelector('canvas')!, v, () => headBottom);
    dressed.forEach((d) => (d.key = ''));
    dressCtas();
    introDone.then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
      root.classList.add('is-in');
      bottom.classList.add('is-in');
    })));
  };

  /* ---------- buttons */
  type Dressed = { el: HTMLElement; deco: HTMLElement; fixed: boolean; host: HTMLElement | null; key: string; i: number; hot: boolean; t: number; last: number };
  let dressed: Dressed[] = [];
  let count = 0;

  /** a button inside a card, a carousel or a box gets nothing: only the stand-alone CTAs */
  const inCard = (el: HTMLElement) => {
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      if (/^(SECTION|MAIN|HEADER|FOOTER|NAV)$/.test(n.tagName) || n.classList.contains('xm-letter')) return false;
      const cs = getComputedStyle(n);
      if (/(auto|scroll)/.test(cs.overflowX)) return true;
      if (n.getBoundingClientRect().width > innerWidth * 0.8) continue;
      const bg = cs.backgroundColor;
      const filled = !!bg && bg !== 'transparent' && !/,\s*0\)$/.test(bg);
      const bordered = parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none' && !/,\s*0\)$/.test(cs.borderTopColor);
      if (filled || bordered || cs.boxShadow !== 'none' || cs.backgroundImage !== 'none') return true;
    }
    return false;
  };

  const isTrigger = (el: HTMLElement) => {
    if (el.hasAttribute('aria-expanded')) return false; // FAQ question that mentions "trial"
    if (el.closest('.xm-letter')) return true;
    // a button, not a schedule cell or a card that happens to link to the form
    if ((el.textContent || '').replace(/\s+/g, ' ').trim().length > 34) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    if (r.width < 60 || r.height < 24) return false;
    // hidden copies (closed mobile sheet, sticky bar parked off screen)
    let n: HTMLElement | null = el;
    let op = 1;
    while (n && n !== document.body) {
      const s = getComputedStyle(n);
      op *= parseFloat(s.opacity) || (s.opacity === '0' ? 0 : 1);
      if (s.pointerEvents === 'none' && n !== el) return false;
      n = n.parentElement;
    }
    if (op <= 0.5) return false;
    // looks like a button: a fill or a border of its own (a text link in the footer is not one)
    if (el.closest('footer')) return false;
    const own = getComputedStyle(el);
    const fill = own.backgroundColor !== 'transparent' && !/,\s*0\)$/.test(own.backgroundColor);
    const line = parseFloat(own.borderTopWidth) > 0 && !/,\s*0\)$/.test(own.borderTopColor);
    if (!fill && !line && own.backgroundImage === 'none') return false;
    const hd = header();
    return (!!hd && hd.contains(el)) || !inCard(el);
  };

  /** a button inside something GSAP moves or pins (a pinned hero whose copy slides while the
      next section covers it): the dressing must live in that block to move and be covered with it */
  const movingHost = (el: HTMLElement): HTMLElement | null => {
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.position === 'fixed' || cs.position === 'sticky' || n.classList.contains('pin-spacer')) return n.classList.contains('pin-spacer') ? (n.firstElementChild as HTMLElement) : n;
      if (cs.transform !== 'none' && cs.overflow === 'visible' && /^(fixed|sticky)$/.test(getComputedStyle(n.parentElement || n).position) === false) {
        // a transformed block counts only if a pinned/fixed ancestor sits above it
        for (let m = n.parentElement; m && m !== document.body; m = m.parentElement) {
          const ms = getComputedStyle(m);
          if (ms.position === 'fixed' || ms.position === 'sticky' || m.classList.contains('pin-spacer')) return n;
        }
      }
    }
    return null;
  };

  const placeDeco = (d: Dressed) => {
    const r = d.el.getBoundingClientRect();
    const radius = Math.min(parseFloat(getComputedStyle(d.el).borderTopLeftRadius) || 0, r.height / 2, r.width / 2);
    const key = `${Math.round(r.width)}x${Math.round(r.height)}`;
    if (key !== d.key) {
      d.key = key;
      const sh = shapeOf(d.el, r.width, r.height);
      d.deco.innerHTML = (d.fixed ? '' : drawer(v, r.width, r.height, radius, d.i, sh)) + ctaArt(v, r.width, r.height, radius, sh.top);
      const fx = d.deco.querySelector<HTMLElement>('.xm-fx');
      if (fx) {
        const m = decodeURIComponent(fx.dataset.mask || '');
        fx.style.setProperty('-webkit-mask-image', m);
        fx.style.setProperty('mask-image', m);
      }
    }
    let ox = d.fixed ? 0 : scrollX;
    let oy = d.fixed ? 0 : scrollY;
    if (d.host) {
      // riding inside a moving/pinned block: coordinates relative to it
      const hr = d.host.getBoundingClientRect();
      ox = -hr.left - d.host.clientLeft + d.host.scrollLeft;
      oy = -hr.top - d.host.clientTop + d.host.scrollTop;
    }
    d.deco.style.transform = `translate(${r.left + ox}px, ${r.top + oy}px)`;
    d.deco.style.opacity = r.width ? '' : '0';
  };

  // copy right under the button (a line of benefits, a caption): the line rides up with the icon
  const TEXT = 'p, li, span, h1, h2, h3, h4, small, figcaption, label, a, button';
  const textBelow = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    for (const fx of [0.35, 0.6, 0.85]) for (const dy of [10, 22, 34]) {
      const x = r.left + r.width * fx;
      const y = r.bottom + dy;
      if (y > innerHeight || y < 0) continue;
      for (const hit of document.elementsFromPoint(x, y)) {
        if ((hit as HTMLElement).closest('.xm, .xm-top, .xm-doc')) continue;
        if (hit === el || el.contains(hit)) break;
        const t = hit.closest(TEXT);
        if (t && (t.textContent || '').trim()) return true;
        break;
      }
    }
    return false;
  };
  const open = (d: Dressed, ms = 0) => {
    clearTimeout(d.t);
    d.deco.classList.toggle('fx-up', textBelow(d.el));
    d.deco.classList.add('is-open');
    if (ms) d.t = window.setTimeout(() => !d.hot && d.deco.classList.remove('is-open'), ms);
  };
  const close = (d: Dressed) => {
    clearTimeout(d.t);
    d.deco.classList.remove('is-open');
  };

  // the drawer also plays by itself: when a button comes into view it opens and quickly closes
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const d = dressed.find((x) => x.el === en.target);
      if (!d || d.fixed || reduce || !en.isIntersecting || en.intersectionRatio < 0.6) return;
      const now = performance.now();
      if (now - d.last < 5000) return;
      d.last = now;
      introDone.then(() => { d.t = window.setTimeout(() => open(d, 1500), 350); });
    });
  }, { threshold: [0, 0.6] });

  // incremental: keep what is dressed, add buttons that became visible (reveals), drop the gone
  const dressCtas = () => {
    const hd = header();
    const want = new Set<HTMLElement>();
    const all = [...document.querySelectorAll<HTMLElement>(ctaSel)];
    // a section with a crowd of form links is a schedule grid: its cells are not buttons
    const crowd = new Map<Element | null, number>();
    all.forEach((el) => {
      const s = el.closest('section');
      crowd.set(s, (crowd.get(s) ?? 0) + 1);
    });
    all.forEach((el) => {
      const s = el.closest('section');
      if (s && (crowd.get(s) ?? 0) > 5) return;
      if (isTrigger(el)) want.add(el);
    });
    dressed = dressed.filter((d) => {
      if (want.has(d.el) && d.el.isConnected) return true;
      io.unobserve(d.el);
      d.deco.remove();
      return false;
    });
    const have = new Set(dressed.map((d) => d.el));
    want.forEach((el) => {
      if (have.has(el)) return;
      const fixed = !!hd && hd.contains(el);
      const host = fixed ? null : movingHost(el);
      const deco = document.createElement('div');
      deco.className = host ? `xm-cta xm-cta--in xm--${v}` : 'xm-cta';
      deco.setAttribute('aria-hidden', 'true');
      (fixed ? top : host ?? doc).appendChild(deco);
      const d: Dressed = { el, deco, fixed, host, key: '', i: count++, hot: false, t: 0, last: -1e9 };
      el.addEventListener('pointerenter', () => { d.hot = true; deco.classList.add('is-hot'); if (!d.fixed) open(d); }, { passive: true });
      el.addEventListener('pointerleave', () => { d.hot = false; deco.classList.remove('is-hot'); close(d); }, { passive: true });
      dressed.push(d);
      if (!fixed) io.observe(el);
    });
    dressed.forEach(placeDeco);
  };

  const placeAll = () => dressed.forEach(placeDeco);

  /* ---------- events */
  let raf = 0;
  const schedule = (fn: () => void) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(fn);
  };
  const onResize = () => {
    if (innerWidth !== lastW) schedule(build);
    else schedule(() => {
      measureHeader();
      placeAll();
    });
  };
  let settle = 0;
  const onScroll = () => {
    // header buttons are fixed and never move; page buttons scroll natively. Only re-measure
    // once the scroll settles, for buttons a reveal animation moved after we placed them.
    clearTimeout(settle);
    settle = window.setTimeout(() => {
      measureHeader();
      dressCtas();
    }, 140);
  };
  addEventListener('resize', onResize, { passive: true });
  addEventListener('scroll', onScroll, { passive: true });

  // the page renders after us, reveals settle, fonts swap: dress again a few times
  const timers = [300, 1200, 2600, 4500].map((t) => window.setTimeout(() => {
    measureHeader();
    dressCtas();
  }, t));
  document.fonts?.ready.then(() => dressCtas());

  // page height changes (images, accordions) move every button below them
  const ro = new ResizeObserver(() => schedule(placeAll));
  ro.observe(document.body);

  // a click or a transition can move a button without the page changing height (an FAQ
  // opening inside a one-screen section that centers its content): follow every frame
  // for a moment, so the snow never comes unstuck from its button
  let burstUntil = 0;
  let burstRaf = 0;
  const burst = () => {
    burstUntil = performance.now() + 900;
    if (burstRaf) return;
    const tick = () => {
      placeAll();
      burstRaf = performance.now() < burstUntil ? requestAnimationFrame(tick) : 0;
    };
    burstRaf = requestAnimationFrame(tick);
  };
  document.addEventListener('click', burst, true);
  document.addEventListener('transitionrun', burst, true);

  // pointer parallax: a few pixels, corners only
  const onMove = (e: PointerEvent) => {
    const x = e.clientX / innerWidth - 0.5;
    bottom.style.setProperty('--mx', x.toFixed(3));
  };
  if (!reduce && matchMedia('(hover: hover)').matches) addEventListener('pointermove', onMove, { passive: true });

  build();
  const stopCard = mountFormCard(v, cfg.academy);

  return () => {
    stopCard();
    stopSnow();
    timers.forEach(clearTimeout);
    clearTimeout(settle);
    cancelAnimationFrame(raf);
    ro.disconnect();
    document.removeEventListener('click', burst, true);
    document.removeEventListener('transitionrun', burst, true);
    cancelAnimationFrame(burstRaf);
    io.disconnect();
    dressed.forEach((d) => clearTimeout(d.t));
    mo1.disconnect();
    mo2.disconnect();
    cancelAnimationFrame(mraf);
    bottom.remove();
    removeEventListener('resize', onResize);
    removeEventListener('scroll', onScroll);
    removeEventListener('pointermove', onMove);
    root.remove();
    top.remove();
    doc.remove();
    style.remove();
    document.documentElement.classList.remove('xm-on', `xm-on--${v}`, 'xm-solid', 'xm-hidden');
  };
}
