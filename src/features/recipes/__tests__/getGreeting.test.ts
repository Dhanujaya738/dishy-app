import { getGreeting } from '../utils/getGreeting';

const at = (hour: number, minute = 0) => new Date(2026, 11, 8, hour, minute);

describe('getGreeting', () => {
  it.each([
    [5, 0, 'Good morning'],
    [11, 59, 'Good morning'],
    [12, 0, 'Good afternoon'],
    [16, 59, 'Good afternoon'],
    [17, 0, 'Good evening'],
    [23, 30, 'Good evening'],
    [2, 0, 'Good evening'],
  ])('at %i:%i says "%s"', (hour, minute, expected) => {
    expect(getGreeting(at(hour, minute))).toBe(expected);
  });
});
