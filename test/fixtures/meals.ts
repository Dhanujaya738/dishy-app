import type { CategoryDto, MealDto, MealSummaryDto } from '@/features/recipes/types';

/** Shaped exactly like TheMealDB's lookup.php response, quirks included. */
export const fixtureMeal: MealDto = {
  idMeal: '52772',
  strMeal: 'Teriyaki Chicken Casserole',
  strCategory: 'Chicken',
  strArea: 'Japanese',
  strInstructions:
    'Preheat oven to 350° F.\r\nCombine soy sauce and water in a saucepan.\r\n\r\nBake for 35 minutes.',
  strMealThumb: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
  strTags: 'Meat,Casserole',
  strYoutube: 'https://www.youtube.com/watch?v=4aZr5hZXP_s',
  strSource: '',
  strIngredient1: 'soy sauce',
  strMeasure1: '3/4 cup',
  strIngredient2: 'water',
  strMeasure2: '1/2 cup',
  strIngredient3: 'chicken breasts',
  strMeasure3: ' ',
  strIngredient4: '',
  strMeasure4: '',
  strIngredient5: null,
  strMeasure5: null,
};

export const fixtureMealSummaries: MealSummaryDto[] = [
  {
    idMeal: '52772',
    strMeal: 'Teriyaki Chicken Casserole',
    strMealThumb: fixtureMeal.strMealThumb,
  },
  { idMeal: '52795', strMeal: 'Chicken Handi', strMealThumb: null },
];

export const fixtureCategories: CategoryDto[] = [
  {
    idCategory: '1',
    strCategory: 'Beef',
    strCategoryThumb: 'https://www.themealdb.com/images/category/beef.png',
    strCategoryDescription: 'Beef dishes',
  },
  {
    idCategory: '2',
    strCategory: 'Chicken',
    strCategoryThumb: 'https://www.themealdb.com/images/category/chicken.png',
    strCategoryDescription: 'Chicken dishes',
  },
];

/** TheMealDB paths, as mockFetch matches them. */
export const MEALDB_PATHS = {
  categories: '/api/json/v1/1/categories.php',
  filter: '/api/json/v1/1/filter.php',
  search: '/api/json/v1/1/search.php',
  lookup: '/api/json/v1/1/lookup.php',
  random: '/api/json/v1/1/random.php',
} as const;
