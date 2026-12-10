/** Every favourites string in one place. */
export const FAVOURITES_TEXT = {
  title: 'Favourites',
  saved: 'Saved to Favourites',
  removed: 'Removed from Favourites',
  undo: 'Undo',
  save: 'Save',
  savedLabel: 'Saved',
  saveRecipe: (name: string) => `Save ${name} to favourites`,
  emptyTitle: 'No favourites yet',
  emptyMessage: 'Tap the heart on any recipe to keep it here for later.',
  browse: 'Browse recipes',
  count: (n: number) => (n === 1 ? '1 saved recipe' : `${n} saved recipes`),
  remove: (name: string) => `Remove ${name} from favourites`,
} as const;

/** The tab badge stops growing here, so it never gets wider than the icon. */
export const BADGE_MAX = 99;
