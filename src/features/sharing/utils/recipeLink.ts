/**
 * Dishy's share links look like `dishy://recipe/52772`. Building and reading
 * them lives here only, so the share sheet, the QR code and the navigator
 * can never disagree about the format.
 */

export const LINK_SCHEME = 'dishy';
export const LINK_PREFIX = `${LINK_SCHEME}://`;

/** TheMealDB ids are plain numbers, e.g. 52772. */
const RECIPE_ID = /^\d{1,10}$/;

// Scheme is case-insensitive (some apps send "Dishy://"), a trailing slash,
// query or #hash is ignored. Anything else is not one of our links.
const RECIPE_LINK = /^dishy:\/\/recipe\/(\d{1,10})\/?(?:[?#].*)?$/i;

export function isRecipeId(id: string): boolean {
  return RECIPE_ID.test(id);
}

export function buildRecipeLink(recipeId: string): string {
  const id = recipeId.trim();
  if (!isRecipeId(id)) {
    throw new Error(`Not a recipe id: "${recipeId}"`);
  }
  return `${LINK_PREFIX}recipe/${id}`;
}

/** Returns the recipe id inside a Dishy link, or null if the url isn't one. */
export function parseRecipeLink(url: string | null | undefined): string | null {
  if (!url) {
    return null;
  }
  const match = RECIPE_LINK.exec(url.trim());
  return match?.[1] ?? null;
}

/** The text that goes into the phone's share sheet. */
export function buildShareMessage(recipeName: string, recipeId: string): string {
  return `${recipeName} on Dishy 🍲 Open it here: ${buildRecipeLink(recipeId)}`;
}
