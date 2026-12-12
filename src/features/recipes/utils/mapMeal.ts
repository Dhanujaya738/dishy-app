import type {
  Category,
  CategoryDto,
  Ingredient,
  MealDto,
  MealSummaryDto,
  Recipe,
  RecipeSummary,
} from '../types';
import { splitSteps } from './splitSteps';

const MAX_INGREDIENTS = 20;
const INGREDIENT_IMAGE_BASE = 'https://www.themealdb.com/images/ingredients';

/** Empty strings and whitespace from the API become null. */
function clean(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

const HTTPS_URL = /^https:\/\/[^\s"'<>]+$/i;
const YOUTUBE_URL = /^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\/[^\s"'<>]+$/i;

/**
 * Links from the API are opened or loaded by the app, so they are checked
 * first: only https, and the video link must really be YouTube. Anything
 * else (http, intent://, javascript:, another site) is dropped.
 */
export function safeHttpsUrl(value: string | null | undefined): string | null {
  const url = clean(value);
  return url && HTTPS_URL.test(url) ? url : null;
}

export function safeYoutubeUrl(value: string | null | undefined): string | null {
  const url = clean(value);
  return url && YOUTUBE_URL.test(url) ? url : null;
}

/**
 * TheMealDB serves an ingredient picture for every ingredient name. The
 * 350 px "-Medium" one stays sharp on the 44 dp checklist thumbnails
 * (the 200 px "-Small" one looked soft on high-density screens).
 */
export function ingredientImageUrl(name: string): string {
  return `${INGREDIENT_IMAGE_BASE}/${encodeURIComponent(name)}-Medium.png`;
}

/** strIngredient1..20 + strMeasure1..20 → a clean list, skipping the empty slots. */
function mapIngredients(meal: MealDto): Ingredient[] {
  const ingredients: Ingredient[] = [];
  for (let i = 1; i <= MAX_INGREDIENTS; i += 1) {
    const name = clean(meal[`strIngredient${i}`]);
    if (name) {
      ingredients.push({
        name,
        measure: clean(meal[`strMeasure${i}`]) ?? '',
        imageUrl: ingredientImageUrl(name),
      });
    }
  }
  return ingredients;
}

/** "Meat,Casserole, " → ["Meat", "Casserole"] */
function mapTags(tags: string | null): string[] {
  return (tags ?? '')
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0);
}

/*
 * Meal photos are always used at their original size. TheMealDB's resized
 * versions (/small, /medium, /large) are re-compressed copies, and for older
 * recipes whose original is small (e.g. 341 px) "/large" is even scaled UP,
 * which made those cards look blurry. The original is the sharpest there is.
 */
export function mapMeal(meal: MealDto): Recipe {
  return {
    id: meal.idMeal,
    name: meal.strMeal.trim(),
    category: clean(meal.strCategory),
    area: clean(meal.strArea),
    imageUrl: safeHttpsUrl(meal.strMealThumb),
    tags: mapTags(meal.strTags),
    ingredients: mapIngredients(meal),
    steps: splitSteps(meal.strInstructions),
    youtubeUrl: safeYoutubeUrl(meal.strYoutube),
    sourceUrl: safeHttpsUrl(meal.strSource),
  };
}

/** filter.php doesn't send the category, so the caller passes the one it asked for. */
export function mapMealSummary(meal: MealSummaryDto, category: string | null): RecipeSummary {
  return {
    id: meal.idMeal,
    name: meal.strMeal.trim(),
    imageUrl: safeHttpsUrl(meal.strMealThumb),
    category,
  };
}

export function toSummary(recipe: Recipe): RecipeSummary {
  return {
    id: recipe.id,
    name: recipe.name,
    imageUrl: recipe.imageUrl,
    category: recipe.category,
  };
}

export function mapCategory(category: CategoryDto): Category {
  return {
    id: category.idCategory,
    name: category.strCategory,
    imageUrl: safeHttpsUrl(category.strCategoryThumb),
  };
}
