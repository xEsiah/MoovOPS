const { validateStation, validateTemp, idempotent } = require('../pipeline');

test('no empty coords', () => {
  expect(validateStation({ latitude: 48.8, longitude: 2.3 })).toBe(true);
  expect(validateStation({ latitude: null, longitude: 2.3 })).toBe(false);
});

test('temp range', () => {
  expect(validateTemp(15)).toBe(true);
  expect(validateTemp(100)).toBe(false);
  expect(validateTemp(-30)).toBe(false);
});

test('idempotence', () => {
  expect(idempotent([1, 2, 2])).toEqual([1, 2]);
});