import { FLAVOURS, type Flavour } from '@/theme';

/**
 * Each TheMealDB category gets the food colour it suggests, used for its
 * tile on Home, the pill on recipe cards and the label on the recipe page,
 * so a category is recognisable by colour everywhere.
 */
const CATEGORY_FLAVOURS: Record<string, Flavour> = {
  beef: 'ember',
  pasta: 'ember',
  chicken: 'saffron',
  breakfast: 'saffron',
  dessert: 'berry',
  pork: 'berry',
  lamb: 'plum',
  goat: 'plum',
  seafood: 'ocean',
  miscellaneous: 'ocean',
  side: 'herb',
  starter: 'herb',
  vegan: 'herb',
  vegetarian: 'herb',
};

/** The flavour for a category. A category the app doesn't know yet still gets a stable colour. */
export function categoryFlavour(category: string | null | undefined): Flavour {
  if (!category) {
    return 'ocean';
  }
  const key = category.trim().toLowerCase();
  const known = CATEGORY_FLAVOURS[key];
  if (known) {
    return known;
  }
  let hash = 0;
  for (const char of key) {
    hash = (hash * 31 + char.charCodeAt(0)) % 997;
  }
  return FLAVOURS[hash % FLAVOURS.length] ?? 'ocean';
}
