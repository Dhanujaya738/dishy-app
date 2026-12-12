/**
 * Recipes good enough to be the cover of Home. TheMealDB's random pick could
 * land on a blurry or plain photo, so the recipe of the day comes from this
 * hand-picked list instead: the sharpest, most colourful photos in the API
 * (measured, then checked by eye), each with a cuisine for the cover line.
 */
export const FEATURED_RECIPE_IDS = [
  '53151', // Paella
  '52806', // Tandoori chicken
  '53192', // Panang chicken curry
  '53174', // Prawns with Romesco sauce
  '52873', // Beef Dumpling Stew
  '53237', // Vietnamese pork salad
  '52823', // Salmon Prawn Risotto
  '53302', // Slow-roasted ham with lemon, garlic & sage
  '53182', // Spanish seafood rice
  '53164', // Spanish Chicken
  '53300', // Bigos (Polish hunter's stew)
  '52884', // Lancashire hotpot
  '53147', // Arroz con gambas y calamar
  '52780', // Potato Gratin with Chicken
] as const;

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Local calendar day, e.g. "2026-12-09". Uses the phone's time zone, not UTC. */
export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Today's recipe: the list in turn, one a day. Counted in local days, so it
 * changes at midnight on the phone and stays the same all day, with nothing
 * to store.
 */
export function featuredRecipeId(today: Date = new Date()): string {
  const localMidnight = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const dayNumber = Math.floor(localMidnight / MS_PER_DAY);
  // The modulo keeps the index in range, so the fallback is never used.
  return FEATURED_RECIPE_IDS[dayNumber % FEATURED_RECIPE_IDS.length] ?? FEATURED_RECIPE_IDS[0];
}
