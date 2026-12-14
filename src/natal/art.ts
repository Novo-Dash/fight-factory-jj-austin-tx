/*
 * Natal 2026: the vector art, as SVG strings.
 *
 * Every piece is drawn here, by hand, in code: no image files, no AI images. The look
 * comes from the references Lucas collected on 24/11/2026: felt and clay volume (radial
 * light from the top left, soft contact shadow), snow that SETTLES on the top edge of
 * things and drips, candy stripes, and the thin gold line of the nutcracker ticket.
 *
 * All gradients live in one <defs> (DEFS) mounted once by the layer; url(#xm-*) works
 * across every SVG of the same document.
 */

/* deterministic noise, so a piece looks the same on every load */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => Math.round(n * 10) / 10;

export const DEFS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
  <linearGradient id="xm-pine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8a55"/><stop offset="1" stop-color="#134a2c"/></linearGradient>
  <linearGradient id="xm-pine-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f9c7a"/><stop offset="1" stop-color="#25604a"/></linearGradient>
  <linearGradient id="xm-pine-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
  <linearGradient id="xm-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f3f7fb"/><stop offset="1" stop-color="#dbe6ef"/></linearGradient>
  <radialGradient id="xm-snowball" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eef4f9"/><stop offset="1" stop-color="#c9d8e5"/></radialGradient>
  <radialGradient id="xm-red" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#ff6b6f"/><stop offset=".45" stop-color="#d81f2a"/><stop offset="1" stop-color="#8c0d16"/></radialGradient>
  <radialGradient id="xm-green" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#5cc58a"/><stop offset=".5" stop-color="#1f8a4c"/><stop offset="1" stop-color="#0f4d2a"/></radialGradient>
  <radialGradient id="xm-goldball" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#fff2c4"/><stop offset=".45" stop-color="#e3b452"/><stop offset="1" stop-color="#8f6216"/></radialGradient>
  <radialGradient id="xm-cream" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#fffdf6"/><stop offset=".6" stop-color="#f3ead6"/><stop offset="1" stop-color="#d9c9a6"/></radialGradient>
  <linearGradient id="xm-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#e6b85a"/><stop offset="1" stop-color="#a5741f"/></linearGradient>
  <linearGradient id="xm-gold-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".55" stop-color="#d9a647"/><stop offset="1" stop-color="#9c6b1c"/></linearGradient>
  <linearGradient id="xm-felt-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6343c"/><stop offset=".6" stop-color="#c41822"/><stop offset="1" stop-color="#8e0f17"/></linearGradient>
  <linearGradient id="xm-felt-green" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f9a5c"/><stop offset="1" stop-color="#14562f"/></linearGradient>
  <linearGradient id="xm-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b4226"/><stop offset=".5" stop-color="#8a5a35"/><stop offset="1" stop-color="#55331d"/></linearGradient>
  <linearGradient id="xm-carrot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffa64d"/><stop offset="1" stop-color="#e2620f"/></linearGradient>
  <radialGradient id="xm-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d6" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd36b" stop-opacity=".45"/><stop offset="1" stop-color="#ffb400" stop-opacity="0"/></radialGradient>
  <radialGradient id="xm-shadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#0b1a24" stop-opacity=".28"/><stop offset="1" stop-color="#0b1a24" stop-opacity="0"/></radialGradient>
  <pattern id="xm-candy" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="16" height="16" fill="#fff"/><rect width="8" height="16" fill="#d81f2a"/></pattern>
  <pattern id="xm-candy-g" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="16" height="16" fill="#fff"/><rect width="5" height="16" fill="#d81f2a"/><rect x="8" width="3" height="16" fill="#1f8a4c"/></pattern>
  <pattern id="xm-dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#fff" fill-opacity=".55"/><circle cx="9" cy="9" r="1.6" fill="#fff" fill-opacity=".55"/></pattern>
