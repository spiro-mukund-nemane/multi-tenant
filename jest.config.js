export default {
  preset: 'ts-jest/presets/default-esm', // ESM + TS support
  testEnvironment: 'node',

  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',     // Include all TS files in src
    '!src/**/*.d.ts',        // Exclude type definitions
    '!src/db/sequelize.ts',
    '!src/app.ts',
    '!src/**/__tests__/**',  // Exclude test files
  ],
  coverageDirectory: 'coverage',

  // Support ESM imports
  extensionsToTreatAsEsm: ['.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { useESM: true }]
  },

  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1'
  }
};
