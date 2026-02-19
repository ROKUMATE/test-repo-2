const {
  isPrime,
  countPrimes,
  countEvens,
  countOdds,
} = require('./primeCounter');

describe('isPrime', () => {
  test('should return false for numbers less than 2', () => {
    expect(isPrime(0)).toBe(false);
    expect(isPrime(1)).toBe(false);
    expect(isPrime(-5)).toBe(false);
  });

  test('should return true for prime numbers', () => {
    expect(isPrime(2)).toBe(true);
    expect(isPrime(3)).toBe(true);
    expect(isPrime(5)).toBe(true);
    expect(isPrime(7)).toBe(true);
    expect(isPrime(11)).toBe(true);
    expect(isPrime(13)).toBe(true);
    expect(isPrime(97)).toBe(true);
  });

  test('should return false for composite numbers', () => {
    expect(isPrime(4)).toBe(false);
    expect(isPrime(6)).toBe(false);
    expect(isPrime(8)).toBe(false);
    expect(isPrime(9)).toBe(false);
    expect(isPrime(100)).toBe(false);
  });
});

describe('countPrimes', () => {
  test('should count primes correctly in small ranges', () => {
    expect(countPrimes(1, 10)).toBe(4); // 2, 3, 5, 7
    expect(countPrimes(2, 10)).toBe(4); // 2, 3, 5, 7
    expect(countPrimes(1, 20)).toBe(8); // 2, 3, 5, 7, 11, 13, 17, 19
  });

  test('should count primes correctly when a equals b', () => {
    expect(countPrimes(2, 2)).toBe(1); // 2 is prime
    expect(countPrimes(7, 7)).toBe(1); // 7 is prime
    expect(countPrimes(4, 4)).toBe(0); // 4 is not prime
  });

  test('should count primes in larger ranges', () => {
    expect(countPrimes(1, 100)).toBe(25);
  });

  test('should throw error if a or b are not numbers', () => {
    expect(() => countPrimes('1', 10)).toThrow('Both a and b must be numbers');
    expect(() => countPrimes(1, '10')).toThrow('Both a and b must be numbers');
    expect(() => countPrimes(null, 10)).toThrow('Both a and b must be numbers');
  });

  test('should throw error if a or b are not integers', () => {
    expect(() => countPrimes(1.5, 10)).toThrow('Both a and b must be integers');
    expect(() => countPrimes(1, 10.5)).toThrow('Both a and b must be integers');
  });

  test('should throw error if a or b are outside valid range', () => {
    expect(() => countPrimes(0, 10)).toThrow(
      'Both a and b must be between 1 and 100',
    );
    expect(() => countPrimes(1, 101)).toThrow(
      'Both a and b must be between 1 and 100',
    );
    expect(() => countPrimes(-1, 10)).toThrow(
      'Both a and b must be between 1 and 100',
    );
    expect(() => countPrimes(1, 200)).toThrow(
      'Both a and b must be between 1 and 100',
    );
  });

  test('should throw error if a is greater than b', () => {
    expect(() => countPrimes(10, 5)).toThrow(
      'a must be less than or equal to b',
    );
  });

  test('should handle edge cases at boundaries', () => {
    expect(countPrimes(1, 1)).toBe(0); // 1 is not prime
    expect(countPrimes(1, 2)).toBe(1); // Only 2 is prime
    expect(countPrimes(99, 100)).toBe(0); // Neither is prime
  });

  test('should work with valid maximum range', () => {
    // This should not throw
    expect(() => countPrimes(1, 100)).not.toThrow();
    expect(countPrimes(100, 100)).toBe(0); // 100 is not prime
  });
});

