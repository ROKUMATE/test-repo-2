const { countPrimes, countEvens, countOdds } = require('./primeCounter');

/**
 * Main application to count primes between two numbers
 */
function main() {
  // Get command line arguments
  const args = process.argv.slice(2);

  if (args.length !== 2) {
    console.error('Usage: node index.js <a> <b>');
    console.error('Where a and b are integers between 1 and 10000');
    process.exit(1);
  }

  const a = parseInt(args[0], 10);
  const b = parseInt(args[1], 10);

  try {
    const primeCount = countPrimes(a, b);
    const evenCount = countEvens(a, b);
    const oddCount = countOdds(a, b);
    console.log(`Number of prime numbers between ${a} and ${b}: ${primeCount}`);
    console.log(`Number of even numbers between ${a} and ${b}: ${evenCount}`);
    console.log(`Number of odd numbers between ${a} and ${b}: ${oddCount}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

// Run main if this file is executed directly
if (require.main === module) {
  main();
}

module.exports = { main };
