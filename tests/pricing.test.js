const {
  getSubtotal,
  getQuantityDiscount,
  getCategoryDiscount,
  getBulkDiscount,
  getTotal
} = require('../src/pricing');

test.each([
  [0, 0],
  [2, 0],
  [3, 15],
  [4, 20],
  [5, 50],
  [9, 90],
  [10, 150],
  [11, 165]
])('getQuantityDiscount: %i шт. — скидка %i руб.', (quantity, discount) => {
  expect(getQuantityDiscount({ price: 100, quantity })).toBeCloseTo(discount);
});

test('getCategoryDiscount: 5% на книги и 7% на электронику', () => {
  const cart = [
    { id: '1', title: 'Книга', price: 1000, quantity: 2, category: 'books' },
    { id: '2', title: 'Телефон', price: 7000, quantity: 1, category: 'electronics' },
    { id: '3', title: 'Футболка', price: 1000, quantity: 1, category: 'clothing' }
  ];

  expect(getSubtotal(cart)).toBe(10000);
  expect(getCategoryDiscount(cart)).toBeCloseTo(100 + 490);
});

test('getCategoryDiscount: при subtotal 9999 скидка только на книги', () => {
  const cart = [
    { price: 2000, quantity: 1, category: 'books' },
    { price: 7999, quantity: 1, category: 'electronics' }
  ];

  expect(getSubtotal(cart)).toBe(9999);
  expect(getCategoryDiscount(cart)).toBeCloseTo(100);
});

test('getTotal учитывает все три вида скидок', () => {
  const cart = [
    { price: 1000, quantity: 5, category: 'books' },
    { price: 2000, quantity: 5, category: 'electronics' }
  ];

  // Подытог 15000; скидки 1500 за количество, 950 за категории, 450 за корзину.
  expect(getSubtotal(cart)).toBe(15000);
  expect(getTotal(cart)).toBe(15000 - 1500 - 950 - 450);
});

test('getTotal возвращает 0, если скидки превышают подытог', () => {
  // Искусственный случай: отрицательная цена компенсирует большую часть подытога.
  // При обычных неотрицательных ценах скидки не могут превышать подытог.
  const cart = [
    { price: 1000, quantity: 10, category: 'books' },
    { price: -9900, quantity: 1, category: 'clothing' }
  ];

  const subtotal = getSubtotal(cart);
  const discounts = cart.reduce((sum, item) => sum + getQuantityDiscount(item), 0)
    + getCategoryDiscount(cart) + getBulkDiscount(cart);

  expect(subtotal).toBe(100);
  expect(discounts).toBeGreaterThan(subtotal);
  expect(getTotal(cart)).toBe(0);
});
