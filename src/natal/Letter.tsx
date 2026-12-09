/*
 * Natal 2026: "Dear Santa", the extra section. A future student's letter to Santa,
 * in an envelope that opens on its own when it scrolls into view: the seal breaks,
 * the flap folds back, the letter rises, comes to the front, and the wish list ticks
 * itself off in pen.
 *
 * No click on the envelope (it would be a second button on a page that has one).
 * The section's only button is the page's own booking button, passed in as `cta`.
 * The header comes from the page too (`head`), so it wears the page's own type.
 * Nothing in the letter promises anything: it is a wish list, not an offer.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { defsFor, pine, starOrnament, stocking, starPath } from './art';
import type { Variant } from './natal';

const WISHES = [
  'my first jiu-jitsu class',
  'a coach who knows my name',
  'friends on the mats',
  'a stronger, calmer me',
];

function stampArt(v: Variant) {
  if (v === 'a') return { vb: '0 0 100 130', art: pine(3, {}) };
  if (v === 'b') return { vb: '-26 -26 52 52', art: starOrnament() };
  return { vb: '0 0 100 150', art: stocking() };
}

export function NatalLetter({
  variant,
  academy,
  city,
  head,
  cta,
  id = 'letter-to-santa',
  className = '',
  innerClassName = '',
}: {
  variant: Variant;
  academy: string;
  city: string;
  head: ReactNode;
  cta: ReactNode;
  id?: string;
  /** the page's own section and container classes, so spacing and width match */
  className?: string;
  innerClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOpen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOpen(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const s = stampArt(variant);

  return (
    <section className={`xm-letter xm-letter--${variant} ${className}`} id={id}>
      <span className="xm-defs" dangerouslySetInnerHTML={{ __html: defsFor(variant) }} />
      <div className={`xm-letter__in ${innerClassName}`}>
        <div className="xm-letter__head">{head}</div>

        <div className={`xm-stage${open ? ' is-open' : ''}`} ref={ref}>
          <div className="xm-env">
            <div className="xm-env__back" />
            <article className="xm-paper" aria-label={`A letter to Santa from ${city}`}>
              <div className="xm-stamp" aria-hidden="true">
                <svg viewBox={s.vb} overflow="visible" dangerouslySetInnerHTML={{ __html: s.art }} />
                <span>North Pole</span>
              </div>
              <div className="xm-postmark" aria-hidden="true">
                <svg viewBox="0 0 120 60">
                  <circle cx="30" cy="30" r="24" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="30" cy="30" r="17" fill="none" stroke="currentColor" strokeWidth=".8" />
                  <text x="30" y="27" textAnchor="middle" fontSize="7" fontWeight="700" fill="currentColor" letterSpacing=".5">DEC</text>
                  <text x="30" y="37" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor">2026</text>
                  <path d="M58,18 q8,-5 16,0 t16,0 t16,0 M58,30 q8,-5 16,0 t16,0 t16,0 M58,42 q8,-5 16,0 t16,0 t16,0" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>
              <p className="xm-hand xm-hand--dear">Dear Santa,</p>
              <p className="xm-hand">All I want this Christmas:</p>
              <ul className="xm-wishes">
                {WISHES.map((w, i) => (
                  <li key={w} className="xm-hand" style={{ ['--k' as string]: i }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path className="xm-box" d="M3.5,4.5 C8,3.6 15,3.8 20.2,4.2 C20.6,9 20.4,15 20.1,20.1 C14,20.6 8,20.4 3.8,20 C3.3,14 3.4,9 3.5,4.5Z" />
                      <path className="xm-tick" pathLength={1} d="M6.5,12.5 C8,14 9.2,15.6 10.4,17.4 C13,12 16.5,7.5 21.5,2.5" />
                    </svg>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
              <p className="xm-hand xm-hand--ps">
                P.S. I found the place: {academy}.
              </p>
              <p className="xm-hand xm-hand--sign">Love, a future white belt</p>
            </article>
            <div className="xm-env__front" />
            <div className="xm-env__flap" />
            <div className="xm-seal" aria-hidden="true">
              <svg viewBox="-14 -14 28 28" dangerouslySetInnerHTML={{ __html: starPath(9, 3.8, 'currentColor') }} />
            </div>
          </div>
        </div>

        <div className="xm-letter__cta">{cta}</div>
      </div>
    </section>
  );
}