</defs></svg>`;

/* ------------------------------------------------------------------ snow */

/**
 * Snow that settled on a top edge and hangs over it: flat on top, lumpy underneath,
 * with the odd drip. `taper` rounds the two ends down to nothing, so it sits on a
 * pill-shaped button the way snow sits on a rounded roof.
 */
export function snowCapPath(w: number, h: number, seed: number, taper = 0) {
  // y = 0 is the edge the snow sits on. Mound above (to -0.5h), lumps below, drips lower.
  const r = rng(seed);
  const drop = (x: number) => {
    if (!taper) return 0;
    const d = Math.min(x, w - x);
    return d >= taper ? 0 : Math.pow(1 - d / taper, 1.6) * h * 0.75;
  };
  const out: string[] = [];
  out.push(`M0,${f(drop(0) + h * 0.12)}`);
  let x = 0;
  while (x < w) {
    const step = Math.min(w - x, 34 + r() * 56);
    const nx = x + step;
    const peak = -h * (0.32 + r() * 0.2);
    out.push(`C${f(x + step * 0.1)},${f(peak + drop(x))} ${f(nx - step * 0.1)},${f(peak + drop(nx))} ${f(nx)},${f(-h * 0.22 + drop(nx) + (nx >= w ? h * 0.34 : 0))}`);
    x = nx;
  }
  x = w;
  while (x > 0) {
    const step = Math.min(x, 14 + r() * 26);
    const nx = x - step;
    const yb = (xx: number) => h * 0.16 + drop(xx);
    if (r() < 0.2 && step > 16 && nx > 10 && x < w - 10) {
      const cx = x - step / 2;
      const dw = 3 + r() * 2.5;
      const dy = yb(cx) + h * (0.3 + r() * 0.4);
      out.push(`Q${f(x - step * 0.15)},${f(yb(x) + h * 0.12)} ${f(cx + dw)},${f(yb(cx) + h * 0.1)}`);
      out.push(`L${f(cx + dw * 0.85)},${f(dy - dw)}`);
      out.push(`A${f(dw)},${f(dw)} 0 0 1 ${f(cx - dw * 0.85)},${f(dy - dw)}`);
      out.push(`L${f(cx - dw)},${f(yb(cx) + h * 0.1)}`);
      out.push(`Q${f(nx + step * 0.15)},${f(yb(nx) + h * 0.12)} ${f(nx)},${f(yb(nx))}`);
    } else {
      out.push(`Q${f((x + nx) / 2)},${f(yb((x + nx) / 2) + h * (0.14 + r() * 0.16))} ${f(nx)},${f(yb(nx))}`);
    }
    x = nx;
  }
  out.push('Z');
  return out.join(' ');
}

/** the cap as a full SVG: blue-grey under-shadow, the snow, a lit top rim and sparkles */
export function snowCap(w: number, h: number, seed: number, taper = 0) {
  const d = snowCapPath(w, h, seed, taper);
  const r = rng(seed + 7);
  let sparkles = '';
  const n = Math.round(w / 70);
  for (let i = 0; i < n; i++) {
    sparkles += `<circle class="xm-tw" style="--d:${f(r() * 3)}s" cx="${f(10 + r() * (w - 20))}" cy="${f(-h * 0.3 + r() * h * 0.25)}" r="${f(0.8 + r() * 0.8)}" fill="#fff"/>`;
  }
  return `<svg class="xm-cap" width="${f(w)}" height="${f(h * 1.6)}" viewBox="0 ${f(-h * 0.6)} ${f(w)} ${f(h * 1.6)}" overflow="visible" aria-hidden="true">
    <path d="${d}" fill="#5f7a91" opacity=".32" transform="translate(0 ${f(Math.max(1.5, h * 0.08))})"/>
    <path d="${d}" fill="url(#xm-snow)"/>
    <path d="${d}" fill="none" stroke="#c6d5e2" stroke-width=".8" opacity=".9"/>
    ${sparkles}
  </svg>`;
}

/** a drift along the bottom edge: low rolling hills, no drips */
export function driftPath(w: number, h: number, seed: number) {
  const r = rng(seed);
  let d = `M0,${h} L0,${f(h * 0.55)}`;
  let x = 0;
  while (x < w) {
    const step = Math.min(w - x, 60 + r() * 120);
    const peak = h * (0.05 + r() * 0.45);
    d += ` Q${f(x + step / 2)},${f(peak)} ${f(x + step)},${f(h * (0.45 + r() * 0.2))}`;
    x += step;
  }
  return d + ` L${f(w)},${h} Z`;
}

export function snowflake(size: number, cls = '', color = '#fff') {
  const arm = `<path d="M0,0 V-20 M0,-8 L-5,-13 M0,-8 L5,-13 M0,-14 L-3.5,-17.5 M0,-14 L3.5,-17.5"/>`;
  let arms = '';
  for (let i = 0; i < 6; i++) arms += `<g transform="rotate(${i * 60})">${arm}</g>`;
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="-24 -24 48 48" aria-hidden="true"><g fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" opacity=".95">${arms}</g><circle r="2.6" fill="${color}"/></svg>`;
}

/* ------------------------------------------------------------------ trees */

/**
 * A snowy pine: tiers with scalloped hems, a lit left side, snow resting on every tier.
 * viewBox 0 0 100 130. `decor` hangs baubles and a gold star (the "decorated tree").
 */
export function pine(seed: number, o: { back?: boolean; snow?: boolean; decor?: boolean; star?: boolean } = {}) {
  const r = rng(seed);
  const fill = o.back ? 'url(#xm-pine-back)' : 'url(#xm-pine)';
  const tiers = 4;
  let body = '';
  let snow = '';
  let decor = '';
  for (let k = 0; k < tiers; k++) {
    const yt = 10 + k * 20;
    const yb = yt + 34 + k * 2;
    const hw = 15 + k * 11;
    const n = 3 + k;
    let d = `M50,${yt} C${f(50 - hw * 0.3)},${f(yt + 12)} ${f(50 - hw * 0.78)},${f(yb - 8)} ${f(50 - hw)},${f(yb)}`;
    for (let i = 0; i < n; i++) {
      const x0 = 50 - hw + (2 * hw * i) / n;
      const x1 = 50 - hw + (2 * hw * (i + 1)) / n;
      d += ` Q${f((x0 + x1) / 2)},${f(yb + 4 + r() * 2.5)} ${f(x1)},${f(yb)}`;
    }
    d += ` C${f(50 + hw * 0.78)},${f(yb - 8)} ${f(50 + hw * 0.3)},${f(yt + 12)} 50,${yt}Z`;
    body += `<path d="${d}" fill="${fill}"/><path d="${d}" fill="url(#xm-pine-side)"/>`;
    // a darker band under the next tier gives each tier its depth
    if (k > 0) body += `<path d="M${f(50 - hw * 0.62)},${f(yt + 7)} Q50,${f(yt + 13)} ${f(50 + hw * 0.62)},${f(yt + 7)}" stroke="#0b3420" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (o.snow !== false) {
      // snow on the tier: hugs the shoulders and ends in lumps
      const sw = hw * 0.74;
      const sy = yt + (yb - yt) * 0.5;
      let s = `M50,${f(yt - 1.5)} C${f(50 - sw * 0.35)},${f(yt + 8)} ${f(50 - sw * 0.85)},${f(sy - 6)} ${f(50 - sw)},${f(sy)}`;
      const m = 2 + k;
      for (let i = 0; i < m; i++) {
        const x0 = 50 - sw + (2 * sw * i) / m;
        const x1 = 50 - sw + (2 * sw * (i + 1)) / m;
        const dy = sy + 2 + r() * 4 + (r() < 0.3 ? 5 : 0);
        s += ` Q${f((x0 + x1) / 2)},${f(dy)} ${f(x1)},${f(sy - 1 + r() * 2)}`;
      }
      s += ` C${f(50 + sw * 0.85)},${f(sy - 6)} ${f(50 + sw * 0.35)},${f(yt + 8)} 50,${f(yt - 1.5)}Z`;
      snow += `<path d="${s}" fill="url(#xm-snow)"/><path d="${s}" fill="none" stroke="#b9cad8" stroke-width=".6"/>`;
    }
    if (o.decor) {
      const cols = ['url(#xm-red)', 'url(#xm-goldball)', 'url(#xm-red)', '#fff'];
      for (let i = 0; i < k + 1; i++) {
        const x = 50 - hw * 0.7 + (hw * 1.4 * (i + 0.5)) / (k + 1) + (r() - 0.5) * 4;
        const y = yb - 6 - r() * 4;
        decor += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2.6 + r() * 1.2)}" fill="${cols[(i + k) % cols.length]}"/><circle cx="${f(x - 0.9)}" cy="${f(y - 0.9)}" r=".8" fill="#fff" opacity=".8"/>`;
      }
    }
  }
  const trunk = `<rect x="44" y="${f(10 + 3 * 20 + 40)}" width="12" height="18" rx="2" fill="url(#xm-wood)"/>`;
  const star = o.star
    ? `<g class="xm-star-top" transform="translate(50 9)"><circle r="13" fill="url(#xm-glow)" class="xm-pulse"/>${starPath(8.5, 3.6, 'url(#xm-gold)', '#9c6b1c')}</g>`
    : '';
  return `${trunk}${body}${snow}${decor}${star}`;
}

