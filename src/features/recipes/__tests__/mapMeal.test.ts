import { fixtureMeal } from '../../../../test/fixtures/meals';
import { ingredientImageUrl, mapMeal, mapMealSummary, mealThumbnailUrl } from '../utils/mapMeal';

describe('mapMeal', () => {
  const recipe = mapMeal(fixtureMeal);

  it('copies the basic fields', () => {
    expect(recipe).toMatchObject({
      id: '52772',
      name: 'Teriyaki Chicken Casserole',
      category: 'Chicken',
      area: 'Japanese',
      youtubeUrl: 'https://www.youtube.com/watch?v=4aZr5hZXP_s',
    });
  });

  it('turns the numbered ingredient fields into a list and skips empty slots', () => {
    expect(recipe.ingredients.map(ingredient => ingredient.name)).toEqual([
      'soy sauce',
      'water',
      'chicken breasts',
    ]);
  });

  it('trims measures and uses an empty string when there is none', () => {
    expect(recipe.ingredients[0]?.measure).toBe('3/4 cup');
    expect(recipe.ingredients[2]?.measure).toBe('');
  });

  it('gives every ingredient a picture url', () => {
    expect(recipe.ingredients[0]?.imageUrl).toBe(
      'https://www.themealdb.com/images/ingredients/soy%20sauce-Small.png',
    );
  });

  it('splits tags and drops blank ones', () => {
    expect(mapMeal({ ...fixtureMeal, strTags: 'Meat, Casserole,' }).tags).toEqual([
      'Meat',
      'Casserole',
    ]);
    expect(mapMeal({ ...fixtureMeal, strTags: null }).tags).toEqual([]);
  });

  it('turns empty strings into null', () => {
    expect(recipe.sourceUrl).toBeNull();
    expect(mapMeal({ ...fixtureMeal, strYoutube: '  ' }).youtubeUrl).toBeNull();
  });

  it('splits the instructions into steps', () => {
    expect(recipe.steps).toEqual([
      'Preheat oven to 350° F.',
      'Combine soy sauce and water in a saucepan.',
      'Bake for 35 minutes.',
    ]);
  });
});

describe('mapMealSummary', () => {
  it('adds the category the list was loaded for', () => {
    expect(
      mapMealSummary({ idMeal: '1', strMeal: ' Pie ', strMealThumb: null }, 'Dessert'),
    ).toEqual({ id: '1', name: 'Pie', imageUrl: null, category: 'Dessert' });
  });
});

describe('image urls', () => {
  it('asks TheMealDB for the small thumbnail', () => {
    expect(mealThumbnailUrl('https://x.com/a.jpg')).toBe('https://x.com/a.jpg/small');
    expect(mealThumbnailUrl(null)).toBeNull();
  });

  it('encodes ingredient names', () => {
    expect(ingredientImageUrl('Self-raising Flour')).toContain('Self-raising%20Flour-Small.png');
  });
});
