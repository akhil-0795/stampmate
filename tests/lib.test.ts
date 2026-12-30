import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cardProgress } from '../src/lib/loyalty.ts';
import { parseShopQr } from '../src/lib/qr.ts';
import { validateAuth } from '../src/lib/validation.ts';

test('progress follows the shop threshold, not a fixed four', () => {
  assert.deepEqual(cardProgress(3, 4), { filled: 3, total: 4, remaining: 1, rewardReady: false });
  assert.equal(cardProgress(5, 5).rewardReady, true);
  assert.equal(cardProgress(4, 8).remaining, 4);
});

test('progress never overfills and rejects bad input', () => {
  assert.equal(cardProgress(9, 4).filled, 4);
  assert.throws(() => cardProgress(-1, 4), RangeError);
  assert.throws(() => cardProgress(1.5, 4), RangeError);
  assert.throws(() => cardProgress(0, 0), RangeError);
  assert.throws(() => cardProgress(0, 31), RangeError);
});

test('only StampMate shop codes are accepted', () => {
  const id = '3f2b8c1a-9d4e-4f6a-b2c7-1a2b3c4d5e6f';
  assert.equal(parseShopQr(`stampmate://shop/${id}`), id);
  assert.equal(parseShopQr(`https://example.com/shop/${id}`), null);
  assert.equal(parseShopQr('stampmate://shop/123'), null);
  assert.equal(parseShopQr(`stampmate://shop/${id}?stamps=4`), null);
});

test('form validation', () => {
  assert.deepEqual(validateAuth('login', { name: '', email: 'a@b.co', password: 'x' }), {});
  const errors = validateAuth('register', { name: ' ', email: 'nope', password: 'short' });
  assert.deepEqual(Object.keys(errors).sort(), ['email', 'name', 'password']);
});