export function starPath(R: number, r: number, fill: string, stroke = 'none') {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r : R;
    d += `${i ? 'L' : 'M'}${f(Math.cos(a) * rr)},${f(Math.sin(a) * rr)}`;
  }
  return `<path d="${d}Z" fill="${fill}" stroke="${stroke}" stroke-width=".8" stroke-linejoin="round"/>`;
}

/** four-point sparkle, the ticket's gold star */
export function sparkle(size: number, fill = 'url(#xm-gold)') {
  return `<svg class="xm-sparkle" width="${size}" height="${size}" viewBox="-10 -10 20 20" aria-hidden="true"><path d="M0,-10 C1,-2 2,-1 10,0 C2,1 1,2 0,10 C-1,2 -2,1 -10,0 C-2,-1 -1,-2 0,-10Z" fill="${fill}"/></svg>`;
}

/* ------------------------------------------------------------------ characters */

/** snowman peeking in: viewBox 0 0 120 160, felt beanie, knitted scarf, stick arm waving */
export function snowman() {
  return `
  <ellipse cx="60" cy="152" rx="46" ry="7" fill="url(#xm-shadow)"/>
  <g class="xm-arm-l"><path d="M30,82 L6,66 M14,71 L8,60 M16,72 L4,74" stroke="url(#xm-wood)" stroke-width="3.2" stroke-linecap="round" fill="none"/></g>
  <g class="xm-arm-r"><path d="M90,82 L114,62 M106,68 L112,57 M104,70 L117,72" stroke="url(#xm-wood)" stroke-width="3.2" stroke-linecap="round" fill="none"/></g>
  <circle cx="60" cy="118" r="34" fill="url(#xm-snowball)"/>
  <circle cx="60" cy="76" r="25" fill="url(#xm-snowball)"/>
  <circle cx="60" cy="88" r="2.6" fill="#2a2a2e"/><circle cx="60" cy="100" r="2.6" fill="#2a2a2e"/><circle cx="60" cy="112" r="2.6" fill="#2a2a2e"/>
  <g class="xm-head">
    <circle cx="60" cy="40" r="20" fill="url(#xm-snowball)"/>
    <g class="xm-blink"><circle cx="53" cy="37" r="2.4" fill="#1d1d21"/><circle cx="67" cy="37" r="2.4" fill="#1d1d21"/></g>
    <circle cx="52.3" cy="36.2" r=".7" fill="#fff"/><circle cx="66.3" cy="36.2" r=".7" fill="#fff"/>
    <path d="M60,42 L76,45 L60,46.5Z" fill="url(#xm-carrot)"/>
    <circle cx="50" cy="44" r="3" fill="#ff8a8a" opacity=".45"/><circle cx="70" cy="44" r="3" fill="#ff8a8a" opacity=".45"/>
    <path d="M53,50 Q60,54 67,50" stroke="#2a2a2e" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-dasharray="0.1 3.4"/>
    <path d="M38,30 C38,10 82,10 82,30 Z" fill="url(#xm-felt-red)"/>
    <path d="M40,22 C44,16 50,14 56,14" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none" stroke-linecap="round"/>
    <rect x="35" y="26" width="50" height="9" rx="4.5" fill="#fff"/>
    <path d="M37,30 H83" stroke="#dbe6ef" stroke-width="1" stroke-dasharray="2 2"/>
    <circle cx="60" cy="9" r="6" fill="url(#xm-snowball)"/>
  </g>
  <path d="M38,58 C46,64 74,64 82,58 L82,66 C74,72 46,72 38,66Z" fill="url(#xm-felt-green)"/>
  <path d="M38,62 C46,68 74,68 82,62" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 3" fill="none" opacity=".7"/>
  <g class="xm-scarf"><path d="M70,64 L74,92 L84,90 L78,63Z" fill="url(#xm-felt-green)"/>
  <path d="M73,72 L80,71 M74,80 L81,79" stroke="#d81f2a" stroke-width="3"/>
  <path d="M74,92 L75,97 M77,91.5 L78,96 M80,91 L81,95.5 M83,90.5 L84,95" stroke="#1f8a4c" stroke-width="1.4" stroke-linecap="round"/></g>`;
}

/**
 * Reindeer, standing, facing right. Gold, after the line art of the nutcracker ticket:
 * a filled silhouette with a cream hairline and a red ribbon with a bell.
 * viewBox 0 0 160 150.
 */
