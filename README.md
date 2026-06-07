# Prime Counter

A Node.js application that counts the number of prime numbers between two given numbers.

## Description

This application counts prime numbers in a specified range between two numbers `a` and `b`, where both numbers must be between 1 and 10000 (inclusive).

## Features

- Efficient prime number detection algorithm
- Input validation (numbers must be between 1 and 10000)
- Comprehensive error handling
- Full test coverage

## Installation

```bash
npm install
```

## Usage

Run the application from the command line:

```bash
node index.js <a> <b>
```

Where:

- `a` is the start of the range (1-10000)
- `b` is the end of the range (1-10000)
- `a` must be less than or equal to `b`

### Examples

```bash
# Count primes between 1 and 10
node index.js 1 10
# Output: Number of prime numbers between 1 and 10: 4

# Count primes between 1 and 100
node index.js 1 100
# Output: Number of prime numbers between 1 and 100: 25

# Count primes between 50 and 100
node index.js 50 100
# Output: Number of prime numbers between 50 and 100: 10
```

## Running Tests

```bash
npm test
```

## API

You can also use the module programmatically:

```javascript
const { countPrimes, isPrime } = require('./primeCounter');

// Count primes in a range
const count = countPrimes(1, 100);
console.log(count); // 25

// Check if a number is prime
const prime = isPrime(7);
console.log(prime); // true
```

## Error Handling

The application validates inputs and throws errors for:

- Non-numeric inputs
- Non-integer inputs
- Numbers outside the range 1-10000
- Cases where `a` is greater than `b`

## License

MIT



--- /// a line to check if git is working on new laptop