describe('countEvens', () => {
  test('should count evens correctly in small ranges', () => {
    expect(countEvens(1, 10)).toBe(5); // 2, 4, 6, 8, 10
    expect(countEvens(2, 10)).toBe(5); // 2, 4, 6, 8, 10
    expect(countEvens(1, 20)).toBe(10); // 2, 4, 6, 8, 10, 12, 14, 16, 18, 20
  });

  test('should count evens correctly when a equals b', () => {
    expect(countEvens(2, 2)).toBe(1); // 2 is even
    expect(countEvens(7, 7)).toBe(0); // 7 is odd
    expect(countEvens(4, 4)).toBe(1); // 4 is even
  });

  test('should count evens in larger ranges', () => {
    expect(countEvens(1, 100)).toBe(50); // 50 even numbers from 1 to 100
    expect(countEvens(1, 50)).toBe(25); // 25 even numbers from 1 to 50
  });

  test('should throw error if a or b are not numbers', () => {
    expect(() => countEvens('1', 10)).toThrow('Both a and b must be numbers');
    expect(() => countEvens(1, '10')).toThrow('Both a and b must be numbers');
    expect(() => countEvens(null, 10)).toThrow('Both a and b must be numbers');
  });

  test('should throw error if a or b are not integers', () => {
    expect(() => countEvens(1.5, 10)).toThrow('Both a and b must be integers');
    expect(() => countEvens(1, 10.5)).toThrow('Both a and b must be integers');
  });

  test('should throw error if a or b are outside valid range', () => {
    expect(() => countEvens(0, 10)).toThrow(
      'Both a and b must be between 1 and 100',
    );
    expect(() => countEvens(1, 101)).toThrow(
      'Both a and b must be between 1 and 100',
    );
    expect(() => countEvens(-1, 10)).toThrow(
      'Both a and b must be between 1 and 100',
    );
    expect(() => countEvens(1, 200)).toThrow(
      'Both a and b must be between 1 and 100',
    );
  });

  test('should throw error if a is greater than b', () => {
    expect(() => countEvens(10, 5)).toThrow(
      'a must be less than or equal to b',
    );
  });

  test('should handle edge cases at boundaries', () => {
    expect(countEvens(1, 1)).toBe(0); // 1 is odd
    expect(countEvens(1, 2)).toBe(1); // Only 2 is even
    expect(countEvens(99, 100)).toBe(1); // Only 100 is even
  });

  test('should work with valid maximum range', () => {
    // This should not throw
    expect(() => countEvens(1, 100)).not.toThrow();
    expect(countEvens(100, 100)).toBe(1); // 100 is even
  });
});

describe('countOdds', () => {
  test('should count odds correctly in small ranges', () => {
    expect(countOdds(1, 10)).toBe(5); // 1, 3, 5, 7, 9
    expect(countOdds(2, 10)).toBe(4); // 3, 5, 7, 9
    expect(countOdds(1, 20)).toBe(10); // 1, 3, 5, 7, 9, 11, 13, 15, 17, 19
  });

  test('should count odds correctly when a equals b', () => {
    expect(countOdds(2, 2)).toBe(0); // 2 is even
    expect(countOdds(7, 7)).toBe(1); // 7 is odd
    expect(countOdds(5, 5)).toBe(1); // 5 is odd
  });

  test('should count odds in larger ranges', () => {
    expect(countOdds(1, 100)).toBe(50); // 50 odd numbers from 1 to 100
    expect(countOdds(1, 50)).toBe(25); // 25 odd numbers from 1 to 50
  });

  test('should throw error if a or b are not numbers', () => {
    expect(() => countOdds('1', 10)).toThrow('Both a and b must be numbers');
    expect(() => countOdds(1, '10')).toThrow('Both a and b must be numbers');
    expect(() => countOdds(null, 10)).toThrow('Both a and b must be numbers');
  });

  test('should throw error if a or b are not integers', () => {
    expect(() => countOdds(1.5, 10)).toThrow('Both a and b must be integers');
    expect(() => countOdds(1, 10.5)).toThrow('Both a and b must be integers');
  });

  test('should throw error if a or b are outside valid range', () => {
    expect(() => countOdds(0, 10)).toThrow(
      'Both a and b must be between 1 and 100',
    );
    expect(() => countOdds(1, 101)).toThrow(
      'Both a and b must be between 1 and 100',
    );
    expect(() => countOdds(-1, 10)).toThrow(
      'Both a and b must be between 1 and 100',
    );
    expect(() => countOdds(1, 200)).toThrow(
      'Both a and b must be between 1 and 100',
    );
  });

  test('should throw error if a is greater than b', () => {
    expect(() => countOdds(10, 5)).toThrow('a must be less than or equal to b');
  });

  test('should handle edge cases at boundaries', () => {
    expect(countOdds(1, 1)).toBe(1); // 1 is odd
    expect(countOdds(1, 2)).toBe(1); // Only 1 is odd
    expect(countOdds(99, 100)).toBe(1); // Only 99 is odd
  });

  test('should work with valid maximum range', () => {
    // This should not throw
    expect(() => countOdds(1, 100)).not.toThrow();
    expect(countOdds(100, 100)).toBe(0); // 100 is even
  });
});