export function reindeer(gold = true) {
  const fill = gold ? 'url(#xm-gold-v)' : '#7a4a2a';
  const line = gold ? '#fff3cf' : '#4a2a14';
  const body = `M44,74 C54,63 90,62 103,66 C106,58 111,49 117,42 C120,38 126,35 132,37 C138,40 146,46 150,51 C152,55 149,58 144,58 C137,57 130,58 126,63 C121,70 118,79 116,86 C115,93 110,100 102,102 C88,106 66,106 52,102 C42,100 35,94 35,86 C34,80 36,76 41,73Z`;
  const legs = (o: number) => [
    // far legs first (darker), then near legs
    `<path d="M92,96 C95,104 97,112 95,120 L96,133 L90,133 L90,121 C89,113 88,106 86,100Z" fill="${fill}" opacity=".7"/>`,
    `<path d="M46,90 C52,102 50,112 44,121 L46,133 L40,133 L39,122 C42,114 40,104 36,96Z" fill="${fill}" opacity=".7"/>`,
    `<path d="M100,92 C104,100 108,108 107,118 L108,133 L102,133 L101,120 C99,112 96,104 96,98Z" fill="${fill}"/>`,
    `<path d="M58,92 C64,104 64,112 58,120 L60,133 L54,133 L52,121 C54,114 52,106 48,98Z" fill="${fill}"/>`,
  ].join('') + [[93, o], [43, o], [105, 0], [57, 0]].map(([x]) => `<path d="M${x - 3.6},133 h7.4 l1.2,6 h-9.8z" fill="#4a3210"/>`).join('');
  return `
  <ellipse cx="78" cy="143" rx="52" ry="5" fill="url(#xm-shadow)"/>
  <g class="xm-antlers" fill="none" stroke="${fill}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M125,39 C121,28 116,20 118,8"/><path d="M120,24 C115,22 111,18 108,11"/><path d="M118,14 C122,10 124,6 123,1"/>
    <path d="M131,38 C134,27 140,20 147,12"/><path d="M137,27 C142,25 147,24 152,25"/><path d="M143,17 C143,12 145,8 148,4"/>
  </g>
  ${legs(0)}
  <path class="xm-body" d="${body}" fill="${fill}"/>
  <path d="M118,70 C113,79 116,86 111,93 C119,89 121,80 118,70Z" fill="#fff3cf" opacity=".55"/>
  <path d="${body}" fill="none" stroke="${line}" stroke-width=".9" opacity=".55"/>
  <path d="M54,98 C70,102 86,102 100,98" stroke="${line}" stroke-width="1" fill="none" opacity=".5"/>
  <path d="M129,40 C124,37 119,37 116,40 C120,44 125,44 129,42Z" fill="${fill}" stroke="${line}" stroke-width=".8"/>
  <circle cx="139" cy="45" r="1.8" fill="#2b1a0c"/>
  <circle cx="149" cy="52.5" r="2.4" fill="#2b1a0c"/>
  <path d="M40,70 C36,64 38,60 42,62" stroke="${fill}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M106,68 C111,74 118,74 122,68" stroke="#c8202a" stroke-width="4.2" fill="none" stroke-linecap="round"/>
  <g class="xm-bell"><circle cx="114" cy="76" r="4.2" fill="url(#xm-goldball)"/><circle cx="114" cy="78" r="1" fill="#6b4810"/></g>`;
}

/* ------------------------------------------------------------------ objects */

/** gift box with ribbon and bow, viewBox 0 0 100 100, two palettes and an optional pattern */
export function gift(box: string, ribbon: string, pattern = false) {
  return `
  <ellipse cx="50" cy="96" rx="44" ry="4" fill="url(#xm-shadow)"/>
  <rect x="12" y="42" width="76" height="52" rx="4" fill="${box}"/>
  ${pattern ? `<rect x="12" y="42" width="76" height="52" rx="4" fill="url(#xm-dots)"/>` : ''}
  <rect x="12" y="42" width="76" height="52" rx="4" fill="url(#xm-pine-side)"/>
  <rect x="7" y="31" width="86" height="15" rx="3" fill="${box}"/>
  <rect x="7" y="31" width="86" height="15" rx="3" fill="#fff" opacity=".12"/>
  <rect x="7" y="43" width="86" height="3" fill="#000" opacity=".14"/>
  <rect x="44" y="31" width="12" height="63" fill="${ribbon}"/>
  <rect x="44" y="31" width="4" height="63" fill="#fff" opacity=".25"/>
  <g class="xm-bow">
    <path d="M50,31 C38,14 22,16 26,26 C29,33 42,32 50,31Z" fill="${ribbon}"/>
    <path d="M50,31 C62,14 78,16 74,26 C71,33 58,32 50,31Z" fill="${ribbon}"/>
    <path d="M32,22 C36,21 42,24 46,28" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M50,31 L42,46 M50,31 L58,46" stroke="${ribbon}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="50" cy="30" rx="6" ry="5" fill="${ribbon}"/><ellipse cx="48.5" cy="28.5" rx="2" ry="1.5" fill="#fff" opacity=".4"/>
  </g>`;
}

