const { formatPrice, pluralizeItems } = require('../src/formatter');

test('formatPrice форматирует число с копейками', () => {
  expect(formatPrice(1234.5)).toBe('1 234,50 ₽');
});

test('formatPrice бросает ошибку для строки', () => {
  expect(() => formatPrice('100')).toThrow('Amount must be a number');
});

test('pluralizeItems правильно склоняет слово товар', () => {
  expect(pluralizeItems(1)).toBe('1 товар');
  expect(pluralizeItems(3)).toBe('3 товара');
  expect(pluralizeItems(11)).toBe('11 товаров');
});
