import { Image, type ImageSourcePropType } from 'react-native';

type PhotoOverride = {
  source: ImageSourcePropType;
  /** "Author, licence", shown under the photo on the recipe page. */
  credit: string;
};

/**
 * Some TheMealDB photos are blurry (video stills or tiny originals), and the
 * API has nothing sharper. For those recipes the app ships its own photo of
 * the same dish, picked by hand from Wikimedia Commons (free licences, the
 * authors are credited in the app and in docs/PHOTO_CREDITS.md).
 * They are bundled, not linked: Wikimedia blocks loading its images from apps.
 * Keys are TheMealDB meal ids.
 */
const OVERRIDES: Record<string, PhotoOverride> = {
  // Creamy Aji green sauce
  '53480': {
    source: require('@/assets/images/recipes/meal_53480.jpg'),
    credit: 'Dtarazona, CC BY-SA 3.0',
  },
  // Krispy Kreme Donut
  '53015': {
    source: require('@/assets/images/recipes/meal_53015.jpg'),
    credit: 'MichaellaaRubio, CC BY 4.0',
  },
  // Ayam Percik
  '53050': {
    source: require('@/assets/images/recipes/meal_53050.jpg'),
    credit: 'Unilokman25, CC BY-SA 4.0',
  },
  // CAFE LA LLAVE ESPRESSO ICE CREAM
  '53544': {
    source: require('@/assets/images/recipes/meal_53544.jpg'),
    credit: 'Ruth Hartnup from Vancouver, Canada, CC BY 2.0',
  },
  // Apam balik
  '53049': {
    source: require('@/assets/images/recipes/meal_53049.jpg'),
    credit: 'Yun Huang Yong, CC BY 2.0',
  },
  // Snert (Dutch Split Pea Soup)
  '52981': {
    source: require('@/assets/images/recipes/meal_52981.jpg'),
    credit: 'Tiia Monto, CC BY-SA 3.0',
  },
  // Chick-Fil-A Sandwich
  '53016': {
    source: require('@/assets/images/recipes/meal_53016.jpg'),
    credit: 'Horacio Cambeiro, CC BY-SA 3.0',
  },
  // Grape Nut Ice Cream
  '53346': {
    source: require('@/assets/images/recipes/meal_53346.jpg'),
    credit: 'Kristen Taylor, CC BY 2.0',
  },
  // Red Peas Soup
  '52941': {
    source: require('@/assets/images/recipes/meal_52941.jpg'),
    credit: 'Xaymacan, CC BY-SA 4.0',
  },
  // Broccoli & Stilton soup
  '52842': {
    source: require('@/assets/images/recipes/meal_52842.jpg'),
    credit: 'Kolforn, CC BY-SA 4.0',
  },
  // Leche Asada
  '53519': {
    source: require('@/assets/images/recipes/meal_53519.jpg'),
    credit: 'MiguelAlanCS, CC BY-SA 4.0',
  },
  // Blackberry Fool
  '52891': {
    source: require('@/assets/images/recipes/meal_52891.jpg'),
    credit: 'Nithyasrm, CC BY-SA 4.0',
  },
  // 15-minute chicken & halloumi burgers
  '53085': {
    source: require('@/assets/images/recipes/meal_53085.jpg'),
    credit: 'Jason Tong from Sydney, Australia, CC BY 2.0',
  },
};

/** The photo to show for a recipe: our sharper one if we have it, otherwise the API's. */
export function recipePhotoUrl(recipeId: string, apiUrl: string | null): string | null {
  const override = OVERRIDES[recipeId];
  if (!override) {
    return apiUrl;
  }
  return Image.resolveAssetSource(override.source)?.uri ?? apiUrl;
}

/** Credit line for a replaced photo, or null when the photo is TheMealDB's own. */
export function recipePhotoCredit(recipeId: string): string | null {
  return OVERRIDES[recipeId]?.credit ?? null;
}