/** candy cane, viewBox 0 0 60 150 */
export function candyCane() {
  const d = 'M20,144 L20,40 C20,8 52,8 52,36';
  return `<path d="${d}" stroke="#a5121b" stroke-width="15" fill="none" stroke-linecap="round" transform="translate(1.5 2)" opacity=".35"/>
  <path d="${d}" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="${d}" stroke="#d81f2a" stroke-width="14" fill="none" stroke-dasharray="7 7"/>
  <path d="M16,140 L16,40 C16,16 32,12 40,13" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
}

/** felt stocking hanging by a loop, viewBox 0 0 100 150 */
export function stocking() {
  const body = 'M22,36 L66,36 L66,84 C66,96 76,102 86,108 C98,116 92,136 72,134 L40,132 C16,130 12,108 20,96 C22,92 22,88 22,84Z';
  return `
  <path d="M30,6 C22,6 22,22 30,26" stroke="#d81f2a" stroke-width="3" fill="none"/>
  <path d="${body}" fill="url(#xm-felt-red)"/>
  <path d="M66,96 C72,100 80,104 86,108 C98,116 92,136 72,134 L66,134 C78,128 80,112 66,104Z" fill="url(#xm-felt-green)"/>
  <path d="M20,98 C18,106 20,120 34,128 L40,132 C24,128 14,114 20,98Z" fill="url(#xm-felt-green)"/>
  <path d="${body}" fill="none" stroke="#ffe7b0" stroke-width="1.4" stroke-dasharray="3 3.2" transform="translate(50 84) scale(.9) translate(-50 -84)"/>
  <path d="M36,60 l4,-4 4,4 -4,4z M48,74 l4,-4 4,4 -4,4z M36,88 l4,-4 4,4 -4,4z" fill="#fff" opacity=".85"/>
  <rect x="14" y="16" width="60" height="24" rx="11" fill="url(#xm-snowball)"/>
  <path d="M18,26 q4,-5 8,0 q4,-5 8,0 q4,-5 8,0 q4,-5 8,0 q4,-5 8,0 q4,-5 8,0" stroke="#dce6ef" stroke-width="1.4" fill="none"/>
  <path d="M54,16 C56,4 64,-2 70,2 C66,6 62,10 60,16Z" fill="#fff"/>
  <path d="M60,14 L62,0" stroke="#d81f2a" stroke-width="6" stroke-linecap="round"/>
  <path d="M60,14 L62,0" stroke="#fff" stroke-width="6" stroke-dasharray="3 3"/>`;
}

const LEAF = 'M0,0 Q5,-10 11,-7 Q14,-15 22,-11 Q27,-18 34,-12 Q41,-15 48,-6 Q41,1 34,3 Q30,11 22,7 Q16,13 11,7 Q5,9 0,0Z';

/** holly sprig: two leaves and three berries, viewBox -30 -30 60 50 */
export function holly() {
  return `
  <g transform="rotate(-160) scale(.82 1.35)"><path d="${LEAF}" fill="url(#xm-felt-green)"/><path d="M2,0 Q24,-3 44,-5" stroke="#0e4626" stroke-width="1.2" fill="none"/></g>
  <g transform="rotate(-20) scale(.82 1.35)"><path d="${LEAF}" fill="url(#xm-felt-green)"/><path d="M2,0 Q24,-3 44,-5" stroke="#0e4626" stroke-width="1.2" fill="none"/></g>
  <circle cx="-5" cy="2" r="5.5" fill="url(#xm-red)"/><circle cx="5" cy="3" r="5.5" fill="url(#xm-red)"/><circle cx="0" cy="-6" r="5.5" fill="url(#xm-red)"/>
  <circle cx="-6.5" cy="0.5" r="1.4" fill="#fff" opacity=".75"/><circle cx="3.5" cy="1.5" r="1.4" fill="#fff" opacity=".75"/><circle cx="-1.5" cy="-7.5" r="1.4" fill="#fff" opacity=".75"/>`;
}

/** glass bauble with a band, viewBox -24 -30 48 56 (hook at 0,-30) */
export function bauble(fill: string, band = '#fff') {
  return `
  <circle cx="0" cy="2" r="20" fill="${fill}"/>
  <path d="M-19,-2 Q0,8 19,-2" stroke="${band}" stroke-width="2.4" fill="none" opacity=".8"/>
  <path d="M-19.6,5 Q0,15 19.6,5" stroke="${band}" stroke-width="1.2" fill="none" stroke-dasharray="1.5 3" stroke-linecap="round" opacity=".9"/>
  <ellipse cx="-7" cy="-7" rx="5" ry="7" fill="#fff" opacity=".35" transform="rotate(30 -7 -7)"/>
  <circle cx="-9" cy="-9" r="2" fill="#fff" opacity=".85"/>
  <rect x="-6" y="-22" width="12" height="7" rx="1.5" fill="url(#xm-gold)"/>
  <path d="M-6,-19 H6" stroke="#8f6216" stroke-width=".8"/>
  <circle cx="0" cy="-25" r="3.2" fill="none" stroke="url(#xm-gold)" stroke-width="1.6"/>`;
}

/** hanging gold star ornament with ticket-style inner line, viewBox -26 -26 52 52 */
export function starOrnament() {
  return `<circle r="24" fill="url(#xm-glow)" class="xm-pulse"/>
  ${starPath(18, 7.6, 'url(#xm-gold)', '#a5741f')}
  ${starPath(12, 5, 'none', '#fff6d6')}
  <circle r="2.2" fill="#fff6d6"/>`;
}

/* ------------------------------------------------------------------ lights */

/**
 * A string of lights hanging in swags between `points` (x positions, all at y=0).
 * Bulbs follow the tangent of the wire. Returns svg inner markup; bulbs carry
 * class xm-bulb and a --i index for the chase.
 */
export function lightString(w: number, sag: number, spacing: number, colors: string[], seed = 1, swag = 220) {
  const r = rng(seed);
  const n = Math.max(1, Math.round(w / swag));
  const seg = w / n;
  let wire = 'M0,0';
  for (let i = 0; i < n; i++) wire += ` Q${f(seg * i + seg / 2)},${f(sag * 2)} ${f(seg * (i + 1))},0`;
  let bulbs = '';
  let idx = 0;
  for (let i = 0; i < n; i++) {
    const x0 = seg * i;
    const m = Math.max(2, Math.round(seg / spacing));
    for (let j = 1; j < m; j++) {
      const t = j / m;
      const x = x0 + seg * t;
      const y = sag * 2 * 2 * t * (1 - t); // quadratic bezier with control at 2*sag
      const slope = (sag * 2 * 2 * (1 - 2 * t)) / seg;
      const ang = (Math.atan(slope) * 180) / Math.PI;
      const c = colors[idx % colors.length];
      const tilt = ang + (idx % 2 ? 14 : -14) + (r() - 0.5) * 8;
      bulbs += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(tilt)})"><g class="xm-bulb" style="--i:${idx};--c:${c}">
        <circle cx="0" cy="11" r="10" fill="${c}" class="xm-halo"/>
        <rect x="-2.6" y="0" width="5.2" height="4.4" rx="1" fill="#2c3a33"/>
        <path d="M0,3.6 C-4.4,4 -4.6,9.4 -3.4,12.4 C-2.4,15.4 2.4,15.4 3.4,12.4 C4.6,9.4 4.4,4 0,3.6Z" fill="${c}"/>
        <path d="M-1.6,6.2 C-2.4,7.6 -2.4,9.6 -1.8,11" stroke="#fff" stroke-opacity=".75" stroke-width="1.1" fill="none" stroke-linecap="round"/>
      </g></g>`;
      idx++;
    }
  }
  return `<path d="${wire}" stroke="#1f2a24" stroke-width="1.6" fill="none"/>${bulbs}`;
}

