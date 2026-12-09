import { splitSteps } from '../utils/splitSteps';

describe('splitSteps', () => {
  it('returns no steps for empty instructions', () => {
    expect(splitSteps(null)).toEqual([]);
    expect(splitSteps('')).toEqual([]);
    expect(splitSteps(' \r\n ')).toEqual([]);
  });

  it('makes one step per line and drops blank lines', () => {
    expect(splitSteps('Boil water.\r\n\r\nAdd pasta.\nDrain.')).toEqual([
      'Boil water.',
      'Add pasta.',
      'Drain.',
    ]);
  });

  it('drops "STEP 1" style heading lines', () => {
    expect(splitSteps('step 1\r\nTip the carrots into a bowl.\r\nSTEP 2\r\nServe.')).toEqual([
      'Tip the carrots into a bowl.',
      'Serve.',
    ]);
  });

  it('removes the number in front of a step, since the app numbers steps itself', () => {
    expect(splitSteps('1. Heat the oil.\n2) Fry the onion.\nStep 3: Add rice.')).toEqual([
      'Heat the oil.',
      'Fry the onion.',
      'Add rice.',
    ]);
  });

  it('keeps numbers that are part of the sentence', () => {
    expect(splitSteps('2 eggs go in first.')).toEqual(['2 eggs go in first.']);
    expect(splitSteps('1.5 cups of milk, warmed.')).toEqual(['1.5 cups of milk, warmed.']);
    expect(splitSteps('Bake at 180C for 20 minutes.')).toEqual(['Bake at 180C for 20 minutes.']);
  });

  it('splits one long paragraph into steps of two sentences', () => {
    const sentence = 'Stir the sauce slowly over a low heat until it is smooth and glossy.';
    const paragraph = Array.from({ length: 6 }, () => sentence).join(' ');

    const steps = splitSteps(paragraph);

    expect(steps).toHaveLength(3);
    expect(steps[0]).toBe(`${sentence} ${sentence}`);
  });

  it('leaves a short single paragraph alone', () => {
    expect(splitSteps('Mix everything. Serve cold.')).toEqual(['Mix everything. Serve cold.']);
  });
});
