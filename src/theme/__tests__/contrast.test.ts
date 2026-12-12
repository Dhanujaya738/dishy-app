import { darkColors, lightColors, type ColorTokens } from '../colors';
import { FLAVOURS, flavourColors } from '../flavours';
import { contrastRatio, hexToRgb, WCAG_AA_NORMAL_TEXT } from '../contrast';

describe('contrastRatio', () => {
  test('black on white is the maximum ratio of 21', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 1);
  });

  test('same colour on itself is the minimum ratio of 1', () => {
    expect(contrastRatio('#C2185B', '#C2185B')).toBeCloseTo(1, 5);
  });

  test('argument order does not matter', () => {
    expect(contrastRatio('#1A1225', '#FBF8FF')).toBeCloseTo(contrastRatio('#FBF8FF', '#1A1225'));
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
  // Main buttons and badges: white text on every stop of the sunset gradient.
  ['onGradient', 'gradientStart'],
  ['onGradient', 'gradientMiddle'],
  ['onGradient', 'gradientEnd'],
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

describe.each([
  ['light', 'light', lightColors],
  ['dark', 'dark', darkColors],
] as const)('flavour colours, %s theme', (_name, mode, colors) => {
  test.each(FLAVOURS)('%s text is readable on the page, cards and its own tint', flavour => {
    const { text, soft } = flavourColors(flavour, mode);
    for (const background of [colors.background, colors.surface, soft]) {
      expect(contrastRatio(text, background)).toBeGreaterThanOrEqual(WCAG_AA_NORMAL_TEXT);
    }
  });

  test.each(FLAVOURS)('white text passes on both ends of the %s gradient', flavour => {
    const { from, to } = flavourColors(flavour, mode);
    expect(contrastRatio('#FFFFFF', from)).toBeGreaterThanOrEqual(WCAG_AA_NORMAL_TEXT);
    expect(contrastRatio('#FFFFFF', to)).toBeGreaterThanOrEqual(WCAG_AA_NORMAL_TEXT);
  });
});