/* ------------------------------------------------------------------ gold line */

/** the ticket divider: line, diamond, ring with a star, diamond, line. viewBox 0 0 w 16 */
export function goldRule(w: number) {
  const c = w / 2;
  return `<svg width="${w}" height="16" viewBox="0 0 ${w} 16" aria-hidden="true" class="xm-rule">
    <path d="M6,8 H${f(c - 16)} M${f(c + 16)},8 H${f(w - 6)}" stroke="#d9a647" stroke-width="1.2"/>
    <path d="M6,11 H${f(c - 22)} M${f(c + 22)},11 H${f(w - 6)}" stroke="#d9a647" stroke-width=".6" opacity=".7"/>
    <path d="M0,8 l4,-4 4,4 -4,4z M${f(w - 8)},8 l4,-4 4,4 -4,4z" fill="url(#xm-gold)"/>
    <circle cx="${f(c)}" cy="8" r="7" fill="none" stroke="url(#xm-gold)" stroke-width="1"/>
    <g transform="translate(${f(c)} 8)">${starPath(4.6, 1.9, 'url(#xm-gold)')}</g>
  </svg>`;
}

/* ------------------------------------------------------------------ snow on a button */

let snowId = 0;

/**
 * Snow resting on a real button: built from the button's own outline (width, height,
 * corner radius), so it follows the curve of a pill and stops where the shoulder turns
 * down. Thick in the middle, thin at the ends, a lumpy top, the underside hugging the
 * button with a few short drips over its face, and a soft shadow cast onto the button.
 * The SVG origin is the button's top-left corner; it spills PAD px to each side.
 */
export const SNOW_PAD = 10;
export function buttonSnow(w: number, h: number, radius: number, seed: number, blue = false) {
  const r = rng(seed);
  const R = Math.max(0, Math.min(radius, h / 2, w / 2));
  const T = Math.max(5, Math.min(9, h * 0.17));
  // outline over the top, left shoulder to right shoulder, with outward normals
  type P = { x: number; y: number; nx: number; ny: number };
  const pts: P[] = [];
  const arc = (cx: number, from: number, to: number) => {
    const n = Math.max(3, Math.round((Math.abs(to - from) * Math.PI / 180) * R / 2.5));
    for (let i = 0; i <= n; i++) {
      const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
      pts.push({ x: cx + R * Math.cos(a), y: R + R * Math.sin(a), nx: Math.cos(a), ny: Math.sin(a) });
    }
  };
  if (R >= 3) arc(R, 205, 270);
  const x0 = R >= 3 ? R : 1;
  const x1 = R >= 3 ? w - R : w - 1;
  for (let x = x0; x <= x1; x += 3) pts.push({ x, y: 0, nx: 0, ny: -1 });
  if (R >= 3) arc(w - R, 270, 335);
  // arc length, for an envelope that thins the snow to nothing at both ends
  const L: number[] = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const total = L[L.length - 1] || 1;
  const ss = (a: number, b: number, t: number) => {
    const k = Math.max(0, Math.min(1, (t - a) / (b - a)));
    return k * k * (3 - 2 * k);
  };
  const ph = [r() * 6.28, r() * 6.28, r() * 6.28];
  // round button: thin out along the shoulder; square button: run to the corner and curl over it
  const fade = Math.min(0.22, (R >= 3 ? R + 14 : 5) / total);
  const thick = (s: number) =>
    T * ss(0, fade, s) * (1 - ss(1 - fade, 1, s)) *
    (0.86 + 0.14 * Math.sin(s * 9 + ph[0]) + 0.1 * Math.sin(s * 23 + ph[1]) + 0.06 * Math.sin(s * 47 + ph[2]));
  // drips: short, round, only on the flat top
  const drips = Array.from({ length: Math.max(2, Math.round(w / 55)) }, () => ({
    x: x0 + 10 + r() * Math.max(1, x1 - x0 - 20),
    d: 2.5 + r() * 3.5,
    s: 2.2 + r() * 1.6,
  }));
  const drop = (p: P) => {
    if (p.ny !== -1) return 0;
    let d = 0;
    for (const q of drips) d = Math.max(d, q.d * Math.exp(-((p.x - q.x) ** 2) / (2 * q.s * q.s)));
    return d;
  };
  const outer = pts.map((p, i) => {
    const t = thick(L[i] / total);
    return `${f(p.x + p.nx * t)},${f(p.y + p.ny * t)}`;
  });
  const inner = pts.map((p) => {
    const d = drop(p);
    return `${f(p.x - p.nx * (0.6 + d))},${f(p.y - p.ny * (0.6 + d))}`;
  }).reverse();
  const d = `M${outer.join(' L')} L${inner.join(' L')}Z`;
  const contact = `M${pts.map((p) => `${f(p.x - p.nx * (0.6 + drop(p)))},${f(p.y - p.ny * (0.6 + drop(p)))}`).join(' L')}`;
  const id = `xmbs${++snowId}`;
  let sparks = '';
  for (let i = 0; i < Math.max(2, Math.round(w / 60)); i++) {
    const x = x0 + 6 + r() * Math.max(1, x1 - x0 - 12);
    sparks += `<circle class="xm-tw" style="--d:${f(r() * 2.5)}s" cx="${f(x)}" cy="${f(-T * (0.35 + r() * 0.4))}" r="${f(0.7 + r() * 0.6)}" fill="#fff"/>`;
  }
  const P = SNOW_PAD;
  return `<svg class="xm-bsnow" width="${f(w + 2 * P)}" height="${f(T + 16)}" viewBox="${-P} ${f(-T - 6)} ${f(w + 2 * P)} ${f(T + 16)}" overflow="visible" aria-hidden="true">
    <defs>
      <linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="${f(-T)}" x2="0" y2="6"><stop offset="0" stop-color="${blue ? '#f2f8ff' : '#ffffff'}"/><stop offset=".55" stop-color="${blue ? '#d9e9fa' : '#f4f8fc'}"/><stop offset="1" stop-color="${blue ? '#a9c8ea' : '#d6e3ee'}"/></linearGradient>
      <filter id="${id}f" x="-5%" y="-50%" width="110%" height="220%"><feGaussianBlur stdDeviation="1.3"/></filter>
    </defs>
    <path d="${d}" fill="#0b1826" opacity=".38" transform="translate(0 2.2)" filter="url(#${id}f)"/>
    <path d="${d}" fill="url(#${id}g)"/>
    <path d="${contact}" fill="none" stroke="${blue ? '#8fb2d8' : '#b7c9da'}" stroke-width=".9" stroke-linecap="round" opacity=".9"/>
    <path d="M${outer.slice(Math.round(outer.length * 0.18), Math.round(outer.length * 0.6)).join(' L')}" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".9" transform="translate(0 .8)"/>
    ${sparks}
  </svg>`;
}

