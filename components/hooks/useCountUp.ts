import { useRef } from "react";

/**
 * Returns the real metric value immediately on SSR and initial hydration
 * so metrics never flash `0 mm` or `0 h` before scroll.
 */
export function useCountUp(
  end: number,
  duration = 1400,
  decimals = 0
): [React.RefObject<HTMLElement | null>, string] {
  void duration;
  const ref = useRef<HTMLElement>(null);
  const display =
    decimals > 0 ? end.toFixed(decimals) : Math.round(end).toString();

  return [ref, display];
}
