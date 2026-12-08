import { readJson, removeKey, storage, StorageKeys, writeJson } from '../storage';

type Point = { x: number };
const isPoint = (value: unknown): value is Point =>
  typeof value === 'object' && value !== null && typeof (value as Point).x === 'number';

describe('storage helpers', () => {
  beforeEach(() => storage.clearAll());

  test('writes and reads back valid JSON', () => {
    writeJson(StorageKeys.USER, { x: 1 });
    expect(readJson(StorageKeys.USER, isPoint)).toEqual({ x: 1 });
  });

  test('returns null when nothing is stored', () => {
    expect(readJson(StorageKeys.USER, isPoint)).toBeNull();
  });

  test('returns null for corrupted JSON instead of crashing', () => {
    storage.set(StorageKeys.USER, '{not json');
    expect(readJson(StorageKeys.USER, isPoint)).toBeNull();
  });

  test('returns null when the stored shape is wrong', () => {
    writeJson(StorageKeys.USER, { x: 'one' });
    expect(readJson(StorageKeys.USER, isPoint)).toBeNull();
  });

  test('removeKey deletes the value', () => {
    writeJson(StorageKeys.USER, { x: 1 });
    removeKey(StorageKeys.USER);
    expect(readJson(StorageKeys.USER, isPoint)).toBeNull();
  });
});