/* ------------------------------------------------------------------ pine garland */

/**
 * A pine garland hanging in swags, with a dusting of snow, red berries and a red bow at
 * every hook. viewBox 0 -14 w 44. Needles are three paths (one per shade), so a full
 * width garland stays three nodes plus the ornaments.
 */
export function garland(w: number, seed: number, swag = 260) {
  const r = rng(seed);
  const n = Math.max(1, Math.round(w / swag));
  const seg = w / n;
  const sag = 9;
  const y = (x: number) => sag * Math.sin(Math.PI * ((x % seg) / seg));
  const shades = ['', '', ''];
  let snow = '';
  const step = w < 700 ? 7 : 6;
  for (let x = -6; x <= w + 6; x += step) {
    const by = y(Math.max(0, x));
    for (let k = 0; k < 6; k++) {
      const a = Math.PI * (0.05 + r() * 0.9) * (r() < 0.55 ? -1 : 1);
      const l = 7 + r() * 7;
      const ex = x + Math.cos(a) * l * 0.9;
      const ey = by + Math.sin(a) * l * 0.75 + 2;
      shades[k % 3] += `M${f(x)},${f(by)}L${f(ex)},${f(ey)}`;
      if (Math.sin(a) < -0.6 && r() < 0.13) snow += `M${f(ex - 1.5)},${f(ey + 0.5)}L${f(ex + 1.5)},${f(ey - 0.5)}`;
    }
  }
  const cols = ['#123f27', '#1d6b43', '#2f8a57'];
  let orn = '';
  for (let i = 0; i <= n; i++) {
    const x = seg * i;
    orn += `<g transform="translate(${f(x)} 2)">
      <path d="M0,0 C-6,-9 -15,-8 -13,-1 C-12,4 -5,3 0,0Z M0,0 C6,-9 15,-8 13,-1 C12,4 5,3 0,0Z" fill="url(#xm-red)"/>
      <path d="M-1,1 L-6,12 L-2,11 L-1,14 L1,2Z M1,1 L7,11 L3,11 L2,14 L-1,2Z" fill="#b3121c"/>
      <ellipse rx="3.4" ry="3" fill="#d81f2a"/></g>`;
    if (i < n) {
      const bx = x + seg * (0.3 + r() * 0.4);
      const yy = y(bx) + 3;
      orn += `<g transform="translate(${f(bx)} ${f(yy)})"><circle cx="-3" r="2.8" fill="url(#xm-red)"/><circle cx="3" cy=".6" r="2.8" fill="url(#xm-red)"/><circle cy="-3.4" r="2.8" fill="url(#xm-red)"/><circle cx="-3.8" cy="-.8" r=".8" fill="#fff" opacity=".7"/></g>`;
    }
  }
  return `<svg class="xm-garland" width="${w}" height="44" viewBox="0 -14 ${w} 44" overflow="visible" aria-hidden="true">
    ${shades.map((d, i) => `<path d="${d}" stroke="${cols[i]}" stroke-width="2.1" stroke-linecap="round" fill="none"/>`).join('')}
    <path d="${snow}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".92"/>
    ${orn}
  </svg>`;
}

/** the shared gradients, with the snow tinted ice blue on a white page (variation a) */
export function defsFor(v: string) {
  if (v !== 'a') return DEFS;
  return DEFS
    .replace('<stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f3f7fb"/><stop offset="1" stop-color="#dbe6ef"/>', '<stop offset="0" stop-color="#f2f8ff"/><stop offset=".6" stop-color="#d8e8f9"/><stop offset="1" stop-color="#aac9ea"/>')
    .replace('<stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eef4f9"/><stop offset="1" stop-color="#c9d8e5"/>', '<stop offset="0" stop-color="#f7fbff"/><stop offset=".6" stop-color="#dcebfa"/><stop offset="1" stop-color="#a3c3e6"/>');
}

/* ------------------------------------------------------------------ Santa's sleigh team (the intro) */

