module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: ['*.js', '!*.test.js', '!jest.config.js'],
  testMatch: ['**/*.test.js'],
};
