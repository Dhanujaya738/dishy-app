import type { ColorMode } from './ThemeProvider';

/**
 * "Flavour" colours: a small supporting palette taken from food itself, so
 * the app isn't one colour everywhere. The sunset gradient stays the brand
 * colour (main buttons such as Sign in and Share, the logo); flavours give
 * each kind of thing its own colour and keep it everywhere:
 *
 *   herb    green   vegetarian, vegan, sides, starters
 *   saffron gold    chicken, breakfast
 *   ocean   teal    seafood, miscellaneous
 *   berry   rose    desserts, pork
 *   plum    violet  lamb, goat
 *   ember   red     beef, pasta
 *
 * A recipe page takes one flavour, from its category, for all its accents.
 *
 * `from`/`to` are dark enough that white text and icons on the gradient pass
 * WCAG contrast; `text` is the readable colour on the page background in each
 * theme; `soft` is a quiet tint behind icons and photos. All checked in
 * __tests__/contrast.test.ts.
 */
export type Flavour = 'herb' | 'saffron' | 'ocean' | 'berry' | 'plum' | 'ember';

export type FlavourColors = { from: string; to: string; text: string; soft: string };

const GRADIENTS: Record<Flavour, { from: string; to: string }> = {
  herb: { from: '#15803D', to: '#0F766E' },
  saffron: { from: '#A16207', to: '#B45309' },
  ocean: { from: '#0E7490', to: '#1D4ED8' },
  berry: { from: '#BE123C', to: '#C026D3' },
  plum: { from: '#6D28D9', to: '#9333EA' },
  ember: { from: '#C2410C', to: '#B91C1C' },
};

const TEXT: Record<ColorMode, Record<Flavour, string>> = {
  light: {
    herb: '#15803D',
    saffron: '#B45309',
    ocean: '#0E7490',
    berry: '#BE123C',
    plum: '#6D28D9',
    ember: '#C2410C',
  },
  dark: {
    herb: '#4ADE80',
    saffron: '#FBBF24',
    ocean: '#38BDF8',
    berry: '#FB7185',
    plum: '#C084FC',
    ember: '#FF7F66',
  },
};

const SOFT: Record<ColorMode, Record<Flavour, string>> = {
  light: {
    herb: '#DCFCE7',
    saffron: '#FEF3C7',
    ocean: '#CFFAFE',
    berry: '#FFE4E6',
    plum: '#F3E8FF',
    ember: '#FFEDD5',
  },
  dark: {
    herb: '#0F2A1C',
    saffron: '#2E2310',
    ocean: '#0B2533',
    berry: '#2E1220',
    plum: '#24163A',
    ember: '#2E1A10',
  },
};

export const FLAVOURS = Object.keys(GRADIENTS) as Flavour[];

export function flavourColors(flavour: Flavour, mode: ColorMode): FlavourColors {
  return { ...GRADIENTS[flavour], text: TEXT[mode][flavour], soft: SOFT[mode][flavour] };
}
