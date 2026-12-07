/**
 * WCAG 2.1 contrast helpers, used by tests to prove every text colour in the
 * theme is readable on the background it is drawn on.
 * https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio
 */

/** Minimum ratio for normal-size text (WCAG AA). */
export const WCAG_AA_NORMAL_TEXT = 4.5;

const HEX_COLOR = /^#([0-9a-f]{6})$/i;

export function hexToRgb(hex: string): [number, number, number] {
  const match = HEX_COLOR.exec(hex);
  if (!match?.[1]) {
    throw new Error(`Expected a colour like #A1B2C3, got "${hex}"`);
  }
  const hexDigits = match[1];
  const channel = (start: number) => parseInt(hexDigits.slice(start, start + 2), 16);
  return [channel(0), channel(2), channel(4)];
}

function channelToLinear(channel: number): number {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map(channelToLinear) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Ratio from 1 (no contrast) to 21 (black on white). Order of arguments does not matter. */
export function contrastRatio(foreground: string, background: string): number {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}
