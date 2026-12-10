import { darkColors, lightColors, type ColorTokens } from '../colors';
import { contrastRatio, hexToRgb, WCAG_AA_NORMAL_TEXT } from '../contrast';

describe('contrastRatio', () => {
  test('black on white is the maximum ratio of 21', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 1);
  });

  test('same colour on itself is the minimum ratio of 1', () => {
    expect(contrastRatio('#B93A1F', '#B93A1F')).toBeCloseTo(1, 5);
  });

  test('argument order does not matter', () => {
    expect(contrastRatio('#2A1B12', '#FFF8F2')).toBeCloseTo(contrastRatio('#FFF8F2', '#2A1B12'));
  });

  test('rejects colours that are not 6-digit hex', () => {
    expect(() => hexToRgb('red')).toThrow();
    expect(() => hexToRgb('#FFF')).toThrow();
  });
});

/** Every text colour paired with each background it is shown on in the app. */
const textPairs: Array<[keyof ColorTokens, keyof ColorTokens]> = [
  ['text', 'background'],
  ['text', 'surface'],
  ['text', 'surfaceMuted'],
  ['textMuted', 'background'],
  ['textMuted', 'surface'],
  ['textMuted', 'surfaceMuted'],
  ['onPrimary', 'primary'],
  ['primary', 'background'],
  ['primary', 'surface'],
  ['primary', 'primarySoft'],
  ['onAccent', 'accent'],
  ['error', 'background'],
  ['error', 'surface'],
  ['success', 'background'],
  // Banners: message text on tinted backgrounds.
  ['text', 'primarySoft'],
  ['text', 'successSoft'],
  ['text', 'errorSoft'],
  ['error', 'errorSoft'],
  ['success', 'successSoft'],
  // Snackbar message and its Undo action.
  ['onInverseSurface', 'inverseSurface'],
  ['inversePrimary', 'inverseSurface'],
];

describe.each([
  ['light', lightColors],
  ['dark', darkColors],
])('%s theme', (_name, colors) => {
  test.each(textPairs)('%s on %s meets WCAG AA (4.5:1)', (foreground, background) => {
    expect(contrastRatio(colors[foreground], colors[background])).toBeGreaterThanOrEqual(
      WCAG_AA_NORMAL_TEXT,
    );
  });
});
