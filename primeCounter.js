/**
 * Check if a number is prime
 * @param {number} num - Number to check
 * @returns {boolean} - True if prime, false otherwise
 */
function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  // Check odd divisors up to sqrt(num)
  const sqrt = Math.sqrt(num);
  for (let i = 3; i <= sqrt; i += 2) {
    if (num % i === 0) return false;
  }

  return true;
}

/**
 * Count prime numbers between a and b (inclusive)
 * @param {number} a - Start of range (1-100)
 * @param {number} b - End of range (1-100)
 * @returns {number} - Count of prime numbers in range
 * @throws {Error} - If inputs are invalid
 */
function countPrimes(a, b) {
  // Validate inputs
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Both a and b must be numbers');
  }

  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new Error('Both a and b must be integers');
  }

  if (a < 1 || a > 100 || b < 1 || b > 100) {
    throw new Error('Both a and b must be between 1 and 100');
  }

  if (a > b) {
    throw new Error('a must be less than or equal to b');
  }

  let count = 0;
  for (let i = a; i <= b; i++) {
    if (isPrime(i)) {
      count++;
    }
  }

  return count;
}

/**
 * Count even numbers between a and b (inclusive)
 * @param {number} a - Start of range (1-100)
 * @param {number} b - End of range (1-100)
 * @returns {number} - Count of even numbers in range
 * @throws {Error} - If inputs are invalid
 */
function countEvens(a, b) {
  // Validate inputs
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Both a and b must be numbers');
  }

  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new Error('Both a and b must be integers');
  }

  if (a < 1 || a > 100 || b < 1 || b > 100) {
    throw new Error('Both a and b must be between 1 and 100');
  }

  if (a > b) {
    throw new Error('a must be less than or equal to b');
  }

  let count = 0;
  for (let i = a; i <= b; i++) {
    if (i % 2 === 0) {
      count++;
    }
  }

  return count;
}

/**
 * Count odd numbers between a and b (inclusive)
 * @param {number} a - Start of range (1-100)
 * @param {number} b - End of range (1-100)
 * @returns {number} - Count of odd numbers in range
 * @throws {Error} - If inputs are invalid
 */
function countOdds(a, b) {
  // Validate inputs
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Both a and b must be numbers');
  }

  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new Error('Both a and b must be integers');
  }

  if (a < 1 || a > 100 || b < 1 || b > 100) {
    throw new Error('Both a and b must be between 1 and 100');
  }

  if (a > b) {
    throw new Error('a must be less than or equal to b');
  }

  let count = 0;
  for (let i = a; i <= b; i++) {
    if (i % 2 !== 0) {
      count++;
    }
  }

  return count;
}

module.exports = {
  isPrime,
  countPrimes,
  countEvens,
  countOdds,
};
