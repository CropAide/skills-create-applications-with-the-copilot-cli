#!/usr/bin/env node

function showUsage() {
  console.error('Usage: node src/calculator.js <number> <operator> <number>');
  console.error('Operators: +, -, *, /');
}

function calculate(left, right, operator) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError('Both operands must be valid numbers.');
  }

  // The calculator supports only the four basic operations: addition, subtraction,
  // multiplication, and division.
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
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

if (require.main === module) {
  const [, , leftInput, operator, rightInput] = process.argv;

  if (leftInput === undefined || operator === undefined || rightInput === undefined) {
    showUsage();
    process.exitCode = 1;
  } else {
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

module.exports = { calculate };
