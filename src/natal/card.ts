/*
 * Natal 2026: the Christmas card inside the booking form (Lucas, 09/12), the same idea as the
 * Black Friday box: when the kit's modal opens, a card of ours goes into the left panel, before
 * its footer. The kit (src/nd) is never edited; when the modal closes the kit removes the panel
 * and the card goes with it. It is not a button and it promises nothing: a greeting only.
 *
 *  a  Neve:   a white holiday card with snow settled on its top edge, a snowy pine.
 *  b  Pinhos: a cream ticket with the nutcracker gold line, a perforated stub, a gold star.
 *  c  Doces:  a red gift tag with a candy-stripe edge, an eyelet, its string and holly.
 *
 * Phones (the panel is a slim header there): one short strip in the same dress.
 * ⚠️ Depends on the kit's classes (.nd-overlay, .nd-panel, .nd-panel-foot): a kit sync that
 * renames them makes the card disappear silently, never break the form.
 */
import * as A from './art';
import type { Variant } from './natal';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const art = (vb: string, inner: string, cls: string) =>
  `<svg class="${cls}" viewBox="${vb}" overflow="visible" aria-hidden="true" focusable="false">${inner}</svg>`;

function flakes(n: number, seed: number, color: string) {
  const r = A.rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const s = 7 + Math.round(r() * 9);
    out += `<i class="xm-fc-flake" style="left:${Math.round(8 + r() * 84)}%;top:${Math.round(18 + r() * 64)}%;--r:${Math.round(r() * 60)}deg;opacity:${(0.25 + r() * 0.35).toFixed(2)}">${A.snowflake(s, '', color)}</i>`;
  }
  return out;
}

function full(v: Variant, academy: string) {
  const from = academy ? `<p class="xm-fc-from">From all of us at <b>${esc(academy)}</b></p>` : '';
  if (v === 'a') {
    return `<div class="xm-fc-card">
      <div class="xm-fc-cap">${A.snowCap(300, 22, 11, 14)}</div>
      ${flakes(5, 4, '#a9c4de')}
      ${art('0 0 100 130', A.pine(3, { snow: true, decor: true, star: true }), 'xm-fc-pine')}
      <div class="xm-fc-copy">
        <p class="xm-fc-kick">Season's greetings</p>
        <p class="xm-fc-title">Merry Christmas</p>
        ${from}
      </div>
      <i class="xm-fc-band" aria-hidden="true"></i>
    </div>`;
  }
  if (v === 'b') {
    return `<div class="xm-fc-card">
      <div class="xm-fc-stub">
        ${art('-26 -26 52 52', A.starOrnament(), 'xm-fc-star')}
        <span>2026</span>
      </div>
      <div class="xm-fc-copy">
        <p class="xm-fc-kick">Holiday edition</p>
        <p class="xm-fc-title">Happy Holidays</p>
        ${from}
      </div>
    </div>`;
  }
  return `<div class="xm-fc-card">
    <i class="xm-fc-eyelet" aria-hidden="true"></i>
    ${art('-30 -30 60 50', A.holly(), 'xm-fc-holly')}
    ${art('0 0 60 150', A.candyCane(), 'xm-fc-cane')}
    <div class="xm-fc-copy">
      <p class="xm-fc-title">Ho ho ho!</p>
      <p class="xm-fc-kick">Merry Christmas</p>
      ${from}
    </div>
  </div>`;
}

function slim(v: Variant) {
  if (v === 'a') return `<p class="xm-fc-slim">${A.snowflake(16, '', '#7fa3c7')}<span>Merry Christmas!</span></p>`;
  if (v === 'b') return `<p class="xm-fc-slim">${art('-26 -26 52 52', A.starOrnament(), 'xm-fc-slim-art')}<span>Happy holidays!</span></p>`;
  return `<p class="xm-fc-slim">${art('-30 -30 60 50', A.holly(), 'xm-fc-slim-art')}<span>Ho ho ho! Merry Christmas</span></p>`;
}

/** watches for the kit's panel and puts the card in it; returns the cleanup */
export function mountFormCard(v: Variant, academy?: string): () => void {
  let raf = 0;
  const sync = () => {
    raf = 0;
    const panel = document.querySelector<HTMLElement>('.nd-overlay .nd-panel');
    if (!panel || panel.querySelector('.xm-fc')) return;
    const name = academy ?? panel.querySelector('.nd-panel-name')?.textContent?.trim() ?? '';
    const el = document.createElement('div');
    el.className = `xm-fc xm-fc--${v}`;
    el.setAttribute('role', 'note');
    el.setAttribute('aria-label', 'Merry Christmas');
    el.innerHTML = `${A.defsFor(v)}<div class="xm-fc-full">${full(v, name)}</div>${slim(v)}`;
    panel.insertBefore(el, panel.querySelector('.nd-panel-foot'));
  };
  const mo = new MutationObserver(() => {
    if (!raf) raf = requestAnimationFrame(sync);
  });
  mo.observe(document.body, { childList: true, subtree: true });
  sync();
  return () => {
    mo.disconnect();
    cancelAnimationFrame(raf);
    document.querySelectorAll('.xm-fc').forEach((e) => e.remove());
  };
}
