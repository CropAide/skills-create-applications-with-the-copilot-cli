const assert = require('node:assert/strict');
const test = require('node:test');

const {
  calculate,
  modulo,
  power,
  squareRoot,
} = require('../calculator.js');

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

test('calculates the remainder with modulo', () => {
  assert.equal(modulo(5, 2), 1);
  assert.equal(modulo(17, 5), 2);
  assert.equal(calculate(45, 2, '%'), 1);
});

test('raises a base to an exponent', () => {
  assert.equal(power(2, 3), 8);
  assert.equal(power(2, -2), 0.25);
  assert.equal(calculate(2, 3, '^'), 8);
});

test('calculates the square root', () => {
  assert.equal(squareRoot(16), 4);
  assert.equal(squareRoot(81), 9);
  assert.equal(squareRoot(0), 0);
});

test('handles negative and decimal operands for every operation', () => {
  assert.equal(calculate(-2.5, 1.5, '+'), -1);
  assert.equal(calculate(-2.5, 1.5, '-'), -4);
  assert.equal(calculate(-2.5, 1.5, '*'), -3.75);
  assert.equal(calculate(-2.5, 1.5, '/'), -5 / 3);
  assert.equal(modulo(-7, 3), -1);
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

test('rejects modulo by zero', () => {
  assert.throws(
    () => modulo(20, 0),
    { name: 'RangeError', message: 'Cannot calculate modulo by zero.' },
  );
});

test('rejects square roots of negative numbers', () => {
  assert.throws(
    () => squareRoot(-1),
    {
      name: 'RangeError',
      message: 'Cannot calculate the square root of a negative number.',
    },
  );
});

test('rejects non-finite operands', () => {
  assert.throws(
    () => calculate(Number.NaN, 2, '+'),
    { name: 'TypeError', message: 'The first operand must be a valid number.' },
  );
  assert.throws(
    () => calculate(2, Number.POSITIVE_INFINITY, '*'),
    { name: 'TypeError', message: 'The second operand must be a valid number.' },
  );
});

test('rejects unsupported operators', () => {
  assert.throws(
    () => calculate(2, 3, '?'),
    { name: 'Error', message: 'Unsupported operator: ?' },
  );
});
