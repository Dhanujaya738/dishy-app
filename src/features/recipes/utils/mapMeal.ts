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

/** TheMealDB serves a small ingredient picture for every ingredient name. */
export function ingredientImageUrl(name: string): string {
  return `${INGREDIENT_IMAGE_BASE}/${encodeURIComponent(name)}-Small.png`;
}

/**
 * TheMealDB can resize meal photos: "/small" (~250 px) for grid cards keeps
 * lists light; details use the full image.
 */
export function mealThumbnailUrl(imageUrl: string | null): string | null {
  return imageUrl ? `${imageUrl}/small` : null;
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

export function mapMeal(meal: MealDto): Recipe {
  return {
    id: meal.idMeal,
    name: meal.strMeal.trim(),
    category: clean(meal.strCategory),
    area: clean(meal.strArea),
    imageUrl: clean(meal.strMealThumb),
    tags: mapTags(meal.strTags),
    ingredients: mapIngredients(meal),
    steps: splitSteps(meal.strInstructions),
    youtubeUrl: clean(meal.strYoutube),
    sourceUrl: clean(meal.strSource),
  };
}

/** filter.php doesn't send the category, so the caller passes the one it asked for. */
export function mapMealSummary(meal: MealSummaryDto, category: string | null): RecipeSummary {
  return {
    id: meal.idMeal,
    name: meal.strMeal.trim(),
    imageUrl: clean(meal.strMealThumb),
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
  return { id: category.idCategory, name: category.strCategory };
}
