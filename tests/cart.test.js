const { createCart, addItem, removeItem, countItems } = require('../src/cart');

const book = { id: '1', title: 'Книга', price: 500, quantity: 2, category: 'books' };
const phone = { id: '2', title: 'Телефон', price: 10000, quantity: 3, category: 'electronics' };

test('createCart возвращает пустой массив', () => {
  expect(createCart()).toEqual([]);
});

test('addItem добавляет новый товар', () => {
  const cart = addItem(createCart(), book);
  expect(cart).toHaveLength(1);
  expect(cart[0]).toEqual(book);
});

test('addItem увеличивает количество существующего товара', () => {
  let cart = addItem(createCart(), book);
  cart = addItem(cart, { ...book, quantity: 3 });
  expect(cart).toHaveLength(1);
  expect(cart[0]).toEqual({ ...book, quantity: 5 });
});

test('removeItem удаляет товар по id', () => {
  const cart = removeItem([book, phone], book.id);
  expect(cart).toHaveLength(1);
  expect(cart[0]).toEqual(phone);
});

test('countItems считает общее количество единиц', () => {
  expect(countItems([book, phone])).toBe(5);
  expect(countItems([])).toBe(0);
});
