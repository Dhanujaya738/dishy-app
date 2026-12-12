import { fixtureMeal } from '../../../../test/fixtures/meals';
import {
  mapCategory,
  ingredientImageUrl,
  mapMeal,
  mapMealSummary,
  safeHttpsUrl,
  safeYoutubeUrl,
} from '../utils/mapMeal';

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
      'https://www.themealdb.com/images/ingredients/soy%20sauce-Medium.png',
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
  it('keeps the original meal photo, not a re-compressed resized copy', () => {
    expect(mapMeal(fixtureMeal).imageUrl).toBe(fixtureMeal.strMealThumb);
  });

  it('encodes ingredient names', () => {
    expect(ingredientImageUrl('Self-raising Flour')).toContain('Self-raising%20Flour-Medium.png');
  });
});

describe('links from the API are checked before the app uses them', () => {
  it('keeps real YouTube links', () => {
    expect(safeYoutubeUrl('https://www.youtube.com/watch?v=4aZr5hZXP_s')).toBe(
      'https://www.youtube.com/watch?v=4aZr5hZXP_s',
    );
    expect(safeYoutubeUrl(' https://youtu.be/abc ')).toBe('https://youtu.be/abc');
  });

  it.each([
    'http://www.youtube.com/watch?v=1',
    'https://evil.example/watch?v=1',
    'https://www.youtube.com.evil.example/x',
    'intent://scan/#Intent;scheme=zxing;end',
    // eslint-disable-next-line no-script-url -- a bad link the app must reject
    'javascript:alert(1)',
    '',
    null,
  ])('drops %p as a video link', value => {
    expect(safeYoutubeUrl(value)).toBeNull();
  });

  it('only keeps https photo and source links', () => {
    expect(safeHttpsUrl('https://www.themealdb.com/a.jpg')).toBe('https://www.themealdb.com/a.jpg');
    expect(safeHttpsUrl('http://www.themealdb.com/a.jpg')).toBeNull();
    expect(safeHttpsUrl('file:///data/secret')).toBeNull();
  });
});

describe('mapCategory', () => {
  const dto = {
    idCategory: '1',
    strCategory: 'Beef',
    strCategoryThumb: 'https://www.themealdb.com/images/category/beef.png',
    strCategoryDescription: 'Beef is the culinary name for meat from cattle.',
  };

  it('keeps the name and the category photo', () => {
    expect(mapCategory(dto)).toEqual({
      id: '1',
      name: 'Beef',
      imageUrl: 'https://www.themealdb.com/images/category/beef.png',
    });
  });

  it('drops a photo link that is not https', () => {
    expect(mapCategory({ ...dto, strCategoryThumb: 'http://x.com/beef.png' }).imageUrl).toBeNull();
  });
});
