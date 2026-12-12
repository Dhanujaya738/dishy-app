import { getInitials, isGeneratedIcon } from '../Avatar';

describe('getInitials', () => {
  it('takes the first letters of the first two words', () => {
    expect(getInitials('emily  johnson smith')).toBe('EJ');
  });
});

describe('isGeneratedIcon', () => {
  it("spots DummyJSON's generated pattern icons", () => {
    expect(isGeneratedIcon('https://dummyjson.com/icon/emilys/128')).toBe(true);
  });

  it('keeps real photos', () => {
    expect(isGeneratedIcon('https://example.com/me.jpg')).toBe(false);
    expect(isGeneratedIcon(undefined)).toBe(false);
  });
});
