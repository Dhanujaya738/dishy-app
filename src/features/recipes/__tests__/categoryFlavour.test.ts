import { FLAVOURS } from '@/theme';

import { categoryFlavour } from '../utils/categoryFlavour';

describe('categoryFlavour', () => {
  it('gives each category the colour its food suggests', () => {
    expect(categoryFlavour('Beef')).toBe('ember');
    expect(categoryFlavour('Seafood')).toBe('ocean');
    expect(categoryFlavour('Vegetarian')).toBe('herb');
    expect(categoryFlavour('Dessert')).toBe('berry');
  });

  it('ignores case and spaces', () => {
    expect(categoryFlavour('  lamb ')).toBe('plum');
  });

  it('gives an unknown category a stable flavour from the palette', () => {
    const first = categoryFlavour('Insects');
    expect(FLAVOURS).toContain(first);
    expect(categoryFlavour('Insects')).toBe(first);
  });

  it('falls back to ocean when there is no category', () => {
    expect(categoryFlavour(null)).toBe('ocean');
  });
});