/** a reindeer in flight, facing right: front legs reaching, hind legs stretched back. viewBox -8 -10 132 72 */
function flyingDeer(cls: string) {
  const body = 'M20,40 C26,25 56,22 76,29 C83,24 89,17 96,12 C99,9 104,9 108,12 C113,15 118,18 119,21 C119,24 116,25 112,24 C107,24 103,25 100,29 C96,36 94,44 89,49 C82,55 68,57 54,56 C40,55 29,53 23,49 C17,46 15,43 20,40Z';
  return `<g class="${cls}">
    <g class="xm-legs-b" stroke="url(#xm-gold-v)" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M26,49 L12,54 L-1,52"/><path d="M82,51 L91,59 L103,61" opacity=".75"/>
    </g>
    <g class="xm-legs-f" stroke="url(#xm-gold-v)" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M32,52 L18,60 L5,62" opacity=".75"/><path d="M87,49 L99,55 L111,52"/>
    </g>
    <path d="M16,40 C10,36 8,34 10,30" stroke="url(#xm-gold-v)" stroke-width="5" stroke-linecap="round" fill="none"/>
    <g stroke="url(#xm-gold-v)" stroke-width="2.8" stroke-linecap="round" fill="none">
      <path d="M102,11 C99,4 96,0 97,-6"/><path d="M99,3 C95,2 92,-1 91,-4"/><path d="M107,11 C110,4 115,0 120,-3"/><path d="M112,4 C116,4 119,5 122,8"/>
    </g>
    <path d="${body}" fill="url(#xm-gold-v)"/>
    <path d="${body}" fill="none" stroke="#fff3cf" stroke-width=".8" opacity=".6"/>
    <path d="M100,14 C96,12 93,13 91,15 C94,17 97,17 100,16Z" fill="#c89536"/>
    <circle cx="108" cy="15.5" r="1.4" fill="#2b1a0c"/><circle cx="118.6" cy="21.6" r="1.8" fill="#2b1a0c"/>
    <path d="M90,22 C93,30 99,31 102,25" stroke="#c8202a" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <circle cx="95" cy="30" r="2.6" fill="url(#xm-goldball)"/>
  </g>`;
}

/** Santa in his sleigh with the sack, waving. viewBox -4 -16 164 118 */
function sleigh() {
  return `<g class="xm-sleigh">
    <path d="M6,96 L120,96 C140,96 150,86 148,74 C147,66 140,64 136,70" stroke="url(#xm-gold)" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M30,96 L34,84 M96,96 L92,84" stroke="url(#xm-gold)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="34" cy="32" r="17" fill="#8a5a35"/><path d="M22,22 C28,16 40,16 46,22" stroke="#5e3a1f" stroke-width="2" fill="none"/>
    <rect x="24" y="8" width="13" height="13" rx="2" fill="url(#xm-felt-green)"/><rect x="29.5" y="8" width="2.2" height="13" fill="#e6b85a"/>
    <rect x="36" y="12" width="11" height="11" rx="2" fill="url(#xm-felt-red)" transform="rotate(12 41 17)"/>
    <path d="M52,48 C50,30 58,18 72,16 C86,18 92,30 90,48Z" fill="url(#xm-felt-red)"/>
    <path d="M71,19 L71,48" stroke="#fff" stroke-width="3.2"/>
    <g class="xm-wave"><path d="M84,27 C90,20 95,12 98,5" stroke="#c41822" stroke-width="6.5" stroke-linecap="round" fill="none"/><path d="M84,27 C90,20 95,12 98,5" stroke="#fff" stroke-width="6.5" stroke-linecap="round" fill="none" stroke-dasharray="0 22 4 40"/><circle cx="99" cy="3" r="4.2" fill="#fff"/></g>
    <circle cx="72" cy="8" r="8.2" fill="#f2c09a"/>
    <path d="M63,9 C62,21 68,27 72,27 C76,27 82,21 81,9 C78,14 66,14 63,9Z" fill="#fff"/>
    <path d="M66,13 C69,11 71,12 72,13 C73,12 75,11 78,13 C75,15 69,15 66,13Z" fill="#f4f4f4"/>
    <circle cx="74.5" cy="10.5" r="1.8" fill="#e98f7c"/><circle cx="75.6" cy="6.4" r="1.1" fill="#2b1a0c"/>
    <path d="M63,2 C62,-6 70,-11 79,-7 C74,-8 66,-6 58,-12 C60,-6 60,-2 63,2Z" fill="url(#xm-felt-red)"/>
    <circle cx="57.5" cy="-12" r="3.6" fill="#fff"/>
    <rect x="61.5" y="-1" width="21" height="5.5" rx="2.7" fill="#fff"/>
    <path d="M14,84 C8,60 12,40 22,34 L30,46 C40,50 90,50 108,44 C118,40 124,46 124,56 C124,70 116,84 100,86Z" fill="url(#xm-red)"/>
    <path d="M22,34 L30,46 C40,50 90,50 108,44 C118,40 124,46 124,56" stroke="url(#xm-gold)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M44,70 C50,60 62,62 62,70 C62,76 54,76 54,71 M76,70 C82,60 94,62 94,70 C94,76 86,76 86,71" stroke="#ffd98a" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M20,80 C40,84 80,84 104,82" stroke="#6e0a11" stroke-width="2" fill="none" opacity=".5"/>
  </g>`;
}

/** the whole team: sleigh, harness with bells, two reindeer. viewBox -4 -24 470 128 */
export function sleighTeam() {
  return `
    <path d="M124,56 C170,50 200,46 236,46 M236,46 C290,44 320,42 356,42" stroke="url(#xm-gold)" stroke-width="1.6" fill="none"/>
    <circle cx="180" cy="50" r="3" fill="url(#xm-goldball)"/><circle cx="300" cy="43" r="3" fill="url(#xm-goldball)"/>
    ${sleigh()}
    <g transform="translate(206 8)">${flyingDeer('xm-deer2')}</g>
    <g transform="translate(330 2)">${flyingDeer('xm-deer1')}</g>`;
}
