const assert = require('node:assert/strict');
const test = require('node:test');

const { calculate } = require('../calculator.js');

test('adds the example operands', () => {
  assert.equal(calculate(2, 3, '+'), 5);
});

test('subtracts the example operands', () => {
  assert.equal(calculate(10, 4, '-'), 6);
});

test('multiplies the example operands', () => {
  assert.equal(calculate(45, 2, '*'), 90);
});

test('divides the example operands', () => {
  assert.equal(calculate(20, 5, '/'), 4);
});

test('handles negative and decimal operands for every operation', () => {
  assert.equal(calculate(-2.5, 1.5, '+'), -1);
  assert.equal(calculate(-2.5, 1.5, '-'), -4);
  assert.equal(calculate(-2.5, 1.5, '*'), -3.75);
  assert.equal(calculate(-2.5, 1.5, '/'), -5 / 3);
});

test('handles zero in valid operations', () => {
  assert.equal(calculate(0, 7, '+'), 7);
  assert.equal(calculate(7, 0, '-'), 7);
  assert.equal(calculate(0, 7, '*'), 0);
  assert.equal(calculate(0, 7, '/'), 0);
});

test('rejects division by zero', () => {
  assert.throws(
    () => calculate(20, 0, '/'),
    { name: 'RangeError', message: 'Cannot divide by zero.' },
  );
});

test('rejects non-finite operands', () => {
  assert.throws(
    () => calculate(Number.NaN, 2, '+'),
    { name: 'TypeError', message: 'Both operands must be valid numbers.' },
  );
  assert.throws(
    () => calculate(2, Number.POSITIVE_INFINITY, '*'),
    { name: 'TypeError', message: 'Both operands must be valid numbers.' },
  );
});

test('rejects unsupported operators', () => {
  assert.throws(
    () => calculate(2, 3, '%'),
    { name: 'Error', message: 'Unsupported operator: %' },
  );
});
