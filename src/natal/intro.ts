/*
 * Natal 2026: the opening (variation a, test asked by Lucas on 24/11/2026).
 *
 * A red Christmas curtain covers the page with "Merry Christmas" in gold. Santa's sleigh
 * crosses it on a straight diagonal, bottom left to top right, and that line IS the cut: a
 * dry, sharp seam (no fade) drawn in gold behind the sleigh. As it passes, the top half lifts
 * away upward and the bottom half drops downward, and the hero is there.
 *
 * Only on large screens (laptop and up). Lucas: no blue, no phone.
 * Weight: no library, no image. One overlay, a few SVGs, Web Animations on transform and
 * opacity, removed from the DOM when done. Never in the way: under 2s, any click, tap, key
 * or scroll skips it, it never runs with prefers-reduced-motion or a deep link (#book).
 */
import * as A from './art';

const FLY = 1100; // the crossing
const FLY_FROM = 120;
const OPEN = 720;
export const INTRO_MIN_WIDTH = 1024;

/** the curtain's face: red cloth, faint snowflakes, the gold greeting. Drawn once per half */
function face(W: number, H: number) {
  const r = A.rng(7);
  let flakes = '';
  for (let i = 0; i < 46; i++) {
    const x = r() * W;
    const y = r() * H;
    const s = 10 + r() * 18;
    flakes += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(r() * 60).toFixed(0)}) scale(${(s / 48).toFixed(2)})" opacity="${(0.05 + r() * 0.07).toFixed(2)}">${A.snowflake(48).replace(/<\/?svg[^>]*>/g, '')}</g>`;
  }
  const rule = Math.min(520, W * 0.36);
  return `<svg class="xm-intro__face" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${flakes}</svg>
  <div class="xm-intro__greet">
    <span class="xm-intro__kicker">Season's greetings</span>
    <span class="xm-intro__title">Merry Christmas</span>
    ${A.goldRule(rule)}
  </div>`;
}

/** plays once; resolves when the page is fully uncovered */
export function sleighIntro(): Promise<void> {
  return new Promise((resolve) => {
    const W = innerWidth;
    const H = innerHeight;
    const tw = Math.max(260, Math.min(460, W * 0.3));
    const th = tw * (128 / 470);
    // the cut: one straight line, bottom left to top right, through the middle of the greeting
    const y0 = 0.86 * H;
    const y1 = 0.14 * H;
    const lineY = (x: number) => y0 + ((y1 - y0) * x) / W;
    const ang = (Math.atan2(y1 - y0, W) * 180) / Math.PI;
    const top = `polygon(0 0, ${W}px 0, ${W}px ${y1}px, 0 ${y0}px)`;
    const bot = `polygon(0 ${y0}px, ${W}px ${y1}px, ${W}px ${H}px, 0 ${H}px)`;
    // the sleigh rides just above the seam, so the cut trails from its runners
    const lift = th * 0.32;
    const over = tw * 0.8;

    const el = document.createElement('div');
    el.className = 'xm-intro';
    el.setAttribute('aria-hidden', 'true');
    const edge = `<svg class="xm-intro__edge" width="${W}" height="${H}" aria-hidden="true"><line x1="0" y1="${y0}" x2="${W}" y2="${y1}"/></svg>`;
    el.innerHTML = `${A.defsFor('a')}
      <div class="xm-intro__half xm-intro__half--top" style="clip-path:${top}">${face(W, H)}${edge}</div>
      <div class="xm-intro__half xm-intro__half--bot" style="clip-path:${bot}">${face(W, H)}${edge}</div>
      <svg class="xm-intro__seam" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">
        <line x1="0" y1="${y0}" x2="${W}" y2="${y1}" pathLength="1"/>
      </svg>
      <svg class="xm-intro__team" width="${tw}" height="${th}" viewBox="-4 -24 470 128" overflow="visible">${A.sleighTeam()}</svg>`;
    document.body.appendChild(el);

    const halfTop = el.querySelector<HTMLElement>('.xm-intro__half--top')!;
    const halfBot = el.querySelector<HTMLElement>('.xm-intro__half--bot')!;
    const seam = el.querySelector<SVGElement>('.xm-intro__seam')!;
    const team = el.querySelector<SVGElement>('.xm-intro__team')!;

    const pos = (x: number) => `translate(${x - tw / 2}px, ${lineY(x) - th / 2 - lift}px) rotate(${ang}deg)`;
    // constant speed, so the seam can be drawn exactly behind the sleigh
    const flight = { duration: FLY, delay: FLY_FROM, easing: 'linear', fill: 'both' } as const;
    const a = over / (W + 2 * over); // the sleigh's middle reaches the left edge
    const b = (W + over) / (W + 2 * over); // and the right edge
    const OPEN_FROM = FLY_FROM + b * FLY - 30; // the cloth parts the moment the cut is complete
    const parting = { duration: OPEN, delay: OPEN_FROM, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'both' } as const;
    const anims: Animation[] = [
      team.animate([{ transform: pos(-over) }, { transform: pos(W + over) }], flight),
      // the seam is drawn exactly where the sleigh has been
      seam.querySelector('line')!.animate([
        { strokeDashoffset: 1, offset: 0 },
        { strokeDashoffset: 1, offset: a },
        { strokeDashoffset: 0, offset: b },
        { strokeDashoffset: 0, offset: 1 },
      ], flight),
      seam.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: OPEN_FROM + 120, fill: 'both' }),
      // each half's gold lip only shows once the cloth is cut
      ...[...el.querySelectorAll<SVGElement>('.xm-intro__edge')].map((e) => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, delay: OPEN_FROM, fill: 'both' })),
      // the curtain parts on the cut: top half up, bottom half down
      halfTop.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-(y0 + 40)}px)` }], parting),
      halfBot.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${H - y1 + 40}px)` }], parting),
    ];

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      removeEventListener('pointerdown', skip, true);
      removeEventListener('keydown', skip, true);
      removeEventListener('wheel', skip, true);
      removeEventListener('touchstart', skip, true);
      el.remove();
      resolve();
    };
    function skip() {
      if (done) return;
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' }).finished.then(finish, finish);
    }
    addEventListener('pointerdown', skip, true);
    addEventListener('keydown', skip, true);
    addEventListener('wheel', skip, { capture: true, passive: true });
    addEventListener('touchstart', skip, { capture: true, passive: true });
    Promise.all(anims.map((a) => a.finished)).then(finish, finish);
    window.setTimeout(finish, OPEN_FROM + OPEN + 900); // never stays up, whatever happens
  });
}
