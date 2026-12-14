import { useEffect, useLayoutEffect } from 'react';
import { mountNatal, type NatalConfig } from './natal';

// before paint in the browser (the opening must cover the page from the first frame); plain
// effect on the server, where layout effects do not run
const useMountEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/** Mounts the Natal 2026 layer for as long as the page is on screen. */
export function NatalLayer(cfg: NatalConfig) {
  // the config is static per page: mount once
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useMountEffect(() => mountNatal(cfg), []);
  return null;
}
