import { Image } from 'react-native';

import { recipePhotoCredit, recipePhotoUrl } from '../utils/recipePhoto';

const API_URL = 'https://www.themealdb.com/images/media/meals/x.jpg';
// Ayam Percik: TheMealDB's photo is a blurry video still, so the app ships its own.
const REPLACED_ID = '53050';

describe('recipe photos', () => {
  afterEach(() => jest.restoreAllMocks());

  it("keeps TheMealDB's photo for most recipes", () => {
    expect(recipePhotoUrl('52772', API_URL)).toBe(API_URL);
    expect(recipePhotoCredit('52772')).toBeNull();
  });

  it('uses the bundled sharper photo for a replaced recipe, and credits its author', () => {
    // In tests image files are stubs, so stand in for React Native's asset lookup.
    jest
      .spyOn(Image, 'resolveAssetSource')
      .mockReturnValue({ uri: 'asset:/meal_53050.jpg', width: 1280, height: 1280, scale: 1 });

    expect(recipePhotoUrl(REPLACED_ID, API_URL)).toBe('asset:/meal_53050.jpg');
    expect(recipePhotoCredit(REPLACED_ID)).toBe('Unilokman25, CC BY-SA 4.0');
  });
});
