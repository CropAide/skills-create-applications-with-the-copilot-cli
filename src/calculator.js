#!/usr/bin/env node

function showUsage() {
  console.error('Usage: node src/calculator.js <number> <operator> <number>');
  console.error('   or: node src/calculator.js sqrt <number>');
  console.error('Operators: +, -, *, /, %, ^');
}

function assertFiniteNumber(value, name) {
  if (!Number.isFinite(value)) {
    throw new TypeError(`${name} must be a valid number.`);
  }
}

function modulo(a, b) {
  assertFiniteNumber(a, 'The first operand');
  assertFiniteNumber(b, 'The second operand');

  if (b === 0) {
    throw new RangeError('Cannot calculate modulo by zero.');
  }

  return a % b;
}

function power(base, exponent) {
  assertFiniteNumber(base, 'The base');
  assertFiniteNumber(exponent, 'The exponent');
  return base ** exponent;
}

function squareRoot(n) {
  assertFiniteNumber(n, 'The operand');

  if (n < 0) {
    throw new RangeError('Cannot calculate the square root of a negative number.');
  }

  return Math.sqrt(n);
}

function calculate(left, right, operator) {
  assertFiniteNumber(left, 'The first operand');
  assertFiniteNumber(right, 'The second operand');

  // The calculator supports addition, subtraction, multiplication, division,
  // modulo, and exponentiation.
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      if (right === 0) {
        throw new RangeError('Cannot divide by zero.');
      }
      return left / right;
    case '%':
      return modulo(left, right);
    case '^':
      return power(left, right);
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length === 2 && args[0] === 'sqrt') {
    try {
      console.log(squareRoot(Number(args[1])));
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  } else if (args.length !== 3) {
    showUsage();
    process.exitCode = 1;
  } else {
    const [leftInput, operator, rightInput] = args;

    try {
      console.log(calculate(Number(leftInput), Number(rightInput), operator));
    } catch (error) {
      console.error(error.message);
      if (error.message.startsWith('Unsupported operator')) {
        showUsage();
      }
      process.exitCode = 1;
    }
  }
}

module.exports = { calculate, modulo, power, squareRoot };
