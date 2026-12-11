import {
  buildRecipeLink,
  buildShareMessage,
  isRecipeId,
  parseRecipeLink,
} from '../utils/recipeLink';

describe('buildRecipeLink', () => {
  it('builds a dishy link from a recipe id', () => {
    expect(buildRecipeLink('52772')).toBe('dishy://recipe/52772');
  });

  it('ignores spaces around the id', () => {
    expect(buildRecipeLink(' 52772 ')).toBe('dishy://recipe/52772');
  });

  it.each(['', 'abc', '52772/../1', '12 34', '-5'])('refuses "%s"', id => {
    expect(() => buildRecipeLink(id)).toThrow('Not a recipe id');
  });
});

describe('parseRecipeLink', () => {
  it.each([
    ['dishy://recipe/52772', '52772'],
    ['dishy://recipe/52772/', '52772'],
    ['Dishy://recipe/52772', '52772'],
    ['dishy://recipe/52772?utm=whatsapp', '52772'],
    ['dishy://recipe/52772#steps', '52772'],
    ['  dishy://recipe/999999  ', '999999'],
  ])('reads %s', (url, id) => {
    expect(parseRecipeLink(url)).toBe(id);
  });

  it.each([
    null,
    undefined,
    '',
    'dishy://',
    'dishy://recipe/',
    'dishy://recipe/abc',
    'dishy://recipes/52772',
    'dishy://recipe/52772/steps',
    'https://recipe/52772',
    'https://www.themealdb.com/meal/52772',
    'notdishy://recipe/52772',
  ])('rejects %p', url => {
    expect(parseRecipeLink(url)).toBeNull();
  });

  it('reads back every link it builds', () => {
    for (const id of ['1', '52772', '1234567890']) {
      expect(parseRecipeLink(buildRecipeLink(id))).toBe(id);
    }
  });
});

describe('isRecipeId', () => {
  it('accepts numbers only', () => {
    expect(isRecipeId('52772')).toBe(true);
    expect(isRecipeId('52772a')).toBe(false);
  });
});

describe('buildShareMessage', () => {
  it('includes the recipe name and its link', () => {
    expect(buildShareMessage('Teriyaki Chicken Casserole', '52772')).toBe(
      'Teriyaki Chicken Casserole on Dishy 🍲 Open it here: dishy://recipe/52772',
    );
  });
});
